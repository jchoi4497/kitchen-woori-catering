// Kitchen Woori Catering - Cart Management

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

  // Use DocumentFragment for performance
  const fragment = document.createDocumentFragment();
  const tempDiv = document.createElement('div');

  if (selectedMenuItems.size > 0) {
    Array.from(selectedMenuItems).forEach((itemId) => {
      const item = cateringMenuItems.find((i) => i.id === itemId);
      if (item) {
        tempDiv.innerHTML = `
          <div class="catering-cart-item">
            <div class="catering-cart-item-details">
              <div class="catering-cart-item-name">
                <span class="catering-cart-item-checkmark">✓</span>${escapeHtml(item.name)}
              </div>
              ${item.desc ? `<div class="catering-cart-item-options">${escapeHtml(item.desc)}</div>` : ''}
            </div>
            <button type="button" class="catering-cart-item-remove" onclick="removeRegularItem(${item.id})">×</button>
          </div>
        `;
        fragment.appendChild(tempDiv.firstElementChild);
      }
    });
  }

  if (customizedCart.length > 0) {
    customizedCart.forEach((item) => {
      let customDetails = getCartItemDetails(item);

      tempDiv.innerHTML = `
        <div class="catering-cart-item">
          <div class="catering-cart-item-details">
            <div class="catering-cart-item-name">
              <span class="catering-cart-item-checkmark">✓</span>${escapeHtml(item.name)}
            </div>
            <div class="catering-cart-item-options">${customDetails}</div>
          </div>
          <div style="display: flex; gap: 5px;">
            <button type="button" class="catering-cart-item-remove" onclick="editCartItem(${item.id})" title="Edit" style="background: none; border: none; color: #a67c00; font-size: 18px; cursor: pointer; padding: 0 8px;">✏️</button>
            <button type="button" class="catering-cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">×</button>
          </div>
        </div>
      `;
      fragment.appendChild(tempDiv.firstElementChild);
    });
  }

  cartItems.innerHTML = '';
  cartItems.appendChild(fragment);
}

function getCartItemDetails(item) {
  let customDetails = '';

  if (item.protein2) {
    customDetails = `Main 1: ${escapeHtml(item.protein)}<br>Main 2: ${escapeHtml(item.protein2)}`;
  } else if (item.items) {
    customDetails = `Items: ${item.items.map(escapeHtml).join(', ')}`;
  } else if (item.gimbap) {
    customDetails = `Gimbap: ${escapeHtml(item.gimbap)}<br>Side: ${escapeHtml(item.side)}`;
  } else if (item.protein) {
    let label = 'Protein';
    if (item.menuItemId === 127) label = 'Type';
    else if (item.menuItemId === 126) label = 'Preferences';
    else if (item.menuItemId === 124) label = 'Details';
    customDetails = `${label}: ${escapeHtml(item.protein)}`;
  }

  if (item.notes) {
    customDetails += `<br><em>Notes: ${escapeHtml(item.notes)}</em>`;
  }

  if (item.requiresQuantity) {
    customDetails += `<br><em>Min. 5 per selection - exact quantity to be determined</em>`;
  }

  return customDetails;
}
