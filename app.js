
(function(){
 var input=document.getElementById('q'), box=document.getElementById('results'), chips=document.querySelectorAll('.chip');
 var data=null, cat='all';
 function norm(s){return s.replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase()}
 function load(cb){ if(data){cb();return;} var x=new XMLHttpRequest(); x.open('GET','/search.json'); x.onload=function(){ data=JSON.parse(x.responseText); cb(); }; x.send(); }
 function render(){
   if(!data) return;
   var q=norm(input.value.trim()); var out=[],i,v;
   for(i=0;i<data.length;i++){ v=data[i];
     if(cat!=='all' && v[2]!==cat) continue;
     if(q && norm(v[1]).indexOf(q)<0 && norm(v[3]||'').indexOf(q)<0) continue;
     out.push(v); if(out.length>=200) break;
   }
   var html='';
   for(i=0;i<out.length;i++){ v=out[i];
     html+='<div class="row"><a href="/v/'+v[0]+'.html">'+esc(v[1])+(v[4]?'<span class="short">مقطع قصير</span>':'')+(v[5]?'':'<span class="noT">بلا تفريغ</span>')+'</a></div>';
   }
   box.innerHTML=html||'<div class="row"><a>لا نتائج</a></div>';
 }
 function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
 input.addEventListener('input',function(){load(render)});
 input.addEventListener('focus',function(){load(render)});
 chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');cat=c.dataset.cat;load(render)})});
 if(location.hash==='#search'){input.focus()}
})();
