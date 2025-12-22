function salam(nama) { // Yang di dalam kurung adalah parameter.
    console.log("Halo " + nama + ", Selamat datang di Algoritma Pemrograman!");
    
}
salam("Alwan"); // Yang didalam kurung adalah argumen.
// Yang dipanggil nama function tersebut (yang di dalam kurung adalah parameter)

const input = prompt("Masukkan nama kamu:");
salam(`Halo ${input}`); // Memanggil function dengan argumen dari input user.