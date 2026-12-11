/* 미디어 플래너스 · 코드 위젯 로더 (mpx/loader.js) — 자동 생성 202612120734
   아임웹 코드 위젯에는 이 한 줄만 넣습니다 (data-part 만 위젯마다 다름):
     <div class="mpx-part" data-part="home/01_main"></div><script src="https://mediaplanners200-web.github.io/mediaplanners-assets/mpx/loader.js" defer></script>
   - 이 파일 주소를 기준으로 mpx/common.css · mpx/common.js · mpx/parts/ · media/ 를 불러옵니다.
   - 여러 위젯에서 여러 번 불려도 한 번만 동작합니다. 실패하면 조용히 넘어가고 콘솔에 경고만 남깁니다.
   - 페이지 주소표: 아래 R. 아임웹 페이지 주소가 바뀌면 여기만 고치면 코드 안 링크가 모두 따라 바뀝니다. */
(function(){
  if(window.__mpxLoader) return;
  window.__mpxLoader = true;
  var VER = '202612120734';
  function warn(m, e){ try{ console.warn('[mpx-loader] ' + m, e || ''); }catch(_){} }

  var me = document.currentScript;
  if(!me){ var ss = document.getElementsByTagName('script'); for(var i = ss.length - 1; i >= 0; i--){ if(/\/mpx\/loader\.js(\?|#|$)/.test(ss[i].src)){ me = ss[i]; break; } } }
  if(!me || !me.src){ warn('loader 주소를 찾지 못함'); return; }
  var ROOT = me.src.replace(/mpx\/loader\.js.*$/, '');      /* 예: https://mediaplanners200-web.github.io/mediaplanners-assets/ */
  var MPXD = ROOT + 'mpx/';
  var R = {home:'/', allin:'/Service1', edit:'/Service2', anon:'/Service3', portfolio:'/portfolio', inquiry:'/Inquiry'};
  var o = window.MPX_ROUTES || {}; for(var k in o) if(o.hasOwnProperty(k)) R[k] = o[k];
  window.MPX = window.MPX || {};
  window.MPX.ROOT = ROOT; window.MPX.VER = VER; window.MPX.R = R;

  function addLink(href, id){
    if(id && document.getElementById(id)) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; if(id) l.id = id;
    l.onerror = function(){ warn('CSS 불러오기 실패: ' + href); };
    document.head.appendChild(l);
  }
  addLink('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap', 'mpx-font-inter');
  addLink('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css', 'mpx-font-pretendard');
  addLink(MPXD + 'common.css?v=' + VER, 'mpx-common-css');
  /* 12-03 대표님: 아임웹 헤더 메뉴 끝 두 개를 버튼 모양으로 — 숏폼 제작하기(테두리, 숏플래너스 새 창) · 신청폼 작성(파랑, /Inquiry).
     아임웹 상단 테마에 버튼 칸이 없어 '메뉴'로 만들고 모양만 여기서 바꾼다. 메뉴 코드가 바뀌면 아래 두 코드도 바꿀 것. */
  (function(){
    if(document.getElementById('mpx-hdbtn')) return;
    var S = 'm2026120304394d139f804', Q = 'm20240202a44bdc8641b1e', D = '.viewport-nav.desktop ._show_';
    /* 12-03 2차(대표님 "시안과 너무 다르다"): 헤더 틀도 시안처럼 — 높이 72 · 폭 1200 · 로고 왼쪽 · 글 메뉴 가운데 · 버튼 둘 오른쪽(높이 42, 글자 14).
       PC 헤더(기본 · 고정)만: 데스크톱 메뉴가 든 구역(:has)에만 걸린다. 모바일 헤더는 그대로. */
    var W = '.inline-section-wrap:has(.viewport-nav.desktop) ', N = W+'.viewport-nav.desktop';
    var css0 = W+'.inline-inside{max-width:1200px!important;margin:0 auto!important;padding:0 20px!important;box-sizing:border-box}'
      + W+'.inline-section{display:flex!important;align-items:center;height:72px;width:100%!important}'
      + W+'.inline-col-group{display:flex!important;align-items:center;padding:0!important;height:72px}'
      + W+'.inline-col-group-left{flex:0 0 auto;width:auto!important}'
      + W+'.inline-col-group-right{flex:1 1 auto;width:auto!important;justify-content:flex-end}'
      + W+'.inline-col-group-right>.inline-col,'+W+'.inline-col-group-right .inline-widget{display:block!important;width:100%!important}'
      + W+'ul._inline_menu_container{display:block!important;width:100%!important;float:none!important;margin:0!important}'
      + W+'.logo img{width:226px!important;height:auto!important;max-width:none!important;margin:-40px 0}'
      + N+'{display:flex!important;align-items:center;width:100%!important;height:72px}'
      + N+'::before,'+N+'::after{content:"";flex:1 1 0;order:0}'+N+'::after{order:2}'
      + N+'>li{display:flex!important;align-items:center;order:1}'
      + N+'>li>a{font-size:15px!important;padding:0 17px!important;height:42px;line-height:42px!important}'
      + N+'>li>a span{font-size:15px!important}'
      + N+'>li._show_'+S+','+N+'>li._show_'+Q+'{order:3}'
      + N+'>li._show_'+S+'>a,'+N+'>li._show_'+Q+'>a{height:42px!important;line-height:42px!important;padding:0 18px!important;margin-left:8px!important;font-size:14px!important}'
      + N+'>li._show_'+S+'>a span,'+N+'>li._show_'+Q+'>a span{font-size:14px!important;font-weight:700!important;line-height:42px!important}';
    var css = css0 + D+S+'>a,'+D+Q+'>a{display:inline-flex!important;align-items:center;border-radius:999px;font-weight:700!important;transition:background .2s,color .2s}'
      + D+S+'>a{box-shadow:0 0 0 1px rgba(15,23,42,.22) inset;color:#0f172a!important}'
      + D+S+'>a:hover{background:#f2f5fa}'
      + D+S+'>a span:after{content:" ↗"}'
      /* 겹치기 헤더(첫 화면 위, 어두운 바탕)에서는 숏폼 버튼을 흰 테두리 · 흰 글자로 — 시안 .hd .btn.ghost. 내리면 나오는 고정 헤더는 위의 색 그대로. */
      + 'body.new_header_overlay ._new_org_header '+D+S+'>a{box-shadow:0 0 0 1px rgba(255,255,255,.38) inset!important;color:#fff!important;background:transparent!important}'
      + 'body.new_header_overlay ._new_org_header '+D+S+'>a span{color:#fff!important}'
      + 'body.new_header_overlay ._new_org_header '+D+S+'>a:hover{background:rgba(255,255,255,.08)!important}'
      + D+Q+'>a{background:#0063FC;color:#fff!important}'
      + D+Q+'>a span{color:#fff!important}'
      + D+Q+'>a:hover{background:#0052d6}'
      + D+Q+'>a span:after{content:" →"}';
    var st = document.createElement('style'); st.id = 'mpx-hdbtn'; st.textContent = css; document.head.appendChild(st);
  })();

  function runScript(old){
    return new Promise(function(resolve){
      var s = document.createElement('script');
      for(var i = 0; i < old.attributes.length; i++){ var a = old.attributes[i]; s.setAttribute(a.name, a.value); }
      if(old.src){
        s.onload = function(){ resolve(); };
        s.onerror = function(){ warn('스크립트 불러오기 실패: ' + old.src); resolve(); };
        s.async = false;
        old.parentNode.replaceChild(s, old);
      } else {
        s.text = old.text || old.textContent || '';
        try{ old.parentNode.replaceChild(s, old); }catch(e){ warn('스크립트 실행 오류', e); }
        resolve();
      }
    });
  }
  function loadScript(src){
    return new Promise(function(resolve){
      var s = document.createElement('script'); s.src = src; s.async = false;
      s.onload = function(){ resolve(true); };
      s.onerror = function(){ warn('스크립트 불러오기 실패: ' + src); resolve(false); };
      document.head.appendChild(s);
    });
  }
  /* 12-03 대표님 "서비스 페이지 들어가면 푸터만 보였다가 뜬다": 아임웹은 위젯 script 를 페이지 맨 끝으로 옮겨 늦게 돈다.
     예전엔 common.js → 파트1 → 파트2 를 차례로 받았다 → 파트 html · common.js · common.css 를 한꺼번에 받기 시작하고, 붙이는 것만 순서대로. */
  var HTML = {};
  function partName(el){ return (el.getAttribute('data-part') || '').replace(/^\/+|\.html$/g, ''); }
  /* 12-09 대표님 "편집 · 무촬영 · 신청폼 · 포트폴리오가 검은 화면으로 뜬다": 받기가 한 번 실패하면 다시 안 받아서
     위젯의 검은 자리(첫 화면 자리 잡기)가 그대로 남았다 → 세 번까지 다시 받고, 끝내 못 받으면 검은 자리 대신 안내 + 새로고침. */
  function fetchText(url, n){
    return fetch(url, n ? {cache:'reload'} : undefined).then(function(r){
      if(!r.ok) throw new Error(r.status);
      return r.text();
    }).catch(function(e){
      if(n >= 3) throw e;
      return new Promise(function(res){ setTimeout(res, 700 * (n + 1)); }).then(function(){ return fetchText(url, n + 1); });
    });
  }
  function getHtml(name){
    if(!HTML[name]) HTML[name] = fetchText(MPXD + 'parts/' + name + '.html?v=' + VER, 0);
    HTML[name].catch(function(){ delete HTML[name]; });
    return HTML[name];
  }
  function failBox(el){
    el.innerHTML = '<div style="padding:140px 20px;text-align:center;font:16px/1.6 sans-serif;color:#333;background:#fff">'
      + '화면을 불러오지 못했습니다.<br><a href="javascript:location.reload()" style="display:inline-block;margin-top:14px;padding:10px 22px;border-radius:999px;background:#0063FC;color:#fff;text-decoration:none">새로고침</a></div>';
  }
  function cssReady(){
    var l = document.getElementById('mpx-common-css');
    if(!l || l.sheet) return Promise.resolve();
    return new Promise(function(res){ l.addEventListener('load', res); l.addEventListener('error', res); setTimeout(res, 4000); });
  }
  function mount(el){
    if(el.__mpxDone) return Promise.resolve(); el.__mpxDone = true;
    var name = (el.getAttribute('data-part') || '').replace(/^\/+|\.html$/g, '');
    if(!/^[\w-]+\/[\w-]+$/.test(name)){ warn('data-part 형식 오류: ' + name); return Promise.resolve(); }
    return getHtml(name).then(function(html){
      el.innerHTML = html.split('__MPX_' + 'ROOT__').join(ROOT).replace(/^\s*<!--[\s\S]*?-->\s*/, '');
      var list = [].slice.call(el.querySelectorAll('script'));
      return list.reduce(function(p, sc){ return p.then(function(){ return runScript(sc); }); }, Promise.resolve());
    }).then(function(){
      /* 12-09: 빈 부품(inquiry/02_bridge 등 주석뿐)은 위젯의 검은 자리 잡기(:empty:first-child · 100vh)가 그대로 남아
         신청폼 페이지 중간에 검은 화면이 생겼다 → 붙인 뒤에도 비어 있으면 숨긴다. */
      if(!el.innerHTML.replace(/\s/g, '')){ el.style.setProperty('display', 'none', 'important'); return; }
      if(window.MP && window.MP.buildFr) window.MP.buildFr(el);   /* 12-12: 무료 분석 PDF 섹션 자리([data-fr]) 채우기 */
      if(window.MPX.fixLinks) window.MPX.fixLinks(el);
    }).catch(function(e){ warn('파트 불러오기 실패: ' + name, e); if(!el.innerHTML.replace(/\s/g, '')) failBox(el); });
  }
  function mountAll(){
    var parts = [].slice.call(document.querySelectorAll('.mpx-part[data-part]'));
    return parts.reduce(function(p, el){ return p.then(function(){ return mount(el); }); }, Promise.resolve());
  }
  function start(){
    [].forEach.call(document.querySelectorAll('.mpx-part[data-part]'), function(el){ var n = partName(el); if(/^[\w-]+\/[\w-]+$/.test(n)) getHtml(n).catch(function(){}); });
    var ready = Promise.all([window.MP && window.MP.buildCta ? Promise.resolve() : loadScript(MPXD + 'common.js?v=' + VER), cssReady()]);
    ready.then(mountAll).then(function(){
      if('MutationObserver' in window){
        var t = null;
        new MutationObserver(function(){ clearTimeout(t); t = setTimeout(mountAll, 120); }).observe(document.body, {childList:true, subtree:true});
      }
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
