export const translations = {
    EN: {
        // Navbar
        nav: {
            brand: '3D Cultural Experience',
            home: 'Home',
            collection: 'Collection',
        },

        // Hero Section
        hero: {
            badge: 'Taiwan Cultural Heritage',
            subtitle: 'An Interactive 3D Cultural Experience',
            description: "Explore Taiwan's most magnificent museums through immersive 3D exhibits",
            cta: 'Discover',
        },

        // Taiwan Info Section
        taiwanInfo: {
            sectionLabel: 'Discover the Island',
            title: 'Taiwan — Ilha Formosa',
            mapLabel: 'Interactive 3D Map',
            dragHint: 'Drag to rotate',
            desc1: 'Taiwan, known historically as <highlight>Ilha Formosa</highlight> — "Beautiful Island" — is a vibrant island nation in East Asia, situated between the East China Sea and the South China Sea.',
            desc2: "Home to over 23 million people, Taiwan is a cultural crossroads where ancient Chinese heritage, indigenous traditions, Japanese influences, and modern innovation converge. Its dramatic landscapes range from towering mountain peaks exceeding 3,000 meters to lush tropical coastlines.",
            desc3: "The island is renowned for its world-class museums that house extraordinary collections of art, history, and science — preserving thousands of years of cultural treasures for future generations.",
            factCapital: 'Capital',
            factCapitalVal: 'Taipei',
            factPopulation: 'Population',
            factPopulationVal: '23.0 Million',
            factArea: 'Area',
            factAreaVal: '36,197 km²',
            factMuseums: 'Museums',
            factMuseumsVal: '700+',
        },

        // Taiwan Map Markers
        mapMarkers: {
            nmns: 'Yunlin Hand Puppet Museum',
            npmSouth: 'Southern Branch of National Palace Museum',  
        },

        // Explore Section
        explore: {
            sectionLabel: 'Collections',
            title: 'Explore by Category',
            description: "Discover Taiwan's most iconic cultural institutions and their extraordinary collections.",
            cta: 'Explore →',
        },

        // Museum Detail
        museumDetail: {
            back: 'Back',
            viewCollection: 'View Museum Collection',
            artifacts: 'Artifacts',
            interactive: 'Interactive',
            experience: 'Experience',
            model3d: 'Interactive 3D Model',
        },

        // Collection Gallery
        gallery: {
            backTo: 'Back to',
            title: 'Collection Gallery',
            description: 'Click on any artifact to explore its history in full 360° detail',
            viewDetails: 'View Details →',
        },

        // Artifact Detail Page
        artifactDetail: {
            backToGallery: 'Back to Gallery',
            about: 'About This Artifact',
            quickFacts: 'Quick Facts',
            photoGallery: 'Photo Gallery',
            clickToEnlarge: 'Click any photo to enlarge',
            photosComingSoon: 'Real photos coming soon — placeholders shown',
            photos: 'photos',
            backToCollection: 'Back to Collection',
            dragToRotate: 'Drag to rotate • Scroll to zoom',
        },

        // Footer
        footer: {
            brand: '3D Cultural Experience',
            tagline: "An immersive journey through Taiwan's cultural heritage • 2026",
            tech: 'Built with React & Three.js',
        },

        // Museum Data
        museums: {
            'southern-palace': {
                name: 'Southern Branch of National Palace Museum',
                shortName: 'Southern Branch of National Palace Museum',
                subtitle: '故宮南院',
                tagline: 'Where Imperial Heritage Meets Modern Vision',
                history: 'The Southern Branch of the National Palace Museum, located in Chiayi County, Taiwan, opened in December 2015 as a companion to the main National Palace Museum in Taipei. Designed by architect Antoine Predock, the building\'s sweeping silhouette symbolizes a Chinese ink brush stroke bridging traditional and contemporary aesthetics. Housing over 680,000 artifacts spanning 5,000 years of Asian art and culture, it has become one of the most significant museum complexes in the Asia-Pacific region, featuring rare jade carvings, ancient bronzes, imperial ceramics, and calligraphy masterpieces.',
                artifacts: {
                    'mathura-stupa-railing': {
                        name: 'Stupa Railing with Yakṣī Śālabhañjikā (塔欄楯)',
                        description: 'A red sandstone stupa railing from the Kuṣāṇa dynasty (2nd–3rd century CE), Mathurā region of India — the first artifact acquired for the Southern Branch of the National Palace Museum.',
                    },
                    'tang-bodhisattva': {
                        name: 'Seated Bodhisattva in Half-Lotus Pose (半跏坐像菩薩)',
                        description: 'A monumental 8th-century Tang Dynasty marble bodhisattva seated in the half-lotus posture, standing 121 cm in overall height.',
                    },
                    'gandhara-bodhisattva-head': {
                        name: 'Head of a Bodhisattva (菩薩頭像)',
                        description: 'A Gandhāran gray schist bodhisattva head from the Kuṣāṇa dynasty (2nd–3rd century CE), exemplifying the Greco-Buddhist style of the northwestern Indian subcontinent.',
                    },
                    'qing-court-belt': {
                        name: 'Court Belt with Pearl-Inlaid Buckle (鑲珠圓版朝服帶)',
                        description: 'A Qing dynasty court belt (朝服帶) from the 18th–19th century, fitted with a circular buckle plate inlaid with pearls.',
                    },
                    'dragon-phoenix-wedding-dress': {
                        name: 'Dragon & Phoenix Wedding Dress (龍鳳褂裙)',
                        description: 'A 20th-century bridal ensemble of gold-embroidered satin featuring traditional dragon and phoenix motifs — the longfenggua wedding attire from the National Museum of Taiwan History Collection.',
                    },
                    'panjin-wedding-garment': {
                        name: 'Gold-Thread Dragon & Phoenix Wedding Garment (盤金繡龍鳳紋婚服)',
                        description: 'A Chinese wedding garment embroidered with dragon and phoenix motifs in pan-jin (盤金) couching — metallic threads laid on the surface and secured with fine silk stitches.',
                    },
                    'qing-gemstone-jar': {
                        name: 'Gold Lidded Jar with Gemstone Inlay (金嵌寶石大蓋罐)',
                        description: 'A Qing dynasty gold covered jar inset with rubies, sapphires, tourmalines, and other coloured gemstones — a masterpiece of Manchu imperial jewel-inlaid goldsmithing.',
                    },
                    'longqing-dragon-teapot': {
                        name: 'Blue-and-White Overhead-Handle Teapot (青花雲龍紋提梁壺)',
                        description: 'A Ming dynasty Longqing-reign (1567–1572) underglaze-blue porcelain teapot with an overhead handle, painted with five-clawed dragons among clouds.',
                    },
                    'san-shi-pan': {
                        name: 'San Shi Pan (散氏盤) — Pan Water Vessel of San',
                        description: 'A late Western Zhou bronze basin bearing a 357-character inscription recording a land-treaty between the states of San and Ze — the oldest preserved land-boundary document in East Asia and one of the Four Great Western Zhou Bronzes.',
                    },
                    'qianlong-duomu-pot': {
                        name: 'Cloisonné Enamel Duomu Pot on Gold Body (金胎掐絲琺瑯多穆壺)',
                        description: 'A Qing Qianlong-reign (1736–1795) gold-bodied cloisonné-enamel ceremonial ewer in the Mongolian-Tibetan duomu form.',
                    },
                },
            },
            'yunlin-puppet': {
                name: 'Yunlin Hand Puppet Museum',
                shortName: 'Puppet Museum',
                subtitle: '雲林布袋戲館',
                tagline: 'Preserving the Living Art of Taiwanese Puppetry',
                history: 'The Yunlin Hand Puppet Museum, located in Huwei Township, Yunlin County, is housed in a restored Japanese colonial-era building from 1931. Dedicated to preserving budaixi (布袋戲), Taiwan\'s traditional hand puppet theater, the museum showcases over 150 years of puppetry evolution — from temple festivals to modern TV adaptations.',
                artifacts: {
                    'sheng-role': {
                        name: 'Sheng (生) — Male Role',
                        description: '"Sheng" refers to male characters in the drama, divided into "Wen Sheng" (scholarly male role) and "Wu Sheng" (martial male role) based on personality.',
                    },
                    'dan-role': {
                        name: 'Dan (旦) — Female Role',
                        description: '"Dan" refers to female characters in the drama, categorized into Zheng Dan, Hua Dan, and Wu Dan according to their attributes.',
                    },
                    'chou-role': {
                        name: 'Chou (丑) — Jester Role',
                        description: '"Chou", known as "Sanhua" in traditional Taiwanese opera, is the comic character who provides comic relief in the drama.',
                    },
                    'za-role': {
                        name: 'Za (雜) — Miscellaneous Role',
                        description: '"Za" refers to the "other" characters in glove puppetry — roles such as demons, ghosts, gods, and Buddhas.',
                    },
                    'mo-role': {
                        name: 'Mo (末) — Elderly Male Role',
                        description: 'The elderly male characters of the drama, commonly known as "Gong Mo" — aged men with white beards and white hair.',
                    },
                    'liong-dragon': {
                        name: 'Liong (龍) — Dragon',
                        description: '"Liong", the Dragon, is a mythical creature in Chinese culture symbolizing good fortune, power, and nobility in folk performances.',
                    },
                },
            },
            
        },
    },

    ID: {
        nav: {
            brand: 'Pengalaman Budaya 3D',
            home: 'Beranda',
            collection: 'Koleksi',
        },

        hero: {
            badge: 'Warisan Budaya Taiwan',
            subtitle: 'Pengalaman Budaya 3D Interaktif',
            description: 'Jelajahi museum-museum Taiwan yang paling megah melalui pameran 3D yang imersif',
            cta: 'Jelajahi',
        },

        taiwanInfo: {
            sectionLabel: 'Temukan Pulau Ini',
            title: 'Taiwan — Ilha Formosa',
            mapLabel: 'Peta 3D Interaktif',
            dragHint: 'Seret untuk memutar',
            desc1: 'Taiwan, yang secara historis dikenal sebagai <highlight>Ilha Formosa</highlight> — "Pulau Cantik" — adalah negara pulau yang dinamis di Asia Timur, terletak di antara Laut China Timur dan Laut China Selatan.',
            desc2: 'Dihuni oleh lebih dari 23 juta orang, Taiwan adalah persimpangan budaya di mana warisan Tiongkok kuno, tradisi penduduk asli, pengaruh Jepang, dan inovasi modern bertemu. Lanskap dramatisnya membentang dari puncak gunung yang menjulang lebih dari 3.000 meter hingga garis pantai tropis yang subur.',
            desc3: 'Pulau ini terkenal dengan museum-museum kelas dunia yang menyimpan koleksi seni, sejarah, dan sains yang luar biasa — melestarikan ribuan tahun harta budaya untuk generasi mendatang.',
            factCapital: 'Ibu Kota',
            factCapitalVal: 'Taipei',
            factPopulation: 'Populasi',
            factPopulationVal: '23,0 Juta',
            factArea: 'Luas',
            factAreaVal: '36.197 km²',
            factMuseums: 'Museum',
            factMuseumsVal: '700+',
        },

        

        explore: {
            sectionLabel: 'Koleksi',
            title: 'Jelajahi Berdasarkan Kategori',
            description: 'Temukan institusi budaya paling ikonik di Taiwan dan koleksi luar biasa mereka.',
            cta: 'Jelajahi →',
        },

        museumDetail: {
            back: 'Kembali',
            viewCollection: 'Lihat Koleksi Museum',
            artifacts: 'Artefak',
            interactive: 'Interaktif',
            experience: 'Pengalaman',
            model3d: 'Model 3D Interaktif',
        },

        gallery: {
            backTo: 'Kembali ke',
            title: 'Galeri Koleksi',
            description: 'Klik artefak mana saja untuk menjelajahi sejarahnya dalam detail 360° penuh',
            viewDetails: 'Lihat Detail →',
        },

        // Artifact Detail Page
        artifactDetail: {
            backToGallery: 'Kembali ke Galeri',
            about: 'Tentang Artefak Ini',
            quickFacts: 'Fakta Singkat',
            photoGallery: 'Galeri Foto',
            clickToEnlarge: 'Klik foto untuk memperbesar',
            photosComingSoon: 'Foto asli segera hadir — placeholder ditampilkan',
            photos: 'foto',
            backToCollection: 'Kembali ke Koleksi',
            dragToRotate: 'Seret untuk memutar • Gulir untuk zoom',
        },

        footer: {
            brand: 'Pengalaman Budaya 3D',
            tagline: 'Perjalanan imersif melalui warisan budaya Taiwan • 2026',
            tech: 'Dibuat dengan React & Three.js',
        },

        museums: {
            'southern-palace': {
                name: 'Southern Branch of National Palace Museum',
                shortName: 'Southern Branch of National Palace Museum',
                subtitle: '故宮南院',
                tagline: 'Di Mana Warisan Kekaisaran Bertemu Visi Modern',
                history: 'Southern Branch of National Palace Museum, terletak di Kabupaten Chiayi, Taiwan, dibuka pada Desember 2015 sebagai pendamping Museum Istana Nasional utama di Taipei. Dirancang oleh arsitek Antoine Predock, siluet bangunan yang mengalir melambangkan sapuan kuas tinta Tiongkok yang menjembatani estetika tradisional dan kontemporer. Menyimpan lebih dari 680.000 artefak yang mencakup 5.000 tahun seni dan budaya Asia.',
                artifacts: {
                    'mathura-stupa-railing': {
                        name: 'Pagar Stupa dengan Yakṣī Śālabhañjikā (塔欄楯)',
                        description: 'Pagar stupa dari batu pasir merah dari dinasti Kuṣāṇa (abad ke-2 hingga ke-3 M), wilayah Mathurā, India — artefak pertama yang diperoleh untuk Southern Branch of National Palace Museum.',
                    },
                    'tang-bodhisattva': {
                        name: 'Bodhisattva Duduk Pose Setengah-Teratai (半跏坐像菩薩)',
                        description: 'Patung bodhisattva marmer Dinasti Tang abad ke-8 yang monumental dalam pose duduk setengah-teratai, dengan tinggi keseluruhan 121 cm.',
                    },
                    'gandhara-bodhisattva-head': {
                        name: 'Kepala Bodhisattva (菩薩頭像)',
                        description: 'Kepala bodhisattva dari batu schist abu-abu Gandhāra, Dinasti Kuṣāṇa (abad ke-2–3 M), contoh gaya Greco-Buddhis dari ujung barat laut anak benua India.',
                    },
                    'qing-court-belt': {
                        name: 'Sabuk Istana dengan Gesper Bertatah Mutiara (鑲珠圓版朝服帶)',
                        description: 'Sabuk istana (朝服帶) Dinasti Qing dari abad ke-18 hingga ke-19, dilengkapi plat gesper bundar bertatah mutiara.',
                    },
                    'dragon-phoenix-wedding-dress': {
                        name: 'Gaun Pengantin Naga & Phoenix (龍鳳褂裙)',
                        description: 'Busana pengantin abad ke-20 dari satin bersulam emas dengan motif naga dan phoenix tradisional — longfenggua dari koleksi National Museum of Taiwan History.',
                    },
                    'panjin-wedding-garment': {
                        name: 'Busana Pengantin Sulam Benang Emas Naga & Phoenix (盤金繡龍鳳紋婚服)',
                        description: 'Busana pengantin Tiongkok bersulam motif naga dan phoenix dengan teknik pan-jin (盤金) — benang logam diletakkan di atas kain dan difiksasi dengan jahitan halus dari benang sutra.',
                    },
                    'qing-gemstone-jar': {
                        name: 'Guci Emas Bertutup Bertatah Permata (金嵌寶石大蓋罐)',
                        description: 'Guci emas bertutup era Dinasti Qing bertatah ruby, safir, turmalin, dan berbagai permata warna-warni — mahakarya kerajinan emas bertatah permata istana Manchu.',
                    },
                    'longqing-dragon-teapot': {
                        name: 'Teko Porselen Biru-Putih Bergagang Atas (青花雲龍紋提梁壺)',
                        description: 'Teko porselen biru-putih era Longqing Dinasti Ming (1567–1572) dengan gagang atas, dilukis naga bercakar lima di antara awan.',
                    },
                    'san-shi-pan': {
                        name: 'San Shi Pan (散氏盤) — Bejana Air Klan San',
                        description: 'Bejana perunggu cekung akhir Dinasti Zhou Barat dengan inskripsi 357 huruf yang mencatat perjanjian tanah antara negara San dan Ze — dokumen perbatasan tanah tertua yang terpelihara di Asia Timur dan salah satu dari Empat Perunggu Besar Zhou Barat.',
                    },
                    'qianlong-duomu-pot': {
                        name: 'Kendi Duomu Email Cloisonné Berbadan Emas (金胎掐絲琺瑯多穆壺)',
                        description: 'Kendi upacara berbadan emas bereamail cloisonné era Qianlong Dinasti Qing (1736–1795) dalam bentuk duomu Mongol-Tibet.',
                    },
                },
            },
            'yunlin-puppet': {
                name: 'Museum Boneka Tangan Yunlin',
                shortName: 'Museum Boneka',
                subtitle: '雲林布袋戲館',
                tagline: 'Melestarikan Seni Hidup Wayang Boneka Taiwan',
                history: 'Museum Boneka Tangan Yunlin, terletak di Kota Huwei, Kabupaten Yunlin, menempati bangunan era kolonial Jepang yang direstorasi dari tahun 1931. Museum ini didedikasikan untuk melestarikan budaixi (布袋戲), teater boneka tangan tradisional Taiwan yang telah menjadi bagian integral budaya lokal selama lebih dari 150 tahun.',
                artifacts: {
                    'sheng-role': {
                        name: 'Sheng (生) — Peran Pria',
                        description: '"Sheng" mengacu pada karakter pria dalam drama, terbagi menjadi "Wen Sheng" (peran pria terpelajar) dan "Wu Sheng" (peran pria bela diri) berdasarkan watak.',
                    },
                    'dan-role': {
                        name: 'Dan (旦) — Peran Wanita',
                        description: '"Dan" mengacu pada karakter wanita dalam drama, dibagi menjadi Zheng Dan, Hua Dan, dan Wu Dan berdasarkan sifatnya.',
                    },
                    'chou-role': {
                        name: 'Chou (丑) — Peran Badut',
                        description: '"Chou", dikenal sebagai "Sanhua" dalam opera tradisional Taiwan, adalah karakter komik yang memberikan hiburan lucu dalam drama.',
                    },
                    'za-role': {
                        name: 'Za (雜) — Peran Serba-serbi',
                        description: '"Za" mengacu pada karakter "lainnya" dalam wayang sarung — peran seperti setan, hantu, dewa, dan Buddha.',
                    },
                    'mo-role': {
                        name: 'Mo (末) — Peran Pria Lanjut Usia',
                        description: 'Karakter pria lanjut usia dalam drama, dikenal sebagai "Gong Mo" — pria tua berjanggut dan berambut putih.',
                    },
                    'liong-dragon': {
                        name: 'Liong (龍) — Naga',
                        description: '"Liong" atau Naga adalah makhluk mitologi dalam budaya Tionghoa yang melambangkan keberuntungan, kekuatan, dan kemuliaan dalam pertunjukan rakyat.',
                    },
                },
            },
            
        },
    },

    TW: {
        nav: {
            brand: '3D文化體驗',
            home: '首頁',
            collection: '典藏',
        },

        hero: {
            badge: '臺灣文化遺產',
            subtitle: '互動式3D文化體驗',
            description: '透過沉浸式3D展覽探索臺灣最壯麗的博物館',
            cta: '探索',
        },

        taiwanInfo: {
            sectionLabel: '發現這座島嶼',
            title: '臺灣 — 福爾摩沙',
            mapLabel: '互動式3D地圖',
            dragHint: '拖曳旋轉',
            desc1: '臺灣，歷史上被稱為<highlight>福爾摩沙</highlight>——「美麗之島」——是位於東亞的充滿活力的島國，坐落在東海與南海之間。',
            desc2: '臺灣擁有超過2300萬人口，是古老中華文化、原住民傳統、日本影響和現代創新交匯的文化十字路口。壯觀的地形從超過3000公尺的高聳山峰延伸到鬱鬱蔥蔥的熱帶海岸線。',
            desc3: '這座島嶼以其世界級博物館聞名，收藏了藝術、歷史和科學的非凡珍品——為後代保存了數千年的文化瑰寶。',
            factCapital: '首都',
            factCapitalVal: '臺北',
            factPopulation: '人口',
            factPopulationVal: '2300萬',
            factArea: '面積',
            factAreaVal: '36,197 平方公里',
            factMuseums: '博物館',
            factMuseumsVal: '700+',
        },

        mapMarkers: {
            nmns: '雲林布袋戲館',
            npmSouth: '故宮南院',
            
        },

        explore: {
            sectionLabel: '典藏',
            title: '依類別探索',
            description: '發現臺灣最具代表性的文化機構及其非凡的收藏。',
            cta: '探索 →',
        },

        museumDetail: {
            back: '返回',
            viewCollection: '瀏覽博物館典藏',
            artifacts: '文物',
            interactive: '互動',
            experience: '體驗',
            model3d: '互動式3D模型',
        },

        gallery: {
            backTo: '返回',
            title: '典藏展廳',
            description: '點擊任一文物，以360°全方位探索其歷史',
            viewDetails: '查看詳情 →',
        },

        // Artifact Detail Page
        artifactDetail: {
            backToGallery: '返回展廳',
            about: '關於此文物',
            quickFacts: '基本資訊',
            photoGallery: '照片展廊',
            clickToEnlarge: '點擊照片可放大查看',
            photosComingSoon: '實際照片即將上傳 — 目前顯示預留位',
            photos: '張照片',
            backToCollection: '返回典藏',
            dragToRotate: '拖曳旋轉 • 滾輪縮放',
        },

        footer: {
            brand: '3D文化體驗',
            tagline: '臺灣文化遺產的沉浸式旅程 • 2026',
            tech: '以 React 和 Three.js 打造',
        },

        museums: {
            'southern-palace': {
                name: '國立故宮博物院南部院區',
                shortName: '故宮南院',
                subtitle: '故宮南院',
                tagline: '皇家遺產與現代視野的交匯',
                history: '國立故宮博物院南部院區位於臺灣嘉義縣，於2015年12月開館，作為臺北國立故宮博物院的姊妹館。由建築師乙乃迪·乃瑞達克設計，建築的流暢輪廓象徵著連接傳統與當代美學的中國水墨筆觸。館藏超過68萬件跨越5000年亞洲藝術與文化的文物，已成為亞太地區最重要的博物館建築群之一。',
                artifacts: {
                    'mathura-stupa-railing': {
                        name: '塔欄楯（藥叉娑羅攀枝）',
                        description: '貴霜王朝（西元二至三世紀）印度秣菟羅地區紅砂岩佛塔欄楯，為故宮南院籌建經費所購藏之首件文物，為S303展廳之明星展件。',
                    },
                    'tang-bodhisattva': {
                        name: '半跏坐像菩薩',
                        description: '唐代（八世紀）大理石半跏坐像菩薩，通高121公分，為盛唐佛教雕塑之傑作。',
                    },
                    'gandhara-bodhisattva-head': {
                        name: '菩薩頭像',
                        description: '犍陀羅地區貴霜王朝（西元二至三世紀）灰片岩菩薩頭像，為印度西北地區希臘化佛教藝術之代表。',
                    },
                    'qing-court-belt': {
                        name: '鑲珠圓版朝服帶',
                        description: '清代十八至十九世紀朝服帶，配以鑲珠圓版帶扣，為宮廷朝服之正式佩飾。',
                    },
                    'dragon-phoenix-wedding-dress': {
                        name: '緞地盤金繡龍鳳紋裙掛式婚禮服',
                        description: '二十世紀的緞地盤金繡龍鳳紋裙掛式婚禮服，以金線盤繡龍鳳紋樣於紅緞之上，為國立臺灣歷史博物館藏之華人傳統婚服代表。',
                    },
                    'panjin-wedding-garment': {
                        name: '盤金繡龍鳳紋婚服',
                        description: '以盤金技法繡製龍鳳紋的華人婚服，金銀線盤繞於絲地之上，以絲線釘縫固定，金光耀眼。',
                    },
                    'qing-gemstone-jar': {
                        name: '金嵌寶石大蓋罐',
                        description: '清代金胎大蓋罐，嵌鑲紅寶石、藍寶石、碧璽等多色珍寶，為清宮金嵌寶石工藝代表。',
                    },
                    'longqing-dragon-teapot': {
                        name: '青花雲龍紋提梁壺',
                        description: '明代隆慶年間（1567–1572）景德鎮御窯青花提梁壺，繪五爪行龍穿梭雲紋之間。',
                    },
                    'san-shi-pan': {
                        name: '散氏盤',
                        description: '西周晚期青銅盤，內底鑄有銘文三百五十七字，記載散氏與夨國土地劃界之盟約，為現存最早之土地契約文書，西周四大國寶之一。',
                    },
                    'qianlong-duomu-pot': {
                        name: '金胎掐絲琺瑯多穆壺',
                        description: '清乾隆年間（1736–1795）金胎掐絲琺瑯多穆壺，蒙藏風格宗教法器於清宮御作坊之再創作。',
                    },
                },
            },
            'yunlin-puppet': {
                name: '雲林布袋戲館',
                shortName: '布袋戲館',
                subtitle: '雲林布袋戲館',
                tagline: '保存臺灣布袋戲的活藝術',
                history: '雲林布袋戲館位於雲林縣虎尾鎮，館舍為1931年建造的日治時期虎尾郡役所建築修復而成。博物館致力於保存和推廣布袋戲，這項臺灣傳統手偶戲已有超過150年的歷史，從廟會慶典到現代電視媒體的演變皆有完整展示。',
                artifacts: {
                    'sheng-role': {
                        name: '生 — 男性角色',
                        description: '「生」是指劇中的男性角色，依照人物性格可分為文生、武生。文生通常為劇中男主角，武生則是會武功的角色。',
                    },
                    'dan-role': {
                        name: '旦 — 女性角色',
                        description: '「旦」是指劇中的女性角色，按照人物屬性可區分為正旦、花旦、武旦。',
                    },
                    'chou-role': {
                        name: '丑 — 甘草人物',
                        description: '「丑」在臺灣傳統戲曲中通稱為「三花」，是劇中甘草人物，專門製造笑料。',
                    },
                    'za-role': {
                        name: '雜 — 其它角色',
                        description: '「雜」指布袋戲中的「其它」角色，諸如妖魔鬼怪、神佛等無法分類的角色。',
                    },
                    'mo-role': {
                        name: '末 — 男性老人角色',
                        description: '劇中的男性老人，俗稱「公末」，為白鬍白髮之年邁老者，與老生有所不同。',
                    },
                    'liong-dragon': {
                        name: '龍 — 龍',
                        description: '「龍」是指中華文化中的神獸，在民俗表演中象徵吉祥與力量。',
                    },
                },
            },
            
        },
    },
}
