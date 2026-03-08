// ===== JAVASCRIPT =====
// Menangani submit form pendaftaran
document.getElementById('formDaftar').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman

    // Ambil nilai input
    const nama = document.getElementById('nama').value.trim();
    const telepon = document.getElementById('telepon').value.trim();
    const tanggal = document.getElementById('tanggal').value;
    const poli = document.getElementById('poli').value;

    // Validasi sederhana
    if (nama === '' || telepon === '' || tanggal === '' || poli === '') {
        alert('Harap isi semua field!');
        return;
    }

    if (telepon.length < 10 || isNaN(telepon)) {
        alert('Nomor telepon tidak valid!');
        return;
    }

    // Tampilkan pesan sukses
    alert(`Pendaftaran berhasil!\nNama: ${nama}\nTanggal: ${tanggal}\nPoli: ${poli}\nTerima kasih.`);

    // Reset form
    document.getElementById('formDaftar').reset();
});

// Menangani tombol "Lihat Jadwal Lengkap"
document.getElementById('lihatJadwal').addEventListener('click', function() {
    alert('Jadwal lengkap dapat dilihat di ruang pendaftaran atau hubungi call center 0812-3456-7890.');
});

// Efek tambahan: mengubah warna latar item daftar saat diklik (opsional)
const listItems = document.querySelectorAll('.daftar-poli li');
listItems.forEach(item => {
    item.addEventListener('click', function() {
        alert('Anda memilih: ' + this.textContent);
    });
});