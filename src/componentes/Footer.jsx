import { Link } from 'react-router-dom'
import styles from './Footer.module.css'
import logoImg from '../assets/break_lab.webp'
import whatsappIcon from '../assets/whatsapp.webp'
import facebookIcon from '../assets/facebook.webp'
import instagramIcon from '../assets/instagram.webp'
import tiktokIcon from '../assets/tiktok.webp'

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footer_content}>
                <div className={styles.col}>
                    <div className={styles.logo_container}>
                        <img src={logoImg} alt="Logo de BreakLab 3D - Impresión 3D PLA multicolor, sublimación y regalos personalizados en Bogotá" className={styles.logo_img} width="104" height="104" loading="lazy" decoding="async" />
                        <div className={styles.logo_text_wrap}>
                            <span className={styles.logo_text}>BreakLab 3D</span>
                            <span className={styles.logo_subtitle}>Impresiones y Personalizados</span>
                        </div>
                    </div>
                    <p className={styles.desc}>Impresiones 3D y productos personalizados desde 2020</p>
                    <a href="https://www.google.com/maps/search/?api=1&query=Calle+86a+%23111+a+49%2C+Bogot%C3%A1%2C+Colombia" target="_blank" rel="noopener noreferrer" className={styles.info_item} style={{ textDecoration: 'none', color: 'inherit' }} title="Ver en Google Maps">
                        <span>📍</span> <p>Calle 86a #111 a 49, Bogotá</p>
                    </a>
                    <div className={styles.info_item}>
                        <span>📞</span> <p>+57 320 873 8961</p>
                    </div>
                    <div className={styles.info_item}>
                        <span>✉️</span> <p>breaklab.colombia@gmail.com</p>
                    </div>
                </div>
                <div className={styles.col}>
                    <h2>Categorías</h2>
                    <ul>
                        <li><Link to="/Impresiones3D" className={styles.footer_link}>Impresiones 3D</Link></li>
                        <li><Link to="/Sublimacion" className={styles.footer_link}>Sublimación</Link></li>
                        <li><Link to="/Combos" className={styles.footer_link}>Packs</Link></li>
                    </ul>
                </div>
                <div className={styles.col}>
                    <h2>Información</h2>
                    <ul>
                        <li><Link to="/info/sobre-nosotros" className={styles.footer_link}>Sobre Nosotros</Link></li>
                        <li><Link to="/info/envios-entregas" className={styles.footer_link}>Envíos y Entregas</Link></li>
                        <li><Link to="/info/medios-pago" className={styles.footer_link}>Medios de Pago</Link></li>
                        <li><Link to="/info/terminos-condiciones" className={styles.footer_link}>Términos y Condiciones</Link></li>
                        <li><Link to="/info/politica-privacidad" className={styles.footer_link}>Política de Privacidad</Link></li>
                    </ul>
                </div>
                <div className={styles.col}>
                    <h2>Síguenos</h2>
                    <div className={styles.social_container}>
                        <a href="https://wa.me/573208738961" target="_blank" rel="noopener noreferrer" className={`${styles.social_badge} ${styles.whatsapp}`}>
                            <img src={whatsappIcon} alt="WhatsApp de contacto BreakLab 3D Bogotá" className={styles.social_icon} width="22" height="22" loading="lazy" decoding="async" />
                            <span>WhatsApp</span>
                        </a>
                        <a href="https://www.facebook.com/profile.php?id=61573469891570&locale=es_LA" target="_blank" rel="noopener noreferrer" className={`${styles.social_badge} ${styles.facebook}`}>
                            <img src={facebookIcon} alt="Facebook oficial BreakLab 3D Colombia" className={styles.social_icon} width="22" height="22" loading="lazy" decoding="async" />
                            <span>Facebook</span>
                        </a>
                        <a href="https://www.instagram.com/breaklab.colombia/" target="_blank" rel="noopener noreferrer" className={`${styles.social_badge} ${styles.instagram}`}>
                            <img src={instagramIcon} alt="Instagram @breaklab.colombia - Impresión 3D y sublimación" className={styles.social_icon} width="22" height="22" loading="lazy" decoding="async" />
                            <span>Instagram</span>
                        </a>
                        <a href="https://www.tiktok.com/@breaklab6" target="_blank" rel="noopener noreferrer" className={`${styles.social_badge} ${styles.tiktok}`}>
                            <img src={tiktokIcon} alt="TikTok @breaklab6 - Figuras en impresión 3D PLA" className={styles.social_icon} width="22" height="22" loading="lazy" decoding="async" />
                            <span>TikTok</span>
                        </a>
                    </div>
                </div>
            </div>
            <div className={styles.footer_bottom}>
                <p>© 2026 BreakLab 3D - Todos los derechos reservados | Impresiones 3D y Productos Personalizados</p>
            </div>
        </footer>
    )
}
