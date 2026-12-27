import React, { useState, useEffect } from 'react';
import styles from './Contacto.module.css';
import { useSEO } from '../hooks/useSEO';

// -----------------------------------------------------------------------------------------
// CONFIGURACIÓN DE ENVÍO DE CORREOS
// Pega aquí la URL de tu Web App de Google Apps Script (Opción 2: envío dual automático a BreakLab y al cliente)
export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyqzBcik7-3EFYXR_UVCjb9sOyPUi5hFTVzLZw9BPujO2NubiH_qHHrS5l_kvcgkrlZ/exec"; 

// Respaldo secundario mediante Web3Forms (notificación a BreakLab)
const WEB3FORMS_ACCESS_KEY = "70eb391a-0ed2-4987-ab7e-1b1a3e8026f6";
// -----------------------------------------------------------------------------------------

export const Contacto = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        ocasion: 'cumpleanos',
        mensaje: '',
        aceptoTerminos: false
    });
    const [mostrarClausula, setMostrarClausula] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useSEO({
        title: "Contacto | Pedidos y Cotizaciones | BreakLab 3D",
        description: "Contáctanos para cotizar impresiones 3D y productos personalizados en Bogotá. Estaremos encantados de ayudarte a crear piezas únicas.",
        keywords: "contacto breaklab 3d, cotizar impresiones 3d, productos personalizados bogota, detalles personalizados telefono"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const sendEmailInBackground = async (labelOcasion) => {
        const fechaConsentimiento = new Date().toLocaleString('es-CO', {
            timeZone: 'America/Bogota',
            dateStyle: 'full',
            timeStyle: 'medium'
        });

        const payload = {
            nombre: formData.nombre,
            email: formData.email,
            telefono: formData.telefono,
            ocasion: labelOcasion,
            mensaje: formData.mensaje,
            consentimiento_ley_1581: "AUTORIZADO",
            clausula_legal: "El titular autoriza de forma libre y voluntaria el tratamiento de sus datos personales para cotización y gestión de pedidos bajo la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia.",
            fecha_consentimiento: fechaConsentimiento
        };

        // 1. Envío prioritario con Google Apps Script (Envía correo a BreakLab Y correo de confirmación al cliente)
        if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.trim() !== "") {
            try {
                await fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: {
                        "Content-Type": "text/plain;charset=utf-8"
                    },
                    body: JSON.stringify(payload)
                });
                console.log("Solicitud procesada con Google Apps Script (envío automático a BreakLab y al cliente).");
                return;
            } catch (err) {
                console.warn("No se pudo conectar con Google Apps Script, intentando respaldo Web3Forms:", err);
            }
        }

        // 2. Respaldo a través de Web3Forms (notificación a BreakLab)
        if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
            const emailBody = {
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `Nueva Cotización y Consentimiento Datos - ${formData.nombre}`,
                from_name: "Contacto BreakLab",
                to_email: "breaklab.colombia@gmail.com",
                replyto: formData.email,
                name: formData.nombre,
                email: formData.email,
                phone: formData.telefono,
                occasion: labelOcasion,
                message: formData.mensaje,
                consentimiento_ley_1581_colombia: "AUTORIZADO por el usuario",
                clausula_legal: "El titular autoriza de forma libre y voluntaria el tratamiento de sus datos personales para cotización y gestión de pedidos bajo la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia.",
                fecha_consentimiento: fechaConsentimiento,
                correo_notificado: formData.email
            };

            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(emailBody)
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    console.log("Correo enviado con éxito a BreakLab por Web3Forms.");
                } else {
                    console.error("Error al enviar correo por Web3Forms:", data.message);
                }
            })
            .catch(err => {
                console.error("Error de conexión al enviar correo:", err);
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.aceptoTerminos) {
            alert("Por favor, marca la casilla 'Autorizo' para continuar con el envío de tu mensaje.");
            return;
        }
        setSubmitted(true);

        const ocasionLabels = {
            cumpleanos: "Aniversario / Cumpleaños 🎂",
            amor: "Amor / San Valentín 💖",
            madre_padre: "Día de la Madre / Padre 👩‍👦",
            corporativo: "Regalo Empresarial 💼",
            otro: "Otra Ocasión Especial 🎉"
        };
        const labelOcasion = ocasionLabels[formData.ocasion] || formData.ocasion;

        // Enviar correo silenciosamente en segundo plano
        sendEmailInBackground(labelOcasion);

        // Abrir WhatsApp con el texto pre-rellenado
        handleSendWhatsApp(labelOcasion);
    };

    const handleSendWhatsApp = (labelOcasion) => {
        let finalLabel = labelOcasion;
        if (typeof labelOcasion !== 'string') {
            const ocasionLabels = {
                cumpleanos: "Aniversario / Cumpleaños 🎂",
                amor: "Amor / San Valentín 💖",
                madre_padre: "Día de la Madre / Padre 👩‍👦",
                corporativo: "Regalo Empresarial 💼",
                otro: "Otra Ocasión Especial 🎉"
            };
            finalLabel = ocasionLabels[formData.ocasion] || formData.ocasion;
        }

        const text = `¡Hola BreakLab! Me gustaría realizar una cotización:\n\n` +
            `*Nombre:* ${formData.nombre}\n` +
            `*Email:* ${formData.email}\n` +
            `*Teléfono:* ${formData.telefono}\n` +
            `*Ocasión:* ${finalLabel}\n` +
            `*Mensaje:* ${formData.mensaje}\n\n` +
            `⚖️ *Autorización Habeas Data (Colombia):* Acepto el tratamiento de mis datos personales de acuerdo con la Ley 1581 de 2012 y la Política de Privacidad de BreakLab.`;

        window.open(`https://wa.me/573208738961?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    };

    
    return (
        <section className={styles.contacto_section}>
            <div className={styles.contacto_container}>
                {!submitted ? (
                    <>
                        <div className={styles.info_column}>
                            <span className={styles.tag}>¡Hablemos!</span>
                            <h1 className={styles.main_title}>Creemos Momentos Mágicos Juntos</h1>
                            <p className={styles.subtitle}>
                                ¿Tienes una idea especial en mente, una duda o deseas una cotización corporativa?
                                Escríbenos y nuestro equipo creativo te ayudará a diseñar el regalo perfecto.
                            </p>
                            <div className={styles.info_cards}>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Calle+86a+%23111+a+49%2C+Bogot%C3%A1%2C+Colombia"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.info_card} ${styles.info_card_link}`}
                                    title="Abrir ubicación en Google Maps"
                                >
                                    <span className={styles.card_icon} style={{ backgroundColor: '#f4ebe6' }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#6b1d2f" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                        </svg>
                                    </span>
                                    <div className={styles.card_text_wrap}>
                                        <div className={styles.card_header_row}>
                                            <h2>Dirección</h2>
                                            <span className={styles.map_link_pill}>
                                                Ver en Maps
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                                    <polyline points="15 3 21 3 21 9"></polyline>
                                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                                </svg>
                                            </span>
                                        </div>
                                        <p>Calle 86a #111 a 49, Bogotá</p>
                                    </div>
                                </a>

                                <a
                                    href="https://wa.me/573208738961"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.info_card} ${styles.info_card_link}`}
                                    title="Chatear por WhatsApp"
                                >
                                    <span className={styles.card_icon} style={{ backgroundColor: '#e8f8f0' }}>
                                        <svg width="26" height="26" viewBox="0 0 24 24" fill="#25D366" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.864-9.86.002-2.638-1.022-5.117-2.884-6.98C16.386 1.898 13.916.87 11.272.87 5.834.87 1.411 5.289 1.409 10.73c0 1.558.423 3.082 1.222 4.41l-.979 3.57 3.66-.96c1.332.727 2.768 1.124 4.335 1.124zm11.362-7.75c-.29-.145-1.716-.847-1.982-.944-.266-.097-.46-.145-.653.145-.193.29-.747.944-.916 1.137-.169.194-.338.218-.628.073-.29-.145-1.222-.45-2.327-1.436-.86-.767-1.44-1.716-1.609-2.006-.17-.29-.018-.446.127-.59.13-.13.29-.339.435-.508.145-.17.193-.29.29-.484.097-.193.048-.362-.024-.508-.073-.145-.653-1.573-.894-2.153-.235-.565-.472-.489-.653-.498-.169-.008-.362-.01-.555-.01-.193 0-.508.072-.773.362-.266.29-1.014.99-1.014 2.415 0 1.425 1.038 2.802 1.182 2.996.145.193 2.043 3.12 4.95 4.378.69.299 1.23.478 1.649.612.693.22 1.325.19 1.824.115.556-.08 1.716-.7 1.958-1.378.242-.677.242-1.258.17-1.378-.073-.12-.266-.193-.556-.339z"/>
                                        </svg>
                                    </span>
                                    <div>
                                        <h2>WhatsApp Directo</h2>
                                        <p>+57 320 873 8961</p>
                                    </div>
                                </a>

                                <a
                                    href="mailto:breaklab.colombia@gmail.com"
                                    className={`${styles.info_card} ${styles.info_card_link}`}
                                    title="Enviar correo a BreakLab"
                                >
                                    <span className={styles.card_icon} style={{ backgroundColor: '#fde8e8' }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#EA4335" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                        </svg>
                                    </span>
                                    <div>
                                        <h2>Correo Electrónico</h2>
                                        <p>breaklab.colombia@gmail.com</p>
                                    </div>
                                </a>
                            </div>

                            {/* Mapa Interactivo debajo del correo */}
                            <div className={styles.map_wrapper}>
                                <div className={styles.map_header}>
                                    <span className={styles.map_title}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#d65b79" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                        </svg>
                                        Ubicación BreakLab: Calle 86a #111 a 49
                                    </span>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=Calle+86a+%23111+a+49%2C+Bogot%C3%A1%2C+Colombia"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.map_open_btn}
                                    >
                                        Abrir en Maps ↗
                                    </a>
                                </div>
                                <div className={styles.map_frame_box}>
                                    <iframe
                                        title="Mapa de Ubicación BreakLab - Calle 86a #111 a 49 Bogotá"
                                        src="https://maps.google.com/maps?q=Calle%2086a%20%23111%20a%2049%2C%20Bogot%C3%A1%2C%20Colombia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                                        className={styles.map_iframe}
                                        loading="lazy"
                                        allowFullScreen
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </div>

                        <div className={styles.form_column}>
                            <form className={styles.form} onSubmit={handleSubmit}>
                                <div className={styles.field_group}>
                                    <label htmlFor="nombre">Nombre Completo *</label>
                                    <input
                                        type="text"
                                        id="nombre"
                                        name="nombre"
                                        required
                                        placeholder="Escribe tu nombre..."
                                        value={formData.nombre}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className={styles.field_row}>
                                    <div className={styles.field_group}>
                                        <label htmlFor="email">Correo Electrónico *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            placeholder="ejemplo@correo.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className={styles.field_group}>
                                        <label htmlFor="telefono">WhatsApp / Teléfono *</label>
                                        <input
                                            type="tel"
                                            id="telefono"
                                            name="telefono"
                                            required
                                            placeholder="300 123 4567"
                                            value={formData.telefono}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className={styles.field_group}>
                                    <label htmlFor="ocasion">Ocasión Especial</label>
                                    <select
                                        id="ocasion"
                                        name="ocasion"
                                        value={formData.ocasion}
                                        onChange={handleChange}
                                    >
                                        <option value="cumpleanos">Aniversario / Cumpleaños 🎂</option>
                                        <option value="amor">Amor / San Valentín 💖</option>
                                        <option value="madre_padre">Día de la Madre / Padre 👩‍👦</option>
                                        <option value="corporativo">Regalo Empresarial 💼</option>
                                        <option value="otro">Otra Ocasión Especial 🎉</option>
                                    </select>
                                </div>

                                <div className={styles.field_group}>
                                    <label htmlFor="mensaje">Cuéntanos tu idea (detalles del regalo) *</label>
                                    <textarea
                                        id="mensaje"
                                        name="mensaje"
                                        required
                                        rows="4"
                                        placeholder="Cuéntanos qué te gustaría incluir, temática, fecha de entrega y cualquier detalle personalizado..."
                                        value={formData.mensaje}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <div className={styles.legal_clause_card} style={{ marginBottom: '1.5rem' }}>
                                    <label className={styles.checkbox_label} htmlFor="aceptoTerminos" style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer', marginBottom: '0.5rem' }}>
                                        <input
                                            type="checkbox"
                                            id="aceptoTerminos"
                                            name="aceptoTerminos"
                                            required
                                            checked={formData.aceptoTerminos}
                                            onChange={handleChange}
                                            className={styles.checkbox_input}
                                        />
                                        <span className={styles.checkbox_text}>
                                            <strong>Autorizo a BreakLab</strong> el tratamiento de mis datos personales conforme a la <strong>Ley 1581 de 2012</strong> (Habeas Data) y Decreto 1377 de 2013 de Colombia para la cotización y gestión de mi pedido. *
                                        </span>
                                    </label>

                                    <div className={styles.legal_card_header} style={{ marginTop: '0.4rem', marginBottom: 0 }}>
                                        <button
                                            type="button"
                                            className={styles.legal_toggle_btn}
                                            onClick={() => setMostrarClausula(!mostrarClausula)}
                                        >
                                            {mostrarClausula ? 'Ocultar términos y condiciones ▲' : 'Ver términos y condiciones de datos ▼'}
                                        </button>
                                    </div>

                                    {mostrarClausula && (
                                        <div className={styles.legal_card_full}>
                                            <p>
                                                <strong>1. Responsable del Tratamiento:</strong> BreakLab, Bogotá, Colombia (Correo: <em>breaklab.colombia@gmail.com</em> - Teléfono oficial: <em>320 873 8961</em>).<br />
                                                <strong>2. Finalidad de los Datos:</strong> La información suministrada a través de este formulario será tratada para: cotizar productos, coordinar pedidos personalizados y entregas, atender solicitudes y brindar soporte al cliente.<br />
                                                <strong>3. Derechos del Titular (Habeas Data):</strong> Tienes derecho a conocer, actualizar, rectificar y suprimir tus datos personales, así como revocar la autorización otorgada en cualquier momento mediante comunicación a nuestros canales oficiales.<br />
                                                <strong>4. Confidencialidad:</strong> Garantizamos que tus datos no serán cedidos, vendidos ni compartidos con terceros ajenos a la operación del pedido.<br />
                                                Al marcar esta casilla y enviar el formulario, manifiestas tu consentimiento expreso, previo e informado.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <button type="submit" className={styles.submit_btn}>
                                    Enviar Mensaje 💝
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className={styles.success_container}>
                        <div className={styles.success_icon}>✨🎉</div>
                        <h2>¡Tu mensaje ha sido enviado con éxito!</h2>
                        <p className={styles.success_text}>
                            Gracias por contactar con <strong>BreakLab</strong>, <strong>{formData.nombre}</strong>. Hemos enviado un correo de confirmación a <strong>{formData.email}</strong> y nuestro equipo creativo te responderá en menos de 2 horas.
                        </p>

                        <div className={styles.consent_badge_box}>
                            <span className={styles.consent_badge_title}>
                                ⚖️ Constancia de Consentimiento (Ley 1581 de 2012 - Colombia)
                            </span>
                            <p>
                                Registramos tu solicitud y autorización de tratamiento de datos para el correo <strong>{formData.email}</strong> y teléfono <strong>{formData.telefono}</strong>. Tanto tú como BreakLab cuentan con respaldo y constancia de esta solicitud para la cotización de tu pedido.
                            </p>
                        </div>

                        <div className={styles.success_actions}>
                            <button className={styles.wa_direct_btn} onClick={handleSendWhatsApp}>
                                Enviar copia rápida por WhatsApp 💬
                            </button>
                            <button className={styles.back_btn} onClick={() => setSubmitted(false)}>
                                Regresar al formulario
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};