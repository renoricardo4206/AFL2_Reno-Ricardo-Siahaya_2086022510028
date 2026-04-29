// 1. Fungsi Alert Sederhana (Untuk Home Page)
function sapaSaya() {
    alert("Halo! Terima kasih sudah mengunjungi portofolio saya. Semoga harimu menyenangkan!");
}

// 2. Validasi Form Contact Page
function validasiForm(event) {
    // Mencegah halaman reload otomatis saat tombol submit ditekan
    event.preventDefault(); 

    // Mengambil nilai dari inputan
    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let pesan = document.getElementById("pesan").value;

    // Mengecek apakah ada yang kosong
    if (nama === "" || email === "" || pesan === "") {
        alert("Peringatan: Semua kolom (Nama, Email, dan Pesan) wajib diisi!");
        return false;
    }

    // Jika berhasil (semua terisi)
    alert("Sukses! Pesan dari " + nama + " berhasil dikirim.");
    
    // Mengosongkan form kembali setelah sukses
    document.getElementById("contactForm").reset();
    return true;
}