document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');
    const modalTitle = document.getElementById('modal-title');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const formFields = document.getElementById('form-fields');
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');

    const contactBtnHeader = document.getElementById('contactBtnHeader');
    const applyBtn = document.getElementById('applyBtn');
    const investBtn = document.getElementById('investBtn');

    const openModal = () => {
        modal.classList.remove('invisible', 'opacity-0');
        modalContent.classList.remove('scale-95');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.add('invisible', 'opacity-0');
        modalContent.classList.add('scale-95');
        document.body.style.overflow = '';
        // Reset form after closing
        setTimeout(() => {
            contactForm.style.display = 'block';
            // Hide message, reset content and styles
            successMessage.style.display = 'none';
            successMessage.className = 'hidden text-center p-4 bg-green-900/50 border border-green-700 rounded-lg';
            successMessage.textContent = 'Thank you for your message! We will get back to you shortly.';
            formFields.innerHTML = '';
        }, 300);
    };

    const createField = (type, name, label, isTextarea = false) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'mb-4';
        
        const labelEl = document.createElement('label');
        labelEl.htmlFor = name;
        labelEl.className = 'block text-sm font-medium text-gray-400 mb-1';
        labelEl.textContent = label;
        wrapper.appendChild(labelEl);

        let field;
        if(isTextarea){
            field = document.createElement('textarea');
            field.rows = 4;
        } else {
            field = document.createElement('input');
            field.type = type;
        }
        
        field.id = name;
        field.name = name;
        field.className = 'w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500 transition';
        field.required = true;
        wrapper.appendChild(field);

        return wrapper;
    };

    const setupContactForm = () => {
        modalTitle.textContent = 'Contact Us';
        formFields.innerHTML = '';
        formFields.appendChild(createField('text', 'name', 'Full Name'));
        formFields.appendChild(createField('email', 'email', 'Email Address'));
        formFields.appendChild(createField('text', 'subject', 'Subject'));
        formFields.appendChild(createField('text', 'message', 'Your Idea or Message', true));
        openModal();
    };
    
    const setupApplyForm = () => {
        modalTitle.textContent = 'Apply for Internship';
        formFields.innerHTML = '';
        formFields.appendChild(createField('text', 'name', 'Full Name'));
        formFields.appendChild(createField('email', 'email', 'Email Address'));
        formFields.appendChild(createField('text', 'linkedin', 'LinkedIn Profile URL'));
        formFields.appendChild(createField('file', 'resume', 'Upload Resume'));
        formFields.appendChild(createField('text', 'cover_letter', 'Why do you want to join QuintX?', true));
        openModal();
    };

    const setupInvestForm = () => {
        modalTitle.textContent = 'Investment Inquiry';
        formFields.innerHTML = '';
        formFields.appendChild(createField('text', 'name', 'Full Name / Company Name'));
        formFields.appendChild(createField('email', 'email', 'Email Address'));
        formFields.appendChild(createField('tel', 'phone', 'Phone Number'));
        formFields.appendChild(createField('text', 'interest', 'Area of Interest / Message', true));
        openModal();
    };

    contactBtnHeader.addEventListener('click', setupContactForm);
    applyBtn.addEventListener('click', setupApplyForm);
    investBtn.addEventListener('click', setupInvestForm);
    
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // IMPORTANT: Replace this with your own Formspree endpoint URL!
        const formSpreeEndpoint = "https://formspree.io/f/mdkwjgrk";
        
        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        
        // Add a hidden field to set the email subject based on the form title
        formData.append('_subject', `New Submission: ${modalTitle.textContent}`);

        // Show loading state on the button
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';

        fetch(formSpreeEndpoint, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                contactForm.style.display = 'none';
                successMessage.className = 'block text-center p-4 bg-green-900/50 border border-green-700 rounded-lg';
                successMessage.style.display = 'block';
                setTimeout(closeModal, 3000); // Close modal after success
            } else {
                response.json().then(data => {
                    const errorMessage = data.errors ? data.errors.map(error => error.message).join(', ') : 'Oops! There was a problem submitting your form.';
                    successMessage.textContent = errorMessage;
                    successMessage.className = 'block text-center p-4 bg-red-900/50 border border-red-700 rounded-lg';
                    successMessage.style.display = 'block';
                });
            }
        }).catch(error => {
            // Handle network errors
            successMessage.textContent = 'Network error. Please check your connection and try again.';
            successMessage.className = 'block text-center p-4 bg-red-900/50 border border-red-700 rounded-lg';
            successMessage.style.display = 'block';
        }).finally(() => {
            // Re-enable the button and restore its text
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        });
    });

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // If href is just "#", scroll to the top of the page.
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return; // Stop further execution
            }

            // For links like "#about", check if the element exists before scrolling.
            if (href.length > 1) {
                try {
                    const targetElement = document.querySelector(href);
                    if (targetElement) {
                        e.preventDefault();
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                } catch (error) {
                    // This will catch invalid selector errors, though the initial check should prevent them.
                    console.error("Could not scroll to element:", error);
                }
            }
        });
    });
});