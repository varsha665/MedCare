document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    const bmiForm = document.getElementById('bmiForm');
    if (bmiForm) {
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();
            calculateBMI();
        });
    }

    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAppointmentForm();
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm();
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.service-card, .hours-item, .service-item, .value-item, .doctor-card');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (weight <= 0 || height <= 0) {
        alert('Please enter valid weight and height values.');
        return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiRounded = bmi.toFixed(1);

    let category, description, categoryClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        description = 'You may need to gain some weight. Consider consulting with a healthcare provider.';
        categoryClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal Weight';
        description = 'Your weight is within the healthy range. Keep maintaining a balanced diet and regular exercise.';
        categoryClass = 'normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        description = 'You may need to lose some weight. Consider lifestyle changes and consult with a healthcare provider.';
        categoryClass = 'overweight';
    } else {
        category = 'Obese';
        description = 'It is recommended to consult with a healthcare provider for weight management strategies.';
        categoryClass = 'obese';
    }

    const resultContainer = document.getElementById('resultContainer');
    const bmiValue = document.getElementById('bmiValue');
    const bmiCategory = document.getElementById('bmiCategory');
    const bmiDescription = document.getElementById('bmiDescription');

    bmiValue.textContent = bmiRounded;
    bmiCategory.textContent = category;
    bmiDescription.textContent = description;

    bmiCategory.className = 'bmi-category ' + categoryClass;
    resultContainer.style.display = 'block';

    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function handleAppointmentForm() {
    const formData = new FormData(document.getElementById('appointmentForm'));
    const data = Object.fromEntries(formData);

    if (validateForm(data)) {
        const emailBody = `
Appointment Request Details:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Preferred Date: ${data.preferredDate}
Message: ${data.message || 'No message provided'}
        `;

        const mailtoLink = `mailto:appointments@medcareclinic.com?subject=Appointment Request - ${data.name}&body=${encodeURIComponent(emailBody)}`;
        
        window.open(mailtoLink);
        
        alert('Thank you for your appointment request! An email has been opened for you to send. We will contact you soon to confirm your appointment.');
        
        document.getElementById('appointmentForm').reset();
    }
}

function handleContactForm() {
    const formData = new FormData(document.getElementById('contactForm'));
    const data = Object.fromEntries(formData);

    if (validateForm(data)) {
        const emailBody = `
Contact Form Submission:
Name: ${data.contactName}
Email: ${data.contactEmail}
Phone: ${data.contactPhone || 'Not provided'}
Subject: ${data.contactSubject}
Message: ${data.contactMessage}
        `;

        const mailtoLink = `mailto:info@medcareclinic.com?subject=Contact Form - ${data.contactSubject}&body=${encodeURIComponent(emailBody)}`;
        
        window.open(mailtoLink);
        
        alert('Thank you for your message! An email has been opened for you to send. We will get back to you soon.');
        
        document.getElementById('contactForm').reset();
    }
}

function validateForm(data) {
    const requiredFields = ['name', 'email', 'phone', 'preferredDate'];
    const contactRequiredFields = ['contactName', 'contactEmail', 'contactSubject', 'contactMessage'];
    
    let fieldsToCheck = requiredFields;
    if (data.contactName) {
        fieldsToCheck = contactRequiredFields;
    }

    for (let field of fieldsToCheck) {
        if (!data[field] || data[field].trim() === '') {
            alert('Please fill in all required fields.');
            return false;
        }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailField = data.email || data.contactEmail;
    if (!emailRegex.test(emailField)) {
        alert('Please enter a valid email address.');
        return false;
    }

    return true;
}

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.nav-links').classList.remove('active');
    }
});

