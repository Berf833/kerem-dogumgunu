/* ==========================================================================
   KEREM'E ÖZEL DOĞUM GÜNÜ SAYFASI - JavaScript
   İçerik: hediye kutusu açılışı, konfeti/kalp efekti, arka plan kalpleri,
   müzik oynat/durdur kontrolü.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1) HEDİYE KUTUSU AÇILIŞI
     ------------------------------------------------------------------ */
  const giftBoxBtn = document.getElementById('gift-box');
  const giftBoxWrap = document.querySelector('.gift-box-wrap');
  const introScreen = document.getElementById('intro-screen');
  const introContent = document.querySelector('.intro-content');
  const introGlow = document.querySelector('.intro-bg-glow');
  const celebrationLayer = document.getElementById('celebration-layer');
  const mainContent = document.getElementById('main-content');

  let hasOpened = false;

  giftBoxBtn.addEventListener('click', () => {
    if (hasOpened) return; // Kutunun sadece bir kez açılmasını sağla
    hasOpened = true;

    // 1. Kutu kapağı açılsın
    giftBoxWrap.classList.add('opened');

    // 2. Konfeti ve kalpler patlasın
    spawnCelebration();

    // 3. Arka plan yumuşakça aydınlansın
    introGlow.classList.add('lit');

    // 4. Açılış yazıları hafifçe kaybolsun
    setTimeout(() => {
      introContent.classList.add('fading');
    }, 550);

    // 5. Açılış ekranı kaybolsun, ana sayfa fade-in ile gelsin
    setTimeout(() => {
      introScreen.classList.add('hidden');
      mainContent.classList.add('visible');
      mainContent.setAttribute('aria-hidden', 'false');
      introScreen.setAttribute('aria-hidden', 'true');
      startFloatingHearts(); // ana sayfa görünür olunca arka plan efektini başlat
    }, 1300);
  });

  /* ------------------------------------------------------------------
     2) KONFETİ + KALP PATLAMASI (kutu açılınca)
     ------------------------------------------------------------------ */
  function spawnCelebration() {
    const confettiColors = ['#ffd9e6', '#d7f2e3', '#f3b6cd', '#a8dfc0', '#ffffff'];
    const totalConfetti = 26;
    const totalHearts = 10;

    for (let i = 0; i < totalConfetti; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';

      const size = 6 + Math.random() * 6;
      piece.style.width = `${size}px`;
      piece.style.height = `${size * 1.4}px`;
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];

      const duration = 2.2 + Math.random() * 1.4;
      const delay = Math.random() * 0.3;
      piece.style.animationDuration = `${duration}s`;
      piece.style.animationDelay = `${delay}s`;

      celebrationLayer.appendChild(piece);

      // Belleği temiz tutmak için animasyon bitince öğeyi kaldır
      setTimeout(() => piece.remove(), (duration + delay) * 1000 + 200);
    }

    for (let i = 0; i < totalHearts; i++) {
      const heart = document.createElement('span');
      heart.className = 'celebration-heart';
      heart.textContent = Math.random() > 0.5 ? '💗' : '🤍';

      heart.style.left = `${10 + Math.random() * 80}%`;

      const duration = 2.4 + Math.random() * 1.2;
      const delay = 0.1 + Math.random() * 0.4;
      heart.style.animationDuration = `${duration}s`;
      heart.style.animationDelay = `${delay}s`;

      celebrationLayer.appendChild(heart);

      setTimeout(() => heart.remove(), (duration + delay) * 1000 + 200);
    }
  }

  /* ------------------------------------------------------------------
     3) ANA SAYFA ARKA PLANINDA SÜREKLİ SÜZÜLEN KALPLER
     ------------------------------------------------------------------ */
  const floatingLayer = document.getElementById('floating-layer');
  let floatingInterval = null;

  function startFloatingHearts() {
    if (floatingInterval) return; // birden fazla kez başlatılmasın

    const symbols = ['♥', '♡'];

    floatingInterval = setInterval(() => {
      const item = document.createElement('span');
      item.className = 'floating-item';
      item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const size = 0.9 + Math.random() * 1.1;
      item.style.fontSize = `${size}rem`;
      item.style.left = `${Math.random() * 100}%`;

      const duration = 10 + Math.random() * 8;
      item.style.animationDuration = `${duration}s`;

      floatingLayer.appendChild(item);

      setTimeout(() => item.remove(), duration * 1000 + 500);
    }, 1400);
  }

  /* ------------------------------------------------------------------
     4) MÜZİK OYNAT / DURDUR
     ------------------------------------------------------------------ */
  const musicToggle = document.getElementById('music-toggle');
  const musicIcon = document.getElementById('music-icon');
  const musicLabel = document.getElementById('music-label');
  const bgAudio = document.getElementById('bg-audio');

  let isPlaying = false;

  musicToggle.addEventListener('click', () => {
    if (!isPlaying) {
      // Müzik dosyası henüz eklenmemiş olsa bile sayfa hata vermesin
      const playPromise = bgAudio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            isPlaying = true;
            updateMusicButton();
          })
          .catch(() => {
            // Dosya bulunamadı veya tarayıcı engelledi; sessizce yok say
            console.info('Müzik dosyası henüz eklenmemiş olabilir.');
          });
      }
    } else {
      bgAudio.pause();
      isPlaying = false;
      updateMusicButton();
    }
  });

  function updateMusicButton() {
    if (isPlaying) {
      musicIcon.textContent = '⏸';
      musicLabel.textContent = 'Müziği Durdur';
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-pressed', 'true');
    } else {
      musicIcon.textContent = '🎵';
      musicLabel.textContent = 'Müziği Başlat';
      musicToggle.classList.remove('playing');
      musicToggle.setAttribute('aria-pressed', 'false');
    }
  }

  // Ses dosyası bulunamazsa (henüz eklenmediyse) konsola sessiz bilgi düş,
  // sayfanın çalışmasını engelleme.
  bgAudio.addEventListener('error', () => {
    console.info('music/instant-crush.mp3 henüz eklenmemiş görünüyor.');
  });

});
