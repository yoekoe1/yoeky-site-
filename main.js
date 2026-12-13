function glij(doelY){
  var startY=window.scrollY,afstand=doelY-startY,duur=Math.min(1800,Math.max(1100,Math.abs(afstand)*0.5)),t0=null;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){window.scrollTo(0,doelY);return;}
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function stap(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/duur,1);window.scrollTo(0,startY+afstand*ease(p));if(p<1)requestAnimationFrame(stap);}
  requestAnimationFrame(stap);
}
document.addEventListener('DOMContentLoaded',function(){
  var rust=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kop=document.querySelector('header');
  window.addEventListener('scroll',function(){kop.classList.toggle('gescrold',window.scrollY>10)},{passive:true});
  var menu=document.querySelector('.menu');
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var doel=document.querySelector(a.getAttribute('href'));
      if(!doel)return;
      e.preventDefault();
      if(menu)menu.classList.remove('open');
      var y=doel.getBoundingClientRect().top+window.scrollY-76;
      glij(y);
      history.replaceState(null,'',a.getAttribute('href'));
    });
  });
  var items=document.querySelectorAll('.kop, .kaart, .stap, .cijfer, .doelgroepen span, .trechter > div, .faq .vraag, .cta, .hero-grid > div > *, .melding, .teller, #over .wrap > *');
  if(!rust&&'IntersectionObserver' in window){
    items.forEach(function(el){el.classList.add('reveal')});
    var groepen=new Map();
    items.forEach(function(el){var p=el.parentElement;var i=groepen.get(p)||0;el.style.transitionDelay=Math.min(i*180,900)+'ms';groepen.set(p,i+1)});
    var obs=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var t=en.target;t.classList.add('zichtbaar');obs.unobserve(t);setTimeout(function(){t.style.transitionDelay='';t.classList.remove('reveal','zichtbaar')},2600)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    items.forEach(function(el){obs.observe(el)});
  }
  document.querySelectorAll('.vraag-kop').forEach(function(k){
    k.addEventListener('click',function(){
      var v=k.parentElement,open=!v.classList.contains('open');
      v.classList.toggle('open',open);k.setAttribute('aria-expanded',open);
    });
  });
});
