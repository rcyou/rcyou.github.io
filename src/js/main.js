document.addEventListener('DOMContentLoaded', function () {
  var swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal', // 'horizontal' or 'vertical'
    loop: true, // Loop through slides
    
    // If you want pagination (bullets)
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    // If you want navigation buttons
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    // If you want a scrollbar
    scrollbar: {
      el: '.swiper-scrollbar',
    },
  });
});

// Scroll reveal: fade/slide elements in once as they enter the viewport.
// Sections with .reveal-child descendants reveal child by child (staggered);
// any other .js-reveal element reveals as a single unit.
document.addEventListener('DOMContentLoaded', function () {
  var targets = Array.prototype.filter.call(
    document.querySelectorAll('.js-reveal, .reveal-child'),
    function (el) {
      return el.classList.contains('reveal-child') || !el.querySelector('.reveal-child');
    }
  );

  if (!('IntersectionObserver' in window)) return;

  var START_MS = 150;   // brief beat so the first reveal doesn't fire on first paint
  var STAGGER_MS = 130;
  var MAX_DELAY_MS = 650;

  var observer = new IntersectionObserver(function (entries) {
    var batch = entries
      .filter(function (entry) { return entry.isIntersecting; })
      .sort(function (a, b) {
        return a.boundingClientRect.top - b.boundingClientRect.top ||
               a.boundingClientRect.left - b.boundingClientRect.left;
      });

    batch.forEach(function (entry, index) {
      var el = entry.target;
      el.style.setProperty('--reveal-delay', Math.min(START_MS + index * STAGGER_MS, MAX_DELAY_MS) + 'ms');
      el.classList.add('is-visible');
      observer.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

  targets.forEach(function (el) {
    el.classList.add('reveal');
    observer.observe(el);
  });
});
