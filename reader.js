
(function(){
 var KEYF='hassan_font', KEYD='hassan_dark', KEYP='hassan_pos_';
 var art=document.querySelector('article.text');
 function setFont(px){document.documentElement.style.setProperty('--readsize',px+'px'); if(art){art.style.fontSize=px+'px';} localStorage.setItem(KEYF,px)}
 var f=localStorage.getItem(KEYF); if(f&&art){art.style.fontSize=f+'px'}
 if(localStorage.getItem(KEYD)==='1'){document.body.classList.add('dark')}
 var tools=document.querySelector('.rtools'); if(!tools) return;
 var dk=tools.querySelector('[data-act=dark]'); if(dk&&document.body.classList.contains('dark')) dk.classList.add('on');
 var scrolling=false, timer=null;
 tools.addEventListener('click',function(e){
   var b=e.target.closest('button'); if(!b) return;
   var act=b.dataset.act;
   if(act==='plus'){var cur=parseFloat(art?getComputedStyle(art).fontSize:17)||17; setFont(Math.min(28,cur+1))}
   if(act==='minus'){var c2=parseFloat(art?getComputedStyle(art).fontSize:17)||17; setFont(Math.max(14,c2-1))}
   if(act==='dark'){document.body.classList.toggle('dark'); var on=document.body.classList.contains('dark'); b.classList.toggle('on',on); localStorage.setItem(KEYD,on?'1':'0')}
   if(act==='scroll'){
     scrolling=!scrolling; b.classList.toggle('on',scrolling);
     if(scrolling){ timer=setInterval(function(){ window.scrollBy(0,1.2); if((window.innerHeight+window.scrollY)>=document.body.scrollHeight-4){clearInterval(timer);scrolling=false;b.classList.remove('on')} },40); }
     else { clearInterval(timer); }
   }
 });
 if(art){
   var k=KEYP+location.pathname;
   var saved=parseInt(localStorage.getItem(k)||'0',10);
   if(saved>200){ var go=document.createElement('button'); go.textContent='متابعة القراءة من آخر موضع'; go.style.cssText='position:fixed;inset-inline-start:12px;bottom:14px;z-index:20;background:#0d3b2e;color:#fff;border:0;border-radius:999px;padding:10px 16px;font:inherit;font-size:14px;box-shadow:0 6px 18px rgba(0,0,0,.25)';
     go.onclick=function(){window.scrollTo({top:saved,behavior:'smooth'});go.remove()};
     document.body.appendChild(go);
     setTimeout(function(){go.remove()},12000);
   }
   var t=null;
   window.addEventListener('scroll',function(){ if(t) return; t=setTimeout(function(){ localStorage.setItem(k,String(Math.round(window.scrollY))); t=null },1200) });
 }
})();
