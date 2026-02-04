console.log("Portfolio scripts loaded.");

document.addEventListener('DOMContentLoaded', () => {
  const audioToggle = document.getElementById('audio-toggle');
  const audioLabel = document.getElementById('audio-label');
  const ambientAudio = document.getElementById('ambient-audio');
  const iconSpan = audioToggle ? audioToggle.querySelector('.icon') : null;

  // Overlay elements
  const introOverlay = document.getElementById('intro-overlay');
  const enterButton = document.getElementById('enter-site');

  if (audioToggle && ambientAudio) {
    let isPlaying = !ambientAudio.paused;

    // Function to update UI state
    const updateUI = (playing) => {
      if (playing) {
        if (iconSpan) iconSpan.textContent = '⏸';
        if (audioLabel) audioLabel.textContent = 'Pause Nile Music';
        audioToggle.setAttribute('aria-label', 'Pause Nile Music');
      } else {
        if (iconSpan) iconSpan.textContent = '🎵';
        if (audioLabel) audioLabel.textContent = 'Play Nile Music';
        audioToggle.setAttribute('aria-label', 'Play Nile Music');
      }
    };

    // Update initial state
    updateUI(isPlaying);

    // 1. Enter Button Logic (The key fix for autoplay)
    if (enterButton && introOverlay) {
      enterButton.addEventListener('click', () => {
        ambientAudio.play().then(() => {
          console.log("Audio started via overlay.");
          isPlaying = true; // explicitly set true
          updateUI(true); // explicitly update UI
        }).catch(e => {
          console.warn("Overlay play failed (rare):", e);
        });

        // Fade out overlay
        introOverlay.classList.add('hidden');
      });
    }

    // 2. Regular Audio Events (keep UI in sync)
    ambientAudio.addEventListener('play', () => {
      isPlaying = true;
      updateUI(true);
    });

    ambientAudio.addEventListener('pause', () => {
      isPlaying = false;
      updateUI(false);
    });

    // 3. Toggle Button Logic
    audioToggle.addEventListener('click', () => {
      if (isPlaying) {
        ambientAudio.pause();
      } else {
        ambientAudio.play();
      }
    });
  }
});
