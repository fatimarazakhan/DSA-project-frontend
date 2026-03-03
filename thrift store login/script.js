document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Basic data capture
    const studentId = this.querySelectorAll('input')[0].value;
    const email = this.querySelectorAll('input')[1].value;

    alert(`Account created for Student ID: ${studentId}\nEmail: ${email}`);
    // Here you would normally send the data to a server
});