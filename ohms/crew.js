/* BLACKWHITE LIFESTYLE: the one crew list that every page uses. Add or change someone here and all the pages follow.
   Each line: name, small text, links, their own page if they have one. Leave out any link they don't have. */
window.BW={
  CREW:[
    ['BlackWhite Lifestyle','The collective',{Instagram:'https://www.instagram.com/blackwhiteliifestyle003/'}],
    ['Monii Sliimane','@moniisliimane',{Instagram:'https://www.instagram.com/moniisliimane/',Spotify:'https://open.spotify.com/artist/35cXzoM9uyxR79vZjsF1e8','Apple Music':'https://music.apple.com/us/artist/monii-sliimane/6799974865',SoundCloud:'https://soundcloud.com/moniisliim'},'https://shroowmss.github.io/monii/'],
    ['Jenzo','@1jenzo',{Instagram:'https://www.instagram.com/1jenzo',Spotify:'https://open.spotify.com/artist/1qipjFdbRq2508uoTQ3c3M','Apple Music':'https://music.apple.com/us/artist/jenzo/1883570786',SoundCloud:'https://soundcloud.com/jensomnia',YouTube:'https://www.youtube.com/@jenzzooo',X:'https://x.com/jenzzzoo'},'https://shroowmss.github.io/jenzo/'],
    ['Yuunoswag','@yuunoswag',{Instagram:'https://www.instagram.com/yuunoswag/',SoundCloud:'https://soundcloud.com/yudontknowswag',Spotify:'https://open.spotify.com/artist/5SSua9rpl4L1cEniUlkaAp','Apple Music':'https://music.apple.com/us/artist/yuunoswag/6832749358'},'https://shroowmss.github.io/yuunoswag/'],
    ['Paid*','@creedboypaid',{Instagram:'https://www.instagram.com/creedboypaid/',SoundCloud:'https://soundcloud.com/creedboypaid',YouTube:'https://www.youtube.com/@paidhavinn','Apple Music':'https://music.apple.com/us/artist/paid/6795657248'},'https://shroowmss.github.io/paid/'],
    ['Ohms','@fuckyouohms',{Instagram:'https://www.instagram.com/fuckyouohms/',SoundCloud:'https://soundcloud.com/user-6012298'},'https://shroowmss.github.io/ohms/']
  ],
  /* bar: the button that opens the panel. parent: where the panel goes. self: whose page this is. */
  open(bar,parent,self){
    const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,st=document.createElement('style');
    st.textContent=`.crew{display:grid;grid-template-rows:0fr;grid-column:1/-1;visibility:hidden;transition:grid-template-rows .55s cubic-bezier(.6,0,.15,1),visibility .55s}
.crew.open{grid-template-rows:1fr;visibility:visible}.crew .inn{overflow:hidden}
.mem{padding:24px max(16px,4vw) 26px;background:var(--w);color:var(--k);text-align:start}.mem:nth-child(even){background:var(--k);color:var(--w)}
.mem h2{margin:0;font-weight:900;font-size:clamp(23px,6.6vw,38px);line-height:1.05;letter-spacing:-.02em;text-transform:uppercase;overflow-wrap:anywhere}
.mem p{margin:4px 0 16px;font-size:14px}.go{display:flex;flex-wrap:wrap;gap:10px}
.go a{display:flex;align-items:center;min-height:44px;padding:0 16px;border:2px solid currentColor;color:inherit;text-decoration:none;font-size:15px}
.mem .go .site{background:var(--k);color:var(--w);border-color:var(--k)}.mem:nth-child(even) .go .site{background:var(--w);color:var(--k);border-color:var(--w)}
.mem .go a:hover,.mem .go a:active{background:var(--k);color:var(--w)}.mem:nth-child(even) .go a:hover,.mem:nth-child(even) .go a:active{background:var(--w);color:var(--k)}
.mem .go a:focus-visible{outline:3px solid #888;outline-offset:3px}`;document.head.append(st);
    const box=document.createElement('div'),inn=document.createElement('div');box.id='crew';box.className='crew';inn.className='inn';box.inert=true;
    for(const[n,role,links,site]of this.CREW){
      const m=document.createElement('section'),h=document.createElement('h2'),p=document.createElement('p'),l=document.createElement('div');m.className='mem';h.textContent=n;p.textContent=role;l.className='go';
      const add=(t,u,c)=>{const a=document.createElement('a');a.textContent=t;a.href=u;if(c)a.className=c;else{a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',n+' on '+t)}l.append(a)};
      if(site&&n!==self)add(n+'’s page',site,'site');for(const[k,u]of Object.entries(links))add(k,u);m.append(h,p,l);inn.append(m)}
    box.append(inn);parent.append(box);bar.id='crewbar';bar.type='button';bar.setAttribute('aria-expanded','false');bar.setAttribute('aria-controls','crew');
    bar.addEventListener('click',()=>{const o=box.classList.toggle('open');box.inert=!o;bar.setAttribute('aria-expanded',o);bar.querySelectorAll('[data-say]').forEach(x=>x.textContent=o?'Close':'The collective');if(o)setTimeout(()=>bar.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'}),120)})}
};
