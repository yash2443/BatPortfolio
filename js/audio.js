/* ============================================
   BAT24 — Hover Audio Enhancements
   ============================================ */

const AudioEnhancer = (() => {
  let audioCtx = null;
  let isMuted = localStorage.getItem('bat24-audio-muted') === 'true';
  // A minor pentatonic scale (soothing, pleasant, no dissonant tension)
  // Frequencies corresponding to: C4, D4, E4, G4, A4, C5, D5, E5, G5, A5
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];

  function getAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playPianoNote() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    // Pick a random note from the soothing pentatonic scale
    const freq = notes[Math.floor(Math.random() * notes.length)];

    // We use two oscillators to create a richer, electric-piano like tone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    
    const gainNode1 = ctx.createGain();
    const gainNode2 = ctx.createGain();
    const masterGain = ctx.createGain();

    // Primary fundamental tone (Sine is smooth and mellow)
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, ctx.currentTime);

    // Overtone (Triangle adds a tiny bit of piano "knock" / brightness)
    osc2.type = 'triangle';
    // slightly detuned 2nd harmonic
    osc2.frequency.setValueAtTime(freq * 2.01, ctx.currentTime);

    // Envelope for fundamental: Fast attack, long exponential release
    gainNode1.gain.setValueAtTime(0, ctx.currentTime);
    gainNode1.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 0.02);
    gainNode1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

    // Envelope for overtone: Fast attack, quick decay
    gainNode2.gain.setValueAtTime(0, ctx.currentTime);
    gainNode2.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.01);
    gainNode2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

    // Master volume (keep it very small and soothing!)
    masterGain.gain.value = 0.05; 

    // Route audio graph
    osc1.connect(gainNode1);
    osc2.connect(gainNode2);
    
    gainNode1.connect(masterGain);
    gainNode2.connect(masterGain);
    
    masterGain.connect(ctx.destination);

    // Play and cleanup
    osc1.start(ctx.currentTime);
    osc2.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 1.2);
    osc2.stop(ctx.currentTime + 1.2);
  }

  function init() {
    const muteBtn = document.getElementById('audio-mute-btn');
    if (muteBtn) {
      if (isMuted) {
        muteBtn.classList.add('muted');
        const icon = muteBtn.querySelector('.iconify');
        if (icon) icon.setAttribute('data-icon', 'solar:volume-cross-linear');
      }

      muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        localStorage.setItem('bat24-audio-muted', isMuted);
        
        const icon = muteBtn.querySelector('.iconify');
        if (isMuted) {
          muteBtn.classList.add('muted');
          if (icon) icon.setAttribute('data-icon', 'solar:volume-cross-linear');
        } else {
          muteBtn.classList.remove('muted');
          if (icon) icon.setAttribute('data-icon', 'solar:volume-loud-linear');
        }
      });
    }

    document.addEventListener('mouseover', (e) => {
      const interactiveEl = e.target.closest('[class*="card"], [class*="widget"]');
      
      if (interactiveEl) {
        // we check if the element we are moving *from* is outside of our interactive element.
        if (!e.relatedTarget || !interactiveEl.contains(e.relatedTarget)) {
          playPianoNote();
        }
      }
    });

    // AudioContext usually needs a user interaction before it can play sound
    const unlockAudio = () => {
      getAudioContext();
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('keydown', unlockAudio);
    };
    
    document.addEventListener('click', unlockAudio);
    document.addEventListener('keydown', unlockAudio);
  }

  return { init, playPianoNote };
})();

document.addEventListener('DOMContentLoaded', () => {
  AudioEnhancer.init();
});
