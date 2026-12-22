---
layout: post
title: >-
  Bahaya Shortcut DevOps: Mengapa Belajar Terraform & AI Tanpa Fondasi Linux
  Bikin Debugging Jadi Neraka
date: '2026-12-19 14:00:00 +0700'
categories:
  - DevOps
  - Karier
tags:
  - DevOps
  - SRE
  - Linux
  - Networking
  - Kubernetes
  - Terraform
  - Cloud Native
  - AI
description: >-
  Risiko melompati fondasi Linux, jaringan, dan kontainer saat belajar DevOps
  dengan Terraform dan AI, serta mengapa debugging di produksi jadi buntu.
excerpt: >-
  Menjalankan Terraform dan prompt AI untuk membangun infrastruktur itu cepat.
  Masalahnya muncul ketika produksi bermasalah dan fondasi Linux serta jaringan
  tidak dikuasai.
reading_time: 4 min read
image: /assets/images/devops-shortcuts-basics.webp
last_modified_at: '2026-12-22'
---

Membangun kluster Kubernetes lengkap dengan database terkelola di *cloud* sekarang bisa selesai dalam sepuluh menit. Cukup tulis *prompt* ke LLM, salin kode Terraform yang dihasilkan, lalu jalankan `terraform apply`. Infrastruktur berdiri dan *pipeline* CI/CD langsung hijau.

Masalahnya baru muncul beberapa hari kemudian, ketika aplikasi di produksi melempar `504 Gateway Timeout` atau pod mulai *restart* berulang kali. Di titik itu, banyak engineer yang sejak awal langsung melompat ke Terraform dan AI mendadak buntu. Mereka tahu cara memanggil abstraksi paling atas, tetapi tidak mengerti apa yang berjalan di bawahnya.

<figure class="my-8 text-center">
  <img 
    src="{{ '/assets/images/devops-shortcuts-basics.webp' | relative_url }}" 
    width="720" 
    height="816" 
    loading="eager" 
    fetchpriority="high" 
    decoding="async" 
    alt="Infografis New DevOps Engineers be like: Bahaya lompat tangga tanpa fondasi Linux dan Networking"
    class="mx-auto rounded-lg shadow-md"
  >
  <figcaption class="mt-3 text-sm text-text-muted italic">Pola "skipping the basics": melompat langsung ke Terraform dan AI membuat setup awal terasa cepat, tetapi menyisakan celah besar saat harus melakukan troubleshooting di produksi.</figcaption>
</figure>

## Mengapa Jalan Pintas Terasa Masuk Akal

Seperti terlihat pada infografis di atas, jalur belajar DevOps idealnya naik bertahap: dari Linux, jaringan, *scripting*, CI/CD, Docker, Kubernetes, dan *cloud*, baru kemudian Terraform serta otomasi berbantuan AI.

Pada praktiknya, banyak orang langsung melompat ke tangga terakhir karena hasilnya instan. Tanpa perlu menghitung blok CIDR atau memahami tabel *routing* VPC, satu berkas `main.tf` sudah cukup untuk menyalakan jaringan *cloud*. Selama sistem berjalan normal, abstraksi itu terasa nyaman. Begitu muncul *edge case* seperti paket jaringan hilang, kontainer mati tanpa log jelas, atau *state* berbenturan, lapisan abstraksi tidak lagi banyak membantu.

## Tiga Kasus Produksi yang Membuat Shortcut Buntu

### 1. Gagal Resolusi DNS di Pod Kubernetes

Layanan *microservices* mulai melempar error `Could not resolve host: auth-service` atau *timeout* saat memanggil layanan internal lain. Tanpa dasar jaringan dan Linux, langkah yang sering diambil adalah menempelkan error ke LLM lalu mengikuti sarannya secara acak: me-restart pod, mengganti *image*, atau menaikkan `resources.limits`.

Engineer yang paham lapisan bawah akan langsung mengecek `/etc/resolv.conf` di dalam pod (termasuk efek `ndots:5` yang memicu pencarian DNS berulang), menguji resolusi langsung ke CoreDNS dengan `dig`, membaca log CoreDNS, hingga memeriksa tabel `conntrack` di node Linux (`nf_conntrack_count` dibanding `nf_conntrack_max`). Saat trafik tinggi, tabel *conntrack* yang penuh bisa menjatuhkan paket UDP DNS secara diam-diam. Tanpa konteks OS dan jaringan, *prompt* ke AI hanya berputar di tebakan permukaan.

### 2. Kontainer Terkena `OOMKilled` (Exit Code 137)

Kontainer database atau *worker* terus mati dengan status `OOMKilled`, padahal Terraform sudah menetapkan batas memori 4 GB. Refleks paling umum adalah menaikkan kuota menjadi 8 GB lalu menjalankan `terraform apply` lagi.

Jika memahami dasar Linux dan internal kontainer, kita tahu kernel membatasi memori lewat *cgroup* (`memory.limit_in_bytes` di cgroup v1 atau `memory.max` di cgroup v2) dan turut memperhitungkan *RSS (Resident Set Size)* serta sebagian *page cache*. Banyak proses juga membaca total RAM *host* bila tidak dikonfigurasi agar sadar terhadap batas *cgroup*, atau memang mengalami *memory leak* di level aplikasi. Membaca `dmesg`, `memory.events`, serta memisahkan grafik RSS dan *cache* jauh lebih cepat menemukan akar masalah dibanding sekadar memperbesar angka di HCL.

### 3. Kebijakan IAM yang Terlalu Longgar

Saat `terraform apply` atau aplikasi gagal karena `AccessDenied`, LLM sering menawarkan jalan tercepat agar error langsung hilang: memasang *wildcard* `"Action": "*"` dan `"Resource": "*"`.

Engineer yang terbiasa dengan model izin POSIX di Linux (membedakan hak baca, tulis, dan eksekusi per *user* serta *group*) akan langsung curiga melihat konfigurasi seperti itu. *Pipeline* memang berubah hijau, tetapi satu kredensial bocor cukup untuk membuka akses penuh ke seluruh akun *cloud*.

## Tiga Kebiasaan Agar AI Tidak Mematikan Fondasi

Memakai Terraform dan AI sejak awal tetap boleh, selama tidak berhenti di *copy-paste*:

1. **Pahami setiap baris sebelum `apply`.** Telusuri argumen yang asing pada kode Terraform atau skrip Bash buatan LLM, lalu tanyakan efeknya ke OS, tabel *routing*, atau izin IAM. Jika belum bisa menjelaskan fungsinya, jangan jalankan di lingkungan bersama.
2. **Bangun sekali secara manual sebelum diotomatiskan.** Sebelum menulis modul Terraform untuk *web server*, pasang Nginx manual di VM Linux: atur `/etc/nginx/nginx.conf`, kelola lewat `systemctl`, buka port 80/443 di `ufw` atau `nftables`, dan cek log-nya. Setelah alur manualnya jelas, otomatisasi akan jauh lebih mudah dikendalikan.
3. **Latihan merusak sistem di lab lokal.** Pakai VM lokal atau *homelab* untuk mensimulasikan gangguan nyata, misalnya mematikan resolver DNS, memenuhi partisi dengan `fallocate`, atau menjalankan kontainer dengan batas memori ketat. Setelah itu, cari penyebabnya memakai `journalctl`, `dmesg`, `ss`, `dig`, `tcpdump`, dan `strace`.

> *"There are no real shortcuts in DevOps. Master the basics, and the advanced tools will actually make sense."*

Terraform, Kubernetes, dan AI mempercepat pekerjaan engineer yang sudah mengerti cara kerja sistem di bawahnya. Saat fondasi Linux dan jaringan sudah dikuasai, alat-alat di lapisan atas menjadi jauh lebih mudah dikendalikan, terutama pada pukul dua pagi ketika produksi sedang bermasalah dan tebakan acak tidak lagi cukup untuk memulihkan layanan.
