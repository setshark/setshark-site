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
