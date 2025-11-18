import { useReducer } from 'react';

const initialState = {
    cart: [],
    total: 0,
    itemsCount: 0
};

const cartReducer = (state, action) => {
    let newCart = state.cart;

    switch (action.type) {
        case 'ADD_TO_CART': {
            const { product } = action.payload;
            const existingItem = state.cart.find(item => item.id === product.id);

            if (existingItem) {
                newCart = state.cart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                newCart = [...state.cart, { ...product, quantity: 1 }];
            }
            break;
        }

        case 'REMOVE_FROM_CART': {
            const { id } = action.payload;
            newCart = state.cart.filter(item => item.id !== id);
            break;
        }

        case 'UPDATE_QUANTITY': {
            const { id, quantity } = action.payload;
            newCart = state.cart.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(0, quantity) }
                    : item
            ).filter(item => item.quantity > 0);
            break;
        }

        case 'CLEAR_CART': {
            newCart = [];
            break;
        }

        case 'LOAD_CART': {
            newCart = action.payload.cart;
            break;
        }

        default:
            return state;
    }

    const total = newCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsCount = newCart.reduce((count, item) => count + item.quantity, 0);

    return {
        cart: newCart,
        total: parseFloat(total.toFixed(2)),
        itemsCount
    };
};

export const useCartReducer = (initialCart = []) => {
    const initialStateWithCart = {
        ...initialState,
        cart: initialCart
    };

    return useReducer(cartReducer, initialStateWithCart);
};