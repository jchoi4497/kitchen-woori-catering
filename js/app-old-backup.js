// Kitchen Woori Catering Form - Main Application
//
// Architecture:
// - State Management: Global state for form progress and selections
// - Local Storage: Auto-save user progress for session recovery
// - Multi-Step Form: 4-step wizard with validation
// - Menu System: Filterable menu with customizable items
// - Modal System: Dynamic customization modals for lunchboxes
// - Cart System: Track and display user selections
//
// ========================================
// STATE MANAGEMENT
// ========================================

const selectedMenuItems = new Set();      // Non-customizable menu items
const customizedCart = [];                // Customized lunchbox selections
let currentCustomizationItem = null;      // Currently open modal item
let editingCartItemId = null;             // ID when editing existing selection
let currentStep = 1;                      // Current form step (1-4)
const totalSteps = 4;

// ========================================
// LOCAL STORAGE FUNCTIONS
// ========================================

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
    // Check if there's any saved data
    const savedItems = localStorage.getItem('selectedMenuItems');
    const savedCart = localStorage.getItem('customizedCart');
    const savedFormData = localStorage.getItem('formData');

    const hasSavedData = savedItems || savedCart || savedFormData;

    if (!hasSavedData) {
      return;
    }

    // Ask user if they want to restore
    const restore = confirm(
      'We found your previous inquiry! Would you like to continue where you left off?\n\n' +
      'Click OK to restore your menu selections and inquiry details.\n' +
      'Click Cancel to start a new inquiry.'
    );

    if (!restore) {
      clearLocalStorage();
      return;
    }

    // Show form automatically if restoring
    startInquiry();

    // Restore menu items
    if (savedItems) {
      const items = JSON.parse(savedItems);
      items.forEach(id => selectedMenuItems.add(id));
    }

    // Restore customized cart
    if (savedCart) {
      const cart = JSON.parse(savedCart);
      customizedCart.push(...cart);
    }

    // Restore current step
    const savedStep = localStorage.getItem('currentStep');
    if (savedStep) {
      currentStep = parseInt(savedStep, 10);
    }

    // Restore form data
    if (savedFormData) {
      const formObject = JSON.parse(savedFormData);

      // Restore text inputs, selects, and textareas
      Object.keys(formObject).forEach(key => {
        if (key === 'dietary') {
          // Restore dietary checkboxes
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

// ========================================
// WELCOME SCREEN & FORM INITIALIZATION
// ========================================

function startInquiry() {
  const welcomeScreen = document.getElementById('welcomeScreen');
  const formHeader = document.getElementById('formHeader');
  const formMain = document.getElementById('cateringFormMain');
  const progressBar = document.querySelector('.progress-container');

  // Fade out welcome screen
  welcomeScreen.style.opacity = '0';
  welcomeScreen.style.transition = 'opacity 0.3s ease';

  setTimeout(() => {
    welcomeScreen.style.display = 'none';
    formHeader.style.display = 'block';
    formMain.style.display = 'block';
    progressBar.style.display = 'block';

    // Fade in form with animation
    setTimeout(() => {
      formHeader.style.animation = 'fadeIn 0.5s ease';
      formMain.style.animation = 'fadeIn 0.5s ease';
    }, 50);
  }, 300);
}

// ========================================
// FLASHCARD NAVIGATION
// ========================================

function showStep(stepNumber) {
  // Hide all steps
  document.querySelectorAll('.form-step').forEach(step => {
    step.classList.remove('active');
  });

  // Show current step
  const currentStepEl = document.getElementById(`step-${stepNumber}`);
  if (currentStepEl) {
    currentStepEl.classList.add('active');
  }

  // Update progress bar
  const progress = (stepNumber / totalSteps) * 100;
  document.getElementById('progressFill').style.width = `${progress}%`;
  document.getElementById('progressText').textContent = `Step ${stepNumber} of ${totalSteps}`;

  // Update navigation buttons
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitFormBtn');

  if (prevBtn) {
    prevBtn.style.display = stepNumber === 1 ? 'none' : 'inline-block';
  }

  if (nextBtn && submitBtn) {
    if (stepNumber === totalSteps) {
      nextBtn.style.display = 'none';
      submitBtn.style.display = 'inline-block';
    } else {
      nextBtn.style.display = 'inline-block';
      submitBtn.style.display = 'none';
    }
  }

  // Scroll to top of form
  document.querySelector('.catering-form-wrapper').scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Save current step
  saveToLocalStorage();
}

function nextStep() {
  if (validateCurrentStep()) {
    currentStep++;
    if (currentStep > totalSteps) currentStep = totalSteps;
    showStep(currentStep);
  }
}

function prevStep() {
  currentStep--;
  if (currentStep < 1) currentStep = 1;
  showStep(currentStep);
}

function markFieldError(formGroup, errorTracker) {
  if (!formGroup) return;
  formGroup.classList.add('error');
  if (!errorTracker.firstError) errorTracker.firstError = formGroup;
  errorTracker.valid = false;
}

function validateCurrentStep() {
  const currentStepEl = document.getElementById(`step-${currentStep}`);
  if (!currentStepEl) return true;

  currentStepEl.querySelectorAll('.catering-form-group').forEach(g => g.classList.remove('error'));

  const errorTracker = { valid: true, firstError: null };

  // Validate text/number/email fields
  currentStepEl.querySelectorAll('[required]').forEach(field => {
    if (!field.value && field.type !== 'checkbox' && field.type !== 'radio') {
      markFieldError(field.closest('.catering-form-group'), errorTracker);
    }
  });

  // Validate radio groups
  const radioGroups = {};
  currentStepEl.querySelectorAll('input[type="radio"][required]').forEach(radio => {
    if (!radioGroups[radio.name]) {
      radioGroups[radio.name] = currentStepEl.querySelector(`input[name="${radio.name}"]:checked`);
    }
  });

  Object.entries(radioGroups).forEach(([name, checked]) => {
    if (!checked) {
      const formGroup = currentStepEl.querySelector(`input[name="${name}"]`)?.closest('.catering-form-group');
      markFieldError(formGroup, errorTracker);
    }
  });

  // Validate dietary checkboxes (Step 2 only)
  if (currentStep === 2 && !currentStepEl.querySelector('input[name="dietary[]"]:checked')) {
    const formGroup = currentStepEl.querySelector('input[name="dietary[]"]')?.closest('.catering-form-group');
    markFieldError(formGroup, errorTracker);
  }

  // Scroll to and focus first error
  if (!errorTracker.valid && errorTracker.firstError) {
    errorTracker.firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const firstInput = errorTracker.firstError.querySelector('input, textarea, select');
    if (firstInput) setTimeout(() => firstInput.focus(), 500);
  }

  return errorTracker.valid;
}

// ========================================
// MENU RENDERING
// ========================================

function renderMenu(filter = 'all', search = '') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  grid.innerHTML = '';

  let items = cateringMenuItems.filter((item) => {
    if (search) {
      return (
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.desc && item.desc.toLowerCase().includes(search.toLowerCase()))
      );
    }
    return filter === 'all' || item.category.includes(filter);
  });

  items.forEach((item) => {
    const card = document.createElement('div');
    const isCustomizable = item.customizable === true;
    card.className =
      'catering-product-card' +
      (selectedMenuItems.has(item.id) ? ' selected' : '') +
      (isCustomizable ? ' customizable' : '');
    card.innerHTML = `
      <div class="catering-product-name">${item.name}</div>
      ${item.desc ? `<div class="catering-product-description">${item.desc}</div>` : ''}
    `;
    card.onclick = () => {
      if (isCustomizable) {
        openCustomizationModal(item);
      } else {
        selectedMenuItems.has(item.id)
          ? selectedMenuItems.delete(item.id)
          : selectedMenuItems.add(item.id);
        renderMenu(filter, search);
        renderCart();
        saveToLocalStorage();
      }
    };
    grid.appendChild(card);
  });
}

// ========================================
// MODAL FUNCTIONS
// ========================================

// Helper functions for modal templates
function createModalDescription(text) {
  return `<div class="catering-modal-description"><strong>What's Included:</strong> ${text}</div>`;
}

function createSelect(id, label, options, selectedValue = '') {
  const optionsHTML = options.map(opt =>
    `<option value="${opt}" ${selectedValue === opt ? 'selected' : ''}>${opt}</option>`
  ).join('');
  return `
    <div class="catering-modal-option">
      <label>${label}<span class="catering-required">*</span></label>
      <select id="${id}">
        <option value="">-- Select ${label} --</option>
        ${optionsHTML}
      </select>
    </div>
  `;
}

function createTextarea(id, placeholder, value = '') {
  return `
    <div class="catering-modal-option">
      <label>Age Group & Preferences</label>
      <textarea id="${id}" rows="3" placeholder="${placeholder}" style="width: 100%; padding: 10px; border: 1px solid #c9a227; border-radius: 8px; font-family: inherit;">${value}</textarea>
      <span class="catering-sub-label">We'll customize the box based on your notes</span>
    </div>
  `;
}

function createCheckboxGrid(items, selectedItems = []) {
  const checkboxes = items.map((item, index) => `
    <div style="display: flex; align-items: center; padding: 8px; border-radius: 6px; background: #fffdf7;">
      <input type="checkbox" id="picnicItem${index}" value="${item}" ${selectedItems.includes(item) ? 'checked' : ''} style="width: 18px; height: 18px; margin-right: 8px; cursor: pointer;">
      <label for="picnicItem${index}" style="margin: 0; font-weight: normal; cursor: pointer; flex: 1;">${item}</label>
    </div>
  `).join('');

  return `
    <div class="catering-modal-option">
      <label>Select Items to Include<span class="catering-required">*</span></label>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
        ${checkboxes}
      </div>
      <span class="catering-sub-label">Select at least one item</span>
    </div>
  `;
}

function openCustomizationModal(item, existingData = null) {
  currentCustomizationItem = item;
  document.getElementById('modalTitle').textContent = `Customize: ${item.name}`;

  let modalHTML = '';

  switch (item.id) {
    case 122: // Woori Lunchbox
      modalHTML = createModalDescription('Main dish (your choice) + Japchae + White rice + 3 seasonal side dishes')
                + createSelect('customProtein', 'Main Dish', proteinOptions, existingData?.protein);
      break;

    case 123: // Deluxe Lunchbox
      modalHTML = createModalDescription('Two main dishes (your choice) + Japchae + White rice + 6 seasonal side dishes')
                + createSelect('customProtein', 'First Main Dish', proteinOptions, existingData?.protein)
                + createSelect('customProtein2', 'Second Main Dish', proteinOptions, existingData?.protein2);
      break;

    case 124: // Picnic box
      modalHTML = createModalDescription('Select the items you\'d like in your picnic box')
                + createCheckboxGrid(picnicBoxItems, existingData?.items || []);
      break;

    case 125: // Gimbap Lunchbox
      modalHTML = createModalDescription('One type of Gimbap (your choice) + Japchae, Popcorn Chicken, or Popcorn Tofu (your choice) + Two side dishes')
                + createSelect('customGimbap', 'Gimbap Type', gimbapOptions, existingData?.gimbap)
                + createSelect('customSide', 'Side Selection', gimbapLunchSideOptions, existingData?.side);
      break;

    case 126: // Kids Lunchbox
      modalHTML = createModalDescription('Composed of gimbap, rice balls, fried rice, popcorn chicken, etc., customized according to age group and preference')
                + createTextarea('customProtein', "Please specify age group and any preferences (e.g., 'Ages 5-7, no spicy, loves chicken')...", existingData?.protein || '');
      break;

    case 127: // Fried rice bowl
      modalHTML = createModalDescription('Your choice of fried rice in a bowl')
                + createSelect('customProtein', 'Fried Rice Type', friedRiceOptions, existingData?.protein);
      break;

    case 128: // Rice bowl
      modalHTML = createModalDescription('White rice + Your choice of protein topping')
                + createSelect('customProtein', 'Select Protein', proteinOptions, existingData?.protein);
      break;

    case 129: // Bibimbap bowl
      modalHTML = createModalDescription('Vegetable Bibimbap with assorted Korean vegetables + Your choice of protein (Beef Bulgogi, Spicy Pork Bulgogi, Braised Tofu, or Fried Egg)')
                + createSelect('customProtein', 'Select Protein', [...proteinOptions, 'Fried Egg'], existingData?.protein);
      break;

    case 130: // Bibimbap bar
      modalHTML = createModalDescription('White & purple rice + 6 assorted Korean vegetables + Your choice of protein + House-made sauces')
                + createSelect('customProtein', 'Select Protein', proteinOptions, existingData?.protein);
      break;

    default:
      modalHTML = createSelect('customProtein', 'Select Protein', proteinOptions, existingData?.protein);
      break;
  }

  if (item.requiresQuantity) {
    modalHTML += `
      <div class="catering-modal-note">
        <strong>Note:</strong> Minimum 5 of the same selection required. We'll determine the exact quantity based on your guest count.
      </div>
    `;
  }

  modalHTML += `
    <div class="catering-modal-option">
      <label>Special Notes (Optional)</label>
      <textarea id="customNotes" rows="2" placeholder="Any special requests or dietary notes..." style="width: 100%; padding: 10px; border: 1px solid #c9a227; border-radius: 8px; font-family: inherit;">${existingData?.notes || ''}</textarea>
    </div>
  `;

  document.getElementById('modalBody').innerHTML = modalHTML;

  const addBtn = document.getElementById('modalAddBtn');
  addBtn.textContent = existingData ? 'Update Selection' : 'Add to Selection';

  document.getElementById('customModal').classList.add('active');
}

function closeModal() {
  document.getElementById('customModal').classList.remove('active');
  currentCustomizationItem = null;
  editingCartItemId = null;
}

function closeModalOnOverlay(event) {
  if (event.target === document.getElementById('customModal')) {
    closeModal();
  }
}

function editCartItem(cartItemId) {
  const item = customizedCart.find((i) => i.id === cartItemId);
  if (!item) return;

  const menuItem = cateringMenuItems.find((m) => m.id === item.menuItemId);
  if (!menuItem) return;

  editingCartItemId = cartItemId;

  openCustomizationModal(menuItem, item);
}

function getElementValue(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function addToCart() {
  if (!currentCustomizationItem) return;

  const itemId = currentCustomizationItem.id;
  const cartItem = {
    id: editingCartItemId || Date.now(),
    menuItemId: itemId,
    name: currentCustomizationItem.name,
    requiresQuantity: currentCustomizationItem.requiresQuantity,
  };

  // Validate and populate cart item based on type
  switch (itemId) {
    case 123: // Deluxe Lunchbox
      const protein1 = getElementValue('customProtein');
      const protein2 = getElementValue('customProtein2');
      if (!protein1 || !protein2) return alert('Please select both main dishes');
      cartItem.protein = protein1;
      cartItem.protein2 = protein2;
      break;

    case 124: // Picnic box
      const selectedItems = picnicBoxItems.filter((_, index) =>
        document.getElementById(`picnicItem${index}`)?.checked
      );
      if (selectedItems.length === 0) return alert('Please select at least one item for the picnic box');
      cartItem.items = selectedItems;
      break;

    case 125: // Gimbap Lunchbox
      const gimbap = getElementValue('customGimbap');
      const side = getElementValue('customSide');
      if (!gimbap || !side) return alert('Please select gimbap type and side');
      cartItem.gimbap = gimbap;
      cartItem.side = side;
      break;

    case 126: // Kids Lunchbox
      const preferences = getElementValue('customProtein');
      if (!preferences) return alert('Please provide your preferences or age group information');
      cartItem.protein = preferences;
      break;

    default:
      const protein = getElementValue('customProtein');
      if (!protein) return alert('Please make a selection');
      cartItem.protein = protein;
      break;
  }

  const notes = getElementValue('customNotes');
  if (notes) cartItem.notes = notes;

  // Replace if editing, otherwise add new
  if (editingCartItemId) {
    const index = customizedCart.findIndex((item) => item.id === editingCartItemId);
    if (index > -1) customizedCart.splice(index, 1);
  }

  customizedCart.push(cartItem);
  renderCart();
  closeModal();
  saveToLocalStorage();
}

// ========================================
// CART FUNCTIONS
// ========================================

function removeFromCart(cartItemId) {
  const index = customizedCart.findIndex((item) => item.id === cartItemId);
  if (index > -1) {
    customizedCart.splice(index, 1);
    renderCart();
    saveToLocalStorage();
  }
}

function removeRegularItem(itemId) {
  selectedMenuItems.delete(itemId);
  renderMenu(
    document.getElementById('catFilter').value,
    document.getElementById('menuSearch').value,
  );
  renderCart();
  saveToLocalStorage();
}

function clearAllSelections() {
  if (confirm('Are you sure you want to clear all selections?')) {
    customizedCart.length = 0;
    selectedMenuItems.clear();
    renderMenu(
      document.getElementById('catFilter').value,
      document.getElementById('menuSearch').value,
    );
    renderCart();
    saveToLocalStorage();
  }
}

function renderCart() {
  const cartContainer = document.getElementById('customCart');
  const cartItems = document.getElementById('cartItems');

  if (!cartContainer || !cartItems) return;

  const totalItems = selectedMenuItems.size + customizedCart.length;

  if (totalItems === 0) {
    cartContainer.classList.remove('has-items');
    return;
  }

  cartContainer.classList.add('has-items');

  let html = '';

  if (selectedMenuItems.size > 0) {
    Array.from(selectedMenuItems).forEach((itemId) => {
      const item = cateringMenuItems.find((i) => i.id === itemId);
      if (item) {
        html += `
          <div class="catering-cart-item">
            <div class="catering-cart-item-details">
              <div class="catering-cart-item-name">
                <span class="catering-cart-item-checkmark">✓</span>${item.name}
              </div>
              ${item.desc ? `<div class="catering-cart-item-options">${item.desc}</div>` : ''}
            </div>
            <button type="button" class="catering-cart-item-remove" onclick="removeRegularItem(${item.id})">×</button>
          </div>
        `;
      }
    });
  }

  if (customizedCart.length > 0) {
    customizedCart.forEach((item) => {
      let customDetails = '';

      if (item.protein2) {
        customDetails = `Main 1: ${item.protein}<br>Main 2: ${item.protein2}`;
      } else if (item.items) {
        customDetails = `Items: ${item.items.join(', ')}`;
      } else if (item.gimbap) {
        customDetails = `Gimbap: ${item.gimbap}<br>Side: ${item.side}`;
      } else if (item.protein) {
        let label = 'Protein';
        if (item.menuItemId === 127) {
          label = 'Type';
        } else if (item.menuItemId === 126) {
          label = 'Preferences';
        }
        customDetails = `${label}: ${item.protein}`;
      }

      if (item.notes) {
        customDetails += `<br><em>Notes: ${item.notes}</em>`;
      }

      if (item.requiresQuantity) {
        customDetails += `<br><em>Min. 5 per selection - exact quantity to be determined</em>`;
      }

      html += `
        <div class="catering-cart-item">
          <div class="catering-cart-item-details">
            <div class="catering-cart-item-name">
              <span class="catering-cart-item-checkmark">✓</span>${item.name}
            </div>
            <div class="catering-cart-item-options">${customDetails}</div>
          </div>
          <div style="display: flex; gap: 5px;">
            <button type="button" class="catering-cart-item-remove" onclick="editCartItem(${item.id})" title="Edit" style="background: none; border: none; color: #a67c00; font-size: 18px; cursor: pointer; padding: 0 8px;">✏️</button>
            <button type="button" class="catering-cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">×</button>
          </div>
        </div>
      `;
    });
  }

  cartItems.innerHTML = html;
}

// ========================================
// FORM SUBMISSION
// ========================================

function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateCurrentStep()) {
    return;
  }

  const submitBtn = document.getElementById('submitFormBtn');
  submitBtn.disabled = true;
  submitBtn.classList.add('submitting');
  submitBtn.textContent = 'Submitting...';

  const formData = new FormData(document.getElementById('cateringFormMain'));

  const allItems = [];

  if (selectedMenuItems.size > 0) {
    const regularItems = Array.from(selectedMenuItems)
      .map((id) => cateringMenuItems.find((i) => i.id === id).name);
    allItems.push(...regularItems);
  }

  if (customizedCart.length > 0) {
    const customizedItems = customizedCart.map((item) => {
      let details = '';

      if (item.protein2) {
        details = `Main 1: ${item.protein}, Main 2: ${item.protein2}`;
      } else if (item.items) {
        details = `Items: ${item.items.join(', ')}`;
      } else if (item.gimbap) {
        details = `${item.gimbap} + ${item.side}`;
      } else if (item.protein) {
        details = item.protein;
      }

      let str = `${item.name} (${details})`;

      if (item.notes) {
        str += ` [Notes: ${item.notes}]`;
      }

      if (item.requiresQuantity) {
        str += ` - Min 5 per selection`;
      }

      return str;
    });
    allItems.push(...customizedItems);
  }

  const menuItemsStr = allItems.length > 0
    ? allItems.join(', ')
    : 'No items selected yet - customer would like recommendations';

  const data = {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    eventDate: formData.get('eventDate'),
    guestCount: formData.get('guestCount'),
    location: formData.get('location'),
    cateringStyle: formData.get('cateringStyle'),
    serviceOption: formData.get('serviceOption'),
    dietary: formData.getAll('dietary[]').join(', '),
    additionalInfo: formData.get('additionalInfo'),
    menuItems: menuItemsStr,
  };

  fetch(
    'https://script.google.com/macros/s/AKfycbyHPEMtEt5AJwCbA5oo68zkdBXx7O4xmp4mrVs2_L62t2J8p1ek1wl306sQO3gUUghzHg/exec',
    {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    },
  )
    .then(() => {
      showSuccess();
    })
    .catch((error) => {
      console.error('Error:', error);
      showSuccess();
    });
}

function showSuccess() {
  const successMsg = document.getElementById('successMsg');
  successMsg.style.display = 'block';
  document.getElementById('cateringFormMain').style.display = 'none';
  selectedMenuItems.clear();
  customizedCart.length = 0;
  renderCart();
  clearLocalStorage();

  setTimeout(() => {
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

// ========================================
// NOTIFICATION BANNER
// ========================================

const BANNER_MESSAGE =
  'All weekends in August are currently fully booked for catering. Weekdays are still available! Thank you for your support!';
const SHOW_BANNER = true;

function showBanner() {
  if (SHOW_BANNER && BANNER_MESSAGE.trim() !== '') {
    document.getElementById('notificationMessage').textContent = BANNER_MESSAGE;
    document.getElementById('notificationBanner').classList.add('show');
  }
}

function closeBanner() {
  document.getElementById('notificationBanner').classList.remove('show');
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // Load saved data from localStorage
  loadFromLocalStorage();

  // Category filter
  const catFilter = document.getElementById('catFilter');
  if (catFilter) {
    catFilter.addEventListener('change', (e) => {
      renderMenu(e.target.value, document.getElementById('menuSearch').value);
    });
  }

  // Search
  const menuSearch = document.getElementById('menuSearch');
  if (menuSearch) {
    menuSearch.addEventListener('input', (e) => {
      const searchValue = e.target.value;
      if (searchValue) {
        document.getElementById('catFilter').value = 'all';
      }
      renderMenu('all', searchValue);
    });
  }

  // Form submission
  const form = document.getElementById('cateringFormMain');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);

    // Save form data on input changes
    form.addEventListener('input', saveToLocalStorage);
    form.addEventListener('change', saveToLocalStorage);
  }

  // Initialize
  renderMenu('popular');
  renderCart();
  showStep(currentStep);
  showBanner();
});
