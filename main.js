(function(){
var d=document,de=d.documentElement;
var mb=d.querySelector('.menu-btn'),dr=d.querySelector('.mob-drawer'),ov=d.querySelector('.mob-overlay'),cl=d.querySelector('.mob-close');
function setMenu(o){if(!dr||!mb)return;dr.classList.toggle('open',o);if(ov)ov.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.setAttribute('aria-label',o?'Close menu':'Open menu');dr.setAttribute('aria-hidden',o?'false':'true');de.style.overflow=o?'hidden':'';}
if(mb){mb.addEventListener('click',function(){setMenu(!dr.classList.contains('open'));});}
if(ov){ov.addEventListener('click',function(){setMenu(false);});}
if(cl){cl.addEventListener('click',function(){setMenu(false);});}
d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
if(window.matchMedia){var mq=window.matchMedia('(min-width:769px)');var f=function(){if(mq.matches)setMenu(false);};if(mq.addEventListener){mq.addEventListener('change',f);}else if(mq.addListener){mq.addListener(f);}}
d.querySelectorAll('.acc-head').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode,o=it.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.querySelector('.plus').textContent=o?'−':'+';});});
})();

/* Mobile navigation focus; menu visibility and click handlers remain site-owned. */
(function () {
  function wireMenuFocus() {
    var trigger = document.querySelector(".menu-btn");
    var drawer = document.querySelector("#mobmenu");
    var close = document.querySelector(".mob-close");
    if (!trigger || !drawer || !close || !trigger.hasAttribute('data-menu-2a')) return;
    var on = false;
    function apply() {
      var open = trigger.getAttribute('aria-expanded') === 'true';
      drawer.inert = !open;
      if (open !== on) {
        if (open) close.focus({preventScroll:true});
        else if (trigger.getClientRects().length) trigger.focus({preventScroll:true});
        on = open;
      }
    }
    apply();
    new MutationObserver(apply).observe(trigger, {attributes:true,attributeFilter:['aria-expanded']});
    document.addEventListener('keydown', function (event) {
      if (!on || event.key !== 'Tab') return;
      var links = Array.from(drawer.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')).filter(function (node) {
        return node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden';
      });
      if (!links.length) return;
      var first = links[0], last = links[links.length-1], active = document.activeElement;
      if (event.shiftKey && (active === first || !drawer.contains(active))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (active === last || !drawer.contains(active))) { event.preventDefault(); first.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireMenuFocus);
  else wireMenuFocus();
})();
