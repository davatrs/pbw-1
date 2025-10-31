document.addEventListener("DOMContentLoaded", function () {
  updateGreeting();
});

function updateGreeting() {
  var hour = new Date().getHours();
  var greetingText = document.getElementById("greetings-text");
  console.log(new Date().getHours());
  if (!greetingText) return;
  if (hour >= 5 && hour < 11) {
    greetingText.textContent = "Selamat Pagi";
  } else if (hour >= 11 && hour < 15) {
    greetingText.textContent = "Selamat Siang";
  } else if (hour >= 15 && hour < 18) {
    greetingText.textContent = "Selamat Sore";
  } else {
    greetingText.textContent = "Selamat Malam";
  }
}

// Login
//Error uname / pass
function showModal(message) {
  document.getElementById("modal-message").textContent = message;
  document.getElementById("error-modal").style.display = "flex";
}

var closeModalBtn = document.getElementById("close-modal");
if (closeModalBtn) {
  closeModalBtn.addEventListener("click", function () {
    var errModal = document.getElementById("error-modal");
    if (errModal) errModal.style.display = "none";
  });
}

var loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // var email = document.getElementById("email").value.trim();
    // var password = document.getElementById("password").value.trim();
    // // var messageBox = document.getElementById("message");

    // var user = dataPengguna.find(function (u) {
    //   return u.email === email && u.password === password;
    // });

    // if (user) {
    //   // alert("Login Berhasil!\nSelamat datang: " + user.nama + "\nRole: " + user.role);
    //   // // contoh redirect halaman
    //   // // window.location.href = "dashboard.html";
    //   messageBox.textContent = "Login berhasil! Selamat datang " + user.nama;
    //   messageBox.className = "message success";
    //   messageBox.style.display = "block";
    //   setTimeout(function () {
    //     window.location.href = "dashboard.html";
    //   }, 1000);
    // } else {
    //   // alert("Email atau password salah!");
    //   messageBox.textContent = "Email atau password salah!";
    //   messageBox.className = "message error";
    //   messageBox.style.display = "block";
    // }

    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value.trim();

    var user = dataPengguna && dataPengguna.find && dataPengguna.find((u) => u.email === email && u.password === password);

    if (user) {
      alert("Login Berhasil!\nSelamat datang: " + user.nama);
      window.location.href = "dashboard.html";
    } else {
      showModal("Email atau password salah!");
    }
  });
}

// Forgot Password
var modalForgot = document.getElementById("forgotModal");
var forgotLink = document.querySelector(".forgot-password");
var closeForgotBtn = document.querySelector("#close");
if (forgotLink) {
  forgotLink.addEventListener("click", function (e) {
    e.preventDefault();
    if (modalForgot) modalForgot.style.display = "flex";
  });
}
if (closeForgotBtn) {
  closeForgotBtn.addEventListener("click", function () {
    if (modalForgot) modalForgot.style.display = "none";
  });
}
window.addEventListener("click", function (e) {
  if (modalForgot && e.target === modalForgot) modalForgot.style.display = "none";
});

var forgotSubmitBtn = document.getElementById("forgotSubmit");
if (forgotSubmitBtn) {
  forgotSubmitBtn.addEventListener("click", function () {
    var email = document.getElementById("forgotEmail").value.trim();
    var msgBox = document.getElementById("forgotMessage");

    var user = dataPengguna && dataPengguna.find && dataPengguna.find((u) => u.email === email);

    if (user) {
      if (msgBox) {
        msgBox.textContent = "Password anda: " + user.password;
        msgBox.className = "modal-message success";
        msgBox.style.display = "block";
      }
    } else {
      if (msgBox) {
        msgBox.textContent = "Email tidak ditemukan!";
        msgBox.className = "modal-message error";
        msgBox.style.display = "block";
      }
    }
  });
}

// Register User Baru
var registerLinkAnchor = document.querySelector(".register-link a");
if (registerLinkAnchor) {
  registerLinkAnchor.addEventListener("click", function (event) {
    event.preventDefault();

    var registerModal = document.getElementById("register-modal");
    var openRegisterBtn = document.getElementById("open-register");
    var closeRegisterBtn = document.getElementById("close-register");

    if (openRegisterBtn) {
      openRegisterBtn.addEventListener("click", function (event) {
        event.preventDefault();
        if (registerModal) registerModal.classList.add("active");
      });
    }
    if (closeRegisterBtn) {
      closeRegisterBtn.addEventListener("click", function () {
        if (registerModal) registerModal.classList.remove("active");
      });
    }
    window.addEventListener("click", function (event) {
      if (registerModal && event.target === registerModal) {
        registerModal.classList.remove("active");
      }
    });
  });
}
// // Tambah ke list
// var newUser = {
//   id: dataPengguna.length + 1,
//   nama: nama,
//   email: email,
//   password: password,
//   role: "User Baru",
//   lokasi: "-",
// };

// dataPengguna.push(newUser);
// alert("Registrasi berhasil!\nSilahkan login.");

// Toggle Show Password
// document.querySelector(".toggle-password").addEventListener("click", function () {
//   //   var input = document.getElementById("password");
//   //   var icon = decument.getElementById("showIcon");
//   //   if (input.type === "password") {
//   //     input.type = "text";
//   //     // Eye slash icon (hidden)
//   //     icon.innerHTML = `
//   //                     <span class="material-symbols-outlined">visibility_off</span>
//   //                 `;
//   //   } else {
//   //     input.type = "password";
//   //     // Eye icon (visible)
//   //     icon.innerHTML = `
//   //                  <span class="material-symbols-outlined">visibility</span>
//   //                 `;
//   //   }
// });
var passwordInput = document.getElementById("password");
var toggleButton = document.getElementById("showIcon");
if (toggleButton && passwordInput) {
  var iconSpan = toggleButton.querySelector(".material-symbols-outlined");
  toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      if (iconSpan) iconSpan.textContent = "visibility_off";
    } else {
      passwordInput.type = "password";
      if (iconSpan) iconSpan.textContent = "visibility";
    }
  });
}

// Tracking
function trackPengiriman() {
  var inputDO = document.getElementById("inputDO");
  var container = document.getElementById("trackingResult");
  var resNama = document.getElementById("resNama");
  var resStatus = document.getElementById("resStatus");
  var resEkspedisi = document.getElementById("resEkspedisi");
  var resTanggal = document.getElementById("resTanggal");
  var resPaket = document.getElementById("resPaket");
  var resTotal = document.getElementById("resTotal");
  var resPerjalanan = document.getElementById("resPerjalanan");

  if (!inputDO || !container) return; // required elements missing

  var doNumber = inputDO.value.trim();

  container.style.display = "none";
  if (resNama) resNama.textContent = "";
  if (resStatus) {
    resStatus.textContent = "";
    resStatus.style.color = "";
  }
  if (resEkspedisi) resEkspedisi.textContent = "";
  if (resTanggal) resTanggal.textContent = "";
  if (resPaket) resPaket.textContent = "";
  if (resTotal) resTotal.textContent = "";
  if (resPerjalanan) resPerjalanan.innerHTML = "";

  if (!doNumber) {
    showModal("Masukkan nomor DO terlebih dahulu.");
    return;
  }

  var entry = dataTracking && dataTracking[doNumber];
  if (!entry) {
    showModal("Nomor DO " + doNumber + " tidak ditemukan dalam sistem.");
    return;
  }

  container.style.display = "block";
  if (resNama) resNama.textContent = entry.nama || "-";
  if (resStatus) resStatus.textContent = entry.status || "-";
  if (resEkspedisi) resEkspedisi.textContent = entry.ekspedisi || "-";
  if (resTanggal) resTanggal.textContent = entry.tanggalKirim || "-";
  if (resPaket) resPaket.textContent = entry.paket || "-";
  if (resTotal) resTotal.textContent = entry.total || "-";

  if (entry.perjalanan && resPerjalanan) {
    entry.perjalanan.forEach(function (item) {
      var li = document.createElement("li");
      li.innerHTML = `<strong>${item.waktu}</strong> — ${item.keterangan}`;
      resPerjalanan.appendChild(li);
    });
  }
}

var btnCari = document.getElementById("btnCari");
if (btnCari) btnCari.addEventListener("click", trackPengiriman);

//Stock Page
function tampilkanBahanAjar() {
  var container = document.getElementById("bahanAjarContainer");
  if (!container) return;

  // Buat tabel
  container.innerHTML = `
    <table class="table-bahan">
      <thead>
        <tr>
          <th>Kode Barang</th>
          <th>Nama Barang</th>
          <th>Jenis</th>
          <th>Edisi</th>
          <th>Stok</th>
          <th>Lokasi</th>
        </tr>
      </thead>
      <tbody>
        ${dataBahanAjar
          .map(
            (bahan) => `
          <tr>
            <td>${bahan.kodeBarang}</td>
            <td>${bahan.namaBarang}</td>
            <td>${bahan.jenisBarang}</td>
            <td>${bahan.edisi}</td>
            <td>${bahan.stok}</td>
            <td>${bahan.kodeLokasi}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

// Tambah bahan ajar baru
function tambahBahanAjar(e) {
  e.preventDefault();

  var kodeLokasi = document.getElementById("kodeLokasi").value;
  var kodeBarang = document.getElementById("kodeBarang").value;
  var namaBarang = document.getElementById("namaBarang").value;
  var jenisBarang = document.getElementById("jenisBarang").value;
  var edisi = document.getElementById("edisi").value;
  var stok = document.getElementById("stok").value;

  // Cek form kosong
  if (!kodeLokasi || !kodeBarang || !namaBarang || !jenisBarang || !edisi || !stok) {
    alert("Mohon isi semua field!");
    return;
  }

  // Tambah ke array
  var bahanBaru = {
    kodeLokasi: kodeLokasi,
    kodeBarang: kodeBarang,
    namaBarang: namaBarang,
    jenisBarang: jenisBarang,
    edisi: edisi,
    stok: Number(stok),
    cover: "assets/default-book.png",
  };

  dataBahanAjar.push(bahanBaru);

  // Reset form dan refresh tampilan
  document.getElementById("formTambah").reset();
  tampilkanBahanAjar();
  alert("Bahan ajar berhasil ditambahkan!");
}

// Initialize
window.onload = function () {
  tampilkanBahanAjar();
  var form = document.getElementById("formTambah");
  if (form) {
    form.addEventListener("submit", tambahBahanAjar);
  }
};
