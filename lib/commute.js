/**
 * Commute animation for the hero: ride, fold, train, unfold, ride, desk.
 * Draws into an <svg> inside `host` and drives the caption list.
 * mirror=true runs the trip right to left (Hebrew); false runs left to right.
 * Returns { setPlaying, destroy }.
 */
export function startCommute({ host, sv, stepsEl, mirror, onPlayingChange }) {
  const NS = 'http://www.w3.org/2000/svg';
  const C={ink:'#11160b',far:'rgba(17,22,11,.07)',mid:'rgba(17,22,11,.13)',tree:'#9fcb34',treeD:'#86b52a',jeans:'#3c5d8f',skin:'#c98b62',hair:'#3a2618',ring:'#2fbf5a',rollit:'#e3e52b',win:'#e3e52b',train:'#fafbf3'};
  // timeline: [start,end,step]
  const T=[[0,3,0],[3,4.4,1],[4.4,6.6,2],[6.6,9.6,3],[9.6,11,4],[11,14,5],[14,17.5,6]];
  const LOOP=17.5;
  const lerp=(a,b,k)=>a+(b-a)*k, cl=k=>Math.max(0,Math.min(1,k));
  const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  const seg=(t,a,b)=>cl((t-a)/(b-a));
  // camera position along the world
  const cam=t=>{
    if(t<3)return lerp(0,900,t/3);
    if(t<4.4)return 900;
    if(t<6.6)return lerp(900,1200,eio(seg(t,4.4,6.6)));
    if(t<9.6)return lerp(1200,2800,eio(seg(t,6.6,9.6)));
    if(t<11)return 2800;
    if(t<14)return lerp(2800,3560,eio(seg(t,11,14)));
    return 3560;
  };
  let W=0,H=0,G=0,S=1,K=1,parts={};
  const el=(tag,at,par)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);(par||sv).appendChild(e);return e};
  const build=()=>{
    W=host.clientWidth;H=host.clientHeight;if(!W||!H)return;
    sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.innerHTML='';
    S=H/400;G=H-Math.round(34*S);K=S*1.25*(W<600?1.35:1);
    // mirror so the trip runs right to left
    const root=el('g',mirror?{transform:`translate(${W},0) scale(-1,1)`}:{});
    const far=el('g',{},root),world=el('g',{},root),train=el('g',{opacity:0},root),office=el('g',{opacity:0},root),actor=el('g',{},root),front=el('g',{},root);
    // far skyline, parallax
    let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
    for(let x=-800;x<5200;x+=70+rnd()*60){const h=(60+rnd()*150)*S,w=(50+rnd()*60)*S;el('rect',{x,y:G-h,width:w,height:h,fill:C.far},far)}
    // ground
    el('rect',{x:-2000,y:G,width:9000,height:H,fill:C.ink},world);
    for(let x=-400;x<5000;x+=46*S)el('rect',{x,y:G+12*S,width:22*S,height:3*S,fill:'rgba(227,229,43,.35)'},world);
    // home
    const hx=-170;
    el('path',{d:`M${hx-110*S},${G} v${-150*S} l${110*S},${-80*S} l${110*S},${80*S} v${150*S} z`,fill:C.mid},world);
    el('rect',{x:hx-26*S,y:G-74*S,width:52*S,height:74*S,rx:4*S,fill:C.ink},world);
    el('rect',{x:hx-84*S,y:G-128*S,width:40*S,height:34*S,rx:3*S,fill:'rgba(255,255,255,.6)'},world);
    // trees and lamps along the roads
    const tree=x=>{el('rect',{x:x-3*S,y:G-70*S,width:6*S,height:70*S,fill:C.ink},world);el('circle',{cx:x,cy:G-92*S,r:34*S,fill:C.tree},world);el('circle',{cx:x+16*S,cy:G-80*S,r:22*S,fill:C.treeD},world)};
    const lamp=x=>{el('rect',{x:x-2*S,y:G-150*S,width:4*S,height:150*S,fill:C.ink},world);el('rect',{x:x-2*S,y:G-152*S,width:26*S,height:6*S,rx:3*S,fill:C.ink},world);el('circle',{cx:x+22*S,cy:G-143*S,r:5*S,fill:C.win},world)};
    [120,420,700,2980,3260].forEach(tree);[270,560,3120,3420].forEach(lamp);
    // station canopy + stairs pictogram
    const sx=1000;
    el('rect',{x:sx,y:G-250*S,width:520*S,height:16*S,rx:4*S,fill:C.ink},world);
    for(let i=0;i<4;i++)el('rect',{x:sx+(30+i*150)*S,y:G-234*S,width:8*S,height:234*S,fill:C.ink},world);
    for(let i=0;i<5;i++)el('rect',{x:sx+(60+i*22)*S,y:G-(i+1)*20*S,width:(130-i*22)*S,height:20*S,fill:C.mid},world);
    // station sign: train pictogram
    el('rect',{x:sx+330*S,y:G-222*S,width:64*S,height:44*S,rx:8*S,fill:C.ink},world);
    el('rect',{x:sx+342*S,y:G-214*S,width:40*S,height:22*S,rx:5*S,fill:C.win},world);
    el('circle',{cx:sx+350*S,cy:G-186*S,r:3*S,fill:C.win},world);el('circle',{cx:sx+374*S,cy:G-186*S,r:3*S,fill:C.win},world);
    // exit station
    const ex=2720;
    el('rect',{x:ex-120*S,y:G-250*S,width:360*S,height:16*S,rx:4*S,fill:C.ink},world);
    for(let i=0;i<3;i++)el('rect',{x:ex+(-100+i*150)*S,y:G-234*S,width:8*S,height:234*S,fill:C.ink},world);
    // office building
    const ox=3420;
    el('rect',{x:ox-40*S,y:G-330*S,width:300*S,height:330*S,fill:C.ink},world);
    for(let r=0;r<6;r++)for(let c=0;c<4;c++)el('rect',{x:ox+(-14+c*66)*S,y:G+(-310+r*44)*S,width:44*S,height:26*S,rx:3*S,fill:(r*4+c)%3?'rgba(227,229,43,.85)':'rgba(227,229,43,.35)'},world);
    // desk inside, at the end of the trip
    // office interior, shown at the end of the trip
    {const k=K,X=v=>W/2+v*k,Y=v=>G+v*k;
     el('rect',{x:-10,y:0,width:W+20,height:G,fill:'#f1f4e6'},office);
     el('rect',{x:X(-40),y:Y(-250),width:260*k,height:150*k,rx:6*k,fill:'#dfe9b8',stroke:C.ink,'stroke-width':4*k},office);
     el('path',{d:`M${X(90)} ${Y(-250)} V${Y(-100)} M${X(-40)} ${Y(-175)} H${X(220)}`,stroke:C.ink,'stroke-width':4*k},office);
     el('rect',{x:X(-270),y:Y(-74),width:170*k,height:9*k,rx:3*k,fill:C.ink},office);
     el('rect',{x:X(-260),y:Y(-66),width:7*k,height:66*k,fill:C.ink},office);el('rect',{x:X(-114),y:Y(-66),width:7*k,height:66*k,fill:C.ink},office);
     el('path',{d:`M${X(-220)} ${Y(-74)} l${6*k} ${-36*k} h${52*k} l${-4*k} ${36*k} z`,fill:'#8b9380'},office);
     el('circle',{cx:X(-190),cy:Y(-93),r:4*k,fill:C.rollit},office);
     el('rect',{x:X(-140),y:Y(-100),width:16*k,height:24*k,rx:3*k,fill:C.ink},office);
     el('circle',{cx:X(-132),cy:Y(-112),r:13*k,fill:C.tree},office);
     el('rect',{x:-10,y:G,width:W+20,height:H,fill:'#cfd5bd'},office);}
    // train car, follows the camera
    const tw=560*S,th=200*S;
    el('rect',{x:W/2-tw/2,y:G-th-14*S,width:tw,height:th,rx:28*S,fill:C.train,stroke:C.ink,'stroke-width':5*S},train);
    el('rect',{x:W/2-tw/2+20*S,y:G-th+10*S,width:tw-40*S,height:90*S,rx:12*S,fill:'rgba(17,22,11,.08)'},train);
    el('rect',{x:W/2-tw/2,y:G-60*S,width:tw,height:10*S,fill:C.rollit},train);
    el('circle',{cx:W/2-tw/2+70*S,cy:G-8*S,r:14*S,fill:C.ink},train);el('circle',{cx:W/2+tw/2-70*S,cy:G-8*S,r:14*S,fill:C.ink},train);
    const speed=el('g',{},train);
    for(let i=0;i<6;i++)el('rect',{x:0,y:G-(40+i*26)*S,width:(60+i*17%40)*S,height:3*S,rx:2*S,fill:'rgba(17,22,11,.25)','data-i':i},speed);
    // actor: scooter + rider, drawn in local units, ground at y=0
    const A=el('g',{},actor);
    const sc=el('g',{},A),body=el('g',{},sc);
    const wheel=(cx,cy,r,ring)=>{const g=el('g',{transform:`translate(${cx},${cy})`},body);el('circle',{r,fill:C.ink},g);el('circle',{r:r*.62,fill:'none',stroke:ring,'stroke-width':2.4},g);const sp=el('line',{x1:-r*.55,y1:0,x2:r*.55,y2:0,stroke:'#7a8466','stroke-width':2},g);return sp};
    el('path',{d:'M-62,-15 H52 a5,5 0 0 1 5,5 v2 H-62 z',fill:C.ink},body);
    // Rollit bracket and wheel
    el('path',{d:'M-58,-14 L-66,-26',stroke:C.rollit,'stroke-width':5,'stroke-linecap':'round'},body);
    const halo=el('circle',{cx:-66,cy:-26,r:12,fill:'none',stroke:'#fafbf3','stroke-width':2.5,opacity:0},body);
    el('circle',{cx:-66,cy:-26,r:6.5,fill:'#8b9380',stroke:C.ink,'stroke-width':2},body);
    el('circle',{cx:-66,cy:-26,r:2.2,fill:C.rollit},body);
    const sp1=wheel(-60,-12,12,C.ring),sp2=wheel(56,-12,12,C.ring);
    const stem=el('g',{},body);
    el('path',{d:'M52,-12 L44,-118',stroke:C.ink,'stroke-width':6,'stroke-linecap':'round'},stem);
    el('path',{d:'M36,-120 H54',stroke:C.ink,'stroke-width':6,'stroke-linecap':'round'},stem);
    el('circle',{cx:47,cy:-84,r:3,fill:'#c0392b'},stem);
    // rider
    const rd=el('g',{},A);
    const legB=el('path',{fill:'none',stroke:C.jeans,'stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'},rd);
    const legF=el('path',{fill:'none',stroke:'#4a6da0','stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'},rd);
    const shoeB=el('ellipse',{rx:8,ry:4,fill:C.ink},rd),shoeF=el('ellipse',{rx:8,ry:4,fill:C.ink},rd);
    el('path',{d:'M-9,-76 Q-11,-118 0,-122 L10,-122 Q18,-110 12,-76 Z',fill:C.ink},rd);
    el('rect',{x:-2,y:-132,width:7,height:12,fill:C.skin},rd);
    el('circle',{cx:3,cy:-142,r:12,fill:C.skin},rd);
    el('path',{d:'M-9,-142 a12,12 0 0 1 24,-4 q-6,-6 -14,-2 q-4,4 -10,6 z',fill:C.hair},rd);
    el('circle',{cx:-10,cy:-150,r:6.5,fill:C.hair},rd);
    el('circle',{cx:11,cy:-144,r:1.6,fill:C.ink},rd);
    const arm=el('path',{fill:'none',stroke:C.skin,'stroke-width':7,'stroke-linecap':'round','stroke-linejoin':'round'},rd);
    const sleeve=el('path',{fill:'none',stroke:C.ink,'stroke-width':9,'stroke-linecap':'round'},rd);
    // a soft shadow in front layer for depth
    el('ellipse',{cx:W/2,cy:G+3*S,rx:90*S,ry:5*S,fill:'rgba(17,22,11,.25)'},front);
    parts={far,world,train,office,speed,A,sc,body,stem,rd,legB,legF,shoeB,shoeF,arm,sleeve,sp1,sp2,halo};
  };
  const frame=t=>{
    if(!W)return;
    const p=parts,cx=cam(t);
    p.world.setAttribute('transform',`translate(${W/2-cx},0)`);
    p.far.setAttribute('transform',`translate(${-cx*.35},0)`);
    // states
    const fold=t<3?0:t<4.4?eio(seg(t,3,4.2)):t<9.6?1:t<11?1-eio(seg(t,9.7,10.8)):t<14?0:eio(seg(t,14,15.2));
    const stemA=-84*cl(fold*1.8), stand=-90*cl((fold-.45)/.55);
    const riding=fold<.02, inTrain=t>=6.6&&t<9.6;
    const walking=t>=4.4&&t<6.6;
    // train fade
    const tf=t<6.6?cl((t-6.3)/.3):t<9.6?1:1-cl((t-9.6)/.3);
    p.train.setAttribute('opacity',tf.toFixed(3));
    p.office.setAttribute('opacity',cl((t-13.7)/.4).toFixed(3));
    sv.style.opacity=Math.min(cl(t/.35),cl((LOOP-t)/.35)).toFixed(3);
    p.speed.querySelectorAll('rect').forEach((r,i)=>{const x=W/2+((-(t*900*(1+i*.15)+i*130))%(W+300)+W+300)%(W+300)-W/2-150;r.setAttribute('x',x)});
    // wheels spin with distance
    const rot=(cx/12)*57.3;
    p.sp1.setAttribute('transform',`rotate(${rot})`);p.sp2.setAttribute('transform',`rotate(${rot})`);
    p.stem.setAttribute('transform',`rotate(${stemA},52,-12)`);
    p.body.setAttribute('transform',`rotate(${stand},-60,-12)`);
    // highlight the Rollit wheel while folding
    const hl=(t>3.4&&t<4.6)||(t>14.6&&t<15.8)?Math.sin(((t*1.6)%1)*Math.PI):0;
    p.halo.setAttribute('opacity',hl.toFixed(2));p.halo.setAttribute('r',(10+hl*6).toFixed(1));
    // rider pose: on the deck when riding, beside the scooter otherwise
    const off=cl(fold*2);
    const rx=lerp(0,34,off), fy=lerp(-15,0,off);
    const ph=walking?Math.sin(t*9):0;
    const bob=walking?Math.abs(Math.cos(t*9))*2:0;
    p.rd.setAttribute('transform',`translate(${rx},${fy-bob})`);
    let fb,ff;
    if(riding){fb=[-16,0];ff=[6,0]}else{fb=[ph*14-2,0];ff=[-ph*14+4,0]}
    const knee=(f,dir)=>[(f[0]+2)/2+ (riding?4:6)*dir,-40];
    const kb=knee(fb,riding?1:1),kf=knee(ff,1);
    p.legB.setAttribute('d',`M0,-78 L${kb[0]},${kb[1]} L${fb[0]},${fb[1]-3}`);
    p.legF.setAttribute('d',`M4,-78 L${kf[0]},${kf[1]} L${ff[0]},${ff[1]-3}`);
    p.shoeB.setAttribute('cx',fb[0]+4);p.shoeB.setAttribute('cy',fb[1]-2);
    p.shoeF.setAttribute('cx',ff[0]+4);p.shoeF.setAttribute('cy',ff[1]-2);
    // hand: on the handlebar when riding, on the folded scooter's top otherwise
    const hand=riding?[44-rx,-116-fy]:[lerp(44,-66,cl(fold))-rx,lerp(-116,-120,cl(fold))-fy+bob];
    const sh=[6,-116];
    const el2=[(sh[0]+hand[0])/2+ (riding?0:-2),(sh[1]+hand[1])/2+10];
    p.arm.setAttribute('d',`M${sh[0]},${sh[1]} L${el2[0]},${el2[1]} L${hand[0]},${hand[1]}`);
    p.sleeve.setAttribute('d',`M${sh[0]},${sh[1]} L${lerp(sh[0],el2[0],.5)},${lerp(sh[1],el2[1],.5)}`);
    const bump=riding&&!inTrain?Math.sin(t*20)*.6:0;
    const sc=K;
    p.A.setAttribute('transform',`translate(${W/2},${G+bump}) scale(${sc})`);
    // captions
    stepsEl.forEach((li,i)=>{const [a,b]=T[i];const k=cl((t-a)/(b-a));li.style.setProperty('--p',t>=b?1:k.toFixed(3));li.classList.toggle('on',t>=a&&t<b)});
  };

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let acc = reduce ? 8 : 0, playing = !reduce, visible = true, raf = 0, last = 0;
  const tick = now => { raf = 0; if (!playing || !visible) return; if (last) acc += Math.min(.05, (now - last) / 1000); last = now; frame(acc % LOOP); raf = requestAnimationFrame(tick); };
  const go = () => { if (!raf && playing && visible) { last = 0; raf = requestAnimationFrame(tick); } };
  const ro = new ResizeObserver(() => { build(); frame(acc % LOOP); }); ro.observe(host);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; go(); }); io.observe(host);
  const onVis = () => { visible = !document.hidden; go(); };
  document.addEventListener('visibilitychange', onVis);
  window.__seek = x => { acc = x; frame(x); };
  build(); frame(acc); go();
  if (onPlayingChange) onPlayingChange(playing);
  return {
    setPlaying(v) { playing = v; if (onPlayingChange) onPlayingChange(playing); go(); },
    destroy() { if (raf) cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); sv.innerHTML = ''; delete window.__seek; },
  };
}
