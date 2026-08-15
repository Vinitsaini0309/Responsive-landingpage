
  let currentAudio = null;
  let activeIcon = null;

  const playButtons = document.querySelectorAll('.play-btn');

  playButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const songSrc = this.getAttribute('data-src');

      // 1. If clicking the same song that is currently active
      if (currentAudio && currentAudio.src.includes(songSrc)) {
        if (currentAudio.paused) {
          currentAudio.play();
          this.classList.replace('fa-play', 'fa-pause');
        } else {
          currentAudio.pause();
          this.classList.replace('fa-pause', 'fa-play');
        }
        return;
      }

      // 2. If a different song was playing, stop it and reset its icon
      if (currentAudio) {
        currentAudio.pause();
        if (activeIcon) {
          activeIcon.classList.replace('fa-pause', 'fa-play');
        }
      }

      // 3. Play the new song
      currentAudio = new Audio(songSrc);
      currentAudio.play();
      this.classList.replace('fa-play', 'fa-pause');
      activeIcon = this;

      // Reset icon when the song ends
      currentAudio.onended = () => {
        this.classList.replace('fa-pause', 'fa-play');
      };
    });
  });

  const slides = document.querySelectorAll('.slide');
    let currentIndex = 0;

    function updateCarousel() {
      const total = slides.length;

      slides.forEach((slide, index) => {
        // Clear existing depth classes
        slide.className = 'slide';

        // Calculate cyclic offset relative to the active slide
        let offset = (index - currentIndex + total) % total;

        if (offset > total / 2) {
          offset -= total;
        }

        if (offset === 0) {
          slide.classList.add('active');
        } else if (offset === -1) {
          slide.classList.add('prev-1');
        } else if (offset === 1) {
          slide.classList.add('next-1');
        } else if (offset === -2) {
          slide.classList.add('prev-2');
        } else if (offset === 2) {
          slide.classList.add('next-2');
        } else {
          slide.classList.add('hidden');
        }
      });
    }

    // Advance carousel when clicking any slide
    slides.forEach((slide, index) => {
      slide.addEventListener('click', () => {
        currentIndex = index;
        updateCarousel();
      });
    });

    // Initialize layout
    updateCarousel();


