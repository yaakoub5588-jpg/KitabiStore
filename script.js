script.js
const books = [
  {id:1, title:ٍ'مرآة الوجود : رحلة في تفاصيل الحياة', price:80, category:'روايات', img:'https://via.placeholder.com/200x250'},
  {id:2, title:'مرآة الوجود : مرآة جهلت صورتها', price:70, category:'علوم', img:'https://via.placeholder.com/200x250'},
  {id:3, title:'ستيفن شولتز : رماد الحرب', price:75, category:'روايات', img:'https://via.placeholder.com/200x250'},
];

const cart = [];

const featuredBooksDiv = document.getElementById('featured-books');
const bookListDiv = document.getElementById('book-list');
const cartDiv = document.getElementById('cart');

function renderBooks(list, container) {
  container.innerHTML = '';
  list.forEach(book => {
    const div = document.createElement('div');
    div.className = 'book-card';
    div.innerHTML = `
      <img src="${book.img}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>السعر: ${book.price} درهم</p>
      <button onclick="addToCart(${book.id})">اشترِ الآن</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(bookId) {
  const book = books.find(b => b.id === bookId);
  cart.push(book);
  renderCart();
}

function renderCart() {
  cartDiv.innerHTML = '';
  if(cart.length === 0) { cartDiv.innerHTML = '<p>السلة فارغة</p>'; return; }
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    const p = document.createElement('p');
    p.textContent = `${item.title} - ${item.price} درهم`;
    cartDiv.appendChild(p);
  });
  const totalP = document.createElement('p');
  totalP.innerHTML = `<strong>المجموع: ${total} درهم</strong>`;
  cartDiv.appendChild(totalP);
}

// البحث والتصفية
const searchInput = document.getElementById('search');
const filterSelect = document.getElementById('filter');

function filterBooks() {
  const query = searchInput.value.toLowerCase();
  const category = filterSelect.value;
  const filtered = books.filter(book => {
    return (book.title.toLowerCase().includes(query)) &&
           (category === '' || book.category === category);
  });
  renderBooks(filtered, bookListDiv);
}

searchInput.addEventListener('input', filterBooks);
filterSelect.addEventListener('change', filterBooks);

// عرض كل الكتب عند التحميل
renderBooks(books, bookListDiv);
renderBooks(books, featuredBooksDiv);
