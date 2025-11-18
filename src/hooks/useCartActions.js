import { useCallback } from 'react';

export const useCartActions = (dispatch) => {
    const addToCart = useCallback((product) => {
        dispatch({ type: 'ADD_TO_CART', payload: { product } });
    }, [dispatch]);

    const removeFromCart = useCallback((id) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
    }, [dispatch]);

    const updateQuantity = useCallback((id, quantity) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    }, [dispatch]);

    const clearCart = useCallback(() => {
        dispatch({ type: 'CLEAR_CART' });
    }, [dispatch]);

    return {
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
    };
};