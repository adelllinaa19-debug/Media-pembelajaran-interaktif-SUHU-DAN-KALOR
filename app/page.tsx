"use client";

import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// DATABASE GAME: MATERI BUKU ASLI + PENJELASAN (EXP) + BOSS SCALING + WRONG EXP
// ==========================================
const GAME_DATA = [
  {
    level: 1,
    dungeonTheme: "forest",
    dungeonName: "Gua Hutan Pengamatan",
    scrollName: "Bab 1: Objek IPA dan Pengamatannya",
    content: [
      "Ilmu Pengetahuan Alam (IPA) adalah ilmu yang mempelajari segala sesuatu yang berada di alam sekitar beserta interaksi yang terjadi di dalamnya. Penyelidikan ilmiah IPA melibatkan tiga proses keterampilan dasar. Pertama adalah Pengamatan. Pengamatan melibatkan panca indra, termasuk melakukan pengukuran dengan alat ukur yang sesuai. Pengamatan dilakukan untuk mengumpulkan data dan informasi.",
      "Kedua adalah Membuat Inferensi. Membuat inferensi berarti merumuskan penjelasan berdasarkan pengamatan. Penjelasan ini digunakan untuk menemukan pola-pola atau hubungan antaraspek yang diamati dan membuat perkiraan. Ketiga adalah Mengomunikasikan. Mengomunikasikan hasil penyelidikan baik lisan maupun tulisan. Hal yang dikomunikasikan termasuk data yang disajikan dalam bentuk tabel, grafik, bagan, dan gambar yang relevan.",
      "Pengukuran merupakan bagian penting dari pengamatan. Mengukur adalah membandingkan suatu besaran yang diukur dengan besaran sejenis yang dipakai sebagai satuan. Segala sesuatu yang dapat diukur disebut besaran. Hasil pengukuran selalu terdiri dari nilai (angka) dan satuan. Terdapat dua jenis satuan, yaitu satuan baku (seperti meter, kilogram, detik) dan satuan tidak baku (seperti jengkal, depa, hasta) yang hasilnya bisa berbeda untuk setiap orang.",
      "Para ilmuwan di seluruh dunia sepakat menggunakan satu sistem satuan, yaitu Sistem Satuan Internasional (SI). Besaran terbagi menjadi dua, yaitu Besaran Pokok dan Besaran Turunan. Besaran Pokok adalah besaran yang satuannya telah didefinisikan terlebih dahulu. Ada 7 Besaran Pokok: Panjang (meter/m), Massa (kilogram/kg), Waktu (sekon/s), Suhu (Kelvin/K), Kuat Arus Listrik (Ampere/A), Jumlah Zat (mol), dan Intensitas Cahaya (kandela/cd).",
      "Besaran Turunan adalah besaran yang diturunkan dari besaran pokok. Contoh besaran turunan adalah Luas (diturunkan dari panjang x panjang), Volume (panjang x lebar x tinggi), Konsentrasi Larutan (massa terlarut dibagi volume pelarut), dan Laju Pertumbuhan (pertambahan tinggi dibagi selang waktu).",
      "Untuk mengukur dengan teliti, seorang alkemis membutuhkan alat ukur yang tepat. Mengukur panjang bisa menggunakan mistar, jangka sorong (ketelitian 0,1 mm), atau mikrometer sekrup (ketelitian 0,01 mm). Mengukur massa menggunakan neraca (seperti neraca Ohaus). Mengukur waktu menggunakan stopwatch. Kedisiplinan dan ketelitian dalam membaca skala alat ukur adalah kunci utama keberhasilan sebuah eksperimen sains."
    ],
    aiKeywords: ["Pengamatan", "Membuat Inferensi", "Mengomunikasikan", "Besaran Pokok", "Besaran Turunan", "Sistem Satuan Internasional (SI)", "Kelvin", "Kilogram", "Jangka sorong"],
    aiSentences: [
      "Mengukur adalah membandingkan suatu besaran yang diukur dengan besaran sejenis yang dipakai sebagai satuan.",
      "Ada 7 Besaran Pokok: Panjang (meter/m), Massa (kilogram/kg), Waktu (sekon/s), Suhu (Kelvin/K), Kuat Arus Listrik (Ampere/A), Jumlah Zat (mol), dan Intensitas Cahaya (kandela/cd).",
      "Konsentrasi Larutan (massa terlarut dibagi volume pelarut)"
    ],
    clownRiddle: "Teka-teki Badut: Aku bisa diukur dengan tanganmu, tapi jika temanmu yang mengukur, hasilnya akan berbeda. Para ilmuwan sangat membenciku. Siapakah aku? (Jawaban: Satuan Tidak Baku / Jengkal!)",
    knightMotiv: "Seperti Besaran Pokok yang berdiri teguh tanpa bergantung pada yang lain, kau juga harus mandiri dan kuat menghadapi monster pengamatan ini!",
    quests: [
      { 
        q: "Proses merumuskan penjelasan berdasarkan pengamatan untuk menemukan pola disebut?", 
        options: ["Pengamatan", "Membuat Inferensi", "Mengomunikasikan", "Menerawang"], 
        ans: "Membuat Inferensi", dmg: 1, xp: 20, reward: 15, exp: "Membuat inferensi adalah merumuskan penjelasan berdasarkan pengamatan untuk menemukan pola antar aspek.",
        wrongExp: { "Pengamatan": "Pengamatan adalah proses awal mengumpulkan data. Coba ingat, apa istilah untuk tahap merumuskan penjelasan/pola?", "Mengomunikasikan": "Mengomunikasikan adalah tahap akhir menyajikan data. Tahap apa yang menjembatani data menjadi sebuah pola?", "Menerawang": "Menerawang bukan metode ilmiah sains. Pikirkan istilah sains untuk 'menyimpulkan dari pengamatan'." }
      },
      { 
        q: "Membandingkan suatu besaran yang diukur dengan besaran sejenis yang dipakai sebagai satuan disebut?", 
        options: ["Menimbang", "Menyelidiki", "Mengukur", "Mengkalibrasi"], 
        ans: "Mengukur", dmg: 1, xp: 20, reward: 15, exp: "Mengukur adalah membandingkan besaran yang diukur dengan besaran sejenis yang disepakati sebagai satuan.",
        wrongExp: { "Menimbang": "Menimbang hanya berlaku khusus untuk massa/berat. Apa istilah umum untuk membandingkan semua jenis besaran?", "Menyelidiki": "Menyelidiki terlalu luas. Ini adalah definisi pasti dari suatu tindakan membandingkan besaran baku. Tindakan apa itu?", "Mengkalibrasi": "Mengkalibrasi adalah menstandarkan alat, bukan proses membandingkan besaran benda dengan satuan." }
      },
      { 
        q: "Berikut ini yang merupakan contoh Satuan Tidak Baku adalah?", 
        options: ["Meter", "Kilogram", "Sekon", "Jengkal"], 
        ans: "Jengkal", dmg: 1, xp: 20, reward: 15, exp: "Jengkal, depa, dan langkah adalah satuan tidak baku karena hasilnya bisa berbeda-beda pada setiap orang.",
        wrongExp: { "Meter": "Meter itu pasti sama di seluruh dunia (Baku). Coba cari satuan yang panjangnya bergantung pada fisik manusia.", "Kilogram": "Kilogram itu diukur dengan alat timbangan dan pasti ukurannya. Mana yang diukur pakai anggota tubuh?", "Sekon": "Sekon (Detik) adalah satuan waktu internasional. Cari satuan yang tidak bisa dijadikan standar pasti." }
      },
      { 
        q: "Besaran yang satuannya telah didefinisikan terlebih dahulu disebut?", 
        options: ["Besaran Turunan", "Besaran Pokok", "Besaran Skalar", "Besaran Vektor"], 
        ans: "Besaran Pokok", dmg: 1, xp: 25, reward: 20, exp: "Besaran pokok (seperti panjang dan massa) adalah dasar yang satuannya telah ditetapkan lebih dulu oleh ilmuwan.",
        wrongExp: { "Besaran Turunan": "Besaran Turunan justru yang 'diturunkan' dari besaran utama. Apa nama besaran utamanya?", "Besaran Skalar": "Skalar berkaitan dengan nilai tanpa arah (materi lanjutan). Fokus pada kata 'telah didefinisikan terlebih dahulu/dasar'.", "Besaran Vektor": "Vektor berkaitan dengan nilai dan arah. Ingat kembali, ada 7 besaran dasar di alam semesta yang disebut...?" }
      },
      { 
        q: "Satuan Internasional (SI) untuk besaran Suhu dan Massa adalah?", 
        options: ["Celcius dan Gram", "Kelvin dan Kilogram", "Reamur dan Ton", "Fahrenheit dan Ons"], 
        ans: "Kelvin dan Kilogram", dmg: 1, xp: 25, reward: 20, exp: "Dalam SI, suhu diukur dalam Kelvin (K) karena tidak ada suhu mutlak negatif, dan massa dalam Kilogram (kg).",
        wrongExp: { "Celcius dan Gram": "Suhu sains tidak pakai Celcius karena ada angka negatif, dan Gram bukan standar SI (terlalu kecil).", "Reamur dan Ton": "Reamur sudah usang, Ton terlalu besar. Apa satuan dasar SI untuk suhu absolut dan massa berat?", "Fahrenheit dan Ons": "Fahrenheit biasanya dipakai di Amerika (Bukan SI). Ingat, apa satuan suhu yang dimulai dari Nol Mutlak?" }
      },
      { 
        q: "Luas diturunkan dari besaran pokok apa?", 
        options: ["Massa", "Waktu", "Panjang", "Suhu"], 
        ans: "Panjang", dmg: 1, xp: 25, reward: 20, exp: "Luas adalah hasil kali panjang dan lebar (yang keduanya merupakan besaran panjang).",
        wrongExp: { "Massa": "Massa diukur pakai kilogram, tidak berhubungan dengan dimensi ukuran bidang.", "Waktu": "Luas tidak dihitung dengan waktu. Coba ingat, luas persegi itu panjang x lebar. Keduanya termasuk besaran pokok apa?", "Suhu": "Suhu tidak membentuk bangun datar. Dimensi keruangan diturunkan dari besaran apa?" }
      },
      { 
        q: "Alat ukur yang paling tepat untuk mengukur diameter koin emas dengan ketelitian tinggi (0,1 mm) adalah?", 
        options: ["Penggaris", "Jangka Sorong", "Meteran Gulung", "Tali"], 
        ans: "Jangka Sorong", dmg: 1, xp: 25, reward: 20, exp: "Jangka sorong sangat presisi (0,1 mm) dan cocok untuk mengukur diameter benda-benda kecil yang butuh ketelitian tinggi.",
        wrongExp: { "Penggaris": "Ketelitian penggaris hanya 1 mm, kurang presisi untuk 0.1 mm. Alat apa yang menjepit koin untuk diukur?", "Meteran Gulung": "Meteran gulung untuk mengukur tanah/benda besar. Tidak bisa mengukur benda sekecil 0.1 mm.", "Tali": "Tali jelas merupakan pengukur tidak baku dan sangat tidak teliti." }
      },
      { 
        q: "Satuan Ampere (A) dalam sistem SI digunakan untuk mengukur besaran?", 
        options: ["Kuat Arus Listrik", "Intensitas Cahaya", "Jumlah Zat", "Kecepatan"], 
        ans: "Kuat Arus Listrik", dmg: 1, xp: 25, reward: 20, exp: "Ampere (A) adalah satuan mutlak SI untuk menghitung besarnya Kuat Arus Listrik.",
        wrongExp: { "Intensitas Cahaya": "Cahaya diukur menggunakan satuan Kandela (cd). Apa yang diukur dengan Ampere di colokan rumahmu?", "Jumlah Zat": "Zat kimia diukur menggunakan satuan Mol. Ampere berhubungan dengan aliran elektron, yaitu?", "Kecepatan": "Kecepatan itu m/s (besaran turunan). Ampere adalah salah satu dari 7 besaran pokok." }
      },
      { 
        q: "Besaran turunan Konsentrasi Larutan dapat dihitung dengan cara membagi...", 
        options: ["Massa terlarut dibagi Volume pelarut", "Volume dibagi Massa", "Waktu dibagi Panjang", "Massa dibagi Suhu"], 
        ans: "Massa terlarut dibagi Volume pelarut", dmg: 1, xp: 30, reward: 30, exp: "Konsentrasi (kepadatan) zat dalam cairan dihitung dari seberapa besar massa zat yang terlarut di dalam volume pelarutnya.",
        wrongExp: { "Volume dibagi Massa": "Terbalik! Massa (bubuknya) yang dimasukkan ke dalam Volume (airnya). Bukan sebaliknya.", "Waktu dibagi Panjang": "Ini tidak ada hubungannya dengan larutan kimia. Larutan itu soal kepadatan cairan.", "Massa dibagi Suhu": "Suhu mempercepat pelarutan, tapi rumus konsentrasi mutlak adalah Massa zat terlarut dibagikan dengan ruangnya (Volume)." }
      }
    ],
    bossName: "Raja Ent Pohon Bijak",
    bossEmoji: "🌳",
    bossWarning: "Akar-akar raksasa melilit pintu keluar! Raja Ent dari Hutan Pengamatan menunduk menatapmu dengan mata hijau menyala, bersiap menguji ketelitian mutlakmu...",
    bossQuests: [
      { 
        q: "[SOAL BOS 1/1] Kamu menanam benih pohon sihir. Pada hari pertama, tingginya 5 cm. Pada hari kelima, tingginya menjadi 15 cm. Berapakah Laju Pertumbuhan (besaran turunan) benih pohon sihir tersebut?", 
        options: ["1 cm/hari", "2 cm/hari", "2.5 cm/hari", "3 cm/hari"], 
        ans: "2.5 cm/hari", dmg: 1, xp: 100, reward: 80, exp: "Laju pertumbuhan = (Tinggi Akhir - Tinggi Awal) dibagi Selang Waktu. Jadi (15cm - 5cm) / 4 hari = 10 / 4 = 2.5 cm/hari!",
        wrongExp: { "1 cm/hari": "Itu kalau selang waktunya 10 hari. (15-5=10). Dari hari ke-1 menuju hari ke-5, berapakah selang harinya?", "2 cm/hari": "Hampir tepat! Tapi ingat, selang waktu dari hari ke-1 sampai hari ke-5 adalah 4 hari, bukan 5. Coba hitung lagi 10 / 4.", "3 cm/hari": "Kamu mungkin membagi tinggi akhir (15) dengan hari (5). Padahal rumusnya adalah selisih tinggi (15-5) dibagi selang waktu." }
      }
    ]
  },
  {
    level: 2,
    dungeonTheme: "beast",
    dungeonName: "Labirin Buas Taksonomi",
    scrollName: "Bab 2: Klasifikasi Makhluk Hidup",
    content: [
      "Setiap entitas di dunia ini terbagi menjadi benda tak hidup dan makhluk hidup. Secara mendalam, makhluk hidup memiliki ciri-ciri khusus yang membedakannya dengan benda mati: (1) Bernapas (Respirasi) yaitu menghirup oksigen dan mengeluarkan karbon dioksida. (2) Memerlukan Makanan dan Minuman (Nutrisi) untuk energi. (3) Bergerak, baik aktif maupun pasif. (4) Tumbuh dan Berkembang, dari kecil menjadi besar. (5) Berkembang Biak (Reproduksi) untuk melestarikan keturunannya. (6) Peka terhadap Rangsang (Iritabilitas) seperti pupil mata yang mengecil saat terkena cahaya. (7) Mengeluarkan zat sisa (Ekskresi) berupa keringat atau urine. (8) Menyesuaikan diri dengan lingkungan (Adaptasi).",
      "Untuk mempelajari keanekaragaman makhluk hidup yang sangat banyak, ilmuwan menggunakan metode klasifikasi. Tujuan utama klasifikasi adalah untuk mempermudah mengenali, membandingkan, dan mempelajari makhluk hidup. Bapak Taksonomi Dunia, Carolus Linnaeus, menciptakan sistem Klasifikasi dan sistem penamaan ganda (Binomial Nomenclature). Sistem klasifikasi mengelompokkan makhluk hidup berdasarkan persamaan dan perbedaan ciri morfologi dan anatomi.",
      "Kelompok-kelompok makhluk hidup ini disebut Takson. Urutan taksonomi dari tingkatan tertinggi (paling banyak anggota, tapi paling sedikit kesamaannya) hingga terendah (paling sedikit anggota, tapi paling banyak kesamaannya) adalah: Kingdom (Kerajaan), Phylum/Divisio (Filum/Divisi), Class (Kelas), Ordo (Bangsa), Familia (Suku), Genus (Marga), dan Species (Jenis).",
      "Dalam sistem 5 Kingdom yang dikemukakan oleh Robert H. Whittaker, seluruh makhluk hidup dibagi menjadi lima kerajaan besar. Pertama, Monera: organisme bersel satu yang prokariotik (tidak memiliki membran inti sel), contohnya bakteri dan alga biru. Kedua, Protista: organisme eukariotik (memiliki membran inti) yang sebagian besar uniseluler, seperti Amoeba dan Paramecium.",
      "Ketiga, Fungi (Jamur): organisme eukariotik bersel banyak yang tidak memiliki klorofil sehingga tidak bisa berfotosintesis, melainkan bersifat saprofit (menyerap nutrisi dari sisa makhluk hidup). Keempat, Plantae (Tumbuhan): organisme eukariotik, multiseluler, berdinding sel dari selulosa, dan memiliki klorofil sehingga bersifat autotrof. Kelima, Animalia (Hewan): organisme eukariotik, multiseluler, tidak berdinding sel, dan heterotrof (tidak bisa membuat makanan sendiri). Hewan sendiri dibagi lagi menjadi Avertebrata (tak bertulang belakang) dan Vertebrata (bertulang belakang).",
      "Untuk mengamati objek mikroskopis seperti Monera dan sel, manusia menciptakan Mikroskop. Mikroskop terdiri dari bagian optik (lensa okuler di dekat mata, lensa objektif di dekat preparat, diafragma untuk mengatur cahaya, dan cermin) serta bagian mekanik (makrometer, mikrometer, meja preparat, dan lengan)."
    ],
    aiKeywords: ["Iritabilitas", "Ekskresi", "Carolus Linnaeus", "Binomial Nomenclature", "Kingdom", "Phylum", "Species", "Monera", "Protista", "Fungi", "Plantae", "Animalia", "prokariotik", "eukariotik"],
    aiSentences: [
      "Tujuan utama klasifikasi adalah untuk mempermudah mengenali, membandingkan, dan mempelajari makhluk hidup.",
      "Urutan taksonomi dari tingkatan tertinggi hingga terendah adalah: Kingdom (Kerajaan), Phylum/Divisio (Filum/Divisi), Class (Kelas), Ordo (Bangsa), Familia (Suku), Genus (Marga), dan Species (Jenis).",
      "Monera: organisme bersel satu yang prokariotik (tidak memiliki membran inti sel)"
    ],
    clownRiddle: "Teka-teki Badut: Aku bernapas, tumbuh, dan berkembang biak, tapi aku sangat membenci cahaya matahari karena aku tidak punya klorofil. Aku suka memakan sisa-sisa pohon mati. Siapakah aku? (Jawaban: Fungi / Jamur!)",
    knightMotiv: "Seperti rantai taksonomi dari Kingdom hingga Spesies, setiap langkah klasifikasi akan membawamu pada pemahaman semesta yang utuh!",
    quests: [
      { 
        q: "Ciri makhluk hidup yang ditunjukkan dengan menutupnya daun putri malu saat disentuh tangan disebut?", 
        options: ["Bernapas", "Bergerak", "Iritabilitas (Peka rangsang)", "Adaptasi"], 
        ans: "Iritabilitas (Peka rangsang)", dmg: 1, xp: 20, reward: 20, exp: "Iritabilitas adalah kemampuan makhluk hidup untuk menerima dan menanggapi rangsangan dari luar.",
        wrongExp: { "Bernapas": "Bernapas adalah pertukaran gas oksigen. Menutup karena sentuhan adalah bentuk respon terhadap apa?", "Bergerak": "Memang ada gerakan, tapi kata kuncinya adalah *reaksi terhadap sentuhan*. Apa sebutan khususnya?", "Adaptasi": "Adaptasi adalah penyesuaian jangka panjang, sedangkan menutupnya daun ini respon seketika." }
      },
      { 
        q: "Tujuan utama klasifikasi makhluk hidup yang dilakukan oleh para ilmuwan adalah untuk?", 
        options: ["Mempersulit pencarian", "Mempermudah mengenali & mempelajari makhluk hidup", "Memberi nama acak pada spesies baru", "Mengurangi jumlah populasi hewan"], 
        ans: "Mempermudah mengenali & mempelajari makhluk hidup", dmg: 1, xp: 25, reward: 20, exp: "Tanpa klasifikasi, keanekaragaman yang jutaan jumlahnya akan sangat mustahil untuk diidentifikasi dan dipelajari.",
        wrongExp: { "Mempersulit pencarian": "Ilmuwan membuat metode agar sains lebih terstruktur. Pikirkan apa tujuan utama membagi sesuatu ke dalam laci/folder?", "Memberi nama acak pada spesies baru": "Penamaan tidak boleh acak (Binomial Nomenclature). Tujuan utamanya lebih luas dari sekadar memberi nama.", "Mengurangi jumlah populasi hewan": "Klasifikasi tidak membunuh hewan. Ini adalah metode pendataan." }
      },
      { 
        q: "Bapak Taksonomi Dunia yang mengenalkan sistem penamaan ganda (Binomial Nomenclature) adalah?", 
        options: ["Albert Einstein", "Carolus Linnaeus", "Isaac Newton", "Robert Hooke"], 
        ans: "Carolus Linnaeus", dmg: 1, xp: 25, reward: 25, exp: "Carolus Linnaeus adalah ilmuwan yang menciptakan fondasi penamaan spesies yang dipakai dunia hingga saat ini.",
        wrongExp: { "Albert Einstein": "Einstein adalah ahli Fisika, bukan biologi taksonomi.", "Isaac Newton": "Newton menemukan teori gravitasi, bukan mengelompokkan hewan dan tumbuhan.", "Robert Hooke": "Hooke adalah penemu istilah sel melalui mikroskop gabus, namun bapak pengelompokan (taksonomi) adalah?" }
      },
      { 
        q: "Urutan takson dari yang tingkatannya paling besar (tertinggi) hingga terkecil (terendah) yang benar adalah?", 
        options: ["Kingdom - Ordo - Class - Phylum - Species", "Kingdom - Phylum - Class - Ordo - Familia - Genus - Species", "Species - Genus - Familia - Ordo - Class - Phylum - Kingdom", "Phylum - Kingdom - Familia - Genus - Species"], 
        ans: "Kingdom - Phylum - Class - Ordo - Familia - Genus - Species", dmg: 1, xp: 30, reward: 30, exp: "Kingdom mencakup paling banyak makhluk, sedangkan Spesies adalah tingkatan paling spesifik dan identik.",
        wrongExp: { "Kingdom - Ordo - Class - Phylum - Species": "Urutannya terbalik/acak. Setelah Kerajaan (Kingdom), kita membaginya ke dalam Filum/Divisi.", "Species - Genus - Familia - Ordo - Class - Phylum - Kingdom": "Ini adalah urutan dari yang paling KECIL ke BESAR. Coba balik urutannya!", "Phylum - Kingdom - Familia - Genus - Species": "Phylum tidak lebih besar dari Kingdom. Kingdom adalah payung tertinggi dari semua makhluk hidup." }
      },
      { 
        q: "Kingdom yang anggotanya terdiri dari organisme uniseluler prokariotik (tidak memiliki membran inti sel), seperti bakteri, adalah kingdom?", 
        options: ["Fungi", "Protista", "Monera", "Animalia"], 
        ans: "Monera", dmg: 1, xp: 25, reward: 25, exp: "Monera adalah kingdom makhluk hidup paling sederhana purba karena selnya belum dilindungi oleh membran inti (prokariotik).",
        wrongExp: { "Fungi": "Fungi (Jamur) sudah memiliki membran inti sel (Eukariotik).", "Protista": "Protista bersel satu tapi selnya sudah Eukariotik (Punya membran inti).", "Animalia": "Animalia adalah hewan multiseluler dan eukariotik. Ingat Kingdom paling pertama dan paling sederhana?" }
      },
      { 
        q: "Fungi (Jamur) tidak dimasukkan ke dalam kingdom Plantae (Tumbuhan). Hal utama yang membedakan Fungi dengan Plantae adalah Fungi...", 
        options: ["Bisa bergerak bebas seperti hewan", "Tidak memiliki klorofil sehingga bersifat heterotrof/saprofit", "Hidup di dalam air tawar", "Memiliki membran inti sel (eukariotik)"], 
        ans: "Tidak memiliki klorofil sehingga bersifat heterotrof/saprofit", dmg: 1, xp: 25, reward: 25, exp: "Meski terlihat seperti tumbuhan, jamur sama sekali tidak punya klorofil untuk fotosintesis. Ia hidup dari menyerap nutrisi organisme lain (saprofit).",
        wrongExp: { "Bisa bergerak bebas seperti hewan": "Jamur menempel di tempatnya (tidak bergerak aktif). Apa yang membedakannya dengan tumbuhan soal pembuatan makanan?", "Hidup di dalam air tawar": "Jamur mayoritas hidup di tempat lembab di darat. Alasan utamanya berhubungan dengan kemampuannya membuat makanan sendiri (fotosintesis).", "Memiliki membran inti sel (eukariotik)": "Plantae (Tumbuhan) juga eukariotik. Cari alasan mengapa Fungi harus dipisah dari tumbuhan hijau!" }
      },
      { 
        q: "Hewan Vertebrata dibedakan dari hewan Avertebrata karena hewan Vertebrata...", 
        options: ["Tidak memiliki tulang belakang", "Memiliki tulang belakang (chordata)", "Berkembang biak dengan membelah diri", "Bisa terbang dan berenang"], 
        ans: "Memiliki tulang belakang (chordata)", dmg: 1, xp: 20, reward: 20, exp: "Vertebrata (chordata) memiliki sumbu tulang belakang utama, seperti mamalia, ikan, burung, dan reptil.",
        wrongExp: { "Tidak memiliki tulang belakang": "Itu adalah definisi dari A-Vertebrata (Awalan A berarti tidak). Jadi Vertebrata adalah kebalikannya.", "Berkembang biak dengan membelah diri": "Hewan tingkat tinggi vertebrata berkembang biak dengan kawin/reproduksi seksual. Kata 'Vertebrae' artinya tulang belakang.", "Bisa terbang dan berenang": "Serangga (Avertebrata) juga bisa terbang. Cari perbedaan fisik anatomi tulangnya." }
      },
      { 
        q: "Pada mikroskop, lensa yang letaknya dekat dengan mata pengamat dan berfungsi memperbesar bayangan dari lensa objektif disebut?", 
        options: ["Lensa Objektif", "Cermin", "Diafragma", "Lensa Okuler"], 
        ans: "Lensa Okuler", dmg: 1, xp: 20, reward: 20, exp: "Okuler berasal dari kata oculus (mata). Ini adalah lensa yang langsung menempel di matamu saat mengintip.",
        wrongExp: { "Lensa Objektif": "Objektif adalah lensa yang letaknya dekat dengan 'objek' (preparat), bukan di mata.", "Cermin": "Cermin memantulkan cahaya dari bawah, bukan memperbesar gambar di mata.", "Diafragma": "Diafragma mengatur lubang masuknya cahaya, seperti pupil mata, bukan lensa pengintip." }
      },
      { 
        q: "Proses keluarnya keringat dari tubuh manusia atau uap air dari daun tumbuhan merupakan implementasi dari ciri makhluk hidup yaitu?", 
        options: ["Reproduksi", "Bergerak", "Ekskresi (Mengeluarkan zat sisa)", "Bernapas"], 
        ans: "Ekskresi (Mengeluarkan zat sisa)", dmg: 1, xp: 30, reward: 30, exp: "Tubuh harus membuang zat-zat sisa yang beracun atau berlebih dari metabolisme melalui sistem Ekskresi.",
        wrongExp: { "Reproduksi": "Reproduksi adalah menghasilkan keturunan anak. Keringat bukanlah anak manusia.", "Bergerak": "Berkeringat bukanlah pergerakan kinetik otot. Itu adalah proses pembuangan limbah air/garam.", "Bernapas": "Bernapas adalah menghirup udara oksigen (Respirasi), sementara keringat adalah pembuangan sisa cairan/racun dari kulit." }
      }
    ],
    bossName: "Chimera Binatang Buas",
    bossEmoji: "🦁",
    bossWarning: "Lolongan panjang memecah keheningan labirin. Sesosok monster hibrida dari mutasi sel raksasa menerkammu dari bayangan, menguji pengetahuan biologimu dengan dua serangan!",
    bossQuests: [
      { 
        q: "[SOAL BOS 1/2] Di kolam, kamu melihat organisme di mikroskop yang berenang pakai silia. Ia berwarna hijau (punya kloroplas, autotrof di siang hari), tapi di malam hari memakan partikel organik (heterotrof). Bersel satu dan punya membran inti. Ke Kingdom manakah ia (Euglena sp.) diklasifikasikan?", 
        options: ["Monera, karena bersel tunggal", "Plantae, karena punya kloroplas", "Animalia, karena menelan partikel", "Protista, karena eukariotik uniseluler dengan ciri peralihan"], 
        ans: "Protista, karena eukariotik uniseluler dengan ciri peralihan", dmg: 1, xp: 80, reward: 80, exp: "Protista menampung makhluk mikroskopis yang selnya sudah kompleks (eukariotik) namun karakternya bercampur antara tumbuhan dan hewan.",
        wrongExp: { "Monera, karena bersel tunggal": "Hati-hati! Monera itu prokariotik (tidak punya membran inti). Organisme di soal SUDAH punya membran inti.", "Plantae, karena punya kloroplas": "Plantae harusnya bersel banyak (multiseluler). Makhluk ini hanya punya 1 sel.", "Animalia, karena menelan partikel": "Animalia tidak punya kloroplas sama sekali. Kingdom apa yang mengumpulkan organisme sel tunggal peralihan eukariotik?" }
      },
      { 
        q: "[SOAL BOS 2/2] Jika Kucing Hutan (Felis chaus) dan Singa (Panthera leo) dihadapkan padamu, berdasarkan kaidah sistem Binomial Nomenclature Linnaeus, apa yang dapat kamu simpulkan dari nama ilmiah mereka berdua?", 
        options: ["Mereka berasal dari Genus yang sama namun Spesies yang berbeda.", "Kucing Hutan dan Singa berasal dari Spesies yang sama.", "Mereka berbeda Genus dan berbeda Spesies.", "Mereka ada dalam Kingdom yang berbeda."], 
        ans: "Mereka berbeda Genus dan berbeda Spesies.", dmg: 1, xp: 80, reward: 100, exp: "Kata pertama pada Binomial Nomenclature adalah 'Genus'. Felis (Kucing Hutan) berbeda Genus dengan Panthera (Singa). Kata kedua adalah Species.",
        wrongExp: { "Mereka berasal dari Genus yang sama namun Spesies yang berbeda.": "Coba perhatikan kata pertamanya (Felis vs Panthera). Apakah kata pertamanya sama?", "Kucing Hutan dan Singa berasal dari Spesies yang sama.": "Kata kedua (Spesies) berbeda, yaitu 'chaus' dan 'leo'.", "Mereka ada dalam Kingdom yang berbeda.": "Keduanya sama-sama hewan, pasti berada di Kingdom Animalia." }
      }
    ]
  },
  {
    level: 3,
    dungeonTheme: "alchemy",
    dungeonName: "Bilik Kaca Alkimia",
    scrollName: "Bab 3: Klasifikasi Materi dan Perubahannya",
    content: [
      "Alam semesta terdiri dari materi. Berdasarkan komposisinya, materi diklasifikasikan menjadi dua golongan besar: Zat Tunggal dan Campuran. Zat tunggal adalah materi yang memiliki susunan partikel yang tidak mudah diubah dan memiliki komposisi yang tetap. Zat tunggal dibagi lagi menjadi Unsur dan Senyawa.",
      "Unsur adalah zat tunggal yang paling sederhana, tidak dapat diuraikan lagi menjadi zat yang lebih sederhana dengan proses kimia biasa. Unsur dibagi menjadi unsur logam (contoh: Besi/Fe, Emas/Au, Tembaga/Cu yang mengkilap dan konduktor baik) dan unsur non-logam (contoh: Oksigen/O, Karbon/C, Belerang/S).",
      "Senyawa adalah zat tunggal yang terdiri atas dua unsur atau lebih yang bergabung melalui reaksi kimia dengan perbandingan massa yang tetap. Sifat senyawa sangat berbeda dengan unsur-unsur penyusunnya. Contohnya Air (H2O) yang bersifat memadamkan api, tersusun dari gas Hidrogen (mudah meledak) dan Oksigen (pendukung pembakaran). Contoh lain adalah Garam Dapur (NaCl).",
      "Campuran adalah suatu materi yang terdiri atas dua zat atau lebih yang masih mempunyai sifat zat asalnya. Campuran terbagi dua: Campuran Homogen (larutan, di mana partikel penyusunnya tercampur sempurna sehingga tidak dapat dibedakan lagi, misal: sirup, larutan garam, udara) dan Campuran Heterogen (zat penyusunnya tidak tercampur sempurna dan masih bisa dibedakan, misal: campuran air dan pasir, air dan minyak).",
      "Untuk memisahkan suatu campuran kembali menjadi komponen asalnya, alkemis menggunakan metode pemisahan campuran fisik. (1) Filtrasi (Penyaringan): pemisahan berdasarkan perbedaan ukuran partikel, seperti menyaring teh. (2) Sentrifugasi: menggunakan gaya sentrifugal putaran cepat untuk memisahkan sel darah merah dari plasma. (3) Distilasi (Penyulingan): pemisahan campuran cairan berdasarkan perbedaan titik didihnya, seperti menyuling minyak bumi. (4) Kromatografi: pemisahan berdasarkan perbedaan kecepatan merambat zat penyusun pada suatu medium, sering digunakan untuk tes tinta atau urin. (5) Sublimasi: memisahkan zat yang dapat menyublim (seperti kapur barus) dari campuran yang tidak menyublim.",
      "Sifat benda dibedakan menjadi Sifat Fisika (wujud, warna, titik didih, massa jenis) dan Sifat Kimia (mudah terbakar, berkarat, reaktivitas, pH). Larutan asam memiliki pH < 7, rasanya masam, dan mengubah kertas lakmus biru menjadi merah. Larutan basa memiliki pH > 7, terasa licin/pahit, dan mengubah kertas lakmus merah menjadi biru. Reaksi asam dan basa akan membentuk Garam (Netralisasi).",
      "Perubahan Fisika adalah perubahan materi yang TIDAK menghasilkan zat baru (hanya berubah wujud atau bentuk). Contoh: es mencair, air menguap, kayu diukir menjadi kursi, beras ditumbuk menjadi tepung. Perubahan Kimia adalah perubahan yang MENGHASILKAN ZAT BARU dengan sifat yang sama sekali berbeda. Ciri-ciri perubahan kimia: (1) terjadi perubahan warna, (2) timbul gas, (3) terbentuk endapan, dan (4) ada perubahan energi/suhu. Contoh: kayu dibakar menjadi abu, besi berkarat, susu menjadi basi, singkong difermentasi menjadi tape."
    ],
    aiKeywords: ["Unsur", "Senyawa", "Campuran Homogen", "Campuran Heterogen", "Filtrasi", "Sentrifugasi", "Distilasi", "Kromatografi", "Sublimasi", "Perubahan Fisika", "Perubahan Kimia"],
    aiSentences: [
      "Unsur adalah zat tunggal yang paling sederhana, tidak dapat diuraikan lagi menjadi zat yang lebih sederhana dengan proses kimia biasa.",
      "Campuran Homogen (larutan, di mana partikel penyusunnya tercampur sempurna sehingga tidak dapat dibedakan lagi)",
      "Distilasi (Penyulingan): pemisahan campuran cairan berdasarkan perbedaan titik didihnya",
      "Ciri-ciri perubahan kimia: (1) terjadi perubahan warna, (2) timbul gas, (3) terbentuk endapan, dan (4) ada perubahan energi/suhu."
    ],
    clownRiddle: "Teka-teki Badut: Aku bisa mengubah kertas lakmus biru menjadi merah merona. Rasaku masam, dan aku sangat suka melubangi lantai marmer. Siapakah aku? (Jawaban: Senyawa Asam!)",
    knightMotiv: "Besi yang berkarat menandakan kelemahan ikatan zat. Jadilah seperti Emas murni yang tak bisa diubah oleh reaksi kimia rendahan mana pun!",
    quests: [
      { 
        q: "Zat tunggal yang paling sederhana dan tidak dapat diuraikan lagi menjadi zat yang lebih sederhana disebut?", 
        options: ["Senyawa", "Campuran", "Larutan", "Unsur"], 
        ans: "Unsur", dmg: 1, xp: 20, reward: 20, exp: "Unsur adalah bahan dasar pembentuk alam semesta, seperti Oksigen, Besi, atau Emas yang tak bisa dipecah lagi.",
        wrongExp: { "Senyawa": "Senyawa gabungan dari dua unsur atau lebih (H2O, NaCl). Apa materi blok bangunan terkecil?", "Campuran": "Campuran mudah dipisahkan secara fisik. Yang ditanyakan adalah materi yang tidak bisa diuraikan sama sekali.", "Larutan": "Larutan adalah campuran yang menyatu sempurna. Fokus pada kata 'Zat Tunggal yang paling sederhana'." }
      },
      { 
        q: "Air (H2O) dan Garam Dapur (NaCl) terbentuk dari reaksi unsur dengan perbandingan tetap. Keduanya diklasifikasikan sebagai?", 
        options: ["Unsur", "Senyawa", "Campuran Homogen", "Campuran Heterogen"], 
        ans: "Senyawa", dmg: 1, xp: 25, reward: 25, exp: "Senyawa adalah gabungan kimiawi dua unsur atau lebih. Sifat senyawa sangat berbeda dari unsur pembentuknya (Na dan Cl terpisah sangat berbahaya, bergabung jadi garam dapur yang aman).",
        wrongExp: { "Unsur": "H2O terdiri dari Hidrogen (H) dan Oksigen (O). Karena lebih dari satu, ini bukan Unsur murni.", "Campuran Homogen": "Mereka tidak hanya dicampur secara fisik, tapi terbentuk lewat ikatan kimia permanen.", "Campuran Heterogen": "Ikatan antara H dan O itu teratur dan permanen, bukan sekadar dicampur acak." }
      },
      { 
        q: "Udara bersih, sirup, dan larutan garam di dalam air yang tercampur sempurna hingga tak terlihat batasnya disebut?", 
        options: ["Campuran Homogen", "Campuran Heterogen", "Koloid", "Suspensi"], 
        ans: "Campuran Homogen", dmg: 1, xp: 20, reward: 20, exp: "Homogen berarti serba-sama. Komponennya terlarut sempurna sehingga kita tak bisa melihat zat penyusunnya dengan mata telanjang.",
        wrongExp: { "Campuran Heterogen": "Heterogen itu berbatas (seperti air dan pasir/minyak). Jika tercampur sempurna, namanya apa?", "Koloid": "Koloid berada di antara campuran sempurna dan berbatas (seperti susu/kabut). Sirup itu benar-benar sempurna larut.", "Suspensi": "Suspensi itu partikel kasar yang bisa mengendap. Sirup tidak ada endapannya." }
      },
      { 
        q: "Metode pemisahan cairan berdasarkan perbedaan titik didihnya (misal memisahkan alkohol dari air) disebut metode?", 
        options: ["Filtrasi", "Sublimasi", "Distilasi", "Kromatografi"], 
        ans: "Distilasi", dmg: 1, xp: 30, reward: 30, exp: "Distilasi (Penyulingan) memanaskan campuran. Cairan dengan titik didih terendah akan menguap duluan, lalu diembunkan kembali menjadi cairan murni.",
        wrongExp: { "Filtrasi": "Filtrasi adalah menyaring ampas padat (seperti teh), bukan memisahkan cairan.", "Sublimasi": "Sublimasi memisahkan benda padat yang bisa menguap (seperti kapur barus).", "Kromatografi": "Kromatografi memakai kecepatan rambat warna/tinta. Metode uap dari titik didih disebut apa?" }
      },
      { 
        q: "Metode pemisahan yang digunakan oleh laboratorium forensik untuk memisahkan dan mendeteksi zat warna dalam tinta atau makanan adalah?", 
        options: ["Kromatografi", "Sentrifugasi", "Filtrasi", "Evaporasi"], 
        ans: "Kromatografi", dmg: 1, xp: 30, reward: 30, exp: "Kromatografi memanfaatkan perbedaan kecepatan merambat warna/partikel pada media kertas saat dilarutkan.",
        wrongExp: { "Sentrifugasi": "Sentrifugasi itu memutar tabung (seperti memisahkan darah). Bukan untuk jejak warna tinta.", "Filtrasi": "Menyaring tidak bisa membedakan pigmen warna yang larut.", "Evaporasi": "Evaporasi itu menguapkan cairan agar garamnya tersisa. Tes jejak warna menggunakan kertas hisap disebut apa?" }
      },
      { 
        q: "Zat yang bersifat korosif, rasanya masam, dan dapat mengubah kertas lakmus biru menjadi merah termasuk kelompok?", 
        options: ["Asam", "Basa", "Garam", "Netral"], 
        ans: "Asam", dmg: 1, xp: 25, reward: 25, exp: "Sifat asam: pH < 7, masam, korosif, dan mengubah lakmus biru jadi merah (karena merespon ion Hidrogen).",
        wrongExp: { "Basa": "Basa rasanya pahit, terasa licin, dan mengubah lakmus merah jadi biru. (Kebalikannya).", "Garam": "Garam adalah hasil netralisasi. Rasanya asin dan tidak bereaksi dengan kertas lakmus (netral).", "Netral": "Air itu netral dan tidak bisa mengubah warna kertas lakmus." }
      },
      { 
        q: "Perubahan zat yang TIDAK menghasilkan materi baru dan hanya mengubah wujud fisiknya saja (seperti lilin yang meleleh) disebut?", 
        options: ["Perubahan Kimia", "Perubahan Fisika", "Reaksi Endoterm", "Isolasi"], 
        ans: "Perubahan Fisika", dmg: 1, xp: 20, reward: 20, exp: "Lilin yang meleleh atau air yang membeku sifat asal materinya tetap sama, hanya wujudnya (padat/cair) yang berubah.",
        wrongExp: { "Perubahan Kimia": "Perubahan Kimia PASTI menghasilkan zat dengan sifat yang 100% baru (misal: kertas dibakar jadi abu).", "Reaksi Endoterm": "Endoterm itu soal perpindahan panas. Kita membahas tentang perubahan sifat bendanya.", "Isolasi": "Isolasi menahan panas/listrik. Bukan jenis perubahan wujud benda." }
      },
      { 
        q: "Proses singkong yang difermentasi dengan ragi hingga berubah menjadi tape manis dan lembut merupakan peristiwa?", 
        options: ["Perubahan Kimia", "Perubahan Fisika", "Pemisahan Campuran", "Ekstraksi Fisik"], 
        ans: "Perubahan Kimia", dmg: 1, xp: 25, reward: 25, exp: "Tape singkong memiliki sifat yang sama sekali baru (rasa manis, asam, beralkohol) hasil dari reaksi kimia fermentasi.",
        wrongExp: { "Perubahan Fisika": "Lho, rasa tape kan asam alkohol (beda jauh dari singkong asli) dan tidak bisa dibalikkan lagi. Ini pasti reaksi seluler baru.", "Pemisahan Campuran": "Tidak ada yang dipisah, ragi (mikroorganisme) justru ditambahkan agar memakan glukosa.", "Ekstraksi Fisik": "Singkong menjadi tape bukan diperas, tapi direaksikan di tingkat sel molekul gula." }
      },
      { 
        q: "Berikut ini yang merupakan ciri-ciri mutlak terjadinya perubahan kimia (reaksi kimia) adalah, KECUALI?", 
        options: ["Terjadi perubahan warna", "Timbulnya gelembung gas", "Wujudnya berubah sementara dan bisa dikembalikan (reversible)", "Terbentuknya endapan baru"], 
        ans: "Wujudnya berubah sementara dan bisa dikembalikan (reversible)", dmg: 1, xp: 30, reward: 30, exp: "Bisa dikembalikan ke wujud asalnya (seperti es jadi air lalu jadi es lagi) adalah ciri mutlak perubahan FISIKA, bukan kimia.",
        wrongExp: { "Terjadi perubahan warna": "Besi berkarat berubah jadi coklat pekat. Ini ciri perubahan kimia yang benar.", "Timbulnya gelembung gas": "Pencampuran soda kue dan cuka berbusa. Ini ciri reaksi kimia. Yang dicari adalah KECUALI.", "Terbentuknya endapan baru": "Endapan racun yang muncul saat susu basi adalah ciri mutlak perubahan kimia." }
      }
    ],
    bossName: "Archmage Homogenus",
    bossEmoji: "🧙‍♂️",
    bossWarning: "Cairan di dalam tabung reaksi raksasa mendidih! Archmage Homogenus muncul, menebarkan awan reaksi yang mengancam logikamu dengan 3 soal beruntun!",
    bossQuests: [
      { 
        q: "[SOAL BOS 1/3] Di mejamu ada cairan asam pekat (pH 2). Untuk membuka pintu, kau harus mengubahnya menjadi netral (pH 7). Archmage memberimu sabun cair basa pekat (pH 12). Jika dicampur dengan takaran tepat, reaksi apa ini dan apa hasilnya?", 
        options: ["Reaksi Kristalisasi (Membentuk Emas)", "Reaksi Pengendapan (Membentuk Campuran Heterogen)", "Reaksi Netralisasi (Menghasilkan Garam & Air netral)", "Reaksi Fisika (Membentuk uap air saja)"], 
        ans: "Reaksi Netralisasi (Menghasilkan Garam & Air netral)", dmg: 1, xp: 60, reward: 50, exp: "Reaksi Asam + Basa selalu menghasilkan senyawa netral, yaitu Garam dan Air. Ini disebut reaksi Netralisasi.",
        wrongExp: { "Reaksi Kristalisasi (Membentuk Emas)": "Emas murni tidak bisa diciptakan hanya dengan modal cairan asam dan sabun.", "Reaksi Pengendapan (Membentuk Campuran Heterogen)": "Campuran Asam Kuat dan Basa Kuat akan memunculkan senyawa netral murni, bukan campuran acak.", "Reaksi Fisika (Membentuk uap air saja)": "Sifat kedua cairan (pH) berubah secara permanen (kimia). Ini bukan reaksi fisik biasa." }
      },
      { 
        q: "[SOAL BOS 2/3] Kau punya campuran mematikan: Air murni, Garam, dan Serbuk Besi Hitam. Metode pemisahan kombinasi manakah yang paling logis untuk memisahkan ketiga zat tersebut secara sempurna?", 
        options: ["Filtrasi (menyaring Serbuk Besi), lalu Distilasi/Evaporasi (memisahkan Air dan Garam)", "Kromatografi lalu Sublimasi", "Sentrifugasi lalu dipanaskan dengan api biasa", "Didiamkan sampai besi dan garam menguap ke udara"], 
        ans: "Filtrasi (menyaring Serbuk Besi), lalu Distilasi/Evaporasi (memisahkan Air dan Garam)", dmg: 1, xp: 60, reward: 50, exp: "Besi padat tak larut harus disaring dulu (Filtrasi). Lalu sisa air garam dipanaskan (Distilasi/Evaporasi) agar airnya menguap meninggalkan kristal garam.",
        wrongExp: { "Kromatografi lalu Sublimasi": "Besi tidak bisa dikromatografi warna. Garam juga tidak bisa menyublim seperti kapur barus.", "Sentrifugasi lalu dipanaskan dengan api biasa": "Diputar kencang (Sentrifugasi) tidak akan menangkap besi dengan sempurna jika bisa difiltrasi jaring.", "Didiamkan sampai besi dan garam menguap ke udara": "Besi dan garam meja tidak akan pernah menguap pada suhu ruang!" }
      },
      { 
        q: "[SOAL BOS 3/3] Sebuah pedang besi diletakkan di dalam gua basah selama sebulan. Pedang itu berubah warna menjadi coklat kemerahan dan rapuh. Mengapa fenomena ini termasuk Perubahan Kimia yang tak bisa dibalikkan?", 
        options: ["Karena besi hanya berubah wujud menjadi cair", "Karena besi bereaksi dengan oksigen dan air membentuk karat (zat baru) yang sifatnya rapuh", "Karena suhu gua terlalu dingin sehingga besi menyusut (Pemuaian)", "Karena besi mengalami sentrifugasi alami"], 
        ans: "Karena besi bereaksi dengan oksigen dan air membentuk karat (zat baru) yang sifatnya rapuh", dmg: 1, xp: 80, reward: 100, exp: "Karat besi (Fe2O3) adalah zat baru hasil oksidasi. Sifat keras besi telah hilang dan tidak bisa dikerok untuk jadi besi utuh lagi.",
        wrongExp: { "Karena besi hanya berubah wujud menjadi cair": "Besi di dalam gua basah tidak meleleh cair, ia keropos dan hancur jadi bubuk.", "Karena suhu gua terlalu dingin sehingga besi menyusut (Pemuaian)": "Pemuaian fisik besi tidak mengubah warnanya secara permanen menjadi merah bata.", "Karena besi mengalami sentrifugasi alami": "Hanya tabung pusing lab yang membuat sentrifugasi. Karat itu akibat oksigen dan air bereaksi dengan atom logam (oksidasi)!" }
      }
    ]
  },
  {
    level: 4,
    dungeonTheme: "frostfire",
    dungeonName: "Puncak Bara dan Salju",
    scrollName: "Bab 4: Suhu dan Perubahannya",
    content: [
      "Suhu adalah sebuah besaran fisika yang menyatakan derajat panas atau dinginnya suatu benda. Tangan atau indra peraba manusia tidak dapat mengukur suhu secara tepat dan objektif karena indra peraba sangat bergantung pada kondisi tubuh pengamat. Alat yang digunakan untuk mengukur suhu secara presisi adalah Termometer.",
      "Termometer zat cair umumnya menggunakan Raksa atau Alkohol sebagai cairan pengisinya. Raksa dipilih karena memuai dengan sangat teratur, tidak membasahi dinding kaca, dan warnanya mengkilap sehingga mudah dibaca. Alkohol dipilih karena harganya murah dan bisa mengukur suhu sangat dingin (titik bekunya rendah), namun alkohol membasahi dinding kaca dan tidak berwarna sehingga harus diberi pewarna.",
      "Terdapat empat skala termometer yang dikenal di seluruh dunia: Celcius (°C), Reamur (°R), Fahrenheit (°F), dan Kelvin (K). Titik tetap bawah (titik beku air) untuk Celcius adalah 0°C, Reamur 0°R, Fahrenheit 32°F, dan Kelvin 273 K. Titik tetap atas (titik didih air) untuk Celcius adalah 100°C, Reamur 80°R, Fahrenheit 212°F, dan Kelvin 373 K. Skala Kelvin ditetapkan sebagai Satuan Internasional (SI) karena skala Kelvin tidak memiliki nilai suhu negatif (Suhu 0 Kelvin disebut Nol Mutlak). Rumus perbandingan skalanya adalah C : R : (F-32) = 5 : 4 : 9.",
      "Salah satu akibat dari perubahan suhu adalah Pemuaian. Pemuaian adalah bertambahnya ukuran benda akibat kenaikan suhu. Pemuaian terjadi pada zat padat, zat cair, dan gas. Pada zat padat, pemuaian meliputi pemuaian panjang, luas, dan volume. Koefisien muai panjang adalah bilangan yang menunjukkan pertambahan panjang suatu benda jika suhunya naik 1°C.",
      "Prinsip pemuaian ini diterapkan secara luas dalam teknologi. Bimetal adalah dua keping logam yang memiliki koefisien muai panjang berbeda yang dikeling (dilas) menjadi satu. Jika bimetal dipanaskan, ia akan melengkung ke arah logam yang koefisien muainya LEBIH KECIL. Jika didinginkan, ia melengkung ke arah logam yang koefisien muainya lebih besar. Bimetal banyak digunakan sebagai sensor suhu pada setrika listrik otomatis, alarm kebakaran, dan termometer bimetal.",
      "Penerapan pemuaian lainnya dalam kehidupan sehari-hari meliputi: pemberian celah pada sambungan rel kereta api agar rel tidak melengkung saat memuai di siang hari, pemasangan kaca jendela yang dibuat sedikit longgar dari bingkainya agar kaca tidak pecah saat memuai, dan celah pada jembatan besi. Zat cair dan gas juga memuai jika dipanaskan, bahkan gas memuai jauh lebih besar dibandingkan zat padat dan cair (seperti pada fenomena balon udara yang mengembang saat dipanaskan)."
    ],
    aiKeywords: ["Termometer", "Raksa", "Alkohol", "Kelvin", "Pemuaian", "Koefisien muai panjang", "Bimetal", "melengkung"],
    aiSentences: [
      "Skala Kelvin ditetapkan sebagai Satuan Internasional (SI) karena skala Kelvin tidak memiliki nilai suhu negatif",
      "Rumus perbandingan skalanya adalah C : R : (F-32) = 5 : 4 : 9.",
      "Jika bimetal dipanaskan, ia akan melengkung ke arah logam yang koefisien muainya LEBIH KECIL."
    ],
    clownRiddle: "Teka-teki Badut: Aku tidak berwarna dan suka membasahi tempat aku bersandar, namun jika suhu turun sangat drastis di kutub es, aku pahlawan yang tidak akan membeku. Aku bukan raksa. Siapakah aku? (Jawaban: Cairan Termometer Alkohol!)",
    knightMotiv: "Pertahankan ketenanganmu seperti suhu mutlak Kelvin, di mana tidak ada ruang untuk energi negatif yang bisa meruntuhkanmu ke bawah nol!",
    quests: [
      { 
        q: "Mengapa punggung tangan tidak dapat digunakan sebagai alat pengukur suhu yang baku di laboratorium?", 
        options: ["Karena tangan tidak memiliki saraf peraba", "Karena hasil pengukuran tangan subjektif dan tidak memiliki skala angka pasti", "Karena suhu tangan selalu 0 derajat", "Karena tangan menyerap semua kalor"], 
        ans: "Karena hasil pengukuran tangan subjektif dan tidak memiliki skala angka pasti", dmg: 1, xp: 20, reward: 20, exp: "Tanganmu merasakan suhu berdasarkan memori tubuh sebelumnya (subjektif), dan tentu saja tidak bisa memunculkan angka akurat seperti termometer.",
        wrongExp: { "Karena tangan tidak memiliki saraf peraba": "Justru karena tangan kita punya saraf, makanya kita bisa merasa panas. Tapi saraf tidak bisa menghitung angka derajat (tidak baku).", "Karena suhu tangan selalu 0 derajat": "Suhu tubuh manusi hidup tidak mungkin 0 derajat Celcius (beku).", "Karena tangan menyerap semua kalor": "Tangan kita bereaksi pada kalor, tapi alasan kita pakai termometer kaca di laboratorium adalah masalah angka ukur." }
      },
      { 
        q: "Cairan pengisi tabung termometer yang paling umum digunakan karena memuai sangat teratur dan tidak membasahi dinding kaca adalah?", 
        options: ["Air Murni", "Minyak Kelapa", "Raksa", "Sirup"], 
        ans: "Raksa", dmg: 1, xp: 25, reward: 25, exp: "Raksa adalah logam berwujud cair. Warnanya yang mengkilap dan tidak menempel di kaca membuatnya sangat sempurna untuk membaca skala.",
        wrongExp: { "Air Murni": "Air biasa pemuaiannya tidak konstan di suhu rendah (anomali air) dan akan membasahi kaca (blur).", "Minyak Kelapa": "Minyak terlalu lengket dan beku di suhu sejuk.", "Sirup": "Sirup lengket dan membasahi kaca termometer." }
      },
      { 
        q: "Skala Suhu yang ditetapkan sebagai Satuan Internasional (SI) karena mengukur suhu berdasarkan pergerakan mutlak partikel dan tidak memiliki angka negatif adalah?", 
        options: ["Celcius", "Fahrenheit", "Reamur", "Kelvin"], 
        ans: "Kelvin", dmg: 1, xp: 25, reward: 25, exp: "0 Kelvin (Nol Mutlak) adalah suhu di mana seluruh partikel alam semesta benar-benar berhenti bergerak secara absolut.",
        wrongExp: { "Celcius": "Celcius punya suhu negatif (-20°C di kutub es). SI mencari skala murni universal tanpa nilai minus.", "Fahrenheit": "Fahrenheit punya skala negatif dan angkanya sangat berantakan (titik beku 32°).", "Reamur": "Reamur jarang dipakai lagi dan masih punya angka di bawah 0°." }
      },
      { 
        q: "Titik beku air murni pada skala Celcius adalah 0°C. Berapakah titik beku air pada skala Fahrenheit?", 
        options: ["0°F", "32°F", "212°F", "273°F"], 
        ans: "32°F", dmg: 1, xp: 30, reward: 35, exp: "Skala Fahrenheit menetapkan titik beku air di angka 32°F dan titik didih di 212°F.",
        wrongExp: { "0°F": "0°Fahrenheit itu lebih dingin dari suhu beku air (air membeku di angka 32 Fahrenheit).", "212°F": "212°F adalah titik DIDIH air pada skala Fahrenheit.", "273°F": "273 itu adalah titik beku pada skala KELVIN, bukan Fahrenheit." }
      },
      { 
        q: "Peristiwa bertambah besar dan panjangnya ukuran suatu benda (seperti kabel listrik memanjang) akibat menerima energi panas disebut peristiwa?", 
        options: ["Penyusutan", "Kondensasi", "Pemuaian", "Isolasi"], 
        ans: "Pemuaian", dmg: 1, xp: 20, reward: 20, exp: "Suhu panas memberikan energi pada partikel benda untuk saling mendorong menjauh, sehingga benda tampak memanjang/membesar (memuai).",
        wrongExp: { "Penyusutan": "Menyusut/memendek terjadi ketika kabel logam berada di malam hari yang DINGIN.", "Kondensasi": "Kondensasi itu pengembunan air (gas jadi cair).", "Isolasi": "Isolasi berarti menahan panas/listrik keluar." }
      },
      { 
        q: "Celah ruang kosong yang sengaja dibuat pada sambungan rel kereta api baja bertujuan untuk?", 
        options: ["Menghemat biaya pembangunan rel baja", "Meredam suara roda kereta yang bising", "Memberikan ruang agar rel tidak melengkung saat memuai di siang hari", "Agar roda kereta bisa berbelok dengan mudah"], 
        ans: "Memberikan ruang agar rel tidak melengkung saat memuai di siang hari", dmg: 1, xp: 25, reward: 25, exp: "Tanpa celah kosong ini, rel baja yang memuai akan bertabrakan satu sama lain dan melengkung hancur.",
        wrongExp: { "Menghemat biaya pembangunan rel baja": "Sains dan arsitektur lebih mementingkan keselamatan fisik dibanding irit potongan baja.", "Meredam suara roda kereta yang bising": "Justru celah renggang membuat bunyi 'jedug-jedug' roda kereta.", "Agar roda kereta bisa berbelok dengan mudah": "Lengkungan dan sendi rel-lah yang mengatur belok, bukan celah sempit." }
      },
      { 
        q: "Kaca jendela rumah sengaja dipasang agak longgar pada bingkai kayunya. Apa alasan utama dari teknik pemasangan ini?", 
        options: ["Agar kaca mudah dilepas untuk dicuci", "Untuk memberikan ruang pemuaian kaca di siang hari sehingga kaca tidak pecah ditekan bingkai", "Agar angin bisa masuk sedikit ke dalam rumah", "Agar kaca bisa memuai menyusut menjadi plastik"], 
        ans: "Untuk memberikan ruang pemuaian kaca di siang hari sehingga kaca tidak pecah ditekan bingkai", dmg: 1, xp: 30, reward: 35, exp: "Sama seperti rel, kaca butuh ruang tambahan saat memuai di terik siang agar tidak retak tergencet oleh bingkai kayu.",
        wrongExp: { "Agar kaca mudah dilepas untuk dicuci": "Jika terlalu longgar tentu kaca akan lepas setiap ditiup angin.", "Agar angin bisa masuk sedikit ke dalam rumah": "Bukan untuk angin, tapi karena hukum Fisika tentang pemuaian benda saat ditimpa panas.", "Agar kaca bisa memuai menyusut menjadi plastik": "Kaca keras tidak akan memuai menjadi plastik lembut." }
      },
      { 
        q: "Sensor Bimetal terdiri dari dua logam berbeda yang dilas. Saat bimetal dipanaskan, yang akan terjadi adalah bimetal melengkung ke arah logam yang...", 
        options: ["Koefisien muai panjangnya LEBIH BESAR", "Koefisien muai panjangnya LEBIH KECIL", "Ukurannya lebih tebal", "Ukurannya lebih berat dan gelap"], 
        ans: "Koefisien muai panjangnya LEBIH KECIL", dmg: 1, xp: 40, reward: 40, exp: "Logam dengan koefisien besar akan memanjang lebih cepat dan mendesak logam yang lebih pendek (kecil), sehingga bimetal melengkung ke arah yang kecil.",
        wrongExp: { "Koefisien muai panjangnya LEBIH BESAR": "Logam yang memuai besar akan tumbuh sangat panjang, sehingga mendesak temannya dan lengkungan otomatis mengarah ke logam yang 'mengalah/memendek' (KECIL).", "Ukurannya lebih tebal": "Ketebalan tidak jadi soal di sensor bimetal lembaran tipis. Yang jadi soal daya regangnya.", "Ukurannya lebih berat dan gelap": "Bukan warna. Tapi koefisien angka pemuaian panjangnya." }
      },
      { 
        q: "Pecahnya gelas kaca kristal tebal saat tiba-tiba dituangi air mendidih secara paksa disebabkan oleh?", 
        options: ["Pemuaian udara tertahan di dalam gelas", "Pemuaian yang tidak merata antara bagian dalam dan luar kaca", "Air mendidih melarutkan material kaca", "Massa jenis kaca bertambah secara eksponensial"], 
        ans: "Pemuaian yang tidak merata antara bagian dalam dan luar kaca", dmg: 1, xp: 30, reward: 35, exp: "Bagian dalam gelas sudah memuai duluan karena tersiram air panas, sedangkan luar gelas masih dingin menyusut. Tarikan ini memecahkan kaca.",
        wrongExp: { "Pemuaian udara tertahan di dalam gelas": "Gelas yang retak dari bodinya, bukan karena gas dari atas meledak.", "Air mendidih melarutkan material kaca": "Air tidak bisa melarutkan kaca keras (hanya asam kuat bisa).", "Massa jenis kaca bertambah secara eksponensial": "Berat benda tidak bertambah, justru tarikan tidak merata antar kaca membelahnya." }
      }
    ],
    bossName: "Naga Bimetal Es-Api",
    bossEmoji: "🐉",
    bossWarning: "Es mencair dan lava membeku seketika. Seekor naga bermata dua elemen menembus dinding kawah, memicu 4 serangan fluktuasi suhu yang akan membakar kewarasanmu!",
    bossQuests: [
      { 
        q: "[SOAL BOS 1/4] Naga mengeluarkan api dengan suhu 50°C. Untuk menangkisnya, senjatamu butuh sandi skala Fahrenheit (°F). Gunakan rumus alkimia C : (F-32) = 5 : 9. Berapakah suhu 50°C dalam Fahrenheit?", 
        options: ["90°F", "100°F", "122°F", "150°F"], 
        ans: "122°F", dmg: 1, xp: 50, reward: 50, exp: "(50 / 5) * 9 = 90. Lalu 90 + 32 = 122°F. Sandimu 122°F!",
        wrongExp: { "90°F": "Kamu hanya mengalikan (50/5)*9 = 90. Kamu lupa menjumlahkannya kembali dengan titik bawah Fahrenheit (ditambah 32).", "100°F": "Salah menghitung perbandingan. Coba hitung lagi (50/5) x 9, dan hasilnya tambahkan 32.", "150°F": "Angkanya terlalu tinggi kawan." } 
      },
      { 
        q: "[SOAL BOS 2/4] Bimetal naga terbuat dari Tembaga (koefisien muai 0.000017) dan Besi (0.000012). Jika naga menembakkan nafas ES (Mendinginkan bimetal tersebut), ke arah logam manakah bimetal itu akan melengkung menyusut?", 
        options: ["Ke arah Tembaga (karena menyusut lebih cepat)", "Ke arah Besi (karena besi memuai di suhu dingin)", "Tidak melengkung", "Hancur lebur"], 
        ans: "Ke arah Tembaga (karena menyusut lebih cepat)", dmg: 1, xp: 60, reward: 60, exp: "Hukum terbalik! Saat dipanaskan, bimetal melengkung ke koefisien kecil. Namun saat Didinginkan, logam berkoefisien besar (Tembaga) akan menyusut lebih pendek, sehingga bimetal melengkung ke arahnya.",
        wrongExp: { "Ke arah Besi (karena besi memuai di suhu dingin)": "Logam tidak memuai di suhu dingin, ia menyusut! Dan besi koefisiennya LEBIH KECIL.", "Tidak melengkung": "Perbedaan koefisien pasti akan selalu memicu lengkungan tarikan paksa.", "Hancur lebur": "Bimetal akan tetap lentur mengikuti arus pergerakan logam." } 
      },
      { 
        q: "[SOAL BOS 3/4] Sebuah balon naga kempis dan diletakkan di mulut botol. Saat botol itu direndam dalam mangkuk berisi air mendidih, balon tiba-tiba tegak mengembang. Secara fisika, mengapa hal ini terjadi?", 
        options: ["Air mendidih masuk ke dalam balon", "Udara (gas) di dalam botol memuai karena panas lalu mendesak balon", "Karet balon memuai terkena kaca", "Sihir air menolak gaya gravitasi"], 
        ans: "Udara (gas) di dalam botol memuai karena panas lalu mendesak balon", dmg: 1, xp: 70, reward: 70, exp: "Gas sangat sensitif terhadap panas. Udara di dalam botol menyerap panas, memuai volumenya, lalu naik meniup balon dari dalam.",
        wrongExp: { "Air mendidih masuk ke dalam balon": "Air berada di Laci mangkuk luar, botol itu isinya kosong (udara).", "Karet balon memuai terkena kaca": "Kalau karetnya memuai, dia cuma tambah tipis, bukan menggelembung berisi angin. Angin dari mana?", "Sihir air menolak gaya gravitasi": "Sains menolak takhayul magis rendahan!" } 
      },
      { 
        q: "[SOAL BOS 4/4] Jika suhu Naga Es mencapai 273 Kelvin, berapakah suhunya jika dikonversikan ke skala Celcius yang kita gunakan?", 
        options: ["-273°C", "0°C", "100°C", "273°C"], 
        ans: "0°C", dmg: 1, xp: 80, reward: 120, exp: "Rumus Kelvin: K = C + 273. Jadi jika suhunya 273 K, maka dalam Celcius adalah 273 - 273 = 0°C (Suhu titik beku air mutlak).",
        wrongExp: { "-273°C": "Kamu menguranginya 2 kali. Ingat titik leleh es dalam Celcius adalah batas nol derajat mutlak es.", "100°C": "Ini suhu air mendidih. 273 Kelvin itu sangat dingin lho.", "273°C": "Kelvin (K) dikurangi 273, bukan disamakan angkanya. 273 - 273 = ?" } 
      }
    ]
  },
  {
    level: 5,
    dungeonTheme: "magma",
    dungeonName: "Kerak Tanah Kalor",
    scrollName: "Bab 5: Kalor dan Perpindahannya",
    content: [
      "Kalor bukanlah suhu. Suhu adalah derajat panas, sementara Kalor adalah bentuk energi panas yang mengalir atau berpindah dari benda bersuhu tinggi menuju benda bersuhu rendah. Satuan Internasional (SI) untuk kalor adalah Joule (J). Dalam bidang nutrisi dan alkimia makanan, sering juga digunakan satuan Kalori. 1 Kalori adalah jumlah energi panas yang dibutuhkan untuk menaikkan suhu 1 gram air sebesar 1°C. Ingatlah konversi ini: 1 Kalori = 4,184 Joule.",
      "Jumlah kalor (Q) yang diserap untuk menaikkan suhu suatu benda atau yang dilepaskan untuk menurunkan suhunya, bergantung pada tiga faktor utama: Massa benda (m), Kalor Jenis zat (c), dan Perubahan Suhu (ΔT). Secara matematis, rumus ini ditulis sebagai: Q = m × c × ΔT. Kalor Jenis adalah banyaknya kalor yang dibutuhkan untuk menaikkan suhu 1 kg zat sebesar 1°C. Semakin besar kalor jenis benda, semakin lambat ia menyerap dan melepaskan panas (contohnya air).",
      "Perubahan wujud zat juga melibatkan kalor tanpa mengubah suhunya, ini disebut Kalor Laten (Q = m × L). Ketika air mendidih pada suhu 100°C, suhunya tidak akan naik lagi meskipun terus dipanaskan, karena kalor yang diberikan diserap sepenuhnya untuk merusak ikatan partikel air menjadi gas.",
      "Asas Black adalah hukum kekekalan energi panas yang menyatakan: \"Jika dua benda yang berbeda suhunya dicampurkan, benda yang bersuhu lebih tinggi akan melepaskan kalor, dan benda yang bersuhu lebih rendah akan menerima kalor, sehingga jumlah kalor yang dilepas sama dengan jumlah kalor yang diterima (Q lepas = Q terima).\"",
      "Kalor dapat berpindah dengan tiga cara ajaib. Pertama, KONDUKSI: perpindahan kalor melalui zat perantara padat tanpa disertai perpindahan partikel-partikel zat tersebut. Contohnya ujung sendok logam akan terasa panas saat ujung lainnya dicelupkan ke air mendidih. Benda yang baik menghantarkan panas disebut Konduktor (besi, tembaga), yang buruk disebut Isolator (kayu, plastik).",
      "Kedua, KONVEKSI: perpindahan kalor melalui suatu zat cair atau gas yang disertai dengan perpindahan massa partikel zat tersebut akibat perbedaan massa jenis. Contohnya gerakan aliran air yang direbus naik-turun, asap cerobong pabrik yang membumbung, serta terjadinya angin darat (malam hari, udara laut lebih panas dan naik) dan angin laut (siang hari, udara darat lebih panas dan naik).",
      "Ketiga, RADIASI: perpindahan kalor dalam bentuk pancaran gelombang elektromagnetik yang sama sekali tidak membutuhkan medium atau zat perantara. Contoh paling agung adalah panas Matahari yang sampai ke bumi melalui ruang hampa angkasa, atau rasa hangat di tubuhmu saat berdiri di dekat api unggun. Permukaan benda yang berwarna hitam kusam adalah penyerap dan pemancar radiasi kalor yang paling baik, sedangkan benda berwarna putih mengkilap adalah pemantul radiasi yang baik."
    ],
    aiKeywords: ["Kalor", "Joule", "Kalori", "Q = m × c × ΔT", "Kalor Jenis", "Asas Black", "Konduksi", "Konveksi", "Radiasi", "hitam kusam"],
    aiSentences: [
      "Secara matematis, rumus ini ditulis sebagai: Q = m × c × ΔT.",
      "Asas Black menyatakan: jumlah kalor yang dilepas sama dengan jumlah kalor yang diterima (Q lepas = Q terima).",
      "Permukaan benda yang berwarna hitam kusam adalah penyerap dan pemancar radiasi kalor yang paling baik"
    ],
    clownRiddle: "Teka-teki Badut: Aku bisa merambat pada paku besi tanpa memindahkan besinya, aku bisa mengalir di air dengan membawanya menari ke atas, dan aku bisa melesat dari matahari tanpa bantuan jembatan apa pun. Siapakah aku? (Jawaban: Energi Kalor!)",
    knightMotiv: "Ingatlah Asas Black di pertempuran ini! Keseimbangan adalah kunci. Apa energi yang kau lepaskan akan seimbang dengan apa yang semesta serap!",
    quests: [
      { 
        q: "Bentuk energi panas yang secara alami mengalir dari benda bersuhu lebih tinggi menuju benda bersuhu lebih rendah disebut dengan?", 
        options: ["Suhu", "Kalor", "Energi Mekanik", "Kapasitas Termal"], 
        ans: "Kalor", dmg: 1, xp: 20, reward: 20, exp: "Ingatlah! Suhu adalah ukuran panasnya, sedangkan Kalor adalah energi yang 'mengalir' mencari keseimbangan (pindah ke tempat dingin).",
        wrongExp: { "Suhu": "Suhu itu angka derajat panas di termometer, dia tidak bisa 'mengalir'.", "Energi Mekanik": "Energi mekanik itu berhubungan dengan posisi (ketinggian) dan kecepatan gerak suatu benda raksasa.", "Kapasitas Termal": "Itu adalah seberapa banyak benda bisa menampung panas, bukan 'alirannya'." }
      },
      { 
        q: "Satuan Internasional (SI) yang sah untuk mengukur besaran Kalor dalam sains fisika adalah?", 
        options: ["Celcius", "Newton", "Joule", "Watt"], 
        ans: "Joule", dmg: 1, xp: 25, reward: 25, exp: "Karena Kalor adalah salah satu bentuk energi, maka satuannya sama dengan energi lain, yaitu Joule (J).",
        wrongExp: { "Celcius": "Celcius satuan suhu, bukan satuan Kalor.", "Newton": "Newton itu satuan Gaya dorong/tarik. (F=ma).", "Watt": "Watt adalah satuan 'Daya' listrik, seberapa cepat energi terpakai." }
      },
      { 
        q: "Pernyataan hukum alam yang berbunyi 'Jumlah kalor yang dilepaskan oleh benda bersuhu tinggi sama dengan jumlah kalor yang diserap oleh benda bersuhu rendah' dikenal sebagai?", 
        options: ["Hukum Termodinamika Newton", "Hukum Kekekalan Massa", "Asas Black", "Hukum Pascal"], 
        ans: "Asas Black", dmg: 1, xp: 30, reward: 30, exp: "Asas Black (oleh Joseph Black) mengatur keseimbangan campuran. Panas yang lepas = Panas yang diterima.",
        wrongExp: { "Hukum Termodinamika Newton": "Hukum Termodinamika itu ada, tapi kalimat ini spesifik ciptaan bapak Joseph Black.", "Hukum Kekekalan Massa": "Kekekalan Massa (Lavoisier) berbunyi bahwa berat benda sebelum/sesudah dibakar itu sama. Ini soal kalor.", "Hukum Pascal": "Hukum Pascal bicara tentang cairan di pompa hidrolik/cuci mobil." }
      },
      { 
        q: "Perpindahan kalor melalui zat perantara padat, namun TIDAK disertai perpindahan partikel zatnya (seperti memegang gagang besi pada panci panas) dinamakan?", 
        options: ["Radiasi", "Konduksi", "Konveksi", "Isolasi"], 
        ans: "Konduksi", dmg: 1, xp: 25, reward: 30, exp: "Konduksi terjadi pada benda padat (besi/tembaga). Panas merambat menembus material tanpa memindahkan material itu sendiri.",
        wrongExp: { "Radiasi": "Radiasi tanpa zat perantara (Cahaya matahari terbang menembus luar angkasa). Panci itu mediumnya tebal, bung.", "Konveksi": "Konveksi terjadi kalau fluida cairnya yang naik turun. Pegangan panci besi bukan air yang mengalir.", "Isolasi": "Isolasi itu artinya menolak rambat panas." }
      },
      { 
        q: "Material yang sangat baik dan cepat dalam menghantarkan kalor (seperti alumunium, besi, baja) dikategorikan sebagai?", 
        options: ["Isolator", "Semikonduktor", "Konduktor", "Transformator"], 
        ans: "Konduktor", dmg: 1, xp: 25, reward: 25, exp: "Konduktor adalah penghantar panas/listrik yang hebat. Lawannya adalah Isolator yang menahan panas (seperti kayu/plastik).",
        wrongExp: { "Isolator": "Isolator itu karet dan kayu (penahan panas). Pertanyaannya adalah benda yang menyerap panas super cepat.", "Semikonduktor": "Semikonduktor membatasi aliran di alat elektronik (chip/silikon).", "Transformator": "Ini trafo tiang listrik, alat untuk mengubah tegangan." }
      },
      { 
        q: "Perpindahan kalor pada zat fluida (cair dan gas) yang disertai dengan pergerakan massa partikel zatnya ke atas dan ke bawah disebut?", 
        options: ["Radiasi", "Induksi", "Konduksi", "Konveksi"], 
        ans: "Konveksi", dmg: 1, xp: 25, reward: 30, exp: "Konveksi butuh medium cair atau gas (seperti air direbus). Air yang panas akan naik ke atas, dan air dingin turun ke bawah menempati ruangnya.",
        wrongExp: { "Radiasi": "Radiasi cahaya terbang lewati angkasa kosong. Rebusan air butuh material air tebal.", "Induksi": "Induksi itu metode mengalirkan magnet tanpa saling sentuh.", "Konduksi": "Konduksi terjadi kalau bendanya logam kaku (besi padat). Air mengalir dinamis." }
      },
      { 
        q: "Fenomena alam berupa terjadinya angin darat di malam hari dan angin laut di siang hari merupakan bukti skala besar dari perpindahan kalor secara?", 
        options: ["Radiasi Termal", "Konveksi Fluida", "Konduksi Permukaan", "Pemuaian Linear"], 
        ans: "Konveksi Fluida", dmg: 1, xp: 30, reward: 35, exp: "Angin terjadi karena perbedaan massa jenis udara panas dan dingin yang saling bergerak naik dan turun di udara terbuka (Konveksi).",
        wrongExp: { "Radiasi Termal": "Mataharinya radiasi, tapi perpindahan udara/angin di langit bumi adalah perputaran masa gas yang nyata.", "Konduksi Permukaan": "Angin bukan logam kaku yang saling berdempet.", "Pemuaian Linear": "Pemuaian linear khusus mengukur kabel ditarik lurus. Angin itu fluida putar." }
      },
      { 
        q: "Fakta bahwa energi panas matahari dapat menghangatkan planet bumi meski harus melewati jutaan kilometer ruang hampa udara membuktikan bahwa kalor dapat berpindah secara?", 
        options: ["Radiasi", "Konveksi Aliran", "Konduksi Tali", "Transmisi"], 
        ans: "Radiasi", dmg: 1, xp: 25, reward: 30, exp: "Radiasi adalah satu-satunya bentuk perpindahan energi panas (via gelombang elektromagnetik) yang TIDAK membutuhkan perantara udara/zat.",
        wrongExp: { "Konveksi Aliran": "Ruang angkasa tidak punya aliran udara sama sekali (Hampa). Jadi tidak bisa dikonveksi.", "Konduksi Tali": "Bumi dan matahari tidak terikat rantai/tali padat besi.", "Transmisi": "Transmisi adalah memindahkan tenaga listrik/mesin mobil. Radiasi pancaran adalah kata yang pas." }
      },
      { 
        q: "Mengapa memakai baju tebal berwarna hitam di siang hari yang terik membuat tubuh terasa sangat panas?", 
        options: ["Karena warna hitam memantulkan semua cahaya matahari", "Karena warna hitam kusam adalah penyerap radiasi kalor yang sangat baik", "Karena warna hitam tidak memiliki celah konveksi", "Karena warna hitam mendinginkan tubuh secara konduksi"], 
        ans: "Karena warna hitam kusam adalah penyerap radiasi kalor yang sangat baik", dmg: 1, xp: 40, reward: 40, exp: "Warna hitam dan kusam sangat rakus dan menyerap hampir 100% radiasi panas di sekitarnya. Sebaliknya putih memantulkan panas.",
        wrongExp: { "Karena warna hitam memantulkan semua cahaya matahari": "Kebalikannya! Baju PUTIH cerah yang suka memantulkan radiasi (jadi baju putih dingin). Baju hitam penikmat panas yang rakus.", "Karena warna hitam tidak memiliki celah konveksi": "Warna tidak ada hubungannya dengan pori-pori/celah pakaian.", "Karena warna hitam mendinginkan tubuh secara konduksi": "Pakaian tebal mencegah konduksi, dan warna hitamnya menyerap radiasi terik matahari total dari luar." }
      }
    ],
    bossName: "Titan Inti Magma",
    bossEmoji: "🌋",
    bossWarning: "Lantai batuan meleleh merah. Golem raksasa yang terbuat dari magma cair bangkit, memancarkan gelombang radiasi termal mematikan. Dia meluncurkan 5 teka-teki panas beruntun!",
    bossQuests: [
      { 
        q: "[SOAL BOS 1/5] Untuk membekukan Titan, kau harus menembakkan sihir es pada 2 kg air murni suci. Kalor Jenis (c) air adalah 4.200 J/(kg°C). Sihirmu harus mampu menaikkan suhu air tersebut dari 10°C menjadi 60°C. Menggunakan Q = m × c × ΔT, berapakah Energi Kalor (Q) total yang dibutuhkan?", 
        options: ["42.000 Joule", "210.000 Joule", "420.000 Joule", "840.000 Joule"], 
        ans: "420.000 Joule", dmg: 1, xp: 60, reward: 80, exp: "Massa (m) = 2 kg. Kalor Jenis (c) = 4.200. ΔT (Perubahan suhu) = 60-10 = 50. Q = 2 × 4.200 × 50 = 420.000 Joule!",
        wrongExp: { "42.000 Joule": "Kamu salah mengalikan massa (2 kg).", "210.000 Joule": "Ini hasil kalau kamu tidak memakai berat murni air suci (Massa cuma 1). Massa airnya ada 2 kg, ayo hitung lagi 1 * 4200 * 50 = ? Lalu dikali 2.", "840.000 Joule": "Kamu mungkin mengalikan Suhu Total (60°), padahal rumusnya pake Perubahan/Selisih Suhu (60-10 = 50)." } 
      },
      { 
        q: "[SOAL BOS 2/5] Titan melempar bola besi pijar (suhu tinggi) ke dalam kolam es (suhu rendah). Sesuai Asas Black, jika kolam es tersebut menyerap 50.000 Joule kalor, berapa tepatnya energi yang dilepaskan oleh bola besi Titan?", 
        options: ["0 Joule", "25.000 Joule", "50.000 Joule", "100.000 Joule"], 
        ans: "50.000 Joule", dmg: 1, xp: 60, reward: 80, exp: "Asas Black Mutlak: Q Lepas = Q Terima. Jika air menerima 50.000 J, maka besi pasti melepaskan 50.000 J!",
        wrongExp: { "0 Joule": "Es nya menyerap panas. Tentu saja besinya juga melepas energi. Asas Black itu keseimbangan (Kalor yang dilepas = diterima).", "25.000 Joule": "Energinya tidak dibagi dua. (Q lepas MUTLAK = Q terima). Berapa yang diterima kolam es?", "100.000 Joule": "Kamu malah mengalikannya 2x lipat. Baca ulang aturan Asas Black: Keseimbangan Setara." } 
      },
      { 
        q: "[SOAL BOS 3/5] Titan memanggil angin kencang di atas lautan magmanya yang panas. Secara konveksi, udara panas di atas magma akan bergerak ke arah mana?", 
        options: ["Ke bawah, menekan magma", "Naik ke atas karena massa jenisnya lebih ringan", "Membeku di tempat", "Hilang menjadi radiasi hitam"], 
        ans: "Naik ke atas karena massa jenisnya lebih ringan", dmg: 1, xp: 60, reward: 80, exp: "Udara panas akan mengembang dan menjadi lebih ringan (massa jenis turun), sehingga dipaksa terangkat naik ke angkasa oleh udara dingin.",
        wrongExp: { "Ke bawah, menekan magma": "Hanya udara DINGIN dan berat yang turun ke bawah.", "Membeku di tempat": "Udara magma sangat melepuh. Hukum Fluida panas memaksa sesuatu memuai ringan dan mengambang kemana?", "Hilang menjadi radiasi hitam": "Kita membahas angin (pergerakan kumpulan massa udara Konveksi). Massa tidak bisa hilang tanpa jejak ajaib." } 
      },
      { 
        q: "[SOAL BOS 4/5] Pedangmu terbuat dari baja, jika disabetkan ke Titan, tanganmu akan ikut terbakar. Untuk mencegah konduksi panas dari pedang ke tanganmu, pegangan pedang harus dibungkus dengan bahan?", 
        options: ["Emas Murni", "Aluminium foil", "Kayu Keras (Isolator)", "Tembaga Hitam"], 
        ans: "Kayu Keras (Isolator)", dmg: 1, xp: 60, reward: 80, exp: "Kayu atau plastik adalah Isolator yang menahan laju kalor Konduksi, sangat sempurna untuk pegangan panci atau pedang naga.",
        wrongExp: { "Emas Murni": "Emas murni adalah KONDUKTOR Listrik/Panas yang sangat amat cepat. Tanganmu akan hangus seketika.", "Aluminium foil": "Aluminium foil gampang tembus panas. Bungkus pedangmu dengan pelindung panas hutan ini.", "Tembaga Hitam": "Tembaga (kabel) menghantarkan panas. Kita butuh sebuah benda yang tidak pernah bisa mengalirkan panas sama sekali." } 
      },
      { 
        q: "[SOAL BOS 5/5] Di titik puncak keputusasaan, air raksasa milik Titan mencapai 100°C dan mendidih membara. Anehnya, meskipun terus menerus menyerap panas magma, termometermu menunjukkan air itu tetap berada di suhu 100°C! Ke mana perginya energi panas magma itu?", 
        options: ["Panasnya dipantulkan kembali ke bumi", "Panasnya diserap sebagai Kalor Laten (Q=mL) untuk mengubah sepenuhnya air menjadi wujud Gas/Uap tanpa menaikkan suhu", "Sistem pengukuran rusak karena tekanan", "Titan menyerap kembali panasnya"], 
        ans: "Panasnya diserap sebagai Kalor Laten (Q=mL) untuk mengubah sepenuhnya air menjadi wujud Gas/Uap tanpa menaikkan suhu", dmg: 1, xp: 100, reward: 150, exp: "Titik didih takkan bisa dilewati selagi cairan belum habis. Energi dialihkan untuk merusak ikatan molekul cair menjadi gas (Kalor Laten/Uap).",
        wrongExp: { "Panasnya dipantulkan kembali ke bumi": "Air tidak memantulkan panas magma. Magma memberikan energi konstan.", "Sistem pengukuran rusak karena tekanan": "Termometermu terbuat dari Raksa super kuat. Kalau titik mendidih air sudah maksimal (100°), air tersebut harus BERUBAH wujud. Menjadi apa?", "Titan menyerap kembali panasnya": "Suhu Magma jauh di atas air, Titan melepas Kalor ke Air secara brutal." } 
      }
    ]
  },
  {
    level: 6,
    dungeonTheme: "cosmic",
    dungeonName: "Kuil Bintang Kehidupan",
    scrollName: "Bab 6: Energi dalam Sistem Kehidupan",
    content: [
      "Energi adalah kemampuan untuk melakukan usaha (kerja) atau melakukan suatu perubahan. Di alam semesta, berlaku Hukum Kekekalan Energi yang berbunyi: \"Energi tidak dapat diciptakan dan tidak dapat dimusnahkan, energi hanya dapat diubah dari satu bentuk ke bentuk energi yang lainnya.\"",
      "Ada berbagai bentuk energi. Energi Potensial adalah energi yang dimiliki suatu benda karena letak, posisi, atau kedudukannya dari permukaan bumi (seperti buah apel di atas pohon atau batu di tepi tebing). Energi Kinetik adalah energi yang dimiliki suatu benda yang sedang bergerak (seperti anak panah yang melesat). Gabungan antara Energi Potensial dan Kinetik disebut Energi Mekanik. Selain itu ada Energi Kimia (tersimpan dalam makanan, baterai, bensin) dan Energi Listrik.",
      "Sumber energi bagi makhluk hidup dan peradaban terbagi dua. Sumber Energi Tak Terbarukan adalah energi yang ketersediaannya terbatas dan suatu saat akan habis, পুষ্প bahan bakar fosil (minyak bumi, batu bara, gas alam). Sumber Energi Terbarukan adalah energi yang dapat diperbarui dan tak terbatas, seperti energi matahari, energi air (PLTA), energi angin, dan energi panas bumi (geotermal).",
      "Bagi manusia dan hewan, energi diperoleh dari makanan. Zat makanan yang berperan sebagai sumber energi kimia utama adalah Karbohidrat (nasi, gandum, kentang), Protein (daging, ikan, tempe) yang juga berfungsi pembangun sel tubuh, dan Lemak (mentega, susu) yang merupakan cadangan energi terbesar.",
      "Di dalam sel tubuh makhluk hidup, energi bertransformasi. Pada organisme autotrof (tumbuhan hijau), terjadi proses FOTOSINTESIS. Tumbuhan mengubah energi radiasi cahaya matahari menjadi energi kimia (glukosa). Klorofil di dalam organel Kloroplas menangkap cahaya matahari, kemudian mereaksikan Air (H2O) dari tanah dan Karbon Dioksida (CO2) dari udara, menghasilkan Glukosa (C6H12O6) sebagai energi dan melepaskan gas Oksigen (O2) ke udara.",
      "Sebaliknya, pada makhluk hidup heterotrof (manusia dan hewan), energi dari makanan dibebaskan melalui proses RESPIRASI SELULAR yang terjadi di dalam organel Mitokondria. Respirasi adalah proses pembakaran atau pemecahan sari-sari makanan (glukosa) dengan menggunakan oksigen (O2) yang kita hirup. Proses ini melepaskan energi siap pakai (ATP) yang digunakan untuk bergerak dan beraktivitas, sekaligus menghasilkan zat sisa berupa Karbon Dioksida (CO2) dan Uap Air (H2O) yang dikeluarkan saat kita menghembuskan napas. Kedua proses raksasa ini—Fotosintesis dan Respirasi—membentuk siklus energi kosmik yang menjaga keseimbangan alam semesta."
    ],
    aiKeywords: ["Hukum Kekekalan Energi", "Energi Potensial", "Energi Kinetik", "Karbohidrat", "Fotosintesis", "Klorofil", "Glukosa", "Oksigen", "Respirasi Selular", "Mitokondria"],
    aiSentences: [
      "Energi tidak dapat diciptakan dan tidak dapat dimusnahkan, energi hanya dapat diubah dari satu bentuk ke bentuk energi yang lainnya.",
      "Klorofil mereaksikan Air (H2O) dan Karbon Dioksida (CO2), menghasilkan Glukosa (C6H12O6) dan melepaskan gas Oksigen (O2).",
      "Respirasi pembakaran glukosa dengan oksigen terjadi di dalam organel Mitokondria"
    ],
    clownRiddle: "Teka-teki Badut: Aku tidak terlihat oleh mata, tapi aku bisa membuatmu berlari mengitari dungeon tanpa lelah. Aku bersembunyi dengan manis di dalam sebongkah kentang dan sepiring nasi. Siapakah aku? (Jawaban: Energi Kimia / Karbohidrat!)",
    knightMotiv: "Seperti Hukum Kekekalan Energi yang tak pernah musnah, tekadmu untuk belajar harus terus bertransformasi menjadi kekuatan yang nyata!",
    quests: [
      { 
        q: "Hukum kosmik yang menyatakan bahwa 'Energi sama sekali tidak dapat diciptakan atau dimusnahkan, tetapi hanya dapat diubah ke bentuk lain' disebut?", 
        options: ["Hukum Kekekalan Energi", "Hukum Termodinamika", "Hukum Gravitasi", "Asas Pemuaian Black"], 
        ans: "Hukum Kekekalan Energi", dmg: 1, xp: 25, reward: 25, exp: "Hukum ini sangat absolut di alam semesta. Listrik rumahmu berasal dari uap air panas yang memutar turbin (bentuknya terus berubah tanpa diciptakan).",
        wrongExp: { "Hukum Termodinamika": "Bukan ini nama umumnya, meski berhubungan dengan panas.", "Hukum Gravitasi": "Gravitasi bicara daya tarik massa Bumi.", "Asas Pemuaian Black": "Asas Black mengatur lepas dan terima kalor dalam sebuah Campuran, bukan kemusnahan." }
      },
      { 
        q: "Energi yang tersembunyi dan dimiliki oleh suatu benda semata-mata karena posisi atau ketinggiannya dari permukaan bumi (seperti buah di pohon) disebut?", 
        options: ["Energi Kinetik", "Energi Panas", "Energi Potensial", "Energi Kimia"], 
        ans: "Energi Potensial", dmg: 1, xp: 25, reward: 25, exp: "Potensial berarti terpendam. Semakin tinggi letak benda (dipengaruhi gravitasi), semakin besar potensi energi jatuhnya.",
        wrongExp: { "Energi Kinetik": "Benda di pohon masih diam. Energi Kinetik khusus untuk benda yang sudah BERGERAK cepat.", "Energi Panas": "Sebuah apel di pohon tidak memancarkan ledakan panas matahari.", "Energi Kimia": "Energi Kimia ada di dalam apelnya kalau kita MENGUNYAHNYA. Soal ini menanyakan karena posisi Ketinggiannya." }
      },
      { 
        q: "Energi yang tersimpan rapi di dalam molekul zat seperti pada makanan, bahan bakar fosil, dan baterai adalah contoh dari energi?", 
        options: ["Energi Mekanik", "Energi Kinetik", "Energi Listrik", "Energi Kimia"], 
        ans: "Energi Kimia", dmg: 1, xp: 25, reward: 25, exp: "Semua zat hidup (karbohidrat) dan bahan bakar menyimpan energi di dalam ikatan atom-molekulnya yang disebut Energi Kimia.",
        wrongExp: { "Energi Mekanik": "Energi mekanik untuk alat besar seperti engkol mesin berputar.", "Energi Kinetik": "Makanan diam tidak melesat menembus kaca. Ia mengendap di lambung.", "Energi Listrik": "Baterai memang akan diubah ke listrik, tapi bensin dan makanan menyimpan zat dasarnya dalam molekul apa?" }
      },
      { 
        q: "Zat makronutrien yang berfungsi sebagai sumber energi kimia utama yang cepat diproses tubuh, yang banyak terdapat pada beras dan gandum adalah?", 
        options: ["Protein Nabati", "Lemak Jenuh", "Karbohidrat", "Vitamin Kompleks"], 
        ans: "Karbohidrat", dmg: 1, xp: 25, reward: 25, exp: "Karbohidrat (gula/pati) langsung dipecah tubuh menjadi bahan bakar paling efisien untuk bergerak.",
        wrongExp: { "Protein Nabati": "Protein fokus menyembuhkan luka dan membangun otot badan (Tahu/Tempe).", "Lemak Jenuh": "Lemak (mentega) adalah energi lambat dan disimpan di perut. Karbohidrat lebih cepat diproses tubuh.", "Vitamin Kompleks": "Vitamin tidak memberi kalori yang besar untuk bergerak. Gandum dan gula adalah wujud umum dari molekul..." }
      },
      { 
        q: "Proses biokimia menakjubkan di mana tumbuhan hijau mengubah energi cahaya matahari menjadi energi kimia (glukosa) disebut?", 
        options: ["Respirasi Selular", "Pencernaan Mekanik", "Fotosintesis", "Ekskresi Vakuola"], 
        ans: "Fotosintesis", dmg: 1, xp: 30, reward: 30, exp: "Foto berarti cahaya, sintesis berarti membuat. Proses ini menciptakan cadangan makanan di daun tumbuhan hijau.",
        wrongExp: { "Respirasi Selular": "Respirasi itu proses kita (hewan/manusia) memecah makanan. Tumbuhan sedang MEMBUAT makannnya.", "Pencernaan Mekanik": "Pencernaan dengan mengunyah pakai gigi hewan. Tumbuhan kan ga punya gigi bung.", "Ekskresi Vakuola": "Ekskresi itu proses membuang kotoran. Ayo coba tebak kata ajaibnya. Ciri tumbuhan apa?" }
      },
      { 
        q: "Zat pigmen hijau daun pada tumbuhan yang berfungsi vital sebagai penangkap energi cahaya matahari yang dipancarkan adalah?", 
        options: ["Mitokondria", "Klorofil", "Vakuola Pusat", "Nukleus Sel"], 
        ans: "Klorofil", dmg: 1, xp: 30, reward: 30, exp: "Klorofil (zat hijau daun) berada di dalam organel Kloroplas. Ia adalah panel surya alami milik tumbuhan.",
        wrongExp: { "Mitokondria": "Mitokondria ada di sel hewan untuk pernapasan. Tumbuhan punya zat pembuat pigmen daun hijau.", "Vakuola Pusat": "Vakuola itu kantong raksasa penyimpan air pada sel tumbuhan. Bukan warnanya.", "Nukleus Sel": "Nukleus adalah otak DNA sel hidup. Yang menangkap matahari punya kata 'Klor' di depannya." }
      },
      { 
        q: "Bahan mentah alam semesta yang mutlak dibutuhkan oleh tumbuhan untuk mereaksikan fotosintesis adalah?", 
        options: ["Oksigen dan Glukosa", "Air dan Karbon Dioksida", "Nitrogen dan Partikel Tanah", "Karbohidrat dan Uap Air"], 
        ans: "Air dan Karbon Dioksida", dmg: 1, xp: 35, reward: 35, exp: "Air ditarik akar, Karbon Dioksida diserap daun dari udara. Keduanya direaksikan matahari menjadi makanan.",
        wrongExp: { "Oksigen dan Glukosa": "Itu adalah HASIL dari fotosintesis yang ditunggu oleh hewan, bukan bahan mentahnya.", "Nitrogen dan Partikel Tanah": "Memang butuh pupuk, tapi resep utama masakan cahayanya adalah Air (diambil akar) dan gas dari nafas manusia. Gas apakah itu?", "Karbohidrat dan Uap Air": "Tumbuhan sedang INGIN membuat karbohidrat gula, bukan memakannya lagi." }
      },
      { 
        q: "Proses pembebasan energi dari pemecahan glukosa menggunakan oksigen, yang terjadi di dalam organel Mitokondria sel disebut?", 
        options: ["Fotosintesis Gelap", "Respirasi Selular", "Pencernaan Inti", "Defekasi Ekstrasel"], 
        ans: "Respirasi Selular", dmg: 1, xp: 40, reward: 40, exp: "Respirasi Selular (Pernapasan Sel) adalah mesin jet tubuh kita. Menghirup oksigen untuk membakar glukosa hasil makan.",
        wrongExp: { "Fotosintesis Gelap": "Kamu hewan mamalia yang bernapas, tidak bisa berfotosintesis. Apa nama ilmiah 'Pernapasan' di skala sel?", "Pencernaan Inti": "Pencernaan mencacah jadi sari di perut. Saat sari masuk ke dalam sel mikroskopis (O2), namanya berubah.", "Defekasi Ekstrasel": "Defekasi artinya kamu pup keluar cairan ampas beracun." }
      },
      { 
        q: "Gas hasil pembuangan dari proses Respirasi Selular yang harus dikeluarkan dari tubuh saat kita menghembuskan napas adalah?", 
        options: ["Oksigen Murni (O2)", "Karbon Dioksida (CO2) dan Uap Air", "Nitrogen (N2)", "Helium (He)"], 
        ans: "Karbon Dioksida (CO2) dan Uap Air", dmg: 1, xp: 30, reward: 35, exp: "Sisa pembakaran Mitokondria sangat beracun dan harus dikeluarkan, yaitu H2O (uap air pernapasan) dan CO2 yang akan digunakan kembali oleh tumbuhan.",
        wrongExp: { "Oksigen Murni (O2)": "Kamu MENGHIRUP Oksigen Murni. Lalu sisa gas pabrik di sel tubuhmu apa namanya?", "Nitrogen (N2)": "Tubuh tidak menggunakan nitrogen murni dalam proses pernapasan sel untuk menghasilkan energi.", "Helium (He)": "Ini gas balon terbang. Cari uap embun dan gas sisa pembakaran yang ditiupkan mulutmu." }
      }
    ],
    bossName: "Cosmic Sun Eater",
    bossEmoji: "🌌",
    bossWarning: "Cahaya bintang-bintang di seluruh penjuru kuil tersedot lenyap... Sang Cosmic Sun Eater menelan keseimbangan energi galaksi! Ia menuntut jawaban mutlak dari 6 teka-teki rahasia alam semesta!",
    bossQuests: [
      { 
        q: "[SOAL BOS 1/6] Naga menyemburkan lautan api besar di dalam kubah kaca tertutup. Di dalamnya hanya terdapat pohon-pohon purba berdaun lebat dan cahaya matahari terik. Apa yang secara biokimia akan menyeimbangkan sistem di dalam kubah tersebut?", 
        options: ["Api memakan seluruh oksigen sehingga pohon purba mati karena tidak bisa bernapas.", "Api menghasilkan gas Karbon Dioksida (CO2). Pohon menyerap CO2 tersebut, memproduksi Oksigen secara besar-besaran lewat Fotosintesis.", "Oksigen di dalam kubah bertambah akibat tekanan api.", "Fotosintesis otomatis berhenti karena klorofil hangus."], 
        ans: "Api menghasilkan gas Karbon Dioksida (CO2). Pohon menyerap CO2 tersebut, memproduksi Oksigen secara besar-besaran lewat Fotosintesis.", dmg: 1, xp: 60, reward: 50, exp: "Keseimbangan Kosmik: Pembakaran api rakus membuang CO2. Fotosintesis tumbuhan menyerap CO2 itu untuk didaur ulang kembali menjadi Oksigen pelindung!",
        wrongExp: { "Api memakan seluruh oksigen sehingga pohon purba mati karena tidak bisa bernapas.": "Itu kalau tidak ada cahaya. Karena cahaya sangat terik, pohon punya kesempatan menggunakan sisa api untuk bertahan.", "Oksigen di dalam kubah bertambah akibat tekanan api.": "Api MENGHANCURKAN Oksigen (Reaksi pembakaran O2). Tumbuhan yang menghasilkan oksigen baru.", "Fotosintesis otomatis berhenti karena klorofil hangus.": "Asumsikan letaknya terpisah jauh. Reaksi gasnya yang harus dianalisis." } 
      },
      { 
        q: "[SOAL BOS 2/6] Kau memanah sang naga ke angkasa. Saat panahmu melesat terbang, perubahan wujud energi apa yang sesuai dengan Hukum Kekekalan Energi?", 
        options: ["Energi Mekanik pedang bertambah secara ajaib", "Energi Potensial panah yang membentang di busur berubah seketika menjadi Energi Kinetik saat panah meluncur", "Energi Kinetik hilang begitu saja ke hampa udara", "Energi Kimia panah berubah menjadi cahaya"], 
        ans: "Energi Potensial panah yang membentang di busur berubah seketika menjadi Energi Kinetik saat panah meluncur", dmg: 1, xp: 60, reward: 50, exp: "Panah diam yang terentang memiliki potensi dorongan tinggi (Energi Potensial Pegas). Begitu tali dilepas, energi itu berpindah 100% menjadi energi gerak cepat (Kinetik).",
        wrongExp: { "Energi Mekanik pedang bertambah secara ajaib": "Tidak ada pedang ajaib di soal ini. Pikirkan busur yang membentang menahan tekanan tali.", "Energi Kinetik hilang begitu saja ke hampa udara": "Sesuai hukum termodinamika mutlak: Energi tidak akan musnah, dia cuma pindah ke sasaran.", "Energi Kimia panah berubah menjadi cahaya": "Panah besi tidak menghasilkan reaksi kimia bersinar saat dilontarkan." } 
      },
      { 
        q: "[SOAL BOS 3/6] Di Mitokondria mana pun kau bersembunyi, kau tak bisa kabur dari Respirasi Selular. Hasil energi inti yang siap pakai yang dihasilkan dari Mitokondria dikenal oleh para ilmuwan sebagai?", 
        options: ["Garam Empedu", "Karbohidrat", "ATP (Adenosin Trifosfat)", "Monosakarida"], 
        ans: "ATP (Adenosin Trifosfat)", dmg: 1, xp: 60, reward: 60, exp: "ATP adalah koin mata uang energi dalam sel yang digunakan seketika saat kamu menggerakkan otot-otot di tubuhmu.",
        wrongExp: { "Garam Empedu": "Empedu itu pencerna lemak di usus.", "Karbohidrat": "Karbohidrat itu bahan mentah yang kamu makan. Selnya harus memecah itu jadi sesuatu yang jauh lebih sakti.", "Monosakarida": "Ini wujud gula terkecil yang masih butuh dipecah Mitokondria. Hasil uap energinya disebut A-T-?" } 
      },
      { 
        q: "[SOAL BOS 4/6] Naga itu terbang membawa batu raksasa tinggi di atas kepalamu. Saat batu itu belum dijatuhkan, energi apa yang tersimpan secara masif di dalamnya akibat gravitasi bumi?", 
        options: ["Energi Kinetik", "Energi Nuklir", "Energi Potensial (Gravitasi)", "Energi Gelombang Listrik"], 
        ans: "Energi Potensial (Gravitasi)", dmg: 1, xp: 60, reward: 60, exp: "Benda di ketinggian menyimpan Energi Potensial Gravitasi. Semakin tinggi dan berat objeknya, daya hancur ke bawahnya semakin mutlak!",
        wrongExp: { "Energi Kinetik": "Batu itu masih DIGENGGAM/belum bergerak ke arahmu, jadi nilainya nol. Kalau posisi tingginya tinggi, apa namanya?", "Energi Nuklir": "Bukan reaktor uranium. Ini batu biasa.", "Energi Gelombang Listrik": "Ini pertanyaan tentang jarak massa di angkasa menuju tanah, dipengaruhi efek Pak Newton." } 
      },
      { 
        q: "[SOAL BOS 5/6] Kau perlu berlari kabur dari ledakan Bintang! Namun stamina kakimu nyaris habis. Makronutrien apa dari bekal sakti-mu (Roti & Gandum) yang harus kau kunyah karena diserap tubuh paling efisien?", 
        options: ["Asam Lemak Jenuh", "Karbohidrat Gula", "Vitamin B", "Protein Ikan Laut"], 
        ans: "Karbohidrat Gula", dmg: 1, xp: 60, reward: 60, exp: "Karbohidrat adalah bahan bakar paling utama dan tercepat yang bisa dikonversi oleh mitokondria menjadi energi gerak.",
        wrongExp: { "Asam Lemak Jenuh": "Lemak (daging berlemak mentega) terlalu lambat dipecah saat kau butuh dorongan sprint secepat kilat.", "Vitamin B": "Vitamin penting, tapi dia tidak menyumbang Kalori langsung untuk berlari keras.", "Protein Ikan Laut": "Protein sangat lambat hancur. Kau akan lambat. Roti dan glukosa gandum adalah kunci letupan energi tercepat." } 
      },
      { 
        q: "[SOAL BOS 6/6] Jika seluruh tumbuhan di dunia dan di kuil ini binasa, rantai sistem kehidupan mana yang akan terputus mutlak membawa kepunahan bagi hewan dan manusia?", 
        options: ["Hewan dan manusia akan berevolusi menyerap cahaya secara autotrof.", "Tidak ada lagi konversi energi matahari menjadi makanan serta hilangnya produsen Oksigen dunia.", "Tidak ada yang bisa memakan daging karnivora buas.", "Bumi akan mengalami pendinginan ekstrim tanpa fotosintesis."], 
        ans: "Tidak ada lagi konversi energi matahari menjadi makanan serta hilangnya produsen Oksigen dunia.", dmg: 1, xp: 150, reward: 300, exp: "Tumbuhan (Autotrof) adalah Jembatan Kosmik satu-satunya yang menyambungkan energi matahari agar bisa dimakan & dihirup oksigennya oleh manusia dan hewan (Heterotrof)!",
        wrongExp: { "Hewan dan manusia akan berevolusi menyerap cahaya secara autotrof.": "Manusia secara genetis mustahil bisa menumbuhkan klorofil di paru-parunya. Kamu akan kelaparan.", "Tidak ada yang bisa memakan daging karnivora buas.": "Yang jadi masalah adalah yang di paling bawah rantai makanan. Mereka mati, semua di atasnya akan lenyap.", "Bumi akan mengalami pendinginan ekstrim tanpa fotosintesis.": "Matahari masih menyinari. Suhu bukan masalah, yang hilang adalah transfer Makanan Kosmik glukosa (Oksigen)." } 
      }
    ]
  }
];

// ==========================================
// TOKO ITEM & DATABASE KELAS RPG
// ==========================================
const SHOP_ITEMS = [
  { id: 'grimoire', name: 'Grimoire Catatan', price: 150, icon: '📔', desc: 'Mencatat 3 materi rahasia penting.', type: 'tool' },
  { id: 'apple', name: 'Apel Eden', price: 500, icon: '🍎', desc: 'Melenyapkan jawaban salah di kuis (1x).', type: 'consumable' },
  { id: 'potion_hp', name: 'Ramuan Hati', price: 150, icon: '💖', desc: 'Memulihkan 1 Hati Nyawa yang hilang.', type: 'consumable' },
  { id: 'shield', name: 'Perisai Aegis', price: 250, icon: '🛡️', desc: 'Melindungi dari 3x tebasan monster.', type: 'consumable' },
  { id: 'bracelet', name: 'Gelang Archimedes', price: 350, icon: '📿', desc: 'Memberi bonus koin acak (Equip).', type: 'equip' },
  { id: 'scroll_xp', name: 'Perkamen XP', price: 600, icon: '📜', desc: 'Meningkatkan 50 XP seketika (1x).', type: 'consumable' }
];

// RESEP LABORATORIUM ALKIMIA
const LAB_RECIPES = [
  { xpReq: 100, levelReq: 1, name: "Kalibrasi Massa", basePrice: 50, icon: "⚖️", desc: "Praktik Pengukuran Massa. Tambahkan beban hingga mencapai target mutlak 150g!" },
  { xpReq: 300, levelReq: 2, name: "Kultur Monera", basePrice: 80, icon: "🦠", desc: "Praktik Mikroskop. Putar makrometer untuk mendapatkan fokus perbesaran 40x!" },
  { xpReq: 600, levelReq: 3, name: "Distilasi Elixir", basePrice: 120, icon: "💧", desc: "Pemisahan Campuran. Panaskan larutan tepat di Titik Didih Alkohol (78°C)!" },
  { xpReq: 1000, levelReq: 4, name: "Bara Bimetal", basePrice: 160, icon: "🔥", desc: "Pemuaian Suhu. Berikan energi yang tepat agar bimetal melengkung ke arah Besi!" },
  { xpReq: 1500, levelReq: 5, name: "Prisma Radiasi", basePrice: 200, icon: "☄️", desc: "Asas Radiasi Kalor. Pilih permukaan pelapis kuali yang menyerap kalor paling baik!" },
  { xpReq: 2000, levelReq: 6, name: "Sintesis ATP", basePrice: 300, icon: "🌟", desc: "Respirasi Selular. Racik 2 molekul utama yang dibutuhkan oleh Mitokondria!" },
];

const CLASSES = {
  archer: { id: 'archer', name: 'Pemanah', icon: '🏹', s1: 'Mata Elang (Highlight Kata)', s2: 'Panah Tepat (Auto Benar)' },
  mage: { id: 'mage', name: 'Penyihir', icon: '🧙‍♀️', s1: 'Iluminasi (Sorot Kalimat Utama)', s2: 'Sihir Hapus (50:50 Jawaban)' },
  knight: { id: 'knight', name: 'Kesatria', icon: '⚔️', s1: 'Aura Semangat (Motivasi)', s2: 'Tebasan Pedang (Hapus 1 Salah)' },
  clown: { id: 'clown', name: 'Badut', icon: '🤡', s1: 'Lelucon Teka-Teki Relevan', s2: 'Tomat Getar (Hint Jawaban)' }
};

// ==========================================
// KUMPULAN KOMPONEN UI & TOOLS
// ==========================================
const Toast = ({ message, type, onClose }: { message: string, type: 'error'|'warn'|'info'|'success', onClose: () => void }) => {
  useEffect(() => { const timer = setTimeout(onClose, type === 'error' ? 5000 : 3500); return () => clearTimeout(timer); }, [onClose, type]);
  
  let colors = 'bg-emerald-100 border-emerald-500 text-emerald-900';
  if(type === 'error') colors = 'bg-rose-100 border-rose-500 text-rose-900';
  if(type === 'warn') colors = 'bg-amber-100 border-amber-500 text-amber-900';
  if(type === 'info') colors = 'bg-sky-100 border-sky-500 text-sky-900';

  return (
    <div className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-4 border-4 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.2)] animate-slide-up font-bold text-xs md:text-sm text-center ${colors} tracking-wide max-w-[90%] md:max-w-xl font-sans`} style={{ textShadow: 'none' }}>
      {message}
    </div>
  );
};

const Calculator = ({ onClose }: { onClose: () => void }) => {
  const [input, setInput] = useState("");
  const handleClick = (val: string) => {
    if (val === '=') { 
        try { 
            const result = new Function('return ' + input)();
            setInput(String(result)); 
        } catch { 
            setInput("Error"); 
        } 
    }
    else if (val === 'C') { setInput(""); }
    else { setInput(prev => (prev === "Error" ? val : prev + val)); }
  };
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#fffbeb] border-4 border-[#b45309] p-5 rounded-3xl shadow-[0_15px_30px_rgba(0,0,0,0.3)] flex flex-col gap-3 w-64 font-mono transition-transform hover:scale-105 animate-slide-up">
      <div className="flex justify-between items-center mb-1">
        <span className="text-[#b45309] text-xs font-bold font-sans uppercase tracking-wider">🧮 Kalkulator</span>
        <button onClick={onClose} className="text-red-500 font-black hover:text-red-600 text-xl transition-colors">×</button>
      </div>
      <div className="bg-[#e2e8f0] text-slate-900 p-4 text-right text-2xl font-black rounded-xl border-inset border-4 border-slate-400 overflow-hidden h-14 shadow-inner">{input || "0"}</div>
      <div className="grid grid-cols-4 gap-2 mt-2">
        {['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'].map(btn => (
          <button key={btn} onClick={() => handleClick(btn)} className="bg-[#f59e0b] text-[#451a03] p-3 border-b-4 border-[#b45309] hover:bg-[#fbbf24] active:translate-y-1 active:border-b-0 font-black text-xl rounded-xl shadow-sm transition-all">{btn}</button>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// ENGINE UTAMA REACT
// ==========================================
export default function ScienceDungeonChronicle() {
  // STATE: Pemain
  const [playerName, setPlayerName] = useState('');
  const [playerClass, setPlayerClass] = useState('');
  const [coins, setCoins] = useState(0);
  
  // PERUBAHAN HP: Menggunakan sistem 3 Hati
  const maxHp = 3;
  const [hp, setHp] = useState(3);
  
  const [xp, setXp] = useState(0);
  const [inventory, setInventory] = useState<string[]>([]);
  const [equipped, setEquipped] = useState<string[]>([]);
  const [craftedItems, setCraftedItems] = useState<{id: string, name: string, price: number, icon: string}[]>([]);
  
  // STATE: Modals & Buffs
  const [shieldCharges, setShieldCharges] = useState(0);
  const [grimoireNotes, setGrimoireNotes] = useState<string[]>([]);
  const [showGrimoire, setShowGrimoire] = useState(false);
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [showFleeConfirm, setShowFleeConfirm] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false); 
  const [showResetConfirm, setShowResetConfirm] = useState(false); 
  
  // STATE: Progresi Game & Penyimpanan
  const [maxLevelUnlocked, setMaxLevelUnlocked] = useState(1);
  const [level, setLevel] = useState(1); 
  const [skill2Uses, setSkill2Uses] = useState(3); 
  const [readChapters, setReadChapters] = useState<number[]>([]); 
  const [screen, setScreen] = useState<'start'|'guild'|'learn'|'dungeon'|'shop'|'lab'|'gameover'>('start');
  const [hasSave, setHasSave] = useState(false);

  const [readStartTime, setReadStartTime] = useState<number>(0);
  const [toast, setToast] = useState<{msg: string, type: 'error'|'warn'|'info'|'success'} | null>(null);
  const [showCalc, setShowCalc] = useState(false);

  const [materiSkillActive, setMateriSkillActive] = useState(false);
  const [showKnightAura, setShowKnightAura] = useState(false);
  const [showClownJoke, setShowClownJoke] = useState(false);

  const [dungeonPhase, setDungeonPhase] = useState<'normal'|'warning'|'boss'|'cleared'>('normal');
  const [qIndex, setQIndex] = useState(0);
  const [bossQIndex, setBossQIndex] = useState(0); 
  const [eliminated, setEliminated] = useState<string[]>([]);
  const [shaking, setShaking] = useState('');
  const [isAnswering, setIsAnswering] = useState(false); 
  const [feedback, setFeedback] = useState<{msg: string, isCorrect: boolean, exp: string} | null>(null);
  
  const [labPhase, setLabPhase] = useState<'idle'|'minigame'|'success'|'failed'>('idle');
  const [activeRecipe, setActiveRecipe] = useState<any>(null);
  const [labMgState, setLabMgState] = useState<any>({});

  // ----------------------------------------------------
  // LOGIKA AUDIO BGM OTOMATIS (MUTE & PENGGANTI TRACK)
  // ----------------------------------------------------
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('scienceDungeonSave');
    if (savedData) setHasSave(true);
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    let track = "";
    if (screen === 'start') track = "/audio/bgm-start.mp3";
    else if (screen === 'guild') track = "/audio/bgm-guild.mp3";
    else if (screen === 'shop') track = "/audio/bgm-shop.mp3";
    else if (screen === 'lab') track = "/audio/bgm-lab.mp3";
    else if (screen === 'gameover') track = "/audio/bgm-gameover.mp3";
    else if (screen === 'dungeon') {
      if (dungeonPhase === 'boss' || dungeonPhase === 'warning') track = "/audio/bgm-boss.mp3";
      else if (dungeonPhase === 'cleared') track = "/audio/bgm-guild.mp3";
      else track = "/audio/bgm-dungeon-normal.mp3";
    }

    const currentSrc = audioRef.current.getAttribute('src') || "";
    if (track && currentSrc !== track) {
      audioRef.current.src = track;
      audioRef.current.volume = 0.3; 
      if (!isMuted) {
        audioRef.current.play().catch(e => console.log("Menunggu interaksi awal pemain untuk memutar lagu..."));
      }
    }
  }, [screen, dungeonPhase, isMuted]);

  const toggleMute = () => {
    playSfx('blip');
    if (isMuted) {
      setIsMuted(false);
      audioRef.current?.play().catch(e => console.log(e));
    } else {
      setIsMuted(true);
      audioRef.current?.pause();
    }
  };

  useEffect(() => {
    const handleContext = (e: MouseEvent) => {
      if (screen === 'dungeon') { e.preventDefault(); showNotification("Sihir Pengawas: Dilarang menyalin rahasia ini!", 'warn'); }
    };
    document.addEventListener('contextmenu', handleContext);
    return () => document.removeEventListener('contextmenu', handleContext);
  }, [screen]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && screen === 'dungeon' && dungeonPhase !== 'cleared' && !showFleeConfirm && !feedback) {
        playSfx('error');
        setToast({ msg: "SIHIR PENGAWAS: Kau mencari jawaban di dunia lain! (-1 Hati Nyawa)", type: 'error' });
        setHp(prev => {
          const newHp = Math.max(0, prev - 1);
          if(newHp === 0) { setTimeout(() => setScreen('gameover'), 1500); }
          return newHp;
        });
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [screen, dungeonPhase, showFleeConfirm, feedback]);

  const currentData = GAME_DATA.find(d => d.level === level);
  const currentQuest: any = dungeonPhase === 'boss' ? currentData?.bossQuests[bossQIndex] : currentData?.quests[qIndex];

  // ENGINE AUDIO RETRO (SFX)
  const playSfx = (type: string) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      if (type === 'blip') { osc.type = 'square'; osc.frequency.setValueAtTime(800, ctx.currentTime); gain.gain.setValueAtTime(0.05, ctx.currentTime); osc.start(); osc.stop(ctx.currentTime + 0.05); }
      if (type === 'coin') { osc.type = 'sine'; osc.frequency.setValueAtTime(1200, ctx.currentTime); osc.frequency.setValueAtTime(1600, ctx.currentTime + 0.1); gain.gain.setValueAtTime(0.1, ctx.currentTime); osc.start(); osc.stop(ctx.currentTime + 0.2); }
      if (type === 'hit') { osc.type = 'sawtooth'; osc.frequency.setValueAtTime(150, ctx.currentTime); osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.2); gain.gain.setValueAtTime(0.2, ctx.currentTime); osc.start(); osc.stop(ctx.currentTime + 0.2); }
      if (type === 'error') { osc.type = 'triangle'; osc.frequency.setValueAtTime(100, ctx.currentTime); gain.gain.setValueAtTime(0.2, ctx.currentTime); osc.start(); osc.stop(ctx.currentTime + 0.4); }
      if (type === 'boss') { 
         // SIHIR AUDIO SINEMATIK BARU (Deep Sub-Bass Boom)
         osc.type = 'sine'; 
         osc.frequency.setValueAtTime(50, ctx.currentTime); 
         osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 3); 
         gain.gain.setValueAtTime(1, ctx.currentTime); 
         gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 3); 
         osc.start(); 
         osc.stop(ctx.currentTime + 3); 
      }
      if (type === 'levelup') { osc.type = 'square'; osc.frequency.setValueAtTime(300, ctx.currentTime); osc.frequency.setValueAtTime(500, ctx.currentTime + 0.1); osc.frequency.setValueAtTime(700, ctx.currentTime + 0.2); osc.frequency.setValueAtTime(1000, ctx.currentTime + 0.3); gain.gain.setValueAtTime(0.1, ctx.currentTime); osc.start(); osc.stop(ctx.currentTime + 0.5); }
      if (type === 'brew') { osc.type = 'sine'; osc.frequency.setValueAtTime(300, ctx.currentTime); osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 1.5); gain.gain.setValueAtTime(0.2, ctx.currentTime); osc.start(); osc.stop(ctx.currentTime + 1.5); }
    } catch(e) {}
  };

  const showNotification = (msg: string, type: 'error'|'warn'|'info'|'success') => {
    if(type === 'info' || type === 'success') playSfx('blip');
    else if(type === 'error') playSfx('error');
    else playSfx('hit');
    setToast({ msg, type });
  };

  // SISTEM PENYIMPANAN
  const saveGame = () => {
    const saveData = { playerName, playerClass, coins, hp, xp, inventory, equipped, craftedItems, maxLevelUnlocked, level, readChapters };
    localStorage.setItem('scienceDungeonSave', JSON.stringify(saveData));
    playSfx('levelup');
    setHasSave(true);
    showNotification("Progres petualanganmu berhasil direkam oleh waktu! 💾", 'success');
  };

  const loadGame = () => {
    const saved = localStorage.getItem('scienceDungeonSave');
    if (saved) {
      const data = JSON.parse(saved);
      setPlayerName(data.playerName); 
      setPlayerClass(data.playerClass); 
      setCoins(data.coins); 
      setHp(data.hp); 
      setXp(data.xp); 
      setInventory(data.inventory); 
      setEquipped(data.equipped); 
      setCraftedItems(data.craftedItems); 
      setMaxLevelUnlocked(data.maxLevelUnlocked); 
      setLevel(data.level); 
      setReadChapters(data.readChapters);
      
      setScreen('guild');
      playSfx('coin');
      showNotification(`Selamat datang kembali di Pondok Ilmu, ${data.playerName}!`, 'success');
    }
  };

  const confirmReset = () => {
    localStorage.removeItem('scienceDungeonSave');
    setHasSave(false);
    setShowResetConfirm(false);
    playSfx('error');
    showNotification("Catatan petualanganmu telah terhapus menjadi debu kosmik.", 'info');
  };

  // MANAJEMEN ITEM
  const consumeItem = (id: string) => {
    const idx = inventory.indexOf(id);
    if (idx > -1) {
      const newInv = [...inventory];
      newInv.splice(idx, 1);
      setInventory(newInv);
      return true;
    }
    return false;
  };

  const handleUseItem = (id: string) => {
    if (id === 'potion_hp') {
      if(hp >= maxHp) { showNotification("Hati Nyawamu sudah penuh!", 'warn'); return; }
      setHp(Math.min(maxHp, hp + 1));
      consumeItem(id);
      showNotification("Ramuan ajaib memulihkan 1 Hati Nyawamu! 💖", 'success');
    } else if (id === 'scroll_xp') {
      setXp(x => x + 50);
      consumeItem(id);
      showNotification("Perkamen dibaca. XP +50!", 'success');
    } else if (id === 'shield') {
      setShieldCharges(s => s + 3);
      consumeItem(id);
      showNotification("Perisai Aegis aktif! Melindungi dari 3 serangan fatal.", 'success');
    } else if (id === 'apple') {
      if (screen !== 'dungeon' || dungeonPhase === 'warning' || dungeonPhase === 'cleared') {
        showNotification("Apel Eden hanya bisa dimakan saat sedang berhadapan dengan soal Kuis!", 'warn'); return;
      }
      if (currentQuest) {
        const wrongs = currentQuest.options.filter((o: string) => o !== currentQuest.ans);
        setEliminated(prev => [...prev, ...wrongs]);
        consumeItem(id);
        showNotification("Apel Eden memakan semua kebohongan! Hanya kebenaran yang tersisa.", 'success');
      }
    } else if (id === 'bracelet') {
      toggleEquip(id);
    }
    setShowInventoryModal(false);
  };

  const buyItem = (item: any) => {
    if (coins >= item.price) {
      if (item.type === 'consumable') {
        playSfx('coin'); setCoins(c => c - item.price); setInventory([...inventory, item.id]);
        showNotification(`Berhasil membeli ${item.name}!`, 'success');
      } else {
        if (!inventory.includes(item.id)) {
          playSfx('coin'); setCoins(c => c - item.price); setInventory([...inventory, item.id]);
          showNotification(`Berhasil membeli pusaka ${item.name}!`, 'success');
        } else {
          showNotification("Kau sudah memiliki pusaka ini di tasmu!", 'warn');
        }
      }
    } else { 
      showNotification("Koin emasmu tidak cukup!", 'error'); 
    }
  };

  const sellCraftedItem = (itemIndex: number) => {
    const itemToSell = craftedItems[itemIndex];
    playSfx('coin');
    setCoins(c => c + itemToSell.price);
    setCraftedItems(prev => prev.filter((_, i) => i !== itemIndex));
    showNotification(`Berhasil menjual ${itemToSell.name} seharga ${itemToSell.price} Koin!`, 'success');
  };

  const toggleEquip = (id: string) => {
    playSfx('blip');
    if (equipped.includes(id)) {
      setEquipped(equipped.filter(i => i !== id));
      showNotification("Item dilepas.", 'info');
    } else {
      setEquipped([...equipped, id]);
      showNotification("Item dipakai.", 'success');
    }
  };

  const saveToGrimoire = (text: string) => {
    if (!inventory.includes('grimoire')) return;
    if (grimoireNotes.length >= 3) {
      showNotification("Buku Grimoire sudah penuh! (Maksimal 3 catatan)", 'error'); return;
    }
    playSfx('blip');
    setGrimoireNotes([...grimoireNotes, text]);
    showNotification("Catatan penting telah ditulis di Grimoire!", 'success');
  };

  // SISTEM MEMBACA
  const startReading = () => {
    setReadStartTime(Date.now());
    setScreen('learn');
    setGrimoireNotes([]);
    playSfx('blip');
  };

  const finishReading = () => {
    const timeSpent = (Date.now() - readStartTime) / 1000; 
    if (timeSpent < 20) { 
      showNotification(`Sistem Pengawas: Mustahil kau membaca gulungan ini dalam ${Math.floor(timeSpent)} detik! Jangan curang! (-1 Hati Nyawa)`, 'error');
      setHp(prev => Math.max(0, prev - 1));
      return;
    }
    playSfx('levelup');
    if(!readChapters.includes(level)) setReadChapters(prev => [...prev, level]);
    setXp(prev => prev + 50);
    setCoins(prev => prev + 50);
    showNotification(`Apresiasi Literasi! +50 XP & +50 Koin Emas!`, 'success');
  };

  // KONTROL ALUR
  const startGame = (cls: string) => {
    if (!playerName.trim()) { showNotification("Tuliskan namamu di gulungan pendaftaran!", 'warn'); return; }
    playSfx('coin'); setPlayerClass(cls); setLevel(1); setMaxLevelUnlocked(1); setScreen('guild');
    setHp(3); setXp(0); setSkill2Uses(3); setQIndex(0); setBossQIndex(0); setDungeonPhase('normal');
    setReadChapters([]); setShieldCharges(0); setFeedback(null); setIsAnswering(false);
    
    if (!isMuted && audioRef.current) {
      audioRef.current.play().catch(e => console.log(e));
    }
  };

  const logoutGame = () => {
    playSfx('error');
    setScreen('start'); 
    setFeedback(null); 
    setIsAnswering(false);
    showNotification("Kamu kembali ke halaman depan.", 'info');
  };

  const respawn = () => {
    playSfx('levelup');
    setHp(maxHp); setScreen('guild'); setQIndex(0); setBossQIndex(0); setDungeonPhase('normal'); setShieldCharges(0);
    setFeedback(null); setIsAnswering(false);
    showNotification("Para peri hutan menghidupkanmu kembali. Belajarlah dari kesalahanmu!", 'info');
  };

  const startDungeon = () => {
    playSfx('hit'); 
    setScreen('dungeon'); 
    setDungeonPhase('normal'); 
    setQIndex(0); 
    setBossQIndex(0); 
    setEliminated([]); 
    setShaking('');
    setFeedback(null);
    setIsAnswering(false);
  };

  const enterLevel = (lvl: number) => {
    if (lvl > maxLevelUnlocked) {
      showNotification("Dungeon ini masih terkunci! Selesaikan level sebelumnya.", 'error');
      return;
    }
    playSfx('hit');
    setLevel(lvl);
    setScreen('dungeon');
    setDungeonPhase('normal');
    setQIndex(0);
    setBossQIndex(0);
    setEliminated([]);
    setShaking('');
    setFeedback(null);
    setIsAnswering(false);
  };
  
  const handleFleeClick = () => {
    playSfx('blip');
    setShowFleeConfirm(true);
  };

  const confirmFlee = () => {
    playSfx('hit');
    setXp(prev => Math.max(0, prev - 20));
    setScreen('guild');
    setDungeonPhase('normal');
    setQIndex(0);
    setBossQIndex(0);
    setEliminated([]);
    setShaking('');
    setFeedback(null);
    setIsAnswering(false);
    setShowFleeConfirm(false);
    showNotification("Kau lari terbirit-birit kembali ke Guild! (-20 XP)", 'warn');
  };

  const cancelFlee = () => {
    playSfx('blip');
    setShowFleeConfirm(false);
  };

  const triggerBoss = () => {
    playSfx('boss'); setDungeonPhase('boss'); setEliminated([]); setShaking('');
    showNotification("BOSS WARNING: Gunakan nalarmu, tunjukkan hasil belajarmu!", 'warn');
  };

  const checkLabAccess = () => {
    if (xp < 100) {
      showNotification("XP mu belum cukup! (Minimal 100 XP untuk masuk Laboran)", 'error');
    } else {
      playSfx('blip'); setScreen('lab');
    }
  };

  // LAB ALKIMIA LOGIC
  const startBrewing = (recipe: any) => {
    playSfx('brew');
    setActiveRecipe(recipe);
    setLabPhase('minigame');
    
    if(recipe.levelReq === 1) setLabMgState({ weight: 0, target: 150 });
    if(recipe.levelReq === 2) setLabMgState({ focus: 0 }); 
    if(recipe.levelReq === 3) setLabMgState({ temp: 20 }); 
    if(recipe.levelReq === 4) setLabMgState({ action: '' }); 
    if(recipe.levelReq === 5) setLabMgState({ color: '' }); 
    if(recipe.levelReq === 6) setLabMgState({ ing1: '', ing2: '' }); 
  };

  const submitMiniGame = () => {
    let isSuccess = false;
    if (activeRecipe.levelReq === 1 && labMgState.weight === 150) isSuccess = true;
    if (activeRecipe.levelReq === 2 && labMgState.focus >= 38 && labMgState.focus <= 42) isSuccess = true;
    if (activeRecipe.levelReq === 3 && labMgState.temp === 78) isSuccess = true;
    if (activeRecipe.levelReq === 4 && labMgState.action === 'api') isSuccess = true;
    if (activeRecipe.levelReq === 5 && labMgState.color === 'hitam') isSuccess = true;
    if (activeRecipe.levelReq === 6 && ((labMgState.ing1 === 'Glukosa' && labMgState.ing2 === 'Oksigen') || (labMgState.ing2 === 'Glukosa' && labMgState.ing1 === 'Oksigen'))) isSuccess = true;

    if (isSuccess) {
      playSfx('levelup');
      setLabPhase('success');
      setCraftedItems(prev => [...prev, { id: activeRecipe.name, name: activeRecipe.name, price: activeRecipe.basePrice, icon: activeRecipe.icon }]);
      setXp(x => x + 20); 
      showNotification("Eksperimen Berhasil! Sains dan Keajaiban bersatu!", 'success');
    } else {
      playSfx('error');
      setLabPhase('failed');
      showNotification("Eksperimen Gagal! Baca kembali buku teori.", 'error');
      setTimeout(() => setLabPhase('idle'), 2000);
    }
  };

  const finishBrewing = () => {
    setLabPhase('idle');
    setActiveRecipe(null);
  };

  // KUIS LOGIC
  const handleAnswer = (ans: string) => {
    if (isAnswering || !currentQuest) return;
    setIsAnswering(true); 
    
    if (ans === currentQuest.ans) {
      playSfx('coin');
      let bonusCoin = 0;
      if (equipped.includes('bracelet')) bonusCoin = Math.floor(Math.random() * 20) + 10;
      
      setFeedback({ 
        msg: `BENAR! Serangan Kritis! +${currentQuest.reward + bonusCoin} Koin | +${currentQuest.xp} XP`, 
        isCorrect: true, 
        exp: currentQuest.exp 
      });
      setCoins(c => c + currentQuest.reward + bonusCoin);
      setXp(x => x + currentQuest.xp);
    } else {
      playSfx('hit');
      setEliminated(prev => [...prev, ans]); 
      
      const specificWrongExp = currentQuest.wrongExp?.[ans] || "Jawaban ini masih kurang tepat. Coba perhatikan kata kunci pada pertanyaan dan hubungkan dengan teori.";
      
      if (shieldCharges > 0) {
        setShieldCharges(s => s - 1);
        setFeedback({ 
          msg: `SALAH! Tapi Perisai melindungimu! (Sisa perisai: ${shieldCharges - 1})`, 
          isCorrect: false, 
          exp: specificWrongExp
        });
      } else {
        setHp(h => Math.max(0, h - 1)); 
        setFeedback({ 
          msg: `SALAH! Monster menyerangmu! Kau kehilangan 1 ❤️ Hati Nyawa!`, 
          isCorrect: false, 
          exp: specificWrongExp
        });
      }
    }
  };

  const handleNextPhase = () => {
    playSfx('blip');
    const wasCorrect = feedback?.isCorrect;
    setFeedback(null); 
    setIsAnswering(false); 
    setShaking('');
    
    if (hp <= 0) {
      setEliminated([]); 
      showNotification("Nyawamu telah habis. Pandanganmu memudar menjadi gelap...", 'error');
      setScreen('gameover'); 
      return;
    }

    if (!wasCorrect) return;

    setEliminated([]); 
    if (dungeonPhase === 'normal') {
      if (currentData && qIndex + 1 < currentData.quests.length) {
        setQIndex(q => q + 1); 
      } else {
        playSfx('boss'); 
        setDungeonPhase('warning'); 
      }
    } else if (dungeonPhase === 'boss') {
      if (currentData && bossQIndex + 1 < currentData.bossQuests.length) {
        setBossQIndex(b => b + 1); 
      } else {
        setDungeonPhase('cleared');
        playSfx('levelup');
        
        if (level === maxLevelUnlocked && level < GAME_DATA.length) {
           setMaxLevelUnlocked(level + 1);
           showNotification(`BOS TUMBANG! Jalan ke Bab ${level + 1} terbuka!`, 'success');
        } else if (level === GAME_DATA.length) {
           showNotification("SELAMAT! KAU TELAH MENAMATKAN BUKU SAINS INI!", 'success');
        }

        setTimeout(() => {
          setSkill2Uses(3 + level); 
          setScreen('guild');
        }, 2500);
      }
    }
  };

  const useSkillMateri = () => {
    playSfx('skill');
    if (playerClass === 'archer' || playerClass === 'mage') { 
      setMateriSkillActive(!materiSkillActive); 
      showNotification(`Mata Batin Terbuka: Sistem ajaib menyoroti bagian penting untukmu!`, 'success');
    }
    if (playerClass === 'knight') { 
      setShowKnightAura(true); setTimeout(() => setShowKnightAura(false), 4500); 
      showNotification("Aura Kesatria membaca situasi untukmu!", 'info');
    }
    if (playerClass === 'clown') { 
      setShowClownJoke(true); setTimeout(() => setShowClownJoke(false), 6000); 
      showNotification("Teka-Teki Badut Muncul!", 'info');
    }
  };

  const useSkillQuiz = () => {
    if (skill2Uses <= 0) { showNotification("Energi Skill sudah habis! Beli ramuan atau tamatkan level.", 'error'); return; }
    if (isAnswering || !currentQuest || dungeonPhase === 'warning' || dungeonPhase === 'cleared') { playSfx('error'); return; }
    
    playSfx('skill'); setSkill2Uses(s => s - 1);
    
    const wrongs = currentQuest.options.filter((o: string) => o !== currentQuest.ans);
    if (playerClass === 'archer') { 
      showNotification("Panah Tepat Sasaran melesat menembus kebenaran mutlak!", 'success');
      handleAnswer(currentQuest.ans); 
    } 
    else if (playerClass === 'mage') { 
      showNotification("Sihir Hapus melenyapkan ilusi 2 jawaban salah!", 'info');
      setEliminated(prev => [...prev, ...wrongs.slice(0, 2)]); 
    } 
    else if (playerClass === 'knight') { 
      showNotification("Tebasan Pedang secara buta melenyapkan 1 ilusi!", 'info');
      setEliminated(prev => [...prev, wrongs[Math.floor(Math.random() * wrongs.length)]]); 
    } 
    else if (playerClass === 'clown') { 
      showNotification("Lemparan Tomat! Lihatlah jawaban mana yang gemetar ketakutan!", 'info');
      setShaking(currentQuest.ans); 
    } 
  };

  // ==========================================
  // RENDERER UI & TEMA DINAMIS PROCEDURAL CSS
  // ==========================================
  let textColor = "text-emerald-50";
  let titleColor = "text-amber-300";
  let boxBgColor = "bg-[#fef3c7]/95"; 
  let bgClass = "bg-emerald-950"; // Default Fallback

  // Sihir Latar Belakang Gradien Prosedural (Menggantikan Gambar)
  if (screen === 'start' || screen === 'guild') {
      bgClass = "bg-gradient-to-br from-[#064e3b] via-[#0f766e] to-[#042f2e]"; // Cozy Forest
  } else if (screen === 'shop') {
      bgClass = "bg-gradient-to-br from-[#78350f] via-[#92400e] to-[#451a03]"; // Warm Wooden Shop
  } else if (screen === 'lab') {
      bgClass = "bg-gradient-to-br from-[#065f46] via-[#047857] to-[#022c22]"; // Mystical Teal
  } else if (screen === 'dungeon' || screen === 'learn') {
     if (level === 1) bgClass = "bg-gradient-to-b from-[#14532d] to-[#064e3b]"; // Forest
     else if (level === 2) bgClass = "bg-gradient-to-b from-[#78350f] to-[#451a03]"; // Beast
     else if (level === 3) bgClass = "bg-gradient-to-b from-[#4a044e] to-[#2e1065]"; // Alchemy Glass
     else if (level === 4) bgClass = "bg-gradient-to-b from-[#083344] via-[#1e3a8a] to-[#7f1d1d]"; // Frostfire
     else if (level === 5) bgClass = "bg-gradient-to-b from-[#7f1d1d] to-[#450a0a]"; // Magma
     else if (level === 6) bgClass = "bg-gradient-to-b from-[#0f172a] via-[#312e81] to-[#020617]"; // Cosmic
  }
  
  // LOGIKA MODE GELAP UNTUK BOS (Sesuai Titah!)
  if (screen === 'dungeon' && (dungeonPhase === 'warning' || dungeonPhase === 'boss')) {
    bgClass = "bg-black"; // Langit berubah Hitam Pekat!
  }

  if (screen === 'gameover') {
    textColor = "text-rose-100"; titleColor = "text-rose-400"; boxBgColor = "bg-[#4c0519]/95 backdrop-blur-md"; bgClass = "bg-rose-950";
  } else if (screen === 'lab') {
    textColor = "text-teal-50"; titleColor = "text-emerald-300"; boxBgColor = "bg-[#ecfdf5]/95 backdrop-blur-md";
  } else if (screen === 'dungeon' || screen === 'learn' || screen === 'guild' || screen === 'shop') {
    const activeTheme = currentData?.dungeonTheme || 'forest';
    if (activeTheme === 'forest') {
      textColor = "text-emerald-50"; titleColor = "text-emerald-300"; boxBgColor = "bg-[#fef3c7]/95 backdrop-blur-md";
    } else if (activeTheme === 'beast') {
      textColor = "text-amber-50"; titleColor = "text-amber-300"; boxBgColor = "bg-[#fffbeb]/95 backdrop-blur-md";
    } else if (activeTheme === 'alchemy') {
      textColor = "text-fuchsia-50"; titleColor = "text-fuchsia-300"; boxBgColor = "bg-[#fdf4ff]/95 backdrop-blur-md";
    } else if (activeTheme === 'frostfire') {
      textColor = "text-cyan-50"; titleColor = "text-cyan-300"; boxBgColor = "bg-[#ecfeff]/95 backdrop-blur-md";
    } else if (activeTheme === 'magma') {
      textColor = "text-orange-50"; titleColor = "text-orange-300"; boxBgColor = "bg-[#fff7ed]/95 backdrop-blur-md";
    } else if (activeTheme === 'cosmic') {
      textColor = "text-indigo-50"; titleColor = "text-indigo-300"; boxBgColor = "bg-[#e0e7ff]/95 backdrop-blur-md";
    }

    // OVERRIDE MODE GELAP (DARK MODE) SAAT TAHAP BOS
    if (dungeonPhase === 'warning') {
      textColor = "text-rose-100"; titleColor = "text-red-500"; boxBgColor = "bg-[#0a0000]/95 backdrop-blur-md border-red-900";
    } else if (dungeonPhase === 'boss') {
      textColor = "text-slate-200"; titleColor = "text-amber-400"; boxBgColor = "bg-[#0f172a]/95 backdrop-blur-md border-slate-700"; 
    }
  }

  const renderHearts = () => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: maxHp }).map((_, i) => (
          <span key={i} className={`text-base md:text-lg transition-all duration-300 ${i < hp ? 'animate-bounce drop-shadow-[0_0_8px_red]' : 'grayscale opacity-30 drop-shadow-none'}`}>
            ❤️
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${textColor} p-4 md:p-8 flex flex-col items-center transition-all duration-1000 selection:bg-amber-300 selection:text-amber-950 relative pb-28 font-sans overflow-x-hidden ${bgClass}`}>
      
      {/* ---------------- AUDIO PLAYER TAG ---------------- */}
      <audio ref={audioRef} loop />

      {/* GLOBAL CSS STYLES (COZY GHIBLI + DARK MODE) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&family=Lora:ital,wght@0,500;0,700;1,500&display=swap'); 
        
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        .retro-bg-grid { background-image: radial-gradient(rgba(255,255,255,0.1) 2px, transparent 2px); background-size: 30px 30px; }
        
        /* Ghibli Soft Box */
        .ghibli-box { 
          border: 6px solid #b45309; 
          border-radius: 24px; 
          box-shadow: inset 0 0 30px rgba(180, 83, 9, 0.1), 0 15px 35px rgba(0,0,0,0.25); 
        }
        
        /* Ghibli Jelly Button */
        .ghibli-btn { 
          background: #f59e0b; 
          border: 4px solid #b45309;
          color: #451a03; 
          padding: 16px 20px; 
          cursor: pointer; 
          text-transform: uppercase; 
          font-size: 0.85rem; 
          font-weight: 800;
          letter-spacing: 0.05em;
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); 
          border-radius: 9999px; /* Pill Shape */
          box-shadow: 0 6px 0 #b45309, 0 10px 15px rgba(0,0,0,0.2); 
        }
        .ghibli-btn:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 9px 0 #b45309, 0 15px 20px rgba(0,0,0,0.3); filter: brightness(1.05); }
        .ghibli-btn:active:not(:disabled) { transform: translateY(4px); box-shadow: 0 2px 0 #b45309, 0 4px 6px rgba(0,0,0,0.2); }
        .ghibli-btn:disabled { background: #d6d3d1; color: #78716c; cursor: not-allowed; border-color: #a8a29e; box-shadow: 0 6px 0 #a8a29e; }
        
        /* Light/Secondary Button Variant */
        .ghibli-btn-light { 
          background: #fef3c7; 
          border: 4px solid #d97706; 
          color: #78350f; 
          padding: 16px 20px; 
          cursor: pointer; 
          text-transform: uppercase; 
          font-size: 0.85rem; 
          font-weight: 800; 
          letter-spacing: 0.05em;
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); 
          border-radius: 9999px; 
          box-shadow: 0 6px 0 #d97706, 0 10px 15px rgba(0,0,0,0.1); 
        }
        .ghibli-btn-light:hover:not(:disabled) { background: #fffbeb; transform: translateY(-3px); box-shadow: 0 9px 0 #d97706, 0 15px 20px rgba(0,0,0,0.15); }
        .ghibli-btn-light:active:not(:disabled) { transform: translateY(4px); box-shadow: 0 2px 0 #d97706; }
        
        .shake { animation: shake 0.3s cubic-bezier(.36,.07,.19,.97) both; background: #fca5a5 !important; border-color: #b91c1c !important; color: #7f1d1d !important; box-shadow: 0 6px 0 #b91c1c !important; }
        @keyframes shake { 10%, 90% { transform: translate3d(-2px, 0, 0); } 20%, 80% { transform: translate3d(4px, 0, 0); } 30%, 50%, 70% { transform: translate3d(-6px, 0, 0); } 40%, 60% { transform: translate3d(6px, 0, 0); } }
        
        .cauldron-bubble { animation: cauldronBounce 2s ease-in-out infinite alternate; filter: drop-shadow(0 15px 20px rgba(16, 185, 129, 0.4)); }
        @keyframes cauldronBounce { 0% { transform: scale(1) translateY(0) rotate(-2deg); } 100% { transform: scale(1.05) translateY(-15px) rotate(2deg); } }
        
        /* Ghibli Typography (Storybook feel) */
        .content-font { font-family: 'Lora', serif; font-size: 1.25rem; line-height: 2.1; font-weight: 500; }
        .quiz-font { font-family: 'Inter', sans-serif; font-size: 1.15rem; line-height: 1.8; font-weight: 600; }
        
        /* Tema Perkamen Dongeng */
        .parchment-scroll { 
          background-color: transparent; 
          border-radius: 16px; 
          padding: 20px; 
          letter-spacing: 0.3px; 
        }
        .archer-highlight strong { color: #b45309; font-weight: 800; background: rgba(252, 211, 77, 0.4); padding: 2px 6px; border-radius: 6px; }
        .mage-highlight { background-color: rgba(56, 189, 248, 0.15); border-left: 6px solid #0284c7; padding: 16px 24px; border-radius: 0 12px 12px 0; font-weight: 700; color: #075985; margin-left: -10px; display: block; }
        
        /* Slider Styling Dongeng */
        input[type=range] { -webkit-appearance: none; width: 100%; background: transparent; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 32px; width: 32px; border-radius: 50%; background: #f59e0b; cursor: pointer; border: 4px solid #fff; box-shadow: 0 4px 10px rgba(180, 83, 9, 0.5); margin-top: -12px; transition: transform 0.1s; }
        input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.1); }
        input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 10px; cursor: pointer; background: #fed7aa; border-radius: 5px; border: 2px solid #b45309; }
        
        /* Custom Scrollbar Bulat */
        ::-webkit-scrollbar { width: 14px; }
        ::-webkit-scrollbar-track { background: rgba(253, 230, 138, 0.5); border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: #d97706; border-radius: 10px; border: 3px solid #fef3c7; }
        ::-webkit-scrollbar-thumb:hover { background: #b45309; }
      `}</style>

      {/* RENDER TOAST / POPUPS */}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* RENDER POPUP FLEE CONFIRMATION */}
      {showFleeConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/70 backdrop-blur-md animate-slide-up">
          <div className="bg-[#fff1f2] border-6 border-[#be123c] p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] text-center max-w-sm w-[90%] ghibli-box text-[#881337] relative z-50">
            <h3 className="text-2xl mb-4 font-black tracking-widest uppercase">Mundur?</h3>
            <p className="text-sm leading-relaxed mb-8 font-bold">Apakah kau yakin ingin melarikan diri dari rintangan ini? Kepengecutan ini akan memotong <span className="text-red-600 text-lg">20 XP</span> milikmu secara permanen!</p>
            <div className="flex flex-col gap-4">
              <button onClick={confirmFlee} className="ghibli-btn !bg-[#e11d48] !text-white !border-[#9f1239] !shadow-[0_6px_0_#881337] hover:!shadow-[0_8px_0_#881337]">🏃 LARI! (-20 XP)</button>
              <button onClick={cancelFlee} className="ghibli-btn-light">⚔️ KEMBALI BERTARUNG</button>
            </div>
          </div>
        </div>
      )}

      {/* RENDER POPUP RESET CONFIRMATION */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/70 backdrop-blur-md animate-slide-up">
          <div className="bg-[#fff1f2] border-6 border-[#be123c] p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] text-center max-w-sm w-[90%] ghibli-box text-[#881337] relative z-50">
            <h3 className="text-2xl mb-4 font-black tracking-widest uppercase">Hapus Progres?</h3>
            <p className="text-sm leading-relaxed mb-8 font-bold">Apakah kau yakin ingin menghapus catatan petualanganmu? Semua Koin, XP, dan Pusaka akan lenyap selamanya!</p>
            <div className="flex flex-col gap-4">
              <button onClick={confirmReset} className="ghibli-btn !bg-[#e11d48] !text-white !border-[#9f1239] !shadow-[0_6px_0_#881337] hover:!shadow-[0_8px_0_#881337]">🗑️ HAPUS SELAMANYA</button>
              <button onClick={() => { playSfx('blip'); setShowResetConfirm(false); }} className="ghibli-btn-light">❌ BATAL</button>
            </div>
          </div>
        </div>
      )}

      {/* RENDER CALCULATOR & MODALS */}
      {showCalc && <Calculator onClose={() => setShowCalc(false)} />}
      
      {/* STATUS PAHLAWAN MODAL */}
      {showStatusModal && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#fffbeb] border-6 border-[#b45309] p-8 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.4)] w-80 md:w-96 animate-slide-up text-[#78350f]">
          <div className="flex justify-between items-center mb-6 border-b-4 border-[#fcd34d] pb-4">
            <span className="text-sm font-black uppercase tracking-wider">📜 Status Pahlawan</span>
            <button onClick={() => setShowStatusModal(false)} className="text-red-500 font-black hover:text-red-600 text-2xl transition-transform hover:scale-110">×</button>
          </div>
          <div className="space-y-5 font-bold text-sm">
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Nama:</span> <span className="text-[#b45309] text-base uppercase bg-[#fef3c7] px-3 py-1 rounded-full">{playerName}</span></div>
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Kelas:</span> <span className="text-[#b45309] uppercase">{(CLASSES as any)[playerClass]?.name || '-'}</span></div>
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Hati Nyawa:</span> <span className="text-red-500 text-lg">{hp} / {maxHp}</span></div>
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Koin Emas:</span> <span className="text-[#d97706] text-lg">{coins}</span></div>
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Pencerahan (XP):</span> <span className="text-[#0284c7] text-lg">{xp}</span></div>
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Akses Bab:</span> <span className="text-[#059669] text-base">Hingga Bab {maxLevelUnlocked > GAME_DATA.length ? 'Tamat' : maxLevelUnlocked}</span></div>
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#fcd34d] pb-2"><span>Barang Alkimia:</span> <span className="text-[#8b5cf6] text-base">{craftedItems.length} Diciptakan</span></div>
          </div>
        </div>
      )}

      {showGrimoire && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#fef3c7] border-6 border-[#d97706] p-6 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.3)] flex flex-col gap-3 w-80 md:w-96 animate-slide-up text-[#78350f]">
          <div className="flex justify-between items-center mb-4 border-b-4 border-[#fcd34d] pb-3">
            <span className="text-sm font-black uppercase tracking-wider">📔 Catatan Grimoire</span>
            <button onClick={() => setShowGrimoire(false)} className="text-red-500 font-black hover:text-red-600 text-2xl transition-transform hover:scale-110">×</button>
          </div>
          <div className="content-font text-sm max-h-72 overflow-y-auto pr-3">
            {grimoireNotes.length === 0 ? <p className="italic text-center mt-6 text-[#b45309]">Buku catatan sihirmu masih kosong. Klik pada paragraf materi untuk menyalinnya.</p> : 
              grimoireNotes.map((note, i) => (
                <div key={i} className="mb-4 p-5 bg-[#fffbeb] border-l-8 border-[#f59e0b] rounded-xl shadow-sm text-sm leading-relaxed font-semibold" dangerouslySetInnerHTML={{__html: note}}></div>
              ))
            }
          </div>
        </div>
      )}

      {showInventoryModal && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#fffbeb] border-6 border-[#b45309] p-8 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.4)] w-80 md:w-96 text-center animate-slide-up text-[#78350f]">
          <div className="flex justify-between items-center mb-6 border-b-4 border-[#fcd34d] pb-4">
            <span className="text-sm font-black uppercase tracking-wider">🎒 Ransel Item</span>
            <button onClick={() => setShowInventoryModal(false)} className="text-red-500 font-black hover:text-red-600 text-2xl transition-transform hover:scale-110">×</button>
          </div>
          <div className="grid grid-cols-2 gap-5 max-h-72 overflow-y-auto p-2">
            {inventory.length === 0 ? <span className="text-[#b45309] text-sm col-span-2 py-8 italic font-bold">Ranselmu sangat ringan, tidak ada pusaka di dalamnya.</span> : 
              [...new Set(inventory)].map(id => {
                const item = SHOP_ITEMS.find(s => s.id === id);
                const count = inventory.filter(i => i === id).length;
                return (
                  <button key={id} onClick={() => handleUseItem(id)} className="ghibli-btn-light flex flex-col items-center gap-3 p-5 !rounded-2xl">
                    <span className="text-5xl drop-shadow-md">{item?.icon}</span>
                    <span className="text-xs mt-1 font-black">{item?.name} {count > 1 ? `x${count}` : ''}</span>
                  </button>
                )
              })
            }
          </div>
        </div>
      )}

      {/* FLOAT BUTTONS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-5 animate-slide-up">
        {/* Tombol Mute BGM */}
        <button onClick={toggleMute} className={`ghibli-btn !p-5 !rounded-full text-3xl flex items-center justify-center transition-colors ${isMuted ? '!bg-slate-400 !text-slate-800 !border-slate-600 !shadow-[0_6px_0_#475569]' : '!bg-pink-400 !text-white !border-pink-600 !shadow-[0_6px_0_#9d174d]'}`} title="Musik Latar">
          {isMuted ? '🔇' : '🎵'}
        </button>

        {/* Tombol Status Pahlawan */}
        {(screen === 'dungeon' || screen === 'learn' || screen === 'guild' || screen === 'lab') && (
          <button onClick={() => { playSfx('blip'); setShowStatusModal(true); }} className="ghibli-btn !bg-[#3b82f6] !text-white !border-[#1d4ed8] !shadow-[0_6px_0_#1e3a8a] hover:!shadow-[0_8px_0_#1e3a8a] !p-5 !rounded-full text-3xl flex items-center justify-center" title="Status Pahlawan">
            📜
          </button>
        )}
        {(screen === 'dungeon' || screen === 'learn' || screen === 'guild' || screen === 'lab') && (
          <button onClick={() => { playSfx('blip'); setShowInventoryModal(true); }} className="ghibli-btn !p-5 !rounded-full text-3xl flex items-center justify-center" title="Buka Ransel">
            🎒
          </button>
        )}
        {inventory.includes('grimoire') && (screen === 'dungeon' || screen === 'learn') && (
          <button onClick={() => { playSfx('blip'); setShowGrimoire(!showGrimoire); }} className="ghibli-btn !bg-[#a855f7] !text-white !border-[#7e22ce] !shadow-[0_6px_0_#581c87] hover:!shadow-[0_8px_0_#581c87] !p-5 !rounded-full text-3xl flex items-center justify-center animate-bounce" title="Buka Grimoire">
            📔
          </button>
        )}
        {(screen === 'dungeon' || screen === 'learn' || screen === 'lab') && (
          <button onClick={() => { playSfx('blip'); setShowCalc(!showCalc); }} className="ghibli-btn !bg-[#0ea5e9] !text-white !border-[#0369a1] !shadow-[0_6px_0_#075985] hover:!shadow-[0_8px_0_#075985] !p-5 !rounded-full text-3xl flex items-center justify-center" title="Buka Kalkulator">
            🧮
          </button>
        )}
      </div>

      {/* --- LAYER 1: START SCREEN --- */}
      {screen === 'start' && (
        <div className="flex flex-col items-center justify-center min-h-[85vh] w-full max-w-2xl text-center relative z-10 animate-slide-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-[#fcd34d] mb-12 leading-snug drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)] tracking-wide" style={{ fontFamily: "'Press Start 2P', monospace" }}>
            SCIENCE<br/>DUNGEON<br/><span className="text-2xl md:text-3xl lg:text-4xl text-[#6ee7b7] mt-4 block">CHRONICLE</span>
          </h1>
          
          <div className="ghibli-box w-full mb-8 bg-[#fef3c7]/90 backdrop-blur-md">
            
            {hasSave && (
              <div className="flex gap-3 mb-10 w-full">
                <button onClick={loadGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] flex-1 py-5 text-sm tracking-widest animate-pulse">
                  💾 LANJUTKAN PERMAINAN
                </button>
                <button onClick={() => { playSfx('hit'); setShowResetConfirm(true); }} className="ghibli-btn !bg-[#e11d48] !text-white !border-[#9f1239] !shadow-[0_6px_0_#881337] px-6 py-5 text-xl" title="Hapus Progres">
                  🗑️
                </button>
              </div>
            )}

            <p className="mb-8 text-sm leading-loose uppercase tracking-widest font-black text-[#451a03]">Pahlawan baru tiba di desa. Siapa namamu?</p>
            <input type="text" value={playerName} onChange={e => setPlayerName(e.target.value.toUpperCase())} maxLength={12} className="bg-transparent border-b-4 border-[#d97706] text-center text-3xl md:text-4xl text-[#b45309] outline-none mb-12 w-72 uppercase pb-3 focus:border-[#059669] transition-colors font-black" placeholder="NAMA..." />
            
            <p className="mb-6 text-xs text-[#92400e] font-black uppercase tracking-widest">Pilih Jalan Pertarunganmu:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {Object.values(CLASSES).map(c => (
                <button key={c.id} onClick={() => startGame(c.id)} className="ghibli-btn flex items-center justify-start gap-5 p-5 text-left">
                  <span className="text-4xl w-14 text-center bg-white/20 rounded-full p-2">{c.icon}</span>
                  <div>
                    <div className="text-sm mb-2 font-black tracking-wider text-white">{c.name}</div>
                    <div className="text-[10px] text-amber-100 leading-relaxed font-sans font-bold">{c.s2}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- LAYER 2: GAME OVER --- */}
      {screen === 'gameover' && (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center w-full max-w-md relative z-10 animate-slide-up">
          <h1 className="text-6xl md:text-7xl text-rose-500 mb-10 drop-shadow-[0_5px_15px_rgba(225,29,72,0.8)] tracking-widest font-black" style={{ fontFamily: "'Press Start 2P', monospace" }}>GUGUR</h1>
          <p className="text-lg text-rose-100 mb-8 leading-loose font-bold bg-rose-900/80 p-6 rounded-3xl border-4 border-rose-500 shadow-lg">Pengetahuanmu belum cukup kuat untuk menaklukkan labirin ilmu ini.</p>
          <p className="text-sm text-rose-200 mb-12 font-black uppercase tracking-widest">Membaca gulungan materi kembali adalah jalan pahlawan yang bijak!</p>
          <button onClick={respawn} className="ghibli-btn !bg-[#e11d48] !text-white !border-[#9f1239] !shadow-[0_6px_0_#881337] hover:!shadow-[0_8px_0_#881337] p-6 w-full text-sm tracking-widest">KEMBALI BELAJAR DI PONDOK</button>
        </div>
      )}

      {/* --- LAYER 3: HUB UTAMA & GUI --- */}
      {screen !== 'start' && screen !== 'gameover' && (
        <div className="w-full max-w-4xl flex flex-col gap-8 mt-6 relative z-10 animate-slide-up">
          
          {/* HEADER STATUS BAR */}
          <div className={`ghibli-box flex flex-col md:flex-row justify-between items-center gap-6 p-6 ${boxBgColor}`}>
            <div className="flex items-center gap-6 w-full md:w-auto">
              <div className="text-5xl md:text-6xl relative bg-[#fffbeb] p-4 border-4 border-[#d97706] rounded-3xl shadow-inner">
                {screen === 'lab' ? '⚗️' : (CLASSES as any)[playerClass]?.icon}
                <div className="absolute -top-4 -right-4 flex gap-1 z-20">
                  {equipped.includes('bracelet') && <span className="text-xl bg-[#fffbeb] rounded-full border-4 border-[#d97706] shadow-md p-1" title="Gelang Archimedes Aktif">📿</span>}
                  {shieldCharges > 0 && <span className="text-xl bg-[#bae6fd] rounded-full border-4 border-[#0284c7] px-3 py-1 text-[#0c4a6e] text-sm font-black shadow-md" title="Perisai Aegis Aktif">🛡️x{shieldCharges}</span>}
                </div>
              </div>
              <div className="space-y-4">
                <p className={`text-xl md:text-2xl font-black uppercase tracking-widest ${dungeonPhase === 'boss' || dungeonPhase === 'warning' ? 'text-amber-400' : 'text-[#b45309]'}`}>{playerName}</p>
                <div className="flex items-center gap-4 bg-white/50 p-3 rounded-2xl border-2 border-[#fcd34d] shadow-sm">
                  {renderHearts()}
                </div>
              </div>
            </div>
            <div className="text-left md:text-right space-y-5 border-t-4 border-dashed border-[#fcd34d] pt-6 md:pt-0 w-full md:w-auto">
              <div className="flex gap-4 justify-start md:justify-end">
                <div className={`bg-white/60 px-6 py-3 rounded-2xl border-4 shadow-sm ${dungeonPhase === 'boss' || dungeonPhase === 'warning' ? 'border-amber-500 bg-slate-800/80' : 'border-[#fcd34d]'}`}>
                  <p className="text-lg text-[#d97706] tracking-widest font-black">💰 {coins}</p>
                </div>
                <div className={`bg-white/60 px-6 py-3 rounded-2xl border-4 shadow-sm ${dungeonPhase === 'boss' || dungeonPhase === 'warning' ? 'border-sky-500 bg-slate-800/80' : 'border-[#7dd3fc]'}`}>
                  <p className="text-lg text-[#0284c7] tracking-widest font-black">✨ {xp}</p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-3 gap-6 px-2">
                <p className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full ${dungeonPhase === 'boss' || dungeonPhase === 'warning' ? 'text-slate-300 bg-slate-800' : 'text-[#92400e] bg-white/40'}`}>Akses Maks: Bab {maxLevelUnlocked > GAME_DATA.length ? 'TAMAT' : maxLevelUnlocked}</p>
                <div className="flex gap-3">
                  {screen === 'guild' && <button onClick={saveGame} className="text-[#059669] hover:text-[#047857] text-xs font-black uppercase tracking-widest transition-colors bg-white/40 px-3 py-1 rounded-full">Simpan</button>}
                  {screen === 'guild' && <button onClick={logoutGame} className="text-red-600 hover:text-red-500 text-xs font-black uppercase tracking-widest transition-colors bg-white/40 px-3 py-1 rounded-full">Pulang</button>}
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN: GUILD (LOBBY) */}
          {screen === 'guild' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className={`col-span-2 ghibli-box flex flex-col justify-center items-center text-center p-10 md:p-14 relative overflow-hidden ${boxBgColor}`}>
                <div className="absolute top-5 right-5 opacity-20 text-9xl">🏡</div>
                <p className="mb-10 leading-loose text-base md:text-lg text-[#78350f] relative z-10 font-black uppercase tracking-wide bg-white/40 p-4 rounded-3xl">"Pondok Pengetahuan menyambutmu.<br/>Peta Eksplorasi telah dibuka."</p>
                
                {/* LEVEL SELECTOR */}
                <div className="w-full bg-[#fffbeb] p-6 rounded-3xl border-4 border-[#fcd34d] mb-10 relative z-10 shadow-inner">
                  <p className="text-sm text-[#d97706] font-black mb-5 uppercase tracking-widest">Peta Perjalanan (Pilih Bab)</p>
                  <div className="grid grid-cols-3 gap-4">
                    {GAME_DATA.map(d => (
                      <button key={d.level} 
                        disabled={d.level > maxLevelUnlocked}
                        onClick={() => enterLevel(d.level)}
                        className={`${d.level > maxLevelUnlocked ? 'ghibli-btn-light opacity-50' : d.level === level ? 'ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b]' : 'ghibli-btn-light !bg-white'}`}
                      >
                        Bab {d.level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-5 w-full relative z-10">
                  <button onClick={startReading} className="ghibli-btn !bg-[#3b82f6] !text-white !border-[#1d4ed8] !shadow-[0_6px_0_#1e3a8a] flex-1 py-6 text-xs">📖 BACA MATERI BAB {level}</button>
                  <button onClick={startDungeon} className="ghibli-btn !bg-[#ef4444] !text-white !border-[#b91c1c] !shadow-[0_6px_0_#7f1d1d] flex-1 py-6 text-xs">⚔️ MASUK UJIAN BAB {level}</button>
                </div>
                <button onClick={checkLabAccess} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full mt-6 py-6 text-xs tracking-widest">⚗️ MENUJU LAB ALKIMIA</button>
              </div>
              <div className={`ghibli-box flex flex-col gap-6 p-8 ${boxBgColor}`}>
                <button onClick={() => { playSfx('blip'); setScreen('shop'); }} className="ghibli-btn w-full text-center py-6 text-xs">🛒 KUNJUNGI TOKO</button>
                <div className="border-t-4 border-dashed border-[#fcd34d] pt-8 mt-4 flex-1 bg-white/30 p-5 rounded-3xl shadow-sm">
                  <p className="text-sm mb-6 text-center text-[#d97706] uppercase tracking-widest font-black">Tas Hasil Lab</p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    {craftedItems.length === 0 ? <span className="text-xs text-[#b45309] font-bold text-center leading-loose bg-white/50 p-3 rounded-xl">Kamu belum meracik apapun di Lab Alkimia.</span> : 
                      craftedItems.map((item, i) => (
                        <span key={i} className="text-4xl bg-white p-3 border-4 border-[#10b981] rounded-2xl shadow-sm" title={item.name}>{item.icon}</span>
                      ))
                    }
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: LAB ALKIMIA (MINI-GAMES) */}
          {screen === 'lab' && (
            <div className={`ghibli-box p-8 md:p-12 ${boxBgColor}`}>
              <div className="flex justify-between items-center mb-10 border-b-4 border-[#34d399] pb-6">
                <button onClick={() => { playSfx('blip'); setScreen('guild'); }} className="ghibli-btn-light !border-[#10b981] !text-[#065f46] text-xs px-6 py-3">&lt; KEMBALI KE PONDOK</button>
                <div className="text-[#065f46] text-2xl font-black tracking-widest uppercase bg-[#a7f3d0] px-6 py-3 rounded-full border-4 border-[#059669]">Lab Alkimia</div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Panel Reaksi / Mini Game */}
                <div className="flex flex-col items-center justify-center bg-white/60 p-8 md:p-10 border-4 border-[#34d399] rounded-3xl min-h-[450px] shadow-sm">
                  
                  {labPhase === 'idle' && (
                    <div className="text-center">
                      <div className="text-9xl mb-10 drop-shadow-md animate-bounce">🍲</div>
                      <p className="text-sm text-[#065f46] font-bold bg-[#a7f3d0] p-4 rounded-2xl border-2 border-[#10b981]">Pilih eksperimen di buku resep untuk mempraktikkan teori sains.</p>
                    </div>
                  )}

                  {labPhase === 'minigame' && activeRecipe && (
                    <div className="w-full">
                      {activeRecipe.levelReq === 1 && (
                        <div className="text-center">
                          <p className="text-sm text-[#065f46] mb-5 uppercase font-black tracking-widest bg-[#a7f3d0] inline-block px-4 py-2 rounded-full border-2 border-[#059669]">Kalibrasi Neraca</p>
                          <p className="text-base text-[#064e3b] mb-8 font-bold bg-[#ecfdf5] p-5 rounded-2xl border-2 border-[#34d399] shadow-sm">Tambahkan atau kurangi beban anak timbangan hingga mencapai target massa!</p>
                          <div className="text-lg text-[#b45309] mb-3 font-black tracking-widest bg-[#fef3c7] inline-block px-4 py-2 rounded-full border-2 border-[#f59e0b]">Target: {labMgState.target}g</div>
                          <div className={`text-5xl text-[#064e3b] mb-10 font-mono font-black p-8 border-4 rounded-3xl transition-colors shadow-inner ${labMgState.weight === labMgState.target ? 'border-[#10b981] bg-[#a7f3d0]' : 'border-[#94a3b8] bg-[#f1f5f9]'}`}>
                            {labMgState.weight}g
                          </div>
                          <div className="flex justify-center gap-4 mb-10">
                            <button onClick={()=> {playSfx('blip'); setLabMgState({...labMgState, weight: labMgState.weight + 50})}} className="ghibli-btn-light px-6 py-4 text-sm">+50g</button>
                            <button onClick={()=> {playSfx('blip'); setLabMgState({...labMgState, weight: labMgState.weight + 10})}} className="ghibli-btn-light px-6 py-4 text-sm">+10g</button>
                            <button onClick={()=> {playSfx('blip'); setLabMgState({...labMgState, weight: Math.max(0, labMgState.weight - 10)})}} className="ghibli-btn-light px-6 py-4 text-sm">-10g</button>
                          </div>
                          <button onClick={submitMiniGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full text-sm py-5">Kalibrasi Sekarang</button>
                        </div>
                      )}

                      {activeRecipe.levelReq === 2 && (
                        <div className="text-center w-full">
                          <p className="text-sm text-[#065f46] mb-5 uppercase font-black tracking-widest bg-[#a7f3d0] inline-block px-4 py-2 rounded-full border-2 border-[#059669]">Fokus Mikroskop</p>
                          <p className="text-base text-[#064e3b] mb-8 font-bold bg-[#ecfdf5] p-5 rounded-2xl border-2 border-[#34d399] shadow-sm">Putar lensa makrometer (Slider) untuk mencari titik fokus sempurna di perbesaran 40x!</p>
                          <div className="bg-white border-6 border-[#94a3b8] rounded-full w-48 h-48 mx-auto mb-10 flex items-center justify-center overflow-hidden relative shadow-[inset_0_10px_20px_rgba(0,0,0,0.1)]">
                             <div className="text-8xl absolute transition-all duration-75" style={{ filter: `blur(${Math.abs(40 - labMgState.focus)}px)` }}>🦠</div>
                          </div>
                          <input type="range" min="0" max="100" value={labMgState.focus} onChange={(e)=> setLabMgState({...labMgState, focus: Number(e.target.value)})} className="w-full mb-10 cursor-pointer" />
                          <button onClick={submitMiniGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full text-sm py-5">Amati Sampel</button>
                        </div>
                      )}

                      {activeRecipe.levelReq === 3 && (
                        <div className="text-center">
                          <p className="text-sm text-[#065f46] mb-5 uppercase font-black tracking-widest bg-[#a7f3d0] inline-block px-4 py-2 rounded-full border-2 border-[#059669]">Distilasi Titik Didih</p>
                          <p className="text-base text-[#064e3b] mb-8 font-bold bg-[#ecfdf5] p-5 rounded-2xl border-2 border-[#34d399] shadow-sm">Panaskan larutan campuran tepat hingga mencapai Titik Didih Alkohol agar bisa menguap dengan sempurna.</p>
                          <div className="text-sm text-[#b45309] mb-4 font-black tracking-widest bg-[#fef3c7] inline-block px-4 py-2 rounded-full border-2 border-[#f59e0b]">Titik Didih Alkohol = 78°C</div>
                          <div className={`text-5xl text-[#064e3b] mb-10 font-mono font-black p-8 border-4 rounded-3xl transition-colors shadow-inner ${labMgState.temp === 78 ? 'border-[#10b981] bg-[#a7f3d0]' : 'border-[#f87171] bg-[#fecaca]'}`}>
                            {labMgState.temp} °C
                          </div>
                          <div className="flex justify-center gap-5 mb-10">
                            <button onClick={()=> {playSfx('hit'); setLabMgState({...labMgState, temp: labMgState.temp + 5})}} className="ghibli-btn !bg-[#ef4444] !text-white !border-[#b91c1c] !shadow-[0_6px_0_#7f1d1d] w-full text-sm py-5">🔥 Pemanas (+5)</button>
                            <button onClick={()=> {playSfx('blip'); setLabMgState({...labMgState, temp: labMgState.temp - 2})}} className="ghibli-btn !bg-[#3b82f6] !text-white !border-[#1d4ed8] !shadow-[0_6px_0_#1e3a8a] w-full text-sm py-5">❄️ Kipas (-2)</button>
                          </div>
                          <button onClick={submitMiniGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full text-sm py-5">Ekstrak Uap</button>
                        </div>
                      )}

                      {activeRecipe.levelReq === 4 && (
                        <div className="text-center">
                          <p className="text-sm text-[#065f46] mb-5 uppercase font-black tracking-widest bg-[#a7f3d0] inline-block px-4 py-2 rounded-full border-2 border-[#059669]">Pemuaian Bimetal</p>
                          <p className="text-base text-[#064e3b] mb-10 font-bold bg-[#ecfdf5] p-5 rounded-2xl border-2 border-[#34d399] shadow-sm">Kuningan memuai lebih panjang dari Besi. Kau harus melengkungkan keping bimetal ke arah Besi (Logam yang muainya kecil) untuk menyambung arus listrik.</p>
                          <div className="flex justify-center gap-6 mb-10">
                            <button onClick={()=> {playSfx('hit'); setLabMgState({action: 'api'})}} className={`ghibli-btn w-full text-sm py-6 ${labMgState.action==='api' ? '!bg-[#ef4444] !text-white !border-[#b91c1c]' : 'ghibli-btn-light'}`}>🔥 Beri Panas</button>
                            <button onClick={()=> {playSfx('blip'); setLabMgState({action: 'es'})}} className={`ghibli-btn w-full text-sm py-6 ${labMgState.action==='es' ? '!bg-[#3b82f6] !text-white !border-[#1d4ed8]' : 'ghibli-btn-light'}`}>❄️ Beri Dingin</button>
                          </div>
                          <button onClick={submitMiniGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full text-sm py-5">Terapkan Energi</button>
                        </div>
                      )}

                      {activeRecipe.levelReq === 5 && (
                        <div className="text-center">
                          <p className="text-sm text-[#065f46] mb-5 uppercase font-black tracking-widest bg-[#a7f3d0] inline-block px-4 py-2 rounded-full border-2 border-[#059669]">Asas Radiasi Kalor</p>
                          <p className="text-base text-[#064e3b] mb-8 font-bold bg-[#ecfdf5] p-5 rounded-2xl border-2 border-[#34d399] shadow-sm">Warna permukaan apa yang paling sempurna untuk menyerap radiasi kalor secara maksimal dari tungku api?</p>
                          <div className="flex flex-col gap-4 mb-10">
                            <button onClick={()=> {playSfx('blip'); setLabMgState({color: 'putih'})}} className={`ghibli-btn text-sm py-5 ${labMgState.color==='putih' ? '!bg-white !text-slate-800 !border-slate-300' : 'ghibli-btn-light'}`}>Putih Mengkilap</button>
                            <button onClick={()=> {playSfx('blip'); setLabMgState({color: 'perak'})}} className={`ghibli-btn text-sm py-5 ${labMgState.color==='perak' ? '!bg-slate-400 !text-white !border-slate-600' : 'ghibli-btn-light'}`}>Perak Terang</button>
                            <button onClick={()=> {playSfx('blip'); setLabMgState({color: 'hitam'})}} className={`ghibli-btn text-sm py-5 ${labMgState.color==='hitam' ? '!bg-slate-900 !text-white !border-black' : 'ghibli-btn-light'}`}>Hitam Kusam</button>
                          </div>
                          <button onClick={submitMiniGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full text-sm py-5">Pilih Permukaan</button>
                        </div>
                      )}

                      {activeRecipe.levelReq === 6 && (
                        <div className="text-center">
                          <p className="text-sm text-[#065f46] mb-5 uppercase font-black tracking-widest bg-[#a7f3d0] inline-block px-4 py-2 rounded-full border-2 border-[#059669]">Respirasi Mitokondria</p>
                          <p className="text-base text-[#064e3b] mb-6 font-bold bg-[#ecfdf5] p-5 rounded-2xl border-2 border-[#34d399] shadow-sm">Pilih 2 molekul utama yang dibutuhkan Mitokondria untuk menghasilkan energi (ATP)!</p>
                          <p className="text-xs text-[#b45309] mb-8 font-black bg-[#fef3c7] p-4 rounded-full border-2 border-[#f59e0b] uppercase tracking-widest inline-block">
                            Terpilih: <span className="text-[#92400e] mx-2 text-base">{labMgState.ing1 || '---'}</span> & <span className="text-[#92400e] mx-2 text-base">{labMgState.ing2 || '---'}</span>
                          </p>
                          <div className="grid grid-cols-2 gap-4 mb-10">
                            {['Glukosa', 'Oksigen', 'Karbon Dioksida', 'Cahaya'].map(ing => (
                              <button key={ing} onClick={()=> {
                                playSfx('blip');
                                if(!labMgState.ing1) setLabMgState({...labMgState, ing1: ing});
                                else if(!labMgState.ing2 && labMgState.ing1 !== ing) setLabMgState({...labMgState, ing2: ing});
                                else setLabMgState({ing1: ing, ing2: ''});
                              }} className={`ghibli-btn text-sm py-6 ${labMgState.ing1===ing || labMgState.ing2===ing ? '!bg-[#10b981] !text-white !border-[#047857]' : 'ghibli-btn-light'}`}>{ing}</button>
                            ))}
                          </div>
                          <button onClick={submitMiniGame} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] w-full text-sm py-5">Lakukan Pembakaran</button>
                        </div>
                      )}
                    </div>
                  )}

                  {labPhase === 'success' && (
                    <div className="text-center animate-slide-up">
                      <div className="text-9xl mb-10 drop-shadow-md animate-bounce">{activeRecipe?.icon}</div>
                      <p className="text-2xl text-[#059669] mb-10 font-black tracking-widest uppercase bg-[#a7f3d0] p-4 rounded-2xl border-4 border-[#10b981]">Eksperimen Berhasil!</p>
                      <button onClick={finishBrewing} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] text-sm px-12 py-6">AMBIL {activeRecipe?.name}</button>
                    </div>
                  )}

                  {labPhase === 'failed' && (
                    <div className="text-center">
                      <div className="text-9xl mb-10 drop-shadow-md shake">💥</div>
                      <p className="text-2xl text-[#be123c] font-black tracking-widest uppercase bg-[#ffe4e6] p-4 rounded-2xl border-4 border-[#f43f5e]">Reaksi Gagal!</p>
                    </div>
                  )}
                </div>

                {/* Panel Resep Berbasis XP */}
                <div className="bg-white/70 p-8 border-4 border-[#34d399] overflow-y-auto max-h-[600px] shadow-sm rounded-3xl relative z-10">
                  <div className="flex justify-between items-center border-b-4 border-[#10b981] pb-5 mb-8 sticky top-0 bg-white/90 backdrop-blur-md z-10 pt-2 px-2 rounded-b-2xl">
                    <h3 className="text-sm text-[#065f46] font-black uppercase tracking-widest">Buku Resep Sains</h3>
                    <div className="bg-[#e0f2fe] px-4 py-2 rounded-full border-2 border-[#38bdf8] shadow-sm">
                      <span className="text-xs text-[#0369a1] font-black tracking-widest">XP: {xp}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    {LAB_RECIPES.map((recipe, i) => {
                      const isUnlocked = xp >= recipe.xpReq;
                      return (
                        <div key={i} className={`p-6 border-4 rounded-3xl transition-all duration-300 ${isUnlocked ? 'border-[#34d399] bg-[#ecfdf5] hover:bg-[#d1fae5] shadow-sm' : 'border-[#cbd5e1] bg-[#f1f5f9] grayscale opacity-70'}`}>
                          <div className="flex justify-between items-center mb-5">
                            <span className="text-6xl bg-white p-4 rounded-2xl shadow-sm">{recipe.icon}</span>
                            <div className="flex-1 ml-6 text-left">
                              <p className="text-sm font-black text-[#065f46] tracking-wider mb-2 uppercase">{isUnlocked ? recipe.name : 'Terkunci'}</p>
                              <p className="text-xs text-[#0f766e] font-semibold leading-relaxed">{isUnlocked ? recipe.desc : `Mencapai pencerahan ${recipe.xpReq} XP untuk membuka.`}</p>
                            </div>
                          </div>
                          <button 
                            disabled={!isUnlocked || labPhase !== 'idle'} 
                            onClick={() => startBrewing(recipe)}
                            className={`ghibli-btn w-full mt-2 py-4 text-xs ${isUnlocked ? '!bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b]' : '!bg-[#cbd5e1] !border-[#94a3b8] !text-[#64748b] !shadow-[0_6px_0_#94a3b8]'}`}
                          >
                            {isUnlocked ? 'MULAI EKSPERIMEN' : `TERKUNCI (${recipe.xpReq} XP)`}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: MATERI (LEARN) */}
          {screen === 'learn' && (
            <div className={`ghibli-box relative p-6 md:p-12 animate-slide-up ${boxBgColor} relative z-10`}>
              <div className="flex justify-between items-center mb-10 border-b-4 border-[#fcd34d] pb-6 sticky top-0 z-20 bg-[#fffbeb]/95 backdrop-blur-md pt-4 rounded-b-3xl px-6 shadow-sm">
                <button onClick={() => { playSfx('blip'); setScreen('guild'); }} className="ghibli-btn-light text-xs px-6 py-3 transition-colors">&lt; KEMBALI KEPONDOK</button>
                <button onClick={useSkillMateri} className="ghibli-btn !bg-[#8b5cf6] !text-white !border-[#5b21b6] !shadow-[0_6px_0_#4c1d95] text-xs flex items-center gap-3 px-6 py-4">
                  ✨ Skill: {(CLASSES as any)[playerClass]?.s1}
                </button>
              </div>
              
              <h2 className="text-2xl md:text-3xl lg:text-4xl mb-12 leading-relaxed text-[#b45309] text-center font-black tracking-wide uppercase px-4">{currentData?.scrollName || 'Buku Kosong'}</h2>
              
              {inventory.includes('grimoire') && (
                <div className="mb-10 bg-[#fef3c7] p-6 border-4 border-[#f59e0b] rounded-3xl text-sm text-[#92400e] text-center font-black tracking-widest shadow-sm">
                  📔 Grimoire Aktif! Klik paragraf mana pun untuk menyimpannya sebagai catatan. (Sisa ruang: {3 - grimoireNotes.length})
                </div>
              )}

              <div className="parchment-scroll relative overflow-hidden">
                {currentData?.content.map((paragraph, idx) => {
                  let pContent = paragraph;
                  if (materiSkillActive && playerClass === 'archer' && currentData.aiKeywords) {
                    currentData.aiKeywords.forEach(kw => { pContent = pContent.replace(new RegExp(kw, 'gi'), `<strong>$&</strong>`); });
                  }
                  if (materiSkillActive && playerClass === 'mage' && currentData.aiSentences) {
                     currentData.aiSentences.forEach(sentence => {
                       if (pContent.includes(sentence)) { pContent = pContent.replace(sentence, `<span class="mage-highlight">${sentence}</span>`); }
                     });
                  }
                  return (
                    <p key={idx} onClick={() => saveToGrimoire(paragraph)} className={`content-font mb-10 relative z-10 transition-all duration-300 ${inventory.includes('grimoire') ? 'cursor-pointer hover:bg-[#fef3c7] p-6 rounded-2xl border-4 border-transparent hover:border-[#fcd34d] shadow-sm' : ''}`} dangerouslySetInnerHTML={{__html: pContent}}></p>
                  );
                })}

                <div className="mt-20 text-center border-t-4 border-dashed border-[#fcd34d] pt-16 relative z-10">
                  {!readChapters.includes(level) ? (
                    <button onClick={finishReading} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] px-10 py-6 w-full md:w-auto text-sm tracking-widest">
                      📜 SAYA TELAH MEMBACA & MEMAHAMI MATERI INI
                    </button>
                  ) : (
                    <div className="bg-[#ecfdf5] border-4 border-[#10b981] p-6 rounded-3xl inline-block shadow-sm">
                      <p className="text-sm text-[#059669] uppercase tracking-widest font-black">✨ Pengetahuan dari gulungan ini telah diserap! ✨</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: DUNGEON (KUIS & BOSS) */}
          {screen === 'dungeon' && currentQuest && (
            <div className={`ghibli-box p-8 md:p-14 transition-colors duration-1000 animate-slide-up ${boxBgColor} relative z-10`}>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b-4 border-[#fcd34d] pb-8 gap-8">
                <div>
                  <h2 className="text-xl md:text-3xl text-[#b45309] font-black tracking-wide uppercase">{currentData?.dungeonName}</h2>
                  <p className={`text-xs md:text-sm mt-4 font-black tracking-widest ${dungeonPhase === 'boss' ? 'text-red-500 bg-red-950 px-4 py-2 rounded-full inline-block border-2 border-red-700 animate-pulse' : 'text-[#d97706] bg-[#fef3c7] px-4 py-2 rounded-full inline-block border-2 border-[#fcd34d]'}`}>
                    {dungeonPhase === 'boss' ? `⚠️ TAHAP BOS: ${bossQIndex + 1}/${currentData?.bossQuests.length} ⚠️` : `Lantai Monster: ${qIndex + 1}/${currentData?.quests.length}`}
                  </p>
                </div>
                <div className="text-left md:text-right w-full md:w-auto flex flex-col sm:flex-row gap-4 relative z-20">
                  <button onClick={handleFleeClick} className="ghibli-btn !bg-[#e11d48] !text-white !border-[#9f1239] !shadow-[0_6px_0_#881337] text-xs px-6 py-4">
                    🏃 LARI (-20 XP)
                  </button>
                  <button onClick={useSkillQuiz} disabled={skill2Uses <= 0 || isAnswering || dungeonPhase === 'warning' || dungeonPhase === 'cleared'} className="ghibli-btn text-xs w-full sm:w-auto px-6 py-4">
                    ✨ Gunakan Skill ({skill2Uses})
                  </button>
                </div>
              </div>

              {/* ---------------- ILUSTRASI BOS (MUNCUL SAAT PERINGATAN / BERTARUNG) ---------------- */}
              {dungeonPhase === 'warning' && (
                <div className="text-center py-20 animate-pulse bg-black/80 rounded-3xl border-6 border-red-900 shadow-[inset_0_0_50px_rgba(220,38,38,0.2)] relative overflow-hidden">
                  
                  {/* Efek Latar Belakang Lingkaran Api */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-700/30 to-transparent"></div>
                  
                  {/* GAMBAR BOS MUNCUL DI SINI MENGGUNAKAN EMOJI RAKSASA */}
                  <div className="text-[150px] md:text-[200px] mx-auto mb-8 drop-shadow-[0_20px_35px_rgba(225,29,72,0.8)] animate-bounce relative z-10" style={{ filter: 'drop-shadow(0 0 40px rgba(239, 68, 68, 0.8))' }}>
                    {currentData?.bossEmoji}
                  </div>
                  
                  <h3 className="text-4xl md:text-6xl text-red-500 mb-10 font-black tracking-widest uppercase relative z-10 drop-shadow-[0_0_15px_red]">⚠️ Bahaya ⚠️</h3>
                  <p className="text-sm md:text-lg text-red-200 leading-loose mb-16 max-w-3xl mx-auto content-font font-bold px-8 relative z-10">{currentData?.bossWarning}</p>
                  <button onClick={triggerBoss} className="ghibli-btn !bg-[#e11d48] !text-white !border-[#9f1239] !shadow-[0_8px_0_#881337] hover:!shadow-[0_12px_0_#881337] text-base px-16 py-8 transition-transform hover:scale-105 rounded-full font-black tracking-widest relative z-10">HADAPI BOS SEKARANG</button>
                </div>
              )}

              {(dungeonPhase === 'normal' || dungeonPhase === 'boss') && (
                <div className="min-h-[400px] animate-fade-in relative">
                  
                  {/* GAMBAR BOS KECIL SAAT BERTARUNG */}
                  {dungeonPhase === 'boss' && !feedback && (
                     <div className="absolute -top-16 -right-6 md:-right-12 text-[100px] md:text-[140px] opacity-90 drop-shadow-[0_15px_25px_rgba(225,29,72,0.6)] animate-pulse pointer-events-none z-20" style={{ filter: 'drop-shadow(0 0 20px rgba(225, 29, 72, 0.5))' }}>
                       {currentData?.bossEmoji}
                     </div>
                  )}

                  <div className={`mb-12 p-8 md:p-12 rounded-3xl shadow-sm quiz-font border-4 relative z-10 ${dungeonPhase === 'boss' ? 'bg-slate-900 border-red-900 text-slate-100 shadow-[0_0_30px_rgba(220,38,38,0.3)]' : 'bg-white border-[#fcd34d] text-[#78350f]'}`}>
                    {currentQuest.q}
                  </div>
                  
                  {!feedback && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                      {currentQuest.options.map((opt: string, i: number) => {
                        const isEliminated = eliminated.includes(opt);
                        const isShaking = shaking === opt;
                        let btnClass = dungeonPhase === 'boss' ? "ghibli-btn-light !bg-slate-800 !border-red-900 !text-slate-200 hover:!bg-slate-700 hover:!border-red-500" : "ghibli-btn-light !bg-white !border-[#d97706] hover:!bg-[#fef3c7]";
                        
                        return (
                          <button key={i} disabled={isEliminated || isAnswering} onClick={() => handleAnswer(opt)}
                            className={`${btnClass} text-left p-6 md:p-8 !rounded-3xl ${isShaking ? 'shake' : ''} ${isEliminated ? 'opacity-30 grayscale cursor-not-allowed !border-gray-300 !shadow-none' : ''}`}
                          >
                            <span className="quiz-font text-base md:text-lg font-bold">{opt}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {/* Panel Penjelasan Otomatis (Edukasi) */}
                  {feedback && (
                    <div className="animate-slide-up relative z-10">
                      <div className={`p-8 md:p-10 border-6 rounded-3xl shadow-sm mb-10 ${dungeonPhase === 'boss' ? (feedback.isCorrect ? 'border-emerald-700 bg-emerald-950 text-emerald-100' : 'border-red-700 bg-red-950 text-red-100') : (feedback.isCorrect ? 'border-[#10b981] bg-[#ecfdf5]' : 'border-[#e11d48] bg-[#fff1f2]')}`}>
                        <h3 className={`text-xl md:text-3xl font-black tracking-widest uppercase mb-6 ${dungeonPhase === 'boss' ? (feedback.isCorrect ? 'text-emerald-400' : 'text-red-500') : (feedback.isCorrect ? 'text-[#059669]' : 'text-[#be123c]')}`}>
                          {feedback.isCorrect ? '✨ TEPAT SEKALI!' : '💥 SALAH!'}
                        </h3>
                        <p className={`text-sm md:text-lg font-bold tracking-wide mb-8 ${dungeonPhase === 'boss' ? (feedback.isCorrect ? 'text-emerald-200' : 'text-red-200') : (feedback.isCorrect ? 'text-[#047857]' : 'text-[#9f1239]')}`}>
                          {feedback.msg}
                        </p>
                        <div className={`bg-white/80 p-6 rounded-2xl border-4 border-dashed border-opacity-50 ${dungeonPhase === 'boss' ? '!bg-black/50 !border-slate-600' : ''}`}>
                          <p className={`text-xs font-black uppercase tracking-widest mb-4 ${dungeonPhase === 'boss' ? 'text-amber-500' : 'text-[#b45309]'}`}>Penjelasan Alkemis:</p>
                          <p className={`content-font text-sm md:text-base leading-relaxed font-semibold ${dungeonPhase === 'boss' ? 'text-slate-300' : 'text-[#78350f]'}`}>{feedback.exp}</p>
                        </div>
                      </div>
                      <button onClick={handleNextPhase} className="ghibli-btn !bg-[#3b82f6] !text-white !border-[#1d4ed8] !shadow-[0_8px_0_#1e3a8a] w-full py-6 text-base font-black tracking-widest">
                        {hp <= 0 ? 'KEMBALI KE PONDOK' : (feedback.isCorrect ? 'LANJUTKAN PERJALANAN ➔' : 'COBA LAGI (RETRY) ➔')}
                      </button>
                    </div>
                  )}

                </div>
              )}

              {dungeonPhase === 'cleared' && (
                <div className="text-center py-24 bg-[#ecfdf5] rounded-3xl border-6 border-[#10b981] shadow-inner animate-fade-in relative z-10">
                  <h3 className="text-5xl md:text-6xl text-[#059669] mb-10 tracking-widest font-black uppercase">BOS KALAH!</h3>
                  <p className="text-sm md:text-base text-[#047857] animate-pulse uppercase tracking-widest font-bold">Menyerap energi alkimia dari dungeon... gerbang terbuka.</p>
                </div>
              )}
            </div>
          )}

          {/* SCREEN: SHOP */}
          {screen === 'shop' && (
            <div className={`ghibli-box p-8 md:p-14 animate-slide-up ${boxBgColor} relative z-10`}>
              <div className="flex justify-between items-center mb-10 border-b-4 border-[#fcd34d] pb-6">
                <button onClick={() => { playSfx('blip'); setScreen('guild'); }} className="ghibli-btn-light text-xs px-6 py-3">&lt; KELUAR TOKO</button>
                <div className="bg-white px-6 py-4 rounded-2xl border-4 border-[#fcd34d] shadow-sm">
                  <p className="text-xl text-[#d97706] tracking-widest font-black">💰 {coins}</p>
                </div>
              </div>
              <h2 className="text-2xl md:text-4xl text-[#b45309] mb-14 text-center uppercase tracking-widest font-black">Toko Pusaka Guild</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {SHOP_ITEMS.map(item => {
                  const count = inventory.filter(i => i === item.id).length;
                  const isOwnedEquip = item.type !== 'consumable' && count > 0;
                  return (
                    <div key={item.id} className="border-6 border-[#d97706] p-8 text-center flex flex-col items-center justify-between gap-6 bg-[#fffbeb] rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                      <span className="text-7xl py-6 drop-shadow-md animate-bounce">{item.icon}</span>
                      <div className="flex flex-col justify-start w-full border-t-4 border-dashed border-[#fcd34d] pt-6 flex-1">
                        <p className="text-xs md:text-sm text-[#92400e] font-black mb-4 tracking-wide uppercase">{item.name} {item.type === 'consumable' && count > 0 ? `(x${count})` : ''}</p>
                        <p className="text-xs text-[#b45309] leading-relaxed min-h-[50px] content-font font-bold">{item.desc}</p>
                      </div>
                      <button disabled={isOwnedEquip || coins < item.price} onClick={() => buyItem(item)} className="ghibli-btn w-full mt-6 py-5 text-xs">
                        {isOwnedEquip ? 'TERBELI' : `Beli: ${item.price} Koin`}
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* JUAL BARANG LAB */}
              <h2 className="text-xl md:text-2xl text-[#059669] mb-10 text-center font-black uppercase tracking-widest border-t-6 border-dashed border-[#34d399] pt-12">Jual Hasil Eksperimen Lab</h2>
              <div className="bg-[#ecfdf5] p-8 rounded-3xl border-6 border-[#10b981] shadow-inner">
                {craftedItems.length === 0 ? <p className="text-center text-sm text-[#047857] font-bold py-10 content-font">Tas Hasil Lab kosong. Belajarlah bereksperimen di Laboran!</p> : 
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-[400px] overflow-y-auto pr-4">
                    {craftedItems.map((item, i) => (
                      <div key={i} className="flex justify-between items-center bg-white p-5 border-4 border-[#34d399] rounded-2xl shadow-sm hover:bg-[#a7f3d0] transition-colors">
                        <div className="flex items-center gap-5">
                          <span className="text-4xl drop-shadow-sm">{item.icon}</span>
                          <span className="text-xs text-[#065f46] font-black tracking-wide uppercase">{item.name}</span>
                        </div>
                        <button onClick={() => sellCraftedItem(i)} className="ghibli-btn !bg-[#10b981] !text-white !border-[#047857] !shadow-[0_6px_0_#064e3b] py-4 px-6 text-[10px]">
                          JUAL +{item.price}💰
                        </button>
                      </div>
                    ))}
                  </div>
                }
              </div>

            </div>
          )}

        </div>
      )}
    </div>
  );
}
// END OF FILE