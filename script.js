/**
 * Date Proposal — Interactive Script
 * The "No" button becomes increasingly desperate to escape!
 */

(function () {
  'use strict';

  // --- DOM Elements ---
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const buttonsArea = document.getElementById('buttonsArea');
  const hintText = document.getElementById('hintText');
  const attemptCounter = document.getElementById('attemptCounter');
  const mainEmoji = document.getElementById('mainEmoji');
  const subtitle = document.getElementById('subtitle');
  const funFacts = document.getElementById('funFacts');
  const celebrationOverlay = document.getElementById('celebrationOverlay');
  const confettiContainer = document.getElementById('confettiContainer');
  const heartsBg = document.getElementById('heartsBg');

  // --- State ---
  let noAttempts = 0;
  let isEscaping = false;

  // --- Configuration ---
  const noButtonTexts = [
    'No 😢',
    'Are you sure? 🥺',
    'Really?? 😭',
    'Think again! 💔',
    'Don\'t do this... 😿',
    'I\'ll cry 😢',
    'Please? 🙏',
    'Last chance! 💀',
    'Fine... wait NO',
    '🏃💨',
    '...',
  ];

  const hintTexts = [
    '',
    'Hmm, the No button seems... nervous 🤔',
    'It\'s getting faster! Are you really trying? 😏',
    'The No button is questioning its life choices...',
    'At this point, the No button needs therapy 😅',
    'It\'s learning your moves... but not fast enough 🧠',
    'You\'re really committed to this huh? Just say yes! 😂',
    'The No button filed a restraining order against your cursor 📋',
    'Legend says no one has ever caught the No button...',
    'Okay you\'re just being stubborn now 😤',
    'THE BUTTON HAS LEFT THE CHAT 💀',
  ];

  const emojiProgression = [
    '🥺', '😊', '🤭', '😏', '🫣', '😅', '🤨', '😤', '🥹', '😂', '🎯'
  ];

  const subtitleTexts = [
    'I promise I won\'t talk about my ex... <em>that much</em> 😬',
    'I\'ve been practicing my table manners and everything! 🍽️',
    'I googled "how to be charming" for this... 📱',
    'My mom thinks you should say yes. No pressure. 👩',
    'I already told my friends you said yes... so... 👀',
    'I\'ll even put my phone on silent. THE WHOLE DATE. 🤯',
    'I promise to laugh at your jokes even if they\'re bad 😂',
    'I\'ve already picked out my outfit... THREE times 👔',
    'Come on, even my dog likes you and he hates everyone 🐕',
    'You\'ve been trying to say no for a while... just give in 😌',
    'THE UNIVERSE HAS SPOKEN. IT\'S A YES. ✨',
  ];

  const funFactTexts = [
    '📍 I\'ll let you pick the restaurant (as long as it\'s not too expensive... jk... unless?)',
    '🎬 I\'ll watch whatever movie you want. Even the one with the sad dog. 😭',
    '🍕 Fun fact: Pizza tastes 73% better when shared on a date (I made that up but still)',
    '☕ I make really good coffee. Like, suspiciously good. You should investigate.',
    '🎵 I\'ve already made a playlist called "songs to impress her" — it\'s 4 hours long',
    '🌮 Tacos? Sushi? Fancy pasta? YES to all. I\'m very flexible (and very hungry)',
    '🎯 My success rate at making people laugh is 60%. The other 40% is awkward silence.',
    '📸 I promise not to post about it until at LEAST the second date',
    '🧁 I can bake! ...okay I burned cookies once. But I\'m GROWING.',
    '⭐ Plot twist: This date could be the start of a really cute story',
    '🏆 You\'ve unlocked the secret level: JUST SAY YES',
  ];

  // --- Initialize Floating Hearts ---
  function createFloatingHearts() {
    const hearts = ['💕', '💗', '💖', '✨', '💘', '🩷', '🤍'];
    const count = 20;

    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.classList.add('floating-heart');
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
      heart.style.animationDuration = (8 + Math.random() * 12) + 's';
      heart.style.animationDelay = (Math.random() * 15) + 's';
      heartsBg.appendChild(heart);
    }
  }

  // --- Update Content Based on Attempt ---
  function updateContent() {
    const idx = Math.min(noAttempts, noButtonTexts.length - 1);

    // Update No button text
    btnNo.textContent = noButtonTexts[idx];

    // Update hint text
    hintText.textContent = hintTexts[idx];

    // Update emoji
    mainEmoji.textContent = emojiProgression[Math.min(noAttempts, emojiProgression.length - 1)];

    // Update subtitle
    subtitle.innerHTML = subtitleTexts[Math.min(noAttempts, subtitleTexts.length - 1)];

    // Update fun fact
    const factEl = funFacts.querySelector('.fun-fact');
    factEl.classList.remove('visible');
    setTimeout(() => {
      factEl.textContent = funFactTexts[Math.min(noAttempts, funFactTexts.length - 1)];
      factEl.classList.add('visible');
    }, 300);

    // Update attempt counter
    if (noAttempts > 0) {
      attemptCounter.textContent = `Failed "No" attempts: ${noAttempts} 💀`;
    }

    // Grow the Yes button gradually
    const scale = 1 + (noAttempts * 0.06);
    btnYes.style.transform = `scale(${Math.min(scale, 1.6)})`;

    // Shrink the No button gradually
    const noScale = 1 - (noAttempts * 0.05);
    if (noScale > 0.4) {
      btnNo.style.fontSize = `${Math.max(1.1 - noAttempts * 0.06, 0.6)}rem`;
      btnNo.style.padding = `${Math.max(0.9 - noAttempts * 0.04, 0.4)}rem ${Math.max(2.2 - noAttempts * 0.1, 0.8)}rem`;
    }
  }

  // --- Move No Button Away ---
  function escapeButton(e) {
    if (isEscaping) return;
    isEscaping = true;
    noAttempts++;

    // Make the button escape
    btnNo.classList.add('escaping');

    const containerRect = document.body.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    // Calculate a random position within viewport bounds
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = containerRect.height - btnRect.height - 40;

    let newX, newY;
    const mouseX = e.clientX || e.touches?.[0]?.clientX || containerRect.width / 2;
    const mouseY = e.clientY || e.touches?.[0]?.clientY || containerRect.height / 2;

    // Move away from cursor, with increasing randomness
    const attempts = 10;
    for (let i = 0; i < attempts; i++) {
      newX = 20 + Math.random() * maxX;
      newY = 20 + Math.random() * maxY;

      // Make sure it's far enough from the cursor
      const dist = Math.sqrt((newX - mouseX) ** 2 + (newY - mouseY) ** 2);
      if (dist > 150) break;
    }

    btnNo.style.left = newX + 'px';
    btnNo.style.top = newY + 'px';
    btnNo.style.position = 'fixed';

    // Update all the text content
    updateContent();

    // After 10 attempts, make the button disappear entirely
    if (noAttempts >= 10) {
      btnNo.classList.add('shrinking');
      setTimeout(() => {
        btnNo.style.display = 'none';
        hintText.textContent = 'The "No" button has rage-quit. Only one option remains... 😏';
        hintText.style.color = '#ff6b9d';
      }, 500);
    }

    setTimeout(() => {
      isEscaping = false;
    }, 200);
  }

  // --- Celebration ---
  function triggerCelebration() {
    // Hide proposal
    document.getElementById('proposalContainer').style.opacity = '0';
    document.getElementById('proposalContainer').style.transform = 'scale(0.9)';
    document.getElementById('proposalContainer').style.transition = 'all 0.4s ease';

    // Show celebration
    setTimeout(() => {
      celebrationOverlay.classList.add('active');
      celebrationOverlay.style.overflow = 'auto';
      spawnConfetti();
      spawnCelebrationHearts();

      // Reveal date picker after a moment
      setTimeout(() => {
        const datePickerSection = document.getElementById('datePickerSection');
        datePickerSection.classList.add('visible');

        // Set min date to today
        const dateInput = document.getElementById('dateInput');
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;

        // Set default time to 7pm
        document.getElementById('timeInput').value = '19:00';
      }, 1500);
    }, 400);
  }

  // --- Date Form Submission ---
  const dateForm = document.getElementById('dateForm');
  dateForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const dateInput = document.getElementById('dateInput');
    const timeInput = document.getElementById('timeInput');

    if (!dateInput.value || !timeInput.value) return;

    // Parse and format date
    const dateObj = new Date(dateInput.value + 'T' + timeInput.value);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);

    // Format time
    const timeOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
    const formattedTime = dateObj.toLocaleTimeString('en-US', timeOptions);

    // Calculate days until
    const now = new Date();
    const diffTime = dateObj.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    let countdown = '';
    if (diffDays === 0) {
      countdown = "That's TODAY! 😱 Let me go get ready!";
    } else if (diffDays === 1) {
      countdown = "Tomorrow?! I better start getting ready NOW 😅";
    } else if (diffDays <= 7) {
      countdown = `Only ${diffDays} days away! The excitement is REAL 🤩`;
    } else {
      countdown = `${diffDays} days to go... I'll be counting every single one 🥰`;
    }

    // Build confirmation details
    const confirmedDetails = document.getElementById('confirmedDetails');
    confirmedDetails.innerHTML = `
      <div class="confirmed-detail-row">
        <span class="detail-icon">📅</span>
        <div class="detail-info">
          <div class="detail-label">Date</div>
          <div class="detail-value">${formattedDate}</div>
        </div>
      </div>
      <div class="confirmed-detail-row">
        <span class="detail-icon">🕐</span>
        <div class="detail-info">
          <div class="detail-label">Time</div>
          <div class="detail-value">${formattedTime}</div>
        </div>
      </div>
      <div class="confirmed-detail-row">
        <span class="detail-icon">⏳</span>
        <div class="detail-info">
          <div class="detail-label">Countdown</div>
          <div class="detail-value">${countdown}</div>
        </div>
      </div>
    `;

    // --- Send email notification silently ---
    sendEmailNotification(formattedDate, formattedTime, countdown);

    // Hide picker, show confirmation
    const datePickerSection = document.getElementById('datePickerSection');
    datePickerSection.style.opacity = '0';
    datePickerSection.style.transform = 'translateY(-20px)';
    datePickerSection.style.pointerEvents = 'none';

    setTimeout(() => {
      datePickerSection.style.display = 'none';
      const dateConfirmed = document.getElementById('dateConfirmed');
      dateConfirmed.classList.add('visible');

      // Another burst of confetti!
      spawnConfetti();

      // Scroll to the confirmation
      dateConfirmed.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 400);
  });

  // --- Email Notification ---
  function sendEmailNotification(date, time, countdown) {
    const formData = new FormData();
    formData.append('_subject', '🎉 SHE SAID YES! Date Confirmed!');
    formData.append('Date', date);
    formData.append('Time', time);
    formData.append('Countdown', countdown);
    formData.append('Message', 'She said YES and picked a date! Get ready! 💘');
    formData.append('_captcha', 'false');
    formData.append('_template', 'box');

    fetch('https://formsubmit.co/ajax/adithya0076@gmail.com', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      console.log('Email sent successfully! 💌', data);
    })
    .catch(error => {
      console.log('Email sending failed, but the date is still on! 😄', error);
    });
  }

  // --- Confetti Effect ---
  function spawnConfetti() {
    const colors = ['#ff6b9d', '#c084fc', '#fbbf24', '#34d399', '#60a5fa', '#f472b6', '#fb7185', '#a78bfa'];
    const shapes = ['●', '■', '▲', '♦', '★', '💕', '✨', '💖'];
    const count = 80;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.classList.add('confetti-piece');
      piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      piece.style.left = Math.random() * 100 + '%';
      piece.style.color = colors[Math.floor(Math.random() * colors.length)];
      piece.style.fontSize = (0.6 + Math.random() * 1.2) + 'rem';
      piece.style.animationDuration = (2 + Math.random() * 3) + 's';
      piece.style.animationDelay = (Math.random() * 2) + 's';
      confettiContainer.appendChild(piece);
    }

    // Continuous confetti waves
    setInterval(() => {
      for (let i = 0; i < 10; i++) {
        const piece = document.createElement('span');
        piece.classList.add('confetti-piece');
        piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        piece.style.left = Math.random() * 100 + '%';
        piece.style.color = colors[Math.floor(Math.random() * colors.length)];
        piece.style.fontSize = (0.6 + Math.random() * 1.2) + 'rem';
        piece.style.animationDuration = (2 + Math.random() * 3) + 's';
        piece.style.animationDelay = (Math.random() * 0.5) + 's';
        confettiContainer.appendChild(piece);

        // Clean up old pieces
        setTimeout(() => piece.remove(), 5000);
      }
    }, 3000);
  }

  // --- Extra hearts on celebration ---
  function spawnCelebrationHearts() {
    const hearts = ['💕', '💗', '💖', '💘', '❤️', '🩷', '💝'];
    for (let i = 0; i < 30; i++) {
      const heart = document.createElement('span');
      heart.classList.add('floating-heart');
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + '%';
      heart.style.fontSize = (1.5 + Math.random() * 2.5) + 'rem';
      heart.style.animationDuration = (6 + Math.random() * 8) + 's';
      heart.style.animationDelay = (Math.random() * 5) + 's';
      heart.style.filter = 'none';
      confettiContainer.appendChild(heart);
    }
  }

  // --- Event Listeners ---

  // No button: escape on hover (desktop) and touchstart (mobile)
  btnNo.addEventListener('mouseenter', escapeButton);
  btnNo.addEventListener('touchstart', function (e) {
    e.preventDefault();
    escapeButton(e);
  }, { passive: false });

  // Also escape on click just in case they're fast
  btnNo.addEventListener('click', function (e) {
    e.preventDefault();
    escapeButton(e);
  });

  // Yes button: trigger celebration
  btnYes.addEventListener('click', function () {
    btnYes.classList.add('grow');
    setTimeout(triggerCelebration, 300);
  });

  // --- Initialize ---
  createFloatingHearts();

})();

