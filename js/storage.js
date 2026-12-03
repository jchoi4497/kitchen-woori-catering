// Kitchen Woori Catering - Local Storage Management

function saveToLocalStorage() {
  localStorage.setItem('selectedMenuItems', JSON.stringify(Array.from(selectedMenuItems)));
  localStorage.setItem('customizedCart', JSON.stringify(customizedCart));
  localStorage.setItem('currentStep', currentStep.toString());

  const form = document.getElementById('cateringFormMain');
  if (!form) return;

  const formData = new FormData(form);
  const formObject = {};

  formData.forEach((value, key) => {
    if (key !== 'dietary[]') formObject[key] = value;
  });

  formObject.dietary = Array.from(document.querySelectorAll('input[name="dietary[]"]:checked')).map(cb => cb.value);

  const cateringStyle = document.querySelector('input[name="cateringStyle"]:checked');
  if (cateringStyle) formObject.cateringStyle = cateringStyle.value;

  const serviceOption = document.querySelector('input[name="serviceOption"]:checked');
  if (serviceOption) formObject.serviceOption = serviceOption.value;

  localStorage.setItem('formData', JSON.stringify(formObject));
}

function loadFromLocalStorage() {
  try {
    const savedItems = localStorage.getItem('selectedMenuItems');
    const savedCart = localStorage.getItem('customizedCart');
    const savedFormData = localStorage.getItem('formData');

    // Check if there's actual meaningful data (not just empty arrays/objects)
    let hasRealData = false;

    if (savedItems) {
      const items = JSON.parse(savedItems);
      if (items.length > 0) hasRealData = true;
    }

    if (savedCart) {
      const cart = JSON.parse(savedCart);
      if (cart.length > 0) hasRealData = true;
    }

    if (savedFormData) {
      const formObject = JSON.parse(savedFormData);
      // Check if form has any filled values (not empty strings)
      const hasFilledData = Object.values(formObject).some(value => {
        if (Array.isArray(value)) return value.length > 0;
        return value && value.toString().trim() !== '';
      });
      if (hasFilledData) hasRealData = true;
    }

    if (!hasRealData) {
      clearLocalStorage();
      return;
    }

    const restore = confirm(
      'We found a saved order from your previous visit! Would you like to continue where you left off?\n\n' +
      'Click OK to restore your menu selections and inquiry details.\n' +
      'Click Cancel to start a new order.'
    );

    if (!restore) {
      clearLocalStorage();
      return;
    }

    startInquiry();

    if (savedItems) {
      const items = JSON.parse(savedItems);
      items.forEach(id => selectedMenuItems.add(id));
    }

    if (savedCart) {
      const cart = JSON.parse(savedCart);
      customizedCart.push(...cart);
    }

    const savedStep = localStorage.getItem('currentStep');
    if (savedStep) {
      currentStep = parseInt(savedStep, 10);
    }

    if (savedFormData) {
      const formObject = JSON.parse(savedFormData);

      Object.keys(formObject).forEach(key => {
        if (key === 'dietary') {
          formObject.dietary.forEach(value => {
            const checkbox = document.querySelector(`input[name="dietary[]"][value="${value}"]`);
            if (checkbox) checkbox.checked = true;
          });
        } else if (key === 'cateringStyle') {
          const radio = document.querySelector(`input[name="cateringStyle"][value="${formObject[key]}"]`);
          if (radio) radio.checked = true;
        } else if (key === 'serviceOption') {
          const radio = document.querySelector(`input[name="serviceOption"][value="${formObject[key]}"]`);
          if (radio) radio.checked = true;
        } else {
          const field = document.querySelector(`[name="${key}"]`);
          if (field) field.value = formObject[key];
        }
      });
    }
  } catch (e) {
    console.error('Error loading from localStorage:', e);
  }
}

function clearLocalStorage() {
  localStorage.removeItem('selectedMenuItems');
  localStorage.removeItem('customizedCart');
  localStorage.removeItem('currentStep');
  localStorage.removeItem('formData');
}
