motionKit.scene('hero', () => {
  const hero = document.getElementById('hero');
  const aperture = hero.querySelector('.hero__aperture');
  const sections = () => [...document.querySelectorAll('[data-8b-section]')].filter(section => section.getAttribute('data-8b-section') !== 'navigation');
  motionKit.measure(() => {
    const order = sections();
    const next = order[order.indexOf(hero) + 1];
    const target = next && next.id === 'statement' ? next.querySelector('.statement__dot') : null;
    if (!target) { motionKit.set(hero, { '--hero-dx': '0px', '--hero-dy': '0px', '--hero-s': '1' }); return; }
    const from = motionKit.box(aperture), to = motionKit.box(target);
    motionKit.set(hero, {
      '--hero-dx': `${(to.x + to.w / 2 - from.x - from.w / 2).toFixed(2)}px`,
      '--hero-dy': `${(to.y + to.h / 2 - from.y - from.h / 2).toFixed(2)}px`,
      '--hero-s': (to.w / from.w).toFixed(4)
    });
  });
});