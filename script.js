
document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. PRINCIPLE OF FEEDBACK: Respons Interaktif pada Kartu Layanan
    // ==========================================
    const serviceCards = document.querySelectorAll(".card-service");
    
    serviceCards.forEach(card => {
        card.addEventListener("click", function () {
            const namaLayanan = this.querySelector("h4").innerText;
            alert(`Sistem Menanggapi: Anda telah memilih [ ${namaLayanan} ]. Halaman akan diarahkan menuju ruang konsultasi privat terenkripsi.`);
        });
    });


    // ==========================================
    // 2. ERROR PREVENTION & VALIDATION: Validasi Formulir Kontak
    // ==========================================
    const btnKirim = document.getElementById("btn-kirim");
    const inputEmail = document.getElementById("input-email");

    if (btnKirim && inputEmail) {
        btnKirim.addEventListener("click", function (event) {
            event.preventDefault();
            const emailValue = inputEmail.value.trim();

            if (emailValue === "") {
                alert("Peringatan Sistem: Kolom email tidak boleh kosong. Mohon isi terlebih dahulu agar konselor dapat menghubungi Anda.");
                inputEmail.focus();
                return;
            }
            
            if (!emailValue.includes("@")) {
                alert("Format Tidak Valid: Alamat email harus menggunakan karakter '@'. Contoh: user@email.com");
                inputEmail.focus();
                return;
            }

            alert(`Sukses! Email Anda (${emailValue}) berhasil tersimpan dalam sistem antrean prioritas. Konselor RuangTenang akan menghubungi Anda dalam kurun waktu 15 menit.`);
            inputEmail.value = "";
        });
    }


    // ==========================================
    // 3. KENDALI NAVIGASI MANUAL (PENGGANTI SCROLLSPY BOOTSTRAP)
    // ==========================================
    const logoBrand = document.querySelector(".logo-beranda");
    const menuAbout = document.querySelector('.navbar-nav a[href="#about"]');
    const menuContact = document.querySelector('.navbar-nav a[href="#contact"]');
    
    const sectionAbout = document.getElementById("about");
    const sectionContact = document.getElementById("contact");

    function jalankanScrollspyManual() {
        const posisiScroll = window.scrollY;

        // Bersihkan semua class active terlebih dahulu
        if (logoBrand) logoBrand.classList.remove("active");
        if (menuAbout) menuAbout.classList.remove("active");
        if (menuContact) menuContact.classList.remove("active");

        // Kondisi 1: Layar di paling atas (Beranda / Hero Section)
        if (posisiScroll < 200) {
            if (logoBrand) logoBrand.classList.add("active");
            return;
        }

        // Tentukan posisi deteksi (tengah layar agar lebih responsif)
        const offsetDeteksi = posisiScroll + 250;

        // Kondisi 2: Layar sedang berada di area Contact Us
        if (sectionContact && offsetDeteksi >= sectionContact.offsetTop) {
            if (menuContact) menuContact.classList.add("active");
            return;
        }

        // Kondisi 3: Layar sedang berada di area About Us
        if (sectionAbout && offsetDeteksi >= sectionAbout.offsetTop) {
            if (menuAbout) menuAbout.classList.add("active");
            return;
        }
    }

    // Jalankan deteksi saat halaman pertama kali dibuka atau di-refresh
    setTimeout(jalankanScrollspyManual, 100);

    // Jalankan deteksi secara real-time setiap kali layar digulir
    window.addEventListener("scroll", jalankanScrollspyManual);
});