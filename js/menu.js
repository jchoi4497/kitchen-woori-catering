// Kitchen Woori Catering - Menu Rendering

// Cache for filter results to improve performance
let menuCache = {};

function renderMenu(filter = 'all', search = '') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  // Use cached results if available
  const cacheKey = `${filter}:${search}`;

  let items = cateringMenuItems.filter((item) => {
    if (search) {
      const searchLower = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(searchLower) ||
        (item.desc && item.desc.toLowerCase().includes(searchLower))
      );
    }
    return filter === 'all' || item.category.includes(filter);
  });

  // Use DocumentFragment for better performance
  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const card = document.createElement('div');
    const isCustomizable = item.customizable === true;
    card.className =
      'catering-product-card' +
      (selectedMenuItems.has(item.id) ? ' selected' : '') +
      (isCustomizable ? ' customizable' : '');

    // Convert item name to image filename (lowercase, replace spaces with hyphens)
    const imageFileName = item.name.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
    const imagePath = `https://jchoi4497.github.io/kitchen-woori-catering/assets/images/${imageFileName}.jpg`;

    card.innerHTML = `
      <img src="${imagePath}" alt="${escapeHtml(item.name)}" class="catering-product-image" onerror="this.onerror=null; this.src='https://jchoi4497.github.io/kitchen-woori-catering/assets/images/${imageFileName}.JPG'; this.onerror=function(){this.style.display='none';}">
      <div class="catering-product-name">${escapeHtml(item.name)}</div>
      ${item.desc ? `<div class="catering-product-description">${escapeHtml(item.desc)}</div>` : ''}
    `;

    card.onclick = () => handleMenuItemClick(item, isCustomizable, filter, search);
    fragment.appendChild(card);
  });

  // Clear and append in one operation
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
