import json

# Terjemahan lengkap untuk semua bunga
translations = {
    'pink primrose': {
        'description': 'Pink Primrose adalah tanaman berbunga halus dengan kelopak pink lembut. Mekar di awal musim semi dan dikenal karena aroma manisnya serta kemampuan mencerahkan area teduh.',
        'characteristics': ['Mekar awal musim semi', 'Toleran teduh', 'Aroma manis', 'Pertumbuhan kompak'],
        'colors': ['Pink', 'Pink muda'],
        'habitat': 'Taman hutan, perbatasan teduh'
    },
    'hard-leaved pocket orchid': {
        'description': 'Hard-leaved Pocket Orchid adalah spesies anggrek unik dengan bunga berbentuk kantong yang khas. Memiliki daun tebal seperti kulit dan pola mekar yang rumit.',
        'characteristics': ['Bunga berbentuk kantong', 'Daun seperti kulit', 'Pertumbuhan epifit', 'Struktur unik'],
        'colors': ['Kuning', 'Bintik coklat', 'Hijau'],
        'habitat': 'Hutan tropis, lingkungan lembab'
    },
    'canterbury bells': {
        'description': 'Canterbury Bells adalah bunga berbentuk lonceng yang menawan dan menciptakan nuansa taman cottage. Tumbuh pada tangkai tinggi dan menarik penyerbuk.',
        'characteristics': ['Bunga berbentuk lonceng', 'Tangkai tinggi', 'Tanaman dua tahunan', 'Ramah penyerbuk'],
        'colors': ['Biru', 'Pink', 'Putih', 'Ungu'],
        'habitat': 'Taman cottage, perbatasan'
    },
    'sweet pea': {
        'description': 'Sweet Pea adalah bunga merambat yang dicintai karena aromanya yang intens dan kelopak halus seperti kupu-kupu. Populer dalam rangkaian bunga potong.',
        'characteristics': ['Tanaman merambat', 'Aroma intens', 'Kelopak halus', 'Mekar musim semi'],
        'colors': ['Pink', 'Ungu', 'Putih', 'Merah', 'Biru'],
        'habitat': 'Taman, teralis, pagar'
    },
    'english marigold': {
        'description': 'English Marigold, juga dikenal sebagai Pot Marigold atau Calendula, memiliki bunga oranye dan kuning cerah. Memiliki sifat obat dan dapat dimakan.',
        'characteristics': ['Kegunaan obat', 'Kelopak dapat dimakan', 'Mudah tumbuh', 'Mekar lama'],
        'colors': ['Oranye', 'Kuning'],
        'habitat': 'Taman herbal, perbatasan, wadah'
    },
    'tiger lily': {
        'description': 'Tiger Lily adalah bunga mencolok dengan kelopak oranye yang ditutupi bintik-bintik gelap. Dikenal karena penampilannya yang dramatis dan sifatnya yang tangguh.',
        'characteristics': ['Kelopak berbintik', 'Bentuk melengkung', 'Tangkai tinggi', 'Tanaman keras yang kuat'],
        'colors': ['Oranye dengan bintik hitam'],
        'habitat': 'Taman, area naturalisasi'
    },
    'moon orchid': {
        'description': 'Moon Orchid (Phalaenopsis) adalah salah satu varietas anggrek paling populer. Bunganya yang elegan seperti ngengat dapat mekar selama beberapa bulan.',
        'characteristics': ['Mekar tahan lama', 'Bunga berbentuk ngengat', 'Perawatan mudah', 'Tanaman dalam ruangan'],
        'colors': ['Putih', 'Pink', 'Ungu', 'Kuning'],
        'habitat': 'Lingkungan dalam ruangan, daerah tropis'
    },
    'bird of paradise': {
        'description': 'Bird of Paradise adalah bunga eksotis yang menyerupai burung tropis berwarna-warni yang sedang terbang. Berasal dari Afrika Selatan, melambangkan kegembiraan dan surga.',
        'characteristics': ['Bentuk seperti burung', 'Penampilan tropis', 'Tangkai panjang', 'Tanaman arsitektural'],
        'colors': ['Oranye', 'Biru', 'Putih'],
        'habitat': 'Taman tropis, iklim hangat'
    },
    'monkshood': {
        'description': 'Monkshood memiliki bunga berbentuk tudung yang khas pada tangkai tinggi. Meskipun indah, semua bagian tanaman ini sangat beracun.',
        'characteristics': ['Bunga berbentuk tudung', 'Tanaman beracun', 'Tangkai tinggi', 'Mekar akhir musim panas'],
        'colors': ['Biru', 'Ungu', 'Putih'],
        'habitat': 'Taman cottage, tepi hutan'
    },
    'globe thistle': {
        'description': 'Globe Thistle menghasilkan kepala bunga biru bulat sempurna yang berduri. Tahan kekeringan dan menarik lebah serta kupu-kupu.',
        'characteristics': ['Kepala bulat', 'Tekstur berduri', 'Tahan kekeringan', 'Magnet penyerbuk'],
        'colors': ['Biru', 'Biru baja'],
        'habitat': 'Taman kering, padang rumput'
    },
    'snapdragon': {
        'description': 'Snapdragon adalah bunga lucu dengan mekar seperti naga yang terbuka saat ditekan. Tersedia dalam berbagai warna pelangi.',
        'characteristics': ['Mekar berbentuk naga', 'Bunga interaktif', 'Tangkai tinggi', 'Tanaman musiman'],
        'colors': ['Pink', 'Merah', 'Kuning', 'Putih', 'Oranye', 'Ungu'],
        'habitat': 'Taman, perbatasan, wadah'
    },
    "colt's foot": {
        'description': "Colt's Foot adalah bunga awal musim semi dengan mekar kuning cerah seperti dandelion. Daunnya menyerupai bentuk kuku kuda.",
        'characteristics': ['Mekar awal', 'Daun berbentuk kuku', 'Kegunaan obat', 'Menyebar dengan mudah'],
        'colors': ['Kuning'],
        'habitat': 'Pinggir jalan, area terganggu, tepi hutan'
    },
    'king protea': {
        'description': 'King Protea adalah bunga nasional Afrika Selatan, memiliki kepala bunga besar dan dramatis dengan kelopak pink dan putih.',
        'characteristics': ['Kepala bunga besar', 'Simbol nasional', 'Penampilan dramatis', 'Bunga potong tahan lama'],
        'colors': ['Pink', 'Putih', 'Krem'],
        'habitat': 'Fynbos Afrika Selatan, iklim kering'
    },
    'spear thistle': {
        'description': 'Spear Thistle adalah bunga liar dengan mekar ungu seperti sikat dan daun berduri. Merupakan sumber makanan penting untuk kupu-kupu dan goldfinch.',
        'characteristics': ['Daun berduri', 'Mekar ungu', 'Makanan satwa liar', 'Tanaman dua tahunan'],
        'colors': ['Ungu', 'Pink'],
        'habitat': 'Padang rumput, pinggir jalan, area liar'
    },
    'yellow iris': {
        'description': 'Yellow Iris, juga dikenal sebagai Yellow Flag, adalah tanaman pecinta air dengan bunga kuning cerah. Tumbuh subur di kondisi basah dekat kolam dan sungai.',
        'characteristics': ['Pecinta air', 'Mekar cerah', 'Daun seperti pedang', 'Tanaman kolam'],
        'colors': ['Kuning'],
        'habitat': 'Tepi kolam, lahan basah, taman rawa'
    },
    'globe-flower': {
        'description': 'Globe-flower menghasilkan bunga bulat seperti buttercup dalam warna kuning atau oranye cerah. Tumbuh subur di kondisi lembab dan sejuk.',
        'characteristics': ['Mekar berbentuk bulat', 'Pecinta kelembaban', 'Keluarga buttercup', 'Mekar musim semi'],
        'colors': ['Kuning', 'Oranye'],
        'habitat': 'Taman rawa, tepi sungai, padang rumput lembab'
    },
    'purple coneflower': {
        'description': 'Purple Coneflower (Echinacea) adalah bunga liar asli dengan kelopak ungu di sekitar pusat kerucut yang menonjol. Memiliki sifat obat.',
        'characteristics': ['Pusat kerucut menonjol', 'Kegunaan obat', 'Tahan kekeringan', 'Ramah penyerbuk'],
        'colors': ['Ungu', 'Pink'],
        'habitat': 'Taman padang rumput, perbatasan'
    },
    'peruvian lily': {
        'description': 'Peruvian Lily (Alstroemeria) memiliki bunga eksotis seperti anggrek dengan kelopak bergaris. Dihargai karena ketahanan vasanya yang lama.',
        'characteristics': ['Kelopak bergaris', 'Ketahanan vas lama', 'Tanaman rimpang', 'Mekar musim panas'],
        'colors': ['Pink', 'Oranye', 'Kuning', 'Merah', 'Putih'],
        'habitat': 'Taman bunga potong, perbatasan'
    },
    'balloon flower': {
        'description': 'Balloon Flower memiliki kuncup yang mengembang seperti balon sebelum membuka menjadi mekar berbentuk bintang. Tanaman keras menawan dari Asia Timur.',
        'characteristics': ['Kuncup berbentuk balon', 'Bunga berbentuk bintang', 'Pertumbuhan kompak', 'Mekar musim panas'],
        'colors': ['Biru', 'Pink', 'Putih'],
        'habitat': 'Taman batu, perbatasan, wadah'
    },
    'giant white arum lily': {
        'description': 'Giant White Arum Lily (Calla Lily) memiliki bunga putih berbentuk terompet yang elegan. Melambangkan kemurnian dan populer di pernikahan.',
        'characteristics': ['Spathe berbentuk terompet', 'Bentuk elegan', 'Bunga pernikahan', 'Tanaman tepi kolam'],
        'colors': ['Putih', 'Krem'],
        'habitat': 'Tepi kolam, area basah, wadah'
    },
    'fire lily': {
        'description': 'Fire Lily menampilkan bunga oranye-merah yang menyerupai api. Berasal dari Afrika Selatan, mekar di akhir musim panas.',
        'characteristics': ['Bunga seperti api', 'Tanaman umbi', 'Mekar akhir musim panas', 'Tahan kekeringan'],
        'colors': ['Oranye-merah', 'Merah'],
        'habitat': 'Taman batu, taman Mediterania'
    },
    'pincushion flower': {
        'description': 'Pincushion Flower (Scabiosa) memiliki kepala bunga berbentuk kubah dengan benang sari yang menonjol menyerupai jarum di bantal. Bagus untuk kupu-kupu.',
        'characteristics': ['Kepala berbentuk kubah', 'Benang sari seperti jarum', 'Mekar lama', 'Magnet kupu-kupu'],
        'colors': ['Biru', 'Ungu', 'Pink', 'Putih'],
        'habitat': 'Taman cottage, taman padang rumput'
    },
    'fritillary': {
        'description': 'Fritillary memiliki bunga kotak-kotak khas atau berbentuk lonceng gantung. Menambah keindahan unik pada taman musim semi.',
        'characteristics': ['Pola kotak-kotak', 'Berbentuk lonceng', 'Umbi musim semi', 'Tanda unik'],
        'colors': ['Ungu', 'Putih', 'Oranye', 'Kuning'],
        'habitat': 'Taman hutan, area naturalisasi'
    },
    'red ginger': {
        'description': 'Red Ginger adalah tanaman tropis dengan kepala bunga merah berbentuk kerucut yang mencolok. Populer dalam lei Hawaii dan rangkaian tropis.',
        'characteristics': ['Kepala berbentuk kerucut', 'Asal tropis', 'Tahan lama', 'Warna berani'],
        'colors': ['Merah', 'Pink'],
        'habitat': 'Taman tropis, iklim lembab'
    },
    'grape hyacinth': {
        'description': 'Grape Hyacinth menghasilkan kelompok bunga kecil biru seperti anggur. Umbi musim semi yang menawan ini mudah naturalisasi di rumput.',
        'characteristics': ['Kelompok seperti anggur', 'Mekar awal musim semi', 'Naturalisasi mudah', 'Harum'],
        'colors': ['Biru', 'Ungu', 'Putih'],
        'habitat': 'Taman batu, rumput, tepi hutan'
    },
    'corn poppy': {
        'description': 'Corn Poppy adalah poppy merah ikonik dari ladang Eropa. Simbol peringatan dan tumbuh liar di antara tanaman gandum.',
        'characteristics': ['Kelopak halus', 'Bunga liar', 'Menyemai sendiri', 'Simbol peringatan'],
        'colors': ['Merah dengan pusat hitam'],
        'habitat': 'Padang rumput, taman bunga liar, ladang'
    },
    'prince of wales feathers': {
        'description': 'Prince of Wales Feathers (Celosia) memiliki jumbai berbulu seperti api dalam warna-warna cerah. Menambah drama pada taman musim panas.',
        'characteristics': ['Jumbai berbulu', 'Warna cerah', 'Tahan panas', 'Tahan lama'],
        'colors': ['Merah', 'Oranye', 'Kuning', 'Pink', 'Ungu'],
        'habitat': 'Bedengan, perbatasan, wadah'
    },
    'stemless gentian': {
        'description': 'Stemless Gentian menghasilkan bunga biru intens berbentuk terompet dekat tanah. Tanaman alpine yang berharga.',
        'characteristics': ['Warna biru intens', 'Tumbuh rendah', 'Tanaman alpine', 'Berbentuk terompet'],
        'colors': ['Biru tua'],
        'habitat': 'Taman alpine, taman batu'
    },
    'artichoke': {
        'description': 'Artichoke menghasilkan bunga ungu seperti thistle yang menakjubkan jika dibiarkan mekar. Selain makanan, ini adalah tanaman taman arsitektural.',
        'characteristics': ['Mekar seperti thistle', 'Kuncup dapat dimakan', 'Tanaman arsitektural', 'Dedaunan perak'],
        'colors': ['Ungu', 'Biru'],
        'habitat': 'Taman sayur, bedengan hias'
    },
    'sweet william': {
        'description': 'Sweet William adalah favorit taman cottage dengan kelompok bunga harum berjumbai. Tersedia dalam berbagai kombinasi warna.',
        'characteristics': ['Kelopak berjumbai', 'Harum', 'Mekar kelompok', 'Pokok taman cottage'],
        'colors': ['Merah', 'Pink', 'Putih', 'Dua warna'],
        'habitat': 'Taman cottage, perbatasan, taman bunga potong'
    },
    'carnation': {
        'description': 'Carnation adalah bunga tercinta dengan kelopak berkerut dan aroma pedas seperti cengkeh. Populer untuk karangan bunga dan simbolisme.',
        'characteristics': ['Kelopak berkerut', 'Aroma pedas', 'Ketahanan vas lama', 'Makna simbolis'],
        'colors': ['Merah', 'Pink', 'Putih', 'Kuning', 'Ungu'],
        'habitat': 'Taman bunga potong, perbatasan'
    },
    'garden phlox': {
        'description': 'Garden Phlox menghasilkan kelompok besar bunga harum sepanjang musim panas. Pokok taman tanaman keras.',
        'characteristics': ['Kelompok bunga besar', 'Harum', 'Mekar musim panas', 'Tanaman tinggi'],
        'colors': ['Pink', 'Ungu', 'Putih', 'Merah'],
        'habitat': 'Perbatasan tanaman keras, taman cottage'
    },
    'love in the mist': {
        'description': 'Love in the Mist (Nigella) memiliki bunga halus yang dikelilingi dedaunan berbulu. Polong bijinya yang unik dihargai untuk rangkaian kering.',
        'characteristics': ['Dedaunan berbulu', 'Polong biji unik', 'Menyemai sendiri', 'Penampilan halus'],
        'colors': ['Biru', 'Pink', 'Putih'],
        'habitat': 'Taman cottage, taman bunga liar'
    },
    'mexican aster': {
        'description': 'Mexican Aster (Cosmos) memiliki bunga halus seperti daisy pada batang berangin. Mudah tumbuh dan mekar sepanjang musim panas.',
        'characteristics': ['Bunga seperti daisy', 'Batang berangin', 'Mudah tumbuh', 'Mekar lama'],
        'colors': ['Pink', 'Putih', 'Merah', 'Oranye', 'Kuning'],
        'habitat': 'Taman padang rumput, perbatasan, taman bunga potong'
    },
    'alpine sea holly': {
        'description': 'Alpine Sea Holly memiliki bunga dan bracts berduri biru metalik yang khas. Menambah tekstur dan warna unik pada taman kering.',
        'characteristics': ['Warna biru metalik', 'Tekstur berduri', 'Tahan kekeringan', 'Tanaman arsitektural'],
        'colors': ['Biru', 'Biru baja', 'Perak'],
        'habitat': 'Taman kering, taman kerikil, perbatasan'
    },
    'ruby-lipped cattleya': {
        'description': 'Ruby-lipped Cattleya adalah anggrek eksotis dengan bunga besar dan harum yang memiliki bibir berwarna khas. Sering disebut "Ratu Anggrek".',
        'characteristics': ['Bunga besar', 'Harum', 'Bibir berwarna', 'Pertumbuhan epifit'],
        'colors': ['Ungu', 'Pink', 'Putih dengan bibir ruby'],
        'habitat': 'Rumah kaca, lingkungan tropis'
    },
    'cape flower': {
        'description': 'Cape Flower (Nerine) menghasilkan kelompok bunga berkelopak keriting di musim gugur. Berasal dari Afrika Selatan, mekar ketika sebagian besar tanaman memudar.',
        'characteristics': ['Kelopak keriting', 'Mekar musim gugur', 'Tanaman umbi', 'Tahan lama'],
        'colors': ['Pink', 'Merah', 'Putih'],
        'habitat': 'Taman Mediterania, wadah'
    },
    'great masterwort': {
        'description': 'Great Masterwort (Astrantia) memiliki bunga rumit seperti bantal jarum dengan bracts seperti kertas. Tumbuh subur di teduh parsial.',
        'characteristics': ['Mekar seperti bantal jarum', 'Bracts seperti kertas', 'Toleran teduh', 'Mekar lama'],
        'colors': ['Pink', 'Putih', 'Merah', 'Ungu'],
        'habitat': 'Taman hutan, perbatasan teduh'
    },
    'siam tulip': {
        'description': 'Siam Tulip (Curcuma) adalah tanaman tropis yang terkait dengan jahe, menghasilkan bracts seperti tulip dengan bunga tersembunyi. Mekar di musim panas.',
        'characteristics': ['Bracts seperti tulip', 'Asal tropis', 'Tanaman rimpang', 'Mekar musim panas'],
        'colors': ['Pink', 'Ungu', 'Putih'],
        'habitat': 'Taman tropis, wadah'
    },
    'lenten rose': {
        'description': 'Lenten Rose (Hellebore) mekar di akhir musim dingin hingga awal musim semi, memberikan warna selama bulan-bulan tergelap. Tahan rusa.',
        'characteristics': ['Mekar musim dingin', 'Bunga mengangguk', 'Dedaunan hijau abadi', 'Tahan rusa'],
        'colors': ['Ungu', 'Pink', 'Putih', 'Hijau', 'Kuning'],
        'habitat': 'Taman teduh, area hutan'
    },
    'barbeton daisy': {
        'description': 'Barbeton Daisy (Gerbera) adalah bunga ceria dengan mekar daisy besar berwarna-warni. Populer dalam karangan bunga dan wadah.',
        'characteristics': ['Mekar daisy besar', 'Warna berani', 'Batang panjang', 'Bunga potong populer'],
        'colors': ['Merah', 'Oranye', 'Kuning', 'Pink', 'Putih'],
        'habitat': 'Taman, wadah, rumah kaca'
    },
    'daffodil': {
        'description': 'Daffodil adalah bunga musim semi ikonik dengan pusat berbentuk terompet yang dikelilingi kelopak. Melambangkan awal baru dan kelahiran kembali.',
        'characteristics': ['Pusat terompet', 'Mekar musim semi', 'Naturalisasi mudah', 'Tahan rusa'],
        'colors': ['Kuning', 'Putih', 'Oranye', 'Dua warna'],
        'habitat': 'Taman, rumput, tepi hutan'
    },
    'sword lily': {
        'description': 'Sword Lily (Gladiolus) menghasilkan tangkai tinggi bunga berbentuk corong. Dinamai dari daunnya yang berbentuk pedang, dihargai untuk pemotongan.',
        'characteristics': ['Tangkai bunga tinggi', 'Daun berbentuk pedang', 'Mekar musim panas', 'Bunga potong sangat baik'],
        'colors': ['Merah', 'Pink', 'Ungu', 'Kuning', 'Putih', 'Oranye'],
        'habitat': 'Taman bunga potong, perbatasan'
    },
    'poinsettia': {
        'description': 'Poinsettia adalah tanaman Natal yang sangat khas dengan bracts berwarna-warni yang mengelilingi bunga kuning kecil. Berasal dari Meksiko.',
        'characteristics': ['Bracts berwarna-warni', 'Simbol Natal', 'Asal tropis', 'Tanaman dalam ruangan'],
        'colors': ['Merah', 'Putih', 'Pink', 'Marmer'],
        'habitat': 'Lingkungan dalam ruangan, taman tropis'
    },
    'bolero deep blue': {
        'description': 'Bolero Deep Blue adalah varietas Aster dengan bunga daisy biru tua yang kaya. Mekar berlimpah di akhir musim panas dan musim gugur.',
        'characteristics': ['Warna biru tua', 'Bunga seperti daisy', 'Mekar musim gugur', 'Pertumbuhan kompak'],
        'colors': ['Biru tua', 'Ungu-biru'],
        'habitat': 'Perbatasan, wadah, taman musim gugur'
    },
    'wallflower': {
        'description': 'Wallflower adalah bunga musim semi harum yang tumbuh baik di dinding dan area berbatu. Mereka mengisi taman dengan aroma manis.',
        'characteristics': ['Aroma intens', 'Mekar musim semi', 'Tahan kekeringan', 'Menyemai sendiri'],
        'colors': ['Oranye', 'Kuning', 'Merah', 'Ungu'],
        'habitat': 'Dinding, taman batu, perbatasan'
    },
    'marigold': {
        'description': 'Marigold adalah bunga cerah dan mudah tumbuh yang mekar dari musim semi hingga embun beku. Diyakini dapat mengusir hama taman.',
        'characteristics': ['Warna cerah', 'Penangkal hama', 'Mudah tumbuh', 'Mekar lama'],
        'colors': ['Oranye', 'Kuning', 'Merah', 'Dua warna'],
        'habitat': 'Taman, perbatasan, wadah, taman sayur'
    },
    'buttercup': {
        'description': 'Buttercup adalah bunga liar ceria dengan kelopak kuning mengkilap. Anak-anak secara tradisional memegangnya di bawah dagu untuk melihat apakah mereka "suka mentega".',
        'characteristics': ['Kelopak mengkilap', 'Bunga liar', 'Menyebar dengan mudah', 'Mekar musim semi'],
        'colors': ['Kuning'],
        'habitat': 'Padang rumput, rumput, taman bunga liar'
    },
    'oxeye daisy': {
        'description': 'Oxeye Daisy adalah daisy putih klasik dengan pusat kuning. Tumbuh liar di padang rumput dan merupakan simbol musim panas.',
        'characteristics': ['Bentuk daisy klasik', 'Pusat kuning', 'Bunga liar', 'Menyebar dengan mudah'],
        'colors': ['Putih dengan pusat kuning'],
        'habitat': 'Padang rumput, taman bunga liar, pinggir jalan'
    },
    'common dandelion': {
        'description': 'Dandelion adalah bunga liar yang ada di mana-mana dengan mekar kuning cerah dan kepala biji berbulu. Setiap bagian dapat dimakan dan obat.',
        'characteristics': ['Mekar kuning', 'Biji berbulu', 'Tanaman dapat dimakan', 'Sifat obat'],
        'colors': ['Kuning', 'Putih (kepala biji)'],
        'habitat': 'Rumput, padang rumput, di seluruh dunia'
    },
    'petunia': {
        'description': 'Petunia adalah bunga taman populer dengan mekar berbentuk terompet dalam hampir setiap warna. Sangat baik untuk wadah dan keranjang gantung.',
        'characteristics': ['Berbentuk terompet', 'Mekar berlimpah', 'Varietas merambat', 'Aroma malam'],
        'colors': ['Ungu', 'Pink', 'Merah', 'Putih', 'Kuning', 'Dua warna'],
        'habitat': 'Wadah, keranjang gantung, perbatasan'
    },
    'wild pansy': {
        'description': 'Wild Pansy (Viola tricolor) adalah nenek moyang pansy taman. Memiliki bunga kecil yang menawan dengan tanda "wajah".',
        'characteristics': ['Tanda seperti wajah', 'Bunga kecil', 'Menyemai sendiri', 'Tanaman musim dingin'],
        'colors': ['Ungu', 'Kuning', 'Putih', 'Tiga warna'],
        'habitat': 'Tepi hutan, taman bunga liar'
    },
    'primula': {
        'description': 'Primula (keluarga Primrose) mencakup banyak spesies dengan bunga berkelompok. Mereka termasuk yang pertama mekar di musim semi.',
        'characteristics': ['Mekar awal', 'Bunga berkelompok', 'Dedaunan roset', 'Toleran teduh'],
        'colors': ['Kuning', 'Pink', 'Ungu', 'Merah', 'Putih'],
        'habitat': 'Taman hutan, perbatasan teduh'
    },
    'sunflower': {
        'description': 'Sunflower adalah tanaman ikonik dengan kepala bunga besar seperti matahari yang mengikuti matahari. Menghasilkan biji dan minyak yang dapat dimakan.',
        'characteristics': ['Kepala bunga besar', 'Heliotropik', 'Biji dapat dimakan', 'Pertumbuhan tinggi'],
        'colors': ['Kuning', 'Oranye', 'Merah', 'Dua warna'],
        'habitat': 'Taman, ladang, area pertanian'
    },
    'pelargonium': {
        'description': 'Pelargonium (biasa disebut Geranium) adalah tanaman serbaguna dengan kelompok bunga berwarna-warni dan dedaunan aromatik.',
        'characteristics': ['Kelompok bunga', 'Dedaunan aromatik', 'Tahan kekeringan', 'Mekar lama'],
        'colors': ['Merah', 'Pink', 'Putih', 'Salmon', 'Ungu'],
        'habitat': 'Wadah, kotak jendela, bedengan'
    },
    'bishop of llandaff': {
        'description': 'Bishop of Llandaff adalah varietas dahlia menakjubkan dengan bunga merah menyala dan dedaunan perunggu gelap. Tanaman taman klasik.',
        'characteristics': ['Bunga merah menyala', 'Dedaunan gelap', 'Varietas dahlia', 'Mekar musim panas'],
        'colors': ['Merah menyala'],
        'habitat': 'Perbatasan, taman bunga potong'
    },
    'gaura': {
        'description': 'Gaura menghasilkan bunga halus seperti kupu-kupu yang menari pada batang ramping. Mekar dari musim semi hingga musim gugur.',
        'characteristics': ['Bunga seperti kupu-kupu', 'Batang seperti tongkat', 'Mekar lama', 'Tahan kekeringan'],
        'colors': ['Putih', 'Pink'],
        'habitat': 'Perbatasan, taman padang rumput, wadah'
    },
    'geranium': {
        'description': 'Geranium sejati (Cranesbills) adalah tanaman keras yang kuat dengan bunga berbentuk piring dan dedaunan menarik yang sering berubah merah di musim gugur.',
        'characteristics': ['Bunga berbentuk piring', 'Tanaman keras kuat', 'Penutup tanah', 'Warna musim gugur'],
        'colors': ['Pink', 'Ungu', 'Biru', 'Putih'],
        'habitat': 'Perbatasan, penutup tanah, taman cottage'
    },
    'orange dahlia': {
        'description': 'Orange Dahlia menampilkan mekar oranye cerah dalam berbagai bentuk dari sederhana hingga kompleks. Mereka adalah penarik perhatian di taman musim panas.',
        'characteristics': ['Oranye cerah', 'Berbagai bentuk mekar', 'Tanaman umbi', 'Mekar musim panas'],
        'colors': ['Oranye'],
        'habitat': 'Perbatasan, taman bunga potong, wadah'
    },
    'pink-yellow dahlia': {
        'description': 'Pink-Yellow Dahlia memiliki mekar dua warna menakjubkan yang menggabungkan pink dan kuning. Menambah drama pada taman apa pun.',
        'characteristics': ['Mekar dua warna', 'Berbagai bentuk', 'Tanaman umbi', 'Bunga potong sangat baik'],
        'colors': ['Pink dan kuning'],
        'habitat': 'Perbatasan, taman bunga potong'
    },
    'cautleya spicata': {
        'description': 'Cautleya spicata adalah kerabat jahe eksotis dengan bunga merah dan kuning. Menambah nuansa tropis pada taman beriklim sedang.',
        'characteristics': ['Kerabat jahe', 'Penampilan eksotis', 'Toleran teduh', 'Tampilan tropis'],
        'colors': ['Merah dan kuning'],
        'habitat': 'Taman hutan, perbatasan teduh'
    },
    'japanese anemone': {
        'description': 'Japanese Anemone adalah tanaman keras elegan yang mekar di musim gugur dengan bunga halus pada batang tinggi dan kurus. Menerangi taman teduh.',
        'characteristics': ['Mekar musim gugur', 'Batang kurus', 'Bunga halus', 'Toleran teduh'],
        'colors': ['Pink', 'Putih'],
        'habitat': 'Taman hutan, perbatasan teduh'
    },
    'black-eyed susan': {
        'description': 'Black-eyed Susan adalah bunga liar ceria dengan kelopak emas dan pusat gelap. Simbol padang rumput Amerika.',
        'characteristics': ['Pusat gelap', 'Kelopak emas', 'Tahan kekeringan', 'Bunga liar asli'],
        'colors': ['Kuning dengan pusat gelap'],
        'habitat': 'Taman padang rumput, perbatasan'
    },
    'silverbush': {
        'description': 'Silverbush (Convolvulus cneorum) memiliki dedaunan perak dan bunga putih berbentuk corong. Tumbuh subur di iklim Mediterania.',
        'characteristics': ['Dedaunan perak', 'Bunga corong', 'Tahan kekeringan', 'Semak kompak'],
        'colors': ['Putih dengan pusat kuning'],
        'habitat': 'Taman Mediterania, perbatasan kering'
    },
    'californian poppy': {
        'description': 'California Poppy adalah bunga negara bagian California dengan kelopak oranye sutra yang menutup di malam hari. Tumbuh subur di tanah miskin.',
        'characteristics': ['Kelopak sutra', 'Menutup di malam hari', 'Tahan kekeringan', 'Menyemai sendiri'],
        'colors': ['Oranye', 'Kuning', 'Merah', 'Pink'],
        'habitat': 'Padang rumput bunga liar, taman kering'
    },
    'osteospermum': {
        'description': 'Osteospermum (African Daisy) menghasilkan bunga seperti daisy yang menutup dalam cuaca berawan. Mekar berlimpah di musim dingin.',
        'characteristics': ['Bunga seperti daisy', 'Reaktif cuaca', 'Mekar musim dingin', 'Varietas merambat'],
        'colors': ['Ungu', 'Pink', 'Putih', 'Kuning', 'Oranye'],
        'habitat': 'Wadah, perbatasan, taman pesisir'
    },
    'spring crocus': {
        'description': 'Spring Crocus adalah salah satu bunga pertama yang mekar, sering muncul melalui salju. Bunga berbentuk piala menyambut musim semi.',
        'characteristics': ['Mekar sangat awal', 'Muncul dari salju', 'Berbentuk piala', 'Naturalisasi baik'],
        'colors': ['Ungu', 'Kuning', 'Putih', 'Bergaris'],
        'habitat': 'Rumput, taman batu, tepi hutan'
    },
    'bearded iris': {
        'description': 'Bearded Iris memiliki bunga elegan dengan "jenggot" berbulu pada kelopak bawah. Tersedia dalam hampir setiap warna.',
        'characteristics': ['Jenggot berbulu', 'Daun seperti pedang', 'Warna pelangi', 'Rimpang'],
        'colors': ['Ungu', 'Biru', 'Putih', 'Kuning', 'Pink', 'Oranye', 'Hitam'],
        'habitat': 'Perbatasan tanaman keras, taman cottage'
    },
    'windflower': {
        'description': 'Windflower (Anemone) menghasilkan bunga halus yang menari di angin. Spesies berbeda mekar di musim semi atau musim gugur.',
        'characteristics': ['Kelopak halus', 'Gerakan menari', 'Berbagai spesies', 'Mekar musim semi atau gugur'],
        'colors': ['Putih', 'Pink', 'Ungu', 'Merah'],
        'habitat': 'Taman hutan, perbatasan'
    },
    'tree poppy': {
        'description': 'Tree Poppy (Romneya) adalah tanaman besar seperti semak dengan bunga putih besar menyerupai telur mata sapi. Asli California.',
        'characteristics': ['Bunga putih besar', 'Pusat kuning', 'Pertumbuhan semak', 'Tahan kekeringan'],
        'colors': ['Putih dengan pusat kuning'],
        'habitat': 'Taman kering, taman asli California'
    },
    'gazania': {
        'description': 'Gazania menghasilkan bunga seperti daisy yang mencolok dengan pola berani. Mereka membuka di bawah sinar matahari dan menutup di teduh atau malam.',
        'characteristics': ['Pola berani', 'Reaktif matahari', 'Tahan kekeringan', 'Penutup tanah'],
        'colors': ['Oranye', 'Kuning', 'Pink', 'Merah', 'Putih', 'Dua warna'],
        'habitat': 'Taman kering, area pesisir, wadah'
    },
    'azalea': {
        'description': 'Azalea adalah semak berbunga yang menghasilkan massa mekar berwarna-warni di musim semi. Terkait dengan rhododendron.',
        'characteristics': ['Mekar massal', 'Pertumbuhan semak', 'Pecinta asam', 'Tampilan musim semi'],
        'colors': ['Pink', 'Merah', 'Putih', 'Ungu', 'Oranye'],
        'habitat': 'Taman hutan, area teduh'
    },
    'water lily': {
        'description': 'Water Lily adalah tanaman air dengan daun dan bunga mengapung. Simbol kemurnian dan tampil dalam lukisan terkenal Monet.',
        'characteristics': ['Tanaman air', 'Bunga mengapung', 'Daun bulat', 'Inspirasi artistik'],
        'colors': ['Putih', 'Pink', 'Kuning', 'Merah', 'Ungu'],
        'habitat': 'Kolam, taman air'
    },
    'rose': {
        'description': 'Mawar adalah bunga paling dicintai di dunia, melambangkan cinta dan keindahan. Dengan ribuan varietas, mereka menawarkan kemungkinan tanpa batas.',
        'characteristics': ['Kelopak berlapis', 'Batang berduri', 'Harum', 'Bunga simbolik'],
        'colors': ['Merah', 'Pink', 'Putih', 'Kuning', 'Oranye', 'Ungu'],
        'habitat': 'Taman di seluruh dunia, wadah'
    },
    'thorn apple': {
        'description': 'Thorn Apple (Datura) menghasilkan bunga besar berbentuk terompet yang membuka di malam hari. Semua bagian sangat beracun tetapi indah.',
        'characteristics': ['Bunga terompet', 'Mekar malam', 'Sangat beracun', 'Harum di malam hari'],
        'colors': ['Putih', 'Ungu'],
        'habitat': 'Taman malam, iklim hangat'
    },
    'morning glory': {
        'description': 'Morning Glory menghasilkan bunga berbentuk corong yang membuka dengan matahari pagi dan menutup sore hari. Pemanjat yang kuat.',
        'characteristics': ['Mekar pagi', 'Berbentuk corong', 'Pemanjat kuat', 'Menyemai sendiri'],
        'colors': ['Biru', 'Ungu', 'Pink', 'Putih', 'Merah'],
        'habitat': 'Pagar, teralis, arbor'
    },
    'passion flower': {
        'description': 'Passion Flower memiliki mekar rumit dan eksotis yang mewakili penyaliban Kristus. Tanaman merambat yang kuat dengan buah yang dapat dimakan.',
        'characteristics': ['Struktur kompleks', 'Simbolisme religius', 'Tanaman merambat', 'Buah dapat dimakan'],
        'colors': ['Ungu', 'Putih', 'Biru'],
        'habitat': 'Teralis, iklim hangat, wadah'
    },
    'lotus': {
        'description': 'Lotus adalah bunga air suci yang bangkit murni dari air berlumpur. Dihormati dalam Buddhisme dan Hinduisme sebagai simbol pencerahan.',
        'characteristics': ['Simbolisme suci', 'Tanaman air', 'Daun besar', 'Pembersihan diri'],
        'colors': ['Pink', 'Putih'],
        'habitat': 'Kolam, taman air, kuil'
    },
    'toad lily': {
        'description': 'Toad Lily menghasilkan bunga berbintik seperti anggrek di akhir musim gugur. Tumbuh subur di teduh di mana sedikit tanaman lain mekar.',
        'characteristics': ['Bunga berbintik', 'Seperti anggrek', 'Mekar musim gugur', 'Pecinta teduh'],
        'colors': ['Ungu', 'Putih', 'Pola bintik'],
        'habitat': 'Taman teduh, area hutan'
    },
    'anthurium': {
        'description': 'Anthurium memiliki spathe berbentuk hati dan berlilin dalam warna-warna cerah. Sering disebut Flamingo Flower, populer sebagai tanaman hias.',
        'characteristics': ['Spathe berbentuk hati', 'Tekstur berlilin', 'Tahan lama', 'Tanaman tropis dalam ruangan'],
        'colors': ['Merah', 'Pink', 'Putih', 'Ungu', 'Oranye'],
        'habitat': 'Lingkungan dalam ruangan, taman tropis'
    },
    'frangipani': {
        'description': 'Frangipani (Plumeria) menghasilkan bunga sangat harum yang digunakan dalam lei Hawaii. Dikaitkan dengan surga tropis.',
        'characteristics': ['Aroma intens', 'Asal tropis', 'Bunga lei', 'Batang sukulen'],
        'colors': ['Putih', 'Kuning', 'Pink', 'Merah'],
        'habitat': 'Taman tropis, iklim hangat'
    },
    'clematis': {
        'description': 'Clematis adalah ratu tanaman merambat, menghasilkan bunga menakjubkan dalam berbagai bentuk. Disebut "Ratu Tanaman Merambat".',
        'characteristics': ['Tanaman merambat', 'Berbagai bentuk bunga', 'Mekar lama', 'Banyak varietas'],
        'colors': ['Ungu', 'Pink', 'Putih', 'Biru', 'Merah'],
        'habitat': 'Teralis, arbor, dinding'
    },
    'hibiscus': {
        'description': 'Hibiscus menghasilkan bunga tropis besar yang mencolok yang bertahan hanya satu hari tetapi mekar terus-menerus. Digunakan untuk teh dan obat.',
        'characteristics': ['Bunga besar', 'Asal tropis', 'Mekar satu hari', 'Kegunaan obat'],
        'colors': ['Merah', 'Pink', 'Oranye', 'Kuning', 'Putih'],
        'habitat': 'Taman tropis, wadah'
    },
    'columbine': {
        'description': 'Columbine memiliki bunga khas berpalu yang menarik burung kolibri. Mekar halusnya tersedia dalam berbagai kombinasi warna.',
        'characteristics': ['Kelopak berpalu', 'Magnet kolibri', 'Tanaman hutan', 'Menyemai sendiri'],
        'colors': ['Ungu', 'Biru', 'Merah', 'Kuning', 'Putih', 'Dua warna'],
        'habitat': 'Taman hutan, taman cottage'
    },
    'desert-rose': {
        'description': 'Desert Rose adalah semak sukulen dengan bunga seperti mawar. Berasal dari Afrika dan Arabia, menyimpan air di batang bengkaknya.',
        'characteristics': ['Tanaman sukulen', 'Batang bengkak', 'Tahan kekeringan', 'Mekar seperti mawar'],
        'colors': ['Pink', 'Merah', 'Putih'],
        'habitat': 'Taman gurun, wadah'
    },
    'tree mallow': {
        'description': 'Tree Mallow (Lavatera) menghasilkan bunga berlimpah seperti hibiscus sepanjang musim panas. Tumbuh cepat menjadi tanaman seperti semak.',
        'characteristics': ['Bunga seperti hibiscus', 'Tumbuh cepat', 'Kebiasaan semak', 'Mekar berlimpah'],
        'colors': ['Pink', 'Putih', 'Ungu'],
        'habitat': 'Perbatasan, taman cottage'
    },
    'magnolia': {
        'description': 'Magnolia adalah pohon berbunga kuno dengan mekar besar dan harum. Berevolusi sebelum lebah, mengandalkan kumbang untuk penyerbukan.',
        'characteristics': ['Garis keturunan kuno', 'Bunga besar harum', 'Mekar awal musim semi', 'Pohon elegan'],
        'colors': ['Putih', 'Pink', 'Ungu'],
        'habitat': 'Pohon spesimen, taman besar'
    },
    'cyclamen': {
        'description': 'Cyclamen memiliki kelopak elegan yang melengkung ke belakang dan daun bermotif. Mekar di musim gugur dan musim dingin ketika sebagian besar tanaman beristirahat.',
        'characteristics': ['Kelopak melengkung', 'Daun bermotif', 'Mekar musim gugur/dingin', 'Tanaman umbi'],
        'colors': ['Pink', 'Merah', 'Putih', 'Ungu'],
        'habitat': 'Lingkungan dalam ruangan, taman teduh'
    },
    'watercress': {
        'description': 'Watercress menghasilkan bunga putih kecil dan dibudidayakan sebagai sayuran salad pedas. Tumbuh di air bersih yang mengalir.',
        'characteristics': ['Tanaman dapat dimakan', 'Rasa pedas', 'Pertumbuhan air', 'Bergizi'],
        'colors': ['Putih'],
        'habitat': 'Sungai, taman air, sistem hidroponik'
    },
    'canna lily': {
        'description': 'Canna Lily memiliki dedaunan tropis seperti pisang dan tangkai bunga yang berani. Menambah drama pada taman musim panas.',
        'characteristics': ['Dedaunan tropis', 'Bunga berani', 'Rimpang', 'Tumbuh cepat'],
        'colors': ['Merah', 'Oranye', 'Kuning', 'Pink'],
        'habitat': 'Perbatasan tropis, wadah, tepi air'
    },
    'hippeastrum': {
        'description': 'Hippeastrum (sering disebut Amaryllis) menghasilkan bunga terompet spektakuler di dalam ruangan di musim dingin. Tanaman hadiah liburan populer.',
        'characteristics': ['Bunga terompet besar', 'Mekar musim dingin', 'Tanaman umbi', 'Favorit dalam ruangan'],
        'colors': ['Merah', 'Pink', 'Putih', 'Oranye', 'Bergaris'],
        'habitat': 'Wadah dalam ruangan, taman hangat'
    },
    'bee balm': {
        'description': 'Bee Balm (Monarda) memiliki bunga tubular yang menarik lebah, kupu-kupu, dan burung kolibri. Daunnya digunakan untuk teh.',
        'characteristics': ['Bunga tubular', 'Magnet penyerbuk', 'Daun aromatik', 'Tanaman asli'],
        'colors': ['Merah', 'Pink', 'Ungu', 'Putih'],
        'habitat': 'Taman penyerbuk, taman herbal'
    },
    'ball moss': {
        'description': 'Ball Moss adalah tanaman epifit yang terkait dengan lumut Spanyol dan nanas. Tumbuh di cabang pohon tanpa merugikan mereka.',
        'characteristics': ['Pertumbuhan epifit', 'Gumpalan berbentuk bola', 'Tanaman udara', 'Tidak perlu tanah'],
        'colors': ['Hijau-perak', 'Bunga ungu kecil'],
        'habitat': 'Cabang pohon, tampilan tanaman udara'
    },
    'foxglove': {
        'description': 'Foxglove menghasilkan tangkai tinggi bunga tubular yang menarik lebah. Semua bagian sangat beracun tetapi tanaman ini penting secara medis.',
        'characteristics': ['Bunga tubular', 'Tangkai tinggi', 'Sangat beracun', 'Sumber obat'],
        'colors': ['Ungu', 'Pink', 'Putih', 'Kuning'],
        'habitat': 'Taman cottage, tepi hutan'
    },
    'bougainvillea': {
        'description': 'Bougainvillea adalah tanaman merambat tropis yang cerah dengan bracts seperti kertas yang mengelilingi bunga putih kecil. Menciptakan tampilan menakjubkan di iklim hangat.',
        'characteristics': ['Bracts seperti kertas', 'Tanaman merambat kuat', 'Asal tropis', 'Tahan kekeringan'],
        'colors': ['Pink', 'Ungu', 'Merah', 'Oranye', 'Putih'],
        'habitat': 'Iklim hangat, dinding, arbor'
    },
    'camellia': {
        'description': 'Camellia adalah semak elegan dengan bunga seperti mawar yang mekar di musim dingin. Dihargai dalam budaya dan taman Asia.',
        'characteristics': ['Mekar musim dingin', 'Bunga seperti mawar', 'Semak hijau abadi', 'Kerabat tanaman teh'],
        'colors': ['Pink', 'Merah', 'Putih'],
        'habitat': 'Taman teduh, area hutan'
    },
    'mallow': {
        'description': 'Mallow menghasilkan bunga berbentuk cangkir dengan kelopak bergaris khas. Bunga liar yang mudah dan menarik penyerbuk.',
        'characteristics': ['Bunga berbentuk cangkir', 'Kelopak bergaris', 'Mudah tumbuh', 'Bunga liar'],
        'colors': ['Pink', 'Ungu', 'Putih'],
        'habitat': 'Taman bunga liar, padang rumput'
    },
    'mexican petunia': {
        'description': 'Mexican Petunia menghasilkan bunga seperti petunia dan menyebar dengan kuat. Mekar terus-menerus dan toleran kondisi basah atau kering.',
        'characteristics': ['Mekar terus-menerus', 'Kebiasaan menyebar', 'Dapat beradaptasi', 'Bunga seperti petunia'],
        'colors': ['Ungu', 'Pink', 'Putih'],
        'habitat': 'Perbatasan, area basah, penanaman massal'
    },
    'bromelia': {
        'description': 'Bromeliad adalah tanaman tropis eksotis dengan bracts berwarna-warni dan bentuk roset unik. Banyak yang dapat menampung air di cangkir tengahnya.',
        'characteristics': ['Bentuk roset', 'Bracts berwarna-warni', 'Asal tropis', 'Jenis tanaman udara tersedia'],
        'colors': ['Merah', 'Pink', 'Oranye', 'Kuning', 'Ungu'],
        'habitat': 'Lingkungan dalam ruangan, taman tropis'
    },
    'blanket flower': {
        'description': 'Blanket Flower (Gaillardia) menghasilkan mekar ceria merah dan kuning yang menyerupai pola selimut penduduk asli Amerika. Tahan kekeringan.',
        'characteristics': ['Mekar dua warna', 'Pola selimut', 'Tahan kekeringan', 'Bunga liar asli'],
        'colors': ['Merah dan kuning', 'Oranye'],
        'habitat': 'Taman padang rumput, perbatasan kering'
    },
    'trumpet creeper': {
        'description': 'Trumpet Creeper menghasilkan kelompok bunga terompet oranye-merah yang menarik burung kolibri. Tanaman merambat yang kuat dan tumbuh cepat.',
        'characteristics': ['Bunga terompet', 'Magnet kolibri', 'Tanaman merambat kuat', 'Tumbuh cepat'],
        'colors': ['Oranye-merah', 'Kuning'],
        'habitat': 'Pagar, dinding, area alami'
    },
    'blackberry lily': {
        'description': 'Blackberry Lily memiliki bunga oranye berbintik yang menghasilkan kelompok biji menyerupai blackberry. Terkait dengan iris.',
        'characteristics': ['Bunga berbintik', 'Biji seperti blackberry', 'Kerabat iris', 'Menyemai sendiri'],
        'colors': ['Oranye dengan bintik'],
        'habitat': 'Taman cottage, area naturalisasi'
    }
}

# Load file asli
with open('flower_info.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Update dengan terjemahan
for flower_name, translation in translations.items():
    if flower_name in data:
        data[flower_name] = translation

# Simpan file yang sudah diterjemahkan
with open('flower_info.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

# Copy juga ke folder backend
with open('backend/flower_info.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print('✅ File flower_info.json berhasil diterjemahkan!')
print('✅ File backend/flower_info.json berhasil diupdate!')
