import React, { useEffect } from 'react';
import { useCart } from './context/CartContext';
import { Link } from 'react-router-dom';
import styles from './Cart.module.css';
import { useSEO } from '../hooks/useSEO';
import { getProductById, getProductOptions, formatPrice } from '../data/products';

export const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, updateCartItemOptions, clearCart } = useCart();

    const phoneNumber = "573208738961";

    useSEO({
        title: "Carrito de Compras | BreakLab 3D",
        description: "Revisa los productos en tu carrito de compras de BreakLab 3D. Completa tu pedido para coordinar el envío de tus impresiones 3D y productos personalizados por WhatsApp.",
        keywords: "carrito de compras, finalizar compra, impresiones 3d, productos personalizados, breaklab 3d carrito"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const totalItems = cartItems.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0);
    const total = cartItems.reduce((acc, item) => acc + ((Number(item.price) || 0) * (Number(item.quantity) || 1)), 0);

    const handleCheckout = () => {
        if (cartItems.length === 0) return;
        let text = "¡Hola BreakLab! 👋 Quiero finalizar mi compra:%0A%0A";
        cartItems.forEach(item => {
            const itemPrice = Number(item.price) || 0;
            const itemQty = Number(item.quantity) || 1;
            text += `• ${itemQty}x ${encodeURIComponent(item.name || 'Producto')} ($${formatPrice(itemPrice * itemQty)})%0A`;
            if (item.selectedOptions?.para && item.selectedOptions.para !== 'No especificado') {
                text += `  Para: ${encodeURIComponent(item.selectedOptions.para)}%0A`;
            }
            if (item.selectedOptions?.dedicatoria && item.selectedOptions.dedicatoria !== 'Sin dedicatoria') {
                text += `  Dedicatoria: "${encodeURIComponent(item.selectedOptions.dedicatoria)}"%0A`;
            }
        });
        text += `%0A*Total Estimado: $${formatPrice(total)} COP*`;

        window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.cartCard}>
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <span className={styles.cartIcon} aria-hidden="true">🛒</span>
                        <h1>Tu Carrito de Compras</h1>
                    </div>
                    {cartItems.length > 0 && (
                        <span className={styles.headerCount}>
                            {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
                        </span>
                    )}
                </div>

                <div className={styles.content}>
                    {cartItems.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.iconWrapper}>
                                <span className={styles.giftIcon} aria-hidden="true">🎁</span>
                            </div>
                            <h2>Tu carrito está vacío</h2>
                            <p>¡Agrega impresiones 3D, mugs, vasos o packs para empezar tu pedido!</p>
                            <div className={styles.emptyActions}>
                                <Link to="/Impresiones3D" className={styles.continueBtn}>
                                    Explorar Impresiones 3D
                                </Link>
                                <Link to="/Sublimacion" className={styles.continueBtnSecondary}>
                                    Ver Sublimación
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className={styles.cartList}>
                                {cartItems.map((item) => {
                                    const itemPrice = Number(item.price) || 0;
                                    const itemQty = Number(item.quantity) || 1;
                                    const itemSubtotal = itemPrice * itemQty;
                                    const product = item.productId ? getProductById(item.productId) : null;
                                    const editableOptions = product
                                        ? getProductOptions(product).filter(o => Array.isArray(o.choices) && o.choices.length > 1)
                                        : [];

                                    return (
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
                                                            alt={`${item.name} en tu carrito de BreakLab 3D`}
                                                            className={styles.itemImage}
                                                            width="96"
                                                            height="96"
                                                            loading="lazy"
                                                            decoding="async"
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
                                                    <h2>{item.name}</h2>
                                                    <div className={styles.itemPriceRow}>
                                                        <p className={styles.itemPrice}>${formatPrice(itemPrice)}</p>
                                                        {itemQty > 1 && (
                                                            <span className={styles.itemSubtotal}>
                                                                Subtotal: <strong>${formatPrice(itemSubtotal)}</strong>
                                                            </span>
                                                        )}
                                                    </div>
                                                    {item.selectedOptions?.para && item.selectedOptions.para !== 'No especificado' && (
                                                        <p className={styles.itemMetaText}>
                                                            <strong>Para:</strong> {item.selectedOptions.para}
                                                        </p>
                                                    )}
                                                    {item.selectedOptions?.dedicatoria && item.selectedOptions.dedicatoria !== 'Sin dedicatoria' && (
                                                        <p className={`${styles.itemMetaText} ${styles.itemMetaItalic}`}>
                                                            <strong>Dedicatoria:</strong> &ldquo;{item.selectedOptions.dedicatoria}&rdquo;
                                                        </p>
                                                    )}

                                                    {editableOptions.length > 0 && (
                                                        <div className={styles.cartOptionsGroup}>
                                                            {editableOptions.map(opt => (
                                                                <div key={opt.name} className={styles.cartColorSelector}>
                                                                    <label htmlFor={`opt-${opt.name}-${item.id}`}>
                                                                        {opt.label.replace(/:$/, '')}:
                                                                    </label>
                                                                    <select
                                                                        id={`opt-${opt.name}-${item.id}`}
                                                                        value={item.selectedOptions?.[opt.name] || opt.default}
                                                                        onChange={(e) => {
                                                                            const newOptions = {
                                                                                ...(item.selectedOptions || {}),
                                                                                [opt.name]: e.target.value
                                                                            };
                                                                            updateCartItemOptions(item.id, newOptions);
                                                                        }}
                                                                        className={styles.colorSelectDropdown}
                                                                    >
                                                                        {opt.choices.map(choice => (
                                                                            <option key={choice} value={choice}>
                                                                                {choice}
                                                                            </option>
                                                                        ))}
                                                                    </select>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className={styles.itemActions}>
                                                <div className={styles.quantityControls}>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        aria-label={`Disminuir cantidad de ${item.name}`}
                                                    >
                                                        −
                                                    </button>
                                                    <span aria-live="polite">{itemQty}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        aria-label={`Aumentar cantidad de ${item.name}`}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <button
                                                    type="button"
                                                    className={styles.removeBtn}
                                                    onClick={() => removeFromCart(item.id)}
                                                    aria-label={`Eliminar ${item.name} del carrito`}
                                                >
                                                    🗑️ Eliminar
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className={styles.addMoreSection}>
                                <Link to="/Impresiones3D" className={styles.addMoreLink}>
                                    + Añadir Impresiones 3D
                                </Link>
                                <Link to="/Sublimacion" className={styles.addMoreLink}>
                                    + Añadir Sublimación
                                </Link>
                                <button
                                    type="button"
                                    className={styles.clearCartBtn}
                                    onClick={clearCart}
                                >
                                    Vaciar carrito
                                </button>
                            </div>

                            <div className={styles.footer}>
                                <div className={styles.shippingRow}>
                                    <span className={styles.shippingLabel}>🚚 Domicilio:</span>
                                    <span className={styles.shippingValue}>
                                        Costos se calculan al final, depende de tu ubicación
                                    </span>
                                </div>
                                <div className={styles.totalRow}>
                                    <span>Total Estimado ({totalItems} {totalItems === 1 ? 'ítem' : 'ítems'}):</span>
                                    <strong>${formatPrice(total)}</strong>
                                </div>
                                <button type="button" className={styles.whatsappBtn} onClick={handleCheckout}>
                                    <span className={styles.waIcon} aria-hidden="true">💬</span>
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
