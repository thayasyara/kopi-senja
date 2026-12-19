/* =========================================================
   Kopi Senja - kirim data formulir ke Google Sheets
   (Google Apps Script Web App).
   Ganti nilai scriptURL dengan URL Web App (berakhiran /exec).
   ========================================================= */
const scriptURL = "https://script.google.com/macros/s/AKfycbw1JvMcRRjmuXkUf7PiJrMH3gE1P-pV_VJL86g8w9Fci8tQF261F8QxuNHcBuoIFOzWDQ/exec";

function tampilkanAlert(wadah, jenis, pesan) {
  wadah.innerHTML = '<div class="alert alert-' + jenis + ' alert-dismissible fade show" role="alert">' + pesan + '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Tutup"></button>' + "</div>";
}

function pasangFormulir(idForm, idTombol, idAlert) {
  const form = document.getElementById(idForm);
  const tombol = document.getElementById(idTombol);
  const wadahAlert = document.getElementById(idAlert);
  if (!form || !tombol || !wadahAlert) return;
  const teksAwal = tombol.textContent;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (scriptURL.indexOf("PASTE_WEB_APP_URL") !== -1) {
      tampilkanAlert(wadahAlert, "warning", "<strong>URL Web App belum diisi.</strong> Isi konstanta <code>scriptURL</code> pada <code>js/form-sheets.js</code>.");
      return;
    }

    tombol.disabled = true;
    tombol.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Loading...';

    // Isi formulir (termasuk input hidden "sheet") dikirim sebagai x-www-form-urlencoded
    const data = new URLSearchParams(new FormData(form));

    fetch(scriptURL, { method: "POST", body: data })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (hasil) {
        if (hasil.result !== "success") throw new Error(hasil.error || "Gagal menyimpan data");
        tampilkanAlert(wadahAlert, "success", "<strong>Terima kasih!</strong> Data Anda berhasil dikirim dan akan segera kami hubungi lewat WhatsApp.");
        form.reset();
      })
      .catch(function (error) {
        console.error("Error!", error.message);
        tampilkanAlert(wadahAlert, "danger", "<strong>Maaf, data belum terkirim.</strong> Periksa koneksi internet lalu coba lagi.");
      })
      .finally(function () {
        tombol.disabled = false;
        tombol.textContent = teksAwal;
      });
  });
}

pasangFormulir("form-acara", "btn-acara", "alert-acara");
pasangFormulir("form-online", "btn-online", "alert-online");
