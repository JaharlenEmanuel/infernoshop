import { useCallback } from 'react';

export const useCartGetters = (cart) => {
    const isInCart = useCallback((id) => {
        return cart.some(item => item.id === id);
    }, [cart]);

    const getItemQuantity = useCallback((id) => {
        const item = cart.find(item => item.id === id);
        return item ? item.quantity : 0;
    }, [cart]);

    const getItemById = useCallback((id) => {
        return cart.find(item => item.id === id);
    }, [cart]);

    return {
        isInCart,
        getItemQuantity,
        getItemById
    };
};