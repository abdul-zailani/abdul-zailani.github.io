---
name: tech-essay-writing
description: "When writing, editing, or converting blog posts into SRE/DevOps practitioner opinion essays. Enforces non-tutorial format, human narrative style, max 5 min read limit, zero AI slop, and operational-minded insights over step-by-step documentation."
---

# Technical Essay & Opinion Writing Skill

Gunakan panduan ini saat menulis, menyunting, atau mengubah artikel blog di `_posts/` menjadi **esai/opini teknikal berpola pikir praktisi SRE & DevOps**.

Tujuan utama skill ini adalah menghasilkan tulisan opini/pemikiran (*thought leadership*) yang tajam, enak dibaca sekali duduk, dan **bukan berbentuk tutorial teknikal / *how-to guide***.

---

## 1. Aturan Keras: Bukan Tutorial Teknikal (Anti-Tutorial Rule)

- **Dilarang menggunakan format panduan *step-by-step* atau troubleshooting 1-2-3:**
  - Hindari membuat daftar langkah perintah CLI (seperti `1. Jalankan dig...`, `2. Jalankan tcpdump...`, `3. Edit config nginx...`).
  - Hindari gaya dokumentasi *how-to*, blok perintah terminal beruntun, atau panduan instalasi/konfigurasi kaku.
- **Fokus pada *Why*, Abstraksi Sistem, & Mindset:**
  - Bahas *mengapa* suatu pendekatan berbahaya atau efektif di produksi.
  - Diskusi berpusat pada dinamika sistem, *leaky abstractions*, mental model insinyur, dan dampak operasional/bisnis.
- **Sebutkan istilah teknis sebagai konteks narasi, bukan instruksi:**
  - Sebutkan berkas/mekanisme (`ndots:5`, `cgroup v2`, `nf_conntrack`, `IAM wildcard`, `seccomp-bpf`) dalam narasi esai untuk memberikan bobot realistis, bukan sebagai perintah CLI yang harus diketik pembaca.

---

## 2. Batas Panjang & Struktur Tulisan

- **Durasi Baca:** Wajib **maksimal 5 min read** (~950 kata). Target ideal: **3–4 min read** (~550–750 kata).
- **Alur Narasi Esai (4 Bagian Utama):**
  1. **Premis & Dilema Utamanya:** Nyatakan dilema atau fenomena riil di lapangan dalam 1–2 paragraf awal (langsung ke masalah, tanpa pembuka klise AI).
  2. **Realita Operasional & Kasus Nyata:** Hadirkan 2–3 contoh kegagalan/kasus konkret di produksi secara padat, fokus pada pola pikir dan asumsi yang salah.
  3. **Prinsip & Kebiasaan Praktis:** Rangkum 3 poin mindset atau kebiasaan kerja yang realistis untuk mengatasi dilema tersebut.
  4. **Penutup:** 1 paragraf sintesis yang menegaskan perspektif praktisi tanpa *comment-bait*.
- **Format Judul & Kelengkapan Standar Artikel:**
  - **Judul (`title`):** Gunakan pola `[Topik/Konteks Tajam]: [Subjudul Teknis/Pernyataan Praktisi]` (contoh: `Guardrail AI Agent di Produksi: Mengapa LLM Tidak Bisa Mengawasi Dirinya Sendiri`).
  - **Cover Image:** Pasang `image: /assets/images/og/<slug>.png` di *frontmatter* (untuk `og:image` `1200x630` PNG yang ramah WhatsApp/LinkedIn/X), lalu tampilkan gambar ilustrasi isi artikel lewat blok `<figure><picture>` (WebP + *fallback* JPG/PNG) di awal artikel.
    - Untuk tangkapan layar atau meme *portrait* (`width < height`), crop bersih bar status/navigasi OS terlebih dahulu sebelum konversi JPG+WebP, dan gunakan kelas `mx-auto max-w-lg w-full h-auto` (hindari `object-cover max-h-[480px]` agar panel atas/bawah tidak terpotong).
  - **Tautan Internal (`### Baca Juga`):** Di bagian paling bawah setelah Penutup, wajib sertakan `### Baca Juga` berisi 3 tautan internal ke artikel relevan di `_posts/` menggunakan format `/YYYY/MM/DD/<slug>/`.

---

## 3. Bebas Total dari AI Slop (Integrasi dengan Anti-Slop)

Wajib mematuhi seluruh aturan `anti-slop-writing`:
- **0 em-dash (`—`) atau en-dash (`–`)** sebagai pembatas kalimat (ganti dengan koma, titik, titik dua, atau kurung).
- **0 pola kontras dramatis** (*"bukan X, melainkan Y"* / *"bukan sekadar X"*).
- **0 pertanyaan retoris berjawab sendiri** (*"Mengapa? Karena..."* / *"Hasilnya? ..."*).
- **0 pembuka/penutup klise AI** (*"Di era digital..."*, *"Mari kita bedah..."*, *"Bagaimana pendapat Anda?..."*).
- **0 kotak ringkasan emoji** (`🎯 Key Takeaways`) di awal artikel.
- **Jangan mengulang isi infografis** ke dalam daftar bullet dan tabel HTML sekaligus.

---

## 4. Checklist Verifikasi Sebelum Commit

```bash
# 1. Jalankan linter sanitasi & durasi baca (wajib 0 error / warning)
# Pastikan berkas baru memiliki 0 error/warning (artikel lawas pra-refactor bisa memunculkan galat historis saat --strict)
node scripts/sanitize-content.mjs --strict

# 2. Pastikan 0 em-dash / en-dash pembatas
grep -nE "—|–" _posts/<nama-file>.md || echo "Bersih 100%"
```
