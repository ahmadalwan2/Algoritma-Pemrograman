const fruits = [
  {
    nama: "Apel",
    harga: 5000,
    berat: "200g",
    gambar: "https://umsu.ac.id/artikel/wp-content/uploads/2023/07/Apel.jpg",
    terjual: 73,
  },
  {
    nama: "Jeruk",
    harga: 7000,
    berat: "250g",
    gambar:
      "https://www.ruparupa.com/blog/wp-content/uploads/2021/10/Screen-Shot-2021-10-26-at-14.57.25-1024x653.png",
    terjual: 623,
  },
  {
    nama: "Pisang",
    harga: 3000,
    berat: "150g",
    gambar:
      "https://static.honestdocs.id/system/blog_articles/main_hero_images/000/004/500/original/iStock-636739634_%281%29.jpg",
    terjual: 378,
  },
  {
    nama: "Anggur",
    harga: 10000,
    berat: "300g",
    gambar:
      "https://res.cloudinary.com/dk0z4ums3/image/upload/v1693464270/attached_image/8-manfaat-anggur-merah-untuk-kesehatan.jpg",
    terjual: 415,
  },
  {
    nama: "Mangga",
    harga: 8000,
    berat: "180g",
    gambar:
      "https://www.astronauts.id/blog/wp-content/uploads/2023/04/Manfaat-Kesehatan-Buah-Mangga-yang-Mungkin-Belum-Kamu-Ketahui.jpg",
    terjual: 943,
  },
  {
    nama: "Strawberry",
    harga: 12000,
    berat: "100g",
    gambar:
      "https://www.puribundamalang.com/assets/images/photo/fakta-unik-strawberry123052019162904.jpg",
    terjual: 28,
  },
  {
    nama: "Semangka",
    harga: 15000,
    berat: "5000g",
    gambar:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Watermeloen.jpg/800px-Watermeloen.jpg",
    terjual: 253,
  },
  {
    nama: "Nanas",
    harga: 6000,
    berat: "700g",
    gambar:
      "https://awsimages.detik.net.id/community/media/visual/2022/07/04/diet-nanas-bikin-bb-turun-1-kg-seminggu-apa-aman-untuk-kesehatan-3.jpeg?w=1200",
    terjual: 154,
  },
  {
    nama: "Kiwi",
    harga: 10000,
    berat: "120g",
    gambar:
      "https://duniasegar.com/wp-content/uploads/2020/07/30034.edt_-1202x800.jpg",
    terjual: 64,
  },
  {
    nama: "Durian",
    harga: 20000,
    berat: "1000g",
    gambar:
      "https://static.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/2023/03/17/manfaat-biji-durian-1952951229.jpeg",
    terjual: 86,
  },
];

// TODO 1: Buat fungsi asynchronous untuk menampilkan data buah dengan delay 2 detik.
async function getFruitData() {
  // Simulasikan delay 2 detik (ganti titik-titik dengan parameter untuk delay 2 detik)
  await new Promise((resolve) => setTimeout(resolve, ...));

  // Cetak nama buah dan harganya di sini
  
  // Kosongkan kode di sini
}

getFruitData();

// TODO 2: Buat fungsi asynchronous untuk mencari buah dengan penjualan terbanyak.
async function getBestSellingFruit() {
  // Simulasikan delay 3 detik (ganti titik-titik dengan parameter untuk delay 3 detik)
  await new Promise((resolve) => setTimeout(resolve, ...));

  // Cari buah dengan penjualan terbanyak dan cetak hasilnya
  // Kosongkan kode di sini
}

getBestSellingFruit();

// TODO 3: Buat fungsi asynchronous untuk menghitung total penjualan semua buah.
async function calculateTotalSales() {
  // Simulasikan delay 1 detik (ganti titik-titik dengan parameter untuk delay 1 detik)
  await new Promise((resolve) => setTimeout(resolve, ...));

  // Hitung total penjualan buah dan cetak hasilnya
  // Kosongkan kode di sini
}

calculateTotalSales();

// TODO 4: Buat fungsi asynchronous untuk mencari buah berdasarkan nama.
async function findFruitByName(fruitName) {
  // Simulasikan delay 1 detik (ganti titik-titik dengan parameter untuk delay 1 detik)
  await new Promise((resolve) => setTimeout(resolve, ...));

  // Cari buah berdasarkan nama dan cetak hasilnya
  // Kosongkan kode di sini
}

findFruitByName("Jeruk"); // Contoh penggunaan

// TODO 5: Buat fungsi dengan callback untuk memproses data buah dan menampilkan data sesuai nama yang diberikan.
function processFruitData(fruitName, callback) {
  // Simulasikan delay 2 detik (ganti titik-titik dengan parameter untuk delay 2 detik)
  setTimeout(() => {
    // Cari buah berdasarkan nama dan panggil callback dengan data buah
    // Kosongkan kode di sini
  }, ...);
}

processFruitData("Anggur", (data) => {
  console.log(`Buah ditemukan: ${data.nama}, Harga: ${data.harga}`);
});
