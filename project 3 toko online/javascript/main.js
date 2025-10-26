document.addEventListener('DOMContentLoaded', () => {
            // Ini akan memastikan inisialisasi dilakukan HANYA setelah seluruh HTML selesai dimuat.
            
            // Inisialisasi Modal Bootstrap
            const detailModal = new bootstrap.Modal(document.getElementById('exampleModal'));
            
            // Ambil semua tombol dengan class '.btnDetail'
            const btnDetails = document.querySelectorAll('.btnDetail');

            // Cek di Console: Berapa tombol yang ditemukan?
            console.log(`Ditemukan ${btnDetails.length} tombol detail.`); 

            btnDetails.forEach(btn => {
                btn.addEventListener('click', e => {
                    // Cek di Console: Apakah klik terdeteksi?
                    console.log("KLIK TOMBOL TERDETEKSI!"); 
                    
                    const card = e.target.closest('.card');

                    if (!card) {
                        console.error("Gagal menemukan elemen .card terdekat.");
                        return;
                    }

                    // Ambil data produk
                    const gambar = card.querySelector('.card-img-top')?.src || '';
                    const harga = card.querySelector('.harga')?.innerHTML || '';
                    const judul = card.querySelector('.product-title')?.innerHTML || card.querySelector('.card-text')?.innerHTML || 'Produk Jersey';
                    const deskripsi = card.querySelector('.deskripsi')?.innerHTML ||
                        '<p><i>READY UNTUK JERSEY! Silakan tanya dulu via WhatsApp ya. Klik tombol "Beli Produk" untuk langsung chat admin.</i></p>';

                    // Injeksi data ke modal
                    document.querySelector('.modalTitle').innerHTML = judul;

                    const image = document.createElement('img');
                    image.src = gambar;
                    image.classList.add('w-100', 'rounded-3', 'shadow-sm');
                    document.querySelector('.modalImage').innerHTML = '';
                    document.querySelector('.modalImage').appendChild(image);

                    document.querySelector('.modalDeskripsi').innerHTML = deskripsi;
                    document.querySelector('.modalHarga').innerHTML = harga;

                    // Buat link WhatsApp
                    const nohp = '+6283806935439'; 
                    const pesanEncoded = encodeURIComponent(`Halo Bang, saya tertarik dengan produk ini: ${judul}. Apakah stoknya masih ada?`);
                    const urlPesan = `https://api.whatsapp.com/send?phone=${nohp}&text=${pesanEncoded}`;
                    
                    document.querySelector('.btnBeli').href = urlPesan;

                    // Tampilkan modal
                    detailModal.show();
                });
            });
        });