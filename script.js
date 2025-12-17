
        // Mobile menu toggle
        document.querySelector('.menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-links').classList.toggle('active');
        });
         
        // Pricing plan alerts
       document.getElementById('basic-plan').addEventListener('click', function() {
        alert('Thank you for choosing the BASIC PLAN ! We will contact you soon..');
       })
       document.getElementById('pro-plan').addEventListener('click', function(){
        alert('Thank you for choosing the PRO PLAN ! We will contact you soon..');
       })
       document.getElementById('premium-plan').addEventListener('click', function(){
        alert(`Thank you for choosing the PREMIUM PLAN ! We will contact you soon..`);
       })

      // DOM Elements
const joinButton = document.getElementById('joinButton');
const modalOverlay = document.getElementById('modalOverlay');
const closeButton = document.getElementById('closeButton');
const joinForm = document.getElementById('joinForm');

 
function openJoinModal() {
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Focus on first input for accessibility
  setTimeout(() => {
      document.getElementById('userName').focus();
  }, 100);
}
// Open Modal
joinButton.addEventListener('click', openJoinModal)


// Close Modal Functions
const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    // Reset form
    joinForm.reset();
};

// Close modal on X button click
closeButton.addEventListener('click', closeModal);

// Close modal on overlay click (but not on modal content)
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

// Form Submission
joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    
    // Basic validation
    if (!name || !email) {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Close modal
    closeModal();
    
    // Reset form
    joinForm.reset();
});


