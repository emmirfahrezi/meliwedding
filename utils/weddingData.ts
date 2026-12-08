// ============================================================================
// DATA KLIEN UNDANGAN PERNIKAHAN (VINTAGE CREAM EDITION)
// TODO: Ganti seluruh placeholder di bawah ini dengan data resmi klien.
// ============================================================================

export const WEDDING_DATA = {
  // Identitas Ringkas
  coupleShort: "Meli & Arya", // TODO: Nama panggilan pasangan
  coupleInitials: "M & A",
  monogramLeft: "M",
  monogramRight: "A",
  shortDate: "16 . 01 . 2027", // TODO: Tanggal singkat acara
  eventIsoDate: "2027-01-16T09:00:00+07:00", // TODO: Waktu target countdown (WIB +07:00)

  // Data Google Calendar (Format UTC: WIB - 7 jam)
  calendar: {
    title: "The Wedding of Meli & Arya",
    details:
      "Undangan Pernikahan Meli Rahmaswari & Arya Sadewa. Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kehormatan bagi kami.",
    location: "Labersa Grand Hotel, Jl. Labersa, Tanah Merah, Kec. Siak Hulu, Kabupaten Kampar, Riau",
    datesUtc: "20270116T020000Z/20270116T080000Z", // 09:00 - 15:00 WIB
  },

  // Kutipan Ayat / Quote
  quote: {
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    source: "Q.S. Ar-Rum : 21",
  },

  // Data Mempelai Wanita
  bride: {
    nickname: "Meli", // TODO
    fullName: "Meli Rahmaswari", // TODO
    childOrder: "Putri Pertama dari pasangan", // TODO
    fatherName: "Bapak [Nama Ayah Mempelai Wanita]", // TODO
    motherName: "Ibu [Nama Ibu Mempelai Wanita]", // TODO
    instagram: "melirahmaswari", // TODO (tanpa @)
    photo: "/aset_gambar/bride.webp",
  },

  // Data Mempelai Pria
  groom: {
    nickname: "Arya", // TODO
    fullName: "Arya Sadewa", // TODO
    childOrder: "Putra Kedua dari pasangan", // TODO
    fatherName: "Bapak [Nama Ayah Mempelai Pria]", // TODO
    motherName: "Ibu [Nama Ibu Mempelai Pria]", // TODO
    instagram: "aryasadewa", // TODO (tanpa @)
    photo: "/aset_gambar/groom.webp",
  },

  // Jadwal Acara
  events: {
    akad: {
      title: "AKAD NIKAH",
      dayDate: "Sabtu, 16 Januari 2027", // TODO
      time: "09.00 WIB - Selesai", // TODO
      venue: "Grand Ballroom Heritage Hotel", // TODO
      address: "Jl. Contoh Raya No. 88, Kecamatan Kota, Indonesia", // TODO
      mapsUrl: "https://maps.google.com/?q=Grand+Ballroom+Hotel", // TODO
    },
    resepsi: {
      title: "RESEPSI",
      dayDate: "Sabtu, 16 Januari 2027", // TODO
      time: "11.00 WIB - 15.00 WIB", // TODO
      venue: "Grand Ballroom Heritage Hotel", // TODO
      address: "Jl. Contoh Raya No. 88, Kecamatan Kota, Indonesia", // TODO
      mapsUrl: "https://maps.google.com/?q=Grand+Ballroom+Hotel", // TODO
    },
    // Embed iframe Google Maps untuk bagian LOKASI
    mapsEmbedUrl:
      "https://www.google.com/maps?q=-6.200000,106.816666&hl=id&z=14&output=embed", // TODO: Ganti koordinat/query venue asli
    primaryLocationLabel:
      "Jl. Contoh Raya No. 88, Kecamatan Kota, Provinsi Indonesia 12345", // TODO
    primaryMapsUrl: "https://maps.google.com/?q=-6.200000,106.816666", // TODO
  },

  // 4 Babak Love Story (Contoh — TODO: sesuaikan dengan kisah klien)
  loveStory: [
    {
      year: "2021",
      title: "Pertemuan Pertama",
      description:
        "Di sebuah sore yang hangat di sudut kedai kopi klasik, percakapan sederhana pertama kami mengalir begitu alami — seakan semesta telah lama menyiapkan ruang bagi dua hati untuk saling menyapa.",
      image: "/aset_gambar/story-1.webp",
    },
    {
      year: "2023",
      title: "Tumbuh Bersama",
      description:
        "Melewati hari-hari penuh tawa, perjalanan kecil, dan saling menguatkan dalam setiap langkah. Dari sekadar rekan bercerita, kami belajar arti rumah yang sesungguhnya di dalam satu sama lain.",
      image: "/aset_gambar/story-2.webp",
    },
    {
      year: "2025",
      title: "Janji & Lamaran",
      description:
        "Dengan restu hangat kedua keluarga besar, sebuah niat tulus diikrarkan. Kami melangkah lebih dekat menuju ikatan suci dengan penuh rasa syukur dan keyakinan.",
      image: "/aset_gambar/story-3.webp",
    },
    {
      year: "2027",
      title: "Menuju Selamanya",
      description:
        "Hari yang dinanti akhirnya tiba. Dengan mengucap bismillah, kami siap merangkai babak baru kehidupan bersama dalam naungan cinta, kasih sayang, dan keberkahan.",
      image: "/aset_gambar/story-4.webp",
    },
  ],

  // Amplop Digital & Alamat Kirim Kado
  gifts: {
    introText:
      "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun apabila memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya melalui:",
    accounts: [
      {
        id: "mandiri",
        bankName: "MANDIRI",
        bankLabel: "Mandiri",
        accountNumber: "1234567890", // TODO
        accountHolder: "Arya Sadewa", // TODO
        accentColor: "#003D79",
      },
      {
        id: "bni",
        bankName: "BNI",
        bankLabel: "BNI",
        accountNumber: "0987654321", // TODO
        accountHolder: "Meli Rahmaswari", // TODO
        accentColor: "#F15A22",
      },
    ],
    physicalGift: {
      recipientName: "Meli Rahmaswari / Arya Sadewa", // TODO
      phone: "0812-3456-7890", // TODO
      address:
        "Jl. Contoh Alamat Kirim Kado No. 12, RT 01/RW 02, Kel. Contoh, Kec. Kota, Indonesia 12345", // TODO
    },
  },

  // Penutup & Branding
  closing: {
    message:
      "We would like to thank you for sharing in our wedding celebration. We are grateful for your presence, warm wishes, and prayers. We look forward to our future together and making more timeless memories with you.",
    brandLabel: "Exclusive Vintage Cream Edition",
    studioName: "Aksenraras & Subahgroup",
  },

  // Musik Latar
  musicSrc: "/aset_music/wedding-theme.mp3",
};
