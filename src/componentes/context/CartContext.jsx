import React, { createContext, useState, useContext } from 'react';
import { getProductById } from '../../data/products';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (products) => {
        // products can be a single product or an array of products
        const itemsToAdd = (Array.isArray(products) ? products : [products]).filter(Boolean);
        if (itemsToAdd.length === 0) return;

        setCartItems(prev => {
            const newItems = [...prev];
            itemsToAdd.forEach(product => {
                const qtyToAdd = Number(product.quantity) || 1;
                const safePrice = Number(product.price) || 0;
                const existingIndex = newItems.findIndex(item => item.id === product.id);
                if (existingIndex >= 0) {
                    newItems[existingIndex] = {
                        ...newItems[existingIndex],
                        quantity: (Number(newItems[existingIndex].quantity) || 0) + qtyToAdd
                    };
                } else {
                    newItems.push({
                        ...product,
                        price: safePrice,
                        quantity: qtyToAdd
                    });
                }
            });
            return newItems;
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, amount) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQuantity = Math.max(1, item.quantity + amount);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }));
    };

    const updateCartItemOptions = (id, newOptions) => {
        setCartItems(prev => {
            const idx = prev.findIndex(item => item.id === id);
            if (idx === -1) return prev;
            
            const item = prev[idx];
            if (!item.productId) return prev;
            const product = getProductById(item.productId);
            if (!product) return prev;
            
            const optValues = Object.values(newOptions || {}).filter(Boolean);
            const optString = optValues.join(', ');
            const optId = optValues.join('-');
            const newId = optId ? `${item.productId}-${optId}` : item.productId;

            let newImage = item.image;
            const imgMap = product.imageMap || product.colorImageMap;
            if (imgMap && product.images) {
                for (const val of optValues) {
                    const imgIdx = imgMap[val];
                    if (imgIdx !== undefined && product.images[imgIdx]) {
                        newImage = product.images[imgIdx];
                        break;
                    }
                }
            }

            let newPrice = item.price;
            if (product.priceMap) {
                for (const key of optValues) {
                    if (product.priceMap[key] != null) {
                        newPrice = product.priceMap[key];
                        break;
                    }
                }
            }

            const updatedItem = {
                ...item,
                id: newId,
                name: optString ? `${product.name} (${optString})` : product.name,
                price: newPrice,
                image: newImage,
                selectedOptions: newOptions
            };

            const existingIdx = prev.findIndex(other => other.id === newId);
            const newItems = [...prev];
            if (existingIdx !== -1 && existingIdx !== idx) {
                // If a product with the new options already exists, merge quantities immutably
                newItems[existingIdx] = {
                    ...newItems[existingIdx],
                    quantity: (Number(newItems[existingIdx].quantity) || 0) + (Number(item.quantity) || 1)
                };
                newItems.splice(idx, 1);
            } else {
                newItems[idx] = updatedItem;
            }
            return newItems;
        });
    };

    const clearCart = () => setCartItems([]);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, updateCartItemOptions, isCartOpen, setIsCartOpen, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
