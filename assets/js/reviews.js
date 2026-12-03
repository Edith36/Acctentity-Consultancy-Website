// CLIENT REVIEWS FOR THE ABOUT PAGE
// Only add reviews that real clients have given you, and ask each one's permission
// to publish their words and name. Copy the line below for each review, remove the "//",
// save, commit and sync. While this list is empty, the reviews section stays hidden.
var reviews = [
  // { name: 'Full name', role: 'Business, Town', text: 'The review, in the client\'s own words.' },
];

(function () {
  var box = document.getElementById('reviewlist');
  if (!box || !reviews.length) return;
  reviews.forEach(function (r) {
    var fig = document.createElement('figure'); fig.className = 'review';
    var q = document.createElement('blockquote'), p = document.createElement('p');
    p.textContent = r.text; q.appendChild(p);
    var cap = document.createElement('figcaption'), b = document.createElement('b');
    b.textContent = r.name; cap.appendChild(b);
    if (r.role) { var s = document.createElement('span'); s.textContent = r.role; cap.appendChild(s); }
    fig.appendChild(q); fig.appendChild(cap); box.appendChild(fig);
  });
  document.getElementById('reviews').hidden = false;
})();