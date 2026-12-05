(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var naira = function (n) { return '₦' + Math.round(n).toLocaleString('en-NG'); };

  // Split headline into words for the reveal
  var h1 = $('#h1');
  h1.innerHTML = h1.textContent.split(' ').map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + w + '&nbsp;</span>'; }).join('');

  // Preloader -> reveal site
  var pre = $('#pre'), body = document.body;
  setTimeout(function () {
    pre.classList.add('open'); body.classList.add('ready');
    setTimeout(function () { pre.classList.add('gone'); body.classList.remove('lock'); }, 1300);
  }, reduce ? 200 : 3700);

  // Falling leaves
  var LEAF = '<svg width="26" height="40" viewBox="0 0 60 90"><path d="M30 2C8 25 6 60 30 88 54 60 52 25 30 2Z" fill="COLOR"/><path d="M30 8V84" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></svg>';
  var colors = ['#2f7a4a', '#3c8f58', '#b8923f', '#6aa97a'];
  if (!reduce) for (var i = 0; i < 14; i++) {
    var l = document.createElement('div'); l.className = 'fl';
    l.innerHTML = LEAF.replace('COLOR', colors[i % 4]);
    l.style.left = Math.random() * 100 + '%';
    l.style.animationDuration = 12 + Math.random() * 14 + 's';
    l.style.animationDelay = -Math.random() * 20 + 's';
    l.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
    l.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
    l.style.transform = 'scale(' + (0.5 + Math.random() * 0.9) + ')';
    $('#leaves').appendChild(l);
  }

  // Scroll: progress bar, nav, parallax
  var nav = $('#nav'), prog = $('#progress'), arch = $('#arch'), tick = false;
  function onScroll() {
    var y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    nav.classList.toggle('s', y > 40);
    if (!reduce && y < innerHeight) arch.style.translate = '0 ' + (y * 0.12) + 'px';
    tick = false;
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });

  // Reveal on scroll
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.2 });
  $$('.rise').forEach(function (el) { io.observe(el); });

  // Hero 3D tilt
  var vis = $('#visual');
  vis.addEventListener('mousemove', function (e) {
    var r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    vis.style.transform = 'perspective(1000px) rotateY(' + x * 12 + 'deg) rotateX(' + (-y * 12) + 'deg)';
  });
  vis.addEventListener('mouseleave', function () { vis.style.transform = ''; });
  vis.style.transition = 'transform .25s ease-out';

  // Product card tilt + glare
  $$('.stage').forEach(function (s) {
    s.addEventListener('mousemove', function (e) {
      var r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      s.style.setProperty('--ry', (x - .5) * 16 + 'deg'); s.style.setProperty('--rx', (.5 - y) * 16 + 'deg');
      s.style.setProperty('--gx', x * 100 + '%'); s.style.setProperty('--gy', y * 100 + '%');
    });
    s.addEventListener('mouseleave', function () { s.style.setProperty('--rx', '0deg'); s.style.setProperty('--ry', '0deg'); });
  });

  // Magnetic buttons
  $$('.mag').forEach(function (b) {
    b.addEventListener('mousemove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .25 + 'px,' + (e.clientY - r.top - r.height / 2) * .35 + 'px)';
    });
    b.addEventListener('mouseleave', function () { b.style.transform = ''; });
  });

  // Cart
  var cart = {}, promo = false;
  var drawer = $('#drawer'), shade = $('#shade');
  function open(on) { drawer.classList.toggle('on', on); shade.classList.toggle('on', on); }
  function render() {
    var ids = Object.keys(cart), sub = 0, count = 0;
    $('#items').innerHTML = ids.length ? ids.map(function (id) {
      var it = cart[id]; sub += it.price * it.qty; count += it.qty;
      return '<div class="it"><div>' + it.name + '<br><small>' + naira(it.price) + '</small></div><div class="q"><button data-d="-1" data-id="' + id + '" aria-label="Remove one">−</button>' + it.qty + '<button data-d="1" data-id="' + id + '" aria-label="Add one">+</button></div></div>';
    }).join('') : '<p class="empty">Your bag is empty.</p>';
    var d = promo ? sub * 0.1 : 0;
    $('#n').textContent = count; $('#sub').textContent = naira(sub);
    $('#dr').hidden = !promo; $('#disc').textContent = '−' + naira(d); $('#tot').textContent = naira(sub - d);
    $('#bag').classList.add('pop'); setTimeout(function () { $('#bag').classList.remove('pop'); }, 300);
  }
  $$('.add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var c = btn.closest('.card'), id = c.dataset.id;
      cart[id] = cart[id] || { name: c.dataset.name, price: +c.dataset.price, qty: 0 };
      cart[id].qty++; render(); btn.textContent = 'Added ✓'; setTimeout(function () { btn.textContent = 'Add to bag'; }, 1400);
    });
  });
  $('#items').addEventListener('click', function (e) {
    var id = e.target.dataset.id; if (!id) return;
    cart[id].qty += +e.target.dataset.d; if (cart[id].qty <= 0) delete cart[id]; render();
  });
  $('#bag').addEventListener('click', function () { open(true); });
  $('#close').addEventListener('click', function () { open(false); });
  shade.addEventListener('click', function () { open(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
  $('#ap').addEventListener('click', function () {
    var v = $('#pc').value.trim().toUpperCase();
    promo = v === 'WELCOME10'; if (!promo && v) $('#pc').value = ''; $('#pc').placeholder = promo ? 'WELCOME10 applied' : 'Invalid code'; render();
  });
  $('#co').addEventListener('click', function () { alert('Checkout is the next step: connect Paystack or Flutterwave here.'); });
  render();

  // Signup (calls the Node backend) + leaf burst
  function burst(x, y) {
    for (var i = 0; i < 26; i++) {
      var b = document.createElement('div'); b.className = 'burst';
      b.innerHTML = LEAF.replace('COLOR', colors[i % 4]); b.style.left = x + 'px'; b.style.top = y + 'px';
      b.style.setProperty('--x', (Math.random() * 500 - 250) + 'px'); b.style.setProperty('--y', (Math.random() * -350 - 40) + 'px'); b.style.setProperty('--r', (Math.random() * 720) + 'deg');
      document.body.appendChild(b); setTimeout(function (n) { n.remove(); }, 1700, b);
    }
  }
  $('#f').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#fn').value.trim(), email = $('#em').value.trim(), err = $('#err');
    fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name, email: email }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok) { err.textContent = d.error || 'Something went wrong. Try again.'; return; }
        err.textContent = ''; $('#hi').textContent = 'Welcome' + (name ? ', ' + name : '') + '. Here is your gift:';
        $('#code').classList.add('show');
        var r = $('#code').getBoundingClientRect(); burst(r.left + r.width / 2, r.top);
      })
      .catch(function () { err.textContent = 'Could not reach the server. Run npm start and open http://localhost:3000.'; });
  });
})();
