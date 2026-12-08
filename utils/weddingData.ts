// ============================================================================
// DATA KLIEN UNDANGAN PERNIKAHAN (HEIRLOOM VINTAGE EDITION — AYU & KASEP)
// TODO: Sesuaikan nama lengkap, orang tua, tanggal, venue, dan rekening asli klien.
// ============================================================================

export const WEDDING_DATA = {
  // Identitas Ringkas
  coupleShort: "Ayu & Kasep",
  coupleInitials: "A & K",
  monogramLeft: "A",
  monogramRight: "K",
  shortDate: "16 . 01 . 2027",
  romanDate: "XVI · I · MMXXVII",
  yearOnly: "2027",
  eventIsoDate: "2027-01-16T09:00:00+07:00", // TODO: Tanggal & jam akad (WIB +07:00)

  // Data Google Calendar (Format UTC: WIB - 7 jam)
  calendar: {
    title: "The Wedding of Ayu & Kasep",
    details:
      "Undangan Pernikahan Ayu & Kasep. Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kehormatan bagi kami.",
    location:
      "Grand Ballroom Heritage Hotel, Jl. Contoh Raya No. 88, Kecamatan Kota, Indonesia",
    datesUtc: "20270116T020000Z/20270116T080000Z", // 09:00 - 15:00 WIB
  },

  // Kutipan Ayat / Quote
  quote: {
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    source: "Q.S. Ar-Rum : 21",
  },

  // Data Mempelai Wanita
  bride: {
    nickname: "Ayu",
    fullName: "Ayu Rahmaswari", // TODO: Ganti nama lengkap mempelai wanita
    childOrder: "Putri Pertama dari pasangan", // TODO
    fatherName: "Bapak [Nama Ayah Mempelai Wanita]", // TODO
    motherName: "Ibu [Nama Ibu Mempelai Wanita]", // TODO
    instagram: "ayurahmaswari", // TODO (tanpa @)
    photo: "/aset_gambar/bride.webp",
  },

  // Data Mempelai Pria
  groom: {
    nickname: "Kasep",
    fullName: "Kasep Pratama", // TODO: Ganti nama lengkap mempelai pria
    childOrder: "Putra Kedua dari pasangan", // TODO
    fatherName: "Bapak [Nama Ayah Mempelai Pria]", // TODO
    motherName: "Ibu [Nama Ibu Mempelai Pria]", // TODO
    instagram: "kaseppratama", // TODO (tanpa @)
    photo: "/aset_gambar/groom.webp",
  },

  // Jadwal Acara
  events: {
    akad: {
      romanNumeral: "I",
      title: "AKAD NIKAH",
      dayDate: "Sabtu, 16 Januari 2027", // TODO
      time: "09.00 WIB — Selesai", // TODO
      venue: "Grand Ballroom Heritage Hotel", // TODO
      address: "Jl. Contoh Raya No. 88, Kecamatan Kota, Indonesia", // TODO
      mapsUrl: "https://maps.google.com/?q=Grand+Ballroom+Hotel", // TODO
    },
    resepsi: {
      romanNumeral: "II",
      title: "RESEPSI PERNIKAHAN",
      dayDate: "Sabtu, 16 Januari 2027", // TODO
      time: "11.00 WIB — 15.00 WIB", // TODO
      venue: "Grand Ballroom Heritage Hotel", // TODO
      address: "Jl. Contoh Raya No. 88, Kecamatan Kota, Indonesia", // TODO
      mapsUrl: "https://maps.google.com/?q=Grand+Ballroom+Hotel", // TODO
    },
    mapsEmbedUrl:
      "https://www.google.com/maps?q=-6.200000,106.816666&hl=id&z=14&output=embed", // TODO
    primaryLocationLabel:
      "Jl. Contoh Raya No. 88, Kecamatan Kota, Provinsi Indonesia 12345", // TODO
    primaryMapsUrl: "https://maps.google.com/?q=-6.200000,106.816666", // TODO
  },

  // 4 Babak Love Story (Contoh — TODO: sesuaikan dengan kisah klien)
  loveStory: [
    {
      year: "2021",
      chapter: "Babak I",
      title: "Pertemuan Pertama",
      description:
        "Di sebuah sore yang teduh di sudut kedai kopi klasik, percakapan sederhana pertama kami mengalir begitu alami — seakan waktu sengaja melambat untuk mempertemukan dua hati.",
      image: "/aset_gambar/story-1.webp",
    },
    {
      year: "2023",
      chapter: "Babak II",
      title: "Tumbuh Bersama",
      description:
        "Melewati musim demi musim dengan tawa, perjalanan kecil, dan saling menguatkan dalam setiap langkah. Dari sekadar teman bercerita, kami menemukan makna pulang yang sesungguhnya.",
      image: "/aset_gambar/story-2.webp",
    },
    {
      year: "2025",
      chapter: "Babak III",
      title: "Janji & Lamaran",
      description:
        "Diiringi doa hangat kedua keluarga besar, sebuah niat tulus pun diikrarkan. Kami melangkah lebih dekat menuju ikatan suci dengan penuh syukur dan ketenangan hati.",
      image: "/aset_gambar/story-3.webp",
    },
    {
      year: "2027",
      chapter: "Babak IV",
      title: "Menuju Selamanya",
      description:
        "Hari yang telah lama kami nantikan akhirnya tiba. Dengan mengucap bismillah, kami siap merangkai babak baru kehidupan bersama dalam naungan cinta dan keberkahan.",
      image: "/aset_gambar/story-4.webp",
    },
  ],

  // Amplop Digital & Alamat Kirim Kado
  gifts: {
    introText:
      "Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila memberi merupakan ungkapan tanda kasih, Anda dapat menyampaikannya melalui:",
    accounts: [
      {
        id: "mandiri",
        bankName: "BANK MANDIRI",
        bankLabel: "Mandiri",
        accountNumber: "1234 5678 9012", // TODO
        rawAccountNumber: "123456789012", // TODO
        accountHolder: "Kasep Pratama", // TODO
      },
      {
        id: "bni",
        bankName: "BANK BNI",
        bankLabel: "BNI",
        accountNumber: "0987 6543 2109", // TODO
        rawAccountNumber: "098765432109", // TODO
        accountHolder: "Ayu Rahmaswari", // TODO
      },
    ],
    physicalGift: {
      recipientName: "Ayu & Kasep", // TODO
      phone: "0812-3456-7890", // TODO
      address:
        "Jl. Contoh Alamat Kirim Kado No. 12, RT 01/RW 02, Kel. Contoh, Kec. Kota, Indonesia 12345", // TODO
    },
  },

  // Penutup & Branding
  closing: {
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Terima kasih telah menjadi bagian dari kisah indah kami.",
    brandLabel: "Heirloom Vintage Edition",
    studioName: "Aksenraras & Subahgroup",
  },

  // Musik Latar
  musicSrc: "/aset_music/wedding-theme.mp3",
};
