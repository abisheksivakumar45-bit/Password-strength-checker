const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggle-btn');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');
const requirementsList = document.getElementById('requirements');

const eyeOpen = toggleBtn.querySelector('.eye-open');
const eyeClosed = toggleBtn.querySelector('.eye-closed');

const rules = {
  length: (pw) => pw.length >= 8,
  uppercase: (pw) => /[A-Z]/.test(pw),
  lowercase: (pw) => /[a-z]/.test(pw),
  number: (pw) => /[0-9]/.test(pw),
  special: (pw) => /[^A-Za-z0-9]/.test(pw),
};

function getStrength(metCount) {
  if (metCount <= 2) return 'weak';
  if (metCount <= 4) return 'medium';
  return 'strong';
}

function getStrengthLabel(strength) {
  const labels = { weak: 'Weak', medium: 'Medium', strong: 'Strong' };
  return labels[strength];
}

function updateUI() {
  const password = passwordInput.value;
  let metCount = 0;

  Object.entries(rules).forEach(([rule, test]) => {
    const item = requirementsList.querySelector(`[data-rule="${rule}"]`);
    const met = test(password);

    if (met) {
      metCount++;
      item.classList.add('met');
    } else {
      item.classList.remove('met');
    }
  });

  const strength = password.length === 0 ? null : getStrength(metCount);

  strengthBar.className = 'strength-bar';
  strengthText.className = 'strength-text';

  if (strength) {
    strengthBar.classList.add(strength);
    strengthText.classList.add(strength);
    strengthText.textContent = getStrengthLabel(strength);
  } else {
    strengthText.textContent = '—';
  }
}

toggleBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';

  passwordInput.type = isHidden ? 'text' : 'password';
  eyeOpen.classList.toggle('hidden', isHidden);
  eyeClosed.classList.toggle('hidden', !isHidden);
  toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});

passwordInput.addEventListener('input', updateUI);
