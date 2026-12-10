/* 통인익스프레스 — 장면 일러스트 (SVG). 외부 이미지 없이 동작합니다.
   실제 사진으로 바꾸려면 ART(키) 대신 <img src="..."> 를 넣으면 됩니다. */
(function(){
let uid = 0;
const C = {ink:'#141414',sl:'#2b3438',sl2:'#3c474c',sl3:'#55636a',win:'#8fa3aa',lit:'#f4c46a',k:'#e74e0e',kd:'#a86b30',kl:'#f7c3a6',acc:'#ec4b1f',paper:'#f5f2ed',wood:'#d9a866',woodd:'#b9874a'};

function wrap(inner, o={}){
  const id = 'g'+(++uid);
  const top = o.night ? '#1f2a2e' : '#dfe8ea', bot = o.night ? '#2c3a3f' : '#f5f2ed';
  const ground = o.indoor ? '' : `<rect y="340" width="600" height="60" fill="${o.night?'#141a1c':'#141414'}"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${20+i*88}" y="368" width="44" height="4" fill="#f5f2ed" opacity=".8"/>`).join('')}`;
  const floor = o.indoor ? `<rect y="320" width="600" height="80" fill="#e3dccf"/><rect y="320" width="600" height="4" fill="#cfc6b6"/>` : '';
  const sun = o.indoor ? '' : (o.night ? `<circle cx="500" cy="70" r="26" fill="#f4e3b0" opacity=".9"/>` : `<circle cx="505" cy="78" r="40" fill="#fff" opacity=".75"/>`);
  return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label||''}">
<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.indoor?'#efe9df':top}"/><stop offset="1" stop-color="${o.indoor?'#f7f3ec':bot}"/></linearGradient>
<linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d99d5e"/><stop offset="1" stop-color="#b07136"/></linearGradient></defs>
<rect width="600" height="400" fill="url(#${id})"/>${sun}${floor}${ground}${inner.replace(/BOXG/g, id+'b')}</svg>`;
}
const sh = (cx,cy,rx,o=.18)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${Math.max(4,rx*.07)}" fill="#000" opacity="${o}"/>`;
function box(x,y,w=60,h=48,lab=true){
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#BOXG)"/><rect x="${x}" y="${y}" width="${w}" height="6" fill="#000" opacity=".08"/><rect x="${x+w/2-6}" y="${y}" width="12" height="${h}" fill="${C.kl}" opacity=".6"/>${lab?`<rect x="${x+6}" y="${y+h-20}" width="${Math.min(22,w*.35)}" height="14" fill="#fff"/><rect x="${x+9}" y="${y+h-16}" width="${Math.min(15,w*.25)}" height="2" fill="${C.ink}"/><rect x="${x+9}" y="${y+h-12}" width="${Math.min(10,w*.18)}" height="2" fill="${C.acc}"/>`:''}</g>`;
}
function bldg(x,y,w,col=C.sl,cols=3,lit=[1,5]){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${340-y}" fill="${col}"/><rect x="${x+w}" y="${y}" width="12" height="${340-y}" fill="#000" opacity=".25"/>`;
  const ww=(w-12*(cols+1))/cols; let n=0;
  for(let r=y+16;r<330-40;r+=36){for(let c=0;c<cols;c++){s+=`<rect x="${x+12+c*(ww+12)}" y="${r}" width="${ww}" height="22" fill="${lit.includes(n)?C.lit:C.win}" opacity="${lit.includes(n)?1:.85}"/>`;n++;}}
  return s;
}
function truck(x,y,txt='통인익스프레스',s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})">${sh(110,112,120,.22)}
<rect x="0" y="0" width="160" height="100" rx="4" fill="#fff"/><rect x="0" y="0" width="160" height="9" fill="#e6e1d9"/><rect x="0" y="68" width="160" height="9" fill="${C.acc}"/>
<text x="80" y="44" text-anchor="middle" font-size="20" font-weight="800" fill="${C.ink}" font-family="Pretendard,sans-serif">${txt}</text>
<text x="80" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5d676b" font-family="Pretendard,sans-serif" letter-spacing=".5">SINCE 1924 · 기업이전</text>
<path d="M160 30h42l28 38v42h-70z" fill="${C.ink}"/><path d="M168 38h30l20 28h-50z" fill="#9fc3cf"/><rect x="222" y="90" width="10" height="8" fill="${C.lit}"/>
<circle cx="38" cy="104" r="17" fill="#141a1c"/><circle cx="38" cy="104" r="7" fill="#c9cfd1"/><circle cx="196" cy="104" r="17" fill="#141a1c"/><circle cx="196" cy="104" r="7" fill="#c9cfd1"/></g>`;
}
function forklift(x,y,load=''){
  return `<g transform="translate(${x} ${y})">${sh(60,92,70,.2)}${load}
<rect x="0" y="0" width="8" height="90" fill="${C.ink}"/><rect x="8" y="76" width="44" height="6" fill="${C.ink}"/>
<path d="M30 30h50l16 30v24H30z" fill="${C.acc}"/><path d="M40 30v-26h34l6 26" fill="none" stroke="${C.ink}" stroke-width="5"/>
<rect x="48" y="40" width="22" height="16" fill="#9fc3cf"/><circle cx="46" cy="88" r="12" fill="#141a1c"/><circle cx="84" cy="88" r="12" fill="#141a1c"/><circle cx="46" cy="88" r="4" fill="#c9cfd1"/><circle cx="84" cy="88" r="4" fill="#c9cfd1"/></g>`;
}
function crate(x,y,w,h){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.wood}"/>`;
  for(let i=1;i<4;i++) s+=`<rect x="${x}" y="${y+i*h/4-2}" width="${w}" height="3" fill="${C.woodd}" opacity=".7"/>`;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.woodd}" stroke-width="8"/><path d="M${x+4} ${y+4}L${x+w-4} ${y+h-4}" stroke="${C.woodd}" stroke-width="8"/>`;
  return s;
}
function stamp(x,y,t='취급주의',r=-8){
  return `<g transform="rotate(${r} ${x} ${y})"><rect x="${x-30}" y="${y-12}" width="60" height="24" rx="3" fill="#fff" stroke="${C.acc}" stroke-width="2.5"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="12" font-weight="900" fill="${C.acc}" font-family="Pretendard,sans-serif">${t}</text></g>`;
}
function shelf(x,y,w,h,rows,fill){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.sl2}"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" fill="${C.sl}"/>`;
  const rh=(h-12)/rows;
  for(let r=0;r<rows;r++){s+=`<rect x="${x}" y="${y+6+(r+1)*rh-5}" width="${w}" height="5" fill="${C.sl3}"/>`; s+=fill(x+10,y+6+r*rh+6,w-20,rh-12,r);}
  return s;
}

const S = {
office:o=>wrap(`${bldg(24,110,150,C.sl,3,[4,8])}${bldg(440,160,140,C.sl2,3,[2,6])}
${sh(240,342,80)}${box(170,290)}${box(234,290)}${box(202,242)}${stamp(232,226)}
${truck(300,228)}`,{label:'사무실 이전 일러스트',...o}),

warehouse:o=>wrap(`<path d="M40 340V170l180-70 180 70v170z" fill="${C.sl2}"/><path d="M28 176l192-82 192 82" fill="none" stroke="${C.ink}" stroke-width="14"/>
<rect x="110" y="210" width="220" height="130" fill="#141a1c"/>${[0,1,2].map(r=>`<rect x="118" y="${232+r*36}" width="204" height="4" fill="${C.sl3}"/>`).join('')}
${[0,1,2].map(r=>[0,1,2,3].map(c=>box(124+c*50,206+r*36,40,26,false)).join('')).join('')}
${forklift(430,250,box(452,226,56,46))}`,{label:'창고 이전 일러스트',...o}),

library:o=>wrap(`${shelf(30,70,250,250,4,(x,y,w,h,r)=>{let s='';let cx=x;const cols=[C.acc,C.k,'#5f7d86',C.kl,'#7a5a3a',C.win];let i=r*3;while(cx<x+w-14){const bw=10+((i*7)%9);s+=`<rect x="${cx}" y="${y+((i*5)%8)}" width="${bw}" height="${h-((i*5)%8)}" fill="${cols[i%cols.length]}"/>`;cx+=bw+2;i++;}return s;})}
${sh(430,322,120)}${box(330,262,72,58)}${box(408,262,72,58)}${box(486,262,72,58)}${box(368,206,72,56)}${box(446,206,72,56)}
<g><rect x="384" y="176" width="36" height="30" fill="${C.acc}"/><rect x="424" y="180" width="30" height="26" fill="#5f7d86"/></g>${stamp(470,170,'도서 순서 유지',6)}`,{indoor:1,label:'도서관 이전 일러스트',...o}),

school:o=>wrap(`<rect x="60" y="150" width="330" height="190" fill="${C.kl}"/><rect x="60" y="150" width="330" height="18" fill="${C.kd}"/><path d="M180 150l45-50 45 50z" fill="${C.kd}"/><circle cx="225" cy="128" r="16" fill="#fff"/><path d="M225 118v10l7 5" stroke="${C.ink}" stroke-width="3" fill="none"/>
${[0,1,2,3,4].map(c=>[0,1].map(r=>`<rect x="${78+c*62}" y="${186+r*58}" width="44" height="36" fill="${(c+r)%3?'#9fc3cf':C.lit}"/>`).join('')).join('')}<rect x="200" y="292" width="50" height="48" fill="${C.ink}"/>
<path d="M60 90v60" stroke="${C.ink}" stroke-width="3"/>
${sh(480,342,90)}${box(410,290,58,50)}${box(472,290,58,50)}${box(440,240,58,50)}
<g transform="translate(520 236)"><rect x="0" y="0" width="50" height="6" fill="${C.ink}"/><rect x="4" y="6" width="4" height="40" fill="${C.ink}"/><rect x="42" y="6" width="4" height="40" fill="${C.ink}"/></g>`,{label:'학교 이전 일러스트',...o}),

factory:o=>wrap(`<path d="M20 340V200l70-40v40l70-40v40l70-40v40l70-40v180z" fill="${C.sl2}"/><rect x="330" y="80" width="26" height="140" fill="${C.sl}"/><rect x="330" y="80" width="26" height="12" fill="${C.acc}"/>
<circle cx="360" cy="60" r="14" fill="#fff" opacity=".7"/><circle cx="384" cy="44" r="18" fill="#fff" opacity=".55"/>
${[0,1,2,3].map(i=>`<rect x="${40+i*70}" y="240" width="40" height="30" fill="${i==1?C.lit:C.win}"/>`).join('')}
<rect x="380" y="200" width="200" height="140" fill="${C.sl}"/><rect x="380" y="200" width="200" height="10" fill="${C.ink}"/>
${crate(150,262,120,78)}${stamp(210,250,'정밀장비')}${forklift(400,250,crate(410,220,64,52))}`,{label:'공장 이전 일러스트',...o}),

lab:o=>wrap(`<rect x="0" y="0" width="600" height="150" fill="#e6e0d5"/>${[0,1,2,3].map(i=>`<rect x="${40+i*140}" y="30" width="100" height="70" fill="#cfe1e6" stroke="#fff" stroke-width="6"/>`).join('')}
<rect x="30" y="230" width="300" height="16" fill="${C.sl}"/><rect x="40" y="246" width="14" height="74" fill="${C.sl}"/><rect x="306" y="246" width="14" height="74" fill="${C.sl}"/><rect x="150" y="246" width="120" height="74" fill="${C.sl2}"/>
<path d="M80 150h20v30l22 44a6 6 0 0 1-5 8h-54a6 6 0 0 1-5-8l22-44z" fill="#cfe1e6" stroke="${C.ink}" stroke-width="3"/><path d="M66 206h48l8 18a6 6 0 0 1-5 8h-54a6 6 0 0 1-5-8z" fill="${C.acc}"/>
<rect x="150" y="160" width="16" height="70" rx="8" fill="#cfe1e6" stroke="${C.ink}" stroke-width="3"/><rect x="153" y="196" width="10" height="32" rx="5" fill="#5f7d86"/>
<rect x="200" y="176" width="90" height="54" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="3"/><rect x="210" y="186" width="44" height="28" fill="#9fc3cf"/><circle cx="272" cy="200" r="8" fill="${C.acc}"/>
${sh(470,322,110)}<rect x="380" y="200" width="180" height="120" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="392" y="212" width="156" height="96" rx="4" fill="#dfe8ea"/><path d="M392 240h156M392 280h156" stroke="#b8c8cc" stroke-width="3" stroke-dasharray="6 6"/><rect x="430" y="226" width="80" height="44" rx="3" fill="${C.sl}"/>
${stamp(470,192,'충격주의',4)}`,{indoor:1,label:'연구실 이전 일러스트',...o}),

hospital:o=>wrap(`<rect x="40" y="90" width="300" height="250" fill="#eef1f1"/><rect x="340" y="90" width="12" height="250" fill="#000" opacity=".12"/><rect x="40" y="90" width="300" height="16" fill="#5f7d86"/>
<rect x="160" y="120" width="60" height="60" rx="6" fill="${C.acc}"/><rect x="182" y="130" width="16" height="40" fill="#fff"/><rect x="170" y="142" width="40" height="16" fill="#fff"/>
${[0,1,2,3].map(c=>[0,1].map(r=>`<rect x="${58+c*72}" y="${200+r*50}" width="50" height="32" fill="${(c+r)%3?'#9fc3cf':C.lit}"/>`).join('')).join('')}<rect x="160" y="300" width="60" height="40" fill="#5f7d86"/>
${truck(330,230,'통인익스프레스',1)}`,{label:'병원 이전 일러스트',...o}),

art:o=>wrap(`<rect x="0" y="0" width="600" height="320" fill="#ece6dc"/><rect x="0" y="0" width="600" height="320" fill="url(#none)"/>
<g><rect x="70" y="60" width="200" height="150" fill="${C.kd}"/><rect x="82" y="72" width="176" height="126" fill="#f7f1e6"/><path d="M82 198l52-58 34 36 22-20 68 42z" fill="#5f7d86"/><path d="M82 198l40-30 50 30z" fill="${C.sl}"/><circle cx="214" cy="106" r="14" fill="${C.acc}"/></g>
<rect x="150" y="210" width="40" height="8" fill="${C.ink}" opacity=".2"/>
${sh(420,322,140)}${crate(300,170,240,150)}<rect x="330" y="150" width="180" height="16" fill="${C.woodd}"/><rect x="330" y="186" width="180" height="116" fill="#f3efe7"/>
<rect x="352" y="200" width="136" height="88" fill="${C.kd}"/><rect x="360" y="208" width="120" height="72" fill="#f7f1e6"/><path d="M360 280l40-36 30 24 50-30v42z" fill="#7a9aa3"/>
<g fill="#fff" stroke="#d8d0c2" stroke-width="2">${[0,1,2,3,4].map(i=>`<circle cx="${342+i*40}" cy="196" r="9"/>`).join('')}</g>${stamp(460,140,'고미술품',6)}`,{indoor:1,label:'미술품 포장 운송 일러스트',...o}),

archive:o=>wrap(`${shelf(30,60,250,260,4,(x,y,w,h)=>{let s='';for(let i=0;i<4;i++)s+=box(x+i*(w/4),y+h-34,w/4-6,34,true);return s;})}${shelf(310,60,260,260,4,(x,y,w,h,r)=>{let s='';for(let i=0;i<4;i++)if(!(r==2&&i==3))s+=box(x+i*(w/4),y+h-34,w/4-6,34,true);return s;})}`,{indoor:1,label:'문서 보관 일러스트',...o}),

shred:o=>wrap(`${sh(300,322,150)}<rect x="190" y="150" width="220" height="170" rx="10" fill="${C.sl}"/><rect x="190" y="150" width="220" height="40" rx="10" fill="${C.ink}"/><rect x="226" y="164" width="148" height="10" rx="3" fill="#141a1c"/>
<rect x="240" y="80" width="120" height="90" fill="#fff" stroke="#cfc6b6" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<rect x="252" y="${96+i*12}" width="${90-i*8}" height="4" fill="#c9cfd1"/>`).join('')}
<rect x="220" y="210" width="160" height="96" rx="6" fill="${C.sl2}"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<rect x="${232+i*12}" y="214" width="5" height="${40+((i*13)%34)}" fill="#fff" opacity=".9"/>`).join('')}
<circle cx="390" cy="170" r="6" fill="${C.acc}"/>${box(440,262,70,58)}${stamp(475,244,'보안파쇄',5)}${box(90,262,70,58)}`,{indoor:1,label:'문서 파쇄 일러스트',...o}),

hdd:o=>wrap(`${sh(300,322,170)}<rect x="110" y="120" width="230" height="160" rx="14" fill="${C.sl}"/><rect x="124" y="134" width="202" height="132" rx="8" fill="#c9cfd1"/><circle cx="210" cy="200" r="52" fill="#e6eaeb" stroke="${C.sl3}" stroke-width="3"/><circle cx="210" cy="200" r="10" fill="${C.sl}"/><path d="M290 150l-70 46" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><circle cx="292" cy="148" r="10" fill="${C.ink}"/>
<path d="M360 200h60" stroke="${C.acc}" stroke-width="6" stroke-dasharray="10 8"/><path d="M412 186l20 14-20 14" fill="${C.acc}"/>
<g transform="translate(450 150)"><rect width="110" height="150" rx="8" fill="${C.ink}"/><rect x="14" y="16" width="82" height="40" rx="4" fill="${C.acc}"/><text x="55" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="Pretendard,sans-serif">ERASE</text><rect x="14" y="70" width="82" height="64" rx="4" fill="#141a1c"/>${[0,1,2,3,4].map(i=>`<rect x="${22+i*14}" y="80" width="8" height="${20+((i*11)%30)}" fill="#55636a"/>`).join('')}</g>`,{indoor:1,label:'하드디스크 파쇄 일러스트',...o}),

index:o=>wrap(`<rect x="40" y="70" width="320" height="250" rx="8" fill="#fff" stroke="#d8d0c2" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<g><rect x="60" y="${92+i*36}" width="24" height="24" rx="4" fill="${i<4?C.acc:'#e3dccf'}"/>${i<4?`<path d="M66 ${104+i*36}l5 5 9-10" stroke="#fff" stroke-width="3" fill="none"/>`:''}<rect x="96" y="${98+i*36}" width="${180-((i*23)%60)}" height="6" rx="3" fill="#c9cfd1"/><rect x="96" y="${108+i*36}" width="${90-((i*13)%30)}" height="4" rx="2" fill="#e3dccf"/></g>`).join('')}
${sh(470,322,100)}${box(400,262,72,58)}${box(476,262,72,58)}${box(438,204,72,58)}
<g transform="translate(500 120) rotate(20)"><rect width="38" height="80" rx="8" fill="${C.ink}"/><rect x="-10" y="-14" width="58" height="22" rx="6" fill="${C.ink}"/><rect x="-6" y="-24" width="50" height="10" fill="${C.acc}" opacity=".6"/></g>`,{indoor:1,label:'문서 인덱싱 일러스트',...o}),

container:o=>wrap(`${sh(300,342,240)}<g><rect x="60" y="150" width="480" height="190" fill="#b84a28"/><rect x="60" y="150" width="480" height="14" fill="#8f3519"/>${Array.from({length:23},(_,i)=>`<rect x="${74+i*20}" y="170" width="8" height="160" fill="#000" opacity=".12"/>`).join('')}
<rect x="410" y="170" width="120" height="160" fill="#a8401f"/><path d="M470 170v160" stroke="#7a2c12" stroke-width="4"/>${[0,1,2,3].map(i=>`<rect x="${426+i*28}" y="200" width="5" height="100" fill="#d9d9d9"/>`).join('')}
<text x="160" y="270" font-size="42" font-weight="900" fill="#fff" opacity=".9" font-family="Pretendard,sans-serif">TONGIN</text></g>`,{label:'컨테이너 보관 일러스트',...o}),

pallet:o=>wrap(`${[0,1].map(b=>`<g transform="translate(${30+b*280} 0)"><rect x="0" y="60" width="10" height="260" fill="${C.acc}"/><rect x="230" y="60" width="10" height="260" fill="${C.acc}"/>${[0,1,2].map(r=>`<rect x="0" y="${130+r*90}" width="240" height="8" fill="#2f6f8a"/><rect x="14" y="${122+r*90}" width="212" height="8" fill="${C.woodd}"/>${[0,1,2].map(c=>box(18+c*70,72+r*90,64,50,true)).join('')}`).join('')}</g>`).join('')}`,{indoor:1,label:'파렛트랙 보관 일러스트',...o}),

mobile:o=>wrap(`${bldg(30,120,150,C.sl,3,[3,7])}<g transform="translate(220 200)">${sh(170,146,190,.22)}<rect x="0" y="40" width="250" height="16" fill="${C.ink}"/><rect x="10" y="0" width="230" height="110" fill="#2f6f8a"/>${Array.from({length:11},(_,i)=>`<rect x="${20+i*20}" y="10" width="7" height="90" fill="#000" opacity=".14"/>`).join('')}<text x="125" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" font-family="Pretendard,sans-serif">TONGIN</text>
<rect x="0" y="110" width="320" height="12" fill="${C.ink}"/><path d="M250 50h40l30 34v38h-70z" fill="${C.acc}"/><path d="M258 58h28l20 24h-48z" fill="#9fc3cf"/>
<circle cx="50" cy="130" r="17" fill="#141a1c"/><circle cx="90" cy="130" r="17" fill="#141a1c"/><circle cx="280" cy="130" r="17" fill="#141a1c"/><circle cx="50" cy="130" r="7" fill="#c9cfd1"/><circle cx="90" cy="130" r="7" fill="#c9cfd1"/><circle cx="280" cy="130" r="7" fill="#c9cfd1"/></g>`,{label:'이동식 컨테이너 일러스트',...o}),

heritage:o=>wrap(`<rect x="0" y="0" width="600" height="320" fill="#e9e1d2"/><rect x="60" y="40" width="200" height="240" fill="${C.kd}"/><rect x="72" y="52" width="176" height="216" fill="#f3ead8"/>
<path d="M120 230c0-50 20-80 40-100 20 20 40 50 40 100z" fill="#5f7d86"/><rect x="140" y="230" width="40" height="20" fill="#3e5960"/><path d="M130 160c20 10 40 10 60 0" stroke="#f3ead8" stroke-width="3" fill="none"/>
${sh(430,322,130)}${crate(320,180,220,140)}<rect x="350" y="196" width="160" height="108" fill="#f3efe7"/><path d="M400 290c0-40 14-60 30-76 16 16 30 36 30 76z" fill="#7a9aa3"/>
${stamp(440,160,'SINCE 1924',-4)}`,{indoor:1,label:'1924년 고미술품 포장 일러스트',...o}),

blog1:o=>wrap(`<rect x="160" y="40" width="280" height="300" rx="10" fill="#fff" stroke="#d8d0c2" stroke-width="2"/><rect x="250" y="26" width="100" height="30" rx="6" fill="${C.ink}"/>${[0,1,2,3,4,5].map(i=>`<rect x="190" y="${84+i*40}" width="22" height="22" rx="4" fill="${i<3?C.acc:'#e3dccf'}"/><rect x="226" y="${90+i*40}" width="${170-((i*31)%70)}" height="8" rx="4" fill="#c9cfd1"/>`).join('')}`,{indoor:1,...o}),
blog2:o=>wrap(`${bldg(40,130,130,C.sl,3,[2])}${bldg(430,110,140,C.sl2,3,[5])}<path d="M180 250C260 150 340 150 420 230" stroke="${C.acc}" stroke-width="5" fill="none" stroke-dasharray="12 10"/><circle cx="420" cy="230" r="10" fill="${C.acc}"/>${box(260,290,60,48)}`,{...o}),
blog3:o=>wrap(`${box(80,230,110,90)}${box(200,230,110,90)}${box(140,140,110,90)}<g transform="translate(360 90)"><rect width="180" height="230" rx="8" fill="#fff" stroke="#d8d0c2" stroke-width="2"/><rect x="20" y="24" width="90" height="12" rx="6" fill="${C.ink}"/>${[0,1,2,3,4].map(i=>`<rect x="20" y="${60+i*30}" width="${140-((i*29)%50)}" height="8" rx="4" fill="#c9cfd1"/>`).join('')}<rect x="20" y="200" width="70" height="12" rx="6" fill="${C.acc}"/></g>`,{indoor:1,...o})
};
window.ART = (k,o)=> (S[k]||S.office)(o||{});

/* 작은 아이콘 */
window.ICON = {
office:`<svg viewBox="0 0 56 56"><rect x="8" y="10" width="28" height="40" fill="#141414"/><rect x="36" y="22" width="14" height="28" fill="#e74e0e"/><g fill="#f7c3a6"><rect x="13" y="16" width="7" height="6"/><rect x="24" y="16" width="7" height="6"/><rect x="13" y="27" width="7" height="6"/><rect x="24" y="27" width="7" height="6"/></g><rect x="18" y="40" width="8" height="10" fill="#ec4b1f"/></svg>`,
special:`<svg viewBox="0 0 56 56"><path d="M4 50V26l12-8v8l12-8v8l12-8v32z" fill="#141414"/><rect x="42" y="8" width="8" height="42" fill="#e74e0e"/><rect x="42" y="8" width="8" height="5" fill="#ec4b1f"/><rect x="10" y="34" width="8" height="6" fill="#f7c3a6"/><rect x="24" y="34" width="8" height="6" fill="#f7c3a6"/></svg>`,
art:`<svg viewBox="0 0 56 56"><rect x="6" y="8" width="44" height="36" fill="#e74e0e"/><rect x="11" y="13" width="34" height="26" fill="#f5f2ed"/><path d="M11 39l11-13 8 9 5-5 10 9z" fill="#141414"/><circle cx="37" cy="21" r="4" fill="#ec4b1f"/><rect x="22" y="44" width="12" height="6" fill="#141414"/></svg>`,
document:`<svg viewBox="0 0 56 56"><rect x="10" y="14" width="36" height="36" fill="#e74e0e"/><rect x="10" y="14" width="36" height="8" fill="#141414"/><rect x="22" y="29" width="12" height="4" fill="#141414"/><rect x="16" y="6" width="24" height="12" fill="#f5f2ed" stroke="#141414" stroke-width="2"/><rect x="10" y="42" width="36" height="3" fill="#ec4b1f"/></svg>`,
storage:`<svg viewBox="0 0 56 56"><path d="M4 22L28 8l24 14v28H4z" fill="#141414"/><g fill="#e74e0e"><rect x="12" y="30" width="14" height="10"/><rect x="30" y="30" width="14" height="10"/><rect x="21" y="40" width="14" height="10"/></g><rect x="4" y="22" width="48" height="3" fill="#ec4b1f"/></svg>`,
logo:`<svg viewBox="0 0 42 42" aria-hidden="true"><rect x="3" y="12" width="36" height="27" rx="2" fill="#e74e0e"/><path d="M3 12l6-8h24l6 8z" fill="#f7c3a6"/><rect x="17" y="12" width="8" height="27" fill="#ec4b1f"/><rect x="7" y="28" width="8" height="6" fill="#fff"/></svg>`,
cert:`<svg viewBox="0 0 60 60"><circle cx="30" cy="24" r="18" fill="#e74e0e"/><circle cx="30" cy="24" r="12" fill="none" stroke="#fff" stroke-width="2"/><path d="M22 38l-6 18 9-4 5 7 3-17zM38 38l6 18-9-4-5 7-3-17z" fill="#ec4b1f"/></svg>`,
phone:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`,
pen:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z"/></svg>`
};
})();
