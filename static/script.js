document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('toggleBtn');
    const studentTable = document.getElementById('studentTable');
    
    toggleBtn.addEventListener('click', function() {
        if (studentTable.style.display === 'none' || !studentTable.style.display) {
            studentTable.style.display = 'block';
            toggleBtn.textContent = 'Hide Students';
        } else {
            studentTable.style.display = 'none';
            toggleBtn.textContent = 'Show All Students';
        }
    });
});