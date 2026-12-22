
console.log("JS connected!");

// 1. PROJECT DATA

const myProjects = [
    { id: 1, title: "Portfolio Website", tech: "HTML/CSS" },
    { id: 2, title: "Educational Game", tech: "Python" },
    { id: 3, title: "Interactive Website", tech: "JavaScript" }
];

console.log(myProjects[0]);
console.log(myProjects[0].title);

// 2. DISPLAY PROJECTS

const list = document.querySelector('#projects-list');

if (list) {
    myProjects.forEach(project => {
        const li = document.createElement('li');
        li.textContent = project.title + " (" + project.tech + ")";
        list.appendChild(li);
    });
}

// 3. THEME TOGGLE

const themeBtn = document.querySelector('#theme-toggle');
const bodyElement = document.body;

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        bodyElement.classList.toggle('dark-theme');
    });
}

// 4. MODAL WINDOW

const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');

if (openBtn && closeBtn && modal) {

    openBtn.addEventListener('click', () => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.querySelector('#user-name').focus();
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        openBtn.focus();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            openBtn.focus();
        }
    });
}

// 5. FORM VALIDATION

const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#user-name');

if (form && nameInput) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (nameInput.value.trim().length < 2) {
            alert("Name must contain at least 2 characters");
        } else {
            alert("Form submitted successfully!");
            form.reset();
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            openBtn.focus();
        }
    });
}
