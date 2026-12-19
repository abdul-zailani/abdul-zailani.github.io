---
layout: post
title: >-
  Belajar Mengelola Infrastruktur Kesehatan Digital Skala Nasional: From Private
  Sector ke GovTech
date: '2026-12-19 07:00:00 +0700'
categories:
  - Career
  - Cloud Infrastructure
tags:
  - career
  - infrastructure
  - public-service
  - govtech
  - scale
  - reliability
  - digital-health
description: >-
  Refleksi singkat tentang transisi dari private sector ke infrastruktur
  kesehatan nasional—dari sekadar mengejar speed menuju menjaga keandalan
  layanan publik di 34 provinsi.
excerpt: >-
  Di sektor publik skala nasional, keandalan bukan lagi soal matriks bisnis,
  melainkan tentang memastikan layanan publik di lapangan tidak terhenti.
reading_time: 4 min read
image: /assets/images/og/membangun-jembatan-digital-ke-sektor-kesehatan-nasional.webp
last_modified_at: '2026-12-19'

---

<div class="my-8 text-center">
  <img
    src="{{ '/assets/images/og/membangun-jembatan-digital-ke-sektor-kesehatan-nasional.webp' | relative_url }}"
    width="800"
    height="420"
    loading="eager"
    fetchpriority="high"
    decoding="async"
    alt="Ilustrasi infrastruktur digital yang menghubungkan berbagai fasyankes di seluruh Indonesia"
    class="rounded-xl shadow-md border border-slate-200 dark:border-slate-800 mx-auto"
  >
</div>
---

<div class="my-8 text-center">
  <img
    src="{{ '/assets/images/og/membangun-jembatan-digital-ke-sektor-kesehatan-nasional.webp' | relative_url }}"
    width="800"
    height="420"
    loading="eager"
    fetchpriority="high"
    decoding="async"
    alt="Ilustrasi infrastruktur digital yang menghubungkan berbagai fasyankes di seluruh Indonesia"
    class="rounded-xl shadow-md border border-slate-200 dark:border-slate-800 mx-auto"
  >
</div>

Awal November lalu menandai babak baru dalam perjalanan karier saya: berpindah dari iklim *private sector* yang serba cepat ke lingkungan GovTech di Peruri INA Digital Health (Kemenkes).

Transisi ini membawa pergeseran sudut pandang yang cukup mendasar tentang arti *scale* dan *engineering impact*.

---

## Key Takeaways

1. **Scale Nasional:** Di ekosistem kesehatan publik, *scale* berarti ratusan fasyankes, ribuan dokter, dan jutaan data pasien di seluruh 34 provinsi.

2. **Reliability di Atas Speed:** Fokus pergeseran dari *move fast* menjadi *maintain reliability* untuk memastikan layanan publik tidak pernah mati.

3. **Impact Nyata:** Indikator keberhasilan bukan hanya traffic atau fitur baru, melainkan kenyamanan pengguna—dokter, nakes, dan pasien yang bisa bekerja tanpa hambatan.

4. **GovTech Mindset:** Menjadi bagian dari infrastruktur publik berarti memikul tanggung jawab yang jauh lebih besar daripada sekadar build tooling atau pipeline.

---

## Pergeseran Makna *Scale*

Di ranah komersial, *scale* sering kali diukur dari *traffic peak*, *active users*, atau *conversion rate*. Angka-angka di dasbor sering kali berfungsi sebagai *north star* untuk tim engineering.

Namun saat berhadapan dengan infrastruktur digital kesehatan nasional, definisi tersebut berubah total.

---

### Dari Metrik ke Realitas

Di balik angka-angka di dasbor, ada alur data riwayat medis, rujukan fasyankes, hingga integrasi rekam medis di ribuan rumah sakit dan puskesmas lintas 34 provinsi. Setiap request yang masuk melalui sistem ini adalah data kehidupan seorang pasien.

Satu detik gangguan bukan lagi soal *lost revenue* atau pengurangan engagement user. Di konteks ini, gangguan layanan langsung memengaruhi:

- Dokter tidak bisa melihat riwayat pasien
- Petugas kesehatan tidak bisa mengirim data balita
- Nakes terhambat saat melakukan diagnosa

Dalam milidetik, dampaknya merata ke 34 provinsi. Skala nasional membuat setiap error harus dihandle dengan berat hati.

---

## *Reliability* di Atas *Speed*

Di tempat sebelumnya, *heuristic* kerja saya cukup sederhana: *move fast, deploy, fix fast*. Jika ada eror produksi, *rollback* atau rilis *patch* dalam beberapa menit sudah dianggap wajar.

Di sektor swasta atau startup, *move fast* sering kali dikaitkan dengan kebebasan untuk eksperimen dan inovasi.

Namun di skala nasional, *mindset* tersebut harus disesuaikan. Kecepatan merilis fitur baru harus diimbangi dengan kehati-hatian ekstra.

---

### Mitigasi Risiko yang Tepat

Setiap perubahan pada infrastruktur yang melayani layanan publik melibatkan risiko potensi gangguan. Sebagai engineer, kita harus mempertimbangkan:

1. **Dampak Downstream** — Apakah perubahan ini akan memengaruhi sistem lain yang terintegrasi?

2. **Scope Pembatasan** — Kapan deployment yang berisiko bisa dilakukan tanpa mengganggu layanan yang sedang aktif?

3. **Rollback Strategy** — Apakah kita memiliki cadangan cepat jika terjadi error?

4. **Monitoring Real-time** — Apakah kita bisa mendeteksi masalah sebelum user menyadarinya?

Dalam lingkungan ini, *reliability* bukan lagi sekadar kriteria tersendiri, melainkan *prerequisite* untuk setiap inisiatif development.

---

## Misi yang Terikat Realitas

Bekerja di ekosistem kesehatan publik memberikan pemahaman baru tentang dampak pekerjaan seorang *infrastructure specialist*.

---

### Indikator Sukses yang Berbeda

Di ranah komersial, indikator keberhasilan biasanya jelas dan terukur:
- *Deployment berhasil tanpa error*
- *User engagement meningkat*
- *Fitur baru direlease dengan target deadline*

Namun di GovTech, indikator tersebut sering kali terasa sepi.

Bukan karena tidak ada kepuasan, melainkan karena kesuksesannya datang dalam bentuk:
- Sistem berjalan mulus tanpa kendala
- Dokter dan nakes di daerah bisa menjalankan tugas tanpa terganggu
- Data terintegrasi dengan aman dan konsisten
- Pelayanan publik berjalan normal bahkan di saat tertinggi beban

---

### Fokus pada Kepuasan Pengguna

Dalam artikel *Measuring Tech Empathy* oleh Dr. Gita Ayu, dikatakan bahwa seorang engineer yang baik adalah yang memahami bahwa sistemnya akan digunakan oleh orang-orang yang butuh dan tidak bisa 'switch' ke competitor.

Di sektor publik, *user*-nya bukan sekadar pengguna aplikasi yang bisa memilih alternatif lain. *User*-nya adalah:
- Dokter spesialis yang sedang melakukan operasi
- Petugas kesehatan di desa terpencil
- Pasien yang membutuhkan akses data kesehatan terintegrasi

Setiap gangguan adalah pembatasan pelayanan publik yang seharusnya tidak terjadi.

---

## Penutup

Perpindahan ini mengajarkan saya bahwa esensi pekerjaan teknis pada akhirnya adalah tentang kebermanfaatan.

Mengelola infrastruktur di skala nasional mengajarkan kerendahan hati: bahwa sistem yang kita bangun bukan untuk menonjolkan ego teknis atau membangun showcase pipeline yang canggih. Sistem tersebut ada untuk memastikan pelayanan publik tetap tangguh dan terpercaya bagi siapa pun yang mengandalkannya.

Kesimpulannya: bukan soal *scale* atau *tooling*, melainkan soal *impact*. Dan di skala nasional, impact ini berada di tangan kita untuk mengamankan layanan kesehatan bagi jutaan orang.

---

> *"Indikator sukses terbaik dari infrastruktur publik adalah ketika sistem bekerja begitu stabil hingga tak ada yang menyadari kerumitan di belakangnya."*
