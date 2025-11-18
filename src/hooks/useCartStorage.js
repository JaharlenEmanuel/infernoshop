import { useEffect } from 'react';

export const loadCartFromStorage = () => {
    try {
        const saved = localStorage.getItem('cart');
        const cart = saved ? JSON.parse(saved) : [];

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemsCount = cart.reduce((count, item) => count + item.quantity, 0);

        return {
            cart,
            total: parseFloat(total.toFixed(2)),
            itemsCount
        };
    } catch {
        return {
            cart: [],
            total: 0,
            itemsCount: 0
        };
    }
};

export const saveCartToStorage = (cart) => {
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error guardando carrito:', error);
    }
};

export const useCartStorage = (cart, dispatch) => {
    useEffect(() => {
        const savedCart = loadCartFromStorage();
        if (savedCart.cart.length > 0) {
            dispatch({ type: 'LOAD_CART', payload: { cart: savedCart.cart } });
        }
    }, [dispatch]);

    useEffect(() => {
        saveCartToStorage(cart);
    }, [cart]);

    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'cart') {
                const savedCart = loadCartFromStorage();
                if (JSON.stringify(savedCart.cart) !== JSON.stringify(cart)) {
                    dispatch({ type: 'LOAD_CART', payload: { cart: savedCart.cart } });
                }
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [cart, dispatch]);
};