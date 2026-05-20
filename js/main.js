document.addEventListener('DOMContentLoaded',function(){
  var btn=document.querySelector('.menu-toggle');
  var sidebar=document.querySelector('.sidebar');
  if(btn){btn.addEventListener('click',function(){sidebar.classList.toggle('open')})}

  var form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var msg=document.getElementById('formMsg');
      msg.textContent='Sending... (demo)';
      setTimeout(function(){
        msg.textContent='Thank you! I will contact you soon.';
        form.reset();
      },800);
    });
  }
  // page transition: fade out before navigating
  document.querySelectorAll('a').forEach(function(a){
    // ignore links that open in new tab or are hash links
    if(a.target === '_blank' || a.href.indexOf('#') !== -1) return;
    a.addEventListener('click',function(e){
      var href = a.getAttribute('href');
      if(!href || href.indexOf('http') === 0) return; // external handled separately
      e.preventDefault();
      document.body.style.opacity = 0;
      setTimeout(function(){ window.location = href; },200);
    });
  });
  // fade in
  document.body.style.transition = 'opacity 200ms ease';
  document.body.style.opacity = 1;
});