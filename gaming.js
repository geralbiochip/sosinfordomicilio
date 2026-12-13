(function(){var v=document.querySelector('.gaming-video video');if(!v)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm){v.removeAttribute('autoplay');v.pause();v.setAttribute('controls','');return}
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.25}).observe(v)}
})();
