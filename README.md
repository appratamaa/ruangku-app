# RuangKu — Cloud Computing Assignment 11 (IaaS)

![Cloud Computing](https://img.shields.io/badge/Course-Cloud%20Computing-01579B?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Frontend](https://img.shields.io/badge/Frontend-HTML5%20%2B%20Tailwind-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Infra](https://img.shields.io/badge/Cloud-AWS%20EC2-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)

Repositori proyek aplikasi **RuangKu** (Sistem Reservasi Ruang Kampus) untuk tugas mata kuliah **Cloud Computing** di **Telkom University**. Proyek ini mencakup fondasi *Full-Stack* (**NestJS** *backend* REST API + **HTML/Tailwind CSS** *frontend* dengan komunikasi **HTTP Fetch API**) yang dikembangkan bertahap bersama tim.

---

## Gambaran Arsitektur & Alur Sistem

```mermaid
flowchart LR
    subgraph Client["Frontend (Browser / Live Server)"]
        UI["index.html<br/>Poppins & Montserrat<br/>Tailwind CSS"]
    end

    subgraph API["Backend Server (Port 3000)"]
        NEST["NestJS REST API<br/>Endpoint: GET /rooms<br/>CORS Enabled"]
    end

    subgraph Cloud["AWS EC2 Practice (Digital Only)"]
        EC2["Ubuntu Server 26.04 LTS<br/>t3.micro • 8 GB EBS<br/>script.sh & Terminate"]
    end

    UI -- "HTTP GET /rooms (Fetch API)" --> NEST
    NEST -- "JSON Room Data" --> UI
    EC2 -. "Dokumentasi Praktik IaaS" .-> UI
```

---

## Ringkasan Komponen Proyek

* ⚙️ **Backend (`./backend`)**: Dibangun menggunakan **NestJS** dengan *resource* `/rooms` dan CORS aktif untuk melayani permintaan data ruangan via HTTP.
* 🎨 **Frontend (`./frontend`)**: Antarmuka berbasis **HTML5**, **Tailwind CSS**, tipografi **Poppins** & **Montserrat**, serta **Fetch API** untuk mengambil data dari *backend* dan memicu interaksi reservasi.
* ☁️ **Infrastruktur & Cloud Practice**: Praktik *provisioning* AWS EC2 (Ubuntu Server, `t3.micro`, volume EBS, SSH) beserta skrip `script.sh` dan terminasi *resource* didokumentasikan pada laporan tugas kelompok (*Digital Only*).

---

## Struktur Direktori

```text
ruangku-app/
├── backend/                # REST API NestJS
│   ├── src/
│   │   ├── rooms/          # Modul, controller, dan service endpoint /rooms
│   │   ├── app.module.ts
│   │   └── main.ts         # Entry point aplikasi & konfigurasi CORS
│   └── package.json
├── frontend/               # Antarmuka web statis + Fetch API
│   └── index.html
├── .gitignore
└── README.md
```

---

## Cara Menjalankan di Lokal

### 1. Menjalankan Backend (NestJS)

Buka terminal, masuk ke folder `backend`, pasang dependensi, lalu jalankan server *development*:

```bash
cd backend
npm install
npm run start:dev
```

Server berjalan pada `http://localhost:3000`. Endpoint daftar ruangan dapat diakses melalui `http://localhost:3000/rooms`.

### 2. Menjalankan Frontend

Buka `frontend/index.html` melalui **Live Server** (misalnya di VS Code) atau *web server* lokal agar permintaan `fetch('http://localhost:3000/rooms')` berjalan normal tanpa kendala skema `file://`.

* 🃏 Kartu ruangan akan dimuat secara dinamis dari *endpoint* `/rooms`.
* 🖱️ Klik **Book Now** pada ruangan yang tersedia untuk memicu notifikasi interaktif awal.

> 💡 **Catatan Pengembangan:** Sesuai cakupan tugas, fitur lanjutan (seperti persistensi *database* penuh, alur reservasi/pembatalan lengkap, dan *deployment* lanjutan) disempurnakan secara bertahap hingga tenggat pengembangan berikutnya.

---

## Pembagian Kontribusi Tim (25 Poin / Anggota)

| Anggota | NIM | Tanggung Jawab Utama |
| :--- | :--- | :--- |
| 👨‍💻 **Andre Putra Pratama** | `103012580051` | AWS EC2 *Provisioning* & *Bash Script*, Terminasi *Instance*, Setup Repositori GitHub, & Inisiasi *Full-Stack* (NestJS + HTML) |
| 🎨 **Savina Apriliani Hermawan** | `103012580008` | *High-Fidelity Wireframes* & Panduan Sistem Desain (*Color Palette*, Tipografi Poppins/Montserrat, Alur & Komponen UI) |
| 🏗️ **Yustifani Putri Candrawulaningsih** | `103012580041` | *Architectural Overview* & Analisis Kendala Arsitektur *Single-Node* |
| 🧩 **Ahmad Faza Al Farisi** | `103012580035` | *Proposed Architecture & Justification* untuk Pendekatan *Three-Tier* |

---

## Lisensi & Hak Cipta

Dikembangkan untuk keperluan akademik mata kuliah **Cloud Computing** / Tim RuangKu.
