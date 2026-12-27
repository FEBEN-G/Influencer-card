(function () {
  var D = DATA;
  var full = D.first + ' ' + D.last;
  var app = document.getElementById('app');

  function socials() {
    return '<nav class="socials" aria-label="Contact and social links">' + D.socials.map(function (s) {
      var ext = /^http/.test(s[2]) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + s[2] + '"' + ext + ' aria-label="' + s[1] + '"><i class="ph ph-' + s[0] + '"></i></a>';
    }).join('') + '</nav>';
  }
  function head(t) { return '<h2>' + t + '</h2>'; }

  app.innerHTML = '<div class="wrap"><div class="profile"><section class="who">' +
    '<div class="avatar"><img src="' + D.hero + '" alt="' + full + '"></div>' +
    '<h1>' + full + '</h1><p>' + D.role + ' · ' + D.city + '</p></section>' +
    '<button class="btn" data-vcard><i class="ph ph-user-plus"></i>Save contact</button>' + socials() +
    '<div class="stats">' + D.stats.map(function (s) {
      var n = s[0] >= 1000 ? s[0] / 1000 + 'K+' : s[0] + '+';
      return '<div><b>' + n + '</b><span>' + s[1] + '</span></div>';
    }).join('') + '</div></div><div class="content">' +

    '<section>' + head('Gallery') + '<div class="swipe">' + D.gallery.map(function (g, i) {
      return '<button class="shot" data-photo="' + i + '"><img src="' + g[0] + '" alt="' + g[1] + '" loading="lazy"><span>' + g[1] + '</span></button>';
    }).join('') + '</div></section>' +

    '<section>' + head('Products') + '<div class="swipe">' + D.products.map(function (p) {
      var mail = 'mailto:' + D.email + '?subject=' + encodeURIComponent('Order: ' + p[1] + ' ($' + p[2] + ')');
      return '<a class="prod" href="' + mail + '"><img src="' + p[0] + '" alt="" loading="lazy"><b>' + p[1] + '</b><small>The new 2025 collection</small><em>$' + p[2] + '</em></a>';
    }).join('') + '</div></section>' +

    '<section>' + head('Payment') + '<p class="sub">Get up to <strong>10% off</strong> when you pay with:</p><div class="pays">' +
      D.payments.map(function (p, i) {
        var icon = p.logo ? '<img src="' + p.logo + '" alt="">' : '<i class="ph ph-wallet"></i>';
        return '<button class="pay" data-pay="' + i + '">' + icon + '<span>' + p.name + '</span></button>';
      }).join('') + '</div></section>' +

    '<section>' + head('My socials') +
      '<a class="post" href="' + D.post.url + '" target="_blank" rel="noopener"><img src="' + D.post.img + '" alt="" loading="lazy">' +
      '<span><b>Latest post</b><small>' + D.post.text + '</small><em>Watch now</em></span></a>' +
      '<div class="box"><h3>Instagram</h3><div class="facts">' + D.audience.map(function (a) {
        return '<div><b>' + a[0] + '%</b><small>' + a[1] + '</small></div>';
      }).join('') + '</div><div class="month">' + D.month.map(function (m) {
        return '<div><b>' + m[0] + '</b><small>' + m[1] + '</small></div>';
      }).join('') + '</div></div></section>' +

    '<section>' + head('Partner with me') + '<button class="btn" data-open="book">Book now</button></section>' +

    '<section>' + head('Trusted partners') + '<p class="sub">Collaborations with these brands</p><div class="partners">' +
      new Array(6).join('<i class="ph ph-flower-lotus"></i>') + '</div></section>' +

    '<footer class="foot"><p>' + D.line + '</p>' + socials() +
      '<button class="link" data-vcard><i class="ph ph-user-plus"></i>Add to contacts</button>' +
      '<small>2026 · powered by S.E.E.D</small></footer></div></div>';

  /* ---------- panel, photo viewer, toast ---------- */
  var sheet = document.getElementById('sheet'), sheetBody = document.getElementById('sheetBody'), sheetTitle = document.getElementById('sheetTitle');
  var light = document.getElementById('light'), lightImg = document.getElementById('lightImg'), lightCap = document.getElementById('lightCap');
  var toast = document.getElementById('toast'), timer, photo = 0, lastFocus;

  function say(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  function lock() { document.body.style.overflow = sheet.hidden && light.hidden ? '' : 'hidden'; }
  function openSheet(title, html) {
    if (sheet.hidden) lastFocus = document.activeElement;
    sheetTitle.textContent = title; sheetBody.innerHTML = html; sheet.hidden = false; lock();
    sheet.querySelector('[data-close]').focus();
  }
  function close(el) { el.hidden = true; lock(); if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); }
  function showPhoto(i) {
    var n = D.gallery.length; photo = (i + n) % n;
    lightImg.src = D.gallery[photo][0]; lightImg.alt = D.gallery[photo][1];
    lightCap.textContent = D.gallery[photo][1] + ' · ' + (photo + 1) + '/' + n;
    light.hidden = false; lock();
  }

  var SHEETS = {
    book: ['Book a collab', function () {
      return '<form id="book"><label>Your name or brand<input name="who" required autocomplete="organization"></label>' +
        '<label>What do you need?<textarea name="msg" rows="3" required></textarea></label>' +
        '<button class="btn" type="submit">Write the email<i class="ph ph-paper-plane-tilt"></i></button>' +
        '<p class="note">Opens your email app with the message ready to send.</p></form>';
    }]
  };

  // An empty number or QR in data.js shows a marked placeholder instead.
  function openPay(p) {
    var qr = p.qr
      ? '<img class="qr" src="' + p.qr + '" alt="' + p.name + ' QR code"><p class="note">Or scan this code from another phone.</p>'
      : '<div class="qr ph-box"><i class="ph ph-qr-code"></i><span>QR code placeholder</span></div>';
    openSheet(p.name + ' payment',
      '<div class="acct"><small>Account number' + (p.number ? '' : ' (placeholder)') + '</small>' +
      (p.number ? '<b>' + p.number + '</b></div><button class="btn" data-copy="' + p.number + '"><i class="ph ph-copy"></i>Copy number</button>'
        : '<b class="dim">0000 0000 0000</b></div><p class="note">Not a real account yet. Please call to pay with ' + p.name + '.</p>' +
          '<a class="btn" href="tel:' + D.phone + '"><i class="ph ph-phone"></i>Call</a>') + qr);
  }
  function copy(text) {
    var fail = function () { say('Press and hold the number to copy it'); };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(text).then(function () { say('Number copied'); }, fail);
  }

  function saveContact() {
    var v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + D.last + ';' + D.first + ';;;', 'FN:' + full, 'TITLE:' + D.role,
      'TEL;TYPE=CELL:' + D.phone, 'EMAIL:' + D.email, 'URL:' + location.origin + location.pathname, 'END:VCARD'].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' }));
    a.download = D.first + '-' + D.last + '.vcf';
    document.body.appendChild(a); a.click(); a.remove();
    say('Contact saved');
  }

  /* ---------- colour themes ---------- */
  var THEMES = [['paper', 'Paper', '#f6f1ea', '#d63f24'], ['blush', 'Blush', '#fbeeee', '#a32c50'], ['olive', 'Olive', '#f0efe3', '#59662b'],
    ['ocean', 'Ocean', '#eef4f4', '#10666f'], ['espresso', 'Espresso', '#1b1412', '#f0a06b'], ['noir', 'Noir & gold', '#0d0d0e', '#d4a857']];
  var root = document.documentElement;
  function setTheme(id) {
    if (!THEMES.some(function (t) { return t[0] === id; })) id = 'paper';
    root.dataset.theme = id;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--accent').trim();
    try { localStorage.setItem('inf-theme', id); } catch (e) {}
  }
  function themeList() {
    return '<div class="themes">' + THEMES.map(function (t) {
      return '<button data-color="' + t[0] + '" aria-pressed="' + (t[0] === root.dataset.theme) + '"><i style="--a:' + t[2] + ';--b:' + t[3] + '"></i>' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  var saved = null;
  try { saved = localStorage.getItem('inf-theme'); } catch (e) {}
  setTheme(saved);

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    if (e.target === sheet) return close(sheet);
    var t = e.target.closest('button, a');
    if (!t) return;
    var d = t.dataset;
    if (t.hasAttribute('data-close')) close(t.closest('#light') || sheet);
    else if (t.hasAttribute('data-vcard')) saveContact();
    else if (d.open) openSheet(SHEETS[d.open][0], SHEETS[d.open][1]());
    else if (t.id === 'themeBtn') openSheet('Choose a theme', themeList());
    else if (d.color) { setTheme(d.color); sheetBody.innerHTML = themeList(); }
    else if (d.pay) openPay(D.payments[+d.pay]);
    else if (d.copy) copy(d.copy);
    else if (d.photo) showPhoto(+d.photo);
    else if (d.step) showPhoto(photo + +d.step);
    else if (t.id === 'shareBtn') {
      if (navigator.share) navigator.share({ title: full, url: location.href }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { say('Link copied'); });
    }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'book') return;
    e.preventDefault();
    var f = new FormData(e.target);
    location.href = 'mailto:' + D.email + '?subject=' + encodeURIComponent('Booking: ' + f.get('who')) +
      '&body=' + encodeURIComponent('Hi ' + D.first + ',\n\n' + f.get('msg') + '\n\n' + f.get('who'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!light.hidden) close(light); else if (!sheet.hidden) close(sheet); }
    if (!light.hidden && e.key === 'ArrowRight') showPhoto(photo + 1);
    if (!light.hidden && e.key === 'ArrowLeft') showPhoto(photo - 1);
  });
  var x = null;
  light.addEventListener('touchstart', function (e) { x = e.touches[0].clientX; }, { passive: true });
  light.addEventListener('touchend', function (e) {
    if (x === null) return;
    var dx = e.changedTouches[0].clientX - x; x = null;
    if (Math.abs(dx) > 45) showPhoto(photo + (dx < 0 ? 1 : -1));
  });
})();
