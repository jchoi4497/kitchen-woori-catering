// Kitchen Woori Catering - Navigation & Steps

function startInquiry() {
  const welcomeScreen = document.getElementById('welcomeScreen');
  const formHeader = document.getElementById('formHeader');
  const formMain = document.getElementById('cateringFormMain');
  const progressBar = document.querySelector('.progress-container');

  welcomeScreen.style.opacity = '0';
  welcomeScreen.style.transition = 'opacity 0.3s ease';

  setTimeout(() => {
    welcomeScreen.style.display = 'none';
    formHeader.style.display = 'block';
    formMain.style.display = 'block';
    progressBar.style.display = 'block';

    setTimeout(() => {
      formHeader.style.animation = 'fadeIn 0.5s ease';
      formMain.style.animation = 'fadeIn 0.5s ease';
    }, 50);
  }, 300);
}

function showStep(stepNumber, shouldScroll = false) {
  document.querySelectorAll('.form-step').forEach(step => {
    step.classList.remove('active');
  });

  const currentStepEl = document.getElementById(`step-${stepNumber}`);
  if (currentStepEl) {
    currentStepEl.classList.add('active');
  }

  const progress = (stepNumber / totalSteps) * 100;
  document.getElementById('progressFill').style.width = `${progress}%`;
  document.getElementById('progressText').textContent = `Step ${stepNumber} of ${totalSteps}`;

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

  // Only scroll when user is actively navigating between steps
  if (shouldScroll) {
    const formMain = document.getElementById('cateringFormMain');
    if (formMain && formMain.style.display !== 'none') {
      document.querySelector('.catering-form-wrapper').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  saveToLocalStorage();
}

function nextStep() {
  if (validateCurrentStep()) {
    currentStep++;
    if (currentStep > totalSteps) currentStep = totalSteps;
    showStep(currentStep, true);
  }
}

function prevStep() {
  currentStep--;
  if (currentStep < 1) currentStep = 1;
  showStep(currentStep, true);
}

function showBanner() {
  if (SHOW_BANNER && BANNER_MESSAGE.trim() !== '') {
    document.getElementById('notificationMessage').textContent = BANNER_MESSAGE;
    document.getElementById('notificationBanner').classList.add('show');
  }
}

function closeBanner() {
  document.getElementById('notificationBanner').classList.remove('show');
}
