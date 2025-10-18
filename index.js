const ubah = document.getElementById("ubah");
const judul = document.getElementById("judul");
ubah.addEventListener("click", function () {
    judul.textContent = "Teks Berhasil Diubah!";
    ubah.style.backgroundColor = "red";
});