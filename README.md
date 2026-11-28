# 🌐 Media Pembelajaran & Virtual Lab XII TKJ - Konsentrasi Keahlian
### Portal Pembelajaran Interaktif Berbasis Cloud Google Apps Script & Google Spreadsheet

Aplikasi web modern ini dirancang khusus untuk mendukung kegiatan belajar mengajar (KBM) dan praktikum laboratorium siswa **Kelas XII SMK Konsentrasi Keahlian Teknik Komputer dan Jaringan (TKJ / TJKT)** sesuai standar Kurikulum Merdeka dan Industri (MikroTik Academy, Cisco CCNA, dan Telkom FTTH).

---

## ✨ Fitur-Fitur Unggulan

1. **📚 Katalog Modul Teori Berstandar Industri**:
   - Administrasi Sistem Jaringan (ASJ): Server VoIP Asterisk, Web Server aaPanel & Containerization Docker.
   - Administrasi Infrastruktur Jaringan (AIJ): Dual-WAN Load Balancing PCC, Dynamic Routing OSPF & BGP.
   - Keamanan Jaringan & Cyber Security (KJI): Pertahanan Port Knocking, Stateful Firewall, dan WireGuard VPN.
   - Teknologi Jaringan Kabel & Nirkabel (TJBL): Prosedur K3 Fiber Optic, Fusion Splicing, dan Arsitektur FTTH.
   - Dilengkapi video pembelajaran interaktif embed, capaian kompetensi, dan tautan langsung ke panduan praktikum.

2. **🧪 Lembar Kerja Praktikum (Jobsheet Lab / LKPD Interaktif)**:
   - Skenario praktikum nyata di laboratorium komputer.
   - Daftar alat dan bahan dilengkapi fitur checklist persiapan mandiri.
   - Langkah kerja terstruktur dengan sintaks perintah CLI berwarna tajam yang mudah dipahami.
   - Dilengkapi panduan *troubleshooting* untuk mengatasi kendala umum.

3. **💻 Interactive CLI Terminal Simulator (MikroTik RouterOS & Debian Linux)**:
   - Siswa dapat mencoba mengetik perintah nyata langsung di browser tanpa perlu router fisik:
     - **Mode MikroTik**: `ip address print`, `ip route print`, `interface print`, `system resource print`, `ip firewall filter print`, `ping 8.8.8.8`, dll.
     - **Mode Linux Debian**: `ip a`, `systemctl status asterisk`, `systemctl status nginx`, `cat /etc/asterisk/sip.conf`, `asterisk -rvvv`, dll.
   - Dilengkapi tombol *Quick Command Shortcuts* untuk membantu siswa pemula.

4. **🧮 Laboratorium Toolkit & Kalkulator Praktikum**:
   - **Kalkulator Subnetting IPv4 & CIDR**: Menghitung Network ID, Broadcast ID, Subnet Mask, Range Usable Host, dan Wildcard Mask secara otomatis dari prefix /24 hingga /30.
   - **Kalkulator Redaman Fiber Optik (Link Budget Loss Calculator)**: Menghitung total redaman link (panjang kabel km, sambungan splice, konektor, splitter pasif) dan memberikan status kelayakan link sesuai standar GPON Telkom (-15 dBm s/d -22 dBm).

5. **📝 Kuis Asesmen Mandiri Standar UKK**:
   - Soal pilihan ganda interaktif berbasis studi kasus riil.
   - Penilaian otomatis instan (skor 0-100), feedback kelulusan kompetensi, dan pembahasan detail pada tiap butir soal disertai animasi perayaan selebrasi.

6. **📋 Presensi Online & Logbook Praktikum Real-Time**:
   - Terintegrasi penuh dengan Google Spreadsheet guru via Google Apps Script API.
   - Menyimpan daftar kehadiran per sesi dan ringkasan kendala praktikum siswa secara terstruktur.
   - Dilengkapi mode demo/offline (*Graceful Fallback*) jika diuji coba langsung di browser tanpa backend.

---

## 📁 Struktur Berkas Proyek

```
PROJECK MEDIA PEMBELAJARAN XII/
├── Code.gs                                          # Backend Google Apps Script (API & Database Spreadsheet)
├── Index.html                                       # Frontend Single Page App (Tailwind CSS, Icons, JS)
├── README.md                                        # Dokumentasi Lengkap & Panduan Instalasi
└── jobsheets/                                       # Berkas LKPD Praktikum Cetak / Offline (Markdown)
    ├── Jobsheet-01-VoIP-Asterisk.md                 # LKPD Praktikum VoIP Server
    ├── Jobsheet-02-MikroTik-PCC-LoadBalancing.md    # LKPD Praktikum Load Balancing PCC
    ├── Jobsheet-03-CyberSecurity-WireGuard-PortKnocking.md # LKPD Praktikum Keamanan Jaringan
    └── Jobsheet-04-FiberOptic-Splicing-FTTH.md      # LKPD Praktikum Fusion Splicing FO
```

---

## 🚀 Panduan Deploy ke Google Apps Script (Langkah demi Langkah)

Untuk memasang aplikasi ini agar bisa diakses oleh seluruh siswa melalui link Google:

### Langkah 1: Buat Google Spreadsheet Baru
1. Buka [Google Drive](https://drive.google.com).
2. Buat Spreadsheet baru dengan judul: **"Database Lab XII TKJ"**.

### Langkah 2: Buka Apps Script Editor
1. Pada menu Google Spreadsheet, klik **Ekstensi (Extensions)** -> **Apps Script**.
2. Anda akan diarahkan ke editor Google Apps Script.

### Langkah 3: Salin Berkas Kode
1. **Berkas Code.gs**:
   - Ganti seluruh isi file `Code.gs` bawaan dengan kode dari file `Code.gs` yang ada di proyek ini.
2. **Berkas Index.html**:
   - Klik ikon tanda tambah **(+)** di samping "Files", pilih **HTML**.
   - Beri nama: `Index` *(pastikan huruf I besar sesuai pemanggilan `createTemplateFromFile('Index')`)*.
   - Salin dan tempel seluruh isi file `Index.html` ke dalamnya.

### Langkah 4: Terapkan Sebagai Web App (Deploy)
1. Klik tombol **Deploy (Terapkan)** di pojok kanan atas -> pilih **New deployment (Penerapan baru)**.
2. Klik ikon gerigi ⚙️ di sebelah *Select type* -> pilih **Web app**.
3. Isi parameter konfigurasi berikut:
   - **Description**: `Media Belajar & Lab Virtual XII TKJ v1.0`
   - **Execute as (Jalankan sebagai)**: `Me (email guru/pemilik akun)`
   - **Who has access (Siapa yang memiliki akses)**: `Anyone (Siapa saja)` atau `Anyone with Google account`
4. Klik **Deploy**.
5. Berikan izin otorisasi (*Authorize access*) saat pertama kali diminta oleh Google.
6. Salin **Web App URL** yang dihasilkan dan bagikan kepada siswa!

---

## 💻 Pengujian Langsung di Browser Lokal (Offline / Standalone)

Aplikasi ini telah dirancang dengan arsitektur **Hybrid Resilience**:
- Anda dapat langsung membuka file `Index.html` di browser apa pun (Google Chrome, Microsoft Edge, Firefox).
- Seluruh modul, jobsheet, terminal simulator, kalkulator subnet/FO, dan kuis interaktif tetap berfungsi **100% tanpa error** karena memiliki layer *fallback local storage* yang cerdas!

---

## 👨‍🏫 Panduan Guru dalam Monitoring Praktikum Siswa

Setelah web app dihubungkan dengan Google Spreadsheet, spreadsheet akan secara otomatis membuat 2 sheet terpisah:
1. **Sheet `Presensi_Siswa`**:
   - Menyimpan *Timestamp, Nama Siswa, Kelas, Materi Lab, dan Catatan Siswa*.
2. **Sheet `Logbook_Lab`**:
   - Menyimpan *Timestamp, Nama Siswa, Kelas, ID Jobsheet, Status Praktikum, Hasil Pengujian, dan Kendala Troubleshooting*.

Guru dapat mengevaluasi pencapaian kompetensi setiap siswa secara langsung dan memberikan umpan balik pada saat sesi praktikum laboratorium berlangsung.
