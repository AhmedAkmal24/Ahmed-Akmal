// Ensure elements are selected correctly
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.header nav a');

// Check if menuIcon and navbar are not null
if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        console.log("Menu icon clicked!"); // Check if this logs correctly
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
} else {
    console.error("Menu icon or navbar not found! Check your selectors.");
}

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            let activeLink = document.querySelector('.header nav a[href*="' + id + '"]');
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
};
