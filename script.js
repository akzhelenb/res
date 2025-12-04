// Profile data structure
let profileData = {
    name: "Начинающий разработчик",
    title: "Full-Stack Developer",
    location: "Казахстан",
    description: "Я начинающий веб-разработчик с интересом к созданию современных веб-приложений. Изучаю различные технологии и стремлюсь к созданию качественных и функциональных проектов.",
    email: "your.email@example.com",
    phone: "+7 (XXX) XXX-XX-XX",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    skills: ["HTML5", "CSS3", "JavaScript", "Python", "Java"],
    education: {
        institution: "Учебное заведение",
        degree: "Специальность",
        year: "Год окончания"
    }
};

// Initialize profile data
document.addEventListener('DOMContentLoaded', function() {
    loadProfileData();
    setupEventListeners();
});

// Load profile data from localStorage or use defaults
function loadProfileData() {
    const savedData = localStorage.getItem('profileData');
    if (savedData) {
        profileData = { ...profileData, ...JSON.parse(savedData) };
    }
    updateProfileDisplay();
}

// Update profile display
function updateProfileDisplay() {
    // Update profile section
    document.getElementById('profile-name').textContent = profileData.name;
    document.getElementById('profile-title').textContent = profileData.title;
    document.getElementById('profile-location').textContent = profileData.location;
    document.getElementById('profile-description').textContent = profileData.description;
    document.getElementById('profile-email').textContent = profileData.email;
    document.getElementById('profile-phone').textContent = profileData.phone;
    document.getElementById('profile-photo').src = profileData.photo;
    
    // Update skills
    updateSkillsDisplay();
    
    // Update resume section
    document.getElementById('resume-name').textContent = profileData.name;
    document.getElementById('resume-title').textContent = profileData.title;
    document.getElementById('resume-email').textContent = profileData.email;
    document.getElementById('resume-phone').textContent = profileData.phone;
    document.getElementById('resume-location').textContent = profileData.location;
    document.getElementById('resume-education-institution').textContent = profileData.education.institution;
    document.getElementById('resume-education-degree').textContent = profileData.education.degree;
    document.getElementById('resume-education-year').textContent = profileData.education.year;
    updateResumeSkills();
}

// Update skills display
function updateSkillsDisplay() {
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = '';
    
    profileData.skills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        skillItem.innerHTML = getSkillIcon(skill) + `<span>${skill}</span>`;
        skillsContainer.appendChild(skillItem);
    });
}

// Get icon for skill
function getSkillIcon(skill) {
    const icons = {
        'HTML': '<i class="fab fa-html5"></i>',
        'HTML5': '<i class="fab fa-html5"></i>',
        'CSS': '<i class="fab fa-css3-alt"></i>',
        'CSS3': '<i class="fab fa-css3-alt"></i>',
        'JavaScript': '<i class="fab fa-js"></i>',
        'Python': '<i class="fab fa-python"></i>',
        'Java': '<i class="fab fa-java"></i>',
        'React': '<i class="fab fa-react"></i>',
        'Node.js': '<i class="fab fa-node-js"></i>',
        'Git': '<i class="fab fa-git-alt"></i>',
        'GitHub': '<i class="fab fa-github"></i>',
        'Bootstrap': '<i class="fab fa-bootstrap"></i>'
    };
    
    return icons[skill] || '<i class="fas fa-code"></i>';
}

// Update resume skills
function updateResumeSkills() {
    const resumeSkills = document.getElementById('resume-skills');
    resumeSkills.innerHTML = '';
    
    profileData.skills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = `${skill} - Средний уровень`;
        resumeSkills.appendChild(li);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showSection(this.getAttribute('href').substring(1));
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Form submission
    document.getElementById('profile-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveProfileData();
    });
    
    // Close modal on outside click
    document.getElementById('edit-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            toggleEditMode();
        }
    });
}

// Show specific section
function showSection(sectionId) {
    const sections = ['profile', 'projects', 'resume'];
    
    sections.forEach(id => {
        const section = document.getElementById(id);
        if (id === sectionId) {
            section.style.display = 'block';
        } else {
            section.style.display = 'none';
        }
    });
}

// Toggle edit mode
function toggleEditMode() {
    const modal = document.getElementById('edit-modal');
    modal.style.display = modal.style.display === 'none' ? 'flex' : 'none';
    
    if (modal.style.display === 'flex') {
        populateEditForm();
    }
}

// Populate edit form with current data
function populateEditForm() {
    document.getElementById('edit-name').value = profileData.name;
    document.getElementById('edit-title').value = profileData.title;
    document.getElementById('edit-location').value = profileData.location;
    document.getElementById('edit-description').value = profileData.description;
    document.getElementById('edit-email').value = profileData.email;
    document.getElementById('edit-phone').value = profileData.phone;
    document.getElementById('edit-photo').value = profileData.photo;
    document.getElementById('edit-skills').value = profileData.skills.join(', ');
    document.getElementById('edit-education-institution').value = profileData.education.institution;
    document.getElementById('edit-education-degree').value = profileData.education.degree;
    document.getElementById('edit-education-year').value = profileData.education.year;
}

// Save profile data
function saveProfileData() {
    // Get form data
    const formData = new FormData(document.getElementById('profile-form'));
    
    // Update profile data
    profileData = {
        name: formData.get('name').trim(),
        title: formData.get('title').trim(),
        location: formData.get('location').trim(),
        description: formData.get('description').trim(),
        email: formData.get('email').trim(),
        phone: formData.get('phone').trim(),
        photo: formData.get('photo').trim() || profileData.photo,
        skills: formData.get('skills').split(',').map(skill => skill.trim()).filter(skill => skill),
        education: {
            institution: formData.get('educationInstitution').trim(),
            degree: formData.get('educationDegree').trim(),
            year: formData.get('educationYear').trim()
        }
    };
    
    // Validate data
    if (!validateProfileData(profileData)) {
        return;
    }
    
    // Save to localStorage
    localStorage.setItem('profileData', JSON.stringify(profileData));
    
    // Update display
    updateProfileDisplay();
    
    // Close modal
    toggleEditMode();
    
    // Show success message
    showNotification('Профиль успешно обновлен!', 'success');
}

// Validate profile data
function validateProfileData(data) {
    const errors = [];
    
    if (!data.name.trim()) errors.push('Имя обязательно для заполнения');
    if (!data.title.trim()) errors.push('Должность обязательна для заполнения');
    if (!data.location.trim()) errors.push('Местоположение обязательно для заполнения');
    if (!data.description.trim()) errors.push('Описание обязательно для заполнения');
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        errors.push('Некорректный формат email');
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
        errors.push('Некорректный формат телефона');
    }
    
    if (errors.length > 0) {
        showNotification('Ошибки валидации:\n' + errors.join('\n'), 'error');
        return false;
    }
    
    return true;
}

// Show notification
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : '#e53e3e'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
        }
        .notification button {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Download resume as PDF
function downloadResume() {
    // Create a new window with printable resume
    const printWindow = window.open('', '_blank');
    
    const resumeHTML = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Резюме - ${profileData.name}</title>
        <style>
            body {
                font-family: 'Times New Roman', serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 2cm;
                color: #000;
                line-height: 1.6;
            }
            .header {
                text-align: center;
                border-bottom: 2px solid #000;
                padding-bottom: 1cm;
                margin-bottom: 1.5cm;
            }
            .header h1 {
                font-size: 28px;
                margin: 0;
                font-weight: bold;
            }
            .header h3 {
                font-size: 18px;
                margin: 0.5cm 0;
                font-weight: normal;
            }
            .contact {
                font-size: 14px;
                margin-top: 0.5cm;
            }
            .section {
                margin-bottom: 1.5cm;
            }
            .section h3 {
                font-size: 18px;
                border-bottom: 1px solid #ccc;
                padding-bottom: 0.2cm;
                margin-bottom: 0.5cm;
            }
            .section ul {
                margin: 0;
                padding-left: 1.2cm;
            }
            .section li {
                margin-bottom: 0.3cm;
            }
            .project {
                margin-bottom: 1cm;
            }
            .project h4 {
                margin: 0 0 0.3cm 0;
                font-size: 16px;
            }
            .project p {
                margin: 0.2cm 0;
                font-size: 14px;
            }
            @media print {
                body { 
                    margin: 0; 
                    padding: 1.5cm; 
                }
                .no-print { display: none; }
            }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>${profileData.name}</h1>
            <h3>${profileData.title}</h3>
            <div class="contact">
                Email: ${profileData.email} | 
                Тел: ${profileData.phone} | 
                Местоположение: ${profileData.location}
            </div>
        </div>

        <div class="section">
            <h3>Профессиональный профиль</h3>
            <p>${profileData.description}</p>
        </div>

        <div class="section">
            <h3>Технические навыки</h3>
            <ul>
                ${profileData.skills.map(skill => `<li>${skill} - Средний уровень</li>`).join('')}
            </ul>
        </div>

        <div class="section">
            <h3>Проекты</h3>
            
            <div class="project">
                <h4>Vet Clinic — Учёт собак</h4>
                <p><strong>Описание:</strong> Система управления собаками в ветеринарной клинике</p>
                <p><strong>Технологии:</strong> HTML, CSS, JavaScript</p>
                <p><strong>URL:</strong> <a href="https://akzhelenb.github.io/vetclinic/">https://akzhelenb.github.io/vetclinic/</a></p>
            </div>

            <div class="project">
                <h4>AirAsia - Туристическое агентство</h4>
                <p><strong>Описание:</strong> Веб-платформа для бронирования авторских туров по Азии</p>
                <p><strong>Технологии:</strong> HTML, CSS, JavaScript</p>
                <p><strong>URL:</strong> <a href="https://akzhelenb.github.io/qwerty777/">https://akzhelenb.github.io/qwerty777/</a></p>
            </div>
        </div>

        <div class="section">
            <h3>GitHub</h3>
            <p>Профиль GitHub: <a href="https://github.com/akzhelenb">https://github.com/akzhelenb</a></p>
        </div>

        <div class="section">
            <h3>Образование</h3>
            <p><strong>${profileData.education.institution}</strong></p>
            <p>${profileData.education.degree}</p>
            <p>${profileData.education.year}</p>
        </div>
    </body>
    </html>
    `;
    
    printWindow.document.write(resumeHTML);
    printWindow.document.close();
    
    // Wait for content to load, then print
    printWindow.onload = function() {
        setTimeout(() => {
            printWindow.print();
        }, 500);
    };
}

// Print resume
function printResume() {
    // Show resume section
    showSection('resume');
    
    // Print the page
    setTimeout(() => {
        window.print();
    }, 500);
}

// Auto-save functionality (optional)
function autoSave() {
    const form = document.getElementById('profile-form');
    if (form) {
        const formData = new FormData(form);
        const autoSaveData = {};
        
        for (let [key, value] of formData.entries()) {
            if (value.trim()) {
                autoSaveData[key] = value;
            }
        }
        
        if (Object.keys(autoSaveData).length > 0) {
            localStorage.setItem('autoSaveData', JSON.stringify(autoSaveData));
        }
    }
}

// Load auto-saved data
function loadAutoSave() {
    const savedData = localStorage.getItem('autoSaveData');
    if (savedData) {
        const autoSaveData = JSON.parse(savedData);
        
        // Ask user if they want to restore auto-saved data
        if (confirm('Найдены сохраненные данные. Восстановить их?')) {
            Object.keys(autoSaveData).forEach(key => {
                const input = document.getElementById(`edit-${key}`);
                if (input) {
                    input.value = autoSaveData[key];
                }
            });
        }
    }
}

// Search functionality (for future use)
function searchContent(query) {
    const searchableElements = document.querySelectorAll('p, h1, h2, h3, h4, span');
    const results = [];
    
    searchableElements.forEach(element => {
        if (element.textContent.toLowerCase().includes(query.toLowerCase())) {
            results.push(element);
            element.style.background = 'yellow';
        }
    });
    
    return results;
}

// Clear search highlighting
function clearSearchHighlight() {
    const highlightedElements = document.querySelectorAll('[style*="background: yellow"]');
    highlightedElements.forEach(element => {
        element.style.background = '';
    });
}

// Theme switcher (for future enhancement)
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTheme();
});

// Export profile data
function exportProfileData() {
    const dataStr = JSON.stringify(profileData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'profile-data.json';
    link.click();
}

// Import profile data
function importProfileData(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            profileData = { ...profileData, ...importedData };
            
            // Save and update display
            localStorage.setItem('profileData', JSON.stringify(profileData));
            updateProfileDisplay();
            
            showNotification('Данные профиля успешно импортированы!', 'success');
        } catch (error) {
            showNotification('Ошибка при импорте данных', 'error');
        }
    };
    reader.readAsText(file);
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl+E or Cmd+E for edit mode
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        toggleEditMode();
    }
    
    // Ctrl+S or Cmd+S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (document.getElementById('edit-modal').style.display !== 'none') {
            saveProfileData();
        }
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        if (document.getElementById('edit-modal').style.display !== 'none') {
            toggleEditMode();
        }
    }
});

// Analytics tracking (placeholder for future use)
function trackEvent(action, category, label) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', { action, category, label });
}

// Service Worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker registration would go here
        console.log('Service Worker support detected');
    });
}