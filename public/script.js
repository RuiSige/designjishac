
const categories = [
  { id: 'logo', name: 'LOGO DESIGN' },
  { id: 'package', name: 'PACKAGE DESIGN' },
  { id: 'print', name: 'PRINT DESIGN' },
  { id: 'illustration', name: 'ILLUSTRATION' },
  { id: 'goods', name: 'GOODS' },
  { id: 'website', name: 'WEB SITE' }
];

const gallery = document.querySelector('#gallery');
const dialog = document.querySelector('#work-dialog');
const mainImage = document.querySelector('#modal-image');

let activeWorks = [];
let activeIndex = 0;
let selectedImage = 0;
let currentImages = [];

// サムネイルエリア
const modalGallery = document.createElement('div');
modalGallery.className = 'modal-gallery';

modalGallery.style.cssText = `
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
  align-items: flex-start;
`;

document.querySelector('#modal-description').after(modalGallery);

// カテゴリーごとの作品一覧
for (const category of categories) {
  const section = document.createElement('section');
  section.className = 'category';
  section.id = category.id;

  const heading = document.createElement('h3');
  heading.textContent = category.name;
  section.append(heading);

  const items = works.filter(w => w.category === category.id);

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'COMING SOON';
    section.append(empty);
  } else {
    const grid = document.createElement('div');
    grid.className = 'work-grid';

    items.forEach((work, index) => {
      const button = document.createElement('button');
      button.className = 'work';
      button.type = 'button';
      button.setAttribute('aria-label', `${work.title}を表示`);

      const thumb = document.createElement('span');
      thumb.className = 'thumb';

      const img = document.createElement('img');
      img.src = work.image;
      img.alt = work.title;
      img.loading = 'lazy';

      thumb.append(img);

      const label = document.createElement('span');
      label.className = 'work-title';
      label.textContent = work.title;

      button.append(thumb, label);

      button.addEventListener('click', () => {
        activeWorks = items;
        activeIndex = index;
        showWork();
        dialog.showModal();
      });

      grid.append(button);
    });

    section.append(grid);
  }

  gallery.append(section);
}

// メイン画像を切り替える
function selectImage(index) {
  selectedImage = index;

  const item = currentImages[index];

  mainImage.src = item.image;
  mainImage.alt = item.title;

  // サムネイルの選択状態を更新
  modalGallery.querySelectorAll('button').forEach((button, i) => {
    const selected = i === index;

    button.style.border = selected
      ? '2px solid #e58a32'
      : '2px solid transparent';

    button.setAttribute('aria-pressed', selected);
  });
}

// 詳細画面
function showWork() {
  const work = activeWorks[activeIndex];

  document.querySelector('#modal-title').textContent = work.title;

  document.querySelector('#modal-category').textContent =
    categories.find(c => c.id === work.category)?.name || '';

  document.querySelector('#modal-description').textContent =
    work.description || '';

  // メイン画像と詳細画像をまとめる
  currentImages = [
    {
      title: work.title,
      image: work.image
    },
    ...(work.detailImages || [])
  ];

  // 同じ画像が重複している場合は除外
  currentImages = currentImages.filter((item, index, array) =>
    array.findIndex(img => img.image === item.image) === index
  );

  // サムネイルを作成
  modalGallery.replaceChildren();

  currentImages.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `${item.title}をメイン画像に表示`);

    button.style.cssText = `
      width: 76px;
      height: 76px;
      padding: 3px;
      background: #fff;
      border: 2px solid transparent;
      border-radius: 3px;
      cursor: pointer;
      overflow: hidden;
      box-sizing: border-box;
    `;

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.title;
    img.loading = 'lazy';

    img.style.cssText = `
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    `;

    button.append(img);

    button.addEventListener('click', () => {
      selectImage(index);
    });

    modalGallery.append(button);
  });

  // 最初の画像をメイン表示
  selectImage(0);

  document.querySelector('#modal-counter').textContent =
    `${activeIndex + 1} / ${activeWorks.length}`;

  document.querySelector('#prev').disabled = activeWorks.length < 2;
  document.querySelector('#next').disabled = activeWorks.length < 2;
}

// 前後移動
function move(step) {
  activeIndex =
    (activeIndex + step + activeWorks.length) % activeWorks.length;

  showWork();
}

// 閉じる・操作
document.querySelector('.close').addEventListener('click', () => {
  dialog.close();
});

document.querySelector('#prev').addEventListener('click', () => move(-1));
document.querySelector('#next').addEventListener('click', () => move(1));

dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

document.addEventListener('keydown', e => {
  if (!dialog.open) return;

  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});

document.querySelector('#year').textContent = new Date().getFullYear();
