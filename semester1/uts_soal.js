// TODO 1: Buat object 'nasabah' dengan properti:
// - nama
// - saldo
// - function untuk menambah saldo
// - function untuk mengurangi saldo (jika saldo cukup)

const nasabah = {
  nama: "Yifobah",
  saldo: 1000,
  deposit: function (jumlah) {
    // TODO 2: Tambahkan logika untuk menambah saldo
    this.saldo += jumlah;
    console.log(`Hi ${this.nama}, deposit Rp${jumlah}. Saldo sekarang: Rp${this.saldo}`);
  },
  withdraw: function (jumlah) {
    // TODO 3: Tambahkan logika untuk mengurangi saldo,
    // jika saldo tidak cukup tampilkan pesan "Saldo tidak cukup"
    if (this.saldo >= jumlah) {
      this.saldo -= jumlah;
      console.log(`Hi ${this.nama}, withdraw Rp${jumlah}. Saldo sekarang: Rp${this.saldo}`);
    } else {
      console.log(`Hi ${this.nama}, saldo tidak cukup untuk withdraw Rp${jumlah}`);
    }
  }
};

// TODO 4: Buat object 'bank' yang memiliki method 'transfer'
// - transfer: function(pengirim, penerima, jumlah)
// - isi logika transfer

const bank = {
  transfer: function (pengirim, penerima, jumlah) {
    if (pengirim.saldo >= jumlah) {
      pengirim.saldo -= jumlah;
      penerima.saldo += jumlah;
      console.log(`Transfer Rp${jumlah} dari ${pengirim.nama} ke ${penerima.nama} berhasil.`);
      console.log(`Saldo ${pengirim.nama}: Rp${pengirim.saldo}`);
      console.log(`Saldo ${penerima.nama}: Rp${penerima.saldo}`);
    } else {
      console.log(`Transfer gagal. Saldo ${pengirim.nama} tidak cukup.`);
    }
  }
};

// Simulasi tambahan (boleh kamu tambahkan di bawah ini untuk testing)
const nasabah2 = {
  nama: "Kurnia",
  saldo: 500,
  deposit: function (jumlah) {
    this.saldo += jumlah;
    console.log(`Hi ${this.nama}, deposit Rp${jumlah}. Saldo sekarang: Rp${this.saldo}`);
  },
  withdraw: function (jumlah) {
    if (this.saldo >= jumlah) {
      this.saldo -= jumlah;
      console.log(`Hi ${this.nama}, withdraw Rp${jumlah}. Saldo sekarang: Rp${this.saldo}`);
    } else {
      console.log(`Hi ${this.nama}, saldo tidak cukup untuk withdraw Rp${jumlah}`);
    }
  }
};

// Simulasi transaksi
console.log("=== Saldo Awal ===");
console.log(`${nasabah.nama}: Rp${nasabah.saldo}`);
console.log(`${nasabah2.nama}: Rp${nasabah2.saldo}`);

console.log("\n=== Transaksi ===");
nasabah.deposit(500);         // Yifobah deposit
nasabah2.withdraw(200);       // Kurnia withdraw
bank.transfer(nasabah, nasabah2, 700); // Transfer dari Yifobah ke Kurnia

console.log("\n=== Saldo Akhir ===");
console.log(`${nasabah.nama}: Rp${nasabah.saldo}`);
console.log(`${nasabah2.nama}: Rp${nasabah2.saldo}`);
