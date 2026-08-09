// Admin sidebar functionality
document.addEventListener('DOMContentLoaded', function() {
    const adminToggle = document.getElementById('adminToggle');
    const adminOptions = document.querySelector('.admin-options');
    
    if (adminToggle && adminOptions) {
        adminToggle.addEventListener('click', function() {
            adminOptions.classList.toggle('show');
        });
        
        // Close admin options when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.admin-section')) {
                adminOptions.classList.remove('show');
            }
        });
    }
});