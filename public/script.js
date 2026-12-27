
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
let activeWorks = [];
let activeIndex = 0;

// 詳細画像エリアを追加
const modalGallery = document.createElement('div');
modalGallery.className = 'modal-gallery';
modalGallery.style.cssText = `
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
`;

document.querySelector('.modal-description')?.after(modalGallery);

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

// 詳細画面
function showWork() {
  const work = activeWorks[activeIndex];

  document.querySelector('#modal-image').src = work.image;
  document.querySelector('#modal-image').alt = work.title;
  document.querySelector('#modal-title').textContent = work.title;
  document.querySelector('#modal-category').textContent =
    categories.find(c => c.id === work.category)?.name || '';
  document.querySelector('#modal-description').textContent =
    work.description || '';

  // 詳細画像を表示
  modalGallery.replaceChildren();

  if (work.detailImages?.length) {
    work.detailImages.forEach(item => {
      const figure = document.createElement('figure');
      figure.style.cssText = 'margin:0; min-width:0;';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.loading = 'lazy';
      img.style.cssText = `
        display:block;
        width:100%;
        height:auto;
        object-fit:contain;
      `;

      const caption = document.createElement('figcaption');
      caption.textContent = item.title;
      caption.style.cssText = `
        font-size:12px;
        margin-top:6px;
        color:#777;
      `;

      figure.append(img, caption);
      modalGallery.append(figure);
    });
  }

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
document.querySelector('.close').addEventListener('click', () => dialog.close());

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
