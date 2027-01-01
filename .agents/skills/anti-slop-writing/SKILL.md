---
name: anti-slop-writing
description: "When writing, rewriting, or editing blog posts in _posts/ for abdul-zailani.github.io. Enforces crisp, human, Indonesian SRE/DevOps prose free of AI slop tells (em-dashes, contrast reveals, stock openers, rhetorical self-answers, emoji callout boxes, tutorial-style CLI step-by-step padding, and redundant padding)."
---

# Anti-Slop Writing & Editing Skill

Gunakan panduan ini setiap kali menulis, merevisi, atau merapikan artikel di `_posts/`. Target gaya penulisan adalah suara praktisi DevOps/SRE Indonesia yang langsung ke inti, akurat secara teknis, dan **wajib maksimal 5 min read** (target ideal 3–4 min read).

## Aturan Keras (Wajib Bebas dari Pola Ini)

1. **Dilarang memakai em-dash (`—`) dan en-dash (`–`) sebagai pembatas kalimat.**
   - Ganti dengan titik (`.`), koma (`,`), titik dua (`:`), atau tanda kurung `(...)`.
   - Pola `kata—penjelasan sisipan—lanjutan` adalah penanda AI paling mencolok.
   - Hindari juga en-dash (`–`) tanpa spasi pada rentang angka atau tahun (misalnya tulis `2022 hingga 2026`, bukan `2022–2026`) agar lolos pemeriksaan `grep -nE "—|–"`.

2. **Dilarang memakai pola kontras dramatis (*contrast reveal*).**
   - Hindari: *"bukan X, melainkan Y"*, *"bukan sekadar X, tapi Y"*, *"bukan hanya X, tetapi Y"*, *"X adalah A, bukan B"* (contoh: *"Jadikan AI sebagai Tutor, Bukan Autopilot"*).
   - Hindari juga varian pendek *"lakukan X, bukan Y"* meski tanpa kata *"melainkan"*; ubah menjadi pernyataan positif langsung.
   - Perbaikan: Langsung nyatakan fakta dan alasannya dalam kalimat aktif biasa.

3. **Dilarang memakai pertanyaan retoris berjawab sendiri.**
   - Hindari: *"Mengapa? Karena..."*, *"Hasilnya? ..."*, *"Apakah berarti kita tidak boleh...? Tentu saja tidak."*
   - Perbaikan: Hapus pertanyaannya, langsung tulis pernyataannya.

4. **Dilarang memakai pembuka, kotak ringkasan, dan penutup klise AI.**
   - Pembuka terlarang: *"Pernahkah Anda melihat..."*, *"Di era digital / generative AI / cloud-native..."*, *"Lanskap teknologi..."*, *"Tak dapat dipungkiri..."*, *"Mari kita bedah..."*, *"Yuk simak..."*.
   - Kotak ringkasan terlarang: `> ### 🎯 Ringkasan Utama (Key Takeaways)` dengan emoji dan daftar bullet berlabel tebal di awal artikel.
   - Penutup terlarang: *engagement bait* generik (*"Bagaimana pengalaman Anda? Mari berdiskusi di kolom komentar..."*).
   - Hindari garis pemisah `---` di antara setiap subjudul dan penomoran heading kaku seperti `## 1. Anatomi...` s.d. `## 5. Kesimpulan: ...`.

5. **Dilarang memakai terjemahan kaku atau metafora berlebihan.**
   - Hindari: *"bom waktu yang siap meledak"*, *"piala keberhasilan"*, *"sihir hitam"*, *"game-changer"*, *"solusi inovatif/revolusioner"*, *"gambar Docker"* (tulis: *image* Docker), *"insinyur muda"* (tulis: engineer baru / junior), *"perkakas berat"* (tulis: *tooling* berat).

6. **Dilarang memakai format tutorial teknikal step-by-step.**
   - Hindari: Penomoran instruksi troubleshooting CLI (`1. Jalankan dig...`, `2. Jalankan tcpdump...`), blok perintah terminal bertingkat, atau format *how-to guide*.
   - Perbaikan: Tulis dalam bentuk esai/opini praktisi SRE yang membahas pola pikir, abstraksi sistem, dan trade-off di produksi.

7. **Batas keras panjang artikel: maksimal 5 min read (~950 kata).**
   - Target ideal: **3–4 min read** (~550–750 kata) agar pembaca tidak bosan.
   - Batas maksimum mutlak: **5 min read** (maksimal ~950–1.000 kata isi). Jika topik terlalu luas, pecah menjadi seri 2 bagian alih-alih memaksakan satu artikel panjang.
   - Jika artikel sudah memiliki infografis atau diagram, **jangan** menulis ulang isi infografis yang sama dalam *numbered list* lalu mengulangnya lagi dalam tabel HTML.

## Standar Kualitas Teknis

- **Fakta konkret lebih baik dari klaim umum:** Sebutkan mekanisme, konsep, atau berkas nyatanya (`ndots:5`, `nf_conntrack_max`, `memory.max` vs `memory.limit_in_bytes`, `dmesg`, `journalctl`, `ss`, `dig`, `tcpdump`, `strace`, `bubblewrap`, `seccomp-bpf`).
- **Verifikasi istilah & riset:** Pastikan setiap kasus nyata, nomor CVE, skor CVSS, tanggal kejadian, dan URL referensi sudah dicek kebenarannya sebelum ditulis.
- **Render Jekyll/HTML rapi:** Di dalam blok HTML mentah (`<table>`, `<td>`), gunakan tag HTML (`<code>`, `<em>`) alih-alih sintaks Markdown (`` `...` ``, `*...*`).

## Checklist Sebelum Selesai

Jalankan pengecekan otomatis sebelum commit:

```bash
# Cek pola slop & sanitasi konten (pakai --strict untuk fail pada warning anti-slop)
node scripts/sanitize-content.mjs --strict

# Cek cepat em-dash pada file yang baru diedit
grep -nE "—|–" _posts/<nama-file>.md
```
