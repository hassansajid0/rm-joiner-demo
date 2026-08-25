// 3D Card Tilt Physics for Premium Tactile Feel
(function() {
  function initTilt() {
    const cards = document.querySelectorAll('.tilt-card');
    
    // Skip if touch only device or no cards
    if (window.matchMedia('(pointer: coarse)').matches || cards.length === 0) return;

    cards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;
        
        const maxRotate = 8; // degrees
        const rotateX = -deltaY * maxRotate;
        const rotateY = deltaX * maxRotate;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTilt);
  } else {
    initTilt();
  }
})();
