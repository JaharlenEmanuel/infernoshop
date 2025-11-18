import React from 'react'
import { useCart } from '../context/CartContext';
const products = [
    {
        id: 1,
        name: 'Laptop Gaming',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400',
        description: 'Laptop potente para gaming'
    },
    {
        id: 2,
        name: 'Smartphone',
        price: 800,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
        description: 'Teléfono inteligente de última generación'
    },
    {
        id: 3,
        name: 'Auriculares Bluetooth',
        price: 150,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        description: 'Auriculares inalámbricos de alta calidad'
    },
    {
        id: 4,
        name: 'Smart Watch',
        price: 300,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        description: 'Reloj inteligente con múltiples funciones'
    },
    {
        id: 5,
        name: 'Tablet',
        price: 500,
        image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400',
        description: 'Tablet perfecta para trabajo y entretenimiento'
    },
    {
        id: 6,
        name: 'Cámara DSLR',
        price: 900,
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400',
        description: 'Cámara profesional para fotografía'
    }
];

export default function Products() {
    const { addToCart, isInCart, getItemQuantity } = useCart();

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                Nuestros Productos
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => {
                    const inCart = isInCart(product.id);
                    const quantityInCart = getItemQuantity(product.id);

                    return (
                        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-4">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                    {product.name}
                                </h3>

                                <p className="text-gray-600 mb-4">
                                    {product.description}
                                </p>

                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-blue-600">
                                        ${product.price}
                                    </span>

                                    <div className="flex items-center gap-2">
                                        {inCart && (
                                            <span className="text-sm text-green-600 font-semibold">
                                                {quantityInCart} en carrito
                                            </span>
                                        )}
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-200 flex items-center gap-2"
                                        >
                                            <span>🛒</span>
                                            Agregar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
