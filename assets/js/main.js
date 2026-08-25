// Main Global Interactivity for RM Joiner & Builder Manchester Demo
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    if (mobileMenuBtn && mobileMenuDrawer) {
      mobileMenuBtn.addEventListener('click', function() {
        mobileMenuDrawer.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (window.lucide) {
          lucide.createIcons();
        }
      });

      if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function() {
          mobileMenuDrawer.classList.add('hidden');
          document.body.style.overflow = '';
        });
      }

      const mobileLinks = mobileMenuDrawer.querySelectorAll('a');
      mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
          mobileMenuDrawer.classList.add('hidden');
          document.body.style.overflow = '';
        });
      });
    }

    // 2. Sticky Header Elevation on Scroll
    const mainHeader = document.getElementById('main-header');
    if (mainHeader) {
      window.addEventListener('scroll', function() {
        if (window.scrollY > 30) {
          mainHeader.classList.add('shadow-md');
        } else {
          mainHeader.classList.remove('shadow-md');
        }
      }, { passive: true });
    }

    // 3. Directional Scroll Reveal Animations (Up, Down, Left, Right, Scale)
    const revealSelectors = '.reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale, .reveal-init';
    const revealElements = document.querySelectorAll(revealSelectors);
    
    if (revealElements.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px 50px 0px' });

      revealElements.forEach(el => observer.observe(el));
    }

    // 4. Smooth Number Count-up Animation from Zero
    const counterElements = document.querySelectorAll('[data-counter-target]');
    if (counterElements.length > 0) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px 50px 0px' });

      counterElements.forEach(el => counterObserver.observe(el));

      function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-counter-target') || '0');
        const prefix = el.getAttribute('data-counter-prefix') || '';
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-counter-decimals') || '0', 10);
        const duration = 1000; // 1s snappy count-up
        const startTime = performance.now();

        function updateNumber(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Smooth easeOutQuad easing
          const easeProgress = 1 - (1 - progress) * (1 - progress);
          const currentVal = target * easeProgress;

          let formattedNumber = '';
          if (decimals > 0) {
            formattedNumber = currentVal.toFixed(decimals);
          } else {
            formattedNumber = Math.floor(currentVal).toLocaleString();
          }

          el.textContent = `${prefix}${formattedNumber}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateNumber);
          } else {
            // Ensure exact final target formatting
            let finalNumber = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString();
            el.textContent = `${prefix}${finalNumber}${suffix}`;
          }
        }

        requestAnimationFrame(updateNumber);
      }
    }

    // 5. Interactive Before and After Slider
    const baContainer = document.querySelector('.ba-container');
    if (baContainer) {
      const baOverlay = baContainer.querySelector('.ba-overlay');
      const baHandle = baContainer.querySelector('.ba-slider-handle');
      const baBeforeImg = document.getElementById('ba-before-img');
      let isDragging = false;

      function syncOverlayImgSize() {
        if (baBeforeImg && baContainer) {
          const rect = baContainer.getBoundingClientRect();
          baBeforeImg.style.width = rect.width + 'px';
          baBeforeImg.style.minWidth = rect.width + 'px';
          baBeforeImg.style.maxWidth = rect.width + 'px';
          baBeforeImg.style.height = rect.height + 'px';
          baBeforeImg.style.objectFit = 'cover';
        }
      }

      function updateSliderPosition(clientX) {
        const rect = baContainer.getBoundingClientRect();
        let posX = clientX - rect.left;
        if (posX < 0) posX = 0;
        if (posX > rect.width) posX = rect.width;

        const percentage = (posX / rect.width) * 100;
        if (baOverlay) baOverlay.style.width = percentage + '%';
        if (baHandle) baHandle.style.left = percentage + '%';
        syncOverlayImgSize();
      }

      window.addEventListener('resize', syncOverlayImgSize);
      window.addEventListener('load', syncOverlayImgSize);
      setTimeout(syncOverlayImgSize, 100);

      baContainer.addEventListener('mousedown', function(e) {
        isDragging = true;
        updateSliderPosition(e.clientX);
      });

      window.addEventListener('mouseup', function() {
        isDragging = false;
      });

      window.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        updateSliderPosition(e.clientX);
      });

      baContainer.addEventListener('touchstart', function(e) {
        isDragging = true;
        if (e.touches.length > 0) {
          updateSliderPosition(e.touches[0].clientX);
        }
      }, { passive: true });

      window.addEventListener('touchend', function() {
        isDragging = false;
      });

      window.addEventListener('touchmove', function(e) {
        if (!isDragging || e.touches.length === 0) return;
        updateSliderPosition(e.touches[0].clientX);
      }, { passive: true });
    }

    // 6. Manchester Postcode Coverage Checker
    const postcodeForm = document.getElementById('postcode-checker-form');
    const postcodeInput = document.getElementById('postcode-input');
    const postcodeResult = document.getElementById('postcode-result');

    if (postcodeForm && postcodeInput && postcodeResult) {
      postcodeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const code = postcodeInput.value.trim().toUpperCase();
        if (!code) return;

        const validAreas = ['M', 'SK', 'WA', 'WN', 'BL', 'OL'];
        const isManchesterArea = validAreas.some(prefix => code.startsWith(prefix));

        postcodeResult.classList.remove('hidden');
        if (isManchesterArea) {
          postcodeResult.className = 'mt-4 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-sm font-medium';
          postcodeResult.innerHTML = `
            <div class="flex items-start gap-3">
              <span class="text-xl text-amber-700 font-bold">✓</span>
              <div>
                <p class="font-bold text-base text-amber-900">Direct Service Area Confirmed!</p>
                <p class="mt-1 text-stone-700">We regularly work in ${code} and across Crumpsall, Prestwich, Salford, and Greater Manchester. Free initial home surveys available this week.</p>
                <a href="tel:07842385005" class="inline-block mt-2 font-bold text-amber-800 underline hover:text-amber-950">Call 07842 385005 to book your survey</a>
              </div>
            </div>
          `;
        } else {
          postcodeResult.className = 'mt-4 p-4 rounded-xl bg-stone-100 border border-stone-300 text-stone-800 text-sm';
          postcodeResult.innerHTML = `
            <div class="flex items-start gap-3">
              <span class="text-xl text-amber-700">📍</span>
              <div>
                <p class="font-bold text-base text-stone-900">Greater Manchester and Surrounding Counties</p>
                <p class="mt-1 text-stone-600">Our primary workshop is based in Crumpsall Manchester M8 5AT. For larger bespoke joinery and building projects we travel across the North West. Please call 07842 385005 to discuss your project.</p>
              </div>
            </div>
          `;
        }
      });
    }

    // 7. Portfolio Category Filter
    const filterButtons = document.querySelectorAll('.portfolio-filter-btn');
    const projectItems = document.querySelectorAll('.project-grid-item');

    if (filterButtons.length > 0 && projectItems.length > 0) {
      filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
          filterButtons.forEach(b => {
            b.classList.remove('bg-amber-800', 'text-white', 'border-amber-900');
            b.classList.add('bg-stone-100', 'text-stone-700', 'border-stone-200');
          });
          btn.classList.add('bg-amber-800', 'text-white', 'border-amber-900');
          btn.classList.remove('bg-stone-100', 'text-stone-700', 'border-stone-200');

          const category = btn.dataset.filter || 'all';

          projectItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
              item.style.display = 'block';
              item.classList.add('reveal-visible');
            } else {
              item.style.display = 'none';
            }
          });
        });
      });
    }

    // 8. Portfolio Lightbox Modal
    const lightboxModal = document.getElementById('portfolio-lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxLocation = document.getElementById('lightbox-location');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.getElementById('lightbox-close');
    const projectCards = document.querySelectorAll('.project-card-trigger');

    if (lightboxModal && projectCards.length > 0) {
      projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
          e.preventDefault();
          const imgUrl = card.dataset.image || '';
          const title = card.dataset.title || 'Bespoke Joinery Project';
          const loc = card.dataset.location || 'Manchester';
          const desc = card.dataset.desc || 'Handcrafted bespoke woodwork and installation by RM Joiner and Builder.';

          if (lightboxImg) lightboxImg.src = imgUrl;
          if (lightboxTitle) lightboxTitle.textContent = title;
          if (lightboxLocation) lightboxLocation.textContent = loc;
          if (lightboxDesc) lightboxDesc.textContent = desc;

          lightboxModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        });
      });

      if (lightboxClose) {
        lightboxClose.addEventListener('click', function() {
          lightboxModal.classList.remove('active');
          document.body.style.overflow = '';
        });
      }

      lightboxModal.addEventListener('click', function(e) {
        if (e.target === lightboxModal) {
          lightboxModal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });

      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
          lightboxModal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }

    // 9. Consultation / Contact Form Submission
    const quoteForms = document.querySelectorAll('.lead-capture-form');
    const successModal = document.getElementById('quote-success-modal');
    const successClose = document.getElementById('success-modal-close');
    const whatsappRedirectBtn = document.getElementById('whatsapp-redirect-btn');

    if (quoteForms.length > 0) {
      quoteForms.forEach(form => {
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          
          const nameInput = form.querySelector('input[name="full_name"]') || form.querySelector('input[type="text"]');
          const phoneInput = form.querySelector('input[name="phone"]') || form.querySelector('input[type="tel"]');
          const detailsInput = form.querySelector('textarea');
          
          const clientName = nameInput ? nameInput.value.trim() : 'Customer';
          const clientPhone = phoneInput ? phoneInput.value.trim() : '';
          const clientDetails = detailsInput ? detailsInput.value.trim() : 'Bespoke Joinery Inquiry';

          const encodedMsg = encodeURIComponent(
            `Hello RM Joiner & Builder, my name is ${clientName}. I would like to arrange a quote for my project in Manchester: ${clientDetails}. My contact number is ${clientPhone}.`
          );

          if (whatsappRedirectBtn) {
            whatsappRedirectBtn.href = `https://wa.me/447842385005?text=${encodedMsg}`;
          }

          if (successModal) {
            successModal.classList.remove('hidden');
            successModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
          } else {
            alert(`Thank you ${clientName}! Your request has been sent to RM Joiner & Builder. We will call you back on ${clientPhone} within 24 hours.`);
          }

          form.reset();
        });
      });

      if (successClose && successModal) {
        successClose.addEventListener('click', function() {
          successModal.classList.add('hidden');
          successModal.classList.remove('flex');
          document.body.style.overflow = '';
        });
      }
    }

  });
})();
