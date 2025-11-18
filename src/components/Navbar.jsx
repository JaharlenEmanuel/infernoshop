import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { itemsCount } = useCart();

    return (
        <nav className="bg-blue-600 text-white shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <Link to="/" className="text-2xl font-bold">
                        InfernoShop
                    </Link>

                    <div className="flex items-center space-x-6">
                        <Link
                            to="/"
                            className="hover:text-blue-200 transition duration-200"
                        >
                            Productos
                        </Link>

                        <Link
                            to="/cart"
                            className="relative hover:text-blue-200 transition duration-200"
                        >
                            🛒 Carrito
                            {itemsCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                                    {itemsCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
