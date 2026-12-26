(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.bar nav');
if(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',n.classList.toggle('open'))});
n.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false')})}
var q=document.querySelectorAll('.q');
q.forEach(function(t){t.addEventListener('click',function(){
var was=t.classList.contains('on'),mobile=window.matchMedia('(max-width:640px)').matches;
q.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-expanded','false');document.getElementById('a'+x.dataset.n).classList.remove('on')});
if(!(was&&mobile)){t.classList.add('on');t.setAttribute('aria-expanded','true');document.getElementById('a'+t.dataset.n).classList.add('on')}
})});
})();
