function getHeroArt() {
  const arts = [
    // 1. 합격 인증 자격증 카드 + 체크 배지
    `<svg class="gr-art" viewBox="0 0 150 120" aria-hidden="true">
      <ellipse cx="78" cy="92" rx="62" ry="22" style="fill:var(--ml)"/>
      <path d="M126 30l6-9M134 38l9-4M118 24l2-9" style="stroke:var(--m2)" stroke-width="3" stroke-linecap="round"/>
      <rect x="34" y="34" width="82" height="54" rx="11" fill="#fff" style="stroke:var(--m)" stroke-width="3.2"/>
      <rect x="44" y="45" width="22" height="26" rx="5" style="fill:var(--ml)"/>
      <circle cx="55" cy="54" r="4.5" style="fill:var(--m)"/>
      <path d="M47 67c1.5-4 4.5-5.5 8-5.5s6.5 1.5 8 5.5" style="fill:var(--m)"/>
      <rect x="73" y="48" width="30" height="5.5" rx="2.75" style="fill:var(--md)"/>
      <rect x="73" y="59" width="20" height="4.5" rx="2.25" style="fill:var(--ml2)"/>
      <circle cx="109" cy="82" r="16" style="fill:var(--co)"/>
      <path d="M102.5 82.3l4.5 4.5 9-9" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`,

    // 2. D-Day 시험 일정 플래너 캘린더
    `<svg class="gr-art" viewBox="0 0 150 120" aria-hidden="true">
      <ellipse cx="78" cy="92" rx="62" ry="22" style="fill:var(--ml)"/>
      <path d="M126 30l6-9M134 38l9-4M118 24l2-9" style="stroke:var(--m2)" stroke-width="3" stroke-linecap="round"/>
      <rect x="40" y="32" width="72" height="60" rx="11" fill="#fff" style="stroke:var(--m)" stroke-width="3.2"/>
      <path d="M40 43c0-6.1 4.9-11 11-11h50c6.1 0 11 4.9 11 11v7H40v-7z" style="fill:var(--m)"/>
      <path d="M58 26v11M94 26v11" style="stroke:var(--md)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="57" cy="62" r="3.2" style="fill:var(--ml2)"/>
      <circle cx="76" cy="62" r="3.2" style="fill:var(--ml2)"/>
      <circle cx="95" cy="62" r="3.2" style="fill:var(--ml2)"/>
      <circle cx="57" cy="77" r="3.2" style="fill:var(--ml2)"/>
      <circle cx="88" cy="76" r="13.5" style="fill:var(--co)"/>
      <path d="M82.5 76.2l3.8 3.8 7.5-7.5" stroke="#fff" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`,

    // 3. 조건 탐색 돋보기 & 합격 체크 서류
    `<svg class="gr-art" viewBox="0 0 150 120" aria-hidden="true">
      <ellipse cx="78" cy="92" rx="62" ry="22" style="fill:var(--ml)"/>
      <path d="M126 30l6-9M134 38l9-4M118 24l2-9" style="stroke:var(--m2)" stroke-width="3" stroke-linecap="round"/>
      <rect x="38" y="30" width="66" height="64" rx="11" fill="#fff" style="stroke:var(--m)" stroke-width="3.2"/>
      <rect x="50" y="44" width="34" height="5.5" rx="2.75" style="fill:var(--md)"/>
      <rect x="50" y="55" width="24" height="4.5" rx="2.25" style="fill:var(--ml2)"/>
      <rect x="50" y="65" width="28" height="4.5" rx="2.25" style="fill:var(--ml2)"/>
      <circle cx="94" cy="70" r="18" style="fill:var(--ml); stroke:var(--m)" stroke-width="3.6"/>
      <path d="M87 70.3l4.8 4.8 9.6-9.6" style="stroke:var(--co)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M108 84l11 11" style="stroke:var(--md)" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  ];
  return arts[Math.floor(Math.random() * arts.length)];
}

function renderHome(){
  const TP=getT().map(s=>({s,c:byId(tId(s))})).filter(x=>x.c).sort((a,b)=>tKey(a)-tKey(b)),T=TP.map(x=>x.c);
  let h=`<div class="gr"><div class="gr-t"><h1>취업 준비의 시작,<br><span class="hl">자격증부터</span></h1><p>나에게 필요한 자격증을<br>쉽고 빠르게 찾아보세요</p></div>${getHeroArt()}</div>`;
  
  // 1. 내 목표 D-Day
  h+=`<div class="sec" style="margin-top:14px">`;
  if(S.status==='error')h+=`<div class="box sub">자격증 정보를 불러오지 못했습니다. 저장한 목표는 유지됩니다.</div>`;
  else if(S.status==='loading')h+=`<div class="skel"></div>`;
  else if(!T.length)h+=`<div class="box hero hero-empty"><div class="hero-top"><span class="t">나의 목표 D-Day</span><span class="hero-ap">미등록</span></div><div class="dd">D-?</div><div class="hero-bar"><i style="width:0"></i></div><p class="sub" style="margin:12px 0 14px;line-height:1.5">시험일을 등록하면 D-Day와 접수 일정이<br>여기에 한눈에 보여요</p><button class="btn pr" data-act="nav" data-v="list">D-Day 등록하기</button></div>`;
  else if(T.length===1)h+=heroH(TP[0].s,TP[0].c);
  else{
    const rest=TP.slice(1);
    h+=heroH(TP[0].s,TP[0].c,true)+`<div class="next-goals"><div class="ng-h"><span class="t">다음 목표</span><span class="sub">${rest.length}건</span></div>`+rest.map(({s,c})=>{const ex=tDate(s,c);return `<button class="ng-row" data-act="open" data-id="${c.id}"><span class="ng-n"><span class="t">${c.name}</span><span class="sub">시험일 ${ex||'미정'}</span></span><span class="my-dd${ex?'':' sm'}">${ex?D(dd(ex)):dLabel(c)}</span></button>`}).join('')+`</div>`}
  h+=`</div>`;

  // 3 & 4. 임박 시험 및 인기 자격증 리스트
  if(S.status==='ready'&&S.certs.length){
    const urgent=S.certs.slice().sort((a,b)=>dayOf(a)-dayOf(b)).slice(0,4);
    h+=`<div class="sec"><div class="row sp"><div class="t">원서 접수 임박 시험</div><button class="sub" data-act="quick" data-v="" style="color:var(--mt);font-weight:700">전체보기 ›</button></div><div class="sec-list" style="margin-top:8px">${urgent.map(c=>cardH(c)).join('')}</div></div>`;

    const popular=S.certs.slice().sort((a,b)=>popRank(a)-popRank(b)).slice(0,5);
    h+=`<div class="sec"><div class="t">지금 가장 인기있는 자격증</div><div class="rk-list">${popular.map((c,i)=>`<button class="rk-row" data-act="open" data-id="${c.id}"><span class="rk-n">${i+1}</span><span class="rk-t">${c.name}</span><span class="rkd">${dLabel(c)}</span></button>`).join('')}</div></div>`;
  }

  $('#v-home').innerHTML=h;
  const hero=$('#v-home .hero');
  if(hero&&S.homeAnim){S.homeAnim=false;$('#v-home').classList.remove('go');void $('#v-home').offsetWidth;$('#v-home').classList.add('go');countUp(hero.querySelector('.dd'),seenFrom(hero))}
}