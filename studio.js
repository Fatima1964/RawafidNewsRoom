(function studioApp(){
'use strict';
const glyphs={book:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z"/><path d="M12 7v14"/>',mic:'<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M5 11v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',contract:'<path d="M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5"/>',play:'<path fill="currentColor" stroke="none" d="M6 3a1.2 1.2 0 0 1 1.8-1l14 9a1.2 1.2 0 0 1 0 2l-14 9A1.2 1.2 0 0 1 6 21z"/>',crew:'<circle cx="9" cy="8" r="3.4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 5a3.4 3.4 0 1 1 0 6m2 3a6 6 0 0 1 4 6"/>',list:'<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r=".8"/><circle cx="4" cy="12" r=".8"/><circle cx="4" cy="18" r=".8"/>',speaker:'<path d="M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',chat:'<path d="M3 4h18v13H9l-6 4z"/><path d="M7 9h10m-10 4h6"/>',bars:'<path d="M4 21V11h3v10m4 0V4h3v17m4 0v-7h3v7"/>',wave:'<path d="M3 10v4m4-8v12m5-16v20m5-15v10m4-7v4"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 0 1 6 .5c0 2-3.2 2.5-3.2 4.5m0 3h.01"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.6"/>',spark:'<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',home:'<path d="m2 10 10-8 10 8m-3-2v13H5V8"/>',redo:'<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',ear:'<path d="M7 11V9a6 6 0 0 1 12 0c0 4-4 5-5 8-.6 2-1.5 4-4 4a4 4 0 0 1-4-4m5-7a2 2 0 1 1 4 0c0 1-1 2-2 3"/>',music:'<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',clap:'<path d="M3 10h18v11H3zm0-2-.7-4 18-3 .7 4z"/>',check:'<path d="m3 12 6 6L21 5"/>'};
const icon=(name)=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]||''}</svg>`;
glyphs.weather='<circle cx="8" cy="9" r="3"/><path d="M8 2v1M2 9h1m1-5 1 1m7-1-1 1m4 16H7a3.5 3.5 0 0 1-.3-7 5 5 0 0 1 9.6-1A4 4 0 1 1 17 21z"/>';
glyphs.external='<path d="M14 3h7v7m0-7L10 14m0-10H4v16h16v-6"/>';
const weatherLink=()=>`<a class="weather-link" href="https://rawafidweather.netlify.app" target="_blank" rel="noopener noreferrer" aria-label="Weather forecast, opens in a new tab">${icon('weather')} Weather forecast ${icon('external')}</a>`;
const roles=[
{id:'presenter',title:'News presenter',short:'Share a school headline.',detail:'Look at your audience. Say hello. Pick a picture and share the news.',line:'Hello, everyone! Welcome to our news!',color:'mint'},
{id:'reporter',title:'Guest reporter',short:'Ask a guest a question.',detail:'Invite a guest to sit with you. Ask a question. Listen and ask about one thing you heard.',line:'Hi! Will you be my guest?',color:'peach'},
{id:'director',title:'Studio director',short:'Help the team go on air.',detail:'Tap Go on air. Show three fingers for the countdown. Tap the screen when your team is ready for the next part.',line:'Ready, team? Three, two, one!',color:'gold'}];
const headlines=[
{title:'Story booth',pic:'story',line:'We read stories to our families.'},
{title:'Weather desk',pic:'weather',line:'Here is our weather forecast for Lebanon!'},
{title:'Studio news',pic:'studio',line:'Our guests are here. It is time for the news!'}];
const topics=[
{title:'Childhood games',pic:'ball',ask:'What did you play when you were little?',follow:['Who played with you?','Where did you play?','How did you play?']},
{title:'Favorite books',pic:'story',ask:'What story do you love?',follow:['Who is in the story?','Where does the story happen?','What happens next?']},
{title:'Favorite songs',pic:'song',ask:'What song do you love?',follow:['Who sings it with you?','Where do you sing it?','Will you sing a little?']}];
const greeting = 'Hello! Welcome to our news.';
const gardenNews = 'Bees are busy! They visit flowers.';
const handoff = 'Let’s meet our guest!';
const voteQuestion = 'Which would you like to do next? Read a story or sing a song?';
const results = ['It’s a tie!', 'Reading wins!', 'Singing wins!'];
const goodbye = 'Thanks for joining us at Young Speakers Studio!';
const practiceGroups = [
  ['School news', [greeting, ...headlines.map(h => h.line), gardenNews, handoff]],
  ...topics.map(t => [t.title, [t.ask, ...t.follow]]),
  ['Audience vote and sign-off', [voteQuestion, ...results, goodbye]],
  ['Meet the crew', roles.map(r => r.line)]
];
const practiceLines = practiceGroups.flatMap(([, lines]) => lines);
const cueKey = text => text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const recorder = (line, practice=false) => `<studio-recorder cue="${cueKey(line)}"${practice?' practice':''}></studio-recorder>`;
const parts=['School news','Guest interview','Audience vote','Sign-off'];
const partIcons=['mic','chat','bars','wave'];
const screenPart={headlines:0,headline:0,general:0,topics:1,question:1,follows:1,follow:1,vote:2,results:2,signoff:3};
const screens=['home','countdown',...Object.keys(screenPart)];
const fresh=()=>({screen:'home',headline:0,topic:0,follow:0,line:0,votes:[0,0],history:[]});
let s=fresh();
try{const v=JSON.parse(sessionStorage.getItem('ys-studio-broadcast-v1'));if(v&&screens.includes(v.screen)&&[v.headline,v.topic,v.follow,v.line].every(n=>Number.isInteger(n)&&n>=0&&n<3)&&Array.isArray(v.votes)&&v.votes.length===2&&v.votes.every(n=>Number.isSafeInteger(n)&&n>=0)&&Array.isArray(v.history)){s={...fresh(),...v};}}catch{}
const main=document.querySelector('#main'), dialog=document.querySelector('#dialog'), dialogBody=document.querySelector('#dialog-body');
let timer,toastTimer,speech=null, speechLabel='',spokenButton=null,modalLine='';
const save=()=>{try{sessionStorage.setItem('ys-studio-broadcast-v1',JSON.stringify(s));}catch{}};
const img=(id,cls='')=>`<img class="${cls}" src="assets/${id==='studio'?'newsroom':id}.webp" alt="" draggable="false">`;
const btn=(action,label,cls='btn',ico='',value='')=>`<button class="${cls}" data-action="${action}"${value!==''?` data-value="${value}"`:''}>${ico?icon(ico):''}<span>${label}</span></button>`;
const sayBtn=()=>btn('say','Listen','btn light','speaker');
function titleWord(word, className) {
  const letters = Array.from(word, (letter, index) =>
    `<span style="--i:${index}">${letter}</span>`).join('');
  return `<span class="title-word ${className}">${letters}</span>`;
}

function home() {
  const crewCards = roles.map((role, i) => `
    <button class="crew-card ${role.color}" data-action="role" data-value="${i}">
      <span class="crew-portrait">${img(role.id + '-crew')}</span>
      <span class="crew-card-copy"><strong>${role.title}</strong><span>${role.short}</span></span>
    </button>`).join('');

  return `<div class="home-floor">
    <section class="news-opening" aria-labelledby="show-title">
      <div class="broadcast-photo">
        <img src="assets/desk-team.webp" fetchpriority="high" alt="Two child anchors present the news at a TV desk with a microphone and cue card.">
      </div>
      <div class="opening-sheet" aria-hidden="true"></div>
      <div class="opening-layout wrap">
        <div class="opening-copy">
          <p class="venue">${icon('pin')} Kindergarten open house</p>
          <div class="station-ident">
            <h1 id="show-title" aria-label="Young Speakers Studio">
              <span class="first-line" aria-hidden="true">${titleWord('Young','word-young')} ${titleWord('Speakers','word-speakers')}</span>
              <span class="studio-line" aria-hidden="true">${titleWord('Studio','word-studio')}</span>
            </h1>
            <button class="globe-toggle" data-action="globe" aria-label="Pause spinning globe" title="Pause spinning globe">
              <span class="globe-orbit" aria-hidden="true"><i></i></span><span class="globe-switch" aria-hidden="true"></span>
            </button>
          </div>
          <p class="start-prompt">Tap the mic to start your show.</p>
          <div class="hero-actions">
            <button class="mic-start" data-action="start" aria-label="Go on air"><img src="assets/handheld-mic.webp" alt=""><span>Go on air!</span>${icon('play')}</button>
            ${btn('crew','Meet the crew','hero-crew','crew')}
          </div>
        </div>
      </div>
      <div class="forecast-tag">${weatherLink()}</div>
    </section>
    <div class="rundown wrap" aria-label="Broadcast segments"><strong>${icon('list')} Today's show</strong><div>${parts.map((part, i) => `<span>${icon(partIcons[i])}${part}</span>`).join('')}</div></div>
    <section class="crew wrap" id="crew" aria-labelledby="crew-title">
      <div class="crew-heading"><h2 id="crew-title">Choose your studio job</h2><p>Tap a teammate to practice.</p></div>
      <div class="crew-grid">${crewCards}</div>
      <div class="practice-entry"><div><h3>Before the show</h3><p>Listen to a line and save your voice for the open house.</p></div>${btn('practice','Practice &amp; record','btn light','mic')}</div>
    </section>
  </div>`;
}
function syncGlobe(button, paused) {
  button.classList.toggle('globe-paused', paused);
  const label = paused ? 'Spin the globe' : 'Pause spinning globe';
  button.setAttribute('aria-label', label);
  button.title = label;
}
let globePaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const deskDescriptions = {
  presenter: 'The child news presenter sits behind the anchor desk with his cue card.',
  reporter: 'The child reporter holds a microphone toward her guest at the interview desk.',
  director: 'The studio director wears her headset behind the broadcast control desk.',
  team: 'Two child anchors sit together behind the newsroom desk.'
};

function deskRoom(scene, content, {live=false, close=false, back=false} = {}) {
  const exit = close ? btn('close','Close','desk-tool','close') : btn('home','Studio home','desk-tool','home');
  const toolbar = `<header class="desk-header">
    <span class="desk-brand"><img src="assets/studio-tv.svg" width="37" height="37" alt="">Rawafid <b>TV</b></span>
    ${live ? '<span class="onair"><i></i> On air</span>' : ''}
    <div class="desk-tools">
      ${close ? '' : btn('guide','Studio guide','desk-tool desk-guide','book')}
      <button class="desk-tool square" data-action="fullscreen" type="button" aria-label="Enter full screen" title="Enter full screen">${icon('expand')}</button>
      ${exit}
    </div></header>`;
  return `<div class="desk-room desk-${scene}">
    ${toolbar}
    <div class="desk-layout">
      <div class="desk-set"><img src="assets/desk-${scene}.webp" alt="${deskDescriptions[scene]}" fetchpriority="high"></div>
      <div class="desk-console"><div class="desk-content">
        ${live && screenPart[s.screen] !== undefined ? renderParts() : ''}
        <section class="stage-panel">${content}</section>
        ${back ? btn('back','Back','desk-back','redo') : ''}
      </div></div>
    </div></div>`;
}

function practiceDesk(line) {
  const role = roles.find(item => item.line === line);
  if (role) return role.id;
  if (topics.some(topic => topic.ask === line || topic.follow.includes(line))) return 'reporter';
  if (line === goodbye || line === voteQuestion) return 'team';
  return 'presenter';
}

function renderParts(){
const index=screenPart[s.screen];
return `<ol class="progress">${parts.map((p,i)=>`<li class="${i===index?'active':i<index?'done':''}" ${i===index?'aria-current="step"':''}>${icon(i<index?'check':partIcons[i])}<span>${p}</span></li>`).join('')}</ol>`;
}
function choices(entries,action){
return `<div class="choice-grid">${entries.map((c,i)=>`<button class="picture-choice color-${i}" data-action="${action}" data-value="${i}"><span class="choice-art ${c.pic==='studio'?'photo':''}">${img(c.pic)}</span><strong>${c.title}</strong></button>`).join('')}</div>`;
}
function formQuestion(title,sub,content){return `<div class="choose-head"><h1>${title}</h1><p>${sub}</p></div>${content}`;}
function cue(pic,text,next,action,person,extra='',segment=''){
speechLabel=text;
const picture = pic==='garden'
  ? '<span class="garden-cue" role="img" aria-label="A bee visiting flowers"><span aria-hidden="true">🐝</span><span aria-hidden="true">🌷 🌼</span></span>'
  : img(pic);
return `<div class="prompt">
  <div class="cue-heading"><span class="prompt-art ${pic==='studio'?'photo':''}">${picture}</span>
  <span class="speaker-label">${icon('mic')} ${segment?segment+' · ':''}${person} says</span></div>
  <h1>“${text}”</h1><div class="cue-actions">${sayBtn()}${btn(action,next,'btn primary')}</div>
  ${extra}${recorder(text)}</div>`;
}
function voteScreen(){
speechLabel=voteQuestion;
const total=s.votes[0]+s.votes[1];
return `<div class="choose-head"><span class="speaker-label">${icon('crew')} Audience vote</span><h1>Read a story or sing a song?</h1><p>Each guest taps one picture.</p></div><div class="poll">${['Read a story','Sing a song'].map((name,i)=>`<button class="vote-choice color-${i}" data-action="vote" data-value="${i}" aria-label="Vote for ${name.toLowerCase()}"><span class="vote-pic">${img(i?'song':'story')}</span><span class="vote-detail"><strong>${name}</strong><span class="vote-number">${s.votes[i]} ${s.votes[i]===1?'vote':'votes'}</span><span class="track"><i style="width:${total?100*s.votes[i]/total:0}%"></i></span></span></button>`).join('')}</div><div class="poll-end">${sayBtn()}<button data-action="results" class="btn primary" ${total?'':'disabled'}>Show results</button></div>${recorder(voteQuestion)}`;
}
function frame(){
const t=topics[s.topic], h=headlines[s.headline];
let content='';
switch(s.screen){
case 'headlines':content=formQuestion('Pick a headline','Presenter, tap the news you want to share.',choices(headlines,'headline'));break;
case 'headline':content=cue(h.pic,[greeting,h.line,handoff][s.line],s.line===2?'Meet our guest':s.line===1?'Garden news':'Next line','next-line','News presenter',h.pic==='weather'?`<div class="forecast-in-cue">${weatherLink()}</div>`:'');break;
case 'general':content=cue('garden',gardenNews,'Next line','handoff','News presenter','','Garden news');break;
case 'topics':content=formQuestion('Pick an interview card','Invite your guest to choose a picture.',choices(topics,'topic'));break;
case 'question':content=cue(t.pic,t.ask,'Guest has answered','follows','Guest reporter');break;
case 'follows':content=formQuestion('What did you hear?','Pick a question to ask about your guest’s answer.',`<div class="follow-grid">${['Who?','Where?','Tell me more'].map((name,i)=>`<button class="follow-choice color-${i}" data-action="follow" data-value="${i}">${icon(['crew','pin','chat'][i])}<strong>${name}</strong><span>${t.follow[i]}</span></button>`).join('')}</div>`);break;
case 'follow':content=cue(t.pic,t.follow[s.follow],'Start the vote','to-vote','Guest reporter');break;
case 'vote':content=voteScreen();break;
case 'results':{const [a,b]=s.votes;content=cue(a===b?'presenter':a>b?'story':'song',results[a===b?0:a>b?1:2],'Wrap up','wrap','News presenter');break;}
case 'signoff':content=cue('studio',goodbye,'Next team','reset','Studio team');break;
}
const segment = screenPart[s.screen];
const desk = segment === 1 ? 'reporter' : (s.screen === 'vote' || s.screen === 'signoff') ? 'team' : 'presenter';
return deskRoom(desk, content, {live:true, back:true});
}
function render(focus=true){
clearInterval(timer);stopVoice();speechLabel='';save();
document.body.classList.toggle('in-studio', s.screen !== 'home');
if(s.screen==='home'){
  main.innerHTML=home();
  syncGlobe(main.querySelector('.globe-toggle'),globePaused);
}
else if(s.screen==='countdown'){
main.innerHTML=deskRoom('director', `<div class="count-card"><span class="speaker-label">${icon('clap')} Studio director</span><h1>Get ready!</h1><div class="count" aria-live="polite">3</div><p>Eyes on the presenter.</p></div>`, {live:true});
let n=3;timer=setInterval(()=>{if(dialog.open)return;n--;if(n)main.querySelector('.count').textContent=n;else go('headlines',false);},1000);
}else main.innerHTML=frame();
syncFull();
if(focus){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
function go(screen,remember=true){if(remember)s.history.push({screen:s.screen,line:s.line});s.screen=screen;render();}
function notice(msg){let e=document.querySelector('#message');e.textContent=msg;e.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('visible'),4200);}
function stopVoice(){
if(speech){speech.onended=null;speech.onerror=null;speech.pause();speech=null;}
if(spokenButton?.isConnected)spokenButton.innerHTML=icon('speaker')+'<span>Listen</span>';spokenButton=null;
}
function speak(text,button){
const activeRecorder = document.querySelector('studio-recorder[busy]');
if(activeRecorder){activeRecorder.status.textContent='Stop and save your recording before listening.';return;}
if(speech&&spokenButton===button){stopVoice();return;}
stopVoice();
document.dispatchEvent(new CustomEvent('studio-audio'));
const key=cueKey(text);
const clip=new Audio('assets/voice/'+key+'.mp3?v=2');
speech=clip;spokenButton=button;button.innerHTML=icon('stop')+'<span>Stop</span>';
clip.onended=()=>{if(speech===clip)stopVoice();};
const onFailure=()=>{if(speech===clip){stopVoice();notice('Audio did not play. Tap Listen to try again.');}};
clip.onerror=onFailure;
clip.play().catch(onFailure);
}
document.addEventListener('studio-audio', stopVoice);
function modal(body, scene='team'){
  document.querySelectorAll('studio-recorder').forEach(el => {el.finish();el.stopPlayback();});
  stopVoice();
  const opening = !dialog.open;
  dialogBody.innerHTML = deskRoom(scene, body, {close:true});
  if (opening) {
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('[data-action="close"]').focus({preventScroll:true});
  }
  syncFull();
}
function practiceModal(index=0) {
  const line = practiceLines[index];
  modalLine = line;
  let position = 0;
  const groups = practiceGroups.map(([title,lines]) => `<optgroup label="${title}">${lines.map(text => {
    const value = position++;
    return `<option value="${value}"${value===index?' selected':''}>${text}</option>`;
  }).join('')}</optgroup>`).join('');
  modal(`<span class="modal-icon">${icon('mic')}</span><h2 id="dialog-title">Practice &amp; record</h2>
    <label class="practice-picker">Choose a speaking line<select id="practice-line">${groups}</select></label>
    <div class="practice"><small>Try saying</small><strong>“${line}”</strong></div>
    <div class="modal-acts">${sayBtn()}${index+1<practiceLines.length?btn('practice-next','Next line','text-btn','',index+1):''}</div>
    ${recorder(line,true)}
    <p class="device-note">Takes stay in this browser on this device. Use Download audio to keep a separate copy.</p>`, practiceDesk(line));
}
dialog.addEventListener('change',event=>{
  if(event.target.id==='practice-line'){practiceModal(Number(event.target.value));document.querySelector('#practice-line').focus();}
});
function roleModal(id){
  const role=roles[id];
  modalLine=role.line;
  modal(`<h2 id="dialog-title">${role.title}</h2><p>${role.detail}</p>
    <div class="practice"><small>Try saying</small><strong>“${role.line}”</strong></div>
    <div class="modal-acts">${sayBtn()}${btn('close','Got it','btn primary')}</div>
    ${recorder(role.line,true)}`, role.id);
}
function guideModal(){modal(`<span class="modal-icon">${icon('book')}</span><h2 id="dialog-title">Studio guide</h2><p>Gather three children and one guest around the screen. Allow about three minutes per team.</p><ol class="guide-list">${['Choose a presenter, a reporter, and a director.','Tap Go on air. The presenter reads the news.','The reporter asks a question, listens, then picks a follow-up.','Let each guest vote once. Announce the result and say goodbye.','Tap Next team, switch jobs, and start again.'].map(x=>`<li>${x}</li>`).join('')}</ol><p class="guide-audio">${icon('speaker')} Tap Listen to hear a speaking cue.</p><p>Before the event, choose Practice &amp; record and save a take for each line. During the show, tap Play backup on the matching line.</p>${btn('close','Got it','btn primary')}`);}
function reset(){s=fresh();render();}
function requestHome(){if(s.screen==='home'){window.scrollTo({top:0,behavior:'smooth'});return;}modal(`<span class="modal-icon">${icon('home')}</span><h2 id="dialog-title">End this broadcast?</h2><p>Your team’s votes will clear for the next group.</p><div class="modal-acts">${btn('close','Keep going','btn light')}${btn('end','End broadcast','btn primary')}</div>`);}
function syncFull(){
  const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  const label = active ? 'Exit full screen' : 'Enter full screen';
  document.querySelectorAll('[data-action="fullscreen"]').forEach(button => {
    button.setAttribute('aria-label',label);
    button.title=label;
    button.innerHTML=icon(active?'contract':'expand');
  });
}
async function full(){try{if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen)await document.exitFullscreen();else document.webkitExitFullscreen();}else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();else notice('Full screen is unavailable in this browser.');}catch{notice('Full screen is unavailable in this window.');}}
document.addEventListener('click',e=>{
const b=e.target.closest('[data-action]');if(!b||b.disabled)return;e.preventDefault();
const a=b.dataset.action,n=Number(b.dataset.value);
switch(a){
case 'guide':guideModal();break;case 'fullscreen':full();break;
case 'close':dialog.close();break;case 'home':requestHome();break;case 'end':dialog.close();reset();break;
case 'crew':document.getElementById('crew').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});document.querySelector('.crew-card').focus({preventScroll:true});break;
case 'globe':
  globePaused=!globePaused;
  syncGlobe(b,globePaused);
  break;
case 'practice':practiceModal();break;case 'practice-next':practiceModal(n);document.querySelector('#practice-line').focus();break;
case 'role':roleModal(n);break;
case 'start':s=fresh();go('countdown',false);break;
case 'back':{const prev=s.history.pop();if(prev){s.screen=prev.screen;s.line=prev.line;render();}else requestHome();break;}
case 'headline':s.headline=n;s.line=0;go('headline');break;
case 'next-line':
  if(s.line===0){s.history.push({screen:'headline',line:0});s.line=1;render();}
  else if(s.line===1)go('general');
  else go('topics');
  break;
case 'handoff':s.history.push({screen:'general',line:s.line});s.line=2;go('headline',false);break;
case 'topic':s.topic=n;go('question');break;case 'follows':go('follows');break;
case 'follow':s.follow=n;go('follow');break;case 'to-vote':go('vote');break;
case 'vote':{stopVoice();s.votes[n]++;save();const panel=main.querySelector('.stage-panel');panel.innerHTML=voteScreen();panel.querySelector(`[data-action="vote"][data-value="${n}"]`).focus({preventScroll:true});notice(`${n?'Singing':'Reading'} has ${s.votes[n]} ${s.votes[n]===1?'vote':'votes'}.`);break;}
case 'results':if(s.votes.some(Boolean))go('results');break;case 'wrap':go('signoff');break;
case 'reset':reset();break;case 'say':speak(dialog.open?modalLine:speechLabel,b);break;
}});
dialog.addEventListener('close',()=>{if(!dialog.open){stopVoice();modalLine='';dialogBody.replaceChildren();}});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.addEventListener('fullscreenchange',syncFull);document.addEventListener('webkitfullscreenchange',syncFull);
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
render(false);
})();
