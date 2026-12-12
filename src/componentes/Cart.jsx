import React, { useEffect } from 'react';
import { useCart } from './context/CartContext';
import { Link } from 'react-router-dom';
import styles from './Cart.module.css';
import { useSEO } from '../hooks/useSEO';
import { getProductById, getProductOptions } from '../data/products';

export const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, updateCartItemOptions } = useCart();

    const phoneNumber = "573208738961"; // Real WhatsApp number configured in other parts

    useSEO({
        title: "Carrito de Compras | BreakLab 3D",
        description: "Revisa los productos en tu carrito de compras de BreakLab 3D. Completa tu pedido para coordinar el envío de tus impresiones 3D y productos personalizados por WhatsApp.",
        keywords: "carrito de compras, finalizar compra, impresiones 3d, productos personalizados, breaklab 3d carrito"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const total = cartItems.reduce((acc, item) => acc + ((Number(item.price) || 0) * (Number(item.quantity) || 1)), 0);

    const handleCheckout = () => {
        let text = "¡Hola BreakLab! 👋 Quiero finalizar mi compra:%0A%0A";
        cartItems.forEach(item => {
            const itemPrice = Number(item.price) || 0;
            const itemQty = Number(item.quantity) || 1;
            text += `• ${itemQty}x ${encodeURIComponent(item.name || 'Producto')} ($${(itemPrice * itemQty).toLocaleString('es-CO')})%0A`;
            if (item.selectedOptions?.para && item.selectedOptions.para !== 'No especificado') {
                text += `  Para: ${encodeURIComponent(item.selectedOptions.para)}%0A`;
            }
            if (item.selectedOptions?.dedicatoria && item.selectedOptions.dedicatoria !== 'Sin dedicatoria') {
                text += `  Dedicatoria: "${encodeURIComponent(item.selectedOptions.dedicatoria)}"%0A`;
            }
        });
        text += `%0A*Total Estimado: $${total.toLocaleString('es-CO')} COP*`;
        
        window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.cartCard}>
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <span className={styles.cartIcon}>🛒</span>
                        <h1>Tu Carrito de Compras</h1>
                    </div>
                </div>

                <div className={styles.content}>
                    {cartItems.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.iconWrapper}>
                                <span className={styles.giftIcon}>🎁</span>
                            </div>
                            <h3>Tu carrito está vacío</h3>
                            <p>¡Agrega productos para empezar a comprar!</p>
                            <Link to="/Sublimacion" className={styles.continueBtn}>
                                Explorar Catálogo
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className={styles.cartList}>
                                {cartItems.map((item) => (
                                    <div key={item.id} className={styles.cartItem}>
                                        <div className={styles.itemContainer}>
                                            {item.image ? (
                                                typeof item.image === 'string' && item.image.endsWith('.mp4') ? (
                                                    <video 
                                                        src={item.image} 
                                                        className={styles.itemImage} 
                                                        autoPlay 
                                                        muted 
                                                        loop 
                                                        playsInline 
                                                    />
                                                ) : (
                                                    <img 
                                                        src={item.image} 
                                                        alt={item.name} 
                                                        className={styles.itemImage} 
                                                    />
                                                )
                                            ) : item.icon ? (
                                                <div
                                                    className={styles.itemImage}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '2.2rem',
                                                        background: 'var(--bg-cream)'
                                                    }}
                                                    aria-hidden="true"
                                                >
                                                    {item.icon}
                                                </div>
                                            ) : null}
                                            <div className={styles.itemInfo}>
                                                <h4>{item.name}</h4>
                                                <p className={styles.itemPrice}>${(Number(item.price) || 0).toLocaleString('es-CO')}</p>
                                                {item.selectedOptions?.para && item.selectedOptions.para !== 'No especificado' && (
                                                    <p style={{ margin: '0.2rem 0', fontSize: '0.85rem', color: 'var(--text-medium)' }}>
                                                        <strong>Para:</strong> {item.selectedOptions.para}
                                                    </p>
                                                )}
                                                {item.selectedOptions?.dedicatoria && item.selectedOptions.dedicatoria !== 'Sin dedicatoria' && (
                                                    <p style={{ margin: '0.2rem 0', fontSize: '0.85rem', color: 'var(--text-medium)', fontStyle: 'italic' }}>
                                                        <strong>Dedicatoria:</strong> &ldquo;{item.selectedOptions.dedicatoria}&rdquo;
                                                    </p>
                                                )}
                                                
                                                {/* Selector de color dinámico en el carrito */}
                                                {(() => {
                                                    if (!item.productId) return null;
                                                    const product = getProductById(item.productId);
                                                    const options = product ? getProductOptions(product) : [];
                                                    const colorOpt = options.find(o => o.name === 'color');
                                                    if (!colorOpt) return null;
                                                    return (
                                                        <div className={styles.cartColorSelector}>
                                                            <label htmlFor={`color-select-${item.id}`}>Color: </label>
                                                            <select
                                                                id={`color-select-${item.id}`}
                                                                value={item.selectedOptions?.color || colorOpt.default}
                                                                onChange={(e) => {
                                                                    const newColor = e.target.value;
                                                                    const newOptions = { ...item.selectedOptions, color: newColor };
                                                                    updateCartItemOptions(item.id, newOptions);
                                                                }}
                                                                className={styles.colorSelectDropdown}
                                                            >
                                                                {colorOpt.choices.map(choice => (
                                                                    <option key={choice} value={choice}>
                                                                        {choice}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                        <div className={styles.itemActions}>
                                            <div className={styles.quantityControls}>
                                                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                            </div>
                                            <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}>🗑️ Eliminar</button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.addMoreSection}>
                                <Link to="/Sublimacion" className={styles.addMoreLink}>
                                    + Deseo añadir más productos
                                </Link>
                            </div>

                            <div className={styles.footer}>
                                <div className={styles.totalRow}>
                                    <span>Total Estimado:</span>
                                    <strong>${total.toLocaleString('es-CO')}</strong>
                                </div>
                                <button className={styles.whatsappBtn} onClick={handleCheckout}>
                                    <span className={styles.waIcon}>💬</span>
                                    Finalizar compra por WhatsApp
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
