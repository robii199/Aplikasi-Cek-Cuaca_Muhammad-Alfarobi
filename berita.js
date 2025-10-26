const tombolCari = document.getElementById('cari');
const hasilContainer = document.getElementById('hasil-berita');
const API_KEY = "c90466bc21a61c4b484c4a4684431212";

tombolCari.addEventListener('click', async () => {
  const keyword = document.getElementById('keyword').value.trim();
  if (keyword === "") {
    hasilContainer.innerHTML = "<p style='color:red;'>Masukkan kata kunci terlebih dahulu!</p>";
    return;
  }

  hasilContainer.innerHTML = `<p>Sedang mencari berita tentang <b>${keyword}</b>...</p>`;

  try {
    // Gunakan proxy allorigins agar http://api.mediastack.com bisa diakses via https
    const urlAsli = `http://api.mediastack.com/v1/news?access_key=${API_KEY}&languages=en&keywords=${encodeURIComponent(keyword)}&limit=2&sort=published_desc`;
    const proxyURL = `https://api.allorigins.win/get?url=${encodeURIComponent(urlAsli)}`;

    const response = await fetch(proxyURL);
    const proxyData = await response.json();
    const data = JSON.parse(proxyData.contents);

    if (!data.data || data.data.length === 0) {
      hasilContainer.innerHTML = `<p>Tidak ditemukan berita dengan kata kunci <b>${keyword}</b>.</p>`;
      return;
    }

    hasilContainer.innerHTML = "";
    data.data.forEach((item) => {
      const div = document.createElement("div");
      div.className = "hasil-item";
      div.innerHTML = `
        <h3>${item.title || "Tanpa Judul"}</h3>
        <p>${item.description || "Tidak ada deskripsi."}</p>
        <p><small><b>Sumber:</b> ${item.source || "Tidak diketahui"} | 
        <b>Tanggal:</b> ${item.published_at ? new Date(item.published_at).toLocaleDateString("id-ID") : "-"}</small></p>
        <a href="${item.url}" target="_blank">Baca selengkapnya</a>
      `;
      hasilContainer.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    hasilContainer.innerHTML = "<p style='color:red;'>Terjadi kesalahan saat memuat berita. Coba lagi nanti.</p>";
  }
});
