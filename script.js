const INK='#3a2618', RED='#c8402a', IND='#2c4763', GRN='#6f8f4e', GOLD='#e8a33d';
const HATS=[RED,IND,GRN,GOLD];
let uid=0;

/* little baker — origin at feet */
function W(x,y,s=1,o={}){
  const hat=o.hat||RED, up=o.arms==='up';
  const eyes=o.sleep
    ? '<path class="ln thin" d="M-10,-40 q3,3 6,0M4,-40 q3,3 6,0"/>'
    : `<circle cx="-7" cy="-40" r="2.3" fill="${INK}"/><circle cx="7" cy="-40" r="2.3" fill="${INK}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${o.cls||''}" style="${o.delay?`animation-delay:${o.delay}s`:''}"><g data-slot="worker" data-box="-32 -86 64 86">
    <path class="leg l" d="M-8,-18 L-9,0 h-5"/><path class="leg r" d="M8,-18 L9,0 h5"/>
    <path class="ln" d="${up?'M-19,-44 L-26,-66':'M-20,-38 L-30,-28'}"/><path class="ln" d="${up?'M19,-44 L26,-66':'M20,-38 L30,-28'}"/>
    <path class="body" d="M0,-62 C16,-62 23,-50 23,-38 C23,-24 14,-14 0,-14 C-14,-14 -23,-24 -23,-38 C-23,-50 -16,-62 0,-62Z"/>
    <path class="hat" d="M-13,-58 C-22,-66 -16,-80 -5,-76 C-1,-86 12,-84 12,-75 C22,-76 22,-62 13,-58Z"/>
    <path d="M-13,-58 H13" stroke="${hat}" stroke-width="5" fill="none"/>
    ${eyes}
    <circle cx="-14" cy="-33" r="4" fill="#e98c7a" opacity=".7"/><circle cx="14" cy="-33" r="4" fill="#e98c7a" opacity=".7"/>
    <path class="ln thin" d="M-3,-32 q3,3 6,0"/>
  </g></g></g>`;
}

/* pineapple bun — origin at bottom centre */
function B(r,o={}){
  const id='c'+(uid++), h=r*.95, fill=o.fill||GOLD, sw=o.sw||Math.max(2.5,r*.03);
  const d=`M${-r},0 C${-r},${-h*1.25} ${r},${-h*1.25} ${r},0 C${r},${r*.22} ${-r},${r*.22} ${-r},0Z`;
  let lines='';
  if(o.crack!==false) for(let i=-3;i<=3;i++){const x=i*r*.32;
    lines+=`<path d="M${x-r*.5},${-h} L${x+r*.5},${r*.1}M${x+r*.5},${-h} L${x-r*.5},${r*.1}"/>`;}
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${fill}"/>
    <g clip-path="url(#${id})" stroke="${o.crackc||'#b9701f'}" stroke-width="${Math.max(1.6,r*.035)}" fill="none">${lines}
      <path d="M${-r},${-h*.12} C${-r*.5},${r*.16} ${r*.5},${r*.16} ${r},${-h*.12} V${r} H${-r}Z" fill="${o.base||'#f3cf8b'}" stroke="none"/></g>
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}"/>
    <path d="M${-r*.6},${-h*.55} q${r*.1},${-r*.2} ${r*.32},${-r*.26}" stroke="#fff6dc" stroke-width="${r*.06}" fill="none" opacity=".85"/>`;
}
/* baker carrying a bun overhead */
function C(x,y,s,o={}){
  return W(x,y,s,{arms:'up',cls:'walk',...o})+
    `<g transform="translate(${x} ${y-66*s})"><g class="walk" style="${o.delay?`animation-delay:${o.delay}s`:''}">${B(o.r||26)}</g></g>`;
}
const ground=(y=520)=>`<path class="ln rough" d="M20,${y} C200,${y-4} 380,${y+4} 560,${y} S740,${y-3} 780,${y}"/>`;
const svg=inner=>`<svg viewBox="0 0 800 600" role="img" aria-hidden="true">${inner}</svg>`;

const T=(a,zh,ja,en)=>`<text ${a} data-l="zh">${zh}</text><text ${a} data-l="ja" lang="ja" style="font-family:var(--ja)">${ja}</text><text ${a} data-l="en" lang="en" style="font-family:var(--en)">${en}</text>`;
const ART={};

/* ── PROLOGUE ── */
ART.hero=()=>{
  let rays='';
  for(let i=0;i<16;i++){const a=i*Math.PI/8;rays+=`<path d="M${400+Math.cos(a)*215},${520+Math.sin(a)*215} L${400+Math.cos(a)*(i%2?250:275)},${520+Math.sin(a)*(i%2?250:275)}"/>`;}
  let marchers='';
  for(let i=0;i<6;i++){
    marchers+=`<g class="march" style="animation-delay:${-i*4}s">${i%2?C(0,548,.8,{hat:HATS[i%4],delay:-i*.13,r:22}):W(0,548,.8,{cls:'walk',hat:HATS[i%4],delay:-i*.13})}</g>`;
  }
  return svg(`
    <g class="rise">
      <g class="rays"><g class="spin" stroke="${RED}" stroke-width="5" fill="none">${rays}</g></g>
      <g data-slot="bun-hero" data-box="205 335 390 215"><g transform="translate(400 520)">${B(190)}</g></g>
    </g>
    <g data-slot="hill" data-box="0 480 800 120"><path class="rough" d="M-40,512 C150,488 300,500 400,506 C520,514 660,490 840,510 V640 H-40Z" fill="#e2cfa6" stroke="${INK}" stroke-width="3"/>
      <path class="ln thin rough" d="M90,560 q12,-14 24,0M610,572 q12,-14 24,0M330,580 q12,-14 24,0"/></g>
    ${marchers}`);
};

/* ── 1 MILL ── */
ART.mill=()=>{
  let spokes='',dots='';
  for(let i=0;i<8;i++){const a=i*Math.PI/4;spokes+=`<path d="M${400+Math.cos(a)*22},${300+Math.sin(a)*22} L${400+Math.cos(a)*98},${300+Math.sin(a)*98}"/>`;}
  for(let i=0;i<10;i++){const a=i*.63+.2;dots+=`<circle cx="${400+Math.cos(a)*115}" cy="${300+Math.sin(a)*115}" r="3" fill="#9c8d74"/>`;}
  let flour='';
  for(let i=0;i<6;i++)flour+=`<circle class="fall" style="animation-delay:${-i*.17}s" cx="${548+i*5}" cy="${396-i*3}" r="${4+i%3}" fill="#fffaf0" stroke="${INK}" stroke-width="1.5"/>`;
  const wheat=(x,y)=>`<g class="walk"><path class="ln thin" d="M${x},${y} v-70M${x-10},${y} l-8,-64M${x+10},${y} l8,-64"/>
    ${[[-18,-64],[0,-70],[18,-64]].map(([dx,dy])=>`<ellipse cx="${x+dx}" cy="${y+dy-12}" rx="6" ry="15" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`;
  return svg(`
    ${ground()}
    <path class="ln rough" d="M400,300 L318,520M400,300 L482,520M340,460 H460" stroke-width="6"/>
    <g class="wheel" data-slot="mill-wheel" data-box="268 168 264 264">
      <circle cx="400" cy="300" r="130" fill="#cdbfa6" stroke="${INK}" stroke-width="4"/>
      <circle cx="400" cy="300" r="100" fill="#ddd0b8" stroke="${INK}" stroke-width="3"/>
      <g class="ln">${spokes}</g>${dots}
      <circle cx="400" cy="300" r="20" fill="${RED}" stroke="${INK}" stroke-width="3"/>
    </g>
    ${W(366,172,.9,{cls:'run'})}${W(432,172,.9,{cls:'run',hat:IND,delay:-.1})}
    ${W(120,520,1,{arms:'up',cls:'walk',hat:GRN})}${wheat(120,458)}
    ${W(212,520,.85,{arms:'up',cls:'walk',hat:GOLD,delay:-.2})}${wheat(212,468)}
    <path class="ln rough" d="M508,372 L560,400" stroke-width="6"/>
    ${flour}
    <g class="pile" data-slot="flour-pile" data-box="520 420 200 104">
      <path d="M520,520 C560,516 590,424 620,424 C650,424 680,516 720,520Z" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>
      <path class="ln thin" d="M600,470 q8,-8 16,0M630,492 q8,-8 16,0"/>
    </g>
    <text class="arttext" x="604" y="412" font-size="26" opacity=".0"> </text>
    ${W(742,520,.9,{hat:GRN,cls:'cheer'})}`);
};

/* ── 2 KNEAD ── */
ART.knead=()=>svg(`
    ${ground(560)}
    <g data-slot="table" data-box="100 436 600 126" class="rough">
      <path d="M150,470 L140,560M650,470 L660,560" class="ln" stroke-width="7"/>
      <rect x="100" y="440" width="600" height="30" rx="6" fill="#b98958" stroke="${INK}" stroke-width="3.5"/>
      <path class="ln thin" d="M140,455 h90M420,458 h130M600,452 h60"/>
    </g>
    <g class="dust"><g fill="#fffaf0" stroke="${INK}" stroke-width="2">
      <circle cx="218" cy="420" r="16"/><circle cx="196" cy="430" r="11"/><circle cx="582" cy="420" r="16"/><circle cx="606" cy="430" r="11"/></g></g>
    <g class="dough" data-slot="dough" data-box="240 356 320 88">
      <path d="M250,440 C250,340 550,340 550,440 C550,446 250,446 250,440Z" fill="#f6e3b4" stroke="${INK}" stroke-width="4"/>
      <path class="ln thin" d="M320,400 q14,-10 28,0M440,392 q14,-10 28,0"/>
    </g>
    <g class="jump">${W(322,376,1,{arms:'up'})}${W(478,376,1,{arms:'up',hat:IND})}</g>
    <g class="jump2">${W(400,366,1.1,{arms:'up',hat:GRN})}</g>
    ${T('class="arttext count" x="130" y="190" text-anchor="middle" font-size="50" transform="rotate(-8 130 190)"','一！','いち！','One!')}
    ${T('class="arttext count2" x="660" y="170" text-anchor="middle" font-size="50" transform="rotate(8 660 170)"','二！','に！','Two!')}`);

/* ── 3 PROOF ── */
ART.proof=()=>{
  const cid='w'+(uid++);
  return svg(`
    ${ground()}
    <clipPath id="${cid}"><rect x="250" y="30" width="300" height="230" rx="150"/></clipPath>
    <g clip-path="url(#${cid})">
      <rect class="sky" x="250" y="30" width="300" height="230"/>
      <g class="orbit">
        <g data-slot="moon" data-box="365 75 70 70"><circle cx="400" cy="110" r="30" fill="#f6e9b8" stroke="${INK}" stroke-width="3"/><circle cx="412" cy="102" r="24" fill="${IND}"/></g>
        <g data-slot="sun" data-box="360 370 80 80"><circle cx="400" cy="410" r="36" fill="${RED}" stroke="${INK}" stroke-width="3"/></g>
      </g>
    </g>
    <rect class="ln rough" x="250" y="30" width="300" height="230" rx="150" stroke-width="5"/>
    <path class="ln" d="M400,30 V260M250,160 H550" stroke-width="3"/>
    <g data-slot="clock" data-box="604 144 112 112">
      <circle cx="660" cy="200" r="52" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
      <path class="ln thin" d="M660,154 v8M660,238 v8M614,200 h8M698,200 h8"/>
      <path class="ln" d="M660,200 L684,214"/>
    </g>
    <path class="ln hand" d="M660,200 V162" stroke="${RED}" stroke-width="4"/>
    <circle cx="660" cy="200" r="5" fill="${INK}"/>
    <g class="swell" data-slot="dough-rise" data-box="258 300 284 104">
      <path d="M262,400 C262,300 538,300 538,400Z" fill="#f6e3b4" stroke="${INK}" stroke-width="4"/>
    </g>
    <g class="napper"><g transform="translate(424 384) rotate(78)">${W(0,0,.9,{sleep:1,hat:GRN})}</g>
      <text class="zzz" x="440" y="340">z</text><text class="zzz" style="animation-delay:-1.4s" x="456" y="326" font-size="22">z</text></g>
    <g data-slot="bowl" data-box="236 392 328 132" class="rough">
      <path d="M240,398 H560 C556,470 520,520 470,520 H330 C280,520 244,470 240,398Z" fill="#f7f1e3" stroke="${INK}" stroke-width="4"/>
      <path d="M252,440 C300,456 500,456 548,440" fill="none" stroke="${IND}" stroke-width="7"/>
      <path d="M262,462 C310,476 490,476 538,462" fill="none" stroke="${IND}" stroke-width="3"/>
    </g>
    <g transform="translate(176 512) rotate(-64)">${W(0,0,1,{sleep:1})}</g>
    <text class="zzz" x="150" y="440">Z</text><text class="zzz" style="animation-delay:-1s" x="170" y="420" font-size="22">z</text>
    <g transform="translate(626 512) rotate(64)">${W(0,0,1,{sleep:1,hat:IND})}</g>
    <text class="zzz" style="animation-delay:-2s" x="640" y="430">Z</text>`);
};

/* ── 4 OVEN ── */
ART.oven=()=>{
  let bricks='';
  for(let r=0;r<7;r++)for(let c=0;c<6;c++){const x=436+c*54+(r%2?27:0),y=210+r*44;bricks+=`<path d="M${x},${y} h30"/>`;}
  return svg(`
    ${ground()}
    <circle class="puff" cx="700" cy="150" r="16" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>
    <circle class="puff" style="animation-delay:-2s" cx="706" cy="150" r="12" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>
    <g data-slot="oven" data-box="420 120 340 404">
      <rect class="rough" x="672" y="130" width="52" height="90" fill="#a9553b" stroke="${INK}" stroke-width="4"/>
      <path class="rough" d="M428,520 V310 C428,160 752,160 752,310 V520Z" fill="#c8694a" stroke="${INK}" stroke-width="4"/>
      <clipPath id="ovc"><path d="M436,520 V310 C436,172 744,172 744,310 V520Z"/></clipPath><g clip-path="url(#ovc)" stroke="#8f4630" stroke-width="3" fill="none">${bricks}</g>
      <path d="M484,520 V380 C484,290 696,290 696,380 V520Z" fill="#2a1a12" stroke="${INK}" stroke-width="4"/>
    </g>
    <g class="glow">
      <ellipse cx="590" cy="490" rx="96" ry="60" fill="#f08a2c" opacity=".55"/>
      <g class="flame"><path d="M510,520 C500,470 530,460 526,420 C556,450 548,480 566,470 C570,430 596,410 590,370 C626,410 610,450 630,468 C640,440 660,440 656,410 C686,460 680,500 672,520Z" fill="#f2b23a" stroke="${RED}" stroke-width="3"/></g>
    </g>
    <g class="peel">
      <path class="ln" d="M262,474 L520,474" stroke-width="7"/>
      <ellipse cx="590" cy="476" rx="80" ry="12" fill="#b98958" stroke="${INK}" stroke-width="3"/>
      <g data-slot="bun-raw" data-box="526 404 128 76"><g transform="translate(590 472)">${B(62,{fill:'#f4dfae',crackc:'#e3c88d',base:'#f7ead0'})}</g></g>
      <g class="baked" data-slot="bun-baked" data-box="526 404 128 76"><g transform="translate(590 472)">${B(62)}</g></g>
      ${W(236,520,1.1,{cls:'walk'})}
    </g>
    <g class="ding">
      <g stroke="${RED}" stroke-width="5" fill="none"><path d="M590,372 v-34M532,392 l-24,-24M648,392 l24,-24"/></g>
      ${T('class="arttext" x="290" y="250" text-anchor="middle" font-size="54" transform="rotate(-10 290 250)"','叮！','チーン！','Ding!')}
    </g>
    <g class="rough"><path d="M60,520 h110 v-22 h-110Z M80,498 h80 v-22 h-80Z" fill="#b98958" stroke="${INK}" stroke-width="3"/>
      <circle cx="60" cy="509" r="11" fill="#e2cfa6" stroke="${INK}" stroke-width="3"/><circle cx="80" cy="487" r="11" fill="#e2cfa6" stroke="${INK}" stroke-width="3"/></g>
    ${W(126,476,.8,{hat:IND,cls:'cheer'})}`);
};

/* ── 5 BUTTER ── */
ART.butter=()=>svg(`
    ${ground(548)}
    <g data-slot="plate" data-box="160 486 480 64" class="rough"><ellipse cx="400" cy="516" rx="236" ry="28" fill="#f7f1e3" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="400" cy="514" rx="190" ry="18" fill="none" stroke="${IND}" stroke-width="3"/></g>
    <g data-slot="bun-bottom" data-box="244 420 312 96">
      <path d="M250,440 V476 C250,524 550,524 550,476 V440Z" fill="#f3cf8b" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="400" cy="440" rx="150" ry="20" fill="#fbeecb" stroke="${INK}" stroke-width="4"/>
    </g>
    <g class="butter" data-slot="butter" data-box="296 396 208 50">
      <path d="M306,402 H494 Q500,402 500,408 V436 Q500,442 494,442 H306 Q300,442 300,436 V408 Q300,402 306,402Z" fill="#ffe680" stroke="${INK}" stroke-width="4"/>
      <path d="M312,410 h60" stroke="#fff8c9" stroke-width="5" fill="none"/>
    </g>
    <g class="riders">${W(350,402,.75,{arms:'up',cls:'cheer'})}${W(450,402,.75,{arms:'up',cls:'cheer',hat:IND,delay:-.25})}</g>
    <g class="lid"><g data-slot="bun-top" data-box="244 250 312 160"><g transform="translate(400 402)">${B(150,{base:GOLD})}</g></g></g>
    <g class="fin">
      <g fill="none" stroke="${INK}" stroke-width="3">
        <path class="steam" d="M340,236 q-14,-18 0,-36 q14,-18 0,-36"/>
        <path class="steam" style="animation-delay:-.9s" d="M400,226 q-14,-18 0,-36 q14,-18 0,-36"/>
        <path class="steam" style="animation-delay:-1.7s" d="M460,236 q-14,-18 0,-36 q14,-18 0,-36"/></g>
      <path d="M300,430 q-10,22 -2,34 q10,-10 6,-34Z" fill="#ffe680" stroke="${INK}" stroke-width="3"/>
      ${T('class="arttext" x="630" y="250" text-anchor="middle" font-size="42" transform="rotate(8 630 250)"','滋～','じゅわ～','Sizzle~')}
    </g>
    ${W(712,548,1,{cls:'cheer',hat:GOLD,delay:-.25})}`);

/* ── FINALE ── */
ART.parade=()=>{
  let t='';
  t+=W(0,520,1.05,{arms:'up',cls:'walk'});
  t+=`<g class="walk"><path class="ln" d="M27,452 V300" stroke-width="5"/><path d="M27,304 H140 L118,336 L140,368 H27Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>
      ${T('x="74" y="346" text-anchor="middle" font-size="24" font-weight="900" fill="#f2e6cf"','出爐喇','焼きたて','FRESH')}</g>`;
  for(let i=0;i<9;i++) t+=C(170+i*118,520,.82+((i*7)%3)*.09,{hat:HATS[i%4],delay:-i*.11,r:24+(i%3)*4});
  [1290,1350,1430,1490].forEach((x,i)=>t+=W(x,520,.9,{arms:'up',cls:'walk',hat:HATS[i],delay:-i*.12}));
  t+=`<g transform="translate(1390 462)"><g class="walk">${B(128)}</g></g>`;
  t+=C(1700,520,.7,{cls:'run',hat:GRN,r:18});
  return svg(`
    <g data-slot="shop" data-box="520 196 250 328" class="rough">
      <rect x="540" y="270" width="210" height="250" fill="#ead9b6" stroke="${INK}" stroke-width="4"/>
      <path d="M520,270 L560,206 H730 L770,270Z" fill="${IND}" stroke="${INK}" stroke-width="4"/>
      <rect x="566" y="216" width="158" height="40" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>
      <text x="645" y="246" text-anchor="middle" font-size="26" font-family="var(--zh)" font-weight="900" fill="${INK}">晨燒餅店</text>
      <rect x="590" y="340" width="110" height="180" fill="#2a1a12" stroke="${INK}" stroke-width="4"/>
      <path d="M584,336 H706 V400 L676,388 V400 L645,388 L614,400 V388 L584,400Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>
      <text x="645" y="376" text-anchor="middle" font-size="28" font-family="var(--zh)" font-weight="900" fill="#f2e6cf">晨</text>
    </g>
    ${ground()}
    <g class="train">${t}</g>`);
};

document.querySelectorAll('[data-art]').forEach(el=>el.innerHTML=ART[el.dataset.art]());

/* ── replaceable image slots ── */
const NS='http://www.w3.org/2000/svg';
const slots=[...document.querySelectorAll('[data-slot]')], seen=new Map();
slots.forEach(g=>{
  const [x,y,w,h]=g.dataset.box.split(' ').map(Number), n=g.dataset.slot;
  if(!seen.has(n))seen.set(n,`${w} × ${h}`);
  const m=document.createElementNS(NS,'g');m.setAttribute('class','slotmark');
  m.innerHTML=`<rect x="${x}" y="${y}" width="${w}" height="${h}"/><text x="${x+4}" y="${y+13}">${n}.png</text>`;
  g.appendChild(m);
});
seen.forEach((size,n)=>{
  const im=new Image();
  im.onload=()=>document.querySelectorAll(`[data-slot="${n}"]`).forEach(g=>{
    const [x,y,w,h]=g.dataset.box.split(' ');
    [...g.children].forEach(c=>{if(!c.classList.contains('slotmark'))c.style.display='none';});
    const i=document.createElementNS(NS,'image');
    i.setAttribute('href',im.src);i.setAttribute('x',x);i.setAttribute('y',y);i.setAttribute('width',w);i.setAttribute('height',h);
    g.prepend(i);
  });
  im.src=`images/${n}.png`;
});
document.getElementById('slotTable').innerHTML=[...seen].map(([n,s])=>`<tr><td>images/${n}.png</td><td>${s}</td></tr>`).join('');
document.getElementById('toggleSlots').onclick=()=>document.body.classList.toggle('show-slots');

/* ── scroll driver ── */
const scenes=[...document.querySelectorAll('.scene')], now=document.getElementById('now'), root=document.documentElement;
const clamp=v=>Math.max(0,Math.min(1,v));
let ticking=false;
function frame(){
  ticking=false;
  const vh=innerHeight;let current=scenes[0];
  for(const s of scenes){
    const r=s.getBoundingClientRect();
    if(r.bottom<-50||r.top>vh+50)continue;
    const p=clamp(-r.top/(r.height-vh));
    s.style.setProperty('--p',p.toFixed(4));
    s.style.setProperty('--p1',clamp(p/.4).toFixed(4));
    s.style.setProperty('--p2',clamp((p-.4)/.3).toFixed(4));
    s.style.setProperty('--p3',clamp((p-.7)/.3).toFixed(4));
    s.style.setProperty('--b',Math.abs(Math.sin(p*Math.PI*5)).toFixed(4));
    s.style.setProperty('--b2',Math.abs(Math.cos(p*Math.PI*5)).toFixed(4));
    if(r.top<=vh*.5)current=s;
  }
  now.textContent=current.dataset[document.body.dataset.lang];
  const max=root.scrollHeight-vh;
  root.style.setProperty('--all',max>0?clamp(scrollY/max).toFixed(4):0);
}
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',onScroll);
const HTML_LANG={zh:'zh-Hant',ja:'ja',en:'en'};
function setLang(l){
  document.body.dataset.lang=l;root.lang=HTML_LANG[l];
  document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===l));
  frame();
}
document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>setLang(b.dataset.set));
const nav=(navigator.language||'zh').toLowerCase();
setLang(nav.startsWith('ja')?'ja':nav.startsWith('en')?'en':'zh');
