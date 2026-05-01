import { getDb } from "./db";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

const categories = [
  {
    id: uuidv4(),
    name: "Doa Harian",
    slug: "doa-harian",
    description: "Doa-doa yang biasa dibacakan setiap hari oleh umat Katolik",
    icon: "☀️",
  },
  {
    id: uuidv4(),
    name: "Doa Rosario",
    slug: "doa-rosario",
    description:
      "Doa-doa dalam rangkaian Rosario Kudus Bunda Maria",
    icon: "📿",
  },
  {
    id: uuidv4(),
    name: "Doa Misa",
    slug: "doa-misa",
    description: "Doa-doa yang dibacakan selama Perayaan Ekaristi Kudus",
    icon: "⛪",
  },
  {
    id: uuidv4(),
    name: "Doa Novena",
    slug: "doa-novena",
    description: "Doa-doa novena untuk berbagai keperluan dan devosi",
    icon: "🕯️",
  },
  {
    id: uuidv4(),
    name: "Doa Sakramen",
    slug: "doa-sakramen",
    description: "Doa-doa berkaitan dengan sakramen-sakramen Gereja Katolik",
    icon: "✝️",
  },
  {
    id: uuidv4(),
    name: "Doa Khusus",
    slug: "doa-khusus",
    description: "Doa-doa untuk keperluan dan situasi khusus",
    icon: "🙏",
  },
];

function getPrayers(categoryMap: Record<string, string>) {
  return [
    // Doa Harian
    {
      id: uuidv4(),
      title: "Tanda Salib",
      content:
        "Dalam nama Bapa, dan Putera, dan Roh Kudus. Amin.",
      latin_text:
        "In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 1,
    },
    {
      id: uuidv4(),
      title: "Bapa Kami",
      content:
        "Bapa kami yang ada di surga, dimuliakanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi seperti di dalam surga. Berilah kami rezeki pada hari ini dan ampunilah kesalahan kami, seperti kami pun mengampuni yang bersalah kepada kami; dan janganlah masukkan kami ke dalam pencobaan, tetapi bebaskanlah kami dari yang jahat. Amin.",
      latin_text:
        "Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 2,
    },
    {
      id: uuidv4(),
      title: "Salam Maria",
      content:
        "Salam Maria, penuh rahmat, Tuhan sertamu, terpujilah engkau di antara wanita, dan terpujilah buah tubuhmu, Yesus. Santa Maria, Bunda Allah, doakanlah kami yang berdosa ini, sekarang dan waktu kami mati. Amin.",
      latin_text:
        "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 3,
    },
    {
      id: uuidv4(),
      title: "Kemuliaan",
      content:
        "Kemuliaan kepada Bapa, dan Putera, dan Roh Kudus, seperti pada permulaan, sekarang, selalu, dan sepanjang segala abad. Amin.",
      latin_text:
        "Gloria Patri, et Filio, et Spiritui Sancto, sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 4,
    },
    {
      id: uuidv4(),
      title: "Aku Percaya (Syahadat Para Rasul)",
      content:
        "Aku percaya akan Allah, Bapa yang Mahakuasa, Pencipta langit dan bumi. Dan akan Yesus Kristus, Putera-Nya yang tunggal, Tuhan kita. Yang dikandung dari Roh Kudus, dilahirkan oleh Perawan Maria. Yang menderita sengsara, dalam pemerintahan Pontius Pilatus, disalibkan, wafat dan dimakamkan. Yang turun ke tempat penantian, pada hari ketiga bangkit dari antara orang mati. Yang naik ke surga, duduk di sebelah kanan Allah Bapa yang Mahakuasa. Dari situ Ia akan datang mengadili orang yang hidup dan yang mati. Aku percaya akan Roh Kudus, Gereja Katolik yang kudus, persekutuan para kudus, pengampunan dosa, kebangkitan badan, kehidupan kekal. Amin.",
      latin_text:
        "Credo in Deum Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 5,
    },
    {
      id: uuidv4(),
      title: "Doa Pagi",
      content:
        "Allah Bapa yang Mahabaik, aku bersyukur kepada-Mu karena Engkau membiarkan aku bangun pagi ini dengan sehat. Aku mempersembahkan kegiatan hari ini kepada-Mu. Berkati dan lindungilah aku sepanjang hari ini. Berilah aku kekuatan untuk melaksanakan kehendak-Mu dan menjauhi dosa. Semoga segala yang kuperbuat hari ini berkenan di hati-Mu. Demi Yesus Kristus, Tuhan dan Pengantara kami. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-harian"],
      order_index: 6,
    },
    {
      id: uuidv4(),
      title: "Doa Malam",
      content:
        "Allah Bapa yang penuh kasih, hari ini telah berlalu. Aku bersyukur atas segala rahmat dan berkat yang telah Engkau curahkan kepadaku. Ampunilah segala kesalahan dan dosaku hari ini. Lindungilah aku di malam ini dari segala bahaya. Berilah aku istirahat yang tenang dan damai. Aku serahkan diriku, keluargaku, dan semua orang yang kukasihi ke dalam tangan-Mu. Demi Yesus Kristus, Tuhan kami. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-harian"],
      order_index: 7,
    },
    {
      id: uuidv4(),
      title: "Doa Sebelum Makan",
      content:
        "Ya Allah Bapa, berkatilah kami dan makanan minuman ini, yang kami terima dari kemurahan-Mu. Demi Kristus, Tuhan kami. Amin.",
      latin_text:
        "Benedic nos, Domine, et haec tua dona quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 8,
    },
    {
      id: uuidv4(),
      title: "Doa Sesudah Makan",
      content:
        "Kami bersyukur kepada-Mu, ya Allah yang Mahakuasa, atas segala pemberian-Mu. Engkau hidup dan berkuasa kini dan sepanjang masa. Amin.",
      latin_text:
        "Agimus tibi gratias, omnipotens Deus, pro universis beneficiis tuis, qui vivis et regnas in saecula saeculorum. Amen.",
      category_id: categoryMap["doa-harian"],
      order_index: 9,
    },
    // Doa Rosario
    {
      id: uuidv4(),
      title: "Cara Berdoa Rosario",
      content:
        "Rosario dimulai dengan Tanda Salib, kemudian:\n\n1. Aku Percaya (Syahadat Para Rasul)\n2. Bapa Kami (1x)\n3. Salam Maria (3x) untuk iman, harapan, dan kasih\n4. Kemuliaan (1x)\n\nSetiap Peristiwa (ada 5 peristiwa):\n1. Sebutkan peristiwa yang direnungkan\n2. Bapa Kami (1x)\n3. Salam Maria (10x)\n4. Kemuliaan (1x)\n5. Doa Fatima\n\nSetelah 5 peristiwa:\n1. Salam, Ratu Surga (Salve Regina)\n2. Doa Penutup Rosario\n3. Tanda Salib",
      latin_text: "",
      category_id: categoryMap["doa-rosario"],
      order_index: 1,
    },
    {
      id: uuidv4(),
      title: "Salam Ratu Surga (Salve Regina)",
      content:
        "Salam, Ratu Surga, Bunda yang murah hati, pengharapan dan kemanisan hidup kami, salam. Kepada-Mu kami berseru, putera-puteri Hawa yang terbuang ini. Kepada-Mu kami mengeluh, menangis dan meratap di lembah air mata ini. Maka sudilah, ya Pengantara kami, mengarahkan matamu yang penuh belas kasih kepada kami. Dan setelah pembuangan ini, tunjukkanlah Yesus, buah tubuhmu yang terpuji, kepada kami. Ya murah hati, ya manis, ya Perawan Maria. Amin.",
      latin_text:
        "Salve, Regina, Mater misericordiae, vita, dulcedo, et spes nostra, salve. Ad te clamamus, exsules filii Hevae, ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia, ergo, advocata nostra, illos tuos misericordes oculos ad nos converte; et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, O pia, O dulcis Virgo Maria. Amen.",
      category_id: categoryMap["doa-rosario"],
      order_index: 2,
    },
    {
      id: uuidv4(),
      title: "Doa Fatima",
      content:
        "Ya Yesus, ampunilah dosa kami, bebaskanlah kami dari api neraka, bimbinglah semua jiwa ke surga, terutama mereka yang paling membutuhkan kerahiman-Mu. Amin.",
      latin_text:
        "O mi Iesu, dimitte nobis debita nostra, salva nos ab igne inferiori, perduc in caelum omnes animas, praesertim eas, quae misericordiae tuae maxime indigent. Amen.",
      category_id: categoryMap["doa-rosario"],
      order_index: 3,
    },
    {
      id: uuidv4(),
      title: "Peristiwa Gembira",
      content:
        "Peristiwa Gembira (Senin & Sabtu):\n\n1. Peristiwa Pertama: Malaikat Gabriel Memberitakan Kabar Gembira kepada Maria\n\"Dan sesampainya di tempat itu, malaikat itu berkata: 'Salam, hai engkau yang dikaruniai, Tuhan menyertai engkau.'\" (Luk 1:28)\n\n2. Peristiwa Kedua: Maria Mengunjungi Elisabet\n\"Ketika Elisabet mendengar salam Maria, melonjaklah anak yang di dalam rahimnya, dan Elisabet pun penuh dengan Roh Kudus.\" (Luk 1:41)\n\n3. Peristiwa Ketiga: Yesus Dilahirkan di Betlehem\n\"Lalu ia melahirkan seorang anak laki-laki, anaknya yang sulung, lalu dibungkusnya dengan lampin dan dibaringkannya di dalam palungan.\" (Luk 2:7)\n\n4. Peristiwa Keempat: Yesus Dipersembahkan di Bait Allah\n\"Mereka membawa Dia ke Yerusalem untuk menyerahkan-Nya kepada Tuhan.\" (Luk 2:22)\n\n5. Peristiwa Kelima: Yesus Diketemukan di Bait Allah\n\"Sesudah tiga hari mereka menemukan Dia di Bait Allah; Ia sedang duduk di tengah-tengah alim ulama.\" (Luk 2:46)",
      latin_text: "",
      category_id: categoryMap["doa-rosario"],
      order_index: 4,
    },
    {
      id: uuidv4(),
      title: "Peristiwa Terang",
      content:
        "Peristiwa Terang (Kamis):\n\n1. Peristiwa Pertama: Yesus Dibaptis di Sungai Yordan\n\"Lalu tampaklah langit terbuka dan Roh Allah seperti burung merpati turun ke atas-Nya.\" (Mat 3:16)\n\n2. Peristiwa Kedua: Yesus Menyatakan Diri dalam Pesta Perkawinan di Kana\n\"Itulah tanda pertama yang dibuat Yesus; hal itu terjadi di Kana, tanah Galilea.\" (Yoh 2:11)\n\n3. Peristiwa Ketiga: Yesus Mewartakan Kerajaan Allah dan Mengajak Orang untuk Bertobat\n\"Waktunya telah genap; Kerajaan Allah sudah dekat. Bertobatlah dan percayalah kepada Injil!\" (Mrk 1:15)\n\n4. Peristiwa Keempat: Yesus Berubah Rupa di Gunung Tabor\n\"Lalu Yesus berubah rupa di depan mereka; wajah-Nya bercahaya seperti matahari.\" (Mat 17:2)\n\n5. Peristiwa Kelima: Yesus Menetapkan Ekaristi\n\"Inilah tubuh-Ku yang diserahkan bagi kamu; perbuatlah ini menjadi peringatan akan Aku.\" (Luk 22:19)",
      latin_text: "",
      category_id: categoryMap["doa-rosario"],
      order_index: 5,
    },
    // Doa Misa
    {
      id: uuidv4(),
      title: "Pernyataan Tobat (Confiteor)",
      content:
        "Saya mengaku kepada Allah yang Mahakuasa, dan kepada saudara sekalian, bahwa saya telah berdosa, dengan pikiran dan perkataan, dengan perbuatan dan kelalaian. Saya berdosa, saya berdosa, saya sungguh berdosa. Oleh sebab itu saya mohon kepada Santa Perawan Maria, kepada para malaikat dan orang kudus, dan kepada saudara sekalian, supaya mendoakan saya kepada Allah, Tuhan kita.",
      latin_text:
        "Confiteor Deo omnipotenti et vobis, fratres, quia peccavi nimis cogitatione, verbo, opere et omissione: mea culpa, mea culpa, mea maxima culpa. Ideo precor beatam Mariam semper Virginem, omnes Angelos et Sanctos, et vos, fratres, orare pro me ad Dominum Deum nostrum.",
      category_id: categoryMap["doa-misa"],
      order_index: 1,
    },
    {
      id: uuidv4(),
      title: "Kemuliaan (Gloria)",
      content:
        "Kemuliaan kepada Allah di tempat yang Mahatinggi dan damai di bumi kepada orang yang berkenan pada-Nya. Kami memuji Dikau. Kami meluhurkan Dikau. Kami menyembah Dikau. Kami memuliakan Dikau. Kami bersyukur kepada-Mu karena kemuliaan-Mu yang besar. Ya Tuhan Allah, Raja surgawi, Allah Bapa yang Mahakuasa. Ya Tuhan Yesus Kristus, Putera yang tunggal, ya Tuhan Allah, Anak Domba Allah, Putera Bapa. Engkau yang menghapus dosa dunia, kasihanilah kami. Engkau yang menghapus dosa dunia, kabulkanlah doa kami. Engkau yang duduk di sebelah kanan Bapa, kasihanilah kami. Karena hanya Engkaulah Kudus, hanya Engkaulah Tuhan, hanya Engkaulah Mahatinggi, ya Yesus Kristus, bersama Roh Kudus dalam kemuliaan Allah Bapa. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-misa"],
      order_index: 2,
    },
    {
      id: uuidv4(),
      title: "Kudus (Sanctus)",
      content:
        "Kudus, kudus, kuduslah Tuhan, Allah segala kuasa. Surga dan bumi penuh kemuliaan-Mu. Terpujilah Engkau di surga. Diberkatilah yang datang dalam nama Tuhan. Terpujilah Engkau di surga.",
      latin_text:
        "Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth. Pleni sunt caeli et terra gloria tua. Hosanna in excelsis. Benedictus qui venit in nomine Domini. Hosanna in excelsis.",
      category_id: categoryMap["doa-misa"],
      order_index: 3,
    },
    {
      id: uuidv4(),
      title: "Anak Domba Allah (Agnus Dei)",
      content:
        "Anak Domba Allah yang menghapus dosa dunia, kasihanilah kami.\nAnak Domba Allah yang menghapus dosa dunia, kasihanilah kami.\nAnak Domba Allah yang menghapus dosa dunia, berilah kami damai-Mu.",
      latin_text:
        "Agnus Dei, qui tollis peccata mundi, miserere nobis.\nAgnus Dei, qui tollis peccata mundi, miserere nobis.\nAgnus Dei, qui tollis peccata mundi, dona nobis pacem.",
      category_id: categoryMap["doa-misa"],
      order_index: 4,
    },
    // Doa Novena
    {
      id: uuidv4(),
      title: "Novena Hati Kudus Yesus",
      content:
        "Ya Yesus yang Mahakudus, Engkau yang penuh kasih dan kelembutan, aku menaruh kepercayaanku kepada-Mu. Hati Kudus Yesus, aku percaya kepada-Mu. Hati Kudus Yesus, aku berharap pada-Mu. Hati Kudus Yesus, aku mengasihi-Mu. Hati Kudus Yesus, aku menyesal atas segala dosa-dosaku. Ya Hati Kudus Yesus, kasihanilah kami dan seluruh dunia.\n\nYa Bapa yang kekal, aku mempersembahkan kepada-Mu Tubuh dan Darah, Jiwa dan Keallahan Putera-Mu yang sangat kami kasihi, Yesus Kristus Tuhan kami, sebagai silih atas dosa-dosa kami dan dosa-dosa seluruh dunia.\n\nDemi sengsara-Nya yang pedih, kasihanilah kami dan seluruh dunia. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-novena"],
      order_index: 1,
    },
    {
      id: uuidv4(),
      title: "Novena Santa Perawan Maria",
      content:
        "Ya Bunda Maria yang dikandung tanpa noda, doakanlah kami yang berlindung kepadamu.\n\nYa Maria, Bunda yang penuh rahmat, kami berlindung di bawah perlindunganmu. Janganlah menolak permohonan kami dalam keperluan kami, tetapi bebaskanlah kami selalu dari segala bahaya.\n\nYa Perawan Maria yang mulia dan terpuji, ya Bunda kami, ya Pengantara kami, ya Penasehat kami, perkenankan kami kepada Puteramu, serahkanlah kami kepada Puteramu, persembahkanlah kami kepada Puteramu.\n\nSalam Maria... (3x)\n\nYa Maria, Bunda Penghibur, doakanlah kami. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-novena"],
      order_index: 2,
    },
    // Doa Sakramen
    {
      id: uuidv4(),
      title: "Doa Sebelum Komuni",
      content:
        "Tuhan Yesus Kristus, bukan karena jasa-jasaku melainkan karena sabda-Mu yang menghidupkan, aku berani menghampiri meja perjamuan-Mu. Semoga Tubuh dan Darah-Mu yang aku terima bukan mendatangkan hukuman kepadaku, melainkan menjadi obat dan kekuatan bagiku. Ya Tuhan Yesus, aku rindu akan Engkau, datanglah ke dalam hatiku dan tinggallah selama-lamanya bersamaku.",
      latin_text: "",
      category_id: categoryMap["doa-sakramen"],
      order_index: 1,
    },
    {
      id: uuidv4(),
      title: "Doa Sesudah Komuni",
      content:
        "Ya Tuhan Yesus, Engkau telah datang kepadaku. Aku bersyukur kepada-Mu. Tinggallah selalu bersamaku. Semoga aku selalu bersatu dengan-Mu. Janganlah aku terpisah dari-Mu. Engkaulah jalan, kebenaran, dan hidup. Hanya Engkaulah yang dapat memberi kebahagiaan sejati. Kuatkanlah aku dalam iman, harapan, dan kasih. Bantulah aku supaya aku selalu setia kepada-Mu sampai akhir hidupku. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-sakramen"],
      order_index: 2,
    },
    {
      id: uuidv4(),
      title: "Doa Tobat (Sebelum Pengakuan Dosa)",
      content:
        "Ya Allah Bapa yang Mahabaik, aku menyesal atas dosa-dosaku. Aku sungguh tidak layak disebut anak-Mu. Tetapi Engkau penuh kasih dan kerahiman. Oleh karena itu, aku mohon pengampunan-Mu. Semoga dengan pertolongan rahmat-Mu, aku dapat memperbaiki hidupku dan tidak akan berbuat dosa lagi. Demi Yesus Kristus, Putera-Mu dan Tuhan kami, yang hidup dan berkuasa bersama Dikau dalam persatuan Roh Kudus, kini dan sepanjang segala masa. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-sakramen"],
      order_index: 3,
    },
    // Doa Khusus
    {
      id: uuidv4(),
      title: "Doa Santo Fransiskus Asisi",
      content:
        "Tuhan, jadikanlah aku pembawa damai-Mu.\nDi mana ada kebencian, biarkan aku menaburkan cinta.\nDi mana ada luka hati, pengampunan.\nDi mana ada keraguan, iman.\nDi mana ada keputusasaan, harapan.\nDi mana ada kegelapan, terang.\nDi mana ada kesedihan, sukacita.\n\nYa Guru Ilahi,\nsemoga aku tidak mencari untuk dihibur, melainkan menghibur.\nTidak mencari untuk dimengerti, melainkan mengerti.\nTidak mencari untuk dicintai, melainkan mencintai.\nSebab dengan memberi, kami menerima.\nDengan mengampuni, kami diampuni.\nDan dengan mati, kami bangkit untuk hidup kekal. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-khusus"],
      order_index: 1,
    },
    {
      id: uuidv4(),
      title: "Malaikat Tuhan (Angelus)",
      content:
        "Malaikat Tuhan membawa kabar kepada Maria.\nDan ia mengandung dari Roh Kudus.\nSalam Maria...\n\nSesungguhnya aku ini hamba Tuhan.\nJadilah padaku menurut perkataanmu.\nSalam Maria...\n\nSabda itu telah menjadi manusia.\nDan Ia tinggal di antara kita.\nSalam Maria...\n\nDoakanlah kami, ya Santa Bunda Allah.\nSupaya kami pantas menerima janji-janji Kristus.\n\nMarilah kita berdoa:\nYa Allah, dengan kabar yang disampaikan malaikat, kami telah mengetahui bahwa Kristus, Putera-Mu, telah menjadi manusia. Curahkanlah rahmat-Mu ke dalam hati kami, supaya dengan sengsara dan salib-Nya, kami dibawa kepada kemuliaan kebangkitan-Nya. Demi Kristus, Tuhan kami. Amin.",
      latin_text:
        "Angelus Domini nuntiavit Mariae.\nEt concepit de Spiritu Sancto.\nAve Maria...\n\nEcce ancilla Domini.\nFiat mihi secundum verbum tuum.\nAve Maria...\n\nEt Verbum caro factum est.\nEt habitavit in nobis.\nAve Maria...",
      category_id: categoryMap["doa-khusus"],
      order_index: 2,
    },
    {
      id: uuidv4(),
      title: "Doa untuk Orang Sakit",
      content:
        "Ya Tuhan yang penuh belas kasih, lihatlah hamba-Mu yang sedang menderita sakit. Berilah dia kekuatan dan kesabaran dalam menanggung penderitaannya. Sembuhkanlah dia menurut kehendak-Mu yang kudus. Bantulah kami yang mendampinginya, supaya kami dapat memberikan perhatian dan kasih sayang. Demi Yesus Kristus, Tabib Ilahi, yang hidup dan berkuasa sepanjang segala masa. Amin.",
      latin_text: "",
      category_id: categoryMap["doa-khusus"],
      order_index: 3,
    },
    {
      id: uuidv4(),
      title: "Doa untuk Arwah (Requiem)",
      content:
        "Berilah mereka istirahat kekal, ya Tuhan.\nDan semoga terang abadi bersinar bagi mereka.\nSemoga mereka beristirahat dalam damai. Amin.\n\nYa Allah yang Maharahim, berilah pengampunan kepada semua orang beriman yang telah meninggal. Bebaskanlah mereka dari segala hukuman dosa. Semoga dengan rahmat-Mu, mereka layak memandang wajah-Mu di surga. Demi Kristus, Tuhan kami. Amin.",
      latin_text:
        "Requiem aeternam dona eis, Domine.\nEt lux perpetua luceat eis.\nRequiescant in pace. Amen.",
      category_id: categoryMap["doa-khusus"],
      order_index: 4,
    },
    {
      id: uuidv4(),
      title: "Doa Malaikat Pelindung",
      content:
        "Malaikat Allah, pelindungku tersayang, yang oleh belas kasihan Ilahi dipercayakan untuk menjagaku, terangilah, lindungilah, pimpinlah dan bimbinglah aku. Amin.",
      latin_text:
        "Angele Dei, qui custos es mei, me tibi commissum pietate superna, illumina, custodi, rege et guberna. Amen.",
      category_id: categoryMap["doa-khusus"],
      order_index: 5,
    },
  ];
}

export async function seedDatabase() {
  const db = getDb();

  const categoryCount = db
    .prepare("SELECT COUNT(*) as count FROM categories")
    .get() as { count: number };

  if (categoryCount.count > 0) {
    return { message: "Database sudah memiliki data", seeded: false };
  }

  const categoryMap: Record<string, string> = {};

  const insertCategory = db.prepare(
    "INSERT INTO categories (id, name, slug, description, icon) VALUES (?, ?, ?, ?, ?)"
  );
  const insertPrayer = db.prepare(
    "INSERT INTO prayers (id, title, content, latin_text, category_id, order_index) VALUES (?, ?, ?, ?, ?, ?)"
  );

  const transaction = db.transaction(() => {
    for (const cat of categories) {
      insertCategory.run(cat.id, cat.name, cat.slug, cat.description, cat.icon);
      categoryMap[cat.slug] = cat.id;
    }

    const prayers = getPrayers(categoryMap);
    for (const prayer of prayers) {
      insertPrayer.run(
        prayer.id,
        prayer.title,
        prayer.content,
        prayer.latin_text,
        prayer.category_id,
        prayer.order_index
      );
    }

    const adminId = uuidv4();
    const passwordHash = bcrypt.hashSync("admin123", 10);
    db.prepare(
      "INSERT INTO admin_users (id, username, password_hash) VALUES (?, ?, ?)"
    ).run(adminId, "admin", passwordHash);
  });

  transaction();

  return {
    message: "Database berhasil diisi dengan data awal",
    seeded: true,
    categories: categories.length,
    prayers: getPrayers(categoryMap).length,
  };
}
