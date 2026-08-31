// Form Handler Script
const selectedItems = new Set();

// Initialize the form
function initForm() {
    renderProducts();
    setupEventListeners();
}

// Render product cards
function renderProducts(filter = 'all', searchTerm = '') {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    let filteredItems = menuItems;

    // Apply category filter
    if (filter !== 'all') {
        filteredItems = filteredItems.filter(item => item.category.includes(filter));
    }

    // Apply search filter
    if (searchTerm) {
        filteredItems = filteredItems.filter(item =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Sort by category for better organization
    filteredItems.sort((a, b) => {
        if (a.category[0] === b.category[0]) {
            return a.name.localeCompare(b.name);
        }
        return a.category[0].localeCompare(b.category[0]);
    });

    if (filteredItems.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">No items found matching your search.</p>';
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = `product-card ${selectedItems.has(item.id) ? 'selected' : ''}`;
        card.dataset.itemId = item.id;

        const categoryLabel = item.category[0].charAt(0).toUpperCase() + item.category[0].slice(1);

        card.innerHTML = `
            <div class="product-name">${item.name}</div>
            ${item.description ? `<div class="product-description">${item.description}</div>` : ''}
            <div class="category-badge">${categoryLabel}</div>
        `;

        card.addEventListener('click', () => toggleItem(item.id));
        grid.appendChild(card);
    });
}

// Toggle item selection
function toggleItem(itemId) {
    if (selectedItems.has(itemId)) {
        selectedItems.delete(itemId);
    } else {
        selectedItems.add(itemId);
    }

    // Re-render with current filters
    renderProducts(
        document.getElementById('categoryFilter').value,
        document.getElementById('menuSearch').value
    );

    // Clear menu error if items are selected
    if (selectedItems.size > 0) {
        document.getElementById('menuError').style.display = 'none';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Category filter
    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        renderProducts(e.target.value, document.getElementById('menuSearch').value);
    });

    // Search
    document.getElementById('menuSearch').addEventListener('input', (e) => {
        renderProducts(document.getElementById('categoryFilter').value, e.target.value);
    });

    // Form submission
    document.getElementById('cateringForm').addEventListener('submit', handleSubmit);

    // Real-time validation
    const requiredInputs = document.querySelectorAll('[required]');
    requiredInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        input.addEventListener('input', () => {
            if (input.closest('.form-group').classList.contains('error')) {
                validateField(input);
            }
        });
    });
}

// Validate individual field
function validateField(field) {
    const formGroup = field.closest('.form-group');

    if (field.type === 'email') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(field.value)) {
            formGroup.classList.add('error');
            return false;
        }
    } else if (field.type === 'checkbox' || field.type === 'radio') {
        const name = field.name;
        const checked = document.querySelectorAll(`input[name="${name}"]:checked`);
        if (checked.length === 0) {
            formGroup.classList.add('error');
            return false;
        }
    } else if (!field.value.trim()) {
        formGroup.classList.add('error');
        return false;
    }

    formGroup.classList.remove('error');
    return true;
}

// Handle form submission
function handleSubmit(e) {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });

    let isValid = true;

    // Validate all required fields
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    // Validate radio groups
    const cateringStyle = document.querySelector('input[name="cateringStyle"]:checked');
    if (!cateringStyle) {
        document.querySelector('input[name="cateringStyle"]').closest('.form-group').classList.add('error');
        isValid = false;
    }

    const serviceOption = document.querySelector('input[name="serviceOption"]:checked');
    if (!serviceOption) {
        document.querySelector('input[name="serviceOption"]').closest('.form-group').classList.add('error');
        isValid = false;
    }

    // Validate at least one dietary requirement is checked
    const dietaryChecked = document.querySelectorAll('input[name="dietaryReq[]"]:checked');
    if (dietaryChecked.length === 0) {
        document.querySelector('input[name="dietaryReq[]"]').closest('.form-group').classList.add('error');
        isValid = false;
    }

    // Validate at least one menu item is selected
    if (selectedItems.size === 0) {
        document.getElementById('menuError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('menuError').style.display = 'none';
    }

    if (!isValid) {
        // Scroll to first error
        const firstError = document.querySelector('.form-group.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    // Collect form data
    const formData = new FormData(e.target);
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
        dietaryRequirements: formData.getAll('dietaryReq[]'),
        otherDietary: formData.get('otherDietary'),
        additionalInfo: formData.get('additionalInfo'),
        selectedMenuItems: Array.from(selectedItems).map(id => {
            const item = menuItems.find(item => item.id === id);
            return item ? item.name : '';
        }).filter(name => name)
    };

    console.log('Form Data:', data);

    // Submit the form - Choose one of these options:

    // OPTION 1: Send to your own backend endpoint
    /*
    fetch('/api/catering-inquiry', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        console.log('Success:', result);
        showSuccessMessage();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error submitting your inquiry. Please try again or contact us directly.');
    });
    */

    // OPTION 2: Use Formspree (Free email form service)
    // Sign up at https://formspree.io and replace YOUR_FORM_ID with your actual form ID
    /*
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (response.ok) {
            showSuccessMessage();
        } else {
            throw new Error('Form submission failed');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error submitting your inquiry. Please try again.');
    });
    */

    // OPTION 3: Send email directly (requires mailto: link - basic option)
    // This opens the user's email client
    /*
    const subject = encodeURIComponent(`Catering Inquiry - ${data.firstName} ${data.lastName}`);
    const body = encodeURIComponent(`
Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}
Event Date: ${data.eventDate}
Guest Count: ${data.guestCount}
Location: ${data.location}

Catering Style: ${data.cateringStyle}
Service Option: ${data.serviceOption}

Dietary Requirements: ${data.dietaryRequirements.join(', ')}
Other Dietary: ${data.otherDietary}

Selected Menu Items:
${data.selectedMenuItems.join('\n')}

Additional Information:
${data.additionalInfo}
    `);
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
    showSuccessMessage();
    */

    // For demo purposes, just show success message
    showSuccessMessage();
}

// Show success message and reset form
function showSuccessMessage() {
    document.getElementById('successMessage').style.display = 'block';
    document.getElementById('cateringForm').reset();
    selectedItems.clear();
    renderProducts();

    // Scroll to top to show success message
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    // Hide success message after 10 seconds
    setTimeout(() => {
        document.getElementById('successMessage').style.display = 'none';
    }, 10000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initForm);
