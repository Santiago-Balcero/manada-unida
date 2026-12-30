(function(){
  var chips=document.querySelectorAll('.chip[data-f]'),zones=[].slice.call(document.querySelectorAll('.zone')),grid=document.querySelector('.zones'),sorted=false,orig=zones.slice();
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');var f=c.dataset.f;zones.forEach(function(z){z.classList.toggle('hide',f!=='all'&&z.dataset.side!==f)})})});
  var sb=document.querySelector('.chip[data-sort]');sb.addEventListener('click',function(){sorted=!sorted;sb.classList.toggle('on',sorted);var list=sorted?orig.slice().sort(function(a,b){var ao=a.classList.contains('agotado'),bo=b.classList.contains('agotado');if(ao!==bo)return ao?1:-1;return a.dataset.price-b.dataset.price}):orig;list.forEach(function(z){grid.appendChild(z)})});
})();
