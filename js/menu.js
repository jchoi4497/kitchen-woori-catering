// Kitchen Woori Catering - Menu Rendering

// Use relative path so it works both locally and on GitHub Pages
const IMAGE_BASE_URL = './assets/images';

function renderMenu(filter = 'all', search = '') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const items = cateringMenuItems.filter((item) => {
    if (search) {
      const searchLower = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(searchLower) ||
        (item.desc && item.desc.toLowerCase().includes(searchLower))
      );
    }
    return filter === 'all' || item.category.includes(filter);
  });

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const card = document.createElement('div');
    const isCustomizable = item.customizable === true;
    card.className =
      'catering-product-card' +
      (selectedMenuItems.has(item.id) ? ' selected' : '') +
      (isCustomizable ? ' customizable' : '');

    const imageFileName = item.name.toLowerCase().replace(/\s+/g, '-').replace(/[()\/]/g, '');
    const imageUrl = `${IMAGE_BASE_URL}/${imageFileName}`;

    card.innerHTML = `
      <img src="${imageUrl}.jpg" alt="${escapeHtml(item.name)}" class="catering-product-image" onerror="this.src='${imageUrl}.JPG'; this.onerror=()=>this.style.display='none'">
      <div class="catering-product-name">${escapeHtml(item.name)}</div>
      ${item.desc ? `<div class="catering-product-description">${escapeHtml(item.desc)}</div>` : ''}
    `;

    card.onclick = () => handleMenuItemClick(item, isCustomizable, filter, search);
    fragment.appendChild(card);
  });

  grid.innerHTML = '';
  grid.appendChild(fragment);
}

function handleMenuItemClick(item, isCustomizable, filter, search) {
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
}
