/* SetShark analytics consent. EU/UK-area visitors (guessed from the browser's time zone) must opt in; everyone else can opt out on /privacy. */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
(function(){
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  var euExtra=['Atlantic/Canary','Atlantic/Madeira','Atlantic/Azores','Atlantic/Reykjavik','Atlantic/Faroe','Africa/Ceuta','Asia/Nicosia','Asia/Famagusta'];
  var eu=!tz||tz.indexOf('Europe/')===0||euExtra.indexOf(tz)>-1;
  var c=null;try{c=localStorage.getItem('ss_consent')}catch(e){}
  var on=c==='yes'||(!c&&!eu);
  window.ssConsent={eu:eu,choice:c,on:on,needsBanner:eu&&!c,
    set:function(v){try{localStorage.setItem('ss_consent',v)}catch(e){}
      this.choice=v;this.on=v==='yes';this.needsBanner=false;
      gtag('consent','update',{analytics_storage:this.on?'granted':'denied'});
      if(!this.on){document.cookie.split(';').forEach(function(k){k=k.split('=')[0].trim();
        if(k.indexOf('_ga')===0){['setshark.app','.setshark.app',''].forEach(function(d){
          document.cookie=k+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+(d?';domain='+d:'')})}})}}};
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:on?'granted':'denied'});
  gtag('js',new Date());gtag('config','G-TC5J622N6D');
})();
/* Funnel events: Add to Chrome clicks and checkout starts (no personal data). */
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('a[href*="chromewebstore.google.com"],[data-buy]'):null;if(!t)return;
  if(t.hasAttribute('data-buy')){gtag('event','begin_checkout',{plan:t.getAttribute('data-buy'),page:location.pathname});return}
  var where=t.closest('header,nav')?'header':t.closest('footer')?'footer':t.closest('details')?'faq':'body';
  gtag('event','store_click',{link_location:where,page:location.pathname,transport_type:'beacon'});
},true);
/* Banner: shown only to visitors who must opt in and haven't chosen yet. Pages opt out with <meta name="ss-no-banner">. */
(function(){
  function show(){
    if(!window.ssConsent||!ssConsent.needsBanner||document.getElementById('cc'))return;
    var st=document.createElement('style');
    st.textContent='#cc{position:fixed;left:16px;right:16px;bottom:16px;max-width:420px;margin:0 auto;padding:14px 16px;border-radius:12px;background:#0F1B33;color:#F1F5F9;font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35);z-index:50}#cc p{margin:0 0 10px}#cc .b{display:flex;gap:8px;justify-content:flex-end}#cc button{font:inherit;font-weight:600;border:0;border-radius:8px;padding:7px 14px;cursor:pointer;min-height:0}#cc .y{background:#14B8A6;color:#0A1222}#cc .n{background:transparent;color:#CBD5E1;border:1px solid #334155}#cc a{color:#5EEAD4}';
    document.head.appendChild(st);
    var c=document.createElement('div');c.id='cc';c.setAttribute('role','dialog');c.setAttribute('aria-label','Cookie choice');
    c.innerHTML='<p>We use cookies to count visits so we know what\'s working. No ads, nothing sold. <a href="/privacy">Privacy</a></p><div class="b"><button class="n" type="button">No thanks</button><button class="y" type="button">OK</button></div>';
    c.querySelector('.y').onclick=function(){ssConsent.set('yes');c.remove()};
    c.querySelector('.n').onclick=function(){ssConsent.set('no');c.remove()};
    document.body.appendChild(c);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
