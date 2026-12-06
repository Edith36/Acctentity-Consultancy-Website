// Google Tag Manager (runs on every page)
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KL7J956B');

var nav=document.getElementById('nav'),bg=document.getElementById('bg');
bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
var hb=document.querySelector('.nav>.btn');if(hb)hb.textContent='Book an appointment';
var cf=document.getElementById('cf');
if(cf){cf.onsubmit=function(e){e.preventDefault();var f=e.target,t='Hello Acctentity, I am '+f.n.value+(f.p.value?' ('+f.p.value+')':'')+'. I need help with: '+f.s.value+'. '+f.m.value;window.open('https://wa.me/254746728341?text='+encodeURIComponent(t),'_blank')}}

// Logo strip in the footer (shows on every page)
(function () {
  var logoFolder = 'assets/img/';
  var logos = [
    { name: 'Zoho Books', file: 'zoho-books.png' },
    { name: 'Xero', file: 'xero.png' },
    { name: 'Wave', file: 'wave.png' },
    { name: 'QuickBooks', file: 'quickbooks.png' }
  ];
  var grid = document.querySelector('footer .g');
  if (!grid || !logos.length) return;

  var wrap = document.createElement('div'); wrap.className = 'foot-logos';
  var h = document.createElement('h3'); h.textContent = 'Tools and systems we work with';
  var strip = document.createElement('div'); strip.className = 'logo-strip';
  var track = document.createElement('div'); track.className = 'logo-track';

  var reps = Math.max(1, Math.ceil(8 / logos.length));
  for (var copy = 0; copy < 2; copy++) {
    var group = document.createElement('div'); group.className = 'logo-group';
    if (copy) group.setAttribute('aria-hidden', 'true');
    for (var r = 0; r < reps; r++) {
      logos.forEach(function (l) {
        var item = document.createElement('div'); item.className = 'lg';
        var img = document.createElement('img');
        img.src = logoFolder + l.file;
        img.alt = copy ? '' : l.name + ' logo';
        img.loading = 'lazy';
        item.appendChild(img); group.appendChild(item);
      });
    }
    track.appendChild(group);
  }
  strip.appendChild(track); wrap.appendChild(h); wrap.appendChild(strip);
  grid.parentNode.insertBefore(wrap, grid);
})();

// Company logo at the top-left of the footer (shows on every page)
(function () {
  var grid = document.querySelector('footer .g');
  if (!grid || !grid.firstElementChild) return;
  var first = grid.firstElementChild;

  var st = document.createElement('style');
  st.textContent =
    'footer .g>div:first-child{position:relative}' +
    '.foot-brand{display:flex;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:#fff;margin-bottom:22px;box-shadow:0 8px 22px rgba(0,0,0,.35)}' +
    '.foot-brand img{display:block;width:104px;height:auto}' +
    '@media (min-width:1700px){.foot-brand{position:absolute;right:calc(100% + 48px);top:0;width:190px;height:190px;margin:0}.foot-brand img{width:136px}}' +
    '@media (max-width:520px){.foot-brand{width:120px;height:120px}.foot-brand img{width:84px}}';
  document.head.appendChild(st);

  var a = document.createElement('a');
  a.className = 'foot-brand'; a.href = 'index.html';
  a.setAttribute('aria-label', 'Acctentity Consultancy home');
  var img = document.createElement('img');
  img.src = 'assets/img/logo.png'; img.alt = 'Acctentity Consultancy';
  a.appendChild(img);
  first.insertBefore(a, first.firstChild);
})();