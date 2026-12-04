// Kitchen Woori Catering - Main Application
// Entry point and event listener initialization

document.addEventListener('DOMContentLoaded', function() {
  // Load saved data from localStorage
  // loadFromLocalStorage(); // TEMPORARILY DISABLED - will re-enable with proper modal text later

  // Category filter
  const catFilter = document.getElementById('catFilter');
  if (catFilter) {
    catFilter.addEventListener('change', (e) => {
      renderMenu(e.target.value, document.getElementById('menuSearch').value);
    });
  }

  // Search with debouncing for better performance
  const menuSearch = document.getElementById('menuSearch');
  if (menuSearch) {
    const debouncedSearch = debounce((searchValue) => {
      if (searchValue) {
        document.getElementById('catFilter').value = 'all';
      }
      renderMenu('all', searchValue);
    }, 300);

    menuSearch.addEventListener('input', (e) => {
      debouncedSearch(e.target.value);
    });
  }

  // Form submission
  const form = document.getElementById('cateringFormMain');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);

    // Debounced auto-save for better performance
    const debouncedSave = debounce(saveToLocalStorage, 500);
    form.addEventListener('input', debouncedSave);
    form.addEventListener('change', debouncedSave);
  }

  // Initialize
  renderMenu('popular');
  renderCart();
  showStep(currentStep);
  showBanner();
});
