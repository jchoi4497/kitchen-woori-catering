// Kitchen Woori Catering - Local Storage Management

function saveToLocalStorage() {
  try {
    localStorage.setItem('cateringData', JSON.stringify({
      selectedMenuItems: Array.from(selectedMenuItems),
      customizedCart: customizedCart,
      currentStep: currentStep
    }));
  } catch (e) {
    console.error('Save failed:', e);
  }
}

function loadFromLocalStorage() {
  try {
    const saved = localStorage.getItem('cateringData');
    if (!saved) return;

    const data = JSON.parse(saved);

    // Check if there's actual data to restore
    const hasData = data.selectedMenuItems.length > 0 || data.customizedCart.length > 0;
    if (!hasData) {
      clearLocalStorage();
      return;
    }

    // Ask user if they want to restore
    const restore = confirm(
      'We found a saved order from your previous visit! Would you like to continue where you left off?\n\n' +
      'Click OK to restore your selections.\n' +
      'Click Cancel to start fresh.'
    );

    if (!restore) {
      clearLocalStorage();
      return;
    }

    // Restore data
    startInquiry();
    data.selectedMenuItems.forEach(id => selectedMenuItems.add(id));
    customizedCart.push(...data.customizedCart);
    currentStep = data.currentStep || 1;
  } catch (e) {
    console.error('Load failed:', e);
    clearLocalStorage();
  }
}

function clearLocalStorage() {
  localStorage.removeItem('cateringData');
}
