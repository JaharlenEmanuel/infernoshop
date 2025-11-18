import React from 'react'
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
    const {
        cart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemsCount
    } = useCart();

    const handleQuantityChange = (id, newQuantity) => {
        updateQuantity(id, newQuantity);
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">Tu Carrito está Vacío</h1>
                    <p className="text-gray-600 mb-8">Agrega algunos productos para continuar</p>
                    <Link
                        to="/"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition duration-200"
                    >
                        Ver Productos
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Tu Carrito ({itemsCount} {itemsCount === 1 ? 'producto' : 'productos'})
                </h1>
                <button
                    onClick={clearCart}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200"
                >
                    Vaciar Carrito
                </button>
            </div>

            <div className=" rounded-lg grid grid-cols-1 sm:grid-cols-2 grod gap-4">
                {cart.map(item => (
                    <div key={item.id} className="border-b last:border-b-0 bg-blue-300 rounded-2xl flex items-center justify-center">
                        <div className="p-6 flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full md:w-20 h-20 object-cover rounded-lg"
                                />
                            ) : (
                                <div className="w-full md:w-20 h-20 bg-gray-200 flex items-center justify-center rounded-lg">
                                    <span className="text-gray-500 text-sm">Imagen</span>
                                </div>
                            )}

                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {item.name}
                                </h3>
                                <p className="text-gray-600">${item.price.toFixed(2)} c/u</p>
                            </div>

                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition duration-200"
                                    disabled={item.quantity <= 1}
                                >
                                    -
                                </button>

                                <span className="text-lg font-semibold w-8 text-center">
                                    {item.quantity}
                                </span>

                                <button
                                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition duration-200"
                                >
                                    +
                                </button>
                            </div>

                            <div className="text-right">
                                <p className="text-lg font-semibold text-gray-800">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 hover:text-red-700 mt-2 transition duration-200"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-lg shadow-md inset-shadow-md p-6">
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                        <span className="text-lg text-gray-600">Subtotal:</span>
                        <span className="text-lg font-semibold">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-lg text-gray-600">Envío:</span>
                        <span className="text-lg font-semibold">Gratis</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                        <span className="text-xl font-semibold">Total:</span>
                        <span className="text-2xl font-bold text-blue-600">
                            ${total.toFixed(2)}
                        </span>
                    </div>
                </div>

                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition duration-200 mb-4">
                    Proceder al Pago
                </button>

                <Link
                    to="/"
                    className="block text-center text-blue-600 hover:text-blue-800 transition duration-200"
                >
                    ← Continuar Comprando
                </Link>
            </div>
        </div>
    );
}
