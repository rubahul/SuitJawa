// Fungsi untuk menentukan pilihan komputer secara acak
function getpilihanComputer() {
    const comp = Math.random(); // menghasilkan angka antara 0-1
    if (comp < 0.34) return 'gajah';        // jika < 0.34 maka pilihannya gajah
    if (comp >= 0.34 && comp < 0.67) return 'orang';  // jika antara 0.34 - 0.67 maka orang
    return 'semut';                           // sisanya semut
}

// Fungsi untuk menentukan hasil dari permainan
function getHasil(comp, player) {
    var hasil = '';
    if (player == comp) return 'SERI'; // jika pilihan sama, hasil seri
    if (player == 'gajah') return (comp == 'orang') ? 'Menang' : 'Kalah';
    if (player == 'orang') return (comp == 'gajah') ? 'kalah' : 'menang';
    if (player == 'semut') return (comp == 'orang') ? 'kalah' : 'menang';
}

// Fungsi animasi untuk memutar gambar komputer sebelum hasil keluar
function putar() {
    const imgComputer = document.querySelector('.img-komputer'); // ambil elemen gambar komputer
    const gambar = ['gajah', 'semut', 'orang']; // array gambar
    let i = 0;
    const waktuMulai = new Date().getTime(); // waktu awal animasi

    // interval untuk mengganti gambar setiap 100ms
    setInterval(function () {
        // hentikan setelah 1 detik (1000ms)
        if (new Date().getTime() - waktuMulai > 1000) {
            clearInterval; // <-- ini seharusnya `clearInterval(interval);` (lihat catatan di bawah)
            return;
        }
        imgComputer.setAttribute('src', 'img/' + gambar[i++] + '.png'); // ganti gambar
        if (i == gambar.length) i = 0; // reset indeks jika sudah mentok
    }, 100);
}

// Ambil semua elemen gambar pilihan (gajah, orang, semut)
const pilihan = document.querySelectorAll('li img');

// Tambahkan event listener untuk setiap pilihan
pilihan.forEach(function (pil) {
    pil.addEventListener('click', function () {
        const pilihanComputer = getpilihanComputer(); // dapatkan pilihan komputer
        const pilihanPlayer = pil.className; // ambil class sebagai pilihan player
        const hasil = getHasil(pilihanComputer, pilihanPlayer); // hitung hasilnya

        putar(); // jalankan animasi putar

        // Tampilkan hasil setelah 1 detik (setelah animasi selesai)
        setTimeout(function () {
            const imgComputer = document.querySelector('.img-komputer');
            imgComputer.setAttribute('src', 'img/' + pilihanComputer + '.png'); // tampilkan gambar hasil komputer

            const info = document.querySelector('.info');
            info.innerHTML = hasil; // tampilkan hasil permainan (menang/kalah/seri)
        }, 1000); // <-- tambahkan waktu delay di sini
    });
});


// const pGajah = document.querySelector('.gajah');
// pGajah.addEventListener('click',function(){
//     const pilihanComputer = getpilihanComputer();
//     const pilihanPlayer = pGajah.className;
//     const hasil = getHasil(pilihanComputer,pilihanPlayer);

//     const imgComputer = document.querySelector('.img-komputer');
//     imgComputer.setAttribute('src','img/' + pilihanComputer +'.png');

//     const info = document.querySelector('.info');
//     info.innerHTML = hasil;
// });

// const pOrang = document.querySelector('.orang');
// pOrang.addEventListener('click',function(){
//     const pilihanComputer = getpilihanComputer();
//     const pilihanPlayer = pOrang.className;
//     const hasil = getHasil(pilihanComputer,pilihanPlayer);

//     const imgComputer = document.querySelector('.img-komputer');
//     imgComputer.setAttribute('src','img/' + pilihanComputer +'.png');

//     const info = document.querySelector('.info');
//     info.innerHTML = hasil;
// });

// const pSemut = document.querySelector('.semut');
// pSemut.addEventListener('click',function(){
//     const pilihanComputer = getpilihanComputer();
//     const pilihanPlayer = pSemut.className;
//     const hasil = getHasil(pilihanComputer,pilihanPlayer);

//     const imgComputer = document.querySelector('.img-komputer');
//     imgComputer.setAttribute('src','img/' + pilihanComputer +'.png');

//     const info = document.querySelector('.info');
//     info.innerHTML = hasil;
// });