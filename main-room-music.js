// One shared player; bundled relative asset supports GitHub Pages subpaths.
(()=>{
 const music=new Audio('assets/pei-music-box.mp3');music.loop=true;music.volume=.18;music.preload='auto';music.autoplay=true;
 let enabled=true;
 try{enabled=localStorage.getItem('pei-room-music')!=='off'}catch{}
 const buttons=[];
 function makeButton(id,parent){const b=document.createElement('button');b.id=id;b.type='button';b.className='background-music-control';parent.append(b);buttons.push(b);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-3v12M9 9l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="15" rx="3" ry="2"/><path class="music-off" d="M3 3l18 18"/></svg>';b.onclick=toggle;return b}
 function update(){for(const b of buttons){b.dataset.playing=String(!music.paused);b.title=t(music.paused?'Play music':'Pause music');b.setAttribute('aria-pressed',String(!music.paused));b.setAttribute('aria-label',t(music.paused?'Play music-box background music':'Pause background music'))}}
 async function play(){if(!enabled||document.hidden)return;try{await music.play();if(!enabled||document.hidden)music.pause()}catch{/* User can press Play when autoplay is restricted. */}update()}
 function toggle(){enabled=music.paused;try{localStorage.setItem('pei-room-music',enabled?'on':'off')}catch{}if(enabled)play();else{music.pause();update()}}
 makeButton('room-music',document.querySelector('header > div'));
 const toolbar=document.createElement('div');toolbar.className='panel-toolbar';panel.insertBefore(toolbar,document.querySelector('#close'));toolbar.append(document.querySelector('#close'));makeButton('panel-music',toolbar);
 // Opening any section is a user gesture and may unlock browser playback.
 const original=openSection;openSection=function(section){original(section);play()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause();else play();update()});
 music.addEventListener('pause',update);music.addEventListener('play',update);
 music.addEventListener('error',()=>{update();for(const b of buttons)b.title=t('Try music again')});
 document.addEventListener('pei-language-change',update);
 // Try immediately; if blocked, any first meaningful interaction unlocks audio.
 function unlock(e){
 if(!enabled||!music.paused||e.target.closest?.('.background-music-control'))return;
 if(e.type==='keydown'&&!['Enter',' ','ArrowDown','ArrowUp'].includes(e.key))return;
 play();
 }
 document.addEventListener('pointerdown',unlock,{passive:true});
 document.addEventListener('keydown',unlock);
 window.addEventListener('pageshow',play);
 if(!enabled)music.autoplay=false;
 update();play();
})();
