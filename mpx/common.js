/* 미디어 플래너스 · 아임웹용 공용 JS (mpx/common.js) — 자동 생성 202612030241
   = assets/data.js (영상 · 사례 · 신청폼 자료) + c/app.js (CTA · 모달 · 등장 효과 · 공용 조각; 시안 헤더 · 푸터 · 배지 · 글 고치기는 뺌)
   loader.js 가 한 번만 불러옵니다. */
/* 미디어 플래너스 시안 데이터 — 기존 홈페이지(포트폴리오 · 메인 · 서비스 페이지)에서 가져온 값 */
window.MP = {};

/* 포트폴리오 롱폼 (media-planners.co.kr/portfolio 의 유튜브 영상 · 2026-11-30 기준 공개 영상만) */
MP.videos = [
  // 의료 · 뷰티
  {id:'ZNUUPW3CoL8', c:'med', ch:'멘탈주치의 수근 원장', t:'ADHD 환자 99%는 이 생활 패턴을 보입니다'},
  {id:'ro0m_cplBlk', c:'med', ch:'멘탈주치의 수근 원장', t:'나르시시스트 멘탈을 박살내는 방법 5가지'},
  {id:'eT2UwB3Kcjs', c:'med', ch:'라인만드는 의사 DR.권병소', t:'라인만드는 의사의 BTS 얼굴 분석'},
  {id:'CydBAZ4ZycM', c:'med', ch:'라인만드는 의사 DR.권병소', t:'20년 경력 라인만드는 의사의 솔직한 고백'},
  {id:'TDTBc1pOhHo', c:'med', ch:'아이셋 닥터맘 김연경', t:'0~3세 우리 아이 뇌 발달의 황금기, 이 5가지만 하세요'},
  {id:'8GXpaeuEztU', c:'med', ch:'아이셋 닥터맘 김연경', t:'30대 소아과 의사가 아이를 셋 낳으면 생기는 일'},
  {id:'bBNS3JX6UGg', c:'med', ch:'피부의정석', t:'초음파 박사가 인정하는 홈케어 기기는?'},
  {id:'NBou_pcSA6Q', c:'med', ch:'피부의정석', t:'누구나 연예인 피부처럼 하얘지는 법'},
  {id:'GB4NOxp8BNM', c:'med', ch:'T과의사 박원장', t:'이런 치과들은 당장 뛰쳐나오세요'},
  {id:'zpyutnYFsUk', c:'med', ch:'이(齒)타적인 김원장', t:'18년 경력 치과의사가 풀아치 진료에 인생을 건 이유'},
  {id:'U6zsOEpg-iw', c:'med', ch:'마인딥 MINDEEP', t:'사회불안장애 1편'},
  {id:'8P1EhEhaRrw', c:'med', ch:'메디스코', t:'콜라겐마스크 사용법, 효과, 전후 차이'},
  {id:'atuODTDp0Qk', c:'med', ch:'뷰티팟TV', t:'25년 경력 송원장의 브랜드 퀸즈본가'},
  // 법률 · 세무 · 금융
  {id:'3N53qp-ejGo', c:'law', ch:'세무법인 엑스퍼트', t:'창업하기 전 꼭 보세요, 사업자 세무 필수 상식'},
  {id:'m7klm8m5NCE', c:'law', ch:'법무법인 영웅 박진우 변호사', t:'경찰서에서 연락 왔을 때 반드시 이렇게 하세요'},
  {id:'L8lJ5e7Eqn0', c:'law', ch:'법무법인 영웅 박진우 변호사', t:'상간 소송 당했을 때 이 4가지는 절대 하지 마세요'},
  {id:'ZAEkvk_VWwk', c:'law', ch:'법무법인 한미', t:'미국 투자이민(EB-5) 상품, 어떤 기준으로 봐야 할까'},
  {id:'2yTtqH4Gduw', c:'law', ch:'상속의모든것', t:'서울 16억 아파트 상속세, 직접 계산해 봤습니다'},
  {id:'7COX7Y6K8Js', c:'law', ch:'토마스앤앰코', t:'미국 가족초청이민 꼭 알아야 할 10가지'},
  {id:'t1BqBnUaOFU', c:'law', ch:'미국회계사 EK', t:'미국주식 증권사 여기 쓰고 있으면 호갱이에요'},
  // 공간 · 인테리어
  {id:'x5-ElKLKNJw', c:'space', ch:'공간마녀', t:'후회 없는 인테리어를 위한 피해야 할 5가지'},
  {id:'L6Ji9QYRk-s', c:'space', ch:'블루핀 차대표', t:'오피스 인테리어 전문가가 말하는 망한 사무실'},
  {id:'se0yDZsWw5Q', c:'space', ch:'블루핀 차대표', t:'아모레퍼시픽 사옥에 숨겨진 설계의 비밀'},
  {id:'t1bO-hImMZ4', c:'space', ch:'소소디자인 스튜디오', t:'히든도어를 활용한 54평 아파트 인테리어'},
  {id:'CagCL8AxTRQ', c:'space', ch:'옆집살림', t:'한남동 UN 빌리지 주부의 살림 팁'},
  {id:'opePDHxsyxk', c:'space', ch:'옆집살림', t:'가구 디자이너의 30평대 아파트 리모델링'},
  {id:'Z3rJP34BlXE', c:'space', ch:'집수리 복원 기술자 지대표', t:'집수리 시작 1년 3개월 후, 그 현실은'},
  {id:'ym1fcisejuw', c:'space', ch:'셀프친구박반장', t:'밀워키 체험센터에 유치권 행사할 뻔 했습니다'},
  // 브랜드 · 제조
  {id:'wfeKlfJqj8U', c:'brand', ch:'한국다지마', t:'공항·호텔·병원의 회전문이 서로 다른 이유'},
  {id:'PZE9VTHudTM', c:'brand', ch:'한국다지마', t:'일반 회전문처럼 보이는데 보안문이라고?'},
  {id:'UCnXAkIqpRs', c:'brand', ch:'한국다지마', t:'강릉 오션뷰 호캉스 브이로그'},
  {id:'NwoJUOqLaKI', c:'brand', ch:'엘리펀탭', t:'알아서 불을 꺼주는 멀티탭?'},
  {id:'CqyuQf8fU44', c:'brand', ch:'크레이지 몬스터', t:'하이브리드 차량 구매 전에 꼭 확인하세요'},
  {id:'6QWp7h2V2eU', c:'brand', ch:'크레이지 테슬라', t:'테슬라 사면 무조건 겪는다는 알리 지옥'},
  {id:'9PNvls9isRY', c:'brand', ch:'올리지오', t:'올리지오 브랜드 영상'},
  // 교육 · 비즈니스
  {id:'VMTe-brCV4Y', c:'biz', ch:'탑티처', t:'네이버로 작년 40억, 올해 50억 벌었습니다'},
  {id:'euWpn-kjOvI', c:'biz', ch:'무해한 노수', t:'업무 시간 10배 단축되는 필수 AI 툴 5가지'},
  {id:'-X3j7JeUYyI', c:'biz', ch:'무해한 노수', t:'흑백요리사는 왜 이렇게 성공했을까?'},
  {id:'jKrOttJqPgA', c:'biz', ch:'리치언니 권동동', t:'쿠팡 아이템 위너에서 해방되는 법'},
  {id:'b4pOfTQ6iKk', c:'biz', ch:'말먹사', t:'면접을 앞두고 있다면 필수로 보세요'},
  {id:'rx5DiS9qNYQ', c:'biz', ch:'이타아카데미', t:'이타 아카데미 본사 최초 공개'},
  {id:'A-39cX-OZs0', c:'biz', ch:'홀핀 Wholphin', t:'숙박업 투자하기 전, 이 5가지는 꼭 알고 가세요'},
  {id:'-yutNuGfyKA', c:'biz', ch:'공방언니 비라이트', t:'캔들 공방 창업해 매출 5배 올린 실전 노하우'},
  // 라이프 · F&B
  {id:'WJMtjZRb78A', c:'life', ch:'스시이찌', t:'스시 오마카세의 주방을 최초로 공개합니다'},
  {id:'k3PX_1bQmvQ', c:'life', ch:'카니비비안', t:'7년차 카니보어는 외식할 때 무엇을 먹을까?'},
  {id:'392E6z4O-4U', c:'life', ch:'카니비비안', t:'저지방·탄수화물 식단은 가짜였다'},
  {id:'xPn4jDQkEP8', c:'life', ch:'용범조', t:'2026 FW 랄프로렌 컬렉션 스타일링 분석'},
  {id:'EQiyQzqLc0g', c:'life', ch:'맨즈 뷰티 씬스', t:'요즘 가장 많이 하는 남자 파마 총정리'},
  {id:'_fJzuRv754o', c:'life', ch:'애니살롱', t:'번식장에서 생존한 아이들, 평생 가족을 찾습니다'},
  {id:'9strnYWE8ks', c:'life', ch:'다이어트 꿀단지', t:'잠 다이어트'}
];
/* 원래 사이트 /portfolio 의 영상 순서 — 화면에서 왼쪽 위부터 한 줄에 3개씩 읽은 순서 (2026-12-03, 1440 폭에서 위치로 정렬).
   57개 중 비공개 6개(QOWpBKKq3eE, Eli-W1HD8ZM, cfc-7Tgbs7Q, j3jN7a-HWsM, 044MbuqXJKQ, kbGPS7d3h7k)는 재생이 안 돼 뺀다 → 51개 */
MP.order = 'xPn4jDQkEP8,eT2UwB3Kcjs,se0yDZsWw5Q,ZNUUPW3CoL8,3N53qp-ejGo,2yTtqH4Gduw,bBNS3JX6UGg,L6Ji9QYRk-s,L8lJ5e7Eqn0,TDTBc1pOhHo,ro0m_cplBlk,CydBAZ4ZycM,k3PX_1bQmvQ,PZE9VTHudTM,_fJzuRv754o,UCnXAkIqpRs,9PNvls9isRY,392E6z4O-4U,WJMtjZRb78A,wfeKlfJqj8U,t1BqBnUaOFU,x5-ElKLKNJw,7COX7Y6K8Js,CqyuQf8fU44,euWpn-kjOvI,GB4NOxp8BNM,8GXpaeuEztU,EQiyQzqLc0g,ZAEkvk_VWwk,6QWp7h2V2eU,rx5DiS9qNYQ,zpyutnYFsUk,atuODTDp0Qk,U6zsOEpg-iw,t1bO-hImMZ4,-X3j7JeUYyI,NwoJUOqLaKI,ym1fcisejuw,A-39cX-OZs0,9strnYWE8ks,b4pOfTQ6iKk,Z3rJP34BlXE,jKrOttJqPgA,7D2_0ddT4pg,NBou_pcSA6Q,opePDHxsyxk,8P1EhEhaRrw,-a3n_ck5Ly0,VMTe-brCV4Y,CagCL8AxTRQ,-yutNuGfyKA'.split(',');
/* MP.videos 에 없지만 원래 포트폴리오에 공개로 있는 2개 (포트폴리오 나열에만 씀) */
MP.pfExtra = [{id:'7D2_0ddT4pg', c:'biz', ch:'미플 : 유튜브 키우는 법', t:'유튜브 시작하는 법 A~Z 올인원'}, {id:'-a3n_ck5Ly0', c:'med', ch:'마인딥 MINDEEP', t:'사회불안장애 2편'}];
MP.pfList = function(){ var all = MP.videos.concat(MP.pfExtra); return MP.order.map(function(id){ return all.filter(function(v){ return v.id === id; })[0]; }).filter(Boolean); };
MP.order_old = 'xPn4jDQkEP8,ZNUUPW3CoL8,bBNS3JX6UGg,TDTBc1pOhHo,k3PX_1bQmvQ,UCnXAkIqpRs,WJMtjZRb78A,x5-ElKLKNJw,euWpn-kjOvI,EQiyQzqLc0g,rx5DiS9qNYQ,QOWpBKKq3eE,-X3j7JeUYyI,A-39cX-OZs0,Z3rJP34BlXE,7D2_0ddT4pg,cfc-7Tgbs7Q,VMTe-brCV4Y,CagCL8AxTRQ,eT2UwB3Kcjs,3N53qp-ejGo,L6Ji9QYRk-s,ro0m_cplBlk,PZE9VTHudTM,9PNvls9isRY,wfeKlfJqj8U,7COX7Y6K8Js,GB4NOxp8BNM,ZAEkvk_VWwk,zpyutnYFsUk,U6zsOEpg-iw,NwoJUOqLaKI,9strnYWE8ks,Eli-W1HD8ZM,NBou_pcSA6Q,8P1EhEhaRrw,j3jN7a-HWsM,-yutNuGfyKA,se0yDZsWw5Q,2yTtqH4Gduw,L8lJ5e7Eqn0,CydBAZ4ZycM,_fJzuRv754o,392E6z4O-4U,t1BqBnUaOFU,CqyuQf8fU44,8GXpaeuEztU,6QWp7h2V2eU,atuODTDp0Qk,t1bO-hImMZ4,ym1fcisejuw,b4pOfTQ6iKk,jKrOttJqPgA,opePDHxsyxk,-a3n_ck5Ly0,044MbuqXJKQ,kbGPS7d3h7k'.split(',');
MP.ordered = function(vs){ return vs.slice().sort(function(a,b){ var i = MP.order.indexOf(a.id), j = MP.order.indexOf(b.id); return (i<0?999:i) - (j<0?999:j); }); };
MP.own = {id:'7D2_0ddT4pg', ch:'미플 : 유튜브 키우는 법', t:'유튜브 시작하는 법 A~Z 올인원'};

MP.cats = [
  {k:'all', n:'전체'},
  {k:'med', n:'병원 · 의료'},
  {k:'law', n:'법률 · 세무'},
  {k:'space', n:'공간 · 인테리어'},
  {k:'brand', n:'브랜드 · 제조'},
  {k:'biz', n:'교육 · 비즈니스'},
  {k:'life', n:'라이프 · F&B'}
];

MP.thumb = function(id, q){ return 'https://i.ytimg.com/vi/' + id + '/' + (q || 'hqdefault') + '.jpg'; };

/* 성과 사례 (기존 메인 · 포트폴리오 페이지의 사례 이미지에서 옮김) */
MP.cases = [
  {tag:'병원', name:'B 성형외과', a:{k:'신환 수', v:108, u:'%', s:'+'}, b:{k:'매출', v:102, u:'%', s:'+'},
   note:'예약 대기 평균 2주 이상', line:[18,22,26,33,41,48,56,66,80]},
  {tag:'법률', name:'K 법률사무소', a:{k:'신규 의뢰 문의', v:112, u:'%', s:'+'}, b:{k:'매출', v:118, u:'%', s:'+'},
   note:'월 60건 → 127건 · 상담 대기 평균 3주', line:[20,24,27,35,42,50,61,70,82]},
  {tag:'인테리어', name:'A INTERIOR', a:{k:'상담 문의', v:311, u:'%', s:'+'}, b:{k:'계약 건수', v:176, u:'%', s:'+'},
   note:'월 18건 → 74건 · 3개월 대기 상담', line:[10,13,18,26,35,47,58,70,86]},
  {tag:'교육', name:'D ACADEMY', a:{k:'상담 예약', v:236, u:'%', s:'+'}, b:{k:'신규 수강생', v:162, u:'%', s:'+'},
   note:'월 28건 → 94건 · 설명회 조기 마감', line:[14,17,22,30,38,49,60,72,84]},
  {tag:'B2B SaaS', name:'H CLOUD', a:{k:'데모 신청', v:487, u:'%', s:'+'}, b:{k:'고객획득비용', v:42, u:'%', s:'−'},
   note:'월 41건 → 241건 · 영업 없이 인바운드 확보', line:[8,10,15,22,33,46,60,75,90]}
];

/* 실제 카톡 후기 (서비스 페이지) */
MP.reviews = [
  '사내 편집 직원보다 편집을 잘해주시네요',
  '저희가 생각했던 것 이상으로 영상이 잘 만들어져서 모두 만족합니다',
  '첫 썸네일부터 클릭률이 잘 나오니 좋네요',
  '대표님 만나고부터 촬영도 부담 없이 하게 됐어요',
  '아무말 대잔치를 이렇게 편집으로 살려주시니 감사합니다',
  '조회수가 슬슬 회복이 되는 것 같아서 좋습니다',
  '말도 더 잘해 보이게 만들어주셨네요. 역시 디테일이 남다르십니다',
  '빠른 피드백 감사합니다. 번거로운 과정인데 해주셔서'
];

/* 숏폼 샘플 (숏플래너스 시안과 같은 파일) */
MP.shorts = ['c01','c02','c03','c04_blur','c05','c06','c07','c08','c09','c10','c12','c13','c14','c15','c16','c17'];

/* 무료 강의 · 칼럼 (media-planners.co.kr/Youtube 게시판 6개, 2026-11-30 기준) — 링크는 기존 게시물 */
MP.posts = [
  {t:'롱폼 VS 숏폼, 도대체 뭐가 더 좋을까?', d:'2025-11-19', tag:'전략', ex:'유튜브를 시작하려는 분들이 제일 많이 하는 질문, "롱폼이 좋나요, 숏폼이 좋나요?"에 답합니다.', u:'https://media-planners.co.kr/Youtube/?idx=168675606&bmode=view'},
  {t:'압구정 의사들은 다 알고 있는 병원 유튜브 마케팅 공식', d:'2025-11-19', tag:'병원', ex:'광고비는 계속 쓰는데 환자 수는 그대로라면. 병원 유튜브가 상담으로 이어지는 구조.', u:'https://media-planners.co.kr/Youtube/?idx=168675469&bmode=view'},
  {t:'유튜브 대행사, 계약 전 반드시 확인해야 할 3가지', d:'2025-11-19', tag:'대행사 선택', ex:'수많은 대표님들의 유튜브 고민을 들으며 정리한, 계약서 쓰기 전 체크리스트.', u:'https://media-planners.co.kr/Youtube/?idx=168675201&bmode=view'},
  {t:'유튜브 마케팅? 이 글 10번 읽으세요.', d:'', tag:'전략', ex:'유튜브 하나로 제품 · 서비스 판매까지 연결시키는 사업자를 위한 기본기.', u:'https://media-planners.co.kr/Youtube'},
  {t:'상위 1% 유튜브 편집자 고르는 법', d:'', tag:'편집', ex:'편집자 시장의 실태와, 실력 있는 편집자를 가려내는 기준.', u:'https://media-planners.co.kr/Youtube'},
  {t:'가장 빠르게 유튜브 구독자를 늘리는 법', d:'', tag:'성장', ex:'복잡한 이론은 빼고, 딱 두 가지 핵심만.', u:'https://media-planners.co.kr/Youtube'}
];
MP.channelUrl = 'https://www.youtube.com/@youtubehandsomeguy/featured';
MP.kakao = 'http://pf.kakao.com/_KDTfG/chat';

/* 문의하기 폼 항목 (media-planners.co.kr/Inquiry 아임웹 입력폼과 같은 항목 — 옮길 때 아임웹 폼을 그대로 씀) */
MP.form = {
  services:['유튜브 올인원 대행','편집 대행','무촬영 유튜브 대행'],
  sources:['네이버 광고','블로그','구글','유튜브','SNS 광고'],
  budgets:['500만 원 이하','500만 ~ 1,000만 원','1,000만 ~ 2,000만 원','2,000만 원 이상'],
  ways:['제안서 · 견적서 수령','유선 상담','줌 미팅'],
  fields:[['name','성함','text'],['phone','연락처','tel'],['email','이메일','email'],['biz','현재 운영 중인 사업체 소개','textarea'],['url','채널 URL (없으면 비워 두세요)','text'],['channel','채널 및 영상 소개','textarea'],['goal','채널 운영 목적','textarea'],['bench','벤치마킹하고 싶은 채널 · 영상 URL','text'],['wish','유튜브 대행 시 바라는 점','text']]
};

MP.clients = ['c01','c02','c03','c04','c05','c06','c07','c08','c09','c11','c12','c13','c14','c15','c16','c17','c18','c19','c20','c21','c22','c23','c24','c25','c26','c27'];

/* 시안 C 공용 — 헤더 · 푸터 · CTA · 모달 · 등장 효과 · 미디어 플래너스 자료 (_ref/BRAND_COPY.md) */
(function(){
  var MP = window.MP, page = document.body.dataset.page || '';
  var M = MPX.ROOT + 'media/mp/';
  MP.M = M;

  /* ── 바탕화면 '미디어 플래너스' 자료 (media/mp) ── */
  // 조회수가 찍힌 썸네일 (홈페이지 자료)
  MP.views = {
    long:[['long00','26만'],['long01','8.3만'],['long02','3.2만'],['long03','14만'],['long04','11만'],['long05','6.2만'],['long06','50만'],['long07','24만'],['long08','34만']],
    sq:['sq09','sq10','sq11','sq12','sq13'],
    short:[['short14','75만'],['short15','14만'],['short16','412만'],['short17','91만'],['short18','407만'],['short19','257만'],['short20','69만'],['short21','2.4만'],['short22','3.6만'],['short23','9.8만'],['short24','1.8만'],['short25','20만'],['short26','11만'],['short27','19만']]
  };
  MP.comments = []; for(var i=0;i<24;i++) MP.comments.push(M+'comments/cm'+(i<10?'0':'')+i+'.jpg');
  MP.shoot = function(n){ return M+'shoot/s'+(n<10?'0':'')+n+'.jpg'; };
  MP.logos = []; for(var j=0;j<30;j++) MP.logos.push(M+'clients/cl'+(j<10?'0':'')+j+'.jpg');
  // 자체 채널 성장 (회사 소개서)
  MP.ownCh = [['돈버는 공략집','0명','4만명'],['하우투 트레이드','0명','4.6만명'],['옆집 살림','0명','1만명'],['후드맨','0명','4.6천명']];
  // 카톡 후기 원문 (BRAND_COPY §5)
  MP.reviews2 = ['저희가 생각했던 것 이상으로 영상이 잘 만들어져서 모두 만족합니다!!!','클릭률도 8-14% 왔다갔다하구요 … 첫 썸네일부터 잘 나오니 좋네요','대표님 만나고부터 요즘 촬영도 부담없이 하게 됐어요','잘 살려주시겠단 믿음에 촬영 때도 생각지 못한 멘트가 나옵니다','사내 편집 직원보다 편집을 잘해주시네요','오 역시 디테일이 남다르십니다.','아무말 대잔치를 이렇게 편집으로 살려주시니 감사합니다','저희 가족들도 엄청 잘 만드신다고 칭찬 일색이에요','찍었던 영상보다 더 말을 잘해 보이는 게 신기하네요','항상 믿고 맡기는 분인데요!'];

    MP.buildCta = function(root){ root = root || document;
/* ── CTA (아임웹: common/cta 부품이 MP.buildCta(root) 로 부름) (BRAND_COPY §9 원문) ── */
  root.querySelectorAll('[data-cta]').forEach(function(el){
    /* 12-03 대표님: 모든 페이지 같은 문구 (페이지별 data-cta 문구는 무시) */
    var title = '미디어 플래너스가 왜 다른지<br><em>직접 상담</em>을 통해서 확인해 보세요.';
    /* 2026-12-02: 촬영 사진 배경 → 오른쪽에 포트폴리오 롱폼 썸네일(16:9)이 기울어진 3열로 위아래 반대로 흐름 (숏플래너스 마무리 섹션 방식, 가로 영상 버전) */
    var ids = (MP.videos||[]).map(function(v){ return v.id; }), per = 6;   /* MP.shuffle 은 아래에서 정의돼 여기서 못 씀 — 간격 7 로 섞어 고른다 */
    ids = ids.map(function(_, i){ return ids[(i*7) % ids.length]; });
    function col(k){ var h = ''; for(var i=0;i<per;i++){ var id = ids[(k*per+i) % ids.length]; h += '<figure><img alt="" loading="lazy" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"></figure>'; } return '<div class="cv-col c'+k+'"><div class="cv-run">'+h+h+'</div></div>'; }
    el.outerHTML = '<section class="cta cta2"><div class="cv" aria-hidden="true"><div class="cv-tilt">'+col(0)+col(1)+col(2)+'</div>'+
        '<div class="cv-note n1"><i class="ic b">✉</i><div><b>새 상담 문의</b><span>"영상 보고 연락드렸어요"</span></div></div>'+
        '<div class="cv-note n2"><i class="ic r">▶</i><div><b>구독자 +1,240</b><span>지난 7일</span></div></div>'+
        '<div class="cv-note n3"><i class="ic g">↗</i><div><b>조회수 급상승</b><span>평소보다 4.2배</span></div></div></div>'+
      '<div class="wrap rv"><div class="cta-tx"><h2 class="h2">'+title+'</h2>'+
      '<p class="lead">신청폼을 작성하시면 무료 채널 진단 및 컨설팅을 받아보실 수 있습니다.</p>'+
      '<div class="btns"><a class="btn" href="contact.html">신청폼 작성 <span class="ar">→</span></a></div>'+  /* 카톡 실시간 문의는 안 받음 (2026-12-02) */
      '<p class="fine">많은 클라이언트가 아닌 한정된 TO로 밀착 케어 해드리고 있습니다.<br>선착순이 아닌 선별제로 진행합니다.</p></div></div></section>';
  });
  root.querySelectorAll('.cta2').forEach(function(s){   /* 화면에 보일 때만 흐름 */
    new IntersectionObserver(function(es){ es.forEach(function(e){ s.classList.toggle('run', e.isIntersecting); }); }).observe(s);
  });
  };

  /* ── 아임웹: 모달 · 알림은 화면 고정이라 .mpx 밖(body 끝)에 놓되, 스타일이 먹도록 .mpx 상자 안에 ── */
  var FX = document.createElement('div'); FX.className = 'mpx mpx-fixed'; FX.innerHTML = '<div class="toast"></div>'; document.body.appendChild(FX);

/* ── 모달: 유튜브 재생 + 이미지 크게 보기 ── */
  var modal = document.createElement('div'); modal.className = 'modal';
  modal.innerHTML = '<div class="box"><button class="x">닫기 ✕</button><div class="in"></div><div class="cap"></div></div>';
  FX.appendChild(modal);
  var inner = modal.querySelector('.in'), cap = modal.querySelector('.cap');
  MP.play = function(id, c){ modal.classList.remove('img'); inner.innerHTML = '<iframe allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>'; cap.textContent = c||''; modal.classList.add('on'); document.body.style.overflow='hidden'; };
  MP.zoom = function(src, c){ modal.classList.add('img'); inner.innerHTML = '<img alt="" src="'+src+'">'; cap.textContent = c||''; modal.classList.add('on'); document.body.style.overflow='hidden'; };
  function close(){ modal.classList.remove('on'); inner.innerHTML=''; document.body.style.overflow=''; }
  modal.addEventListener('click', function(e){ if(e.target===modal || e.target.closest('.x')) close(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); });
  document.addEventListener('click', function(e){
    var p = e.target.closest('[data-play]'); if(p){ e.preventDefault(); MP.play(p.dataset.play, p.dataset.cap); return; }
    var z = e.target.closest('[data-zoom]'); if(z){ e.preventDefault(); MP.zoom(z.dataset.zoom, z.dataset.cap); }
  });

  /* ── 등장 효과 · 숫자 ── */
  MP.reveal = function(root){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold:.12, rootMargin:'0px 0px -30px 0px'});
    (root||document).querySelectorAll('.rv:not([data-o])').forEach(function(el){ el.dataset.o=1; io.observe(el); });
    var co = new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; co.unobserve(e.target); var el = e.target, to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1]||'').length, pre = el.dataset.pre||'', suf = el.dataset.suf||'', t0 = null;
      var fin = function(){ el.textContent = pre+to.toLocaleString('ko-KR',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf; };
      setTimeout(fin, 2200);
      (function st(t){ if(!t0) t0=t; var p = Math.min(1,(t-t0)/1500); p = 1-Math.pow(1-p,4); el.textContent = pre+(to*p).toLocaleString('ko-KR',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf; if(p<1) requestAnimationFrame(st); })(performance.now()); }); }, {threshold:.5});
    (root||document).querySelectorAll('[data-count]:not([data-o])').forEach(function(el){ el.dataset.o=1; co.observe(el); });
  };

  /* ── 공용 조각 ── */
  MP.esc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); };
  MP.vcard = function(v, q){ return '<div class="vc rv" data-play="'+v.id+'" data-cap="'+MP.esc(v.ch+' · '+v.t)+'"><div class="th"><img loading="lazy" alt="" src="'+MP.thumb(v.id, q||'hqdefault')+'"><span class="pl">▶</span></div><div class="ch">'+MP.esc(v.ch)+'</div><div class="t">'+MP.esc(v.t)+'</div></div>'; };
  MP.spark = function(line, w, h){ w=w||200; h=h||46; var max=Math.max.apply(null,line), pts=line.map(function(v,i){ return [i*w/(line.length-1), h-3-(v/max)*(h-8)]; }), d='M'+pts.map(function(p){ return p[0].toFixed(1)+' '+p[1].toFixed(1); }).join(' L'), id='g'+Math.random().toString(36).slice(2,7);
    return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#448BF9" stop-opacity=".35"/><stop offset="1" stop-color="#448BF9" stop-opacity="0"/></linearGradient></defs><path d="'+d+' L'+w+' '+h+' L0 '+h+'Z" fill="url(#'+id+')"/><path d="'+d+'" fill="none" stroke="#448BF9" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'; };
  MP.caseCard = function(c){ return '<div class="case dpnl rv"><span class="tg">'+c.tag+'</span><h4>'+c.name+'</h4><b class="mono"><span data-count="'+c.a.v+'" data-pre="'+c.a.s+'">'+c.a.s+c.a.v+'</span>'+c.a.u+'</b><div class="k">'+c.a.k+'</div><div class="k2">'+c.b.k+' <em>'+c.b.s+c.b.v+c.b.u+'</em></div>'+MP.spark(c.line)+'<p>'+c.note+'</p></div>'; };
  MP.logoGrid = function(n){ return MP.logos.slice(0, n||30).map(function(s){ return '<div><img loading="lazy" alt="" src="'+s+'"></div>'; }).join(''); };
  MP.commentCols = function(k){ var a = MP.comments, n = Math.ceil(a.length/3), h = '';
    for(var c=0;c<3;c++){ var part = a.slice(c*n,(c+1)*n), im = part.map(function(s){ return '<img alt="유튜브 댓글 문의" src="'+s+'">'  /* 확대 안 함 (2026-12-02 대표님) */; }).join(''); h += '<div class="col" style="--d:'+((k||52)+c*9)+'s">'+im+im+'</div>'; }
    return h; };
  MP.toast = function(msg){ var t = FX.querySelector('.toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(MP._tt); MP._tt = setTimeout(function(){ t.classList.remove('on'); }, 3800); };
  MP.shuffle = function(a, seed){ a = a.slice(); var s = seed||7; for(var i=a.length-1;i>0;i--){ s=(s*9301+49297)%233280; var j=Math.floor(s/233280*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; };

  // 각 페이지 스크립트가 내용을 그린 뒤 MP.reveal() 을 부른다
})();

/* ── 아임웹: 시안의 페이지 주소(index.html · service.html#edit · contact.html?svc= …)를 아임웹 주소로 ──
   주소표는 loader.js 의 MPX.R (기본: / · /Service1 · /Service2 · /Service3 · /portfolio · /Inquiry).
   부품이 그린 뒤에도(가격표 버튼 등) 계속 바꿔 준다. 이미 바뀐 주소는 다시 건드리지 않는다. */
(function(){
  var X = window.MPX, R = X.R;
  var SV = {allin:1, edit:1, anon:1};
  function same(u){ try{ var a = new URL(u, location.href); return a.pathname.replace(/\/+$/,'').toLowerCase() === location.pathname.replace(/\/+$/,'').toLowerCase() && !a.search; }catch(e){ return false; } }
  X.route = function(h){
    var m = /^(?:\.\/)?(index|service|portfolio|contact|lecture)\.html(\?[^#]*)?(#.*)?$/.exec(h || '');
    if(!m) return null;
    var p = m[1], q = m[2] || '', hs = m[3] || '', k, out;
    if(p === 'index' || p === 'lecture'){ k = 'home'; out = R.home + q + hs; }
    else if(p === 'service'){ var s = hs.slice(1); if(SV[s]){ k = s; hs = ''; } else k = 'allin'; out = R[k] + q + hs; }
    else if(p === 'portfolio'){ k = 'portfolio'; out = R.portfolio + q + hs; }
    else { k = 'inquiry'; out = R.inquiry + q + hs; }
    if(k === 'inquiry' && !q && !hs && same(out)) out = '#f';   /* 신청폼 페이지 안의 '신청폼 작성' → 위쪽 폼(id="f")으로 */
    return {k: k, href: out};
  };
  X.fixLinks = function(root){
    [].forEach.call((root || document).querySelectorAll('.mpx a[href]'), function(a){
      var r = X.route(a.getAttribute('href')); if(!r) return;
      a.setAttribute('data-mpx-r', r.k); a.setAttribute('href', r.href);
    });
  };
  var t = null;
  function later(){ if(t) return; t = setTimeout(function(){ t = null; X.fixLinks(); }, 0); }
  if('MutationObserver' in window) new MutationObserver(later).observe(document.documentElement, {subtree:true, childList:true, attributes:true, attributeFilter:['href']});
  X.fixLinks();
})();
