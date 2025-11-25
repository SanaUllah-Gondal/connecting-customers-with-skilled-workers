// DOM Elements
const overlay = document.getElementById('modal-overlay');
const signupModal = document.getElementById('signup-modal');
const loginModal = document.getElementById('login-modal');
const bookingModal = document.getElementById('booking-modal');
const bookingTitle = document.getElementById('booking-title');
const bookingServiceType = document.getElementById('booking-service-type');

// Open Modal
function openModal(type) {
  overlay.style.display = 'block';
  if (type === 'signup') {
    signupModal.style.display = 'block';
    loginModal.style.display = 'none';
    bookingModal.style.display = 'none';
  } else if (type === 'login') {
    loginModal.style.display = 'block';
    signupModal.style.display = 'none';
    bookingModal.style.display = 'none';
  }
}

// Close Modal
function closeModal() {
  overlay.style.display = 'none';
  signupModal.style.display = 'none';
  loginModal.style.display = 'none';
  bookingModal.style.display = 'none';
}

// Switch between login/signup
function switchModal(type) {
  if (type === 'signup') {
    signupModal.style.display = 'block';
    loginModal.style.display = 'none';
  } else {
    loginModal.style.display = 'block';
    signupModal.style.display = 'none';
  }
}

// Book Service
function bookService(service) {
  let title = '';
  if (service === 'Emergency') {
    title = '🚨 Emergency Service Request';
  } else {
    title = `Book ${service}`;
  }
  bookingTitle.textContent = title;
  bookingServiceType.value = service;

  overlay.style.display = 'block';
  bookingModal.style.display = 'block';
}

// Form Submissions (Prevent & Validate)
document.getElementById('signup-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('✅ Registration successful! (Demo)\n\nIn real app: OTP sent → Profile setup.\n— Sana Ullah & Hammad Javed');
  closeModal();
});

document.getElementById('login-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('lg-email').value;
  alert(`✅ Welcome back! Redirecting...\n(Logged in as: ${email})`);
  closeModal();
});

document.getElementById('booking-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const service = bookingServiceType.value;
  const desc = document.getElementById('booking-desc').value;
  alert(`✅ ${service} request sent!\nDescription: "${desc.substring(0,30)}..."\n\nWorker will contact you shortly.`);
  closeModal();
});

// Set min date to today for booking
document.getElementById('booking-date')?.setAttribute('min', new Date().toISOString().split('T')[0]);

// Close modals on ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});