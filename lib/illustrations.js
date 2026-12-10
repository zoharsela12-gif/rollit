/* Static SVG illustrations for the landing page, in the same style as the
   hero commute animation. Each function returns SVG markup as a string. */

export function sameMorningScene(name, mode) {

  const ink='#11160b',skin='#c98b62',hair='#3a2618',jn='#3c5d8f',jn2='#4a6da0',ring='#2fbf5a',lime='#e3e52b',mid='rgba(17,22,11,.16)',lite='rgba(17,22,11,.08)',paper='#fafbf3';
  const F=214; // floor
  const wheel=(x,y,r,cls)=>`<g transform="translate(${x},${y})"><g class="${cls||''}"><circle r="${r}" fill="${ink}"/><circle r="${r*.62}" fill="none" stroke="${ring}" stroke-width="2.4"/><line x1="${-r*.55}" x2="${r*.55}" stroke="#7a8466" stroke-width="2"/></g></g>`;
  const rollit=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="#8b9380" stroke="${ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.2" fill="${lime}"/>`;
  // folded scooter standing upright on the Rollit wheel. origin = floor under the rear wheel
  const up=(x,y,tilt=0,spin)=>`<g transform="translate(${x},${y}) rotate(${tilt})">
    <rect x="-5" y="-128" width="10" height="116" rx="3" fill="${ink}"/>
    <path d="M11,-118 V-24 M5,-24 H17" stroke="${ink}" stroke-width="6" stroke-linecap="round" fill="none"/>
    ${wheel(0,-128,12,spin)}${wheel(0,-12,12,spin)}
    <path d="M-4,-14 L-15,-7" stroke="${lime}" stroke-width="5" stroke-linecap="round"/>${rollit(-15,-6.5)}</g>`;
  // folded scooter lying flat. origin = floor centre
  const flat=(x,y,rot=0)=>`<g transform="translate(${x},${y}) rotate(${rot})">
    <rect x="-60" y="-20" width="116" height="8" rx="3" fill="${ink}"/>
    <path d="M-50,-28 H48 M48,-34 V-22" stroke="${ink}" stroke-width="6" stroke-linecap="round" fill="none"/>
    ${wheel(-56,-12,12)}${wheel(56,-12,12)}</g>`;
  // person, faces right. origin = floor between the feet
  const person=(x,y,o={})=>{
    const {hand=[30,-96],hand2=null,lean=0,step=0,sit=false,sweat=false,cls='',ghost=false}=o;
    const up_=sit?30:0;
    const legs=sit?`<path d="M0,-48 L30,-48 L30,-3" fill="none" stroke="${jn}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M4,-48 L34,-46 L36,-3" fill="none" stroke="${jn2}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="34" cy="-2" rx="8" ry="4" fill="${ink}"/><ellipse cx="40" cy="-2" rx="8" ry="4" fill="${ink}"/>`
      :`<path d="M0,-78 L${1-step*.5},-40 L${-4-step},-3" fill="none" stroke="${jn}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M4,-78 L${7+step*.5},-40 L${8+step},-3" fill="none" stroke="${jn2}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${-step}" cy="-2" rx="8" ry="4" fill="${ink}"/><ellipse cx="${12+step}" cy="-2" rx="8" ry="4" fill="${ink}"/>`;
    const arm=(h,c)=>{const s=[6,-116],e=[(s[0]+h[0])/2,(s[1]+h[1])/2+10];return `<path d="M${s[0]},${s[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M${s[0]},${s[1]} L${(s[0]+e[0])/2},${(s[1]+e[1])/2}" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`};
    const body=`<path d="M-9,-76 Q-11,-118 0,-122 L10,-122 Q18,-110 12,-76 Z" fill="${ink}"/><rect x="-2" y="-132" width="7" height="12" fill="${skin}"/><circle cx="3" cy="-142" r="12" fill="${skin}"/><path d="M-9,-142 a12,12 0 0 1 24,-4 q-6,-6 -14,-2 q-4,4 -10,6 z" fill="${hair}"/><circle cx="-10" cy="-150" r="6.5" fill="${hair}"/><circle cx="11" cy="-144" r="1.6" fill="${ink}"/>`;
    const drops=sweat?`<g class="sw"><path d="M22,-156 q3,5 0,7 q-3,-2 0,-7z" fill="#5aa0e0"/><path d="M28,-142 q3,5 0,7 q-3,-2 0,-7z" fill="#5aa0e0"/></g>`:'';
    if(ghost)return `<g transform="translate(${x},${y})" opacity=".35"><path d="M0,-78 L0,-3 M4,-78 L6,-3" stroke="${ink}" stroke-width="10" stroke-linecap="round"/><path d="M-9,-76 Q-11,-118 0,-122 L10,-122 Q18,-110 12,-76 Z" fill="${ink}"/><circle cx="3" cy="-142" r="12" fill="${ink}"/></g>`;
    return `<g transform="translate(${x},${y})"><g class="${cls}"><g transform="rotate(${lean})">${legs}<g transform="translate(0,${up_})">${hand2?arm(hand2,'#b57a54'):''}${body}${arm(hand,skin)}${drops}</g></g></g></g>`;
  };
  const floor=`<rect x="0" y="${F}" width="400" height="26" fill="${mid}"/><path d="M0,${F} H400" stroke="${ink}" stroke-width="3"/>`;
  const S={
    home:{
      bg:`${floor}<rect x="318" y="60" width="58" height="154" rx="3" fill="${lite}" stroke="${ink}" stroke-width="3"/><circle cx="328" cy="140" r="3" fill="${ink}"/><rect x="160" y="58" width="56" height="40" rx="3" fill="none" stroke="${ink}" stroke-width="3"/><path d="M172,90 l12,-14 l10,10 l8,-6 l10,10" fill="none" stroke="${ink}" stroke-width="2.4"/><path d="M28,40 V${F}" stroke="${ink}" stroke-width="3"/>`,
      b:`<g class="hv">${flat(190,F)}</g>${person(292,F,{hand:[-6,-86],lean:-4,step:8})}`,
      a:`<g class="mv">${up(58,F,0,'sp')}${person(110,F,{hand:[-46,-134]})}</g>`},
    stairs:{
      bg:`${floor}<path d="M120,${F} V194 H160 V174 H200 V154 H240 V134 H280 V114 H400 V${F} Z" fill="${mid}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><rect x="320" y="34" width="56" height="34" rx="7" fill="${ink}"/><rect x="330" y="41" width="36" height="16" rx="4" fill="${lime}"/>`,
      b:`<g class="hv">${person(214,174,{hand:[34,-88],hand2:[20,-80],lean:-7,step:6,sweat:true})}${flat(250,96,-14)}</g>`,
      a:`<g class="mv">${up(82,F,-10,'sp')}${person(124,F,{hand:[-28,-132],step:10})}</g><path d="M28,${F-30} h22 M18,${F-50} h26 M30,${F-70} h18" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`},
    train:{
      bg:`<rect x="0" y="0" width="400" height="240" fill="${lite}"/>${floor}<rect x="24" y="34" width="352" height="70" rx="16" fill="${paper}" stroke="${ink}" stroke-width="3"/><path d="M140,34 V104 M260,34 V104" stroke="${ink}" stroke-width="3"/><path d="M200,0 V${F}" stroke="${ink}" stroke-width="6" stroke-linecap="round"/><rect x="0" y="150" width="400" height="8" fill="${lime}" opacity=".9"/>`,
      b:`${person(320,F,{ghost:true})}<g class="hv">${person(150,F,{hand:[40,-90],hand2:[26,-84],lean:-3,sweat:true})}${flat(206,118,-4)}</g>`,
      a:`${person(330,F,{ghost:true})}<g class="mv">${up(236,F,0,'sp')}${person(180,F,{hand:[18,-128]})}</g>`},
    office:{
      bg:`${floor}`,
      b:`<rect x="0" y="0" width="400" height="${F}" fill="${lite}"/><path d="M60,${F} l30,-60 M150,${F} l30,-60 M240,${F} l30,-60 M330,${F} l30,-60" stroke="${ink}" stroke-width="3" opacity=".5"/><rect x="40" y="50" width="12" height="164" fill="${ink}"/><text x="46" y="44" font-size="22" font-weight="900" text-anchor="middle" fill="${ink}">P</text><g class="hv">${flat(180,F,0)}</g><path d="M60,${F-30} q20,-12 50,-6" fill="none" stroke="${ink}" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`,
      a:`<rect x="270" y="40" width="110" height="74" rx="5" fill="#dfe9b8" stroke="${ink}" stroke-width="3"/><path d="M325,40 V114 M270,77 H380" stroke="${ink}" stroke-width="3"/><rect x="150" y="140" width="170" height="9" rx="3" fill="${ink}"/><rect x="160" y="148" width="7" height="66" fill="${ink}"/><rect x="304" y="148" width="7" height="66" fill="${ink}"/><path d="M200,140 l6,-36 h52 l-4,36 z" fill="#8b9380"/><circle cx="230" cy="121" r="4" fill="${lime}"/><rect x="286" y="116" width="16" height="24" rx="3" fill="${ink}"/><circle cx="294" cy="104" r="13" fill="#9fcb34"/><g class="mv">${up(70,F,0,'sp')}${person(120,F,{hand:[-44,-132]})}</g>`},
    cafe:{
      bg:`${floor}`,
      b:`<rect x="0" y="0" width="400" height="${F}" fill="${lite}"/><rect x="200" y="40" width="176" height="130" rx="6" fill="${paper}" stroke="${ink}" stroke-width="3"/><path d="M200,70 H376" stroke="${ink}" stroke-width="3"/><path d="M220,40 l10,30 h24 l10,-30 M264,40 l10,30 h24 l10,-30 M308,40 l10,30 h24 l10,-30" fill="${lime}" opacity=".6"/>${person(300,168,{hand:[22,-96],sit:true})}<rect x="290" y="128" width="60" height="6" fill="${ink}"/><rect x="82" y="40" width="8" height="174" fill="${ink}"/><circle cx="86" cy="36" r="9" fill="${ink}"/><g class="hv">${up(120,F,-16)}</g><path d="M88,150 a14,14 0 1 0 24,6" fill="none" stroke="#b2412f" stroke-width="5" stroke-linecap="round"/>`,
      a:`<rect x="0" y="0" width="400" height="${F}" fill="${lite}"/><rect x="20" y="34" width="90" height="70" rx="6" fill="${paper}" stroke="${ink}" stroke-width="3"/><path d="M65,34 V104" stroke="${ink}" stroke-width="3"/><ellipse cx="270" cy="146" rx="62" ry="7" fill="${ink}"/><rect x="266" y="146" width="8" height="68" fill="${ink}"/><rect x="246" y="208" width="48" height="6" rx="3" fill="${ink}"/><path d="M236,128 h20 v10 a10,10 0 0 1 -20,0 z" fill="${paper}" stroke="${ink}" stroke-width="2.4"/>${person(196,F,{hand:[42,-90],sit:true})}<rect x="170" y="166" width="48" height="8" rx="3" fill="${ink}"/><rect x="172" y="174" width="6" height="40" fill="${ink}"/><g class="mv">${up(130,F,0,'sp')}</g>`}
  };
  const s = S[name];
  return s.bg + s[mode];
}

export function lineBreakScene(mobile, label, dir) {

  const ink='#11160b',skin='#c98b62',hair='#3a2618',ring='#2fbf5a',lime='#e3e52b';
  const rider=`<g class="bob"><g transform="scale(-1,1)">
    <path d="M-62,-15 H52 a5,5 0 0 1 5,5 v2 H-62 z" fill="${ink}"/>
    <path d="M-58,-14 L-66,-26" stroke="${lime}" stroke-width="5" stroke-linecap="round"/><circle cx="-66" cy="-26" r="6.5" fill="#8b9380" stroke="${ink}" stroke-width="2"/><circle cx="-66" cy="-26" r="2.2" fill="${lime}"/>
    <circle cx="-60" cy="-12" r="12" fill="${ink}"/><circle cx="-60" cy="-12" r="7.4" fill="none" stroke="${ring}" stroke-width="2.4"/>
    <circle cx="56" cy="-12" r="12" fill="${ink}"/><circle cx="56" cy="-12" r="7.4" fill="none" stroke="${ring}" stroke-width="2.4"/>
    <path d="M52,-12 L44,-118" stroke="${ink}" stroke-width="6" stroke-linecap="round"/><path d="M36,-120 H54" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(0,-15)">
      <path d="M0,-78 L-3,-40 L-16,-3" fill="none" stroke="#3c5d8f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4,-78 L8,-40 L6,-3" fill="none" stroke="#4a6da0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="-12" cy="-2" rx="8" ry="4" fill="${ink}"/><ellipse cx="10" cy="-2" rx="8" ry="4" fill="${ink}"/>
      <path d="M-9,-76 Q-11,-118 0,-122 L10,-122 Q18,-110 12,-76 Z" fill="${ink}"/>
      <rect x="-2" y="-132" width="7" height="12" fill="${skin}"/><circle cx="3" cy="-142" r="12" fill="${skin}"/>
      <path d="M-9,-142 a12,12 0 0 1 24,-4 q-6,-6 -14,-2 q-4,4 -10,6 z" fill="${hair}"/>
      <path d="M-8,-150 q-14,-2 -26,6 q12,-12 24,-12z" fill="${hair}"/><circle cx="-10" cy="-150" r="6.5" fill="${hair}"/>
      <path d="M11,-139 q3,3 6,0" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="11" cy="-145" r="1.6" fill="${ink}"/>
      <path d="M6,-116 L25,-99 L44,-101" fill="none" stroke="${skin}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M6,-116 L15,-107" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>
    </g></g></g>`;
  // folded scooter lying in the grey, local origin on its floor
  const flat=`<g><rect x="-58" y="-20" width="112" height="8" rx="3" class="gt"/><path d="M-48,-28 H46 M46,-34 V-22" class="gl" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="-54" cy="-10" r="10" class="gt"/><circle cx="52" cy="-10" r="10" class="gt"/></g>`;
  const scene=(W,dropX,rx,k,label,dir)=>{
    const G=232,L=318,ex=dropX-70;
    let cracks='';for(let x=ex-20,i=0;x>10;x-=W>600?78:46,i++){cracks+=`<path d="M${x},${L} l-8,${i%2?7:-6} l-10,${i%2?-4:5}" class="gl" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
    let speed='';for(let i=0;i<4;i++){speed+=`<rect x="${rx+40*k+i*14}" y="${G-(28+i*26)*k}" width="${(46-i*6)*k}" height="${3*k}" rx="2" fill="${ink}" opacity=".35"/>`}
    return `<rect class="zl" x="0" y="0" width="${W}" height="${G+6}"/>
      <path class="zg" d="M0,${G+6} H${dropX} C${dropX-20},${G+40} ${ex+16},${L} ${ex},${L} V340 H0 Z"/>
      <path d="M${W},${G} H${dropX}" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M${dropX},${G} C${dropX-20},${G+40} ${ex+16},${L} ${ex},${L}" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 0"/>
      <path d="M${ex},${L} H6" class="gl" stroke-width="5" stroke-dasharray="26 14" stroke-linecap="round"/>${cracks}
      <g class="speed">${speed}</g>
      <g transform="translate(${rx},${G-3}) scale(${k})">${rider}</g>
      <g transform="translate(${ex*.3},${L-3}) scale(${k*.7}) rotate(-4)">${flat}</g>
      <text x="${dir==='rtl'?ex-24:24}" y="${L-44}" direction="${dir}" font-family="Rubik,sans-serif" font-weight="800" font-size="${W>600?30:19}" class="gt">${label}</text>`;
  };
  return mobile ? scene(400, 262, 318, .9, label, dir) : scene(1200, 560, 880, 1.25, label, dir);
}
