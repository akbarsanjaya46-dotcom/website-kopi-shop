function order(productName) {
  const phone = "6281314375667"; // Ganti dengan nomor WhatsApp kamu
  const message = `Halo, saya ingin memesan ${productName}. Bisa informasikan detailnya?`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}