(() => {
  const audio = document.querySelector('#rain-audio');
  if (!audio) return;
  const playButton = document.querySelector('#rain-play');
  const muteButton = document.querySelector('#rain-mute');
  const sceneMuteButton = document.querySelector('#ambient-mute');
  const volumeSlider = document.querySelector('#rain-volume');
  const volumeValue = document.querySelector('#rain-volume-value');
  const status = document.querySelector('#rain-status');
  const trackSelect = document.querySelector('#ambient-track');
  const musicAudio = document.querySelector('#music-audio');
  let settings = SAStorage.get().audio;

  const WORKER_BASE_URL = "https://audio-stream.vminhdang3.workers.dev"; // Change Cloudflare URL here

  const ambienceTracks = {
    rain: `${WORKER_BASE_URL}/?track=rain.mp3`,
    christmas: `${WORKER_BASE_URL}/?track=christmas_music.mp3`, // change to your files name
  };

  const savedTrack = SAStorage.get().preferences.ambientTrack;
  let activeTrack = Object.prototype.hasOwnProperty.call(ambienceTracks, savedTrack)
    ? savedTrack
    : (document.body.classList.contains('christmas-page') ? 'christmas' : 'rain');
  trackSelect.value = activeTrack;
  audio.src = ambienceTracks[activeTrack];
  const christmasPage = document.body.classList.contains('christmas-page');
  const trackName = () => activeTrack === 'christmas' ? 'Christmas' : 'Rain';
  const analyserByAudio = new WeakMap();
  function initAnalyser(target) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      if (!analyserByAudio.has(target)) {
        const context = new AudioContextClass(), analyser = context.createAnalyser(); analyser.fftSize = 64;
        const spectrum = new Uint8Array(analyser.frequencyBinCount);
        const source = context.createMediaElementSource(target); source.connect(analyser); analyser.connect(context.destination);
        analyserByAudio.set(target, { context, analyser, spectrum });
      }
      const graph = analyserByAudio.get(target); if (graph.context.state === 'suspended') graph.context.resume();
    } catch (error) { console.info('Rain audio visualization unavailable.', error); }
  }
  window.SAInitAudioAnalyser = initAnalyser;
  window.SAGetAudioSpectrum = () => {
    const target = musicAudio && !musicAudio.paused ? musicAudio : !audio.paused ? audio : null;
    const graph = target && analyserByAudio.get(target); if (!graph) return null;
    graph.analyser.getByteFrequencyData(graph.spectrum); return graph.spectrum;
  };
  window.SAGetRainSpectrum = window.SAGetAudioSpectrum;
  let spectrumTimer = 0;
  function relaySpectrum() {
    if (audio.paused && (!musicAudio || musicAudio.paused)) { spectrumTimer = 0; return; }
    const data = window.SAGetAudioSpectrum();
    if (data) {
      const values = Array.from(data);
      window.dispatchEvent(new CustomEvent('stillalive:audio-spectrum', { detail: values }));
      const frame = document.querySelector('#activity-frame');
      if (frame && !frame.hidden) frame.contentWindow.postMessage({ type: 'stillalive-audio-spectrum', values }, location.origin);
    }
    spectrumTimer = window.setTimeout(relaySpectrum, 100);
  }
  audio.volume = Number.isFinite(settings.volume) ? settings.volume : .35;
  audio.muted = christmasPage ? false : settings.muted !== false;
  volumeSlider.value = String(audio.volume); volumeValue.textContent = `${Math.round(audio.volume * 100)}%`;
  function saveAudio() { SAStorage.update({ audio: { volume: audio.volume, muted: audio.muted } }); }
  function saveTrack() {
    const current = SAStorage.get().preferences;
    SAStorage.update({ preferences: { ...current, ambientTrack: activeTrack } });
  }
  function render() {
    playButton.textContent = audio.paused ? 'Play' : 'Pause';
    muteButton.textContent = audio.muted ? 'Unmute' : 'Mute';
    if (sceneMuteButton) {
      sceneMuteButton.textContent = audio.muted ? 'Unmute' : 'Mute';
      sceneMuteButton.setAttribute('aria-label', audio.muted ? 'Unmute background sound' : 'Mute background sound');
    }
    volumeSlider.value = String(audio.volume); volumeValue.textContent = `${Math.round(audio.volume * 100)}%`;
  }
  trackSelect.addEventListener('change', () => {
    const wasPlaying = !audio.paused;
    activeTrack = trackSelect.value;
    audio.pause();
    audio.src = ambienceTracks[activeTrack];
    audio.load();
    saveTrack();
    status.textContent = `${trackName()} selected${wasPlaying ? '; switching track…' : '.'}`;
    if (wasPlaying) audio.play().catch(() => { status.textContent = `Could not play the ${trackName()} track. Check its public R2 link.`; });
    render();
  });
  playButton.addEventListener('click', async () => {
    if (!audio.paused) { audio.pause(); status.textContent = `${trackName()} paused.`; render(); return; }
    try {
      await audio.play(); status.textContent = audio.muted ? `${trackName()} is playing, but currently muted.` : `${trackName()} is playing.`;
    } catch {
      status.textContent = `The ${trackName()} track could not play. Check its public R2 link and try again.`;
    }
    render();
  });
  function toggleMute() {
    audio.muted = !audio.muted; saveAudio(); render();
    status.textContent = audio.muted ? `${trackName()} muted.` : (audio.paused ? `Unmuted. Press Play to start ${trackName()}.` : `${trackName()} is playing.`);
  }
  muteButton.addEventListener('click', toggleMute);
  sceneMuteButton?.addEventListener('click', toggleMute);
  volumeSlider.addEventListener('input', () => { audio.volume = Number(volumeSlider.value); saveAudio(); render(); });
  audio.addEventListener('error', () => { status.textContent = `The hosted ${trackName()} track is unavailable. Check the URL or your connection.`; });
  function onMediaState() {
    const active = !audio.paused || Boolean(musicAudio && !musicAudio.paused);
    window.dispatchEvent(new CustomEvent('stillalive:audio-active', { detail: active }));
    const frame = document.querySelector('#activity-frame'); if (frame && !frame.hidden) frame.contentWindow.postMessage({ type: 'stillalive-audio-active', active }, location.origin);
    if (active && !spectrumTimer) relaySpectrum();
    else if (!active) { window.clearTimeout(spectrumTimer); spectrumTimer = 0; }
  }
  audio.addEventListener('play', () => { render(); onMediaState(); });
  audio.addEventListener('pause', () => { render(); onMediaState(); });
  if (musicAudio) { musicAudio.addEventListener('play', () => { initAnalyser(musicAudio); onMediaState(); }); musicAudio.addEventListener('pause', onMediaState); }
  render();
  if (christmasPage) {
    const resumeAfterGesture = () => {
      if (audio.paused) audio.play().catch(() => {});
    };
    audio.play().catch(() => {
      window.addEventListener('pointerdown', resumeAfterGesture, { once: true });
      window.addEventListener('keydown', resumeAfterGesture, { once: true });
    });
  }
})();
