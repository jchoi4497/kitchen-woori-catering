// Kitchen Woori Catering - Form Submission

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
        // Kids Lunchbox (ID 126) needs "Age:" prefix
        if (item.menuItemId === 126) {
          details = `Age: ${item.protein}`;
        } else {
          details = item.protein;
        }
      }

      let str = `${item.name} (${details})`;

      if (item.notes) {
        str += ` [Notes: ${item.notes}]`;
      }

      return str;
    });
    allItems.push(...customizedItems);
  }

  const menuItemsStr = allItems.length > 0
    ? allItems.join(' ||| ')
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
    'https://script.google.com/macros/s/AKfycbwzEMat7vcIyIfyMZ1wltC99fazLpR7P6RJFIFpdW4LsBTz5acPFRSGLr1UOGQVriZUYw/exec',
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
