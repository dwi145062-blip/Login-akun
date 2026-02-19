// =======================
// AMBIL USERS DARI STORAGE
// =======================
function getUsers() {
  let users = localStorage.getItem("usersData");
  return users ? JSON.parse(users) : [];
}

// =======================
// SIMPAN USERS KE STORAGE
// =======================
function saveUsers(users) {
  localStorage.setItem("usersData", JSON.stringify(users));
}

// =======================
// SAAT WEB DIBUKA
// =======================
window.onload = function () {
  // kalau belum ada user, buat admin default
  let users = getUsers();
  if (users.length === 0) {
    users.push({
      nama: "Administrator",
      username: "admin",
      email: "admin@gmail.com",
      password: "12345",
      role: "Admin"
    });
    saveUsers(users);
  }

  // cek apakah sudah login
  let savedUser = localStorage.getItem("loginUserData");
  if (savedUser) {
    let userData = JSON.parse(savedUser);
    showDashboard(userData);
  } else {
    showLogin();
  }
};

// =======================
// TAMPILKAN HALAMAN LOGIN
// =======================
function showLogin() {
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("registerBox").style.display = "none";
  document.getElementById("dashboardBox").style.display = "none";

  document.getElementById("loginMsg").innerHTML = "";
}

// =======================
// TAMPILKAN HALAMAN REGISTER
// =======================
function showRegister() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "block";
  document.getElementById("dashboardBox").style.display = "none";

  document.getElementById("regMsg").innerHTML = "";
}

// =======================
// REGISTER
// =======================
function register() {
  let nama = document.getElementById("regNama").value.trim();
  let username = document.getElementById("regUsername").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = document.getElementById("regPassword").value.trim();
  let regMsg = document.getElementById("regMsg");

  if (nama === "" || username === "" || email === "" || password === "") {
    regMsg.innerHTML = "⚠️ Semua data wajib diisi!";
    return;
  }

  let users = getUsers();

  // cek username sudah ada atau belum
  let cekUser = users.find(u => u.username === username);

  if (cekUser) {
    regMsg.innerHTML = "❌ Username sudah dipakai! coba yang lain.";
    return;
  }

  // buat user baru
  let newUser = {
    nama: nama,
    username: username,
    email: email,
    password: password,
    role: "Member"
  };

  users.push(newUser);
  saveUsers(users);

  regMsg.innerHTML = "✅ Akun berhasil dibuat! Silakan login.";

  // kosongkan form
  document.getElementById("regNama").value = "";
  document.getElementById("regUsername").value = "";
  document.getElementById("regEmail").value = "";
  document.getElementById("regPassword").value = "";

  setTimeout(() => {
    showLogin();
  }, 1000);
}

// =======================
// LOGIN
// =======================
function login() {
  let username = document.getElementById("loginUsername").value.trim();
  let password = document.getElementById("loginPassword").value.trim();
  let loginMsg = document.getElementById("loginMsg");

  if (username === "" || password === "") {
    loginMsg.innerHTML = "⚠️ Username dan password wajib diisi!";
    return;
  }

  let users = getUsers();
  let user = users.find(u => u.username === username && u.password === password);

  if (user) {
    let waktuLogin = new Date().toLocaleString("id-ID");

    let userData = {
      nama: user.nama,
      username: user.username,
      email: user.email,
      role: user.role,
      loginTime: waktuLogin
    };

    // simpan data user yang login
    localStorage.setItem("loginUserData", JSON.stringify(userData));

    showDashboard(userData);
  } else {
    loginMsg.innerHTML = "❌ Username atau password salah!";
  }
}

// =======================
// DASHBOARD
// =======================
function showDashboard(userData) {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "none";
  document.getElementById("dashboardBox").style.display = "block";

  // tampilkan info user
  document.getElementById("userDisplay").innerHTML = `
    <b>Nama:</b> ${userData.nama}<br>
    <b>Username:</b> ${userData.username}<br>
    <b>Email:</b> ${userData.email}<br>
    <b>Role:</b> ${userData.role}<br>
    <b>Waktu Login:</b> ${userData.loginTime}
  `;

  // bersihkan box daftar user
  document.getElementById("allUsersBox").style.display = "none";
  document.getElementById("allUsersBox").innerHTML = "";

  // tombol admin hanya muncul kalau Admin
  if (userData.role === "Admin") {
    document.getElementById("btnUsers").style.display = "block";
  } else {
    document.getElementById("btnUsers").style.display = "none";
  }
}

// =======================
// LIHAT SEMUA USER (ADMIN)
function showAllUsers() {
  let users = getUsers();
  let box = document.getElementById("allUsersBox");

  // toggle buka/tutup
  if (box.style.display === "block") {
    box.style.display = "none";
    return;
  }

  box.style.display = "block";

  let html = "<b>📌 Daftar Semua User (Admin View):</b><br><br>";

  users.forEach((u, i) => {
    html += `
      <b>${i + 1}. ${u.nama}</b><br>
      Username: ${u.username}<br>
      Email: ${u.email}<br>
      Role: ${u.role}<br>
      Password: <span style="color:yellow;"><b>${u.password}</b></span><br>
      <hr>
    `;
  });

  box.innerHTML = html;
}

// =======================
// LOGOUT
// =======================
function logout() {
  localStorage.removeItem("loginUserData");
  location.reload();
}
function togglePassword(inputId) {
  let input = document.getElementById(inputId);

  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}