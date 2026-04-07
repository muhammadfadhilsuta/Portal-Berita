// ================= HAMBURGER =================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ================= SMOOTH SCROLL =================
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
        navMenu.classList.remove("active");
    });
});

// ================= DATA AWAL =================
let dataBerita = JSON.parse(localStorage.getItem("berita")) || [
    { judul: "AI Modern", isi: "Teknologi berkembang pesat", kategori: "Teknologi", tanggal: "2026-04-07" },
    { judul: "Sepak Bola", isi: "Timnas menang besar", kategori: "Olahraga", tanggal: "2026-04-07" },
    { judul: "Ekonomi Stabil", isi: "Pasar membaik", kategori: "Ekonomi", tanggal: "2026-04-07" },
    { judul: "Politik Baru", isi: "Kebijakan baru diumumkan", kategori: "Politik", tanggal: "2026-04-07" }
];

// ================= ELEMENT =================
const form = document.getElementById("formBerita");
const list = document.getElementById("listBerita");

// ================= TAMPILKAN DATA =================
function tampilkanData() {
    list.innerHTML = "";

    dataBerita.forEach((item, index) => {
        const judul = item.judul || "Tanpa Judul";
        const isi = item.isi || "Tidak ada isi";
        const kategori = item.kategori || "Umum";
        const tanggal = item.tanggal || "-";

        const div = document.createElement("div");
        div.classList.add("card-item");

        div.innerHTML = `
            <h3>${judul}</h3>
            <small>📂 ${kategori} | 📅 ${tanggal}</small>
            <p>${isi}</p>
            <button onclick="hapusData(${index})">Hapus</button>
        `;

        list.appendChild(div);
    });
}

// ================= HAPUS =================
function hapusData(index) {
    if (confirm("Yakin hapus berita ini?")) {
        dataBerita.splice(index, 1);
        saveData();
        tampilkanData();
        showToast("❌ Berita dihapus");
    }
}

// ================= SIMPAN =================
function saveData() {
    localStorage.setItem("berita", JSON.stringify(dataBerita));
}

// ================= VALIDASI FORM =================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    const judul = document.getElementById("judul");
    const email = document.getElementById("email");
    const telepon = document.getElementById("telepon");
    const kategori = document.getElementById("kategori");
    const isi = document.getElementById("isi");
    const jenis = document.querySelector('input[name="jenis"]:checked');
    const setuju = document.getElementById("setuju");

    // reset error
    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    // VALIDASI
    if (judul.value.trim() === "") {
        setError("errJudul", "Judul wajib diisi");
        valid = false;
    }

    if (!validateEmail(email.value)) {
        setError("errEmail", "Email tidak valid");
        valid = false;
    }

    if (telepon.value === "" || telepon.value <= 0) {
        setError("errTelepon", "Nomor harus lebih dari 0");
        valid = false;
    }

    if (kategori.value === "") {
        setError("errKategori", "Pilih kategori");
        valid = false;
    }

    if (!jenis) {
        setError("errJenis", "Pilih jenis artikel");
        valid = false;
    }

    if (isi.value.trim() === "") {
        setError("errIsi", "Isi tidak boleh kosong");
        valid = false;
    }

    if (!setuju.checked) {
        showToast("⚠️ Harus menyetujui syarat!");
        valid = false;
    }

    if (!valid) return;

    // ================= TAMBAH DATA =================
    const today = new Date().toISOString().split("T")[0];

    const dataBaru = {
        judul: judul.value,
        isi: isi.value,
        kategori: kategori.value,
        tanggal: today
    };

    dataBerita.unshift(dataBaru);

    saveData();
    tampilkanData();

    form.reset();

    showToast("✅ Artikel berhasil ditambahkan!");
});

// ================= VALIDASI EMAIL =================
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ================= ERROR =================
function setError(id, message) {
    document.getElementById(id).innerText = message;
}

// ================= TOAST =================
function showToast(message) {
    const toast = document.createElement("div");

    toast.innerText = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#111827";
    toast.style.color = "white";
    toast.style.padding = "10px 15px";
    toast.style.borderRadius = "8px";

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2000);
}

// ================= INIT =================
tampilkanData();