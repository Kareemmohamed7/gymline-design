// Small interactions for the design preview
(function () {
  // ---- drawer (786px breakpoint) ----
  var side = document.querySelector('.side');
  var scrim = document.querySelector('.scrim');
  var menuBtn = document.querySelector('.menu-btn');
  function openDrawer() { if (!side) return; side.classList.add('open'); scrim && scrim.classList.add('on'); }
  function closeDrawer() { if (!side) return; side.classList.remove('open'); scrim && scrim.classList.remove('on'); }
  if (menuBtn) menuBtn.addEventListener('click', function () {
    side.classList.contains('open') ? closeDrawer() : openDrawer();
  });
  if (scrim) scrim.addEventListener('click', closeDrawer);
  // deep link used by the screenshot script to capture the open drawer state
  if (/[?&]drawer=1/.test(location.search)) { openDrawer(); }

  // ---- chips / segments / tabs ----
  document.querySelectorAll('.chips').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip || !group.hasAttribute('data-single')) return;
      group.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
    });
  });
  document.querySelectorAll('.seg').forEach(function (seg) {
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      seg.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
  });

  // ---- day strip + slots ----
  document.querySelectorAll('.days').forEach(function (days) {
    days.addEventListener('click', function (e) {
      var d = e.target.closest('.day'); if (!d) return;
      days.querySelectorAll('.day').forEach(function (x) { x.classList.remove('on'); });
      d.classList.add('on');
    });
  });
  document.querySelectorAll('.slots').forEach(function (slots) {
    slots.addEventListener('click', function (e) {
      var s = e.target.closest('.slot'); if (!s || s.classList.contains('off')) return;
      slots.querySelectorAll('.slot').forEach(function (x) { x.classList.remove('on'); });
      s.classList.add('on');
    });
  });

  // ---- switches ----
  document.querySelectorAll('.switch').forEach(function (sw) {
    sw.addEventListener('click', function () { sw.classList.toggle('on'); });
  });

  // ---- mock chat send ----
  var chat = document.querySelector('[data-chat]');
  if (chat) {
    var input = chat.querySelector('input');
    var send = chat.querySelector('[data-send]');
    function push() {
      var v = input.value.trim(); if (!v) return;
      var me = document.createElement('div');
      me.className = 'msg me'; me.textContent = v;
      chat.appendChild(me); input.value = '';
      setTimeout(function () {
        var bot = document.createElement('div');
        bot.className = 'msg bot';
        bot.textContent = 'وصلني سؤالك. في النسخة النهائية الرد ده هيجي من المساعد بمعلومة مبنية على بياناتك (السن، الوزن، الحالة الصحية) — هنا مجرد شكل الشاشة.';
        chat.appendChild(bot); chat.scrollTop = chat.scrollHeight;
      }, 400);
      chat.scrollTop = chat.scrollHeight;
    }
    send && send.addEventListener('click', push);
    input && input.addEventListener('keydown', function (e) { if (e.key === 'Enter') push(); });
  }
})();
