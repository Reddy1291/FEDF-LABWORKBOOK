
let cart = [];

export const addToCart = (book) => {
    const existing = cart.find(item => item.id === book.id);
    if (!existing) cart.push({ ...book, quantity: 1 });
};

export const removeFromCart = (bookId) => {
    cart = cart.filter(item => item.id !== bookId);
};

export const getCart = () => cart;

export const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
};
