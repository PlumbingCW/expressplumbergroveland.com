(function(){
var d=document,de=d.documentElement;
var mb=d.querySelector('.menu-btn'),dr=d.querySelector('.mob-drawer'),ov=d.querySelector('.mob-overlay'),cl=d.querySelector('.mob-close');
function setMenu(o){if(!dr)return;dr.classList.toggle('open',o);ov.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');dr.setAttribute('aria-hidden',o?'false':'true');de.style.overflow=o?'hidden':'';}
if(mb){mb.addEventListener('click',function(){setMenu(!dr.classList.contains('open'));});}
if(ov){ov.addEventListener('click',function(){setMenu(false);});}
if(cl){cl.addEventListener('click',function(){setMenu(false);});}
d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
if(window.matchMedia){var mq=window.matchMedia('(min-width:769px)');var f=function(){if(mq.matches)setMenu(false);};if(mq.addEventListener){mq.addEventListener('change',f);}else if(mq.addListener){mq.addListener(f);}}
d.querySelectorAll('.acc-head').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode,o=it.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.querySelector('.plus').textContent=o?'−':'+';});});
})();
