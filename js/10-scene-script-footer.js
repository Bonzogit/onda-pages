motionKit.scene('footer', () => {
  const footer = document.getElementById('footer');
  const aperture = footer.querySelector('.footer__aperture');
  const period = footer.querySelector('.footer__period');
  motionKit.measure(() => motionKit.set(footer, { '--footer-dot': (period.offsetWidth / aperture.offsetWidth).toFixed(4) }));
});