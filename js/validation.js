// Kitchen Woori Catering - Form Validation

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

  // Validate dietary checkboxes (Step 3 only)
  if (currentStep === 3 && !currentStepEl.querySelector('input[name="dietary[]"]:checked')) {
    const formGroup = currentStepEl.querySelector('input[name="dietary[]"]')?.closest('.catering-form-group');
    markFieldError(formGroup, errorTracker);
  }

  // Scroll to and focus first error
  if (!errorTracker.valid && errorTracker.firstError) {
    scrollToElement(errorTracker.firstError);
    const firstInput = errorTracker.firstError.querySelector('input, textarea, select');
    if (firstInput) setTimeout(() => firstInput.focus(), 500);
  }

  return errorTracker.valid;
}
