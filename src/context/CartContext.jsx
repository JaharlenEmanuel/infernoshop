import React, { createContext, useContext } from 'react';
import { useCartReducer } from '../hooks/useCartReducer';
import { useCartStorage, loadCartFromStorage } from '../hooks/useCartStorage';
import { useCartActions } from '../hooks/useCartActions';
import { useCartGetters } from '../hooks/useCartGetters';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const initialCartData = loadCartFromStorage();

    const [state, dispatch] = useCartReducer(initialCartData.cart);

    useCartStorage(state.cart, dispatch);

    const actions = useCartActions(dispatch);

    const getters = useCartGetters(state.cart);

    const value = {
        cart: state.cart,
        total: state.total,
        itemsCount: state.itemsCount,

        ...actions,

        ...getters
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context;
};