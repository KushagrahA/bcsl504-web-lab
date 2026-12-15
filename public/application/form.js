const form = document.querySelector('form');
const fields = form.querySelectorAll('.field input, .field select, .field textarea');

function showError(field) {
  const error = document.getElementById(field.id + '-error');
  const message = field.validationMessage;
  error.textContent = message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

form.addEventListener('invalid', event => showError(event.target), true);

$(fields).on('input change', function () {
  if (this.id === 'reason') $('#count').text(this.value.length + ' / 500 characters');
  if (this.required && this.value && !this.value.trim()) {
    this.setCustomValidity('Enter some text to continue.');
  } else {
    this.setCustomValidity('');
  }
  if (this.hasAttribute('aria-invalid')) showError(this);
});
