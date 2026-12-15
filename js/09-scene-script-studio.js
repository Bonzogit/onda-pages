motionKit.scene('studio', () => {
  const collage = document.querySelector('#studio .studio__collage');
  const tilt = [-8, 6, -4, 9, -6];
  motionKit.measure(() => {
    const shots = [...collage.querySelectorAll('.shot')];
    const total = 1 + (shots.length - 1) * 0.08;
    const cx = collage.offsetWidth / 2, cy = Math.min(collage.offsetHeight / 2, innerHeight * 0.45);
    shots.forEach((shot, index) => {
      const a = (shots.length - 1 - index) * 0.08 / total;
      motionKit.set(shot, {
        '--studio-x': `${(cx - shot.offsetLeft - shot.offsetWidth / 2).toFixed(2)}px`,
        '--studio-y': `${(cy - shot.offsetTop - shot.offsetHeight / 2).toFixed(2)}px`,
        '--studio-tilt': `${tilt[index % tilt.length]}deg`,
        '--studio-a': a.toFixed(5),
        '--studio-b': (a + 1 / total).toFixed(5)
      });
    });
  });
});