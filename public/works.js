
// designJishac 作品一覧。画像は public/images/ に配置してください。
const works = [
  { category: "logo", title: "Jishac", image: "/images/logo-jishac.png", description: "" },
  { category: "logo", title: "島シシレザー", image: "/images/logo-shimashishi.png", description: "" },
  { category: "logo", title: "ギャラリー自尺", image: "/images/logo-gallery-jishac.png", description: "" },
  { category: "logo", title: "designjishac", image: "/images/logo-designjishac.png", description: "" },
  { category: "logo", title: "しまなみかぶぬしミーティング", image: "/images/logo-cubnushi-meeting.png", description: "" },
  { category: "logo", title: "1plus7", image: "/images/logo-1plus7.png", description: "" },
  { category: "logo", title: "9911", image: "/images/logo-9911.jpg", description: "" },
  { category: "logo", title: "DRONElab", image: "/images/logo-DRONElab.jpg", description: "" },
  { category: "logo", title: "itotohari", image: "/images/logo-itotohari.jpg", description: "" },
  { category: "logo", title: "百島レザー", image: "/images/logo-momoshima.jpg", description: "" },
  { category: "logo", title: "TATARA factory", image: "/images/logo-TATARAfactory.png", description: "" },
  { category: "logo", title: "しまなみのふどうさん", image: "/images/logo-しまなみのふどうさん.png", description: "" },
  { category: "logo", title: "たびたすツアーズ", image: "/images/logo-たびたすツアーズ.png", description: "" },
  { category: "logo", title: "はちみつの松原", image: "/images/logo-はちみつの松原.png", description: "" },
  { category: "logo", title: "モトスマイル", image: "/images/logo-モトスマイル.png", description: "" },
  { category: "logo", title: "りとるほーむ島根", image: "/images/logo-りとるほーむ島根.png", description: "" },
  { category: "logo", title: "りとるほーむ百島", image: "/images/logo-りとるほーむ百島.png", description: "" },
  { category: "logo", title: "一郎ねこ", image: "/images/logo-一郎ねこ.png", description: "" },
  { category: "logo", title: "菊輪", image: "/images/logo-菊輪.jpg", description: "" },
  { category: "logo", title: "向栄堂", image: "/images/logo-向栄堂.jpg", description: "" },
  { category: "logo", title: "大三島マルシェ", image: "/images/logo-大三島マルシェ.png", description: "" },
  { category: "logo", title: "尾道柑橘工房", image: "/images/logo-尾道柑橘工房.png", description: "" },

 
  // PACKAGE DESIGN
  { category: "package", title: "吉川自然農園｜ジュース", image: "/images/01_juice_bottles.webp", description: "ジュース4種類のラベル展開。" },
 
  {
    category: "package",
    title: "吉川自然農園｜ジャム",
    image: "/images/02_hassaku_jam.webp",
    description: "吉川自然農園のジャムシリーズ。八朔と伊予柑、2種類のラベルデザイン。",
    detailImages: [
      {
        title: "八朔ジャム",
        image: "/images/02_hassaku_jam.webp"
      },
      {
        title: "伊予柑ジャム",
        image: "/images/03_iyokan_jam.webp"
      }
    ]
  },
  { category: "package", title: "吉川自然農園｜カレンデュラ", image: "/images/04_calendula.webp", description: "カレンデュラのパッケージデザイン。" },
  { category: "package", title: "吉川自然農園｜みかん蜜", image: "/images/05_mikan_honey.webp", description: "みかん蜜のパッケージデザイン。" },
  { category: "package", title: "吉川自然農園｜純黒糖", image: "/images/06_brown_sugar.webp", description: "純黒糖のパッケージデザイン。" },
 
  {
    category: "package",
    title: "星月san｜ストレートジュース",
    image: "/images/package-hoshizuki-bottles.webp",
    description: "大三島で育った柑橘を使用したストレートジュース。4種類のラベルデザイン。",
    detailImages: [
      {
        title: "せとか",
        image: "/images/package-hoshizuki-setoka.webp"
      },
      {
        title: "タロッコ",
        image: "/images/package-hoshizuki-tarocco.webp"
      },
      {
        title: "はるか",
        image: "/images/package-hoshizuki-haruka.webp"
      },
      {
        title: "マドンナ",
        image: "/images/package-hoshizuki-madonna.webp"
      }
    ]
  },
  
  {
    category: "package",
    title: "大三島・宗方｜敏ジュース",
    image: "/images/package-munakata-mikan.webp",
    description: "大三島・宗方の敏ジュース。みかんとみっくす、2種類のラベルデザイン。",
    detailImages: [
      {
        title: "みかん",
        image: "/images/package-munakata-mikan.webp"
      },
      {
        title: "みっくす",
        image: "/images/package-munakata-mix.webp"
      }
    ]
  },
  
  {
    category: "package",
    title: "尾道柑橘工房｜商品パッケージ",
    image: "/images/package-onomichi-ice-product.webp",
    description: "尾道柑橘工房の商品ロゴ・パッケージデザイン。柑橘と猫をモチーフに、複数の商品へ展開。",
    detailImages: [
      {
        title: "オノミチアイス",
        image: "/images/package-onomichi-logo-main.webp"
      },
      {
        title: "ロゴデザイン展開",
        image: "/images/package-onomichi-logo-layout.webp"
      },
      {
        title: "ジンジャーシロップ",
        image: "/images/package-onomichi-ginger-syrup-label.webp"
      },
      {
        title: "オノミチアイス 商品写真",
        image: "/images/package-onomichi-ice-product.webp"
      },
      {
        title: "コンフィチュール・シロップ",
        image: "/images/package-onomichi-confiture.webp"
      },
      {
        title: "ジュースラベル",
        image: "/images/package-onomichi-juice-label.webp"
      }
    ]
  },
  {
    category: "package",
    title: "尾道柑橘工房｜ドライみかん",
    image: "/images/onomichi-drymikan-label.webp",
    description: "猫とみかんをモチーフにしたドライみかんのラベルデザイン。",
    detailImages: [
      {
        title: "商品写真",
        image: "/images/onomichi-drymikan-product.webp"
      }
    ]
  },
{
  category: "package",
  title: "たびたす｜ドライフルーツパッケージ",
  image: "/images/package-tabitasu-dried-fruit.webp",
  description: "しまなみの柑橘を使用したドライフルーツのパッケージデザイン。"
},


  // PRINT DESIGN
  { category: "print", title: "向栄堂｜スタンプカード", image: "/images/print-koueido-stamp-card.webp", description: "向栄堂のスタンプカードデザイン。" },
  { category: "print", title: "向栄堂｜のぼり", image: "/images/print-koueido-nobori.webp", description: "向栄堂の店舗用のぼりデザイン。" },

  {
  category: "print",
  title: "尾道柑橘工房｜パンフレット",
  image: "/images/print-onomichi-pamphlet-out.webp",
  description: "尾道柑橘工房の柑橘体験施設を紹介する、巻き三つ折りパンフレットのデザイン。",
  detailImages: [
    {
      title: "外面",
      image: "/images/print-onomichi-pamphlet-out.webp"
    },
    {
      title: "内面",
      image: "/images/print-onomichi-pamphlet-in.webp"
    }
  ]
},

  {
  category: "print",
  title: "吉川自然農園｜パンフレット",
  image: "/images/print-yoshikawa-pamphlet-out.jpg",
  description: "吉川自然農園の農園紹介・商品案内を掲載した巻き三つ折りパンフレットのデザイン。",
  detailImages: [
    {
      title: "外面",
      image: "/images/print-yoshikawa-pamphlet-out.jpg"
    },
    {
      title: "内面",
      image: "/images/print-yoshikawa-pamphlet-in.jpg"
    }
  ]
},
  {
  category: "print",
  title: "吉川自然農園｜純黒糖パンフレット",
  image: "/images/print-yoshikawa-kokuto-pamphlet-out.webp",
  description: "大三島産さとうきびを使用した、しまなみ純黒糖の紹介パンフレット。栽培から製糖までのこだわりを紹介。",
  detailImages: [
    {
      title: "外面",
      image: "/images/print-yoshikawa-kokuto-pamphlet-out.webp"
    },
    {
      title: "内面",
      image: "/images/print-yoshikawa-kokuto-pamphlet-in.webp"
    }
  ]
},
{
  category: "print",
  title: "因島｜たこ焼きそら・のぼり",
  image: "/images/print-in-no-shima-takoyaki-sora-nobori-white.webp",
  description: "因島のたこ焼きそら。店舗用のぼりデザイン。"
},
{
  category: "print",
  title: "因島｜たこ焼きそら・販促デザイン",
  image: "/images/print-in-no-shima-takoyaki-sora-banner.webp",
  description: "たこ焼きそらの横断幕とのぼりのデザイン。",
  detailImages: [
    {
      title: "横断幕",
      image: "/images/print-in-no-shima-takoyaki-sora-banner.webp"
    },
    {
      title: "のぼり",
      image: "/images/print-in-no-shima-takoyaki-sora-nobori-red.webp"
    }
  ]
},
{
  category: "print",
  title: "しまなみかぶぬしミーティング｜ステッカーステーション",
  image: "/images/print-cubnushi-sticker-station.webp",
  description: "しまなみかぶぬしミーティングとステッカーステーションのロゴ・サインデザイン。",
  detailImages: [
    {
      title: "ミーティング・ステッカーステーション",
      image: "/images/print-cubnushi-sticker-station.webp"
    }
  ]
},
{
  category: "print",
  title: "大三島マルシェ｜のぼり",
  image: "/images/print-omishima-marche-nobori.webp",
  description: "大三島マルシェの開催を知らせる店舗用のぼりデザイン。"
},
  
  
];
