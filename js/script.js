function navigateTo(page) {
  window.location.href = page;
}

const greetingElement = document.getElementById("greeting");
if (greetingElement) {
  const nama = "Harfi";
  greetingElement.textContent = `Hi ${nama}, Welcome To Website`;
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

function kirim() {
  const nama = document.getElementById("nama").value.trim();
  const tgl = document.getElementById("tgl").value;
  const pesan = document.getElementById("pesan").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked').value;

  if (!nama || !tgl || !pesan) {
    alert("Semua field harus diisi!");
    return;
  }

  const now = new Date();
  const waktu = now.toUTCString();

  document.getElementById("currentTime").innerText = waktu;
  document.getElementById("outNama").innerText = nama;
  document.getElementById("outTgl").innerText = tgl;
  document.getElementById("outGender").innerText = gender;
  document.getElementById("outPesan").innerText = pesan;
}
