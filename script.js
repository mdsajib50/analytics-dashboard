const menuButton = document.getElementById('menu-btn');
const sideBar = document.getElementById('side-bar');

menuButton.addEventListener('click', () => {
    
    sideBar.classList.toggle('show');
    sideBar.style.display = sideBar.classList.contains('show') ? 'block' : 'none';
    
});