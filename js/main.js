// 1. Populate carousel with sample news items
const newsItems = [
  { title: 'Liberia Marks Independence Day', img: 'images/news1.jpg' },
  { title: 'New Tech Hub Opens in Monrovia', img: 'images/news2.jpg' },
  { title: 'Annual Cultural Festival Announced', img: 'images/news3.jpg' }
];

const carousel = document.getElementById('news-carousel');
newsItems.forEach(item => {
  const div = document.createElement('div');
  div.className = 'carousel-item';
  div.innerHTML = `
    <img src="${item.img}" alt="${item.title}" style="width:100%; border-radius:4px"/>
    <h3>${item.title}</h3>
  `;
  carousel.append(div);
});

// 2. Newsletter modal logic
const subscribeBtn = document.getElementById('subscribe-btn');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose   = document.getElementById('modal-close');
const form         = document.getElementById('newsletter-form');

subscribeBtn.addEventListener('click', () => modalOverlay.hidden = false);
modalClose.addEventListener('click', () => modalOverlay.hidden = true);
form.addEventListener('submit', e => {
  e.preventDefault();
  alert(`Thank you, ${form.email.value}! You’re subscribed.`);
  form.reset();
  modalOverlay.hidden = true;
});