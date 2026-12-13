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
      window.scrollTo({top:y,behavior:rust?'auto':'smooth'});
      history.replaceState(null,'',a.getAttribute('href'));
    });
  });
  var items=document.querySelectorAll('.kop, .kaart, .stap, .cijfer, .doelgroepen span, .faq details, .cta, .hero .wrap > *, #over .wrap > *');
  if(!rust&&'IntersectionObserver' in window){
    items.forEach(function(el){el.classList.add('reveal')});
    var groepen=new Map();
    items.forEach(function(el){var p=el.parentElement;var i=groepen.get(p)||0;el.style.transitionDelay=Math.min(i*90,450)+'ms';groepen.set(p,i+1)});
    var obs=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('zichtbaar');obs.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    items.forEach(function(el){obs.observe(el)});
  }
  document.querySelectorAll('.faq details').forEach(function(d){
    var s=d.querySelector('summary');var p=d.querySelector('p');
    var w=document.createElement('div');w.className='antwoord';p.parentNode.insertBefore(w,p);w.appendChild(p);
    s.addEventListener('click',function(e){
      if(rust)return;
      e.preventDefault();
      if(d.open){var h=w.scrollHeight;w.style.height=h+'px';requestAnimationFrame(function(){w.style.height='0px'});
        w.addEventListener('transitionend',function f(){d.open=false;w.style.height='';w.removeEventListener('transitionend',f)});}
      else{d.open=true;var h2=w.scrollHeight;w.style.height='0px';requestAnimationFrame(function(){w.style.height=h2+'px'});
        w.addEventListener('transitionend',function f(){w.style.height='';w.removeEventListener('transitionend',f)});}
    });
  });
});
