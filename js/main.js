document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Menghapus spasi ekstra dari input
    const loginInput = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Cek login admin
    if (loginInput === 'admin' && password === 'admin') {
        localStorage.setItem('loggedInUser', 'admin');
        window.location.href = 'admin.html';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Cari pengguna berdasarkan username, email, atau KTP
    const user = users.find(user => 
        (user.username === loginInput || user.email === loginInput || user.ktp === loginInput) && 
        user.password === password
    );

    if (user) {
        localStorage.setItem('loggedInUser', user.username);
        window.location.href = 'dashboard.html';
    } else {
        alert('Username, Email, KTP, atau password salah');
    }
});