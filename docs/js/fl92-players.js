// this_file: src_docs/md/js/fl92-players.js
// Put controls below the silent screencasts so they never obscure a caption.
(() => {
  const videos = document.querySelectorAll('.fl92-clip video');
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting && !entry.target.paused) entry.target.pause();
    }
  });
  const clock = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');

  for (const video of videos) {
    const title = video.getAttribute('aria-label');
    const duration = Number(video.parentElement.dataset.duration);
    const bar = document.createElement('div');
    bar.className = 'fl92-controls';
    bar.innerHTML = '<button type="button"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path/></svg></button>' +
      '<input type="range" min="0" value="0" step="0.05"><span></span>';
    const button = bar.querySelector('button');
    const icon = bar.querySelector('path');
    const slider = bar.querySelector('input');
    const time = bar.querySelector('span');
    slider.max = duration;
    slider.setAttribute('aria-label', 'Position in ' + title);

    function refresh() {
      const current = video.currentTime;
      const total = clock(Math.round(duration));
      icon.setAttribute('d', video.paused ? 'M5 2L18 10L5 18Z' : 'M4 3H8V17H4ZM12 3H16V17H12Z');
      button.setAttribute('aria-label', (video.paused ? 'Play ' : 'Pause ') + title);
      slider.value = current;
      slider.setAttribute('aria-valuetext', clock(current) + ' of ' + total);
      time.textContent = current > 0 && !video.ended ? clock(current) + ' / ' + total : total;
    }
    function native() {
      bar.remove();
      video.controls = true;
      video.removeEventListener('click', toggle);
    }
    function toggle() {
      if (!video.paused) video.pause();
      else video.play().catch(error => {
        if (error.name !== 'AbortError') native();
      });
    }
    slider.addEventListener('input', () => {
      const value = Number(slider.value);
      if (!video.readyState && video.preload === 'none') {
        video.preload = 'metadata';
        video.load();
      }
      video.currentTime = value;
    });
    button.addEventListener('click', toggle);
    video.addEventListener('click', toggle);
    video.addEventListener('play', () => {
      videos.forEach(other => { if (other !== video && !other.paused) other.pause(); });
      refresh();
    });
    for (const event of ['timeupdate', 'pause', 'ended']) video.addEventListener(event, refresh);
    video.addEventListener('error', native);
    if (observer) observer.observe(video);
    video.after(bar);
    refresh();
    video.controls = false;
  }
})();
