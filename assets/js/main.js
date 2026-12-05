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
  var a = document.createElement('a');
  a.className = 'foot-brand'; a.href = 'index.html';
  a.setAttribute('aria-label', 'Acctentity Consultancy home');
  a.style.cssText = 'display:inline-block;background:#fff;padding:10px 16px;border-radius:12px;margin-bottom:18px;box-shadow:0 6px 16px rgba(0,0,0,.25)';
  var img = document.createElement('img');
  img.src = 'assets/img/logo.png'; img.alt = 'Acctentity Consultancy';
  img.style.cssText = 'display:block;height:46px;width:auto;max-width:100%';
  a.appendChild(img);
  first.insertBefore(a, first.firstChild);
})();