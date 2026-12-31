(function(){
  var chips=document.querySelectorAll('.chip[data-f]'),zones=[].slice.call(document.querySelectorAll('.zone')),grid=document.querySelector('.zones'),sorted=false,orig=zones.slice();
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');var f=c.dataset.f;zones.forEach(function(z){z.classList.toggle('hide',f!=='all'&&z.dataset.side!==f)})})});
  var sb=document.querySelector('.chip[data-sort]');sb.addEventListener('click',function(){sorted=!sorted;sb.classList.toggle('on',sorted);var list=sorted?orig.slice().sort(function(a,b){var ao=a.classList.contains('agotado'),bo=b.classList.contains('agotado');if(ao!==bo)return ao?1:-1;return a.dataset.price-b.dataset.price}):orig;list.forEach(function(z){grid.appendChild(z)})});
})();


(function(){
  var horas=[8,11,14,17,20,23];
  var meses=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  var contador=document.getElementById('contador');
  var ultima=document.getElementById('ultima-actualizacion');
  var cuentas=document.querySelectorAll('[data-cuenta]');
  var cuando=document.querySelector('[data-cuando]');
  var formato=new Intl.DateTimeFormat('en-US',{
    timeZone:'America/Bogota', year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'
  });
  function dos(n){return String(n).padStart(2,'0');}
  function bogota(ms){
    var r={};
    formato.formatToParts(new Date(ms)).forEach(function(p){if(p.type!=='literal')r[p.type]=Number(p.value);});
    return r;
  }
  function textoHora(h,m){
    var suf=h>=12?'p. m.':'a. m.';
    var h12=h%12||12;
    return h12+':'+dos(m)+' '+suf;
  }
  function instante(y,mo,d,h){
    var f=new Date(Date.UTC(y,mo-1,d));
    return Date.parse(f.getUTCFullYear()+'-'+dos(f.getUTCMonth()+1)+'-'+dos(f.getUTCDate())+'T'+dos(h)+':00:00-05:00');
  }
  function siguiente(ahora){
    var b=bogota(ahora);
    for(var i=0;i<horas.length;i++){
      var t=instante(b.year,b.month,b.day,horas[i]);
      if(t>ahora)return {t:t,manana:false};
    }
    return {t:instante(b.year,b.month,b.day+1,horas[0]),manana:true};
  }
  function tick(){
    var ahora=Date.now();
    var n=siguiente(ahora);
    var seg=Math.max(0,Math.ceil((n.t-ahora)/1000));
    var txt=dos(Math.floor(seg/3600))+':'+dos(Math.floor((seg%3600)/60))+':'+dos(seg%60);
    cuentas.forEach(function(el){el.textContent=txt;});
    if(cuando){
      var b=bogota(n.t);
      cuando.textContent='Volvemos a contar '+(n.manana?'mañana':'hoy')+' a las '+textoHora(b.hour,b.minute)+' (hora de Bogotá).';
    }
  }
  if(contador && ultima){
    var valor=contador.getAttribute('data-ultima-actualizacion');
    var ms=Date.parse(valor||'');
    if(!isNaN(ms)){
      var u=bogota(ms);
      ultima.textContent='Última actualización: '+u.day+' '+meses[u.month-1]+', '+textoHora(u.hour,u.minute);
    }
  }
  tick();
  setInterval(tick,1000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)tick();});
})();

/* Estadísticas privadas (GoatCounter, sin scripts de terceros) */
(function(){
  if (location.hostname.indexOf('github.io') === -1) return;
  var base = 'https://manadaunida.goatcounter.com/count';
  function enviar(params){
    var q = Object.keys(params).map(function(k){return k+'='+encodeURIComponent(params[k]);}).join('&');
    var img = new Image(); img.referrerPolicy = 'no-referrer-when-downgrade';
    img.src = base + '?' + q + '&rnd=' + Math.random().toString(36).slice(2);
  }
  enviar({p: location.pathname, t: document.title, r: document.referrer || '', s: screen.width + ',' + screen.height + ',' + (window.devicePixelRatio || 1)});
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="santafe.checkout.tuboleta.com"]');
    if (a) enviar({p: 'clic-abonarme', t: 'Clic en Abonarme', e: 'true'});
  }, true);
})();
