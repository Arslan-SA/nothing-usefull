/* ============================================================
   APOLOGY WEBSITE FOR ARWA — JAVASCRIPT
   All interactivity, animations, and page transitions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── References ──
  const passwordPage      = document.getElementById('passwordPage');
  const wrongPasswordPage = document.getElementById('wrongPasswordPage');
  const questionPage      = document.getElementById('questionPage');
  const notArwaPage       = document.getElementById('notArwaPage');
  const apologyPage       = document.getElementById('apologyPage');
  const finalPage         = document.getElementById('finalPage');

  const passwordInput     = document.getElementById('passwordInput');
  const unlockBtn         = document.getElementById('unlockBtn');
  const tryAgainBtn       = document.getElementById('tryAgainBtn');

  const yesBtn1           = document.getElementById('yesBtn1');
  const noBtn1            = document.getElementById('noBtn1');

  const yesBtn2           = document.getElementById('yesBtn2');
  const noBtn2            = document.getElementById('noBtn2');
  const apologyBtnGroup   = document.getElementById('apologyBtnGroup');

  const smileBtn          = document.getElementById('smileBtn');
  const floatingHearts    = document.getElementById('floatingHearts');
  const confettiContainer = document.getElementById('confettiContainer');

  // ── State ──
  // No state needed for escape count anymore as it is infinite

  // ══════════════════════════════════════════════════════════
  //  BACKGROUND BUBBLES
  // ══════════════════════════════════════════════════════════
  function createBubbles() {
    const container = document.getElementById('bgBubbles');
    const colors = ['#f8a4c8', '#d5c6f0', '#fdd5e7', '#ede6fa', '#ffb6c1', '#e0b0ff'];

    for (let i = 0; i < 20; i++) {
      const bubble = document.createElement('div');
      bubble.classList.add('bubble');
      const size = Math.random() * 60 + 20;
      bubble.style.width  = size + 'px';
      bubble.style.height = size + 'px';
      bubble.style.left   = Math.random() * 100 + '%';
      bubble.style.background = colors[Math.floor(Math.random() * colors.length)];
      bubble.style.animationDuration = (Math.random() * 15 + 10) + 's';
      bubble.style.animationDelay    = (Math.random() * 10) + 's';
      container.appendChild(bubble);
    }
  }
  createBubbles();

  // ══════════════════════════════════════════════════════════
  //  HELPER — SWITCH PAGE
  // ══════════════════════════════════════════════════════════
  function switchPage(from, to) {
    from.classList.remove('active');
    setTimeout(() => {
      to.classList.add('active');
      to.scrollTop = 0;
    }, 400);
  }

  // ══════════════════════════════════════════════════════════
  //  HELPER — SPAWN FLOATING HEARTS
  // ══════════════════════════════════════════════════════════
  function spawnHearts(count = 15) {
    const emojis = ['❤️', '💕', '💖', '💗', '💓', '💘', '🩷', '🤍'];
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.classList.add('floating-heart');
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.bottom = '-40px';
      heart.style.fontSize = (Math.random() * 1.2 + 1) + 'rem';
      heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
      heart.style.animationDelay = (Math.random() * 1.5) + 's';
      floatingHearts.appendChild(heart);

      setTimeout(() => heart.remove(), 7000);
    }
  }

  // ══════════════════════════════════════════════════════════
  //  HELPER — CONFETTI BURST
  // ══════════════════════════════════════════════════════════
  function burstConfetti(count = 80) {
    const colors = ['#f8a4c8', '#d5c6f0', '#fdd5e7', '#e76f9a', '#ffb6c1',
                    '#e0b0ff', '#ff69b4', '#ba55d3', '#ffc0cb', '#dda0dd'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width  = (Math.random() * 8 + 6) + 'px';
      piece.style.height = (Math.random() * 8 + 6) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
      piece.style.animationDelay = (Math.random() * 1) + 's';
      confettiContainer.appendChild(piece);

      setTimeout(() => piece.remove(), 5000);
    }
  }

  // ══════════════════════════════════════════════════════════
  //  HELPER — BUTTON RIPPLE EFFECT
  // ══════════════════════════════════════════════════════════
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--x', ((e.clientX - rect.left) / rect.width * 100) + '%');
      btn.style.setProperty('--y', ((e.clientY - rect.top) / rect.height * 100) + '%');
    });
  });

  // ══════════════════════════════════════════════════════════
  //  PAGE 1 — PASSWORD
  // ══════════════════════════════════════════════════════════
  function handleUnlock() {
    const value = passwordInput.value.trim().toLowerCase();
    if (value === 'mikasa') {
      spawnHearts(20);
      switchPage(passwordPage, questionPage);
    } else {
      passwordInput.value = '';
      switchPage(passwordPage, wrongPasswordPage);
    }
  }

  unlockBtn.addEventListener('click', handleUnlock);
  passwordInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleUnlock();
  });

  tryAgainBtn.addEventListener('click', () => {
    switchPage(wrongPasswordPage, passwordPage);
    setTimeout(() => {
      passwordInput.focus();
    }, 500);
  });

  // ══════════════════════════════════════════════════════════
  //  PAGE 2 — FIRST QUESTION
  // ══════════════════════════════════════════════════════════

  // YES — go to "You are not Arwa!" page
  yesBtn1.addEventListener('click', () => {
    switchPage(questionPage, notArwaPage);
  });

  // BILKUL NAHI — go to apology/temperature page
  noBtn1.addEventListener('click', () => {
    switchPage(questionPage, apologyPage);
  });

  // ══════════════════════════════════════════════════════════
  //  PAGE 3 — RUNAWAY NO BUTTON (MAGNETIC REPULSION)
  // ══════════════════════════════════════════════════════════

  // YES → go to final celebration page
  yesBtn2.addEventListener('click', () => {
    goToFinalPage();
  });

  // Move button away safely (random jump fallback)
  function teleportNoButton() {
    noBtn2.classList.add('runaway');
    const padding = 30;
    const btnRect = noBtn2.getBoundingClientRect();
    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;
    
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;
    
    // Clamp
    newX = Math.max(padding, Math.min(newX, maxX));
    newY = Math.max(padding, Math.min(newY, maxY));
    
    noBtn2.style.left = newX + 'px';
    noBtn2.style.top  = newY + 'px';
  }

  // Desktop: Proximity detection for smooth magnetic repulsion
  document.addEventListener('mousemove', (e) => {
    if (!apologyPage.classList.contains('active')) return;

    const rect = noBtn2.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    
    const dx = btnCenterX - e.clientX;
    const dy = btnCenterY - e.clientY;
    const dist = Math.hypot(dx, dy);

    const repulsionThreshold = 120; // 120px zone around button
    const minDistanceAllowed = 110;  // keep center at least 110px away

    if (dist < repulsionThreshold) {
      noBtn2.classList.add('runaway');

      // Calculate unit direction vector from cursor to button center
      const angle = dist > 0 ? Math.atan2(dy, dx) : Math.random() * 2 * Math.PI;

      // Pushed coordinates to keep it outside the minimum distance
      let targetX = e.clientX + Math.cos(angle) * minDistanceAllowed - rect.width / 2;
      let targetY = e.clientY + Math.sin(angle) * minDistanceAllowed - rect.height / 2;

      // Screen boundaries
      const padding = 25;
      const minX = padding;
      const maxX = window.innerWidth - rect.width - padding;
      const minY = padding;
      const maxY = window.innerHeight - rect.height - padding;

      // If pushed outside bounds, clamp it to screen
      let clampedX = Math.max(minX, Math.min(targetX, maxX));
      let clampedY = Math.max(minY, Math.min(targetY, maxY));

      // Check if clamping made the cursor get too close to the button
      const newBtnCenterX = clampedX + rect.width / 2;
      const newBtnCenterY = clampedY + rect.height / 2;
      const finalDist = Math.hypot(newBtnCenterX - e.clientX, newBtnCenterY - e.clientY);

      // If trapped against a wall and cursor is too close, nudge it along the wall
      if (finalDist < 70) {
        const isStuckX = clampedX === minX || clampedX === maxX;
        const isStuckY = clampedY === minY || clampedY === maxY;

        if (isStuckX && !isStuckY) {
          // Slide vertically away from cursor y-coordinate
          clampedY += (e.clientY < newBtnCenterY) ? 50 : -50;
        } else if (isStuckY && !isStuckX) {
          // Slide horizontally away from cursor x-coordinate
          clampedX += (e.clientX < newBtnCenterX) ? 50 : -50;
        } else if (isStuckX && isStuckY) {
          // Stuck in corner: do a clean safety jump to escape
          teleportNoButton();
          return;
        }
        
        // Re-clamp nudge coordinates
        clampedX = Math.max(minX, Math.min(clampedX, maxX));
        clampedY = Math.max(minY, Math.min(clampedY, maxY));
      }

      // Final double-check to absolutely guarantee no overlap
      const superCloseCenterX = clampedX + rect.width / 2;
      const superCloseCenterY = clampedY + rect.height / 2;
      const superCloseDist = Math.hypot(superCloseCenterX - e.clientX, superCloseCenterY - e.clientY);
      
      if (superCloseDist < 45) {
        teleportNoButton();
      } else {
        noBtn2.style.left = clampedX + 'px';
        noBtn2.style.top  = clampedY + 'px';
      }
    }
  });

  // Mobile: Jumps away on tap
  noBtn2.addEventListener('click', (e) => {
    e.preventDefault();
    teleportNoButton();
  });

  // ══════════════════════════════════════════════════════════
  //  PAGE 4 — FINAL CELEBRATION
  // ══════════════════════════════════════════════════════════
  function goToFinalPage() {
    // Determine which page we are navigating from
    const fromPage = apologyPage.classList.contains('active') ? apologyPage : questionPage;
    switchPage(fromPage, finalPage);

    setTimeout(() => {
      burstConfetti(120);
      spawnHearts(35);
    }, 500);

    // Continuous hearts spawn
    const heartInterval = setInterval(() => {
      if (finalPage.classList.contains('active')) {
        spawnHearts(8);
      } else {
        clearInterval(heartInterval);
      }
    }, 3000);
  }

  // Smile button interaction
  smileBtn.addEventListener('click', () => {
    spawnHearts(25);
    burstConfetti(45);
  });

  // Subtle continuous ambient floating hearts
  setInterval(() => {
    if (!passwordPage.classList.contains('active')) {
      spawnHearts(2);
    }
  }, 4000);

});
