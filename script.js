const registerBtn = document.querySelector('.register-btn'); //seharusnya .register-btn karena di index.html classnya register-btn

registerBtn.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Terima kasih telah mendaftar! Kami akan mengirimkan informasi lebih lanjut ke email Anda.');
});

const heading = document.getElementById('hero-heading'); //seharusnya h1 karena di index.html tagnya h1    

heading.innerText = 'TechConf 2024 - Edisi spesial';

const pesertaEl = document.querySelector('.stat-number');
const btnTambah = document.getElementById('btn-tambah');

btnTambah.addEventListener('click', function() {
  let nilai = parseInt(pesertaEl.innerText);
  nilai = nilai + 1;
  pesertaEl.innerText = nilai + "+";
});

const ctaButton = document.querySelector('.cta-button');    //menambahkan elemen tombol

ctaButton.addEventListener('click', function(e) {   //menambah event listener 'click' pada tombol dapatkan tiket
    e.preventDefault();

    ctaButton.innerText = 'Memproses';  //mengubah text menjadi warna abu pada saat di pencet
    ctaButton.style.backgroundColor = '#94a3b8';

    setTimeout(function() {   //kembali ke kondisi semula setalah 2 detik
        ctaButton.innerText = 'Dapatkan Tiket';
        ctaButton.style.backgroundColor = '#e94560';
    }, 2000);
});

const speakers = document.querySelectorAll('.speaker');

speakers.forEach(function(speaker) {    //menggunakan foreach 
    speaker.addEventListener('click', function() {
        
        speakers.forEach(function(s) {    //class active ke kartu yang diklik
            s.classList.remove('active');   // classList.remove dan classList.add untuk mengatur class active
        });

        speaker.classList.add('active');    
    });
});

const inputNama = document.getElementById('nama-peserta');    //mengambil elemen input tombol dan tempat pesan menggunakan getelemenbyid
const formDaftarBtn = document.getElementById('btn-daftar');
const pesanDaftar = document.getElementById('pesan-daftar');

formDaftarBtn.addEventListener('click', function() {  //menambahkan event listener pada tombol daftar
    
    const nama = inputNama.value.trim();        //membaca isi teks input dan menggunakan trim untuk membuang spasi kosong di awal akhir

    if (nama === '') {
        pesanDaftar.innerText = 'Nama tidak boleh kosong!';   //jika input kosong
        pesanDaftar.style.color = '#ef4444';
        
    } else if (nama.length < 3) {
        pesanDaftar.innerText = 'Nama minimal 3 karakter!';   //jika kurang dari 3 hurup
        pesanDaftar.style.color = '#f97316';
        
    } else {
        pesanDaftar.innerText = `Halo, ${nama}! Kamu terdaftar di TechConf 2024.`;  //jika input valid
        pesanDaftar.style.color = '#22c55e';
      
        inputNama.value = '';     // Mengosongkan kolom input setelah validasi berhasil
    }
});
