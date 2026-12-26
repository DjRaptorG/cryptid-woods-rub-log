(function () {
  var chips = document.querySelectorAll('.chip');
  var entries = document.querySelectorAll('.entry');

  function applyFilter(name) {
    entries.forEach(function (el) {
      var tags = (el.getAttribute('data-tags') || '').split(' ');
      var show = name === 'all' || tags.indexOf(name) !== -1;
      el.classList.toggle('hidden', !show);
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      applyFilter(chip.getAttribute('data-filter'));
    });
  });
})();
