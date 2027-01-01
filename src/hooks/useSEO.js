import { useEffect } from 'react';

/**
 * Hook para optimizar dinámicamente el SEO en cada ruta de una SPA React.
 * Admite metatítulos, descripciones, palabras clave, URL canónicas, Open Graph, Twitter Cards y JSON-LD.
 */
export function useSEO({
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    ogType = 'website',
    canonical,
    schema,
    schemaId = 'jsonld-schema'
}) {
    const schemaJson = schema ? JSON.stringify(schema) : null;

    useEffect(() => {
        const SITE_ORIGIN = 'https://breaklab3d.com';

        // Helper para convertir rutas relativas a URLs absolutas (esencial para buscadores y redes sociales)
        const getAbsoluteUrl = (path) => {
            if (!path) return '';
            if (/^https?:\/\//i.test(path)) return path;
            const cleanPath = path.startsWith('/') ? path : `/${path}`;
            return `${SITE_ORIGIN}${cleanPath}`;
        };

        // 1. Título de la página
        if (title) {
            document.title = title;
        }

        // Helper para crear o actualizar etiquetas meta
        const updateOrCreateMeta = (attrName, attrVal, contentVal) => {
            if (contentVal === undefined || contentVal === null) return;
            let meta = document.querySelector(`meta[${attrName}="${attrVal}"]`);
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute(attrName, attrVal);
                document.head.appendChild(meta);
            }
            meta.setAttribute('content', contentVal);
        };

        // 2. Metadatos Estándar
        updateOrCreateMeta('name', 'description', description);
        updateOrCreateMeta('name', 'keywords', keywords);

        // 3. Open Graph (Para redes sociales y mensajería como WhatsApp e Instagram)
        const resolvedOgImage = getAbsoluteUrl(ogImage || '/break_lab_logo.png');
        const resolvedUrl = getAbsoluteUrl(ogUrl || canonical || window.location.pathname);
        updateOrCreateMeta('property', 'og:site_name', 'BreakLab 3D');
        updateOrCreateMeta('property', 'og:locale', 'es_CO');
        updateOrCreateMeta('property', 'og:title', ogTitle || title);
        updateOrCreateMeta('property', 'og:description', ogDescription || description);
        updateOrCreateMeta('property', 'og:image', resolvedOgImage);
        updateOrCreateMeta('property', 'og:image:secure_url', resolvedOgImage);
        updateOrCreateMeta('property', 'og:image:alt', ogTitle || title || 'BreakLab 3D - Impresión 3D y Sublimación en Bogotá');
        updateOrCreateMeta('property', 'og:url', resolvedUrl);
        updateOrCreateMeta('property', 'og:type', ogType);

        // 4. Twitter Cards
        updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
        updateOrCreateMeta('name', 'twitter:title', ogTitle || title);
        updateOrCreateMeta('name', 'twitter:description', ogDescription || description);
        updateOrCreateMeta('name', 'twitter:image', resolvedOgImage);
        updateOrCreateMeta('name', 'twitter:image:alt', ogTitle || title || 'BreakLab 3D Bogotá');

        // 5. Enlace Canónico (Evita penalizaciones por contenido duplicado, limpia query parameters y hash)
        let canonicalLink = document.querySelector('link[rel="canonical"]');
        const hrefVal = canonical ? getAbsoluteUrl(canonical) : getAbsoluteUrl(window.location.pathname);
        if (!canonicalLink) {
            canonicalLink = document.createElement('link');
            canonicalLink.setAttribute('rel', 'canonical');
            document.head.appendChild(canonicalLink);
        }
        canonicalLink.setAttribute('href', hrefVal);

        // 6. Esquema de Datos Estructurados JSON-LD (crea o actualiza sin duplicar)
        let schemaScript = document.getElementById(schemaId);
        if (schemaJson) {
            if (!schemaScript) {
                schemaScript = document.createElement('script');
                schemaScript.setAttribute('type', 'application/ld+json');
                schemaScript.setAttribute('id', schemaId);
                document.head.appendChild(schemaScript);
            }
            schemaScript.textContent = schemaJson;
        } else if (schemaScript) {
            schemaScript.remove();
        }

        // Cleanup al desmontar o cambiar de vista: elimina el script JSON-LD dinámico para no mezclarlo con LocalBusiness
        return () => {
            if (schemaJson) {
                const currentSchema = document.getElementById(schemaId);
                if (currentSchema) {
                    currentSchema.remove();
                }
            }
        };
    }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogUrl, ogType, canonical, schemaJson, schemaId]);
}
