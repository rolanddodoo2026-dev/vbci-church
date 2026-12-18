// VBCI - site scripts
var switchBtn = document.querySelector('#theme-switch');
var html = document.documentElement;
var savedTheme = localStorage.getItem('theme');

function applyTheme(theme) {
  if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    switchBtn.textContent = '☀️';
  } else {
    html.removeAttribute('data-theme');
    switchBtn.textContent = '🌙';
  }
}

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme('light');
}

switchBtn.addEventListener('click', function () {
  var current = html.getAttribute('data-theme');
  if (current === 'dark') {
    localStorage.setItem('theme', 'light');
    applyTheme('light');
  } else {
    localStorage.setItem('theme', 'dark');
    applyTheme('dark');
  }
});

// Mobile navigation toggle
var navSwitch = document.querySelector('#nav-switch');
var navLinks = document.querySelector('#nav-links');

if (navSwitch) {
  navSwitch.addEventListener('click', function () {
    var isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      navLinks.classList.remove('open');
    } else {
      navLinks.classList.add('open');
    }
  });
}

// Form validation (only runs on events.html)
var form = document.querySelector('#join-form');

if (form) {
  var status = document.querySelector('#status-message');
  var nameInput = document.querySelector('#name');
  var emailInput = document.querySelector('#email');
  var messageInput = document.querySelector('#message');

  function showStatus(text, type) {
    status.textContent = text;
    status.className = 'status-message status-message--' + type;
    status.style.display = 'block';
  }

  function isValidEmail(email) {
    return email.indexOf('@') > -1 && email.indexOf('.') > -1;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var nameVal = nameInput.value.trim();
    var emailVal = emailInput.value.trim();
    var messageVal = messageInput.value.trim();
    var isValid = true;

    if (nameVal === '') {
      showStatus('Please enter your name.', 'error');
      isValid = false;
    } else if (emailVal === '' || !isValidEmail(emailVal)) {
      showStatus('Please enter a valid email address.', 'error');
      isValid = false;
    } else if (messageVal === '') {
      showStatus('Please write a message.', 'error');
      isValid = false;
    } else {
      showStatus('Thanks ' + nameVal + '! Your message has been sent.', 'success');
    }

    if (!isValid) {
      return;
    }
  });
}

// Footer year
var yearEl = document.querySelector('#year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
