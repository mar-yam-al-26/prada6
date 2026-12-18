// Maison Rosé - main.js
// Three small features: 1) mobile menu  2) lookbook gallery  3) contact form validation

// ---------- 1) Mobile menu (open / close) ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');          // add or remove the "open" class
    toggle.setAttribute('aria-expanded', String(isOpen)); // tell screen readers the state
  });
}

// ---------- 2) Lookbook gallery (home page only) ----------
const mainImage = document.getElementById('look-main');
const thumbButtons = document.querySelectorAll('.thumbs button');

thumbButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    mainImage.src = button.dataset.src;   // read data-src from the HTML
    mainImage.alt = button.dataset.alt;   // keep the alt text correct
    thumbButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    button.setAttribute('aria-pressed', 'true');
  });
});

// ---------- 3) Contact form validation (contact page only) ----------
const form = document.getElementById('contact-form');

if (form) {
  const success = document.getElementById('form-success');

  // show or clear an error message under a field
  function setError(field, message) {
    document.getElementById(field.id + '-error').textContent = message;
    field.classList.toggle('invalid', message !== '');
  }

  // check one field and return true if it is valid
  function checkField(field) {
    const value = field.value.trim();
    if (value === '') {
      setError(field, 'Please fill in this field.');
      return false;
    }
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(field, 'Enter a valid email, for example name@mail.com.');
      return false;
    }
    if (field.id === 'message' && value.length < 10) {
      setError(field, 'Your message should be at least 10 characters.');
      return false;
    }
    setError(field, '');
    return true;
  }

  const fields = form.querySelectorAll('input, textarea');

  // check each field when the user leaves it
  fields.forEach(function (field) {
    field.addEventListener('blur', function () { checkField(field); });
  });

  // check everything when the form is sent
  form.addEventListener('submit', function (event) {
    event.preventDefault();                    // stop the page from reloading
    let allValid = true;
    fields.forEach(function (field) {
      if (!checkField(field)) { allValid = false; }
    });
    if (allValid) {
      success.hidden = false;                  // show the thank-you message
      form.reset();
    } else {
      success.hidden = true;
    }
  });
}
