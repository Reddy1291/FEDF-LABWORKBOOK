
import { books } from './books.js';
import { addToCart } from './cart.js';
import { displayBooks, displayCart } from './ui.js';

displayBooks(books);
displayCart();

document.getElementById('bookList').addEventListener('click', (e) => {
    if(e.target.tagName === 'BUTTON'){
        const bookId = parseInt(e.target.dataset.id);
        const book = books.find(b => b.id === bookId);
        if(book) addToCart(book);
        displayCart();
    }
});

