document.getElementById('register-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Menghapus spasi ekstra dari semua input
    const newUsername = document.getElementById('new-username').value.trim();
    const newPassword = document.getElementById('new-password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();
    const email = document.getElementById('email').value.trim();
    const ktp = document.getElementById('ktp').value.trim();

    // 1. Validasi kesesuaian password
    if (newPassword !== confirmPassword) {
        alert('Password dan konfirmasi password tidak cocok.');
        return;
    }

    // 2. Validasi panjang KTP (harus 16 digit angka)
    if (ktp.length !== 16 || isNaN(ktp)) {
        alert('Nomor KTP harus terdiri dari 16 digit angka.');
        return;
    }

    // 3. Validasi format email (regex sederhana)
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
        alert('Format email tidak valid.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    // 4. Validasi keunikan username, email, dan KTP
    const userExists = users.some(user => user.username === newUsername || user.email === email || user.ktp === ktp);

    if (userExists) {
        alert('Username, email, atau KTP sudah digunakan.');
    } else {
        // Simpan pengguna baru dengan data tambahan
        users.push({
            username: newUsername,
            password: newPassword,
            email: email,
            ktp: ktp
        });
        localStorage.setItem('users', JSON.stringify(users));
        alert('Pendaftaran berhasil!');
        window.location.href = 'index.html';
    }
});