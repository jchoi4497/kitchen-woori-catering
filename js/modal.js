// Kitchen Woori Catering - Modal Management

// Modal template helpers
function createModalDescription(text) {
  return `<div class="catering-modal-description"><strong>What's Included:</strong> ${escapeHtml(text)}</div>`;
}

function createSelect(id, label, options, selectedValue = '') {
  const optionsHTML = options.map(opt =>
    `<option value="${escapeHtml(opt)}" ${selectedValue === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`
  ).join('');
  return `
    <div class="catering-modal-option">
      <label>${escapeHtml(label)}<span class="catering-required">*</span></label>
      <select id="${id}">
        <option value="">-- Select ${escapeHtml(label)} --</option>
        ${optionsHTML}
      </select>
    </div>
  `;
}

function createTextarea(id, placeholder, value = '') {
  return `
    <div class="catering-modal-option">
      <label>Age Group & Preferences</label>
      <textarea id="${id}" rows="3" placeholder="${escapeHtml(placeholder)}" style="width: 100%; padding: 10px; border: 1px solid #c9a227; border-radius: 8px; font-family: inherit;">${escapeHtml(value)}</textarea>
      <span class="catering-sub-label">We'll customize the box based on your notes</span>
    </div>
  `;
}

function createCheckboxGrid(items, selectedItems = []) {
  const checkboxes = items.map((item, index) => `
    <div style="display: flex; align-items: center; padding: 8px; border-radius: 6px; background: #fffdf7;">
      <input type="checkbox" id="picnicItem${index}" value="${escapeHtml(item)}" ${selectedItems.includes(item) ? 'checked' : ''} style="width: 18px; height: 18px; margin-right: 8px; cursor: pointer;">
      <label for="picnicItem${index}" style="margin: 0; font-weight: normal; cursor: pointer; flex: 1;">${escapeHtml(item)}</label>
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

// Modal configuration map for cleaner switch statement
const MODAL_CONFIGS = {
  122: (data) => createModalDescription('Main dish (your choice) + Japchae + White rice + 3 seasonal side dishes')
                 + createSelect('customProtein', 'Main Dish', proteinOptions, data?.protein),
  123: (data) => createModalDescription('Two main dishes (your choice) + Japchae + White rice + 6 seasonal side dishes')
                 + createSelect('customProtein', 'First Main Dish', proteinOptions, data?.protein)
                 + createSelect('customProtein2', 'Second Main Dish', proteinOptions, data?.protein2),
  124: (data) => `<div class="catering-modal-description">
                   <strong>About Picnic Box:</strong><br>
                   Our Picnic Box can include items such as yubu pockets, gimbap, popcorn chicken, sandwiches, rice balls, fried shrimp, and other assorted items.<br><br>
                   <strong>Note:</strong> This item is customizable based on your preferences and dietary needs. After submitting your inquiry, we will contact you via email to discuss exactly what you'd like included in your picnic boxes.
                 </div>`,
  125: (data) => createModalDescription('One type of Gimbap (your choice) + Japchae, Popcorn Chicken, or Popcorn Tofu (your choice) + Two side dishes')
                 + createSelect('customGimbap', 'Gimbap Type', gimbapOptions, data?.gimbap)
                 + createSelect('customSide', 'Side Selection', gimbapLunchSideOptions, data?.side),
  126: (data) => createModalDescription('Composed of gimbap, rice balls, fried rice, popcorn chicken, etc., customized according to age group and preference')
                 + createTextarea('customProtein', "Please specify age group and any preferences (e.g., 'Ages 5-7, no spicy, loves chicken')...", data?.protein || ''),
  127: (data) => createModalDescription('Your choice of fried rice in a bowl')
                 + createSelect('customProtein', 'Fried Rice Type', friedRiceOptions, data?.protein),
  128: (data) => createModalDescription('White rice + Your choice of protein topping')
                 + createSelect('customProtein', 'Select Protein', proteinOptions, data?.protein),
  129: (data) => createModalDescription('Vegetable Bibimbap with assorted Korean vegetables + Your choice of protein (Beef Bulgogi, Spicy Pork Bulgogi, Braised Tofu, or Fried Egg)')
                 + createSelect('customProtein', 'Select Protein', [...proteinOptions, 'Fried Egg'], data?.protein),
  130: (data) => createModalDescription('White & purple rice + 6 assorted Korean vegetables + Your choice of protein + House-made sauces')
                 + createSelect('customProtein', 'Select Protein', proteinOptions, data?.protein),
};

function openCustomizationModal(item, existingData = null) {
  currentCustomizationItem = item;
  document.getElementById('modalTitle').textContent = `Customize: ${item.name}`;

  const configFn = MODAL_CONFIGS[item.id];
  let modalHTML = configFn ? configFn(existingData) : createSelect('customProtein', 'Select Protein', proteinOptions, existingData?.protein);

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
      <textarea id="customNotes" rows="2" placeholder="Any special requests or dietary notes..." style="width: 100%; padding: 10px; border: 1px solid #c9a227; border-radius: 8px; font-family: inherit;">${escapeHtml(existingData?.notes || '')}</textarea>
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
    case 123:
      const protein1 = getElementValue('customProtein');
      const protein2 = getElementValue('customProtein2');
      if (!protein1 || !protein2) return alert('Please select both main dishes');
      cartItem.protein = protein1;
      cartItem.protein2 = protein2;
      break;

    case 124:
      // No validation needed - will discuss details via email
      cartItem.protein = 'To be discussed via email';
      break;

    case 125:
      const gimbap = getElementValue('customGimbap');
      const side = getElementValue('customSide');
      if (!gimbap || !side) return alert('Please select gimbap type and side');
      cartItem.gimbap = gimbap;
      cartItem.side = side;
      break;

    case 126:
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

  if (editingCartItemId) {
    const index = customizedCart.findIndex((item) => item.id === editingCartItemId);
    if (index > -1) customizedCart.splice(index, 1);
  }

  customizedCart.push(cartItem);
  renderCart();
  closeModal();
  saveToLocalStorage();
}
