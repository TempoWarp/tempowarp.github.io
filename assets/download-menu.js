(function () {
  var toggle = document.getElementById('android-toggle');
  var menu = document.getElementById('android-menu');
  if (!toggle || !menu) return;
  var box = toggle.parentNode;

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () { setOpen(menu.hidden); });

  document.addEventListener('click', function (e) {
    if (!box.contains(e.target) || e.target.closest('#android-menu a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || menu.hidden) return;
    var hadFocus = box.contains(document.activeElement);
    setOpen(false);
    if (hadFocus) toggle.focus();
  });

  box.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !box.contains(e.relatedTarget)) setOpen(false);
  });
})();
