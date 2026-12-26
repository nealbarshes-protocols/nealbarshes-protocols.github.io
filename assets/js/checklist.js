// Turns any list marked {: .checklist} into a reusable checklist.
// Ticks stay in this browser only, and clear after 12 hours so that an old
// case can't look like the current one.
(function () {
  var HOURS = 12;
  document.querySelectorAll('ol.checklist, ul.checklist').forEach(function (list, n) {
    var key = 'checklist:' + location.pathname.replace(/\.html$/, '') + ':' + n;
    var items = Array.prototype.slice.call(list.children), boxes = [], start = 0, saved = {};
    try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
    if (saved.start && Date.now() - saved.start < HOURS * 3600000) start = saved.start; else saved = {};

    items.forEach(function (li) {
      var label = document.createElement('label'), box = document.createElement('input');
      box.type = 'checkbox';
      while (li.firstChild) label.appendChild(li.firstChild);
      label.insertBefore(box, label.firstChild);
      li.appendChild(label);
      box.checked = (saved.done || []).indexOf(label.textContent.trim()) > -1;
      box.addEventListener('change', save);
      boxes.push(box);
    });

    var bar = document.createElement('div'), count = document.createElement('span'), reset = document.createElement('button');
    bar.className = 'checklist-bar';
    count.setAttribute('role', 'status');
    reset.type = 'button';
    reset.textContent = 'Reset for next case';
    reset.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); save(); });
    bar.appendChild(count); bar.appendChild(reset);
    list.parentNode.insertBefore(bar, list);
    show();

    function show() {
      count.textContent = boxes.filter(function (b) { return b.checked; }).length + ' of ' + boxes.length + ' ready';
    }
    function save() {
      var done = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.parentNode.textContent.trim(); });
      if (!done.length) start = 0; else if (!start) start = Date.now();
      try {
        if (done.length) localStorage.setItem(key, JSON.stringify({ start: start, done: done })); else localStorage.removeItem(key);
      } catch (e) {}
      show();
    }
  });
})();
