(() => {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;

      if (target.classList.contains('motion-reveal')) {
        target.classList.add('motion-revealed');
      } else {
        target.classList.add('motion-cta-entered');
      }

      observer.unobserve(target);
    }
  });

  const addRevealGroup = (elements) => {
    elements.forEach((element, index) => {
      element.style.setProperty('--motion-delay', `${index * 70}ms`);
      element.classList.add('motion-reveal');
      observer.observe(element);
    });
  };

  document.querySelectorAll('.shelf').forEach((shelf) => {
    addRevealGroup(shelf.querySelectorAll('.cards > .card'));
  });

  document.querySelectorAll('.detail main').forEach((main) => {
    addRevealGroup(main.querySelectorAll('.blk'));
  });

  document.querySelectorAll('.buy').forEach((button) => observer.observe(button));
  document.documentElement.classList.add('motion-js');
})();
