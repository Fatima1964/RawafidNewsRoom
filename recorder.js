/* Each take belongs to one speaking cue in this browser. */
(() => {
  'use strict';
  const temporary = new Map();
  let database;
  function openDatabase() {
    if (!database) {
      database = new Promise((resolve, reject) => {
        const request = indexedDB.open('young-speakers-recordings', 1);
        request.onupgradeneeded = () => {
          const store = request.result.createObjectStore('takes', {keyPath: 'id'});
          store.createIndex('cue', 'cue');
        };
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          db.onversionchange = () => { db.close(); database = null; };
          resolve(db);
        };
      }).catch(error => { database = null; throw error; });
    }
    return database;
  }
  async function transaction(mode, operation) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('takes', mode);
      const request = operation(tx.objectStore('takes'));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = tx.onerror = () => reject(tx.error || new Error('Storage unavailable'));
    });
  }
  function extension(mime) {
    if (/mp4|aac|m4a/.test(mime)) return 'm4a';
    if (/mpeg|mp3/.test(mime)) return 'mp3';
    if (/ogg/.test(mime)) return 'ogg';
    if (/wav/.test(mime)) return 'wav';
    if (/flac/.test(mime)) return 'flac';
    return 'webm';
  }

  class StudioRecorder extends HTMLElement {
    connectedCallback() {
      this.cue = this.getAttribute('cue');
      this.takes = [];
      this.innerHTML = `
        <div class="backup-actions">
          <button type="button" class="btn record-take" data-rec="record"><span aria-hidden="true">●</span> Record a backup</button>
          <span class="backup-status" role="status"></span>
        </div>
        <div class="saved-takes" hidden>
          <label>Saved takes <select data-rec="take"></select></label>
          <button type="button" class="btn light" data-rec="play">Play backup</button>
          <details class="take-tools"><summary>Manage take</summary>
            <button type="button" data-rec="download">Download audio</button>
            <button type="button" data-rec="delete">Delete take</button>
            <span class="confirm-delete" hidden>Delete this take?
              <button type="button" data-rec="confirm">Delete</button>
              <button type="button" data-rec="keep">Keep</button>
            </span>
          </details>
        </div>
        ${this.hasAttribute('practice') ? `<details class="record-options"><summary>Recording options</summary>
          <label>Team or take name (optional)<input data-rec="name" maxlength="40" placeholder="e.g. Blue team"></label>
          <label class="file-label">Use an audio file<input data-rec="file" type="file" accept="audio/*,.m4a,.webm,.wav,.mp3,.ogg"></label>
        </details>` : ''}`;
      this.find = key => this.querySelector('[data-rec="' + key + '"]');
      this.status = this.querySelector('.backup-status');
      this.selected = () => this.takes.find(take => take.id === this.find('take').value);
      this.listeners = new AbortController();
      const options = { signal: this.listeners.signal };
      this.addEventListener('click', event => this.clickControl(event), options);
      this.addEventListener('change', event => {
        if (event.target === this.find('take')) {
          this.stopPlayback();
          this.querySelector('.confirm-delete').hidden = true;
          this.status.textContent = '';
        }
        if (event.target.matches('[data-rec="file"]')) this.importFile(event.target);
      }, options);
      document.addEventListener('studio-audio', event => {
        if (event.detail !== this) this.stopPlayback();
      }, options);
      document.addEventListener('studio-saved', event => {
        if (event.detail.cue === this.cue) this.refresh(event.detail.id);
      }, options);
      window.addEventListener('pagehide', () => this.finish(), options);
      this.refresh();
    }
    disconnectedCallback() {
      this.listeners?.abort();
      this.finish();
      this.stopPlayback();
    }
    async refresh(preferred) {
      const revision = this.revision = (this.revision || 0) + 1;
      let saved = [];
      try { saved = await transaction('readonly', store => store.index('cue').getAll(this.cue)); }
      catch { /* Takes still in memory remain available for download. */ }
      if (!this.isConnected || revision !== this.revision) return;
      this.takes = saved.concat([...temporary.values()].filter(t => t.cue === this.cue))
        .sort((a,b) => a.created - b.created || a.id.localeCompare(b.id));
      const select = this.find('take');
      const previous = preferred || select.value;
      select.replaceChildren(...this.takes.map((take, i) => {
        const time = new Date(take.created).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
        return new Option((take.label || 'Take ' + (i + 1)) + ' · ' + time, take.id);
      }));
      if (this.takes.length) select.value = this.takes.some(t => t.id === previous) ? previous : this.takes.at(-1).id;
      this.querySelector('.saved-takes').hidden = !this.takes.length;
      this.querySelector('.confirm-delete').hidden = true;
    }
    setPhase(phase, message) {
      this.phase = phase;
      this.toggleAttribute('busy', Boolean(phase));
      this.status.textContent = message;
      const button = this.find('record');
      button.textContent = ({asking:'Cancel', recording:'■ Stop and save', saving:'Saving…'})[phase] || '● Record a backup';
      button.disabled = phase === 'saving';
      button.classList.toggle('recording', phase === 'recording');
      this.querySelectorAll('.saved-takes button, .saved-takes select, .record-options input').forEach(el => el.disabled = Boolean(phase));
    }
    async start() {
      if (this.phase) return;
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        this.status.textContent = 'Microphone recording is unavailable here. Open Practice & record to import an audio file.';
        return;
      }
      this.stopPlayback();
      document.dispatchEvent(new CustomEvent('studio-audio', {detail:this}));
      const attempt = this.attempt = {};
      this.setPhase('asking', 'Waiting for microphone access…');
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({audio:true});
        if (attempt !== this.attempt || !this.isConnected) {stream.getTracks().forEach(t => t.stop()); return;}
        const mimeType = ['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus']
          .find(type => MediaRecorder.isTypeSupported?.(type));
        const rec = new MediaRecorder(stream, mimeType ? {mimeType} : undefined);
        const chunks = [];
        const label = this.find('name')?.value.trim() || '';
        this.rec = rec;
        rec.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
        rec.onerror = () => {
          this.failed = true;
          this.finish();
        };
        rec.onstop = async () => {
          clearTimeout(this.limit);
          stream.getTracks().forEach(track => track.stop());
          this.rec = null;
          const blob = new Blob(chunks, {type:rec.mimeType || chunks[0]?.type || 'audio/webm'});
          if (this.failed || !blob.size) {
            this.setPhase('', 'No audio was saved. Please record again.');
            return;
          }
          await this.storeTake(blob, label);
        };
        this.failed = false;
        rec.start();
        this.setPhase('recording', 'Recording your voice…');
        this.limit = setTimeout(() => this.finish(), 90000);
        stream.getAudioTracks().forEach(track => track.addEventListener('ended', () => this.finish(), {once:true}));
      } catch (error) {
        stream?.getTracks().forEach(track => track.stop());
        if (attempt !== this.attempt || !this.isConnected) return;
        this.rec = null;
        const denied = error.name === 'NotAllowedError' || error.name === 'SecurityError';
        this.setPhase('', denied ? 'Allow the microphone in your browser. If this page is embedded, open the studio in its own tab.' : 'Check your microphone, then try again.');
      }
    }
    finish() {
      this.attempt = null;
      if (this.rec?.state === 'recording') {
        this.setPhase('saving','Saving your take…');
        this.rec.stop();
      } else if (this.phase === 'asking') {
        this.setPhase('','');
      }
    }
    async storeTake(blob, label, suffix = extension(blob.type)) {
      this.setPhase('saving','Saving your take…');
      const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8,'0')).join('');
      const take = {id, cue:this.cue, created:Date.now(), label, blob, suffix};
      let note = 'Backup saved on this device.';
      try { await transaction('readwrite', store => store.add(take)); }
      catch { temporary.set(take.id,take); note = 'Device storage is unavailable. Download your take before closing this page.'; }
      this.setPhase('',note);
      document.dispatchEvent(new CustomEvent('studio-saved', {detail:{cue:this.cue,id:take.id}}));
    }
    async importFile(input) {
      const file = input.files[0];
      input.value = '';
      if (!file || this.phase) return;
      const suffix = file.name.toLowerCase().split('.').pop();
      if (!file.size || (!file.type.startsWith('audio/') && !['mp3','m4a','ogg','wav','webm','aac','flac'].includes(suffix))) {
        this.status.textContent = 'Choose an audio recording.'; return;
      }
      const safeSuffix = /^[a-z0-9]{2,5}$/.test(suffix) ? suffix : extension(file.type);
      await this.storeTake(file,this.find('name').value.trim() || file.name.replace(/\.[^.]+$/,'').slice(0,40),safeSuffix);
    }
    stopPlayback() {
      if (!this.player) return;
      this.player.pause();
      this.player.onended = this.player.onerror = null;
      this.player = null;
      URL.revokeObjectURL(this.playURL);
      this.find('play').textContent = 'Play backup';
    }
    async play(take) {
      if (this.player) { this.stopPlayback(); return; }
      document.dispatchEvent(new CustomEvent('studio-audio', {detail:this}));
      this.playURL = URL.createObjectURL(take.blob);
      const player = this.player = new Audio(this.playURL);
      this.find('play').textContent = 'Stop backup';
      const failed = () => {
        if (this.player !== player) return;
        this.stopPlayback();
        this.status.textContent = 'This audio did not play. Try another take or download the file.';
      };
      player.onerror = failed;
      player.onended = () => this.stopPlayback();
      try { await player.play(); } catch { failed(); }
    }
    async clickControl(event) {
      const key = event.target.closest('button')?.dataset.rec;
      if (!key) return;
      if (key === 'record') {
        if (this.phase) this.finish(); else this.start();
        return;
      }
      const take = this.selected();
      if (!take || this.phase) return;
      const confirmation = this.querySelector('.confirm-delete');
      if (key === 'play') this.play(take);
      if (key === 'download') {
        const url = URL.createObjectURL(take.blob);
        const link = document.createElement('a');
        link.href = url; link.download = this.cue + '-' + take.created + '.' + take.suffix;
        document.body.append(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      }
      if (key === 'delete') { confirmation.hidden = false; this.find('keep').focus(); }
      if (key === 'keep') confirmation.hidden = true;
      if (key === 'confirm') {
        this.stopPlayback();
        try {
          if (!temporary.delete(take.id)) await transaction('readwrite', store => store.delete(take.id));
          this.status.textContent = 'Take deleted.';
          document.dispatchEvent(new CustomEvent('studio-saved',{detail:{cue:this.cue}}));
        } catch { this.status.textContent = 'Could not delete this take. Try again.'; }
      }
    }
  }
  customElements.define('studio-recorder', StudioRecorder);
})();
