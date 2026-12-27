// Find the menu button and the navigation links used on small screens.
const menuButton = document.querySelector('.menu');
const links = document.querySelector('.links');

// When the menu button is clicked, open or close the mobile navigation menu.
menuButton.addEventListener('click', () => {
const isOpen = links.classList.toggle('open');
menuButton.setAttribute('aria-expanded', isOpen);
});

// When a visitor chooses a navigation link, close the mobile menu afterward.
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
links.classList.remove('open');
menuButton.setAttribute('aria-expanded', 'false');
}));

// Automatically display the current year in the footer.
document.querySelector('#year').textContent = new Date().getFullYear();
	