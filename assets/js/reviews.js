// CLIENT REVIEWS FOR THE ABOUT PAGE
var reviews = [
  {
    name: 'James Maina',
    role: 'Accounting & Bookkeeping client, Ngong, Nairobi',
    rating: 5,
    text: 'Acctentity helped us get our books in order and finally understand our numbers clearly. Their communication is clear, they explain everything in a simple way, and they always deliver on time. We now feel more confident running our business.'
  },
  {
    name: 'Faith Jerono',
    role: 'Tax & Compliance client, Westlands, Nairobi',
    rating: 4,
    text: 'They helped us stay compliant with our tax obligations and took the stress out of filings. They explained everything step by step and reminded us before deadlines. We now feel confident that our tax matters are handled properly.'
  },
  {
    name: 'Oscar Odhiambo',
    role: 'ERP & Advisory client, Nyeri Town',
    rating: 5,
    text: 'They took time to understand our business and gave us practical advice that improved our systems. They are professional, reliable, and easy to work with. We would recommend them to any business that needs clear financial support.'
  }
];

(function () {
  var box = document.getElementById('reviewlist');
  if (!box || !reviews.length) return;
  reviews.forEach(function (r) {
    var fig = document.createElement('figure'); fig.className = 'review';
    var q = document.createElement('blockquote'), p = document.createElement('p');
    p.textContent = r.text; q.appendChild(p); fig.appendChild(q);
    if (r.rating) {
      var n = Math.max(0, Math.min(5, Math.round(r.rating)));
      var st = document.createElement('div'); st.className = 'stars';
      st.setAttribute('role', 'img');
      st.setAttribute('aria-label', n + ' out of 5 stars');
      for (var i = 0; i < 5; i++) {
        var s1 = document.createElement('span');
        s1.textContent = '\u2605';
        if (i >= n) s1.className = 'off';
        s1.setAttribute('aria-hidden', 'true');
        st.appendChild(s1);
      }
      fig.appendChild(st);
    }
    var cap = document.createElement('figcaption'), b = document.createElement('b');
    b.textContent = r.name; cap.appendChild(b);
    if (r.role) { var s = document.createElement('span'); s.textContent = r.role; cap.appendChild(s); }
    fig.appendChild(cap); box.appendChild(fig);
  });
  document.getElementById('reviews').hidden = false;
})();