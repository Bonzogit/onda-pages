motionKit.scene('again', () => {
  const again = document.getElementById('again');
  const stage = again.querySelector('.again__stage');
  const head = again.querySelector('.again__head');
  const wheel = again.querySelector('.again__wheel');
  motionKit.measure(() => {
    const count = wheel.querySelectorAll('.partner').length;
    const width = innerWidth, height = stage.offsetHeight;
    const headBottom = head.offsetTop + head.offsetHeight;
    const room = height - headBottom - innerHeight * 0.04;
    const card = Math.max(180, Math.min(width * (width < 700 ? 0.7 : 0.28), (room - 32) / 1.25));
    const arcTop = headBottom + Math.max(28, (room - card * 1.25) * 0.4);
    const radius = Math.max(width * 0.95, card * 3.3);
    const step = 2 * Math.asin((card + Math.max(18, width * 0.024)) / (2 * radius)) * 180 / Math.PI;
    motionKit.set(again, {
      '--card': `${card.toFixed(1)}px`,
      '--radius': `${radius.toFixed(1)}px`,
      '--step': `${step.toFixed(3)}deg`,
      '--arc-top': `${arcTop.toFixed(1)}px`,
      '--spin': `${Math.round(count * innerHeight * 0.42)}px`,
      '--again-from': `${(step * 0.55).toFixed(3)}deg`,
      '--again-to': `${(-(count - 0.45) * step).toFixed(3)}deg`,
      '--again-swing-r': `${Math.max(4, Math.asin(Math.min(1, width * 0.3 / radius)) * 180 / Math.PI - step * 0.55).toFixed(3)}deg`,
      '--again-swing-y': `${(-(arcTop - 40)).toFixed(2)}px`
    });
  });
});