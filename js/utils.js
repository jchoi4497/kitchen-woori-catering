// Kitchen Woori Catering - Utility Functions

// Get element value safely
function getElementValue(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

// Debounce function for performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Smooth scroll to element
function scrollToElement(element, options = { behavior: 'smooth', block: 'center' }) {
  if (element) {
    element.scrollIntoView(options);
  }
}
