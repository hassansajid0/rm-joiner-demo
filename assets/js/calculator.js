// Dynamic Instant Cost Estimator for Manchester Joinery & Building
(function() {
  function initCalculator() {
    const calcForm = document.getElementById('price-estimator-form');
    if (!calcForm) return;

    const projectTypeSelect = document.getElementById('calc-project-type');
    const projectScopeSelect = document.getElementById('calc-project-scope');
    const materialSelect = document.getElementById('calc-material-grade');
    const addOnCheckboxes = document.querySelectorAll('.calc-addon-checkbox');
    
    const displayMin = document.getElementById('calc-result-min');
    const displayMax = document.getElementById('calc-result-max');
    const displayTimeline = document.getElementById('calc-result-timeline');
    const displayBreakdown = document.getElementById('calc-breakdown-list');

    // Base pricing data matrix (in GBP £)
    const baseRates = {
      kitchen: { min: 4500, max: 8500, daysMin: 7, daysMax: 14, label: 'Fitted Kitchen and Worktops' },
      wardrobes: { min: 1800, max: 3600, daysMin: 3, daysMax: 6, label: 'Bespoke Fitted Wardrobes' },
      joinery: { min: 1200, max: 2800, daysMin: 2, daysMax: 5, label: 'Custom Joinery and Cabinetry' },
      extension: { min: 18000, max: 38000, daysMin: 28, daysMax: 60, label: 'Home Extension and Structural Works' },
      mediawall: { min: 1600, max: 3200, daysMin: 3, daysMax: 5, label: 'Bespoke Media Wall and Shelving' },
      staircase: { min: 2200, max: 4800, daysMin: 4, daysMax: 8, label: 'Staircase Renovation and Spindles' },
      doors: { min: 850, max: 1900, daysMin: 1, daysMax: 3, label: 'Internal Doors and Architectural Trim' }
    };

    const scopeMultipliers = {
      compact: { factor: 0.85, name: 'Compact or Single Area' },
      standard: { factor: 1.0, name: 'Standard Sized Room' },
      large: { factor: 1.45, name: 'Large Open Plan Space' },
      multiple: { factor: 2.2, name: 'Multiple Rooms or Full Floor' }
    };

    const materialMultipliers = {
      standard: { factor: 1.0, name: 'Premium Moisture Resistant Timber' },
      oak: { factor: 1.35, name: 'Solid Natural English Oak' },
      walnut: { factor: 1.55, name: 'Hardwood Walnut and Exotic Veneer' },
      painted: { factor: 1.25, name: 'Flawless Spray Lacquered Finish' }
    };

    function calculateEstimate() {
      const typeKey = projectTypeSelect ? projectTypeSelect.value : 'kitchen';
      const scopeKey = projectScopeSelect ? projectScopeSelect.value : 'standard';
      const materialKey = materialSelect ? materialSelect.value : 'standard';

      const base = baseRates[typeKey] || baseRates.kitchen;
      const scope = scopeMultipliers[scopeKey] || scopeMultipliers.standard;
      const material = materialMultipliers[materialKey] || materialMultipliers.standard;

      let min = base.min * scope.factor * material.factor;
      let max = base.max * scope.factor * material.factor;

      let addonTotal = 0;
      let selectedAddons = [];

      addOnCheckboxes.forEach(cb => {
        if (cb.checked) {
          const val = parseFloat(cb.dataset.price || 0);
          addonTotal += val;
          selectedAddons.push(cb.dataset.label || 'Optional Extra');
        }
      });

      min += addonTotal;
      max += (addonTotal * 1.15);

      // Round nicely to nearest £50
      const roundedMin = Math.round(min / 50) * 50;
      const roundedMax = Math.round(max / 50) * 50;

      if (displayMin) displayMin.textContent = `£${roundedMin.toLocaleString()}`;
      if (displayMax) displayMax.textContent = `£${roundedMax.toLocaleString()}`;
      
      const calcDaysMin = Math.round(base.daysMin * (scope.factor > 1.2 ? 1.4 : 1.0));
      const calcDaysMax = Math.round(base.daysMax * (scope.factor > 1.2 ? 1.4 : 1.0));

      if (displayTimeline) {
        displayTimeline.textContent = `${calcDaysMin} to ${calcDaysMax} working days`;
      }

      if (displayBreakdown) {
        displayBreakdown.innerHTML = `
          <div class="flex justify-between py-2 border-b border-stone-200 text-xs sm:text-sm">
            <span class="text-stone-600 font-medium">Selected Service:</span>
            <span class="text-stone-900 font-semibold">${base.label}</span>
          </div>
          <div class="flex justify-between py-2 border-b border-stone-200 text-xs sm:text-sm">
            <span class="text-stone-600 font-medium">Scope and Size:</span>
            <span class="text-stone-900 font-semibold">${scope.name}</span>
          </div>
          <div class="flex justify-between py-2 border-b border-stone-200 text-xs sm:text-sm">
            <span class="text-stone-600 font-medium">Timber Finish:</span>
            <span class="text-stone-900 font-semibold">${material.name}</span>
          </div>
          ${selectedAddons.length > 0 ? `
            <div class="flex justify-between py-2 border-b border-stone-200 text-xs sm:text-sm">
              <span class="text-stone-600 font-medium">Included Extras:</span>
              <span class="text-amber-800 font-semibold">${selectedAddons.join(', ')}</span>
            </div>
          ` : ''}
          <div class="flex justify-between pt-3 text-[11px] text-stone-500">
            <span>Includes consultation, precision joinery, fitting, site protection, and clean up.</span>
          </div>
        `;
      }
    }

    if (projectTypeSelect) projectTypeSelect.addEventListener('change', calculateEstimate);
    if (projectScopeSelect) projectScopeSelect.addEventListener('change', calculateEstimate);
    if (materialSelect) materialSelect.addEventListener('change', calculateEstimate);
    addOnCheckboxes.forEach(cb => cb.addEventListener('change', calculateEstimate));

    const lockInBtn = document.getElementById('calc-lock-in-btn');
    if (lockInBtn) {
      lockInBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const contactForm = document.getElementById('consultation-booking-form');
        const notesField = document.getElementById('form-project-details');
        if (notesField && displayMin && displayMax) {
          const typeText = projectTypeSelect ? projectTypeSelect.options[projectTypeSelect.selectedIndex].text : '';
          notesField.value = `Online Estimator Quote: ${typeText} (Estimated budget: ${displayMin.textContent} to ${displayMax.textContent}). Please contact me to arrange a free Manchester home survey.`;
        }
        if (contactForm) {
          contactForm.scrollIntoView({ behavior: 'smooth' });
          contactForm.classList.add('ring-2', 'ring-amber-600');
          setTimeout(() => contactForm.classList.remove('ring-2', 'ring-amber-600'), 2500);
        }
      });
    }

    calculateEstimate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
  } else {
    initCalculator();
  }
})();
