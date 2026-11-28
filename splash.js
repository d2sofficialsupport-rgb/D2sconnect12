(function () {
  var sp = document.getElementById('splash'), fill = document.getElementById('sfill'), msg = document.getElementById('smsg');
  var MIN = 4000, t0 = Date.now(), done = false, loaded = document.readyState === 'complete';
  var msgs = ['Loading your services', 'Finding trusted workers', 'Setting things up', 'Almost ready'];
  if (!loaded) window.addEventListener('load', function () { loaded = true; });
  function hide() { if (done) return; done = true; sp.classList.add('out'); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 900); }
  function tick() {
    if (done) return;
    var e = Date.now() - t0, p = Math.min(100, Math.round(e / MIN * 100));
    fill.style.width = p + '%';
    msg.textContent = msgs[Math.min(msgs.length - 1, Math.floor(e / (MIN / msgs.length)))];
    if (e >= MIN && loaded) return hide();
    if (e >= MIN + 3000) return hide();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
