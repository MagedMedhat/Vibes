document.addEventListener('DOMContentLoaded', function() {
    const burgerToggle = document.getElementById('burger-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    
    burgerToggle.addEventListener('change', function() {
        if (this.checked) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
        } else {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        }
    });
    
    // Close sidebar when clicking on overlay
    overlay.addEventListener('click', function() {
        burgerToggle.checked = false;
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });
    
    // Close sidebar when clicking on a sidebar item
    const sidebarItems = document.querySelectorAll('.sidebar li');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            burgerToggle.checked = false;
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    });
});