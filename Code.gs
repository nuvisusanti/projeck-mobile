/**
 * ==============================================================================
 * MEDIA PEMBELAJARAN INTERAKTIF KONSENTRASI KEAHLIAN XII TKJ / TJKT
 * Kurikulum Merdeka / Revisi SMK - Berbasis Google Apps Script & Cloud Spreadsheet
 * ==============================================================================
 */

// ==============================================================================
// 1. DATA MODUL MATERI & LINK VIDEO YOUTUBE (DILETAKKAN DI PALING ATAS AGAR MUDAH DIEDIT)
// ==============================================================================
var MATERI_DATA = [
  {
    id: "ASJ-01",
    judul: "Perancangan Server VoIP (Voice over IP) & IP-PBX",
    kategori: "Administrasi Server (ASJ)",
    level: "Tingkat Lanjut",
    durasi: "8 JP (2 Pertemuan)",
    deskripsi: "Konfigurasi Server VoIP berbasis Asterisk / Issabel, registrasi nomor ekstensi SIP (Session Initiation Protocol), dialplan logic, codec audio, dan interkoneksi softphone (Zoiper/MicroSIP).",
    kompetensi: [
      "Memahami protokol komunikasi VoIP (SIP, H.323, RTP)",
      "Konfigurasi file sip.conf dan extensions.conf di Asterisk",
      "Implementasi Interactive Voice Response (IVR) & Voicemail",
      "Troubleshooting latency, jitter, dan packet loss pada panggilan suara"
    ],
    videoUrl: "https://www.youtube.com/embed/kVuCg-o9s5c", // Video tutorial Asterisk VoIP Server
    modulPdfUrl: "https://drive.google.com",
    jobsheetId: "JS-01",
    topologiUrl: "voip-topology.png",
    badgeColor: "indigo"
  },
  {
    id: "AIJ-02",
    judul: "Multi-WAN Load Balancing (PCC) & Dynamic Routing OSPF",
    kategori: "Infrastruktur Jaringan (AIJ)",
    level: "Tingkat Lanjut",
    durasi: "10 JP (2 Pertemuan)",
    deskripsi: "Penggabungan 2 atau lebih jalur ISP menggunakan algoritma Per Connection Classifier (PCC), failover otomatis dengan script check gateway, serta routing OSPF multi-area pada MikroTik RouterOS.",
    kompetensi: [
      "Menganalisis konsep PCC (Both Addresses and Ports vs Both Addresses)",
      "Penerapan Mangle prerouting, packet mark, dan routing mark",
      "Konfigurasi OSPF Area 0 (Backbone), cost link, dan redistribute default route",
      "Pengujian throughput failover saat salah satu ISP putus"
    ],
    videoUrl: "https://www.youtube.com/embed/EnjGvhPTt70", // Video tutorial Load Balance PCC MikroTik
    modulPdfUrl: "https://drive.google.com",
    jobsheetId: "JS-02",
    badgeColor: "emerald"
  },
  {
    id: "KJI-03",
    judul: "Keamanan Jaringan, Port Knocking & WireGuard VPN",
    kategori: "Cyber Security (KJI)",
    level: "Tingkat Mahir",
    durasi: "8 JP (2 Pertemuan)",
    deskripsi: "Penerapan sistem pertahanan router dari Brute Force, port scanner, penyembunyian service port dengan Port Knocking dynamic address-list, dan tunnel enkripsi WireGuard VPN modern.",
    kompetensi: [
      "Konfigurasi Firewall Filter Chain Input, Forward, & Raw Rule",
      "Implementasi Port Knocking sequence (ICMP -> TCP Port A -> Buka Port Winbox)",
      "Konfigurasi WireGuard Server & Client dengan Public/Private Key Cryptography",
      "Analisis paket serangan dan handshake menggunakan Wireshark"
    ],
    videoUrl: "https://www.youtube.com/embed/52uShxAQLnM", // Video tutorial Port Knocking MikroTik
    modulPdfUrl: "https://drive.google.com",
    jobsheetId: "JS-03",
    badgeColor: "rose"
  },
  {
    id: "TJBL-04",
    judul: "Teknologi Fiber Optic (Splicing, OTDR & FTTH Architecture)",
    kategori: "Infrastruktur Fiber (TJBL)",
    level: "Tingkat Lanjut",
    durasi: "12 JP (3 Pertemuan)",
    deskripsi: "K3 Fiber Optic, teknik penyambungan core kaca dengan Fusion Splicer, pemotongan sudut presisi fiber cleaver, pengukuran redaman total menggunakan OPM dan pelacakan event loss via OTDR pada jaringan FTTH.",
    kompetensi: [
      "Memahami spesifikasi kabel single-mode (ITU-T G.652D) dan multi-mode",
      "Prosedur aman stripping, cleaning dengan alkohol 95%, dan cleaving",
      "Pengoperasian Fusion Splicer dengan estimasi loss < 0.03 dB per core",
      "Pengukuran Optical Power Meter (OPM) dan interpretasi kurva grafik OTDR"
    ],
    videoUrl: "https://www.youtube.com/embed/SJm7DhoNfEo", // Video tutorial Splicing Fiber Optic
    modulPdfUrl: "https://drive.google.com",
    jobsheetId: "JS-04",
    badgeColor: "amber"
  },
  {
    id: "ASJ-05",
    judul: "Hosting Server & Automation Cloud aaPanel / Docker",
    kategori: "Administrasi Server (ASJ)",
    level: "Modern Tech",
    durasi: "6 JP (1 Pertemuan)",
    deskripsi: "Penyebaran Web Production Stack (Nginx, PHP-FPM, MariaDB), manajemen DNS Master/Slave BIND9, sertifikat SSL Let's Encrypt otomatis, serta pengenalan container Docker untuk microservices.",
    kompetensi: [
      "Instalasi dan hardening Linux Server (Debian 12 / Ubuntu Server)",
      "Manajemen Virtual Host, Document Root, dan Rewrite Rule Nginx",
      "Konfigurasi Record DNS (A, CNAME, MX, TXT) untuk domain sekolah",
      "Dasar orkestrasi container Docker dan file docker-compose.yml"
    ],
    videoUrl: "https://www.youtube.com/embed/ntZ-JrDrLnM", // Video tutorial aaPanel VPS Web Server
    modulPdfUrl: "https://drive.google.com",
    jobsheetId: "JS-05",
    badgeColor: "cyan"
  }
];

/**
 * Mengambil data modul materi lengkap Konsentrasi Keahlian XII TKJ
 */
function getMateriData() {
  return MATERI_DATA;
}

/**
 * Endpoint utama Web App Google Apps Script
 */
function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('E-Learning & Lab Portal XII TKJ - Konsentrasi Keahlian')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Menyertakan file HTML parsial jika diperlukan (opsional untuk modularisasi)
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Mengambil daftar Jobsheet Praktikum Laboratorium Lengkap
 */
function getJobsheetsData() {
  return [
    {
      id: "JS-01",
      kodeMateri: "ASJ-01",
      judul: "Jobsheet 1: Rancang Bangun Server VoIP Asterisk & Interkoneksi Softphone",
      alokasiWaktu: "4 x 45 Menit",
      tingkat: "Kelas XII TKJ",
      alatBahan: [
        "1 Unit PC Server / Virtual Machine (Debian 12 / Issabel PBX)",
        "2 Unit Laptop / Smartphone Siswa (Client VoIP)",
        "Aplikasi Softphone: MicroSIP (Windows) / Zoiper (Android/iOS)",
        "Switch Manageable / Hub & Kabel UTP Cat6 Straight-through",
        "Headset dengan Mikrofon untuk uji kualitas suara"
      ],
      topologiDeskripsi: "Server VoIP (IP 192.168.10.254/24) terhubung ke Switch. Client 1 (192.168.10.11 Ext 1001) dan Client 2 (192.168.10.12 Ext 1002).",
      langkahKerja: [
        "Persiapkan Virtual Machine Debian 12 dan pastikan IP statis 192.168.10.254/24.",
        "Lakukan instalasi paket Asterisk: apt update && apt install asterisk -y.",
        "Edit konfigurasi akun SIP di file /etc/asterisk/sip.conf dengan menambahkan context [1001] dan [1002].",
        "Tentukan context dialplan pada /etc/asterisk/extensions.conf dengan sintaks exten => 1001,1,Dial(SIP/1001,20) dan exten => 1002,1,Dial(SIP/1002,20).",
        "Restart service Asterisk: systemctl restart asterisk, lalu masuk console: asterisk -rvvv.",
        "Jalankan command 'sip show peers' di CLI Asterisk untuk verifikasi status client terdaftar.",
        "Lakukan dial panggilan dari Client 1001 ke 1002 dan lakukan pengujian kejelasan audio dua arah."
      ],
      troubleshooting: [
        "Jika status unmonitored/offline: Periksa firewall port UDP 5060 dan UDP range 10000-20000 (RTP).",
        "Jika panggilan nyambung tapi suara tidak terdengar: Periksa codec yang diizinkan (allow=ulaw & allow=alaw) pada sip.conf."
      ]
    },
    {
      id: "JS-02",
      kodeMateri: "AIJ-02",
      judul: "Jobsheet 2: Konfigurasi Dual-WAN Load Balancing PCC & Failover di MikroTik",
      alokasiWaktu: "4 x 45 Menit",
      tingkat: "Kelas XII TKJ",
      alatBahan: [
        "1 Routerboard MikroTik (Seri hEX / RB750Gr3 / RB951)",
        "2 Sumber Internet ISP (ISP-A ether1 & ISP-B ether2)",
        "1 PC / Laptop Praktikan (ether3 - LAN)",
        "Software MikroTik Winbox v3.40+ & Kabel UTP Patchcord"
      ],
      topologiDeskripsi: "MikroTik RB750: ether1 -> ISP 1 (192.168.1.0/24), ether2 -> ISP 2 (192.168.2.0/24), ether3 -> Local LAN (10.10.10.1/24).",
      langkahKerja: [
        "Reset konfigurasi default MikroTik tanpa default configuration.",
        "Beri nama interface: ether1-ISP1, ether2-ISP2, ether3-LAN.",
        "Setting IP Address pada setiap interface sesuai topologi.",
        "Konfigurasi IP Firewall NAT: chain=srcnat out-interface=ether1-ISP1 action=masquerade, ulangi untuk ISP2.",
        "Buat Mangle PCC: Buat 2 rule classifier 'both addresses and ports' 2/0 dan 2/1 dengan action mark-connection.",
        "Buat Mangle Mark-Routing untuk mengarahkan traffic mark koneksi ke tabel routing masing-masing (ke_ISP1 & ke_ISP2).",
        "Tambahkan IP Route default 0.0.0.0/0 gateway ISP-1 routing-mark=ke_ISP1 dan ISP-2 routing-mark=ke_ISP2.",
        "Tambahkan failover recursive / check-gateway=ping pada route utama.",
        "Buka speedtest / YouTube di client LAN, amati pembagian traffic di menu Interfaces Graph."
      ],
      troubleshooting: [
        "Website perbankan/HTTPS sering logout otomatis: Ganti classifier PCC dari 'both-addresses-and-ports' menjadi 'both-addresses' atau 'src-address'."
      ]
    },
    {
      id: "JS-03",
      kodeMateri: "KJI-03",
      judul: "Jobsheet 3: Implementasi Port Knocking & WireGuard Tunnel Security",
      alokasiWaktu: "4 x 45 Menit",
      tingkat: "Kelas XII TKJ",
      alatBahan: [
        "1 Router MikroTik RouterOS v7.x (Mendukung WireGuard)",
        "1 PC Siswa sebagai Remote Administrator",
        "Aplikasi WireGuard Client for Windows / Mobile",
        "Software Nmap / Port Scanner & Wireshark"
      ],
      topologiDeskripsi: "Router MikroTik diakses dari public/untrusted network. Port 8291 (Winbox) di-drop total kecuali IP client telah melakukan ketukan (knock) ke port urutan 7000 lalu 8000.",
      langkahKerja: [
        "Buka IP -> Firewall -> Filter Rules.",
        "Buat rule 1: chain=input protocol=tcp dst-port=7000 action=add-src-to-address-list address-list=knock_step1 timeout=15s.",
        "Buat rule 2: chain=input protocol=tcp dst-port=8000 src-address-list=knock_step1 action=add-src-to-address-list address-list=admin_allowed timeout=1h.",
        "Buat rule 3: chain=input protocol=tcp dst-port=8291 src-address-list=admin_allowed action=accept.",
        "Buat rule 4: chain=input protocol=tcp dst-port=8291 action=drop (Letakkan di bawah rule accept).",
        "Uji koneksi Winbox: Pastikan ditolak saat belum knock.",
        "Kirim packet knocking dengan browser / Nmap / PuTTY, lalu koneksikan Winbox kembali hingga berhasil masuk.",
        "Konfigurasi WireGuard Interface pada ROS v7, generate keypair, setting IP peer, dan uji secure tunnel."
      ],
      troubleshooting: [
        "Jika terkunci dari router: Masuk melalui MAC Telnet / Safe Mode pada interface lokal ether terisolasi."
      ]
    },
    {
      id: "JS-04",
      kodeMateri: "TJBL-04",
      judul: "Jobsheet 4: Terminasi & Fusion Splicing Kabel Fiber Optic serta Uji Redaman OPM",
      alokasiWaktu: "4 x 45 Menit",
      tingkat: "Kelas XII TKJ",
      alatBahan: [
        "1 Unit Fusion Splicer (Comway / Fujikura / DVP)",
        "1 Unit Fiber Cleaver & Fiber Stripper (Miller 3 lubang)",
        "Optical Power Meter (OPM) & Visual Fault Locator (VFL 20mW)",
        "Kabel Dropcore FO 1 Core & Pigtail SC/UPC",
        "Protection Sleeve (Ukuran 60mm), Alkohol 95%, dan Tisu Optik Bebas Debu"
      ],
      topologiDeskripsi: "Penyambungan kabel drop core dari ODP ke kabel pigtail roset, dilanjutkan pengukuran redaman total pada panjang gelombang 1310nm / 1490nm.",
      langkahKerja: [
        "Gunakan kacamata safety K3. Dilarang melihat langsung ke ujung konektor serat optik aktif!",
        "Kupas jaket pelindung luar dropcore sepanjang 5 cm menggunakan drop cable stripper.",
        "Kupas lapisan buffer coating 250um menggunakan stripper Miller lubang terkecil sepanjang 3 cm.",
        "Bersihkan core kaca menggunakan tisu khusus yang dibasahi alkohol kadar 95% sampai berbunyi 'decit'.",
        "Masukkan protection sleeve ke salah satu ujung serat.",
        "Potong serat kaca dengan Fiber Cleaver pada posisi panjang potong 10-12 mm secara presisi.",
        "Letakkan kedua ujung serat ke V-Groove Fusion Splicer, tutup penutup pelindung, dan tekan tombol AUTO SPLICE.",
        "Periksa estimasi loss pada layar splicer (Wajib < 0.03 dB). Jika > 0.05 dB, ulangi pemotongan.",
        "Geser protection sleeve ke area sambungan, masukkan ke heating chamber untuk pemanasan.",
        "Lakukan pengukuran daya optik dengan OPM dan pastikan nilai redaman masuk rentang standar (-15 dBm s/d -22 dBm)."
      ],
      troubleshooting: [
        "Splicer menampilkan error 'Angle error' atau 'Fiber face bad': Penyebab utama adalah mata pisau cleaver kotor atau serat patah saat ditarik. Bersihkan pisau cleaver."
      ]
    }
  ];
}

/**
 * Bank Soal Kuis Asesmen Mandiri Standar Ujian Kompetensi Keahlian (UKK) XII TKJ
 */
function getKuisData() {
  return [
    {
      id: 1,
      soal: "Protokol yang bertugas melakukan inisiasi, modifikasi, dan pemutusan sesi komunikasi suara / video pada teknologi VoIP adalah...",
      pilihan: [
        "A. RTP (Real-time Transport Protocol)",
        "B. SIP (Session Initiation Protocol)",
        "C. RTSP (Real Time Streaming Protocol)",
        "D. ICMP (Internet Control Message Protocol)",
        "E. SNMP (Simple Network Management Protocol)"
      ],
      kunci: 1, // B
      pembahasan: "SIP (Session Initiation Protocol) adalah protokol pensinyalan pada layer aplikasi yang berfungsi membangun, memodifikasi, dan mengakhiri sesi multimedia seperti panggilan telepon VoIP."
    },
    {
      id: 2,
      soal: "Pada MikroTik RouterOS, konfigurasi Load Balancing metode PCC (Per Connection Classifier) dengan opsi 'both-addresses-and-ports' 3/1 berarti...",
      pilihan: [
        "A. Membagi traffic menjadi 3 jalur dan memilih urutan index ke-1 berdasarkan kombinasi IP dan Port",
        "B. Menghapus 3 koneksi dari 1 interface secara berkala",
        "C. Mengalokasikan 30% bandwidth untuk ISP pertama",
        "D. Mengizinkan 3 user mengakses port 1 secara bersamaan",
        "E. Menggabungkan 3 modem USB menjadi 1 IP Address"
      ],
      kunci: 0, // A
      pembahasan: "Dalam PCC, angka '3' adalah pembagi (total pembagian stream/link) dan '1' adalah sisa bagi (remainder/index) yang diidentifikasi dari kombinasi source & destination IP serta port."
    },
    {
      id: 3,
      soal: "Fitur keamanan pada MikroTik yang memanfaatkan port knocking bertujuan untuk...",
      pilihan: [
        "A. Meningkatkan kecepatan transfer data wireless",
        "B. Menyembunyikan port sensitif (seperti Winbox/SSH) hingga client mengirimkan urutan paket ke port tertentu",
        "C. Memutus koneksi internet seluruh client yang mendownload torrent",
        "D. Mengubah IP Public menjadi IP Private secara acak",
        "E. Menggandakan MAC Address kartu jaringan"
      ],
      kunci: 1, // B
      pembahasan: "Port Knocking adalah teknik keamanan di mana port layanan (misal Winbox 8291 / SSH 22) tetap tertutup/drop bagi publik, dan baru dibuka dinamis ke IP pengirim setelah menerima urutan ketukan paket TCP/UDP ke port rahasia."
    },
    {
      id: 4,
      soal: "Alat laboratorium Fiber Optic yang berfungsi mengukur daya redaman sinyal optik dalam satuan dBm atau Watt adalah...",
      pilihan: [
        "A. Visual Fault Locator (VFL)",
        "B. Optical Power Meter (OPM)",
        "C. Fiber Cleaver",
        "D. Fusion Splicer",
        "E. Optical Termination Box (OTB)"
      ],
      kunci: 1, // B
      pembahasan: "OPM (Optical Power Meter) digunakan untuk mengukur redaman dan intensitas daya cahaya pada kabel serat optik. Sedangkan VFL menggunakan sinar laser merah untuk mencari keretakan/bending serat secara visual."
    },
    {
      id: 5,
      soal: "Berapakah batas nilai redaman (loss) maksimal yang direkomendasikan standar ITU-T untuk satu titik sambungan fusi (fusion splice) kabel single-mode?",
      pilihan: [
        "A. 1.5 dB",
        "B. 0.5 dB",
        "C. 0.03 dB - 0.05 dB",
        "D. 10 dB",
        "E. 0.25 dB"
      ],
      kunci: 2, // C
      pembahasan: "Penyambungan fusi (fusion splice) yang presisi dan berkualitas tinggi memiliki batas redaman ideal di bawah 0.03 dB hingga maksimal 0.05 dB agar tidak mengurangi kualitas sinyal transmisi jarak jauh."
    }
  ];
}

/**
 * Menyimpan data presensi siswa ke Google Spreadsheet
 */
function simpanPresensi(nama, kelas, materiId, catatan) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      // Jika dijalankan standalone tanpa spreadsheet terikat
      return { 
        status: "success", 
        message: "Data presensi berhasil direkam (Mode Demo/Local Storage)!" 
      };
    }
    
    var sheetName = "Presensi_Siswa";
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow([
        "Timestamp",
        "Nama Siswa", 
        "Kelas", 
        "Materi / Praktikum", 
        "Catatan Siswa"
      ]);
      sheet.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#1e293b").setFontColor("#ffffff");
    }
    
    var timestamp = Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
    sheet.appendRow([timestamp, nama, kelas, materiId, catatan || "-"]);
    
    return {
      status: "success",
      message: "Alhamdulillah, presensi ananda " + nama + " (" + kelas + ") berhasil dicatat ke sistem!"
    };
  } catch (error) {
    return {
      status: "error",
      message: "Gagal menyimpan ke Google Sheets: " + error.toString()
    };
  }
}

/**
 * Menyimpan Logbook Praktikum Siswa ke Spreadsheet
 */
function simpanLogbook(payload) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      return { 
        status: "success", 
        message: "Laporan praktikum berhasil disimpan di logbook cloud!" 
      };
    }
    
    var sheetName = "Logbook_Lab";
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow([
        "Timestamp",
        "Nama Siswa",
        "Kelas",
        "ID Jobsheet",
        "Status Praktikum",
        "Hasil Pengujian",
        "Kendala / Troubleshooting"
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#0f172a").setFontColor("#38bdf8");
    }
    
    var timestamp = Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
    sheet.appendRow([
      timestamp,
      payload.nama,
      payload.kelas,
      payload.jobsheetId,
      payload.status,
      payload.hasilUji,
      payload.kendala || "Tidak ada kendala berarti"
    ]);
    
    return {
      status: "success",
      message: "Laporan Jobsheet " + payload.jobsheetId + " berhasil dikirimkan ke guru pembimbing!"
    };
  } catch (e) {
    return {
      status: "error",
      message: e.toString()
    };
  }
}
