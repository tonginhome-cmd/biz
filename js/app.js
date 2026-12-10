/* 통인익스프레스 — 화면 구성과 페이지 이동 */
{
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S = window.SITE;
/* 사진별 기준점(가로% 세로%): 잘려도 간판·얼굴·트럭이 남도록 */
const FOCUS = {'hero':'62% 42%','work-1':'50% 35%','work-2':'50% 62%','work-3':'55% 40%','space-1':'35% 38%','space-2':'62% 42%','space-3':'50% 45%',
  'team-1':'60% 18%','team-2':'50% 16%','team-3':'48% 14%','truck-1':'50% 55%','truck-2':'45% 40%','truck-main':'50% 68%',
  'storage-in':'50% 42%','storage-aisle':'50% 35%','storage-ext':'62% 52%'};
const img = (k,alt='',eager)=>`<img src="img/${k}.webp" alt="${esc(alt)}" style="object-position:${FOCUS[k]||'50% 50%'}"${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async">`;
const TIGER = '<img class="wm" src="img/tiger.png" alt="" aria-hidden="true" loading="lazy">';
const PVBG = {company:'hero',office:'hero',special:'work-1',art:'space-1',document:'space-2',storage:'storage-ext',projects:'work-3',quote:'work-3'};

/* ── header / drawer / footer ── */
$('#gnb').innerHTML = MENU.map(m=>`<li data-k="${m.k}"><a href="#${m.s[0][0]}">${m.t}</a>${m.s.length>1?`<ul class="sub">${m.s.map(s=>`<li><a href="#${s[0]}">${s[1]}</a></li>`).join('')}</ul>`:''}</li>`).join('');
$('#dnav').innerHTML = `<a href="#home" style="display:block;padding:16px 20px;font-weight:800;font-size:17px;text-decoration:none;border-bottom:1px solid var(--line)">홈</a>`+MENU.map(m=>`<details><summary>${m.t}</summary>${m.s.map(s=>`<a href="#${s[0]}">${s[1]}</a>`).join('')}</details>`).join('');
$('#fmenu').innerHTML = [MENU.slice(0,3),MENU.slice(3,6),MENU.slice(6)].map((g,i)=>`<div><h5>${['회사 · 이전','문서 · 보관','고객지원'][i]}</h5><ul>${g.map(m=>`<li><a href="#${m.s[0][0]}">${m.t}</a></li>`).join('')}${i==2?'<li><a href="#location">오시는 길</a></li>':''}</ul></div>`).join('');

$$('.ic-phone').forEach(e=>e.innerHTML=ICON.phone);
$$('.ic-pen').forEach(e=>e.innerHTML=ICON.pen);
$('#yr').textContent = new Date().getFullYear();
const SNSICON = {
  instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".9" fill="#fff" stroke="none"/></svg>',
  naver:'<svg viewBox="0 0 24 24"><path d="M7 6h3.6l3.6 5.4V6H17v12h-3.6l-3.6-5.4V18H7z" fill="#fff"/></svg>',
  kakao:'<svg viewBox="0 0 24 24"><path d="M12 5.5c-4.4 0-8 2.8-8 6.2 0 2.2 1.5 4.1 3.7 5.2l-.8 3 3.4-2.2c.5.1 1.1.1 1.7.1 4.4 0 8-2.8 8-6.2S16.4 5.5 12 5.5z" fill="#3c1e1e"/></svg>',
  youtube:'<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="11" rx="3" fill="#fff"/><path d="M10.5 9.8v5.4l4.6-2.7z" fill="#ff0000"/></svg>'
};
const snsHTML = S.sns.map(([k,n,u])=>`<a class="sns ${k}" href="${u}" target="_blank" rel="noopener" aria-label="통인익스프레스 ${n}" title="${n}">${SNSICON[k]}</a>`).join('');
$$('.snsbox').forEach(e=>e.innerHTML=snsHTML);

const drawer = $('#drawer');
const openD = o=>{drawer.classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
$('#burger').addEventListener('click',()=>openD(true));
drawer.addEventListener('click',e=>{if(e.target.closest('.dim,.x,a'))openD(false)});

/* ── helpers ── */
const keyOf = k=>MENU.find(m=>m.s.some(s=>s[0]===k));
const crumb = (k,title)=>{const m=keyOf(k);return `<nav class="crumb" aria-label="현재 위치"><a href="#home">홈</a>${m?`<span><a href="#${m.s[0][0]}">${m.t}</a></span>`:''}${title&&(!m||m.t!==title)?`<span>${esc(title)}</span>`:''}</nav>`};
const tabs = k=>{const m=keyOf(k);if(!m||m.s.length<2)return '';return `<div class="tabs"><div class="wrap">${m.s.map(s=>`<a href="#${s[0]}" class="${s[0]===k?'on':''}">${s[1]}</a>`).join('')}</div></div>`};
const pv = (k,title,desc,bg)=>{const m=keyOf(k);bg=bg||PVBG[m&&m.k]||'hero';return `<section class="pv"><div class="wrap"><div class="txt">${crumb(k,title)}<h1>${title}</h1><p>${desc}</p></div><figure class="pvimg"><img src="img/${bg}.webp" alt="${esc(title)}" fetchpriority="high" decoding="async"></figure></div></section><div class="stripe"></div>${tabs(k)}`};
const head = (eb,h,lead='',extra='')=>`<div class="head-row"><div><span class="eyebrow">${eb}</span><h2 class="h2">${h}</h2>${lead?`<p class="lead">${lead}</p>`:''}</div>${extra}</div>`;
const cta = ()=>`<section class="ctab">${TIGER.replace('wm','wm')}<div class="wrap"><div><h2>이전 계획이 있으신가요?</h2><p>출발지와 도착지, 희망 일정만 알려주시면 담당자가 연락드립니다.</p></div><div class="btns"><a class="btn w" href="#quote">견적 문의하기</a><a class="btn o" href="${S.telLink}">${S.tel}</a></div></div></section>`;
const procBlock = (dark)=>`<div class="proc">${STEPS.map((s,i)=>`<div class="ps"><div class="n">${String(i+1).padStart(2,'0')}</div><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div>
<div class="reps">${REPORTS.map(r=>`<div class="rep"><small>${r[1]}</small><h4>${r[0]}</h4><p>${r[2]}</p></div>`).join('')}</div>`;

/* ── pages ── */
const P = {};

P.home = ()=>{
  const slides = [
    {tag:'SINCE 1924',h:'100년을 옮겨온 손길로<br><em>기업의 다음 자리</em>를 엽니다',p:'통인가게 고미술품 포장·운반 부서에서 시작한 통인익스프레스. 사무실부터 공장, 연구실, 병원까지 기업이전의 처음과 끝을 책임집니다.',bg:'work-3',to:'office'},
    {tag:'마음까지 통하는 사람들',h:'밤에도 주말에도<br><em>업무는 멈추지 않게</em>',p:'업무 공백을 줄이는 야간·주말 이전. 전담 인력이 계획한 순서대로 움직입니다.',bg:'space-3',to:'office'},
    {tag:'TOTAL LIVING SERVICE NETWORK',h:'포장부터 보관까지<br><em>한 번에, 한 회사가</em>',p:'포장자재 납품, 건물 보강, 운송, 반입부터 통인스토리지 창고 보관까지 통인익스프레스가 직접 수행합니다.',bg:'storage-in',to:'storage'}
  ];
  const svcOrder = ['office','special','art','document','storage'];
  const chips = {office:['사무실','창고','도서관','학교'],special:['공장','연구실','병원'],art:['미술품','고예술품'],document:['문서보관','문서파쇄','하드파쇄','인덱싱'],storage:['컨테이너','파렛트랙','이동식컨테이너']};
  const cl = PROJECTS.map(p=>`<div class="cl">${esc(p[1])}<i>${esc(p[0])}</i></div>`).join('');
  return `
<section class="hero" id="hero"><div class="slides" id="slides" tabindex="0" aria-label="주요 서비스 소개">${slides.map((s,i)=>`<div class="slide" aria-roledescription="slide" aria-label="${i+1} / ${slides.length}"><div class="bg">${img(s.bg,'',!i)}</div><div class="wrap"><div><span class="tag">${s.tag}</span>${i?`<h2>${s.h}</h2>`:`<h1>${s.h}</h1>`}<p>${s.p}</p><div class="btns"><a class="btn p" href="#quote">무료 견적 받기</a><a class="btn o" href="#${s.to}">자세히 보기</a></div></div></div></div>`).join('')}</div>
<div class="hctl"><div class="wrap"><span class="hnum"><b id="hn">01</b> / 0${slides.length}</span><div class="dots" id="dots">${slides.map((s,i)=>`<button type="button" aria-label="${i+1}번째 슬라이드" aria-current="${!i}"><i></i></button>`).join('')}</div><div class="harr"><button type="button" id="hp" aria-label="이전 슬라이드">←</button><button type="button" id="hx" aria-label="다음 슬라이드">→</button></div></div></div></section>
<div class="stripe"></div>
<section class="quick"><div class="wrap">${svcOrder.map(k=>`<a href="#${k}">${ICON[GROUPS[k].icon]}<div><b>${{art:'미술품'}[k]||GROUPS[k].t}</b><span>${chips[k].slice(0,2).join(' · ')}</span></div></a>`).join('')}</div></section>

<section class="sec"><div class="wrap story">
  <div class="truckimg">${img('truck-main','통인익스프레스 이전 차량')}<div class="badge"><b>1924</b><span>100년 전통<br>기업이전 전문</span></div></div>
  <div><span class="eyebrow">ABOUT TONGIN</span><h2 class="h2">고미술품을 다루던 손이<br>기업의 이전을 맡습니다</h2>
    <p class="lead">통인익스프레스의 시작은 1924년, 통인가게에서 고미술품을 포장하고 운반하던 부서였습니다. 깨지면 다시 만들 수 없는 유물을 옮기며 쌓은 기준은 지금 사무실·공장·연구실·병원 이전에도 그대로 이어집니다.</p>
    <dl class="label"><span class="st">취급주의</span><dt>출발</dt><dd>1924 · 통인가게 고미술품 포장·운반 부서</dd><dt>도착</dt><dd>오늘 · 기업이전 전문 통인익스프레스</dd><dt>내용물</dt><dd>마음까지 통하는 서비스</dd></dl>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:32px"><a class="btn d" href="#company">회사소개</a><a class="btn o" href="#cert">인증현황</a></div></div>
</div></section>

<section class="sec paper"><div class="wrap">${head('SERVICE','무엇이든, 어디로든 옮깁니다','이전의 종류마다 필요한 장비와 인력, 포장 방식이 다릅니다. 통인익스프레스는 분야별 전담 방식으로 움직입니다.')}
<div class="svc-grid">${svcOrder.map((k,i)=>`<a class="svc${i<2?' w':''}" href="#${k}"><div class="art">${img(GROUPS[k].img,GROUPS[k].t)}</div><div class="bd"><h3>${GROUPS[k].t}</h3><p>${GROUPS[k].d}</p><div class="chips">${chips[k].map(c=>`<span>${c}</span>`).join('')}</div></div></a>`).join('')}</div></div></section>

<section class="brandband"><div class="wrap"><div><span class="eyebrow">TOTAL LIVING SERVICE NETWORK</span><h2 style="margin-top:12px">마음까지 통하는 사람들</h2><p>같은 유니폼, 같은 기준. 통인익스프레스의 전담 인력이 포장부터 반입까지 한 팀으로 움직입니다. 고객의 짐을 내 짐처럼, 고객의 일정을 내 일정처럼 다룹니다.</p><a class="btn p" style="margin-top:28px" href="#company">통인 사람들 보기</a></div><div class="ph">${img('space-3','통인익스프레스 이전팀이 업무용 건물로 들어가는 모습')}</div></div></section>

<section class="sec"><div class="wrap">${head('PROCESS','8단계로 빈틈없이 진행합니다','계획 수립부터 정리까지 모든 이전은 같은 절차, 같은 기준으로 움직이고 진행 상황은 4가지 보고로 공유합니다.')}${procBlock()}</div></section>

<section class="sec paper"><div class="wrap">${head('ON SITE','현장의 통인익스프레스','',`<a class="arrow" href="#projects">프로젝트 실적 보기</a>`)}
<div class="gal">${['storage-ext','truck-2','space-1','storage-in','truck-1'].map(k=>`<figure>${img(k,'통인익스프레스 현장')}</figure>`).join('')}</div></div></section>

<section class="sec dark"><div class="wrap">${head('PROJECTS','믿고 맡겨주신 곳들','기업, 관공서, 병원, 공장, 연구실까지. 통인익스프레스가 수행한 주요 이전 실적입니다.',`<a class="arrow" href="#projects" style="color:#ff8a52">전체 실적 보기</a>`)}
<div class="marq"><div class="tr">${cl}${cl}</div></div>
<div class="stats"><div><b>1924</b><span>통인가게에서 출발</span></div><div><b>8단계</b><span>표준 이전 절차</span></div><div><b>4종</b><span>착수·일일·수시·완료 보고</span></div><div><b>10종</b><span>인증·허가·보험</span></div></div></div></section>

<section class="sec"><div class="wrap">${head('GUIDE','이전 준비 가이드','',`<a class="arrow" href="#blog">전체 보기</a>`)}
<div class="posts">${POSTS.slice(0,3).map(postCard).join('')}</div></div></section>
${cta()}`;
};
const postCard = p=>`<a class="post" href="#post-${p.id}"><div class="art">${img(p.art,p.t)}</div><small>${p.cat}</small><h3>${esc(p.t)}</h3><p>${esc(p.x)}</p></a>`;

P.company = ()=>`${pv('company','회사소개','1924년 고미술품 포장에서 시작해 100년을 이어온 기업이전 전문 기업, 통인익스프레스입니다.','hero')}
<section class="sec"><div class="wrap ceo"><div><span class="eyebrow">GREETING</span><blockquote style="margin-top:16px">“짐이 아니라<br><em>고객의 시간</em>을<br>옮긴다고 생각합니다.”</blockquote></div>
<div class="txt"><p>통인익스프레스는 1924년 통인가게의 고미술품 포장·운반 부서에서 출발했습니다. 깨지면 다시 만들 수 없는 유물을 다루며 배운 것은, 옮기는 일의 품질은 준비에서 결정된다는 사실이었습니다.</p>
<p>그 원칙은 지금도 같습니다. 모든 이전은 현장 조사와 계획 수립에서 시작하고, 8단계의 표준 절차와 4가지 보고 체계로 진행 상황을 투명하게 공유합니다.</p>
<p>사무실과 공장, 연구실과 병원, 미술품과 문서까지. 고객의 업무가 멈추지 않도록 다음 자리를 준비하는 것, 그것이 통인익스프레스가 100년 동안 해온 일입니다.</p>
<p class="sign">(주)통인익스프레스 대표이사<b>${S.ceo}</b></p></div></div></section>
<section class="sec paper"><div class="wrap">${head('WHY TONGIN','통인익스프레스가 다른 이유')}
<div class="vals"><div><b>100</b><h4>년의 포장 기술</h4><p>1924년 고미술품 포장·운반에서 시작한 기준을 모든 이전에 적용합니다.</p></div><div><b>8</b><h4>단계 표준 절차</h4><p>계획 수립부터 정리까지 같은 절차, 같은 기준으로 진행합니다.</p></div><div><b>4</b><h4>가지 보고 체계</h4><p>착수·일일·수시·완료 보고로 진행 상황을 투명하게 공유합니다.</p></div></div>
<div class="feat"><div class="fe"><div class="ic">01</div><h4>직접 수행</h4><p>포장자재 납품, 건물 보강, 포장, 운송, 반입까지 한 회사가 직접 맡습니다.</p></div><div class="fe"><div class="ic">02</div><h4>필요한 허가를 모두</h4><p>화물운송주선, 위생관리용역, 시설경비 등 이전에 필요한 허가를 갖췄습니다.</p></div><div class="fe"><div class="ic">03</div><h4>검증된 품질 관리</h4><p>ISO 9001·14001 인증과 기업부설 연구소를 운영합니다.</p></div></div></div></section>
<section class="sec"><div class="wrap">${head('PEOPLE','마음까지 통하는 사람들','통인익스프레스의 이전은 숙련된 전담 인력이 직접 수행합니다.')}<div class="team">${[['team-1','현장 전담 인력','차량·운송'],['team-2','이전 전문 인력','포장·반출'],['team-3','고객 응대 인력','반입·정리']].map(t=>`<figure>${img(t[0],'통인익스프레스 직원')}<figcaption><small>${t[2]}</small>${t[1]}</figcaption></figure>`).join('')}</div></div></section>${cta()}`;

P.history = ()=>`${pv('history','연혁','1924년 통인가게에서 시작된 100년의 이야기','space-1')}
<section class="sec"><div class="wrap">${head('HISTORY','100년을 이어온 길')}
<ol class="hist">
<li><div class="y">1924</div><div><h4>통인가게 고미술품 포장·운반 부서로 출발</h4><p>고미술품을 포장하고 운반하던 부서에서 통인익스프레스가 시작되었습니다.</p></div></li>
<li><div class="y">미술품</div><div><h4>미술품·고예술품 전문 포장과 운송</h4><p>작품별 맞춤 포장과 크레이트 제작 노하우를 쌓았습니다.</p></div></li>
<li><div class="y">기업이전</div><div><h4>사무실·사옥·관공서 이전으로 확장</h4><p>대기업 사옥, 금융사, 공공기관 이전을 수행했습니다.</p></div></li>
<li><div class="y">특수이전</div><div><h4>공장·연구실·병원 이전</h4><p>정밀 설비와 의료장비 이전으로 영역을 넓혔습니다.</p></div></li>
<li><div class="y">문서·보관</div><div><h4>문서보관·파쇄, 창고보관 서비스</h4><p>이전 전후의 문서와 짐까지 책임지는 서비스를 갖췄습니다.</p></div></li>
<li><div class="y">오늘</div><div><h4>100년 전통의 기업이전 전문 기업</h4><p>ISO 9001·14001 인증, 기업부설 연구소, 기술혁신형 중소기업.</p></div></li>
</ol>
<p class="note">연도별 세부 연혁은 회사 자료를 받아 채워 넣을 수 있도록 구성했습니다.</p></div></section>${cta()}`;

P.cert = ()=>`${pv('cert','인증현황','이전에 필요한 허가와 인증, 보험을 모두 갖추고 있습니다.','truck-1')}
<section class="sec"><div class="wrap">${head('CERTIFICATION','인증 · 허가 · 보험','총 '+CERTS.length+'종의 인증서와 허가증, 보험을 보유하고 있습니다.')}
<div class="certs">${CERTS.map(c=>`<div class="cert"><div class="doc">${ICON.cert}<i></i><i></i></div><h4>${esc(c[0])}</h4>${c[1]?`<small>${esc(c[1])}</small>`:''}</div>`).join('')}</div>
<div class="lic">${S.licenses.map(l=>`<div><b>${esc(l[0])}</b><span>${esc(l[1])}</span></div>`).join('')}</div></div></section>${cta()}`;

P.location = ()=>{
  const q = encodeURIComponent(S.addr.replace(/, ?5층/,''));
  return `${pv('location','오시는 길','서울 서초구에 위치한 통인익스프레스 본사로 안내합니다.','hero')}
<section class="sec"><div class="wrap loc">
<div class="map"><svg viewBox="0 0 640 420" role="img" aria-label="통인익스프레스 위치 안내 약도">
<rect width="640" height="420" fill="#eef0ea"/><path d="M0 120h640M0 300h640" stroke="#fff" stroke-width="26"/><path d="M180 0v420M470 0v420" stroke="#fff" stroke-width="20"/><path d="M0 120h640" stroke="#f4c46a" stroke-width="3" stroke-dasharray="14 10"/>
<rect x="210" y="150" width="120" height="120" fill="#dfe4da"/><rect x="350" y="150" width="100" height="70" fill="#dfe4da"/><rect x="40" y="150" width="120" height="120" fill="#dfe4da"/><rect x="500" y="20" width="120" height="80" fill="#cfe0c8"/><rect x="20" y="320" width="140" height="80" fill="#cfe0c8"/>
<text x="560" y="112" text-anchor="end" font-size="15" font-weight="700" fill="#5d676b" font-family="Pretendard,sans-serif">마방로</text>
<g transform="translate(400 250)"><ellipse cx="0" cy="44" rx="22" ry="6" fill="#000" opacity=".18"/><path d="M0 44C-28 10-30-2-30-14a30 30 0 0 1 60 0c0 12-2 24-30 58z" fill="#ec4b1f"/><circle cx="0" cy="-14" r="11" fill="#fff"/></g>
<g transform="translate(400 330)"><rect x="-84" y="0" width="168" height="40" rx="20" fill="#1b2124"/><text x="0" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Pretendard,sans-serif">통인익스프레스</text></g>
</svg></div>
<div><span class="eyebrow">LOCATION</span><h2 class="h2" style="font-size:30px">${esc(S.corp)} 본사</h2>
<dl class="ainfo" style="margin-top:28px"><div><dt>주소</dt><dd>${esc(S.addr)}</dd></div><div><dt>고객센터</dt><dd><a href="${S.telLink}">${S.tel}</a></dd></div><div><dt>본사 대표</dt><dd><a href="${S.hqLink}">${S.hq}</a></dd></div><div><dt>상담시간</dt><dd>전화 또는 견적문의로 접수해 주세요</dd></div></dl>
<div class="mapbtn"><a class="btn d" href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버 지도</a><a class="btn o" href="https://map.kakao.com/?q=${q}" target="_blank" rel="noopener">카카오맵</a><button class="btn o" type="button" id="cpy">주소 복사</button></div>
<p class="note" id="cpym" role="status"></p></div></div></section>${cta()}`;
};

const svcPage = k=>{
  const s = SERVICES[k], g = GROUPS[s.g];
  const rel = PROJECTS.filter(p=>({office:['기업이전','사옥이전','관공서이전'],special:['공장이전','연구실이전','병원이전']}[s.g]||[]).includes(p[0]));
  return `${pv(k,s.t,g.d,s.art)}
<section class="sec"><div class="wrap intro"><div class="txt"><span class="eyebrow">${g.t}</span><h2 style="margin-top:12px">${s.h}</h2>${s.p.map(x=>`<p>${x}</p>`).join('')}</div><div class="chkbox"><h3>${s.t} 제공 항목</h3><ul class="chk">${s.c.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn p" href="#quote">${s.t} 견적 받기</a></div></div></section>
<section class="sec paper"><div class="wrap">${head('POINT',s.t+', 이렇게 다릅니다')}<div class="feat">${s.f.map((f,i)=>`<div class="fe"><div class="ic">0${i+1}</div><h4>${f[0]}</h4><p>${f[1]}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('PROCESS','진행 절차','모든 이전은 8단계 표준 절차와 4가지 보고 체계로 진행합니다.')}${procBlock()}</div></section>
${rel.length?`<section class="sec dark"><div class="wrap">${head('PROJECTS','관련 실적','',`<a class="arrow" href="#projects" style="color:#ff7a52">전체 실적 보기</a>`)}<div class="marq"><div class="tr">${[...rel,...rel].map(p=>`<div class="cl">${esc(p[1])}<i>${esc(p[0])}</i></div>`).join('')}</div></div></div></section>`:''}
${cta()}`;
};

P.projects = ()=>`${pv('projects','프로젝트갤러리','통인익스프레스가 함께한 주요 이전 프로젝트입니다.','work-3')}
<section class="sec"><div class="wrap">${head('PROJECT GALLERY','주요 이전 실적','분류를 눌러 실적을 골라 보세요.')}
<div class="filters" id="pf" role="group" aria-label="실적 분류"></div><div class="pgrid" id="pg"></div></div></section>${cta()}`;

P.reviews = ()=>`${pv('reviews','이전후기','통인익스프레스와 함께한 고객의 이야기','storage-in')}
<section class="sec"><div class="wrap">${head('REVIEW','고객 이전후기')}
${REVIEWS.length?`<div class="rv">${REVIEWS.map(r=>`<article><small style="color:var(--acc);font-weight:800">${esc(r.type)}</small><h3 style="font-size:20px;margin-top:6px">${esc(r.title)}</h3><p style="color:var(--mute);margin-top:10px">${esc(r.body)}</p><p class="meta">${esc(r.client)} · ${esc(r.date)}</p></article>`).join('')}</div>`:
`<div class="empty">${ICON.document}<h3>고객 후기를 준비하고 있습니다</h3><p>통인익스프레스와 이전을 진행하셨다면 담당자를 통해 후기를 남겨 주세요.</p><a class="btn p" style="margin-top:24px" href="#quote">상담 문의하기</a></div>`}
</div></section>`;

P.faq = ()=>`${pv('faq','FAQ','고객님들이 자주 묻는 질문을 모았습니다.','truck-1')}
<section class="sec"><div class="wrap" style="max-width:960px">${head('FAQ','자주 묻는 질문')}
<div class="fsearch"><label class="sr" for="fs">질문 검색</label><input id="fs" type="search" placeholder="궁금한 내용을 검색하세요 (예: 위약금, 보안)"></div>
<div class="fq" id="fq"></div><p class="note" id="fqe" hidden>검색 결과가 없습니다. 전화(${S.tel})나 견적문의로 물어봐 주세요.</p></div></section>${cta()}`;

P.blog = ()=>`${pv('blog','BLOG','이전 준비 가이드와 통인익스프레스 소식','hero')}
<section class="sec"><div class="wrap">${head('BLOG','이전 가이드')}<div class="posts">${POSTS.map(postCard).join('')}</div></div></section>`;

const postPage = id=>{
  const p = POSTS.find(x=>x.id===id); if(!p) return P.blog();
  const body = p.b.map(([t,v])=>t==='p'?`<p>${v}</p>`:t==='h'?`<h2>${v}</h2>`:`<${t}>${v.map(x=>`<li>${x}</li>`).join('')}</${t}>`).join('');
  return `${pv('blog',p.t,p.x,p.fig?'hero':p.art)}
<section class="sec"><div class="article"><div class="wrap" style="padding:0"><small style="color:var(--acc);font-weight:800">${p.cat}</small><div class="art${p.fig?' fig':''}">${img(p.art,p.t)}</div>${body}
<div style="margin-top:48px;padding-top:28px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><a class="arrow" href="#blog" style="color:var(--ink)">← 목록으로</a><a class="btn p" href="#quote">이전 상담 받기</a></div></div></div></section>`;
};

P.quote = ()=>`${pv('quote','견적문의','출발지와 도착지, 희망 일정을 알려주시면 담당자가 연락드립니다.','work-3')}
<section class="sec paper"><div class="wrap qwrap">
<div class="qside"><span class="eyebrow">CONTACT</span><h2 class="h2">빠르고 정확한<br>견적을 받아보세요</h2><p class="lead">문의를 남겨주시면 담당자가 확인 후 연락드려 현장 조사 일정을 잡습니다.</p>
<div class="box"><small>전화로 바로 상담하기</small><b><a href="${S.telLink}" style="text-decoration:none">${S.tel}</a></b></div>
<ol><li>견적 문의 접수</li><li>담당자 연락 및 현장 조사</li><li>견적서·제안서 전달</li><li>계약 후 3일 이내 착수보고</li></ol></div>
<form class="qf" id="qf" novalidate>
  <div class="fl full">이전 종류<div class="seg" role="radiogroup" aria-label="이전 종류">${['사무실이전','창고이전','공장이전','연구실이전','병원이전','미술품','문서·파쇄','창고보관','기타'].map((t,i)=>`<label><input type="radio" name="type" value="${t}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</div></div>
  <label class="fl">고객사명 <span class="req">*</span><input name="company" required autocomplete="organization"></label>
  <label class="fl">담당자명 <span class="req">*</span><input name="name" required autocomplete="name"></label>
  <label class="fl">담당자 연락처 <span class="req">*</span><input name="phone" type="tel" required autocomplete="tel" inputmode="tel" placeholder="010-0000-0000"></label>
  <label class="fl">이메일<input name="email" type="email" autocomplete="email" placeholder="name@company.com"></label>
  <label class="fl">출발지 <span class="req">*</span><input name="from" required placeholder="예: 서울 강남구 ○○빌딩 5층"></label>
  <label class="fl">도착지 <span class="req">*</span><input name="to" required placeholder="예: 서울 서초구 ○○타워 10층"></label>
  <label class="fl">이전 희망일<input name="date" type="date"></label>
  <label class="fl">규모(인원·면적)<input name="size" placeholder="예: 50명, 200평"></label>
  <label class="fl full">요청 사항<textarea name="memo" placeholder="중량물, 보안 문서, 보관 필요 여부 등 알려주실 내용을 적어주세요"></textarea></label>
  <label class="agree full"><input type="checkbox" name="agree" required><span>상담을 위한 개인정보(이름, 연락처, 이메일) 수집·이용에 동의합니다. <span class="req">*</span></span></label>
  <button class="btn p full" type="submit">견적 문의 보내기</button>
  <p class="fmsg" id="fm" role="status" aria-live="polite"></p>
</form></div></section>`;

/* ── router ── */
let timer = null;
function route(){
  clearInterval(timer);
  let k = decodeURIComponent(location.hash.slice(1)) || 'home';
  let html, title;
  if(P[k]){html = P[k]();}
  else if(SERVICES[k]){html = svcPage(k);title = SERVICES[k].t;}
  else if(k.startsWith('post-')){html = postPage(k.slice(5));title = (POSTS.find(p=>'post-'+p.id===k)||{}).t;}
  else {k='home';html=P.home();}
  const main = $('#main'); main.innerHTML = html; main.classList.remove('fade'); void main.offsetWidth; main.classList.add('fade');
  const m = keyOf(k) || (k.startsWith('post-')?keyOf('blog'):null);
  $$('#gnb>li').forEach(li=>li.classList.toggle('on', !!m && li.dataset.k===m.k));
  const sub = m && (m.s.find(s=>s[0]===k)||[])[1];
  document.title = (title||sub) ? `${title||sub} | 통인익스프레스` : '통인익스프레스 | 100년 전통 기업이전 전문';
  window.scrollTo(0,0);
  init(k);
}
function init(k){
  if(k==='home') hero();
  if(k==='projects') gallery();
  if(k==='faq') faq();
  if(k==='quote') form();
  if(k==='location'){$('#cpy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(S.addr);$('#cpym').textContent='주소를 복사했습니다.'}catch(_){$('#cpym').textContent=S.addr}})}
}

function hero(){
  const box=$('#slides'), slides=$$('.slide',box), dots=$$('#dots button'), n=slides.length; let i=0;
  const go=j=>{i=(j+n)%n;box.scrollTo({left:box.clientWidth*i,behavior:'smooth'});};
  const mark=()=>{dots.forEach((d,x)=>d.setAttribute('aria-current',x===i));$('#hn').textContent=String(i+1).padStart(2,'0');};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>go(i+1),6000);};
  dots.forEach((d,x)=>d.addEventListener('click',()=>{go(x);play();}));
  $('#hp').addEventListener('click',()=>{go(i-1);play();});
  $('#hx').addEventListener('click',()=>{go(i+1);play();});
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(i+1);play();}if(e.key==='ArrowLeft'){go(i-1);play();}});
  let st; box.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const j=Math.round(box.scrollLeft/box.clientWidth);if(j!==i){i=j;play();}mark();},80);});
  const hero=$('#hero');
  hero.addEventListener('mouseenter',()=>{clearInterval(timer);hero.classList.add('paused');});
  hero.addEventListener('mouseleave',()=>{hero.classList.remove('paused');mark();play();});
  if(reduce) hero.classList.add('paused');
  play();
}

function gallery(){
  const cats=['전체',...new Set(PROJECTS.map(p=>p[0]))]; let cur='전체';
  const pf=$('#pf'), pg=$('#pg');
  const draw=()=>{
    pf.innerHTML=cats.map(c=>`<button type="button" data-c="${esc(c)}" aria-pressed="${c===cur}">${esc(c)}${c==='전체'?'':` <span style="opacity:.6">${PROJECTS.filter(p=>p[0]===c).length}</span>`}</button>`).join('');
    pg.innerHTML=PROJECTS.map((p,x)=>[p,x]).filter(([p])=>cur==='전체'||p[0]===cur).map(([p,x])=>`<button type="button" class="pc" data-i="${x}"><span class="bar"></span>${TIGER}<small>${esc(p[0])}</small><h3>${esc(p[1])}</h3></button>`).join('');
  };
  pf.addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=b.dataset.c;draw();}});
  pg.addEventListener('click',e=>{const b=e.target.closest('.pc');if(b)openModal(PROJECTS[+b.dataset.i]);});
  draw();
}
function openModal(p){
  const m=$('#modal');
  $('#mbody').innerHTML=`<div class="top"><img src="img/tiger.png" alt=""><small style="color:#ff8a52;font-weight:800">${esc(p[0])}</small><h3 id="mt" style="font-size:28px;margin-top:4px;position:relative">${esc(p[1])}</h3></div><div class="bd">
  <p style="color:var(--mute);margin-top:12px">통인익스프레스의 8단계 표준 절차(계획 수립 · 포장자재 납품 · 건물 보강 · 포장 · 반출 · 운송 · 반입 · 정리 및 종료)와 착수·일일·수시·완료 보고 체계로 진행한 프로젝트입니다.</p>
  <a class="btn p" style="margin-top:24px" href="#quote">비슷한 이전 상담하기</a></div>`;
  m.classList.add('open');document.body.style.overflow='hidden';$('.x',m).focus();
}
const closeModal=()=>{$('#modal').classList.remove('open');document.body.style.overflow='';};
$('#modal').addEventListener('click',e=>{if(e.target.closest('.dim,.x,a'))closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();openD(false);}});

function faq(){
  const box=$('#fq'), emp=$('#fqe');
  const draw=q=>{const l=FAQ.filter(f=>!q||(f[0]+f[1]).includes(q));box.innerHTML=l.map((f,x)=>`<details${x||q?'':' open'}><summary><b>Q</b><span>${esc(f[0])}</span></summary><div class="a"><b>A</b><p>${esc(f[1])}</p></div></details>`).join('');emp.hidden=!!l.length;};
  $('#fs').addEventListener('input',e=>draw(e.target.value.trim()));
  draw('');
}

function form(){
  const f=$('#qf'), msg=$('#fm');
  try{const d=JSON.parse(localStorage.getItem('tongin-quote')||'{}');for(const [k,v] of Object.entries(d)){const el=f.elements[k];if(el&&el.type!=='radio'&&el.type!=='checkbox'&&typeof v==='string')el.value=v;}}catch(_){}
  f.addEventListener('input',()=>{try{const d=Object.fromEntries(new FormData(f));delete d.agree;localStorage.setItem('tongin-quote',JSON.stringify(d));}catch(_){}});
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const bad=$$('[required]',f).find(el=>el.type==='checkbox'?!el.checked:!el.value.trim());
    if(bad){msg.className='fmsg err';msg.textContent='필수 항목(*)을 모두 입력하고 개인정보 수집·이용에 동의해 주세요.';bad.focus();return;}
    const data=Object.fromEntries(new FormData(f));
    if(S.formEndpoint){
      try{const r=await fetch(S.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
        if(!r.ok)throw 0; msg.className='fmsg ok';msg.textContent='문의가 접수되었습니다. 담당자가 곧 연락드리겠습니다.';f.reset();try{localStorage.removeItem('tongin-quote')}catch(_){}return;
      }catch(_){}
    }
    msg.className='fmsg err';msg.textContent=`온라인 접수가 아직 연결되지 않았습니다. 대표전화 ${S.tel}로 연락 주시면 바로 상담해 드립니다.`;
  });
}

/* scroll effects */
const hd=$('#hd'), tp=$('#totop');
addEventListener('scroll',()=>{const y=scrollY>10;hd.classList.toggle('sh',y);tp.classList.toggle('on',scrollY>600);},{passive:true});
tp.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
addEventListener('hashchange',route);
route();
}
