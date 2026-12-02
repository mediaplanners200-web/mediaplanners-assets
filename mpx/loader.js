/* 미디어 플래너스 · 코드 위젯 로더 (mpx/loader.js) — 자동 생성 202612030811
   아임웹 코드 위젯에는 이 한 줄만 넣습니다 (data-part 만 위젯마다 다름):
     <div class="mpx-part" data-part="home/01_main"></div><script src="https://mediaplanners200-web.github.io/mediaplanners-assets/mpx/loader.js" defer></script>
   - 이 파일 주소를 기준으로 mpx/common.css · mpx/common.js · mpx/parts/ · media/ 를 불러옵니다.
   - 여러 위젯에서 여러 번 불려도 한 번만 동작합니다. 실패하면 조용히 넘어가고 콘솔에 경고만 남깁니다.
   - 페이지 주소표: 아래 R. 아임웹 페이지 주소가 바뀌면 여기만 고치면 코드 안 링크가 모두 따라 바뀝니다. */
(function(){
  if(window.__mpxLoader) return;
  window.__mpxLoader = true;
  var VER = '202612030811';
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
    var css = D+S+'>a,'+D+Q+'>a{display:inline-flex!important;align-items:center;height:40px!important;line-height:40px!important;padding:0 18px!important;margin-left:6px;border-radius:999px;font-weight:700!important;transition:background .2s,color .2s}'
      + D+S+'>a{box-shadow:0 0 0 1px rgba(15,23,42,.22) inset;color:#0f172a!important}'
      + D+S+'>a:hover{background:#f2f5fa}'
      + D+S+'>a span:after{content:" ↗"}'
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
  function mount(el){
    if(el.__mpxDone) return Promise.resolve(); el.__mpxDone = true;
    var name = (el.getAttribute('data-part') || '').replace(/^\/+|\.html$/g, '');
    if(!/^[\w-]+\/[\w-]+$/.test(name)){ warn('data-part 형식 오류: ' + name); return Promise.resolve(); }
    return fetch(MPXD + 'parts/' + name + '.html?v=' + VER).then(function(r){
      if(!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function(html){
      el.innerHTML = html.split('__MPX_' + 'ROOT__').join(ROOT).replace(/^\s*<!--[\s\S]*?-->\s*/, '');
      var list = [].slice.call(el.querySelectorAll('script'));
      return list.reduce(function(p, sc){ return p.then(function(){ return runScript(sc); }); }, Promise.resolve());
    }).then(function(){
      if(window.MPX.fixLinks) window.MPX.fixLinks(el);
    }).catch(function(e){ warn('파트 불러오기 실패: ' + name, e); });
  }
  function mountAll(){
    var parts = [].slice.call(document.querySelectorAll('.mpx-part[data-part]'));
    return parts.reduce(function(p, el){ return p.then(function(){ return mount(el); }); }, Promise.resolve());
  }
  function start(){
    var ready = window.MP && window.MP.buildCta ? Promise.resolve() : loadScript(MPXD + 'common.js?v=' + VER);
    ready.then(mountAll).then(function(){
      if('MutationObserver' in window){
        var t = null;
        new MutationObserver(function(){ clearTimeout(t); t = setTimeout(mountAll, 120); }).observe(document.body, {childList:true, subtree:true});
      }
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
