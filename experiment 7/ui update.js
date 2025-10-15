
import { getCart, calculateTotal, removeFromCart } from './cart.js';

export const displayBooks = (books) => {
    const bookList = document.getElementById('bookList');
    bookList.innerHTML = '';
    books.forEach(book => {
        const bookDiv = document.createElement('div');
        bookDiv.className = 'book-item';
        bookDiv.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Price: $${book.price}</p>
            <p>${book.availability}</p>
            <button ${book.availability === "Out of Stock" ? "disabled" : ""} data-id="${book.id}">Add to Cart</button>
        `;
        bookList.appendChild(bookDiv);
    });
};

export const displayCart = () => {
    const cartList = document.getElementById('cartList');
    const totalPrice = document.getElementById('totalPrice');
    cartList.innerHTML = '';

    const cart = getCart();
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <p>${item.title} - $${item.price} x ${item.quantity}</p>
            <button data-id="${item.id}">Remove</button>
        `;
        cartList.appendChild(itemDiv);
    });

    totalPrice.textContent = `Total: $${calculateTotal()}`;

    document.querySelectorAll('.cart-item button').forEach(button => {
        button.addEventListener('click', () => {
            removeFromCart(parseInt(button.dataset.id));
            displayCart();
        });
    });
};
