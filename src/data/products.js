// Swiper imports
import imgFigura3d from '../assets/Swiper/impresion-3d-personajes-videojuegos.png';
import imgRompecabezasLuffy from '../assets/Swiper/rompecabezas-magnetico-one-piece-luffy.png';
import imgVasoMascotas from '../assets/Swiper/vaso-frost-personalizado-mascotas.png';
import breakLabLogo from '../assets/break_lab_logo.jpeg';

const rawCreaTuBoxImages = import.meta.glob('../assets/Crea_tu_box_articulos/**/*.{jpeg,jpg,png,webp}', { eager: true });
const getBoxAsset = (relPath) => {
    const cleanRel = relPath.replace(/\\/g, '/');
    const exactKey = `../assets/Crea_tu_box_articulos/${cleanRel}`;
    if (rawCreaTuBoxImages[exactKey]) {
        return rawCreaTuBoxImages[exactKey].default || rawCreaTuBoxImages[exactKey];
    }
    const fileName = cleanRel.split('/').pop().toLowerCase();
    for (const [key, mod] of Object.entries(rawCreaTuBoxImages)) {
        if (key.toLowerCase().endsWith(fileName)) {
            return mod.default || mod;
        }
    }
    return breakLabLogo;
};

// Kit Cómo Entrenar a Tu Dragón imports
import imgDragonSet from '../assets/Products/Boxs/kit-regalo-personalizado-como-entrenar-a-tu-dragon-tazas-puzzle/set-regalo-pareja-toothless-light-fury-tazas-puzzle-corazon-spotify-chimuelo.jpeg';
import imgDragonTazaNorma from '../assets/Products/Boxs/kit-regalo-personalizado-como-entrenar-a-tu-dragon-tazas-puzzle/taza-personalizada-nombre-norma-toothless-codigo-spotify-arcoiris.png';
import imgDragonTazasPareja from '../assets/Products/Boxs/kit-regalo-personalizado-como-entrenar-a-tu-dragon-tazas-puzzle/tazas-ceramica-toothless-furia-luminosa-como-entrenar-a-tu-dragon.jpeg';
import imgDragonTazaJuan from '../assets/Products/Boxs/kit-regalo-personalizado-como-entrenar-a-tu-dragon-tazas-puzzle/tazas-personalizadas-nombre-juan-toothless-light-fury-codigo-spotify.jpeg';
import videoDragonPuzzle from '../assets/Products/Boxs/kit-regalo-personalizado-como-entrenar-a-tu-dragon-tazas-puzzle/video-demostracion-puzzle-corazon-spotify-regalo-pareja-toothless-light-fury.mp4';

// Boxs / Box temática imports
import imgBoxTematica from '../assets/Products/Boxs/Box temática/gelatorta-tematica-one-piece-set-regalo.png';

// Llaveros imports — Llaveros Acrílicos Personalizados
import imgLlaveroMarioLuigi from '../assets/Products/Llaveros/Llaveros_acrilicos_personalizados/coleccion-llaveros-acrilicos-personalizados-breaklab/llavero-cuadrado-acrilico-mario-luigi-bros.png';
import imgLlaveroAcrilicoRedondo from '../assets/Products/Llaveros/Llaveros_acrilicos_personalizados/coleccion-llaveros-acrilicos-personalizados-breaklab/breaklab-llavero-acrilico-redondo-personalizable-marmol.jpeg';
import imgLlaveroAcrilicoRectangular from '../assets/Products/Llaveros/Llaveros_acrilicos_personalizados/coleccion-llaveros-acrilicos-personalizados-breaklab/breaklab-llavero-acrilico-rectangular-transparente-portafolio.jpeg';
import imgLlaveroAcrilicoCorazon from '../assets/Products/Llaveros/Llaveros_acrilicos_personalizados/coleccion-llaveros-acrilicos-personalizados-breaklab/breaklab-llaveros-acrilicos-forma-corazon-personalizados.jpeg';

// Llaveros imports — Llaveros Metalizados Personalizados
import imgLlaveroOnePieceBandera from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-destapador-personalizado/llavero-destapador-metalico-one-piece-bandera.png';
import imgLlaveroDestapadorSublimacion from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-destapador-personalizado/llavero_abridor_metalico_personalizable_sublimacion.jpeg';
import imgLlaveroPokemonPikachu from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-rectangular-personalizado/llavero-rectangular-personalizado-pokemon-pikachu.png';
import imgLlaveroRectangularMetalico from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-rectangular-personalizado/llavero_rectangular_metalico_sublimacion_portafolio.jpeg';
import imgLlaveroLuffyOnePiece from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-metalico-circular/llavero-redondo-personalizado-luffy-one-piece.png';
import imgLlaveroRedondoMetalico from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-metalico-circular/llavero_redondo_metal_personalizado_merchandising.jpeg';

// Llaveros imports — Llaveros Impresión 3D
import imgLlaveroAguacatePareja from '../assets/Products/Llaveros/Llaveros_impresion_3d/llaveros-aguacate-clicker-pareja-breaklab/llaveros-pareja-aguacate-clicker-amor-y-amistad-bogota.jpeg';
import videoLlaveroAguacate from '../assets/Products/Llaveros/Llaveros_impresion_3d/llaveros-aguacate-clicker-pareja-breaklab/video-llavero-clicker-aguacate-corazon-impresion-3d.mp4';
import imgLlaveroHelloKittyRosa from '../assets/Products/Llaveros/Llaveros_impresion_3d/Llavero_3D_Promocionales_Hello_Kitty/llavero_coleccionable_hello_kitty_rosa.jpeg';
import imgLlaveroHelloKittyMano from '../assets/Products/Llaveros/Llaveros_impresion_3d/Llavero_3D_Promocionales_Hello_Kitty/llavero_hello_kitty_impresion_3d_mano.jpeg';
import videoLlaveroHelloKitty from '../assets/Products/Llaveros/Llaveros_impresion_3d/Llavero_3D_Promocionales_Hello_Kitty/llaveros_coleccionables_hello_kitty.mp4';
import imgLlaveroGtaViColeccion from '../assets/Products/Llaveros/Llaveros_impresion_3d/recursos_coleccion_llaveros_gta_vi_impresion_3d_regalo_breaklab/coleccion_llaveros_gta_vi_vice_city_impresion_3d_regalo_breaklab.jpeg';
import imgLlaveroGtaViMotelCocodrilo from '../assets/Products/Llaveros/Llaveros_impresion_3d/recursos_coleccion_llaveros_gta_vi_impresion_3d_regalo_breaklab/llaveros_coleccionables_gta_vi_motel_cocodrilo_impresion_3d_regalo_breaklab.jpeg';
import imgLlaveroGtaViAutoDisquete from '../assets/Products/Llaveros/Llaveros_impresion_3d/recursos_coleccion_llaveros_gta_vi_impresion_3d_regalo_breaklab/llaveros_personalizados_gta_vi_auto_disquete_impresion_3d_regalo_breaklab.jpeg';
import imgLlaveroGtaViSetMulticolor from '../assets/Products/Llaveros/Llaveros_impresion_3d/recursos_coleccion_llaveros_gta_vi_impresion_3d_regalo_breaklab/set_llaveros_gamer_gta_vi_multicolor_impresion_3d_regalo_breaklab.jpeg';
import videoLlaveroGtaVi from '../assets/Products/Llaveros/Llaveros_impresion_3d/recursos_coleccion_llaveros_gta_vi_impresion_3d_regalo_breaklab/video_coleccion_llaveros_gta_vi_impresion_3d_regal.mp4';

// Mugs imports
import imgMugNeonPack from '../assets/Products/Mugs/set-tazas-ceramica-colores-neon-coleccion.png';
import imgMugBordeAsaNegra from '../assets/Products/Mugs/taza-blanca-borde-asa-negra-personalizable.png';
import imgMugAsaCorazonUp from '../assets/Products/Mugs/taza-blanca-ceramica-asa-corazon-regalo-up.png';
import imgMugAsaCorazon from '../assets/Products/Mugs/taza-blanca-ceramica-asa-corazon-regalo.png';
import imgMugBlancoPersonalizado from '../assets/Products/Mugs/mug_blanco_personalizado.jpeg';
import imgMugBordeAsaDorada from '../assets/Products/Mugs/taza-ceramica-borde-asa-dorada-premium.png';
import imgMugInteriorAmarillo from '../assets/Products/Mugs/taza-ceramica-interior-asa-amarillo-sol.png';
import imgMugInteriorAzul from '../assets/Products/Mugs/taza-ceramica-interior-asa-azul-rey-lisa.png';
import imgMugInteriorRojo from '../assets/Products/Mugs/taza-ceramica-interior-asa-rojo-vibrante.png';
import imgMugInteriorVerde from '../assets/Products/Mugs/taza-ceramica-interior-asa-verde-lisa.png';
import imgMugDbz from '../assets/Products/Mugs/taza-coleccion-dragon-ball-z-goku-vegeta-azul.png';
import imgMugMagicaGlitter from '../assets/Products/Mugs/taza-magica-glitter-galaxia-personalizada.png';
import imgMugNeonCyberpunk from '../assets/Products/Mugs/taza-neon-verde-diseno-cyberpunk-sci-fi.png';
import imgMugPikachuCharizard from '../assets/Products/Mugs/taza-oficial-pokemon-pikachu-charizard-amarilla.png';
import imgMugDeathNote from '../assets/Products/Mugs/taza-personalizada-death-note-anime-diseno-exclusivo.png';
import imgMugHoraAventura from '../assets/Products/Mugs/taza-personalizada-hora-de-aventura-fin-jake-verde.png';
import imgMugDoradaRomantica from '../assets/Products/Mugs/taza-romantica-personalizada-dorada-aniversario.png';
import imgMugLuffyRojo from '../assets/Products/Mugs/taza-sublimada-one-piece-luffy-diseno-rojo.png';
import imgMugColoresVariados from '../assets/Products/Mugs/tazas-ceramica-colores-variados-personalizables.png';
import imgMugParejas1 from '../assets/Products/Mugs/tazas-personalizadas-pareja.png';
import imgMugParejas2 from '../assets/Products/Mugs/tazas-personalizadas-pareja-ilustracion-romantica.png';

// Rompecabezas imports
import imgPuzzleSaintSeiyaHades from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-caballeros-del-zodiaco-magneticos/rompecabezas-caballeros-zodiaco-saint-seiya-hades.png';
import imgPuzzleSaintSeiya from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-caballeros-del-zodiaco-magneticos/rompecabezas-caballeros-zodiaco-saint-seiya.png';
import imgPuzzleGohan from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-dragon-ball-z-magneticos/rompecabezas-dragon-ball-z-gohan.png';
import imgPuzzleGokuFrieza from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-dragon-ball-z-magneticos/rompecabezas-dragon-ball-z-goku-frieza.png';
import imgPuzzleGokuShenlong from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-dragon-ball-z-magneticos/rompecabezas-dragon-ball-z-goku-shenlong.png';
import imgPuzzleGokuFamiliar from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-dragon-ball-z-magneticos/rompecabezas-familiar-dragon-ball-goku.png';
import imgPuzzleLuffyZoroDuelo from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-one-piece-magneticos/rompecabezas-one-piece-luffy-zoro-duelo.png';
import imgPuzzleZoroEspadas from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-one-piece-magneticos/rompecabezas-one-piece-roronoa-zoro-espadas.png';
import imgPuzzleTripulacion from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-one-piece-magneticos/rompecabezas-one-piece-tripulacion-piratas.png';
import imgPuzzlePokemon from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-pokemon-magneticos/rompecabezas-pokemon-pikachu-bulbasaur-charmander.png';
import imgPuzzleSailorMoonGato from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-sailor-moon-magneticos/rompecabezas-sailor-moon-gato-luna.png';
import imgPuzzleSailorMoonGuerreras from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-sailor-moon-magneticos/rompecabezas-sailor-moon-guerreras-luna.png';
import imgPuzzleMarioBros from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-mario-bross-magneticos/rompecabezas-super-mario-bros-aventura.png';
import imgPuzzleYugiohDragonBlanco from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-yugi-oh-magneticos/rompecabezas-yu-gi-oh-dragon-blanco-ojos-azules.png';
import imgPuzzleYugiohDragonRojo from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-yugi-oh-magneticos/rompecabezas-yu-gi-oh-dragon-rojo-fuego.png';
import imgPuzzleYugiohExodia from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-yugi-oh-magneticos/rompecabezas-yu-gi-oh-exodia-cartas.png';
import imgPuzzleYugiohMagoOscuro from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-yugi-oh-magneticos/rompecabezas-yu-gi-oh-mago-oscuro-yugi.png';
import videoPuzzleYugioh from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-yugi-oh-magneticos/video-rompecabezas-magnetico-yugioh-coleccionable-bogota.mp4';
import videoPuzzleOnePieceDuelo from '../assets/Products/Rompecabezas/video-rompecabezas-magnetico-one-piece-luffy-zoro-bogota.mp4';

// Variedades imports
import imgMousePadWow from '../assets/Products/Variedades/mouse-pad-gamer-mapa-world-of-warcraft-personalizado.png';
import imgMousePadGelCrash from '../assets/Products/Variedades/mouse-pad-gel-crash-bandicoot-diseno-gaming.png';
import imgPlacaPerroPanelita from '../assets/Products/Variedades/placa-identificacion-perros-personalizada-nombre-panelita.png';
import imgRelojDespertadorCubo from '../assets/Products/Variedades/reloj-despertador-cubo-personajes-cartoon-network-breaklab.png';

// Imanes 3D 16cm imports
import imgImanSet16cm from '../assets/Products/Variedades/imanes-nevera-puerta-3d-16cm-personajes-coleccionables/set-imanes-nevera-16cm-wile-e-coyote-pato-lucas-pikachu-3d.jpeg';
import imgImanCoyoteHelp from '../assets/Products/Variedades/imanes-nevera-puerta-3d-16cm-personajes-coleccionables/iman-nevera-wile-e-coyote-16cm-cartel-help-looney-tunes-3d.jpeg';
import imgImanPatoLucas from '../assets/Products/Variedades/imanes-nevera-puerta-3d-16cm-personajes-coleccionables/iman-nevera-pato-lucas-16cm-estrellado-looney-tunes-3d.jpeg';
import imgImanPikachu from '../assets/Products/Variedades/imanes-nevera-puerta-3d-16cm-personajes-coleccionables/iman-nevera-pikachu-16cm-grieta-pared-pokemon-3d.jpeg';
import videoImanCoyote from '../assets/Products/Variedades/imanes-nevera-puerta-3d-16cm-personajes-coleccionables/iman-nevera-wile-e-coyote-18cm-cartel-help-ventana-bogota.mp4';

// Lagartija Moto / Bici 3D imports
import imgLagartijaMotoDivertida from '../assets/Products/Variedades/regalo_lagartija_moto_acompañante_3d/figura_decorativa_para_moto_lagartija_divertida.jpeg';
import imgLagartijaColeccion from '../assets/Products/Variedades/regalo_lagartija_moto_acompañante_3d/coleccion_figuras_impresion_3d_lagartijas_divertidas.jpeg';
import imgLagartijaManubrio from '../assets/Products/Variedades/regalo_lagartija_moto_acompañante_3d/adorno_divertido_para_manubrio_de_moto.jpeg';
import imgLagartijaBici from '../assets/Products/Variedades/regalo_lagartija_moto_acompañante_3d/figura_decorativa_para_ciclista_con_lagartija_3d.jpg';
import imgLagartijaRuta from '../assets/Products/Variedades/regalo_lagartija_moto_acompañante_3d/accesorio_divertido_para_bicicleta_de_ruta_lagartija.jpg';
import videoLagartijaMoto from '../assets/Products/Variedades/regalo_lagartija_moto_acompañante_3d/coleccion_figuras_impresion_3d_lagartija_moto.mp4';

// Huevo Frito Wall Hanger imports
import imgColgadorHuevoFrito from '../assets/Products/Variedades/colgador-3d-huevo-frito/colgador-pared-huevo-frito-impresion-3d.jpeg';
import imgColgadorHuevoFritoGancho from '../assets/Products/Variedades/colgador-3d-huevo-frito/gancho-pared-huevo-frito-3d-minimalista.jpeg';
import videoColgadorHuevoFrito from '../assets/Products/Variedades/colgador-3d-huevo-frito/video-proceso-colgador-huevo-frito-3d.mp4';

// Vasos imports
import imgVasoMasonJar from '../assets/Products/Vasos/tarros-mason-jar-vidrio-satinado-degradado-colores.png';
import imgVasoNeonOpalizado from '../assets/Products/Vasos/tazas-neon-opalizadas-mate-personalizadas-pack-colores.png';
import imgVasoOpalizadoRojo from '../assets/Products/Vasos/Vaso-opalizado-fondo-color-tapa/vaso_esmerilado_rojo_con_frase_negra_portafolio.jpeg';
import imgVasoOpalizadoVerde from '../assets/Products/Vasos/Vaso-opalizado-fondo-color-tapa/vaso_esmerilado_verde_con_frase_negra_portafolio.jpeg';

// Combos imports
import imgComboAvengersTazaMarvelVengadoresHulkWolverineGrupo from '../assets/Products/Combos_mugs/Combo_Avengers/taza-marvel-vengadores-hulk-wolverine-grupo.png';
import imgComboAvengersSpiderman from '../assets/Products/Combos_mugs/Combo_Avengers/taza-cafe-spiderman-comic-marvel-personalizada.png';
import imgComboAvengersHulk from '../assets/Products/Combos_mugs/Combo_Avengers/taza-coleccionable-the-incredible-hulk-marvel-regalo.png';
import imgComboAvengersPersonalizada from '../assets/Products/Combos_mugs/Combo_Avengers/taza-personalizada-avengers-marvel-comics-coleccionable.png';
import imgComboAvengersSuperheroes from '../assets/Products/Combos_mugs/Combo_Avengers/taza-superheroes-marvel-avengers-hulk-ironman.png';
import imgComboAvengersWolverine from '../assets/Products/Combos_mugs/Combo_Avengers/taza-wolverine-xmen-marvel-comics-coleccion-geek.png';
import imgComboBatmanGrupo from '../assets/Products/Combos_mugs/Combo_batman/taza-the-batman-rojo-grupo.png';
import imgComboBatmanLogoAmarillo from '../assets/Products/Combos_mugs/Combo_batman/taza-the-batman-logo-amarillo-negro-ceramica-alta-calidad-breaklab.jpeg';
import imgComboBatmanBatisenal from '../assets/Products/Combos_mugs/Combo_batman/taza-batman-batisenal-roja-coleccionable-breaklab.jpeg';
import imgComboBatmanComicRetro from '../assets/Products/Combos_mugs/Combo_batman/taza-batman-comic-retro-vintage-regalo-falso-breaklab.jpeg';
import imgComboBatmanSiluetaGotham from '../assets/Products/Combos_mugs/Combo_batman/taza-batman-silueta-gotham-luna-roja-merch-dc-breaklab.jpeg';
import imgComboBatmanDuoBatimovil from '../assets/Products/Combos_mugs/Combo_batman/set-duo-tazas-batman-comic-batimovil-regalo-pareja-breaklab.jpeg';
import imgComboBobEsponjaPirataGrupo from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-bob-esponja-patricio-pirata-grupo.jpeg';
import imgComboBobEsponjaSonriente from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-bob-esponja-sonriente-rostro-ceramica-amarilla-breaklab.jpeg';
import imgComboBobEsponjaCalamardo from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-calamardo-guapo-serio-bob-esponja-coleccionable-breaklab.jpeg';
import imgComboBobEsponjaDonCangrejo from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-don-cangrejo-ojos-de-dinero-regalo-original-breaklab.png';
import imgComboBobEsponjaPatricio from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-patricio-estrella-fondo-de-bikini-ceramica-breaklab.jpeg';
import imgComboCaballerosDelZodiacoColeccionManga from '../assets/Products/Combos_mugs/Combo_Caballeros_del_zodiaco/mug-ceramica-los-caballeros-del-zodiaco-saint-seiya-armaduras-bronce-oro-diseno-manga-coleccion.jpeg';
import imgComboCaballerosDelZodiacoPegasoSeiya from '../assets/Products/Combos_mugs/Combo_Caballeros_del_zodiaco/mug-saint-seiya-pegaso-seiya-v1-armadura-roja-blanca-caja-regalo-tematica.jpeg';
import imgComboCaballerosDelZodiacoDragonShiryu from '../assets/Products/Combos_mugs/Combo_Caballeros_del_zodiaco/mug-saint-seiya-dragon-shiryu-v3-armadura-verde-escudo-dragon-naciente.jpeg';
import imgComboCaballerosDelZodiacoCisneHyoga from '../assets/Products/Combos_mugs/Combo_Caballeros_del_zodiaco/mug-caballeros-del-zodiaco-cisne-hyoga-v3-armadura-blanca-poseidon-ataque-polvo-diamantes.jpeg';
import imgComboCaballerosDelZodiacoAndromedaShun from '../assets/Products/Combos_mugs/Combo_Caballeros_del_zodiaco/mug-saint-seiya-andromeda-shun-v3-armadura-rosa-cadenas-nebulosas-caja-pandora.jpeg';
import imgComboCaballerosDelZodiacoFenixIkki from '../assets/Products/Combos_mugs/Combo_Caballeros_del_zodiaco/mug-caballeros-del-zodiaco-fenix-ikki-v3-armadura-fuego-cadena-nebulosa-anime.jpeg';
import imgComboFriendsTazaFriendsChandlerBingVerde from '../assets/Products/Combos_mugs/Combo_Friends/taza-friends-chandler-bing-verde.png';
import imgComboFriendsTazaFriendsJoeyTribbianiDisfrazDoctorNegra from '../assets/Products/Combos_mugs/Combo_Friends/taza-friends-joey-tribbiani-disfraz-doctor-negra.png';
import imgComboFriendsTazaFriendsMonicaGellerChefAzul from '../assets/Products/Combos_mugs/Combo_Friends/taza-friends-monica-geller-chef-azul.png';
import imgComboFriendsTazaFriendsPrincessLeiaStarWarsAmarillaRachel from '../assets/Products/Combos_mugs/Combo_Friends/taza-friends-princess-leia-star-wars-amarilla-rachel.png';
import imgComboFriendsTazaFriendsRachelGreenChibiMoradaPhoebe from '../assets/Products/Combos_mugs/Combo_Friends/taza-friends-rachel-green-chibi-morada_phoebe.png';
import imgComboFriendsTazaFriendsRossGellerNegra from '../assets/Products/Combos_mugs/Combo_Friends/taza-friends-ross-geller-negra.png';
import imgComboLooneyTunesCapturaDePantalla20260716171907 from '../assets/Products/Combos_mugs/Combo_Looney_tunes/combo-tazas-looney-tunes-personajes.png';
import imgComboLooneyTunesCapturaDePantalla20260716171914 from '../assets/Products/Combos_mugs/Combo_Looney_tunes/set-mugs-looney-tunes-decorativo.png';
import imgComboLooneyTunesTazaBugsBunnySombreroSketchAzul from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-bugs-bunny-sombrero-sketch-azul.png';
import imgComboLooneyTunesTazaMickeyMouseBocetosClasicosRoja from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-mickey-mouse-bocetos-clasicos-roja.png';
import imgComboLooneyTunesTazaPatoLucasBreaklabAmarilla from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-pato-lucas-breaklab-amarilla.png';
import imgComboLooneyTunesTazaPepeLePewVerde from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-pepe-le-pew-verde.png';
import imgComboLooneyTunesTazaPiolinAmarilloBreaklab from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-piolin-amarillo-breaklab.png';
import imgComboLooneyTunesTazaRoadRunnerBocetosAmarillaCorreCaminos from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-road-runner-bocetos-amarilla-corre-caminos.png';
import imgComboLooneyTunesTazaSilvestreGatoBocetosBlanca from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-silvestre-gato-bocetos-blanca.png';
import imgComboLooneyTunesTazaTazDemonioDeTasmaniaBocetosNegra from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-taz-demonio-de-tasmania-bocetos-negra.png';
import imgComboLooneyTunesTazaWileECoyoteBocetosTecnicosNegra from '../assets/Products/Combos_mugs/Combo_Looney_tunes/taza-wile-e-coyote-bocetos-tecnicos-negra.png';
import imgComboLosSimpsonCapturaDePantalla20260716171812 from '../assets/Products/Combos_mugs/Combo_Los_simpson/combo-tazas-los-simpson-coleccion.png';
import imgComboLosSimpsonTazaAyudanteDeSantaHuesosDestruyendoPlanoBreaklab from '../assets/Products/Combos_mugs/Combo_Los_simpson/taza-ayudante-de-santa-huesos-destruyendo-plano-breaklab.png';
import imgComboLosSimpsonTazaLisaSimpsonSaxofonSketchArtAmarilla from '../assets/Products/Combos_mugs/Combo_Los_simpson/taza-lisa-simpson-saxofon-sketch-art-amarilla.png';
import imgComboLosSimpsonTazaMaggieSimpsonBocetosCaracterizacionAmarilla from '../assets/Products/Combos_mugs/Combo_Los_simpson/taza-maggie-simpson-bocetos-caracterizacion-amarilla.png';
import imgComboLosSimpsonTazaMargeSimpsonAnimacionSketchAmarillaBreaklab from '../assets/Products/Combos_mugs/Combo_Los_simpson/taza-marge-simpson-animacion-sketch-amarilla-breaklab.png';
import imgComboLosSimpsonTazonHomerSimpsonEdicionSketchAsaAmarillaBreaklab from '../assets/Products/Combos_mugs/Combo_Los_simpson/tazon-homer-simpson-edicion-sketch-asa-amarilla-breaklab.png';
import imgComboMugsOnePieceWantedCarteles from '../assets/Products/Combos_mugs/Combo_mugs_one_piece/taza-one-piece-interior-negro-carteles-recompensa-wanted-luffy-zoro.jpeg';
import imgComboMugsOnePieceLuffyNamiZoro from '../assets/Products/Combos_mugs/Combo_mugs_one_piece/taza-ceramica-one-piece-luffy-nami-zoro-interior-negro.jpeg';
import imgComboMugsOnePieceJollyRoger from '../assets/Products/Combos_mugs/Combo_mugs_one_piece/taza-negra-interior-one-piece-jolly-roger-luffy-bandera.jpeg';
import imgComboMugsOnePieceGear5Tripulacion from '../assets/Products/Combos_mugs/Combo_mugs_one_piece/taza-one-piece-luffy-gear-5-tripulacion-interior-negro.jpeg';
import imgComboMugsOnePieceRostros from '../assets/Products/Combos_mugs/Combo_mugs_one_piece/taza-one-piece-rostros-sombrero-de-paja-interior-negro.jpeg';
import imgComboMugsOnePieceThousandSunny from '../assets/Products/Combos_mugs/Combo_mugs_one_piece/taza-one-piece-thousand-sunny-tripulacion-interior-negro.jpeg';

// Impresiones 3D imports
import img3dBombMarioBrossCajaBombMarioBross1 from '../assets/Products/Impresiones_3d/Bomb_Mario_Bross/caja-sorpresa-bomba-mario-bros-impresion-3d-1.png';
import img3dBombMarioBrossCajaBombMarioBross2 from '../assets/Products/Impresiones_3d/Bomb_Mario_Bross/caja-sorpresa-bomba-mario-bros-impresion-3d-2.png';
import img3dBombMarioBrossCajaBombMarioBross3 from '../assets/Products/Impresiones_3d/Bomb_Mario_Bross/caja-sorpresa-bomba-mario-bros-impresion-3d-3.png';
import img3dBowserFiguraBowser16cmImpresion3dColeccionable1 from '../assets/Products/Impresiones_3d/Bowser/figura-bowser-16cm-impresion-3d-coleccionable-1.png';
import img3dBowserFiguraBowser16cmImpresion3dColeccionable2 from '../assets/Products/Impresiones_3d/Bowser/figura-bowser-16cm-impresion-3d-coleccionable-2.png';
import img3dGengar3DPrintedGengarFigureShowcase202606301718 from '../assets/Products/Impresiones_3d/Gengar/video-figura-coleccionable-gengar-pokemon-impresion-3d.mp4';
import img3dGengarGeminiGeneratedImageItdohiitdohiitdo from '../assets/Products/Impresiones_3d/Gengar/figura-gengar-pokemon-impresion-3d-translucida.png';
import img3dPokebolaPokebolaGengarEdicion9cmImpresion3d1 from '../assets/Products/Impresiones_3d/Pokebola/pokebola-gengar-edicion-9cm-impresion-3d-1.png';
import img3dPokebolaPokebolaGengarEdicion9cmImpresion3d2 from '../assets/Products/Impresiones_3d/Pokebola/pokebola-gengar-edicion-9cm-impresion-3d-2.png';
import img3dMewtwoFiguraColeccionableMewtwoArmadura1 from '../assets/Products/Impresiones_3d/Newtwo/figura-coleccionable-mewtwo-armadura-pokemon-impresion-3d-breaklab.png';
import img3dMewtwoPerfil3CuartosMewtwoArmadura2 from '../assets/Products/Impresiones_3d/Newtwo/perfil-3-cuartos-mewtwo-armadura-figura-impresion-3d-calidad.png';
import video3dMewtwoVideoFiguraColeccionableMewtwoArmadura from '../assets/Products/Impresiones_3d/Newtwo/video-figura-coleccionable-mewtwo-armadura-pokemon-impresion-3d-breaklab.mp4';
import img3dMewtwoVistaTraseraMewtwoArmadura3 from '../assets/Products/Impresiones_3d/Newtwo/vista-trasera-mewtwo-armadura-figura-impresion-3d-detalle-cola.png';

// Figuras Coleccionables Wile E. Coyote y Correcaminos ACME imports
import img3dCoyoteSet from '../assets/Products/Impresiones_3d/figuras-coleccionables-wile-e-coyote-correcaminos-acme-3d/set-figuras-coleccionables-wile-e-coyote-y-correcaminos-acme.jpeg';
import img3dCoyoteDinamita from '../assets/Products/Impresiones_3d/figuras-coleccionables-wile-e-coyote-correcaminos-acme-3d/figura-3d-wile-e-coyote-dinamita-acme-looney-tunes.jpeg';
import img3dCorrecaminosFigura from '../assets/Products/Impresiones_3d/figuras-coleccionables-wile-e-coyote-correcaminos-acme-3d/figura-3d-correcaminos-road-runner-looney-tunes-coleccion.jpeg';
import img3dCoyoteAntorcha from '../assets/Products/Impresiones_3d/figuras-coleccionables-wile-e-coyote-correcaminos-acme-3d/estatua-coleccionable-wile-e-coyote-con-antorcha-productos-acme.jpeg';
import img3dCorrecaminosEstatua from '../assets/Products/Impresiones_3d/figuras-coleccionables-wile-e-coyote-correcaminos-acme-3d/estatua-road-runner-coleccionable-portafolio-diseno.jpeg';
import video3dCoyoteCorrecaminos from '../assets/Products/Impresiones_3d/figuras-coleccionables-wile-e-coyote-correcaminos-acme-3d/video-figuras-coleccionables-coyote-y-correcaminos-27cm-bogota-acme.mp4';
import img3dDuoSilvestrePiolin from '../assets/Products/Impresiones_3d/recursos_figuras_silvestre_y_piolin_impresion_3d_regalo_breaklab/duo_figuras_silvestre_y_piolin_impresion_3d_regalo_breaklab.jpeg';
import img3dSilvestreFigura from '../assets/Products/Impresiones_3d/recursos_figuras_silvestre_y_piolin_impresion_3d_regalo_breaklab/figura_gato_silvestre_coleccion_impresion_3d_regalo_breaklab.jpeg';
import img3dPiolinFigura from '../assets/Products/Impresiones_3d/recursos_figuras_silvestre_y_piolin_impresion_3d_regalo_breaklab/figura_piolin_looney_tunes_impresion_3d_regalo_breaklab.jpeg';
import video3dSilvestrePiolin from '../assets/Products/Impresiones_3d/recursos_figuras_silvestre_y_piolin_impresion_3d_regalo_breaklab/video_figuras_silvestre_y_piolin_impresion_3d_rega.mp4';

// Portafolio Figuras 3D One Piece & Pokemon imports
import img3dOnePieceFrutaGomu from '../assets/Products/Impresiones_3d/portafolio-figuras-3d-one-piece-pokemon/set-coleccionable-one-piece-luffy-fruta-del-diablo-gomu-gomu.jpeg';
import video3dOnePiecePokeball from '../assets/Products/Impresiones_3d/portafolio-figuras-3d-one-piece-pokemon/video-muestra-figuras-3d-fruta-del-diablo-pokeball.mp4';

// Mapache Fidget Toy imports
import img3dMapacheAccesorio from '../assets/Products/Impresiones_3d/Mapache_Fidget_Toy/accesorio-mapache-impreso-3d-breaklab.jpeg';
import img3dMapacheLlaveroArticuladoBogota from '../assets/Products/Impresiones_3d/Mapache_Fidget_Toy/llavero-mapache-articulado-impresion-3d-bogota.jpeg';
import img3dMapacheLlaveroOriginal from '../assets/Products/Impresiones_3d/Mapache_Fidget_Toy/llavero-mapache-articulado-regalo-original.jpeg';
import video3dMapacheLlavero from '../assets/Products/Impresiones_3d/Mapache_Fidget_Toy/video-llavero-mapache-articulado-impresion-3d-bogota.mp4';

// Portacelulares T-Rex imports (Soportes celulares y controles)
import img3dTRexBase from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/base-celular-t-rex-3d-accesorios-desk.jpeg';
import img3dTRexFigura from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/figura-portacelular-dinosaurio-coleccionable-breaklab.jpeg';
import img3dTRexPortacelularesBogota from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/portacelulares-dinosaurio-t-rex-impresion-3d-bogota.jpeg';
import img3dTRexSoporteEsqueleto from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/soporte-celular-esqueleto-dinosaurio-pla-15cm.jpeg';
import video3dTRexSoporte from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/video-soporte-celular-dinosaurio-t-rex-3d-bogota.mp4';

// Soporte Porta Control GTA VI imports (Soportes celulares y controles)
import imgSoporteGtaViWanted from '../assets/Products/Soportes_celulares_controles_play_xbox/recursos_soporte_porta_control_gta_vi_impresion_3d_regalo_breaklab/soporte_porta_control_gta_vi_wanted_impresion_3d_regalo_breaklab.jpeg';
import imgSoporteGtaViGamertag from '../assets/Products/Soportes_celulares_controles_play_xbox/recursos_soporte_porta_control_gta_vi_impresion_3d_regalo_breaklab/porta_control_gta_vi_gamertag_impresion_3d_regalo_breaklab.png';
import imgSoporteGtaViAuto from '../assets/Products/Soportes_celulares_controles_play_xbox/recursos_soporte_porta_control_gta_vi_impresion_3d_regalo_breaklab/porta_control_gta_vi_gamertag_impresion_3d_regalo_breaklab_auto.jpeg';
import videoSoporteGtaVi from '../assets/Products/Soportes_celulares_controles_play_xbox/recursos_soporte_porta_control_gta_vi_impresion_3d_regalo_breaklab/video_soporte_porta_control_gta_vi_impresion_3d_re.mp4';

// Wile E. Coyote Batman 3D imports
import img3dCoyoteBatmanTaller from '../assets/Products/Impresiones_3d/recursos_wile_e_coyote_batman_impresion_3d_regalo_breaklab/modelo_wile_e_coyote_batman_taller_impresion_3d_regalo_breaklab.jpeg';
import img3dCoyoteBatmanPerfil from '../assets/Products/Impresiones_3d/recursos_wile_e_coyote_batman_impresion_3d_regalo_breaklab/figura_wile_e_coyote_batman_perfil_impresion_3d_regalo_breaklab.jpeg';
import img3dCoyoteBatmanLateral from '../assets/Products/Impresiones_3d/recursos_wile_e_coyote_batman_impresion_3d_regalo_breaklab/coleccionable_wile_e_coyote_batman_lateral_impresion_3d_regalo_breaklab.jpeg';
import gif3dCoyoteBatmanAnimacion from '../assets/Products/Impresiones_3d/recursos_wile_e_coyote_batman_impresion_3d_regalo_breaklab/animacion_wile_e_coyote_batman_impresion_3d_regalo_breaklab.gif';
import video3dCoyoteBatman from '../assets/Products/Impresiones_3d/recursos_wile_e_coyote_batman_impresion_3d_regalo_breaklab/video_wile_e_coyote_batman_impresion_3d_regalo_bre.mp4';

// Pantera Rosa 3D imports
import img3dPanteraRosaColeccion from '../assets/Products/Impresiones_3d/coleccion-figuras-impresion-3d-breaklab-pantera-rosa/figura-pantera-rosa-impresion-3d-breaklab-coleccionable.jpeg';
import img3dPanteraRosaParis from '../assets/Products/Impresiones_3d/coleccion-figuras-impresion-3d-breaklab-pantera-rosa/figura-pantera-rosa-paris-impresion-3d-breaklab.jpeg';
import img3dPanteraRosaEspalda from '../assets/Products/Impresiones_3d/coleccion-figuras-impresion-3d-breaklab-pantera-rosa/espalda-figura-pantera-rosa-impresion-3d-breaklab.jpeg';
import video3dPanteraRosa from '../assets/Products/Impresiones_3d/coleccion-figuras-impresion-3d-breaklab-pantera-rosa/video-demostracion-figura-pantera-rosa-impresion-3.mp4';

// Conde Pátula 3D imports
import img3dCondePatulaFrontal from '../assets/Products/Impresiones_3d/conde-patula-breaklab-impresion-3d/breaklab-figura-coleccionable-duck-patula-con-pajarita-roja-frontal.jpeg';
import img3dCondePatulaTrasera from '../assets/Products/Impresiones_3d/conde-patula-breaklab-impresion-3d/breaklab-impresion-3d-conde-patula-vista-trasera-capa-morada.jpeg';
import video3dCondePatula from '../assets/Products/Impresiones_3d/conde-patula-breaklab-impresion-3d/video-demostracion-figura-conde-patula-breaklab-impresion-3d.mp4';

// Estrella Fidget 3D imports
import img3dEstrellaMovible from '../assets/Products/Impresiones_3d/estrella-articulada-anties-tres-stl-impresion-3d/fidget_toy_estrella_antiestres_movible.jpeg';
import img3dEstrellaAntiestres from '../assets/Products/Impresiones_3d/estrella-articulada-anties-tres-stl-impresion-3d/estrella_articulada_antiestres.jpeg';
import img3dEstrellaModelo from '../assets/Products/Impresiones_3d/estrella-articulada-anties-tres-stl-impresion-3d/modelo_3d_estrella_antiestres_bogota.jpeg';
import video3dEstrella from '../assets/Products/Impresiones_3d/estrella-articulada-anties-tres-stl-impresion-3d/fidget_toy_estrella_3d_antiestres_demostracion.mp4';

// E.T. El Extraterrestre 3D imports
import img3dEtPrincipal from '../assets/Products/Impresiones_3d/recursos_figura_et_el_extraterrestre_impresion_3d_regalo_breaklab/recursos_figura_et_el_extraterrestre_impresion_3d_regalo_breaklab_E.T..jpeg';
import img3dEtFrontal from '../assets/Products/Impresiones_3d/recursos_figura_et_el_extraterrestre_impresion_3d_regalo_breaklab/figura_et_el_extraterrestre_frontal_impresion_3d_regalo_breaklab.jpeg';
import img3dEtEspalda from '../assets/Products/Impresiones_3d/recursos_figura_et_el_extraterrestre_impresion_3d_regalo_breaklab/figura_et_el_extraterrestre_espalda_impresion_3d_regalo_breaklab.jpeg';
import img3dEtMuneco from '../assets/Products/Impresiones_3d/recursos_figura_et_el_extraterrestre_impresion_3d_regalo_breaklab/muneco_coleccion_et_el_extraterrestre_impresion_3d_regalo_breaklab.jpeg';
import video3dEt from '../assets/Products/Impresiones_3d/recursos_figura_et_el_extraterrestre_impresion_3d_regalo_breaklab/video_figura_et_el_extraterrestre_impresion_3d_reg.mp4';

// Pesebre Amor Navidad 3D imports
import imgPesebreAmorNavidad from '../assets/Products/Impresiones_3d/pesebre-amor-navidad-impresion-3d-breaklab-colombia/pesebre-amor-navidad-impresion-3d-bogota-breaklab.jpeg';
import videoPesebreAmorNavidad from '../assets/Products/Impresiones_3d/pesebre-amor-navidad-impresion-3d-breaklab-colombia/video-pesebre-amor-navidad-impresion-3d-360-breaklab-colombia.mp4';

// Rompecabezas extra imports
import imgPuzzleMarioMagneticoExtra from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-mario-bross-magneticos/RompecabezasPersonalizadoSuperMario.png';
import imgPuzzleRickMortyCarton from '../assets/Products/Rompecabezas/Rompecabezas de carton/Rompecabezas Circular Rick y Morty - Portal Dimensional Breaklab.png';
import imgPuzzleDonkeyKongCarton from '../assets/Products/Rompecabezas/Rompecabezas de carton/Rompecabezas Personalizado Donkey Kong - Edición Breaklab.png';
import imgPuzzleMdfScreenshot from '../assets/Products/Rompecabezas/Rompecabezas MDF/rompecabezas-madera-mdf-personalizado.png';

// Especial Navidad - Recursos Colgantes y Adornos 3D
import imgNavidadBolasNombres from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/bolas_navidad_nombres_flotantes_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadJengibreMickey from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/adornos_navidad_jengibre_mickey_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadHuellasMascotas from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/colgantes_navidenos_huellas_mascotas_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadEsferasGrinch from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/esferas_navidenas_grinch_personalizadas_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadRenos from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/figuras_navidad_renos_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadSantaClaus from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/colgantes_navidad_santa_claus_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadSueteres from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/sueteres_navidenos_colgantes_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadSetRegalos from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/set_regalos_navidad_impresion_3d_personalizados_breaklab.jpeg';
import imgNavidadColeccionColgantes from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/coleccion_colgantes_navidad_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadCatalogoAdornos from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/catalogo_adornos_navidenos_variados_personalizados_impresion_3d_regalo_breaklab.jpeg';

// Especial Navidad - Recursos Pesebre 3D
import imgNavidadPesebreLove from '../assets/Seasons/Merry_christmas/recursos_pesebre_navideno_impresion_3d_regalo_breaklab/pesebre_navideno_love_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadPesebreFigura from '../assets/Seasons/Merry_christmas/recursos_pesebre_navideno_impresion_3d_regalo_breaklab/figura_pesebre_navidad_3d_regalo_breaklab.jpeg';
import videoNavidadPesebreLove from '../assets/Seasons/Merry_christmas/recursos_pesebre_navideno_impresion_3d_regalo_breaklab/pesebre_navideno_impresion_3d_regalo_breaklab_love.mp4';


export {
    breakLabLogo,
    imgDragonSet,
    imgBoxTematica,
    imgNavidadBolasNombres,
    imgNavidadPesebreLove,
    imgNavidadHuellasMascotas,
    imgNavidadJengibreMickey,
    imgNavidadEsferasGrinch,
    imgNavidadRenos,
    imgNavidadSantaClaus,
    imgNavidadSueteres,
    imgNavidadSetRegalos
};

export const PRODUCTS_DB = {
    'especial-navidad': [
        {
            id: 'esferas-navidad-nombres-flotantes-3d',
            name: 'Esferas Navideñas 3D con Nombres Flotantes',
            subtitle: '¡Tu árbol con los nombres de toda tu familia! 🎄✨',
            description: 'Hermosas esferas navideñas impresas en 3D de alta definición con el nombre calado flotante en su interior. Disponibles en rojo navidad, dorado brillante, blanco nieve y verde pino.',
            price: 6000,
            isNew: true,
            badge: 'Más Pedido 🌟',
            image: imgNavidadBolasNombres,
            images: [
                imgNavidadBolasNombres,
                imgNavidadColeccionColgantes,
                imgNavidadCatalogoAdornos
            ]
        },
        {
            id: 'pesebre-navideno-sagrada-familia-love-3d',
            name: 'Pesebre Navideño Sagrada Familia "LOVE" 3D',
            subtitle: 'Significado, fe y diseño moderno para tu hogar ✝️🌟',
            description: 'Espectacular pesebre navideño contemporáneo que integra la silueta de la Sagrada Familia (José, María y el Niño Jesús) junto a la Estrella de Belén sobre la palabra LOVE. Impreso en 3D en PLA ecológico de alta definición y finos acabados. Un centro de mesa o adorno navideño lleno de paz y significado.',
            price: 20900,
            isNew: true,
            badge: 'Edición Limitada 🎁',
            image: imgNavidadPesebreLove,
            images: [
                imgNavidadPesebreLove,
                imgNavidadPesebreFigura,
                videoNavidadPesebreLove
            ]
        },
        {
            id: 'pesebre-amor-navidad-3d',
            name: 'Pesebre Navideño "Amor" Sagrada Familia 3D',
            subtitle: 'Diseño exclusivo con la palabra Amor en impresión 3D ✨✝️',
            description: 'Hermoso pesebre moderno impreso en 3D con la palabra "Amor" integrando a José, María, el Niño Jesús y una tierna ovejita con acabados de alta precisión.',
            price: 29900,
            isNew: true,
            badge: 'Nuevo 3D ✨',
            image: imgPesebreAmorNavidad,
            images: [
                imgPesebreAmorNavidad,
                videoPesebreAmorNavidad
            ]
        },
        {
            id: 'colgante-navidad-huellita-mascota-3d',
            name: 'Colgante Navideño Huellita de Mascota Personalizada 3D',
            subtitle: 'Porque ellos también son parte de la familia 🐾🐶🐱',
            description: 'Hermoso adorno navideño en forma de huella de perro o gato con el nombre de tu mascota personalizado en relieve e impresión 3D multicapa. El detalle ideal para incluir a tu peludito en la decoración del árbol de Navidad.',
            price: 10600,
            isNew: true,
            badge: 'Favorito Pet Lovers 🐾',
            image: imgNavidadHuellasMascotas,
            images: [
                imgNavidadHuellasMascotas,
                imgNavidadColeccionColgantes
            ]
        },
        {
            id: 'adornos-navidad-jengibre-mickey-minnie-3d',
            name: 'Colgantes Navideños Galleta de Jengibre Mickey & Minnie 3D',
            subtitle: 'Magia Disney y dulzura para tu arbolito 🐭🍪',
            description: 'Tiernos colgantes navideños inspirados en galletitas de jengibre con orejitas icónicas de Mickey y Minnie Mouse.',
            price: 11400,
            isNew: true,
            badge: 'Mágico Disney ✨',
            image: imgNavidadJengibreMickey,
            images: [
                imgNavidadJengibreMickey,
                imgNavidadCatalogoAdornos
            ]
        },
        {
            id: 'esferas-navidenas-grinch-3d',
            name: 'Esferas Navideñas 3D "Merry Grinchmas"',
            subtitle: 'Para los que aman la navidad con humor y estilo 💚🎄',
            description: 'Divertidas esferas temáticas del Grinch con gorro de Santa Claus y frase calada en impresión 3D de alta definición. El adorno más original y viral para tu árbol o para regalar a ese amigo o familiar especial.',
            price: 13400,
            isNew: true,
            badge: 'Tendencia Viral 🔥',
            image: imgNavidadEsferasGrinch,
            images: [
                imgNavidadEsferasGrinch,
                imgNavidadCatalogoAdornos
            ]
        },
        {
            id: 'colgantes-navidad-renos-personalizados-3d',
            name: 'Colgantes Navideños de Renos Personalizados 3D',
            subtitle: 'Ternura, nariz roja y espíritu navideño 🦌🔴',
            description: 'Tiernos adornos de renos navideños en 3D con opción de incluir nombres o iniciales personalizadas en relieve. Fabricados en material resistente y ecológico con acabados artesanales.',
            price: 11400,
            isNew: true,
            badge: 'Tierno y Festivo 🦌',
            image: imgNavidadRenos,
            images: [
                imgNavidadRenos,
                imgNavidadColeccionColgantes
            ]
        },
        {
            id: 'colgantes-navidad-santa-claus-frosty-3d',
            name: 'Colgantes Navideños Santa Claus y Frosty 3D',
            subtitle: 'Clásicos de fin de año con alma artesanal 🎅⛄',
            description: 'Adornos tradicionales de Santa Claus y muñeco de nieve Frosty impresos en 3D en capas de colores vibrantes. Listos para colgar y llenar de alegría cualquier rincón de tu hogar.',
            price: 11900,
            isNew: true,
            badge: 'Clásico Navideño 🎅',
            image: imgNavidadSantaClaus,
            images: [
                imgNavidadSantaClaus,
                imgNavidadCatalogoAdornos
            ]
        },
        {
            id: 'sueteres-navidenos-ugly-sweater-3d',
            name: 'Mini Suéteres Navideños "Ugly Sweater" 3D',
            subtitle: 'El toque más original y acogedor para tu árbol 🧶❄️',
            description: 'Mini suéteres navideños con patrones nórdicos, copos de nieve y arbolitos en relieve 3D. Divertidos, coloridos y con un encanto vintage navideño único.',
            price: 13200,
            isNew: true,
            badge: 'Original y Divertido 🧶',
            image: imgNavidadSueteres,
            images: [
                imgNavidadSueteres,
                imgNavidadCatalogoAdornos
            ]
        }
    ],

    'kit-pareja-dragon': [
        {
            id: 'kit-regalo-como-entrenar-a-tu-dragon',
            name: 'Kit Regalo Pareja Cómo Entrenar a Tu Dragón',
            subtitle: 'Tazas personalizadas, puzzle corazón Spotify y 2 llaveros 🐉✨',
            description: 'El regalo de pareja más especial y romántico. Incluye 2 tazas de cerámica premium de Chimuelo (Toothless) y Furia Luminosa personalizadas con nombres y código interactivo escaneable de Spotify, más rompecabezas magnético en forma de corazón interactivo con tu canción especial, 2 llaveros personalizados y caja de regalo decorada con empaque especial.',
            price: 85000,
            isNew: true,
            image: imgDragonSet,
            images: [
                imgDragonSet,
                imgDragonTazasPareja,
                imgDragonTazaNorma,
                imgDragonTazaJuan,
                videoDragonPuzzle
            ]
        }
    ],
    'box-tematicas': [
        {
            id: 'box-tematica-one-piece',
            name: 'Box Temática One Piece',
            subtitle: 'Para los amantes del anime ⚓',
            description: 'Increíble caja sorpresa temática de One Piece. Incluye taza personalizada, detalles coleccionables y empaque decorado.',
            price: 85000,
            isNew: true,
            image: imgBoxTematica,
            images: [imgBoxTematica]
        }
    ],
    'mugs-personalizados': [
        {
            id: 'mug-interior-color',
            name: 'Mug fondo Color Personalizado',
            subtitle: 'Elige tu color preferido 🌈',
            description: 'Mug de cerámica de alta calidad personalizado con tu diseño favorito. Elige el color que mejor combine con tu diseño.',
            price: 15900,
            isNew: true,
            image: imgMugInteriorAmarillo,
            images: [
                imgMugInteriorAmarillo,
                imgMugInteriorAzul,
                imgMugInteriorRojo,
                imgMugInteriorVerde,
                imgMugBordeAsaNegra,
                imgMugPikachuCharizard,
                imgMugDbz,
                imgMugLuffyRojo,
                imgMugHoraAventura,
                imgMugDeathNote
            ],
            options: [
                {
                    name: 'color',
                    label: 'Colores disponibles:',
                    choices: ['Amarillo', 'Azul', 'Rojo', 'Verde', 'Negro'],
                    default: 'Amarillo'
                },
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ],
            colorImageMap: {
                'Amarillo': 0,
                'Azul': 1,
                'Rojo': 2,
                'Verde': 3,
                'Negro': 4
            }
        },
        {
            id: 'mug-magico',
            name: 'Mug Mágico Escarchado Personalizado',
            subtitle: 'Sorpresa de color al instante 🔮',
            description: 'Mug escarchado mágico que revela el diseño personalizado con líquidos calientes y destellos sutiles de glitter tipo galaxia. Ideal para fotos familiares, de mascotas o mensajes para esa persona especial.',
            price: 24900,
            isNew: true,
            image: imgMugMagicaGlitter,
            images: [imgMugMagicaGlitter],
            options: [
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ]
        },
        {
            id: 'mug-borde-asa-dorada',
            name: 'Mug Premium Borde Dorado Personalizado',
            subtitle: 'Elegancia y brillo en tu taza ✨',
            description: 'Mug de cerámica premium con acabado dorado en el asa y el borde superior. Ideal para diseños de aniversario, marcas elegantes y regalos de lujo.',
            price: 24900,
            isNew: true,
            image: imgMugBordeAsaDorada,
            images: [imgMugBordeAsaDorada, imgMugDoradaRomantica],
            options: [
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ]
        },
        {
            id: 'mug-neon',
            name: 'Mug Neón Personalizado',
            subtitle: 'Colores neón que resaltan ⚡',
            description: 'Taza personalizada con colores neón mate. Diseño vibrante de alta visibilidad, excelente para diseños gaming, modernos y atrevidos.',
            price: 22900,
            isNew: true,
            image: imgMugNeonCyberpunk,
            images: [imgMugNeonCyberpunk, imgMugNeonPack],
            options: [
                {
                    name: 'color',
                    label: 'Colores:',
                    choices: ['Amarillo Neón', 'Rosado Neón', 'Anaranjado Neón', 'Verde Neón'],
                    default: 'Amarillo Neón'
                },
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ]
        },
        {
            id: 'mugs-parejas',
            name: 'Pack de Mugs Personalizados para Pareja',
            subtitle: 'El complemento perfecto para los dos 💕',
            description: 'Celebren su historia de amor con este exclusivo pack de mugs. Diseño personalizado para unirse y contar su propia conexión a través de detalles personalizados. Ideal para regalar, sorprender y hacer inolvidable cada mañana juntos.',
            price: 31900,
            isNew: true,
            image: imgMugParejas2,
            images: [imgMugParejas2, imgMugParejas1],
            allowUnitPurchase: false,
            options: [
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz (Set x2 Mugs)'],
                    default: '11 oz (Set x2 Mugs)'
                }
            ]
        },
        {
            id: 'mug-color-interno-corazon',
            name: 'Mug Color Interno Corazón',
            subtitle: 'Asa en forma de corazón y detalle único 💖',
            description: 'Mug de cerámica personalizado con diseño exclusivo, interior de color y asa en forma de corazón. Ideal para aniversarios, parejas y fechas especiales.',
            price: 16900,
            isNew: true,
            image: imgMugAsaCorazon,
            images: [imgMugAsaCorazon, imgMugAsaCorazonUp],
            options: [
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ]
        },
        {
            id: 'mug-blanco',
            name: 'Mug Blanco Clásico',
            subtitle: 'Diseños personalizados nítidos y duraderos 🎨',
            description: 'Taza de cerámica blanca premium brillante con tu diseño preferido.',
            price: 14900,
            isNew: false,
            image: imgMugBlancoPersonalizado,
            images: [imgMugBlancoPersonalizado],
            options: [
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ]
        },
        {
            id: 'box-mug-purpurina-dorada',
            name: 'Mug Cerámica Purpurina Dorada Glitter',
            subtitle: 'Acabado brillante escarchado dorado personalizable ✨',
            description: 'Mug de cerámica con textura brillante escarchada en tono dorado. Ideal para fotos o mensajes especiales.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Glitter Lujo ✨',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-acabado-purpurina-dorada-glitter-escarchado.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-acabado-purpurina-dorada-glitter-escarchado.jpeg')],
            options: []
        },
        {
            id: 'box-mug-magico-corazon',
            name: 'Mug Mágico Asa Corazón Termosensible',
            subtitle: 'Revela tu foto o diseño al verter bebida caliente 💖',
            description: 'Taza negra termosensible con asa en forma de corazón que revela el diseño personalizado al contacto con líquidos calientes.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Sorpresa 💖',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-mug-magico-asa-oreja-corazon.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-mug-magico-asa-oreja-corazon.jpeg')],
            options: []
        },
        {
            id: 'box-mug-magico-clasico',
            name: 'Mug Mágico Negro Termocromático',
            subtitle: 'Cambio de color térmico con imagen oculta ☕',
            description: 'Mug cerámico negro que cambia a blanco revelando la foto o dedicatoria cuando se llena de café o té caliente.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Mágico ☕',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-mug-magico.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-mug-magico.jpeg')],
            options: []
        },
        {
            id: 'box-set-tazas-pareja-mate',
            name: 'Set Tazas Pareja Negro Mate Asa Corazón',
            subtitle: 'Set de 2 mugs entrelazados para compartir 💑',
            description: 'Par de tazas en acabado negro mate elegante con asas de corazón diseñadas para compartir momentos especiales.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Dúo Romántico 💑',
            image: getBoxAsset('Vasos_mugs/set-tazas-parejas-negro-mate-asa-corazon-mug-magico.jpeg'),
            images: [getBoxAsset('Vasos_mugs/set-tazas-parejas-negro-mate-asa-corazon-mug-magico.jpeg')],
            options: []
        },
        {
            id: 'box-mug-blanco-clasico',
            name: 'Mug Cerámica Blanco Clásico 11oz',
            subtitle: 'Sublimación fotográfica nítida a full color ⭐',
            description: 'Taza de cerámica blanca brillante de alta resistencia. El lienzo perfecto para cualquier fotografía, frase o ilustración.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Clásico Esencial ⭐',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-blanca-clasica-sublimacion-mug.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-blanca-clasica-sublimacion-mug.jpeg')],
            options: []
        },
        {
            id: 'box-mug-panel-fotografico',
            name: 'Mug Blanco con Panel Fotográfico Sublimado',
            subtitle: 'Enmarcado fotográfico especial de máxima resolución 📸',
            description: 'Mug cerámico con marco panorámico para resaltar tus mejores recuerdos fotográficos familiares o en pareja.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Alta Definición 📸',
            image: getBoxAsset('Vasos_mugs/taza-blanca-panel-fotografico-sublimacion-magico.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-blanca-panel-fotografico-sublimacion-magico.jpeg')],
            options: []
        },
        {
            id: 'box-mug-interior-asa-roja-corazon',
            name: 'Mug Blanco Interior y Asa Roja Forma Corazón',
            subtitle: 'Contraste vivo en rojo pasión con asa especial ❤️',
            description: 'Mug cerámico con interior rojo vibrante y asa ergonómica en forma de corazón, ideal para aniversarios y detalles especiales.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Detalle Amor ❤️',
            image: getBoxAsset('Vasos_mugs/taza-blanca-interior-asa-roja-corazon-mug.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-blanca-interior-asa-roja-corazon-mug.jpeg')],
            options: []
        },
        {
            id: 'box-mug-verde-neon',
            name: 'Mug Cerámico Verde Neón Flúor',
            subtitle: 'Color fluorescente moderno de alto impacto visual ⚡',
            description: 'Mug con acabado verde neón brillante. Llama la atención y resalta textos y siluetas en color oscuro.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Vibrante Neón ⚡',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-acabado-verde-neon-brillante.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-acabado-verde-neon-brillante.jpeg')],
            options: []
        },
        {
            id: 'box-mug-gris-menta-neon',
            name: 'Mug Bicolor Gris con Panel Menta Neón',
            subtitle: 'Combinación vanguardista verde menta luminoso y gris 🍃',
            description: 'Taza con franja central menta luminosa sobre cuerpo gris grafito moderno, para gustos sobrios y modernos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Estilo Urbano 🍃',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-gris-panel-central-verde-menta-neon-luminoso.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-gris-panel-central-verde-menta-neon-luminoso.jpeg')],
            options: []
        },
        {
            id: 'box-mug-interior-color-personalizable',
            name: 'Mug Cerámico con Interior y Asa de Color',
            subtitle: 'Elige tu tono favorito de interior y asa a juego 🎨',
            description: 'Mug blanco con asa e interior pintados en tonos vivos para armonizar con el diseño de tu regalo.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Multicolor 🎨',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-interior-asa-color-fondo-color-sublimacion.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-interior-asa-color-fondo-color-sublimacion.jpeg')],
            options: []
        },
        {
            id: 'box-mug-interior-asa-verde',
            name: 'Mug Interior y Asa Verde Lima',
            subtitle: 'Toque natural y vivo con borde y asa verde 🌿',
            description: 'Taza clásica con interior y agarradera en verde natural vibrante.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Fresco 🌿',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-interior-asa-verde-fondo-color-mug.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-interior-asa-verde-fondo-color-mug.jpeg')],
            options: []
        },
        {
            id: 'box-mug-peltre-vintage',
            name: 'Mug Vintage Estilo Peltre Borde Negro',
            subtitle: 'Apariencia de peltre esmaltado tradicional con labio negro ⛺',
            description: 'Mug de estilo nostálgico vintage, perfecto para amantes del café de campo, aventuras y diseños rústicos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Retro Campestre ⛺',
            image: getBoxAsset('Vasos_mugs/taza-estilo-peltre-esmaltada-borde-negro.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-estilo-peltre-esmaltada-borde-negro.jpeg')],
            options: []
        },
        {
            id: 'box-mug-viajero-espejo',
            name: 'Mug Térmico Viajero Tapa Espejo',
            subtitle: 'Vaso térmico hermético con tapa de acabado espejo 🚗',
            description: 'Termo personal portable con cierre antifugas y tapa superior reflectiva tipo espejo para llevar café al trabajo o estudio.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Para Llevar 🚗',
            image: getBoxAsset('Vasos_mugs/taza-viaje-personalizado-espejo-mug.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-viaje-personalizado-espejo-mug.jpeg')],
            options: []
        }
    ],
    'mug-color-interno-corazon': [
        {
            id: 'mug-color-interno-corazon',
            name: 'Mug Color Interno Corazón',
            subtitle: 'Asa en forma de corazón y detalle único 💖',
            description: 'Mug de cerámica personalizado con diseño exclusivo, interior de color y asa en forma de corazón. Ideal para aniversarios, parejas y fechas especiales.',
            price: 16900,
            isNew: true,
            image: imgMugAsaCorazon,
            images: [imgMugAsaCorazon, imgMugAsaCorazonUp],
            options: [
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['11 oz'],
                    default: '11 oz'
                }
            ]
        },
        {
            id: 'box-mug-interior-asa-roja-corazon',
            name: 'Mug Blanco Interior y Asa Roja Forma Corazón',
            subtitle: 'Contraste vivo en rojo pasión con asa especial ❤️',
            description: 'Mug cerámico con interior rojo vibrante y asa ergonómica en forma de corazón, ideal para aniversarios y detalles especiales.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Detalle Amor ❤️',
            image: getBoxAsset('Vasos_mugs/taza-blanca-interior-asa-roja-corazon-mug.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-blanca-interior-asa-roja-corazon-mug.jpeg')],
            options: []
        },
        {
            id: 'box-mug-magico-corazon',
            name: 'Mug Mágico Asa Corazón Termosensible',
            subtitle: 'Revela tu foto o diseño al verter bebida caliente 💖',
            description: 'Taza negra termosensible con asa en forma de corazón que revela el diseño personalizado al contacto con líquidos calientes.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Sorpresa 💖',
            image: getBoxAsset('Vasos_mugs/taza-ceramica-mug-magico-asa-oreja-corazon.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-ceramica-mug-magico-asa-oreja-corazon.jpeg')],
            options: []
        }
    ],
    'vasos-personalizados': [
        {
            id: 'tarro-mason-jar',
            name: 'Vaso de Vidrio Opalizado con Pitillo Personalizado',
            subtitle: 'Bebidas con estilo y color 🥤',
            description: 'Vaso opalizado fondo color con diseño personalizado. Incluye tapa metálica y pitillo. Perfecto para jugos, batidos y cocteles.',
            price: 19900,
            isNew: true,
            image: imgVasoMasonJar,
            images: [imgVasoMasonJar],
            options: [
                {
                    name: 'color',
                    label: 'Colores de fondo disponibles:',
                    choices: ['Negro', 'Rojo', 'Azul', 'Amarillo', 'Verde'],
                    default: 'Negro'
                },
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['9 oz'],
                    default: '9 oz'
                }
            ]
        },
        {
            id: 'tazas-neon-opalizadas',
            name: 'Pocillo Fondo Color Opalizado',
            subtitle: 'Diseño traslúcido y colorido 🌟',
            description: 'Pocillo de vidrio opalizado mate fondo color con diseño personalizado. Perfecto para café, té, chocolate y bebidas con estilo original.',
            price: 14900,
            isNew: true,
            image: imgVasoNeonOpalizado,
            images: [imgVasoNeonOpalizado],
            options: [
                {
                    name: 'color',
                    label: 'Colores disponibles:',
                    choices: ['Verde', 'Morado', 'Rojo', 'Amarillo', 'Rosado', 'Azul'],
                    default: 'Verde'
                },
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['9 oz'],
                    default: '9 oz'
                }
            ]
        },
        {
            id: 'vaso-frost-personalizado-mascotas',
            name: 'Vaso Opalizado fondo color Personalizado con tapa',
            subtitle: 'Diseño y calidad',
            description: 'Vaso de vidrio opalizado fondo color personalizado.',
            price: 22900,
            isNew: true,
            image: imgVasoOpalizadoRojo,
            images: [
                imgVasoOpalizadoRojo,
                imgVasoOpalizadoVerde,
                imgVasoMascotas
            ],
            options: [
                {
                    name: 'color',
                    label: 'Colores de fondo disponibles:',
                    choices: ['Rojo', 'Verde', 'Negro', 'Azul', 'Amarillo'],
                    default: 'Rojo'
                },
                {
                    name: 'size',
                    label: 'Tamaño:',
                    choices: ['9 oz'],
                    default: '9 oz'
                }
            ],
            colorImageMap: {
                'Rojo': 0,
                'Verde': 1
            }
        },
        {
            id: 'box-set-vasos-vidrio-lata-bambu',
            name: 'Set Vasos Vidrio Esmerilado Tipo Lata con Tapa Bambú',
            subtitle: 'Vidrio opalizado con tapa hermética de bambú y pitillo 🌿',
            description: 'Elegante vaso cilíndrico en vidrio esmerilado con tapa de madera bambú natural, perfecto para café frío y bebidas frescas.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Eco Chic 🌿',
            image: getBoxAsset('Vasos_mugs/set-vasos-vidrio-esmerilado-forma-lata-bambu.jpeg'),
            images: [getBoxAsset('Vasos_mugs/set-vasos-vidrio-esmerilado-forma-lata-bambu.jpeg')],
            options: []
        },
        {
            id: 'box-mason-jar-esmerilada',
            name: 'Jarra Mason Jar Esmerilada Degradé con Pitillo',
            subtitle: 'Tarro vintage esmerilado con tapa y pitillo reutilizable 🌸',
            description: 'Jarra tipo Mason Jar con difuminado degradé en tonos pastel y textura esmerilada, personalizable con nombres o ilustraciones.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Degradé Pastel 🌸',
            image: getBoxAsset('Vasos_mugs/jarra-mason-jar-esmerilada-degrade-rosa-pitillo.jpeg'),
            images: [getBoxAsset('Vasos_mugs/jarra-mason-jar-esmerilada-degrade-rosa-pitillo.jpeg')],
            options: []
        },
        {
            id: 'box-vaso-vidrio-esmerilado-neon',
            name: 'Vaso Vidrio Esmerilado Degradé Neón Opalizado',
            subtitle: 'Cristal traslúcido suave al tacto con degradé luminoso 🍹',
            description: 'Vaso de cristal esmerilado con gradiente neón suave. Da un efecto traslúcido fascinante con bebidas frías.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Opalizado 🍹',
            image: getBoxAsset('Vasos_mugs/taza-vidrio-esmerilado-degrade-verde-neón-opalizada.jpeg'),
            images: [getBoxAsset('Vasos_mugs/taza-vidrio-esmerilado-degrade-verde-neón-opalizada.jpeg')],
            options: []
        },
        {
            id: 'box-botella-aluminio-infantil',
            name: 'Botella Infantil de Aluminio con Tapa Silicona Animalitos',
            subtitle: 'Caramañola liviana con boquilla antiderrame y diseño tierno 🐰',
            description: 'Botella de agua en aluminio ligera y segura para el colegio y salidas, con tapa ergonómica de animalitos tiernos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Infantil 🐰',
            image: getBoxAsset('Termos_caramañolas/botella-aluminio-infantil-tapa-silicona-animales-termo-caramañola.jpeg'),
            images: [getBoxAsset('Termos_caramañolas/botella-aluminio-infantil-tapa-silicona-animales-termo-caramañola.jpeg')],
            options: []
        },
        {
            id: 'box-botella-termica-deportiva',
            name: 'Botella Térmica Deportiva Acero Inoxidable Blanca',
            subtitle: 'Doble pared térmica que conserva temperatura fría o caliente ❄️🔥',
            description: 'Termo deportivo blanco de alto rendimiento en acero inoxidable, personalizable con nombres, monogramas o logos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Acero Inox ❄️',
            image: getBoxAsset('Termos_caramañolas/botella-termica-deportiva-acero-inoxidable-blanca.jpeg'),
            images: [getBoxAsset('Termos_caramañolas/botella-termica-deportiva-acero-inoxidable-blanca.jpeg')],
            options: []
        }
    ],
    'llaveros': [
        {
            id: 'llavero-3d-gta-vi',
            name: 'Colección Llaveros Gaming GTA VI 3D',
            subtitle: 'Diseños Vice City multicolor en impresión 3D de alta definición 🎮🌴',
            description: 'Colección exclusiva de llaveros inspirados en GTA VI Vice City impresos en 3D multicolor (cocodrilo, letrero Motel, disquete Grand Theft Auto VI, zapatilla Vice, flamenco, lancha, logo VI y auto retro). Ideales para llaves, morral o setup gamer.',
            price: 14900,
            isNew: true,
            highlightBadge: 'Nuevo GTA VI 🎮',
            image: imgLlaveroGtaViColeccion,
            images: [
                imgLlaveroGtaViColeccion,
                imgLlaveroGtaViSetMulticolor,
                imgLlaveroGtaViMotelCocodrilo,
                imgLlaveroGtaViAutoDisquete,
                videoLlaveroGtaVi
            ],
            priceMap: {
                '1 Unidad': 14900,
                'Pack Colección x4': 49900
            },
            options: [
                {
                    name: 'presentacion',
                    label: 'Presentación:',
                    choices: ['1 Unidad', 'Pack Colección x4'],
                    default: '1 Unidad'
                }
            ],
            included: [
                'Llaveros GTA VI Vice City impresos en 3D multicolor en PLA ecológico.',
                'Diseños disponibles: Cocodrilo, Motel, Disquete GTA VI, Logo VI, Flamenco, Lancha, Zapatilla y Auto.',
                'Herraje metálico resistente con cadena y argolla listos para usar.',
                'Disponible por unidad ($14.900) o en Pack Colección x4 ($49.900).'
            ]
        },
        {
            id: 'llavero-3d-hello-kitty',
            name: 'Llavero Coleccionable Hello Kitty 3D',
            subtitle: 'Figura coleccionable Hello Kitty en impresión 3D de alta definición 🎀✨',
            description: 'Hermoso llavero coleccionable de Hello Kitty impreso en 3D con acabados de alta definición y gran nivel de detalle en colores vivos (blanco, rosa y amarillo). Incluye herraje metálico resistente con cadena y argolla para tus llaves, bolso o morral. Ideal para regalo personal, coleccionistas o eventos promocionales.',
            price: 14900,
            isNew: true,
            image: imgLlaveroHelloKittyRosa,
            images: [
                imgLlaveroHelloKittyRosa,
                imgLlaveroHelloKittyMano,
                videoLlaveroHelloKitty
            ],
            priceMap: {
                '1 Unidad': 14900,
                'Pack Colección x4': 49900
            },
            options: [
                {
                    name: 'presentacion',
                    label: 'Presentación:',
                    choices: ['1 Unidad', 'Pack Colección x4'],
                    default: '1 Unidad'
                }
            ],
            included: [
                'Figura Hello Kitty impresa en 3D en material PLA de alta calidad.',
                'Acabado multicapa detallado en colores rosa, blanco y amarillo.',
                'Herraje metálico resistente con cadena y argolla.',
                'Presentación por unidad o en set coleccionable de 4 unidades.'
            ]
        },
        {
            id: 'llavero-mario-luigi',
            name: 'Llavero Personalizado en Acrílico',
            subtitle: 'Tus fotos, personajes y diseños favoritos siempre contigo ✨',
            description: 'Llavero acrílico de alta resistencia y durabilidad. Elige tu forma preferida (redondo, rectangular o corazón) y personalízalo con tu imagen, fotografía, frase o personaje favorito.',
            price: 4900,
            isNew: true,
            image: imgLlaveroAcrilicoRedondo,
            images: [
                imgLlaveroAcrilicoRedondo,
                imgLlaveroAcrilicoCorazon,
                imgLlaveroAcrilicoRectangular,
                imgLlaveroMarioLuigi
            ],
            options: [
                {
                    name: 'forma',
                    label: 'Forma del llavero:',
                    choices: ['Redondo', 'Rectangular', 'Corazón'],
                    default: 'Redondo'
                }
            ]
        },
        {
            id: 'llavero-one-piece-destapador',
            name: 'Llavero Destapador Metálico Personalizado',
            subtitle: 'Destapador práctico y resistente ✨',
            description: 'Práctico llavero metálico multifuncional con destapador totalmente Personalizado. Resistente y con detalles nítidos.',
            price: 15900,
            isNew: true,
            image: imgLlaveroDestapadorSublimacion,
            images: [
                imgLlaveroDestapadorSublimacion,
                imgLlaveroOnePieceBandera
            ],
            options: [
                {
                    name: 'forma',
                    label: 'Forma del destapador:',
                    choices: ['Cuadrado', 'Rectangular'],
                    default: 'Cuadrado'
                }
            ]
        },
        {
            id: 'llavero-pikachu-rectangular',
            name: 'Llavero Rectangular Personalizado',
            subtitle: 'Tus fotos, personajes y diseños favoritos siempre contigo ✨',
            description: 'Llavero metálico rectangular de alta resistencia y durabilidad. Personalízalo con tu imagen, fotografía, frase o personaje preferido con máxima nitidez y brillo.',
            price: 15900,
            isNew: true,
            image: imgLlaveroRectangularMetalico,
            images: [
                imgLlaveroRectangularMetalico,
                imgLlaveroPokemonPikachu
            ],
            options: []
        },
        {
            id: 'llavero-luffy-redondo',
            name: 'Llavero Metálico Redondo Personalizado',
            subtitle: 'Tus fotos, personajes y diseños favoritos siempre contigo ✨',
            description: 'Llavero metálico redondo de alta resistencia y durabilidad. Personalízalo con tu imagen, fotografía, frase o personaje preferido con máxima nitidez y brillo.',
            price: 13900,
            isNew: true,
            image: imgLlaveroRedondoMetalico,
            images: [
                imgLlaveroRedondoMetalico,
                imgLlaveroLuffyOnePiece
            ],
            options: []
        },
        {
            id: 'figuras-3d-mapache-product',
            name: 'Llavero Mapache Articulado 3D',
            subtitle: 'Divertido mapache fidget articulado 🦝',
            description: 'Llavero de mapache totalmente articulado impreso en 3D. Excelente juguete antiestrés y accesorio para tus llaves o mochila.',
            price: 14900,
            isNew: true,
            image: img3dMapacheLlaveroArticuladoBogota,
            images: [
                img3dMapacheLlaveroArticuladoBogota,
                img3dMapacheAccesorio,
                img3dMapacheLlaveroOriginal,
                video3dMapacheLlavero
            ],
            options: []
        },
        {
            id: 'llavero-aguacate-clicker-pareja',
            name: 'Set Llaveros Pareja Aguacate Clicker 3D',
            subtitle: 'El match perfecto con clicker de corazón interactivo 🥑❤️',
            description: 'Set de dos llaveros complementarios en forma de aguacate impresos en 3D. Incorporan un botón clicker interactivo con tacto y sonido satisfactorio, y detalle de corazón central. El regalo más tierno y original para parejas en aniversarios o San Valentín.',
            price: 24000,
            isNew: true,
            image: imgLlaveroAguacatePareja,
            images: [imgLlaveroAguacatePareja, videoLlaveroAguacate],
            options: []
        },
        {
            id: 'box-llavero-mdf-formas-variadas',
            name: 'Llavero MDF en Formas Variadas (Corazón, Círculo, Placa)',
            subtitle: 'Madera MDF blanca con sublimación brillante a full color 🌟',
            description: 'Elige entre forma de corazón, círculo o gota. Liviano, duradero y con colores vivos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Formas Creativas 🌟',
            image: getBoxAsset('Llaveros/llavero_mdf_blanco_sublimacion_formas_variadas.jpeg'),
            images: [getBoxAsset('Llaveros/llavero_mdf_blanco_sublimacion_formas_variadas.jpeg')],
            options: []
        },
        {
            id: 'box-llavero-mdf-rectangular',
            name: 'Llavero MDF Rectangular Clásico Sublimado',
            subtitle: 'Formato ideal para códigos de Spotify, fechas o nombres 🏷️',
            description: 'Llavero rectangular en madera prensada sublimada con esquinas redondeadas suaves.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Práctico 🏷️',
            image: getBoxAsset('Llaveros/llavero_mdf_rectangular_ovalado_circular_sublimacion.jpeg'),
            images: [getBoxAsset('Llaveros/llavero_mdf_rectangular_ovalado_circular_sublimacion.jpeg')],
            options: []
        }
    ],
    'llaveros-3d': [
        {
            id: 'llavero-3d-gta-vi',
            name: 'Colección Llaveros Gaming GTA VI 3D',
            subtitle: 'Diseños Vice City multicolor en impresión 3D de alta definición 🎮🌴',
            description: 'Colección exclusiva de llaveros inspirados en GTA VI Vice City impresos en 3D multicolor (cocodrilo, letrero Motel, disquete Grand Theft Auto VI, zapatilla Vice, flamenco, lancha, logo VI y auto retro). Ideales para llaves, morral o setup gamer.',
            price: 14900,
            isNew: true,
            highlightBadge: 'Nuevo GTA VI 🎮',
            image: imgLlaveroGtaViColeccion,
            images: [
                imgLlaveroGtaViColeccion,
                imgLlaveroGtaViSetMulticolor,
                imgLlaveroGtaViMotelCocodrilo,
                imgLlaveroGtaViAutoDisquete,
                videoLlaveroGtaVi
            ],
            priceMap: {
                '1 Unidad': 14900,
                'Pack Colección x4': 49900
            },
            options: [
                {
                    name: 'presentacion',
                    label: 'Presentación:',
                    choices: ['1 Unidad', 'Pack Colección x4'],
                    default: '1 Unidad'
                }
            ],
            included: [
                'Llaveros GTA VI Vice City impresos en 3D multicolor en PLA ecológico.',
                'Diseños disponibles: Cocodrilo, Motel, Disquete GTA VI, Logo VI, Flamenco, Lancha, Zapatilla y Auto.',
                'Herraje metálico resistente con cadena y argolla listos para usar.',
                'Disponible por unidad ($14.900) o en Pack Colección x4 ($49.900).'
            ]
        },
        {
            id: 'llavero-3d-hello-kitty',
            name: 'Llavero Coleccionable Hello Kitty 3D',
            subtitle: 'Figura coleccionable Hello Kitty en impresión 3D de alta definición 🎀✨',
            description: 'Hermoso llavero coleccionable de Hello Kitty impreso en 3D con acabados de alta definición y gran nivel de detalle en colores vivos (blanco, rosa y amarillo). Incluye herraje metálico resistente con cadena y argolla para tus llaves, bolso o morral. Ideal para regalo personal, coleccionistas o eventos promocionales.',
            price: 14900,
            isNew: true,
            image: imgLlaveroHelloKittyRosa,
            images: [
                imgLlaveroHelloKittyRosa,
                imgLlaveroHelloKittyMano,
                videoLlaveroHelloKitty
            ],
            priceMap: {
                '1 Unidad': 14900,
                'Pack Colección x4': 49900
            },
            options: [
                {
                    name: 'presentacion',
                    label: 'Presentación:',
                    choices: ['1 Unidad', 'Pack Colección x4'],
                    default: '1 Unidad'
                }
            ],
            included: [
                'Figura Hello Kitty impresa en 3D en material PLA de alta calidad.',
                'Acabado multicapa detallado en colores rosa, blanco y amarillo.',
                'Herraje metálico resistente con cadena y argolla.',
                'Presentación por unidad o en set coleccionable de 4 unidades.'
            ]
        },
        {
            id: 'figuras-3d-mapache-product',
            name: 'Llavero Mapache Articulado 3D',
            subtitle: 'Divertido mapache fidget articulado 🦝',
            description: 'Llavero de mapache totalmente articulado impreso en 3D. Excelente juguete antiestrés y accesorio para tus llaves o mochila.',
            price: 14900,
            isNew: true,
            image: img3dMapacheLlaveroArticuladoBogota,
            images: [
                img3dMapacheLlaveroArticuladoBogota,
                img3dMapacheAccesorio,
                img3dMapacheLlaveroOriginal,
                video3dMapacheLlavero
            ],
            options: []
        },
        {
            id: 'llavero-aguacate-clicker-pareja',
            name: 'Set Llaveros Pareja Aguacate Clicker 3D',
            subtitle: 'El match perfecto con clicker de corazón interactivo 🥑❤️',
            description: 'Set de dos llaveros complementarios en forma de aguacate impresos en 3D. Incorporan un botón clicker interactivo con tacto y sonido satisfactorio, y detalle de corazón central. El regalo más tierno y original para parejas en aniversarios o San Valentín.',
            price: 24000,
            isNew: true,
            image: imgLlaveroAguacatePareja,
            images: [imgLlaveroAguacatePareja, videoLlaveroAguacate],
            options: []
        },
        {
            id: 'box-llaveros-articulados-3d',
            name: 'Llaveros y Figuras Articuladas en Impresión 3D',
            subtitle: 'Modelos mecánicos móviles, logotipos tridimensionales y tags ⚙️',
            description: 'Llaveros interactivos impresos en 3D con movimiento flexible o relieve personalizado con el nombre que desees.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Articulados ⚙️',
            image: getBoxAsset('Impresiones_3d/llaveros_impresion_3d.jpeg'),
            images: [getBoxAsset('Impresiones_3d/llaveros_impresion_3d.jpeg')],
            options: []
        }
    ],
    'llaveros-acrilicos': [
        {
            id: 'llavero-mario-luigi',
            name: 'Llavero Personalizado en Acrílico',
            subtitle: 'Tus fotos, personajes y diseños favoritos siempre contigo ✨',
            description: 'Llavero acrílico de alta resistencia y durabilidad. Elige tu forma preferida (redondo, rectangular o corazón) y personalízalo con tu imagen, fotografía, frase o personaje favorito.',
            price: 4900,
            isNew: true,
            image: imgLlaveroAcrilicoRedondo,
            images: [
                imgLlaveroAcrilicoRedondo,
                imgLlaveroAcrilicoCorazon,
                imgLlaveroAcrilicoRectangular,
                imgLlaveroMarioLuigi
            ],
            options: [
                {
                    name: 'forma',
                    label: 'Forma del llavero:',
                    choices: ['Redondo', 'Rectangular', 'Corazón'],
                    default: 'Redondo'
                }
            ]
        },
        {
            id: 'box-llavero-acrilico-transparente',
            name: 'Llavero en Acrílico Transparente Personalizado',
            subtitle: 'Acrílico cristal de alto impacto con foto por ambas caras 🔑',
            description: 'Llavero transparente ligero que protege la foto por ambos lados con anillo reforzado.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Doble Faz 🔑',
            image: getBoxAsset('Llaveros/llavero_acrilico_transparente_personalizable_formas.jpeg'),
            images: [getBoxAsset('Llaveros/llavero_acrilico_transparente_personalizable_formas.jpeg')],
            options: []
        }
    ],
    'llaveros-metalicos': [
        {
            id: 'llavero-one-piece-destapador',
            name: 'Llavero Destapador Metálico Personalizado',
            subtitle: 'Destapador práctico y resistente ✨',
            description: 'Práctico llavero metálico multifuncional con destapador totalmente Personalizado. Resistente y con detalles nítidos.',
            price: 15900,
            isNew: true,
            image: imgLlaveroDestapadorSublimacion,
            images: [
                imgLlaveroDestapadorSublimacion,
                imgLlaveroOnePieceBandera
            ],
            options: [
                {
                    name: 'forma',
                    label: 'Forma del destapador:',
                    choices: ['Cuadrado', 'Rectangular'],
                    default: 'Cuadrado'
                }
            ]
        },
        {
            id: 'llavero-pikachu-rectangular',
            name: 'Llavero Rectangular Personalizado',
            subtitle: 'Tus fotos, personajes y diseños favoritos siempre contigo ✨',
            description: 'Llavero metálico rectangular de alta resistencia y durabilidad. Personalízalo con tu imagen, fotografía, frase o personaje preferido con máxima nitidez y brillo.',
            price: 15900,
            isNew: true,
            image: imgLlaveroRectangularMetalico,
            images: [
                imgLlaveroRectangularMetalico,
                imgLlaveroPokemonPikachu
            ],
            options: []
        },
        {
            id: 'llavero-luffy-redondo',
            name: 'Llavero Metálico Redondo Personalizado',
            subtitle: 'Tus fotos, personajes y diseños favoritos siempre contigo ✨',
            description: 'Llavero metálico redondo de alta resistencia y durabilidad. Personalízalo con tu imagen, fotografía, frase o personaje preferido con máxima nitidez y brillo.',
            price: 13900,
            isNew: true,
            image: imgLlaveroRedondoMetalico,
            images: [
                imgLlaveroRedondoMetalico,
                imgLlaveroLuffyOnePiece
            ],
            options: []
        },
        {
            id: 'box-llavero-destapador-metalico',
            name: 'Llavero Destapador Metálico Rectangular',
            subtitle: 'Acero inoxidable resistente con foto o logo y abrebotellas 🍺',
            description: 'Llavero robusto 2 en 1: lleva tu diseño o foto favorita y funciona como destapador de botellas en cualquier ocasión.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Destapador 🍺',
            image: getBoxAsset('Llaveros/llavero-destapador-cerveza-metalico-rectangular.jpeg'),
            images: [getBoxAsset('Llaveros/llavero-destapador-cerveza-metalico-rectangular.jpeg')],
            options: []
        },
        {
            id: 'box-llavero-metalico-escudo',
            name: 'Llavero Metálico con Placa Frontal Tipo Escudo',
            subtitle: 'Cuerpo cromado brillante con placa de grabado o sublimación 🛡️',
            description: 'Llavero macizo en aleación de zinc cromada, perfecto para regalos corporativos, iniciales o escudos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Elegante 🛡️',
            image: getBoxAsset('Llaveros/llavero-metalico-placa-frontal-escudo.jpeg'),
            images: [getBoxAsset('Llaveros/llavero-metalico-placa-frontal-escudo.jpeg')],
            options: []
        }
    ],
    'variedades': [
        {
            id: 'mouse-pad-wow',
            name: 'Mouse Pad Gamer Personalizado Mapa World of Warcraft',
            subtitle: 'Aventura en tu escritorio 🎮',
            description: 'Mouse pad extra grande 30x60 con diseño de mapa de World of Warcraft en alta resolución. Superficie lisa para deslizamiento óptimo y base de goma antideslizante.',
            price: 29500,
            isNew: true,
            image: imgMousePadWow,
            images: [imgMousePadWow],
            options: []
        },
        {
            id: 'mouse-pad-gel-crash',
            name: 'Mouse Pad Gel Ergonómico Crash Bandicoot',
            subtitle: 'Comodidad y ergonomía superior 🦊',
            description: 'Mouse pad con reposamuñecas ergonómico de gel siliconado. Previene dolores y fatiga en la muñeca. Diseño personalizado de Crash Bandicoot.',
            price: 27500,
            isNew: true,
            image: imgMousePadGelCrash,
            images: [imgMousePadGelCrash],
            options: []
        },
        {
            id: 'placa-identificacion-perros',
            name: 'Placa de Identificación Personalizada para Mascotas',
            subtitle: 'Seguridad y estilo para tu mascota 🐶',
            description: 'Placa de identificación de metal liviano personalizada. Diseño duradero',
            price: 15200,
            isNew: true,
            image: imgPlacaPerroPanelita,
            images: [imgPlacaPerroPanelita],
            included: [
                'Material: Acero',
                'Medida: 5.1x3.5 cm'
            ],
            options: []
        },
        {
            id: 'reloj-despertador-cubo',
            name: 'Reloj Despertador con luz en Cubo Personalizado',
            subtitle: 'Luces LED y visualización digital ⏰',
            description: 'Reloj cubo digital. Muestra hora y fecha, con iluminación LED que cambia suavemente de color.',
            price: 34600,
            isNew: true,
            image: imgRelojDespertadorCubo,
            images: [imgRelojDespertadorCubo],
            included: [],
            options: []
        },
        {
            id: 'colgador-3d-huevo-frito',
            name: 'Colgador de Pared Huevo Frito 3D',
            subtitle: 'Un detalle divertido y funcional 🍳',
            description: 'Práctico y original colgador de pared con forma de huevo frito impreso en 3D. Su diseño minimalista y resistente es ideal para organizar tus llaves, limpiones o accesorios con un toque creativo único.',
            price: 14900,
            isNew: true,
            image: imgColgadorHuevoFrito,
            images: [
                imgColgadorHuevoFrito,
                imgColgadorHuevoFritoGancho,
                videoColgadorHuevoFrito
            ],
            options: []
        },
        {
            id: 'imanes-3d-16cm-personajes-coleccionables',
            name: 'Set Imanes 3D Nevera y Puerta 18cm Personajes',
            subtitle: 'Efecto estrellado en pared y nevera 18cm 💥',
            description: 'Imanes decorativos gigantes de 18cm en 3D para nevera o puertas con efecto óptico de personajes estrellados o saliendo de la pared (Wile E. Coyote con cartel HELP, Pato Lucas, Pikachu, entre otros).',
            price: 19900,
            isNew: true,
            image: imgImanSet16cm,
            images: [
                imgImanSet16cm,
                imgImanCoyoteHelp,
                imgImanPatoLucas,
                imgImanPikachu,
                videoImanCoyote
            ],
            priceMap: {
                'Wile E. Coyote (HELP)': 19900,
                'Pato Lucas': 19900,
                'Pikachu': 19900,
                'Set Completo x3': 54200
            },
            imageMap: {
                'Set Completo x3': 0,
                'Wile E. Coyote (HELP)': 1,
                'Pato Lucas': 2,
                'Pikachu': 3
            },
            included: [
                'Imanes decorativos de 18cm en relieve 3D de alta definición con efecto estrellado.',
                'Imanes de neodimio de alta potencia para máxima adherencia en superficies metálicas.',
                'Por unidad ($19.900) o Set Completo de los 3 personajes ($54.200).',
                'Material PLA resistente con acabado a color de alta durabilidad.'
            ],
            options: [
                {
                    name: 'personaje',
                    label: 'Elige tu personaje o set:',
                    choices: ['Wile E. Coyote (HELP)', 'Pato Lucas', 'Pikachu', 'Set Completo x3'],
                    default: 'Wile E. Coyote (HELP)'
                }
            ]
        },
        {
            id: 'lagartija-moto-bici-3d',
            name: 'Tom Resorte - Lizzard - Acompañante para Moto y Bicicleta',
            subtitle: 'Tu copiloto más divertido y veloz en cada ruta 🦎🏍️',
            description: 'Figura articulada de lagartija para manubrio de moto o bicicleta impresa en 3D. Diseñada para acompañarte en tus viajes con estilo único y divertido. Es un accesorio de moto, no un juguete; su mala manipulación puede afectar su funcionalidad.',
            price: 20900,
            isNew: true,
            hideIncludedTitle: true,
            image: imgLagartijaMotoDivertida,
            images: [
                imgLagartijaMotoDivertida,
                imgLagartijaColeccion,
                imgLagartijaManubrio,
                imgLagartijaBici,
                imgLagartijaRuta,
                videoLagartijaMoto
            ],
            included: [
                'Figura articulada de lagartija en impresión 3D.',
                'Accesorio de moto, no un juguete.',
                'Su mala manipulación puede afectar su funcionalidad.',
                'Material PLA resistente a vibraciones y condiciones de ruta.',
                'Diseño único, divertido y coleccionable.'
            ],
            options: []
        },
        {
            id: 'box-cojin-lentejuelas-magico',
            name: 'Cojín Mágico de Lentejuelas Reversibles con Foto',
            subtitle: 'Desliza tu mano y descubre la foto oculta tras las lentejuelas 🌟',
            description: 'Cojín interactivo con lentejuelas brillantes reversibles que revelan la imagen o texto personalizado al frotarlas.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Top Regalo 🌟',
            image: getBoxAsset('Accesorios/cojín_lentejuelas_magico_personalizado_con_foto.jpeg'),
            images: [getBoxAsset('Accesorios/cojín_lentejuelas_magico_personalizado_con_foto.jpeg')],
            options: []
        },
        {
            id: 'box-mouse-pad-ergonomico',
            name: 'Mouse Pad Ergonómico con Reposamuñecas Blanco Sublimado',
            subtitle: 'Almohadilla de gel ergonómica con estampado de alta fidelidad 💻',
            description: 'Mouse pad acolchado que cuida tu muñeca mientras disfrutas de tu diseño, anime o foto favorita en tu escritorio.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Home Office 💻',
            image: getBoxAsset('Accesorios/mouse_pad_ergonomico_con_reposamuñecas_blanco.jpeg'),
            images: [getBoxAsset('Accesorios/mouse_pad_ergonomico_con_reposamuñecas_blanco.jpeg')],
            options: []
        },
        {
            id: 'box-reloj-digital-led-cubo',
            name: 'Reloj Digital Cubo LED Cambia Color + Posavasos',
            subtitle: 'Alarma despertador con fotos en 4 caras y posavasos a juego ⏰',
            description: 'Reloj despertador en forma de cubo con retroiluminación LED en 7 colores suaves y paneles con tus fotos preferidas.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Luces LED ⏰',
            image: getBoxAsset('Accesorios/reloj_digital_cubo_led_con_posavasos_sublimados.jpeg'),
            images: [getBoxAsset('Accesorios/reloj_digital_cubo_led_con_posavasos_sublimados.jpeg')],
            options: []
        },
        {
            id: 'box-caballete-foto-pareja',
            name: 'Mini Caballete de Madera con Foto Retablo Pareja',
            subtitle: 'Atril de madera natural con fotografía en miniatura 💖',
            description: 'Elegante caballete tipo artista en madera pulida con foto sublimada de alta fidelidad, perfecto para mesa de noche.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Romántico 💖',
            image: getBoxAsset('Portarretratos y retablos/caballete_decorativo_con_fotografia_pareja.jpeg'),
            images: [getBoxAsset('Portarretratos y retablos/caballete_decorativo_con_fotografia_pareja.jpeg')],
            options: []
        },
        {
            id: 'box-caballete-love-forever',
            name: 'Caballete Portarretratos Madera "Love Forever"',
            subtitle: 'Marco de madera grabado con dedicatoria de amor eterno ❤️',
            description: 'Soporte rústico con grabado en madera y fotografía enmarcada de tus momentos más memorables.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Love Forever ❤️',
            image: getBoxAsset('Portarretratos y retablos/caballete_portarretratos_madera_love_forever.jpeg'),
            images: [getBoxAsset('Portarretratos y retablos/caballete_portarretratos_madera_love_forever.jpeg')],
            options: []
        },
        {
            id: 'box-retablo-mdf-soporte-madera',
            name: 'Cuadro Retablo MDF Blanco con Soporte de Madera',
            subtitle: 'Panel rígido blanco con pie de apoyo en madera maciza 🖼️',
            description: 'Retablo moderno minimalista con foto nítida brillante y base independiente para exhibir en cualquier espacio.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Moderno 🖼️',
            image: getBoxAsset('Portarretratos y retablos/cuadro-portaretrato-mdf-blanco-soporte-madera-retablo.jpeg'),
            images: [getBoxAsset('Portarretratos y retablos/cuadro-portaretrato-mdf-blanco-soporte-madera-retablo.jpeg')],
            options: []
        },
        {
            id: 'box-portarretrato-luz-led',
            name: 'Portarretratos Iluminado con Luz LED y Marco de Madera',
            subtitle: 'Luz cálida interior que realza la foto en la oscuridad ✨',
            description: 'Cuadro de madera con tira LED integrada que ilumina suavemente la imagen, funcionando como lámpara de escritorio.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Iluminado ✨',
            image: getBoxAsset('Portarretratos y retablos/porrta_retrato_luz_decorativo_marco_madera_mandalas.jpeg'),
            images: [getBoxAsset('Portarretratos y retablos/porrta_retrato_luz_decorativo_marco_madera_mandalas.jpeg')],
            options: []
        },
        {
            id: 'box-soporte-fotografico-geometrico',
            name: 'Soporte Fotográfico Madera Geométrica y Acrílico',
            subtitle: 'Base geométrica en madera con placa fotográfica de acrílico 📐',
            description: 'Acabado contemporáneo con base poligonal en madera natural y soporte acrílico de alta transparencia.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Diseño Nórdico 📐',
            image: getBoxAsset('Portarretratos y retablos/soporte_fotografico_madera_formas_geometricas_acrilico.jpeg'),
            images: [getBoxAsset('Portarretratos y retablos/soporte_fotografico_madera_formas_geometricas_acrilico.jpeg')],
            options: []
        },
        {
            id: 'box-cupula-rosa-galactica',
            name: 'Cúpula de Cristal Rosa Galáctica Eterna con Marco Foto',
            subtitle: 'Rosa holográfica brillante con microluces LED de hadas 🌹',
            description: 'Cúpula transparente de vidrio con rosa eterna tornasolada, guirnalda de micro LED cálida y espacio para fotografía.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Eterna 🌹',
            image: getBoxAsset('Lamparas/cupula-cristal-rosa-galactica-marco-fotografico-rosa-eterna.jpeg'),
            images: [getBoxAsset('Lamparas/cupula-cristal-rosa-galactica-marco-fotografico-rosa-eterna.jpeg')],
            options: []
        },
        {
            id: 'box-lampara-espejo-corazon',
            name: 'Lámpara Espejo Infinito LED Corazón con Base Madera',
            subtitle: 'De día es un elegante espejo y de noche un túnel de luz infinito 💖',
            description: 'Dispositivo 2 en 1: apagado luce como espejo de vanidad con forma de corazón, encendido crea una hipnotizante ilusión de luces infinitas.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Efecto Infinito 💖',
            image: getBoxAsset('Lamparas/lampara-espejo-led-forma-corazon-base-madera.jpeg'),
            images: [getBoxAsset('Lamparas/lampara-espejo-led-forma-corazon-base-madera.jpeg')],
            options: []
        }
    ],
    'rompecabezas-one-piece': [
        {
            id: 'rompecabezas-one-piece',
            name: 'Rompecabezas Magnético One Piece',
            subtitle: '¡Únete a la tripulación del Sombrero de Paja! 🏴‍☠️',
            description: 'Rompecabezas de alta calidad con Luffy Gear 5, Zoro, la tripulación pirata y sus mejores duelos. Disponible en acabado escarchado y magnético para decorar tu nevera, puerta o setup.',
            price: 32700,
            isNew: true,
            image: imgRompecabezasLuffy,
            images: [
                imgRompecabezasLuffy,
                imgPuzzleTripulacion,
                imgPuzzleLuffyZoroDuelo,
                imgPuzzleZoroEspadas,
                videoPuzzleOnePieceDuelo
            ]
        }
    ],
    'rompecabezas-caballeros-del-zodiaco': [
        {
            id: 'rompecabezas-saint-seiya',
            name: 'Rompecabezas Magnético de Caballeros del Zodíaco Saint Seiya',
            subtitle: '¡Eleva tu cosmos! 🌌',
            description: 'Espectacular rompecabezas de Los Caballeros del Zodíaco (Saga de Hades). Disponible magnético para nevera o repisa metálica.',
            price: 32700,
            isNew: true,
            image: imgPuzzleSaintSeiya,
            images: [imgPuzzleSaintSeiya, imgPuzzleSaintSeiyaHades]
        }
    ],
    'rompecabezas-dragon-ball-z': [
        {
            id: 'rompecabezas-dragon-ball',
            name: 'Rompecabezas Magnético Dragon Ball Colección',
            subtitle: 'Goku y los guerreros Z en 126 piezas ☄️',
            description: 'Reúne a Goku, Gohan, Shenlong y más en esta gran colección de rompecabezas de Dragon Ball Z. Colores vivos y durabilidad garantizada.',
            price: 32700,
            isNew: true,
            image: imgPuzzleGokuShenlong,
            images: [
                imgPuzzleGokuShenlong,
                imgPuzzleGohan,
                imgPuzzleGokuFrieza,
                imgPuzzleGokuFamiliar
            ]
        }
    ],
    'rompecabezas-pokemon': [
        {
            id: 'rompecabezas-pokemon',
            name: 'Rompecabezas Magnético de Pokémon',
            subtitle: 'Pikachu y sus amigos de Kanto ⚡',
            description: 'Rompecabezas a color con Pikachu, Bulbasaur, Charmander, Squirtle y más. Acabado brillante y escarchado ideal para enmarcar.',
            price: 32700,
            isNew: true,
            image: imgPuzzlePokemon,
            images: [imgPuzzlePokemon]
        }
    ],
    'rompecabezas-sailor-moon': [
        {
            id: 'rompecabezas-sailor-moon',
            name: 'Rompecabezas Magnético de Sailor Moon',
            subtitle: 'El poder del prisma lunar 🌙',
            description: 'Lindo rompecabezas de las sailor scouts, además de la adorable gata Luna. Perfecto para fanátic@s del anime clásico.',
            price: 32700,
            isNew: true,
            image: imgPuzzleSailorMoonGuerreras,
            images: [imgPuzzleSailorMoonGuerreras, imgPuzzleSailorMoonGato]
        }
    ],
    'rompecabezas-mario-bros': [
        {
            id: 'rompecabezas-super-mario',
            name: 'Rompecabezas Magnético de Super Mario Bross',
            subtitle: 'Aventuras en el Reino Champiñón 🍄',
            description: 'Diviértete armando este dinámico rompecabezas de Super Mario Bros con Mario, Luigi, Bowser y Peach. Ideal para neveras y pizarras magnéticas en materiales de alta definición.',
            price: 32700,
            isNew: true,
            image: imgPuzzleMarioBros,
            images: [
                imgPuzzleMarioBros,
                imgPuzzleMarioMagneticoExtra
            ]
        }
    ],
    'rompecabezas-yugi-oh': [
        {
            id: 'rompecabezas-yugioh',
            name: 'Rompecabezas Magnético de Yu-Gi-Oh! Es hora del Duelo',
            subtitle: 'El Mago Oscuro y el Dragón Blanco 🃏',
            description: 'Duelo legendario de cartas. Rompecabezas con el Dragón Blanco de Ojos Azules, Exodia, el Mago Oscuro y Yugi Moto en alta definición.',
            price: 32700,
            isNew: true,
            image: imgPuzzleYugiohMagoOscuro,
            images: [
                imgPuzzleYugiohMagoOscuro,
                imgPuzzleYugiohDragonBlanco,
                imgPuzzleYugiohDragonRojo,
                imgPuzzleYugiohExodia,
                videoPuzzleYugioh
            ]
        }
    ],
    'rompecabezas-personalizados': [
        {
            id: 'box-puzzle-corazon',
            name: 'Rompecabezas Sublimado Forma Corazón Romántico',
            subtitle: 'Puzzle en forma de corazón con acabado brillante para parejas 🧩',
            description: 'Divertido y emotivo detalle para armar juntos. Las piezas encajan para revelar tu fotografía o dedicatoria especial.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Romántico 🧩',
            image: getBoxAsset('Rompecabezas/rompecabezas_sublimacion_forma_corazon.jpeg'),
            images: [getBoxAsset('Rompecabezas/rompecabezas_sublimacion_forma_corazon.jpeg')],
            options: []
        },
        {
            id: 'box-puzzle-rectangular',
            name: 'Rompecabezas Sublimado Rectangular Personalizado',
            subtitle: 'Piezas resistentes de cartón prensado con brillo fotográfico 🧩',
            description: 'Rompecabezas personalizado con cualquier imagen, cartel de película, anime, mascota o foto familiar.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Clásico 🧩',
            image: getBoxAsset('Rompecabezas/rompecabezas_sublimacion_rectangular_blanco.jpeg'),
            images: [getBoxAsset('Rompecabezas/rompecabezas_sublimacion_rectangular_blanco.jpeg')],
            options: []
        }
    ],
    'rompecabezas-carton': [
        {
            id: 'rompecabezas-carton-rick-morty',
            name: 'Rompecabezas de Cartón Circular Rick y Morty',
            subtitle: 'Portal dimensional en tu mesa 🌀',
            description: 'Increíble rompecabezas circular de Rick y Morty fabricado en cartón satinado de alta calidad. Un diseño único e interactivo para los fanáticos de la serie.',
            price: 22600,
            isNew: true,
            image: imgPuzzleRickMortyCarton,
            images: [imgPuzzleRickMortyCarton]
        },
        {
            id: 'rompecabezas-carton-donkey-kong',
            name: 'Rompecabezas de Cartón Personalizado con Marco',
            subtitle: 'Edición especial retro 🦍',
            description: 'Clásico diseño retro de Donkey Kong impreso en cartón satinado prensado. Alta calidad y piezas con corte de precisión.',
            price: 24600,
            isNew: true,
            image: imgPuzzleDonkeyKongCarton,
            images: [imgPuzzleDonkeyKongCarton]
        }
    ],
    'rompecabezas-mdf': [
        {
            id: 'rompecabezas-mdf-personalizado',
            name: 'Rompecabezas de Madera MDF Personalizado de Crash',
            subtitle: '12 piezas · Medidas: 25 x 17,1 cm 🪵',
            description: 'Rompecabezas de madera MDF personalizado de Crash con 12 piezas y medidas de 25 x 17,1 cm. Envíanos tu foto o diseño preferido y lo plasmaremos en un rompecabezas duradero de madera MDF y acabado brillante.',
            price: 35600,
            isNew: true,
            image: imgPuzzleMdfScreenshot,
            images: [imgPuzzleMdfScreenshot],
            included: [
                '12 piezas de madera MDF con corte de precisión.',
                'Medidas: 25 x 17,1 cm.',
                'Material: Madera MDF resistente con acabado brillante.',
                '100% personalizado con tu foto preferida.'
            ],
            options: []
        }
    ],
    'figuras-3d-mario-bros': [
        {
            id: 'figuras-3d-bomb-mario-bross-product',
            name: 'Caja Bomba Mario Bros 3D',
            subtitle: 'Caja temática sorpresa de Mario Bros 🍄',
            description: 'Increíble caja con forma de bomba de Mario Bros fabricada en impresión 3D. Perfecta para almacenar dulces, monedas o como decoración.',
            price: 35000,
            isNew: true,
            image: img3dBombMarioBrossCajaBombMarioBross1,
            images: [
                img3dBombMarioBrossCajaBombMarioBross1,
                img3dBombMarioBrossCajaBombMarioBross2,
                img3dBombMarioBrossCajaBombMarioBross3
            ]
        }
    ],
    'figuras-3d-bowser': [
        {
            id: 'figuras-3d-bowser-product',
            name: 'Figura Bowser 16cm Impresión 3D',
            subtitle: 'Colección premium súper detallada 🐢',
            description: 'Figura de colección de Bowser de 16cm pintada a mano con un nivel de detalle excepcional. Fabricado en material ecológico de alta resistencia.',
            price: 65000,
            isNew: true,
            image: img3dBowserFiguraBowser16cmImpresion3dColeccionable1,
            images: [
                img3dBowserFiguraBowser16cmImpresion3dColeccionable1,
                img3dBowserFiguraBowser16cmImpresion3dColeccionable2
            ]
        }
    ],
    'figuras-3d-gengar': [
        {
            id: 'figuras-3d-gengar-product',
            name: 'Figura Gengar Impresión 3D con Luz',
            subtitle: 'Figura translúcida ideal para lámpara 😈',
            description: 'Impresionante figura de Gengar impresa en 3D con filamento translúcido de alta calidad, perfecta para usar con una base de luz LED.',
            price: 75000,
            isNew: true,
            image: img3dGengar3DPrintedGengarFigureShowcase202606301718,
            images: [
                img3dGengar3DPrintedGengarFigureShowcase202606301718,
                img3dGengarGeminiGeneratedImageItdohiitdohiitdo
            ]
        }
    ],
    'figuras-3d-pokebola': [
        {
            id: 'figuras-3d-pokebola-product',
            name: 'Pokebola Gengar Edición 9cm 3D',
            subtitle: 'Diseño único para coleccionistas 🔴',
            description: 'Espectacular Pokebola temática de Gengar de 9cm impresa en 3D. Un diseño exclusivo y detallado para los mejores entrenadores Pokémon.',
            price: 45000,
            isNew: true,
            image: img3dPokebolaPokebolaGengarEdicion9cmImpresion3d1,
            images: [
                img3dPokebolaPokebolaGengarEdicion9cmImpresion3d1,
                img3dPokebolaPokebolaGengarEdicion9cmImpresion3d2
            ]
        }
    ],
    'figuras-3d-mewtwo': [
        {
            id: 'figuras-3d-mewtwo-product',
            name: 'Figura Mewtwo Armadura 3D',
            subtitle: 'Edición coleccionable Mewtwo con Armadura 🛡️',
            description: 'Impresionante figura de Mewtwo con su armadura cibernética detallada. Impreso en 3D en resina/PLA de alta definición y con acabados de alta fidelidad.',
            price: 85000,
            isNew: true,
            image: img3dMewtwoFiguraColeccionableMewtwoArmadura1,
            images: [
                img3dMewtwoFiguraColeccionableMewtwoArmadura1,
                img3dMewtwoPerfil3CuartosMewtwoArmadura2,
                img3dMewtwoVistaTraseraMewtwoArmadura3,
                video3dMewtwoVideoFiguraColeccionableMewtwoArmadura
            ]
        }
    ],
    'figuras-3d-mapache': [
        {
            id: 'figuras-3d-mapache-product',
            name: 'Llavero Mapache Articulado 3D',
            subtitle: 'Divertido mapache fidget articulado 🦝',
            description: 'Llavero de mapache totalmente articulado impreso en 3D. Excelente juguete antiestrés y accesorio para tus llaves o mochila.',
            price: 18000,
            isNew: true,
            image: img3dMapacheLlaveroArticuladoBogota,
            images: [
                img3dMapacheLlaveroArticuladoBogota,
                img3dMapacheAccesorio,
                img3dMapacheLlaveroOriginal,
                video3dMapacheLlavero
            ]
        }
    ],
    'figuras-3d-t-rex': [
        {
            id: 'figuras-3d-t-rex-product',
            name: 'Soporte Celular T-Rex 3D',
            subtitle: 'Soporte de dinosaurio para tu escritorio 🦖',
            description: 'Espectacular soporte porta celular con forma de esqueleto o figura de dinosaurio T-Rex, ideal para decorar tu espacio de trabajo y sostener tu celular de forma segura.',
            price: 28000,
            isNew: true,
            image: img3dTRexPortacelularesBogota,
            images: [
                img3dTRexPortacelularesBogota,
                img3dTRexBase,
                img3dTRexFigura,
                img3dTRexSoporteEsqueleto,
                video3dTRexSoporte
            ]
        }
    ],
    'figuras-3d-personalizadas': [
        {
            id: 'colgador-3d-huevo-frito',
            name: 'Colgador de Pared Huevo Frito 3D',
            subtitle: 'Un detalle divertido y funcional 🍳',
            description: 'Práctico y original colgador de pared con forma de huevo frito impreso en 3D. Su diseño minimalista y resistente es ideal para organizar tus llaves, abrigos, bolsos o accesorios con un toque creativo único.',
            price: 15000,
            isNew: true,
            image: imgColgadorHuevoFrito,
            images: [
                imgColgadorHuevoFrito,
                imgColgadorHuevoFritoGancho,
                videoColgadorHuevoFrito
            ]
        },
        {
            id: 'box-figura-personalizada-3d',
            name: 'Figura Coleccionable Personalizada Impresión 3D',
            subtitle: 'Piezas personalizadas, figuras geek y personajes coleccionables 👾',
            description: 'Impresión tridimensional de alta precisión en filamento o resina, ideal para personajes favoritos y detalles exclusivos.',
            price: null,
            isPersonalizable: true,
            highlightBadge: 'Esculpido 3D 👾',
            image: getBoxAsset('Impresiones_3d/Gemini_Generated_Image_by7hipby7hipby7h.jpeg'),
            images: [getBoxAsset('Impresiones_3d/Gemini_Generated_Image_by7hipby7hipby7h.jpeg')],
            options: []
        }
    ],
    'figuras-3d-silvestre-piolin': [
        {
            id: 'figuras-3d-silvestre-piolin',
            name: 'Figuras Silvestre y Piolín Looney Tunes 3D',
            subtitle: 'Silvestre de 25cm y Piolín de 23cm en impresión 3D 🐱🐥',
            description: 'Espectaculares figuras coleccionables de los entrañables personajes de Looney Tunes: el Gato Silvestre (25cm de altura) y el travieso Piolín (23cm de altura) impresas en 3D con colores vivos, relieve y finos acabados artesanales. Elige a tu personaje favorito por separado o adquiere el dúo completo a precio especial.',
            price: 45600,
            pricePrefix: 'Desde',
            priceMap: {
                'Silvestre (25cm)': 45600,
                'Piolín (23cm)': 41700,
                'Ambos (Dúo Silvestre 25cm + Piolín 23cm)': 81200
            },
            cardNotice: 'Silvestre (25cm) $45.600 · Piolín (23cm) $41.700 · Ambos $81.200',
            options: [
                {
                    name: 'personaje',
                    label: 'Elige tu figura o set:',
                    choices: [
                        'Silvestre (25cm)',
                        'Piolín (23cm)',
                        'Ambos (Dúo Silvestre 25cm + Piolín 23cm)'
                    ],
                    default: 'Silvestre (25cm)'
                }
            ],
            isNew: true,
            highlightBadge: 'Silvestre & Piolín 🐱🐥',
            image: img3dDuoSilvestrePiolin,
            images: [
                img3dDuoSilvestrePiolin,
                img3dSilvestreFigura,
                img3dPiolinFigura,
                video3dSilvestrePiolin
            ]
        }
    ],
    'figuras-3d-coyote-batman': [
        {
            id: 'figura-3d-coyote-batman',
            name: 'Figura Coleccionable Wile E. Coyote Batman 3D',
            subtitle: 'El ingenioso Coyote con traje de Batman en impresión 3D 🦇🏜️',
            description: 'Espectacular estatua coleccionable de Wile E. Coyote personificando a Batman con su clásica máscara, orejas de murciélago y capa de Gotham City. Impreso en 3D en PLA/resina con finos acabados artesanales, pintura detallada y base sólida. La pieza geek retro ideal para coleccionistas de Looney Tunes y DC Comics.',
            price: 55000,
            isNew: true,
            highlightBadge: 'Coyote Batman 🦇',
            image: img3dCoyoteBatmanTaller,
            images: [
                img3dCoyoteBatmanTaller,
                img3dCoyoteBatmanPerfil,
                img3dCoyoteBatmanLateral,
                gif3dCoyoteBatmanAnimacion,
                video3dCoyoteBatman
            ]
        }
    ],
    'figuras-3d-coyote-correcaminos': [
        {
            id: 'figuras-3d-coyote-correcaminos-acme',
            name: 'Set Figuras Wile E. Coyote y Correcaminos ACME 3D (27cm)',
            subtitle: 'Estatua coleccionable de alta gama Looney Tunes 💣🏜️',
            description: 'Impresionante set de estatuas de colección de Wile E. Coyote con dinamita ACME y el Correcaminos (Road Runner) de 27cm de altura. Impresas en 3D con máxima definición y acabados detallados. Ideal para coleccionistas geek y nostálgicos de los dibujos clásicos.',
            price: 85000,
            isNew: true,
            image: img3dCoyoteSet,
            images: [
                img3dCoyoteSet,
                img3dCoyoteDinamita,
                img3dCorrecaminosFigura,
                img3dCoyoteAntorcha,
                img3dCorrecaminosEstatua,
                video3dCoyoteCorrecaminos
            ]
        }
    ],
    'figuras-3d-anime-coleccion': [
        {
            id: 'figuras-3d-fruta-gomu-pokeball',
            name: 'Set Fruta del Diablo Gomu Gomu & Pokébola 3D',
            subtitle: 'Colección de anime en impresión 3D ⚓⚡',
            description: 'Piezas de colección únicas: Fruta del Diablo Gomu Gomu no Mi de Luffy con textura en relieve y Pokébola realista con soporte impresas en 3D con acabados de alta fidelidad.',
            price: 65000,
            isNew: true,
            image: img3dOnePieceFrutaGomu,
            images: [img3dOnePieceFrutaGomu, video3dOnePiecePokeball]
        }
    ],
    'figuras-3d-pantera-rosa': [
        {
            id: 'figura-3d-pantera-rosa-product',
            name: 'Figura Coleccionable Pantera Rosa 3D',
            subtitle: 'Elegancia, humor y nostalgia en tu colección 🌸🎷',
            description: 'Estatua decorativa y de colección de la Pantera Rosa impresa en 3D con máxima definición y pintada a mano con su icónico color rosa. Una pieza retro imperdible para amantes de los clásicos animados.',
            price: 55000,
            isNew: true,
            image: img3dPanteraRosaColeccion,
            images: [
                img3dPanteraRosaColeccion,
                img3dPanteraRosaParis,
                img3dPanteraRosaEspalda,
                video3dPanteraRosa
            ]
        }
    ],
    'figuras-3d-conde-patula': [
        {
            id: 'figura-3d-conde-patula-product',
            name: 'Figura Coleccionable Conde Pátula 3D (Duckula)',
            subtitle: 'El vampiro vegetariano más famoso de Transilvania 🦆🧛‍♂️',
            description: 'Figura de colección de El Conde Pátula (Count Duckula) impresa en 3D con su clásica capa morada y pajarita roja en alto nivel de detalle. Acabado fiel a la legendaria serie animada.',
            price: 55000,
            isNew: true,
            image: img3dCondePatulaFrontal,
            images: [
                img3dCondePatulaFrontal,
                img3dCondePatulaTrasera,
                video3dCondePatula
            ]
        }
    ],
    'figuras-3d-estrella-fidget': [
        {
            id: 'figura-3d-estrella-fidget-product',
            name: 'Estrella Articulada Antiestrés Fidget Toy 3D',
            subtitle: 'Sensación táctil infinita y relajante ⭐🌀',
            description: 'Juguete fidget interactivo en forma de estrella articulada impreso en 3D en PLA de alta resistencia. Movimiento fluido continuo ideal para reducir el estrés y mejorar la concentración.',
            price: 16900,
            isNew: true,
            image: img3dEstrellaMovible,
            images: [
                img3dEstrellaMovible,
                img3dEstrellaAntiestres,
                img3dEstrellaModelo,
                video3dEstrella
            ],
            options: []
        }
    ],
    'figuras-3d-et-extraterrestre': [
        {
            id: 'figura-3d-et-extraterrestre-product',
            name: 'Figura Coleccionable E.T. El Extraterrestre 3D',
            subtitle: 'Clásico del cine en impresión 3D de alta definición 👽✨',
            description: 'Icónica figura coleccionable de E.T. El Extraterrestre impresa en 3D con increíble detalle en textura de piel, ojos azules brillantes y pose clásica. Pieza retro ideal para coleccionistas de cine, repisas o setups.',
            price: 55000,
            isNew: true,
            highlightBadge: 'Clásico Cine 👽',
            image: img3dEtPrincipal,
            images: [
                img3dEtPrincipal,
                img3dEtFrontal,
                img3dEtEspalda,
                img3dEtMuneco,
                video3dEt
            ]
        }
    ],
    'soporte-porta-control-gta-vi': [
        {
            id: 'soporte-porta-control-gta-vi',
            name: 'Soporte Porta Control Gaming GTA VI 3D',
            subtitle: 'Base para control y celular estilo GTA VI Wanted con Gamertag 🎮🚗',
            description: 'Impresionante soporte gamer temático de Grand Theft Auto VI para mandos de PlayStation 5, PlayStation 4, Xbox Series X/S, Xbox One, Nintendo Switch y teléfonos celulares. Diseño de Vice City estilo Wanted en impresión 3D resistente con personalización de Gamertag para tu setup gamer.',
            price: 42000,
            isNew: true,
            highlightBadge: 'GTA VI Gaming 🎮',
            image: imgSoporteGtaViWanted,
            images: [
                imgSoporteGtaViWanted,
                imgSoporteGtaViGamertag,
                imgSoporteGtaViAuto,
                videoSoporteGtaVi
            ]
        }
    ],
    'soportes': [
        {
            id: 'soporte-porta-control-gta-vi',
            name: 'Soporte Porta Control Gaming GTA VI 3D',
            subtitle: 'Base para control y celular estilo GTA VI Wanted con Gamertag 🎮🚗',
            description: 'Impresionante soporte gamer temático de Grand Theft Auto VI para mandos de PlayStation 5, PlayStation 4, Xbox Series X/S, Xbox One, Nintendo Switch y teléfonos celulares. Diseño de Vice City estilo Wanted en impresión 3D resistente con personalización de Gamertag para tu setup gamer.',
            price: 42000,
            isNew: true,
            highlightBadge: 'GTA VI Gaming 🎮',
            image: imgSoporteGtaViWanted,
            images: [
                imgSoporteGtaViWanted,
                imgSoporteGtaViGamertag,
                imgSoporteGtaViAuto,
                videoSoporteGtaVi
            ]
        },
        {
            id: 'figuras-3d-t-rex-product',
            name: 'Soporte Celular T-Rex 3D',
            subtitle: 'Soporte de dinosaurio para tu escritorio 🦖',
            description: 'Espectacular soporte porta celular con forma de esqueleto o figura de dinosaurio T-Rex, ideal para decorar tu espacio de trabajo y sostener tu celular de forma segura.',
            price: 28000,
            isNew: true,
            image: img3dTRexPortacelularesBogota,
            images: [
                img3dTRexPortacelularesBogota,
                img3dTRexBase,
                img3dTRexFigura,
                img3dTRexSoporteEsqueleto,
                video3dTRexSoporte
            ]
        }
    ],
    'combo-avengers': [
        {
            id: 'combo-avengers-completo',
            name: 'Pack x5 Mugs de Avengers Marvel',
            subtitle: 'Pack completo de 5 mugs coleccionables Marvel ☕🦸‍♂️',
            description: 'Llévate el pack completo de tazas temáticas de Avengers y Marvel (Spiderman, Hulk, Wolverine, Iron Man y Vengadores) fabricadas en cerámica premium de 11 oz.',
            price: 69900,
            isNew: true,
            image: imgComboAvengersTazaMarvelVengadoresHulkWolverineGrupo,
            images: [
                imgComboAvengersTazaMarvelVengadoresHulkWolverineGrupo,
                imgComboAvengersSpiderman,
                imgComboAvengersHulk,
                imgComboAvengersPersonalizada,
                imgComboAvengersSuperheroes,
                imgComboAvengersWolverine
            ]
        }
    ],
    'combo-batman': [
        {
            id: 'combo-batman-the-batman-rojo-grupo',
            name: 'Pack x5 Mugs de Batman DC Comics',
            subtitle: 'Colección completa de 5 mugs de Batman en cerámica premium ☕🦇',
            description: 'Llévate la colección completa de mugs temáticos de Batman. Fabricados en cerámica premium de 11 oz de alta durabilidad y calidad.',
            price: 69900,
            isNew: true,
            image: imgComboBatmanGrupo,
            images: [
                imgComboBatmanGrupo,
                imgComboBatmanLogoAmarillo,
                imgComboBatmanBatisenal,
                imgComboBatmanComicRetro,
                imgComboBatmanSiluetaGotham,
                imgComboBatmanDuoBatimovil
            ]
        }
    ],
    'combo-bob-esponja': [
        {
            id: 'combo-bob-esponja-bob-esponja-patricio-pirata-grupo',
            name: 'Pack de 4 mugs de Bob Esponja',
            subtitle: 'Colección completa de 4 mugs de Bob Esponja ☕🧽',
            description: 'Llévate la colección completa de 4 mugs temáticos de Bob Esponja: Bob Esponja Rostro Sonriente, Patricio Estrella Fondo de Bikini, Calamardo Guapo y Don Cangrejo Ojos de Dinero. Fabricados en cerámica premium de 11 oz de alta durabilidad y calidad.',
            price: 55900,
            isNew: true,
            image: imgComboBobEsponjaPirataGrupo,
            images: [
                imgComboBobEsponjaPirataGrupo,
                imgComboBobEsponjaSonriente,
                imgComboBobEsponjaPatricio,
                imgComboBobEsponjaCalamardo,
                imgComboBobEsponjaDonCangrejo
            ]
        }
    ],
    'combo-caballeros-del-zodiaco': [
        {
            id: 'combo-caballeros-del-zodiaco-completo',
            name: 'Pack x6 Mugs de Caballeros del Zodíaco',
            subtitle: 'Colección completa de 5 caballeros de bronce en cerámica premium con interior y asa de color ☕🌌',
            description: `Llévate la colección completa de mugs temáticos de Los Caballeros del Zodíaco:

• Seiya de Pegaso
• Shiryu de Dragón
• Hyōga de Cisne
• Shun de Andrómeda
• Ikki de Fénix
• Seiya y armaduras

Fabricados en cerámica premium de 11 oz con interior y asa de color según el caballero, alta definición y durabilidad.`,
            price: 79900,
            isNew: true,
            image: imgComboCaballerosDelZodiacoColeccionManga,
            images: [
                imgComboCaballerosDelZodiacoColeccionManga,
                imgComboCaballerosDelZodiacoPegasoSeiya,
                imgComboCaballerosDelZodiacoDragonShiryu,
                imgComboCaballerosDelZodiacoCisneHyoga,
                imgComboCaballerosDelZodiacoAndromedaShun,
                imgComboCaballerosDelZodiacoFenixIkki
            ]
        }
    ],
    'combo-friends': [
        {
            id: 'combo-friends-completo',
            name: 'Pack Mugs Friends',
            subtitle: 'Set completo de 6 tazas coleccionables ☕✨',
            description: 'Llévate el set completo de 6 tazas temáticas de la serie Friends (Chandler, Joey, Monica, Rachel, Ross y Phoebe) fabricadas en cerámica de alta calidad.',
            price: 83900,
            isNew: true,
            image: imgComboFriendsTazaFriendsChandlerBingVerde,
            images: [
                imgComboFriendsTazaFriendsChandlerBingVerde,
                imgComboFriendsTazaFriendsJoeyTribbianiDisfrazDoctorNegra,
                imgComboFriendsTazaFriendsMonicaGellerChefAzul,
                imgComboFriendsTazaFriendsPrincessLeiaStarWarsAmarillaRachel,
                imgComboFriendsTazaFriendsRachelGreenChibiMoradaPhoebe,
                imgComboFriendsTazaFriendsRossGellerNegra
            ]
        }
    ],
    'combo-looney-tunes': [
        {
            id: 'combo-looney-tunes-completo',
            name: 'Pack Looney Tunes',
            subtitle: 'Set completo de tazas coleccionables ☕🐰',
            description: 'Llévate la colección completa de tazas de Looney Tunes (Bugs Bunny, Pato Lucas, Piolín, Taz, Coyote, Correcaminos, Silvestre, Pepe Le Pew y Mickey Mouse) fabricadas en cerámica de alta calidad.',
            price: 153900,
            isNew: true,
            image: imgComboLooneyTunesCapturaDePantalla20260716171907,
            images: [
                imgComboLooneyTunesCapturaDePantalla20260716171907,
                imgComboLooneyTunesCapturaDePantalla20260716171914,
                imgComboLooneyTunesTazaBugsBunnySombreroSketchAzul,
                imgComboLooneyTunesTazaMickeyMouseBocetosClasicosRoja,
                imgComboLooneyTunesTazaPatoLucasBreaklabAmarilla,
                imgComboLooneyTunesTazaPepeLePewVerde,
                imgComboLooneyTunesTazaPiolinAmarilloBreaklab,
                imgComboLooneyTunesTazaRoadRunnerBocetosAmarillaCorreCaminos,
                imgComboLooneyTunesTazaSilvestreGatoBocetosBlanca,
                imgComboLooneyTunesTazaTazDemonioDeTasmaniaBocetosNegra,
                imgComboLooneyTunesTazaWileECoyoteBocetosTecnicosNegra
            ]
        }
    ],
    'combo-los-simpson': [
        {
            id: 'combo-los-simpson-completo',
            name: 'Pack Los Simpson',
            subtitle: 'Set completo de tazas coleccionables ☕🍩',
            description: 'Llévate la colección completa de tazas de Los Simpson (Homero, Marge, Lisa, Bart, Maggie y Ayudante de Santa) fabricadas en cerámica de alta calidad.',
            price: 83900,
            isNew: true,
            image: imgComboLosSimpsonCapturaDePantalla20260716171812,
            images: [
                imgComboLosSimpsonCapturaDePantalla20260716171812,
                imgComboLosSimpsonTazaAyudanteDeSantaHuesosDestruyendoPlanoBreaklab,
                imgComboLosSimpsonTazaLisaSimpsonSaxofonSketchArtAmarilla,
                imgComboLosSimpsonTazaMaggieSimpsonBocetosCaracterizacionAmarilla,
                imgComboLosSimpsonTazaMargeSimpsonAnimacionSketchAmarillaBreaklab,
                imgComboLosSimpsonTazonHomerSimpsonEdicionSketchAsaAmarillaBreaklab
            ]
        }
    ],
    'combo-mugs-one-piece': [
        {
            id: 'combo-mugs-one-piece-completo',
            name: 'Pack Mugs One Piece',
            subtitle: 'Set completo de 6 tazas coleccionables ☕🏴‍☠️',
            description: 'Llévate la colección completa de 6 tazas temáticas de One Piece (Luffy, Nami, Zoro, Robin, Brook y Luffy Chibi) fabricadas en cerámica de alta calidad.',
            price: 83900,
            isNew: true,
            image: imgComboMugsOnePieceWantedCarteles,
            images: [
                imgComboMugsOnePieceWantedCarteles,
                imgComboMugsOnePieceLuffyNamiZoro,
                imgComboMugsOnePieceJollyRoger,
                imgComboMugsOnePieceGear5Tripulacion,
                imgComboMugsOnePieceRostros,
                imgComboMugsOnePieceThousandSunny
            ]
        }
    ]
};

// Helper to determine what the product includes based on its name/category
export const getIncludedItems = (product) => {
    if (!product) return [];
    if (product.included) {
        return product.included;
    }
    if (product.id === 'rompecabezas-mdf-personalizado' || (product.name && product.name.toLowerCase().includes('crash') && product.name.toLowerCase().includes('rompecabezas'))) {
        return [
            '12 piezas de madera MDF con corte de precisión.',
            'Medidas: 25 x 17,1 cm.',
            'Material: Madera MDF resistente con acabado brillante.',
            'Diseño de Crash Bandicoot (o 100% personalizado con tu foto preferida).'
        ];
    }
    if (product.id === 'placa-identificacion-perros' || (product.name && product.name.toLowerCase().includes('placa de identificación'))) {
        return [
            'Material: Acero',
            'Medida: 5.1x3.5 cm'
        ];
    }
    if (product.id === 'reloj-despertador-cubo' || (product.name && product.name.toLowerCase().includes('reloj'))) {
        return [];
    }
    if (product.id === 'kit-regalo-como-entrenar-a-tu-dragon') {
        return [
            '2 Mugs en cerámica de alta calidad (Toothless & Furia Luminosa) personalizados con sus nombres.',
            '2 Llaveros personalizados para pareja.',
            'Código interactivo escaneable de Spotify con su canción especial.',
            'Rompecabezas magnético interactivo en forma de corazón coleccionable.',
            'Caja de regalo decorada premium BreakLab con tarjeta de dedicatoria personalizada.'
        ];
    }
    if (product.id === 'combo-caballeros-del-zodiaco-completo') {
        return [
            'Set completo de 6 mugs temáticos de cerámica premium de 11 oz.',
            'Interior y asa de color personalizados según cada caballero.',
            'Cuidado fácil y alta durabilidad del brillo y acabado.',
        ];
    }
    if (product.id === 'mug-magico') {
        return [
            'Mug mágico escarchado de 11 oz en cerámica premium.',
            'Efecto térmico que revela el diseño personalizado al contacto con líquidos calientes.',
            'Elegante acabado escarchado tipo galaxia con destellos sutiles.',
            'Diseño 100% personalizado con fotos, mensajes o imágenes.'
        ];
    }
    if (product.id === 'mug-borde-asa-dorada') {
        return [
            'Mug premium de 11 oz con borde y asa dorada en cerámica brillante.',
            'Acabado metálico dorado de lujo en borde superior y asa.',
            'Diseño full color de alta durabilidad y nitidez.',
            'Diseño 100% personalizado.'
        ];
    }
    if (product.id === 'mug-neon') {
        return [
            'Mug color neón de 11 oz en cerámica premium.',
            'Diseño full color de alta durabilidad y nitidez.',
            'Diseño 100% personalizado.',
            'Elije el diseño que más te guste y personalizalo.'
        ];
    }
    if (product.id === 'mug-interior-color') {
        return [
            'Mug fondo color de 11 oz en cerámica premium.',
            'Diseño impreso de alta calidad.',
            'Diseño 100% personalizado.',
            'Elige el color que más te guste y personalízalo.'
        ];
    }
    if (product.id === 'mug-color-interno-corazon') {
        return [
            'Mug cerámico de 11 oz con diseño ergonómico y asa en forma de corazón.',
            'Interior y asa de color rojo vibrante.',
            'Personalizado con tu foto, frase o diseño preferido.',
            'Acabado brillante de alta definición y durabilidad.'
        ];
    }
    if (product.id === 'mug-blanco') {
        return [
            'Mug blanco clásico de 11 oz en cerámica premium brillante.',
            'Diseño personalizado con máximo detalle y nitidez.',
            'Diseño 100% personalizado.'
        ];
    }
    if (product.id === 'mugs-parejas') {
        return [
            'Set dúo de 2 mugs personalizados de 11 oz en cerámica premium.',
            'Diseño personalizado.',
            'Diseño full color de alta nitidez.',
        ];
    }
    if (product.id === 'llavero-mario-luigi' || (product.name && (product.name.toLowerCase().includes('acrílico') || product.name.toLowerCase().includes('acrilico')))) {
        return [
            'Llavero en acrílico resistente de alta nitidez y brillo.',
            'Disponible en forma redonda, rectangular o corazón.',
            'Diseño 100% personalizado con tu foto, frase o personaje.',
            'Incluye herraje metálico reforzado listo para usar.'
        ];
    }
    if (product.id === 'llavero-one-piece-destapador' || (product.name && product.name.toLowerCase().includes('destapador'))) {
        return [
            'Llavero metálico resistente con destapador integrado.',
            'Diseño 100% personalizado full color con acabado brillante.',
            'Herraje metálico reforzado listo para usar.',
            'Material duradero de alta calidad.'
        ];
    }
    if (product.id === 'llavero-pikachu-rectangular' || (product.name && product.name.toLowerCase().includes('llavero rectangular personalizado'))) {
        return [
            'Llavero rectangular metálico de alta resistencia y durabilidad.',
            'Diseño 100% personalizado con tu foto, frase o personaje.',
            'Acabado brillante con colores vivos y máxima nitidez.',
            'Herraje metálico reforzado listo para usar.'
        ];
    }
    if (product.id === 'llavero-luffy-redondo' || (product.name && product.name.toLowerCase().includes('metálico redondo'))) {
        return [
            'Llavero redondo metálico de alta resistencia y durabilidad.',
            'Diseño 100% personalizado con tu foto, frase o personaje.',
            'Acabado brillante con colores vivos y máxima nitidez.',
            'Herraje metálico reforzado listo para usar.'
        ];
    }
    if (product.id === 'imanes-3d-16cm-personajes-coleccionables' || (product.name && product.name.toLowerCase().includes('imanes 3d'))) {
        return [
            'Imanes decorativos de 16cm a 18cm en relieve 3D de alta definición.',
            'Imanes de neodimio de alta potencia para máxima adherencia en superficies metálicas.',
            'Diseño tridimensional con efecto óptico saliendo de la pared.',
            'Material resistente con acabado a color de alta durabilidad.'
        ];
    }
    if (product.id === 'lagartija-moto-bici-3d' || (product.name && (product.name.toLowerCase().includes('lagartija') || product.name.toLowerCase().includes('tom resorte')))) {
        return [
            'Figura articulada de lagartija en impresión 3D.',
            'Accesorio de moto, no un juguete.',
            'Su mala manipulación puede afectar su funcionalidad.',
            'Material PLA resistente a vibraciones y condiciones de ruta.',
            'Diseño único, divertido y coleccionable.'
        ];
    }
    if (product.id === 'figura-3d-pantera-rosa-product' || (product.name && product.name.toLowerCase().includes('pantera rosa'))) {
        return [
            'Estatua de colección de la Pantera Rosa en impresión 3D de alta definición.',
            'Pintada a mano con su icónico color rosa y acabado satinado.',
            'Base de exhibición estable para escritorio o repisa.',
            'Empaque protector especial BreakLab.'
        ];
    }
    if (product.id === 'figura-3d-conde-patula-product' || (product.name && product.name.toLowerCase().includes('conde pátula'))) {
        return [
            'Figura coleccionable de El Conde Pátula en impresión 3D.',
            'Detalles fieles: capa morada, pajarita roja y expresión clásica.',
            'Pintado artesanal a mano con acabado duradero.',
            'Empaque seguro de colección BreakLab.'
        ];
    }
    if (product.id === 'figura-3d-estrella-fidget-product' || (product.name && product.name.toLowerCase().includes('estrella articulada'))) {
        return [
            'Juguete sensorial antiestrés fidget toy en forma de estrella articulada.',
            'Impreso en 3D en material PLA sedoso de movimiento infinito.',
            'Efecto relajante ideal para oficina, estudio o juego táctil.',
            'Resistente y liviano para llevar a cualquier lugar.'
        ];
    }
    const name = product.name.toLowerCase();
    if (name.includes('pack') && (name.includes('mug') || name.includes('taza') || name.includes('batman') || name.includes('avengers') || name.includes('friends') || name.includes('looney') || name.includes('simpson') || name.includes('one piece') || name.includes('bob') || name.includes('esponja') || name.includes('caballeros') || name.includes('seiya') || name.includes('zodiaco'))) {
        return [
            'Colección completa de mugs en cerámica premium de 11 oz.',
            'Cuidado fácil y alta durabilidad del brillo y acabado.',
        ];
    }
    if (name.includes('box') || name.includes('kit') || name.includes('estuche')) {
        return [
            'Caja de regalo decorada premium con cinta y moño.',
            'Globo metalizado y empaque especial BreakLab.'
        ];
    } else if (name.includes('mug') || name.includes('vaso') || name.includes('taza') || name.includes('tarro')) {
        return [
            'Diseño full color de alta durabilidad y nitidez.',
            'Diseño 100% personalizado.',
            'Elije el diseño que más te guste y personalizalo.',
        ];
    } else if (name.includes('pulsera') || name.includes('collar') || name.includes('miyuki') || name.includes('llavero') || name.includes('portavasos')) {
        return [
            'Materiales resistentes de excelente calidad.',
            'Impresa en PLA full color',
        ];
    } else if (name.includes('globo')) {
        return [
            'Globo gigante de látex o burbuja premium.',
            'Marcado personalizado en vinilo de alta definición.',
            'Cintas, confeti interno y base decorativa.',
            'Inflado con aire de larga duración o helio certificado.'
        ];
    } else if (name.includes('figura') || name.includes('soporte') || name.includes('3d')) {
        return [
            'Impresión de alta resolución y fidelidad de detalle.',
            'Material eco-amigable de alta resistencia.',
            'Diseño coleccionable único.'
        ];
    } else if (name.includes('amigurumi')) {
        return [
            'Tejido a mano a crochet con hilos hipoalergénicos.',
            'Relleno siliconado suave y de gran durabilidad.',
            'Detalles de alta fidelidad personalizados.',
            'Llavero o colgador opcional incluido.'
        ];
    } else if (name.includes('flor') || name.includes('rosa')) {
        return [
            'Flor preservada/eterna natural o tejida a mano.',
            'Cúpula de vidrio de alta claridad con base de madera.',
            'Instalación de luces LED micro (cálidas).',
            'Tarjeta de regalo personalizada.'
        ];
    } else if (name.includes('vino')) {
        return [
            'Botella de vino seleccionada con grabado directo en vidrio.',
            'Grabado de alta precisión inalterable en el tiempo.',
            'Copas o accesorios adicionales personalizados.',
            'Presentación en estuche de madera de lujo.'
        ];
    } else {
        return [
            'Diseño exclusivo 100% personalizado.',
            'Materiales seleccionados de primera calidad.'
        ];
    }
};

// Helper to check if a product is a pack/combo
export const PACK_UNIT_PRICE = 15900;

export const isPackProduct = (product) => {
    if (!product || product.price == null) return false;
    if (product.id === 'mugs-parejas' || product.allowUnitPurchase === false) return false;
    const id = product.id || '';
    const name = (product.name || '').toLowerCase();
    return id.startsWith('combo-') || (name.includes('pack') && !name.includes('pareja'));
};

// Helper to determine product configuration options based on name/category
export const getProductOptions = (product) => {
    if (!product || !product.name) return [];

    // Excluir productos de Navidad y figuras 3D de opciones genéricas de acabado ("Pintado a mano") y tamaños ("10cm, 15cm, 20cm")
    const nameLower = product.name.toLowerCase();
    const idLower = (product.id || '').toLowerCase();
    const isNavidad =
        product.category === 'especial-navidad' ||
        product.category === 'navidad' ||
        idLower.includes('navidad') ||
        idLower.includes('naviden') ||
        idLower.includes('pesebre') ||
        idLower.includes('grinch') ||
        idLower.includes('jengibre') ||
        idLower.includes('sueter') ||
        idLower.includes('reno') ||
        idLower.includes('santa') ||
        nameLower.includes('navid') ||
        nameLower.includes('naviden') ||
        nameLower.includes('pesebre') ||
        nameLower.includes('grinch') ||
        nameLower.includes('jengibre') ||
        nameLower.includes('suéter') ||
        nameLower.includes('sueter') ||
        nameLower.includes('reno') ||
        nameLower.includes('santa') ||
        (PRODUCTS_DB['especial-navidad'] || []).some(p => p.id === product.id);

    if (isNavidad) {
        return [];
    }

    // Para figuras e impresiones 3D van tal cual como se ven en fotos (sin opciones para elegir)
    const is3D =
        (product.category && (product.category.includes('3d') || product.category.includes('figura'))) ||
        idLower.includes('3d') ||
        idLower.includes('figura') ||
        nameLower.includes('3d') ||
        nameLower.includes('figura') ||
        nameLower.includes('soporte') ||
        nameLower.includes('coleccionable') ||
        nameLower.includes('impresión') ||
        nameLower.includes('impresion');

    if (is3D) {
        if (
            product.id === 'figuras-3d-silvestre-piolin' ||
            product.id === 'imanes-3d-16cm-personajes-coleccionables' ||
            product.id === 'llavero-3d-hello-kitty' ||
            product.id === 'llavero-3d-gta-vi'
        ) {
            return product.options || [];
        }
        return [];
    }

    if (product.options) {
        return product.options;
    }
    if (product.id === 'kit-regalo-como-entrenar-a-tu-dragon') {
        return [
            {
                name: 'personalizacion',
                label: 'Personalización:',
                choices: [
                    'Original (Cómo Entrenar a Tu Dragón)',
                    'Personalízalo con tus personajes y colores favoritos (Cotiza por WhatsApp)'
                ],
                default: 'Original (Cómo Entrenar a Tu Dragón)'
            },
            {
                name: 'theme',
                label: 'Motivo de celebración:',
                choices: ['Aniversario', 'Amor / Novios', 'Cumpleaños', 'Detalle Sorpresa'],
                default: 'Aniversario'
            }
        ];
    }

    if (product.id === 'mug-magico') {
        return [
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    }

    if (product.id === 'mug-borde-asa-dorada') {
        return [
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    }

    if (product.id === 'mug-neon') {
        return [
            {
                name: 'color',
                label: 'Colores:',
                choices: ['Amarillo Neón', 'Rosado Neón', 'Anaranjado Neón', 'Verde Neón'],
                default: 'Amarillo Neón'
            },
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    }

    if (product.id === 'mug-interior-color') {
        return [
            {
                name: 'color',
                label: 'Colores disponibles:',
                choices: ['Amarillo', 'Azul', 'Rojo', 'Verde', 'Negro'],
                default: 'Amarillo'
            },
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    }

    if (product.id === 'mug-color-interno-corazon') {
        return [
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    }

    if (product.id === 'mug-blanco') {
        return [
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    }

    if (isPackProduct(product)) {
        return [
            {
                name: 'presentacion',
                label: 'Elige cómo deseas llevarlo:',
                choices: ['Pack Completo', 'Por Unidad'],
                default: 'Pack Completo'
            }
        ];
    }

    if (
        product.id === 'tarro-mason-jar' ||
        product.id === 'vaso-frost-personalizado-mascotas' ||
        (product.name && product.name.toLowerCase().includes('vaso de vidrio opalizado')) ||
        (product.name && product.name.toLowerCase().includes('opalizado fondo color'))
    ) {
        return [
            {
                name: 'color',
                label: 'Colores de fondo disponibles:',
                choices: ['Rojo', 'Verde', 'Negro', 'Azul', 'Amarillo'],
                default: 'Rojo'
            },
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['9 oz'],
                default: '9 oz'
            }
        ];
    }

    if (product.id === 'tazas-neon-opalizadas' || (product.name && product.name.toLowerCase().includes('pocillo fondo color opalizado'))) {
        return [
            {
                name: 'color',
                label: 'Colores disponibles:',
                choices: ['Verde', 'Morado', 'Rojo', 'Amarillo', 'Rosado', 'Azul'],
                default: 'Verde'
            },
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['9 oz'],
                default: '9 oz'
            }
        ];
    }

    const name = product.name.toLowerCase();

    if (product.id === 'llavero-one-piece-destapador' || (product.name && product.name.toLowerCase().includes('destapador'))) {
        return [
            {
                name: 'forma',
                label: 'Forma del destapador:',
                choices: ['Cuadrado', 'Rectangular'],
                default: 'Cuadrado'
            }
        ];
    }

    if (name.includes('mug') || name.includes('taza') || name.includes('tarro') || name.includes('pocillo')) {
        return [
            {
                name: 'color',
                label: 'Colores de fondo disponibles:',
                choices: ['Blanco', 'Negro', 'Rosa', 'Azul', 'Amarillo', 'Verde'],
                default: 'Blanco'
            },
            {
                name: 'size',
                label: 'Tamaño:',
                choices: ['11 oz'],
                default: '11 oz'
            }
        ];
    } else if (name.includes('box') || name.includes('kit') || name.includes('estuche') || idLower.includes('box')) {
        return [
            {
                name: 'theme',
                label: 'Temática del regalo:',
                choices: ['Cumpleaños', 'Amor', 'Aniversario', 'Graduación'],
                default: 'Cumpleaños'
            }
        ];
    } else if (name.includes('pulsera') || name.includes('collar') || name.includes('miyuki') || name.includes('portavasos')) {
        return [
            {
                name: 'color',
                label: 'Tonos disponibles:',
                choices: ['Dorado', 'Plateado', 'Rosa Pastel', 'Turquesa'],
                default: 'Dorado'
            },
            {
                name: 'design',
                label: 'Diseños disponibles:',
                choices: ['Inicial', 'Corazón', 'Estrella'],
                default: 'Inicial'
            }
        ];
    } else if (name.includes('globo')) {
        return [
            {
                name: 'balloonColor',
                label: 'Colores de globo:',
                choices: ['Dorado', 'Plateado', 'Rosa Gold', 'Azul Rey'],
                default: 'Dorado'
            },
            {
                name: 'fontStyle',
                label: 'Estilo de mensaje:',
                choices: ['Elegante', 'Moderno', 'Cursiva'],
                default: 'Elegante'
            }
        ];

    } else if (name.includes('amigurumi')) {
        return [
            {
                name: 'color',
                label: 'Colores principales:',
                choices: ['Beige', 'Rosa', 'Gris', 'Café'],
                default: 'Beige'
            },
            {
                name: 'extra',
                label: 'Detalles extra:',
                choices: ['Con llavero', 'Con moño', 'Clásico'],
                default: 'Clásico'
            }
        ];
    } else if (name.includes('flor') || name.includes('rosa')) {
        return [
            {
                name: 'flowerColor',
                label: 'Color de flores:',
                choices: ['Roja', 'Rosa', 'Amarilla', 'Azul'],
                default: 'Roja'
            },
            {
                name: 'additionals',
                label: 'Adicionales:',
                choices: ['Con luces LED', 'Con tarjeta premium', 'Ninguno'],
                default: 'Ninguno'
            }
        ];
    } else if (name.includes('vino')) {
        return [
            {
                name: 'engraving',
                label: 'Tipo de grabado:',
                choices: ['Iniciales', 'Fecha especial', 'Frase corta'],
                default: 'Iniciales'
            },
            {
                name: 'woodenBox',
                label: 'Caja de madera:',
                choices: ['Sí (incluida)', 'No (estuche estándar)'],
                default: 'Sí (incluida)'
            }
        ];
    } else if (name.includes('rompecabezas') || name.includes('mouse pad') || name.includes('mousepad') || name.includes('placa') || name.includes('reloj') || name.includes('colgador')) {
        return [];
    } else {
        return [];
    }
};

export const getCategoryProducts = (categoryId) => {
    if (!categoryId || typeof categoryId !== 'string') return [];
    if (categoryId === 'especial-navidad' || categoryId === 'navidad' || categoryId === 'merry-christmas' || categoryId === 'navideno') {
        return PRODUCTS_DB['especial-navidad'] || [];
    }
    const holidaySingle = (PRODUCTS_DB['especial-navidad'] || []).find(p => p.id === categoryId);
    if (holidaySingle) {
        return [holidaySingle];
    }
    if (categoryId === 'los-mas-pedidos') {
        const candidateCategories = [
            'kit-pareja-dragon', 'box-tematicas',
            'combo-avengers', 'combo-mugs-one-piece', 'combo-batman', 'combo-friends',
            'mugs-personalizados', 'vasos-personalizados', 'rompecabezas-magneticos',
            'figuras-3d', 'llaveros-3d'
        ];
        const seen = new Set();
        const topList = [];
        for (const cat of candidateCategories) {
            const prods = getCategoryProducts(cat);
            if (prods && prods.length > 0) {
                for (const p of prods.slice(0, 2)) {
                    if (!seen.has(p.id)) {
                        seen.add(p.id);
                        topList.push(p);
                    }
                }
            }
        }
        return topList;
    }
    if (categoryId === 'boxs' || categoryId === 'box') {
        return [
            ...getCategoryProducts('kit-pareja-dragon'),
            ...getCategoryProducts('box-tematicas')
        ];
    }
    if (categoryId === 'rompecabezas') {
        return [
            ...getCategoryProducts('rompecabezas-personalizados'),
            ...getCategoryProducts('rompecabezas-magneticos'),
            ...getCategoryProducts('rompecabezas-carton'),
            ...getCategoryProducts('rompecabezas-mdf')
        ];
    }
    if (categoryId === 'rompecabezas-magneticos') {
        return [
            ...getCategoryProducts('rompecabezas-one-piece'),
            ...getCategoryProducts('rompecabezas-dragon-ball-z'),
            ...getCategoryProducts('rompecabezas-mario-bros'),
            ...getCategoryProducts('rompecabezas-caballeros-del-zodiaco'),
            ...getCategoryProducts('rompecabezas-pokemon'),
            ...getCategoryProducts('rompecabezas-sailor-moon'),
            ...getCategoryProducts('rompecabezas-yugi-oh')
        ];
    }
    if (categoryId === 'figuras-3d') {
        const seen = new Set();
        return [
            ...getCategoryProducts('figuras-3d-silvestre-piolin'),
            ...getCategoryProducts('figuras-3d-coyote-batman'),
            ...getCategoryProducts('figuras-3d-pantera-rosa'),
            ...getCategoryProducts('figuras-3d-conde-patula'),
            ...getCategoryProducts('figuras-3d-et-extraterrestre'),
            ...getCategoryProducts('figuras-3d-estrella-fidget'),
            ...getCategoryProducts('figuras-3d-coyote-correcaminos'),
            ...getCategoryProducts('figuras-3d-anime-coleccion'),
            ...getCategoryProducts('figuras-3d-mario-bros'),
            ...getCategoryProducts('figuras-3d-bowser'),
            ...getCategoryProducts('figuras-3d-gengar'),
            ...getCategoryProducts('figuras-3d-pokebola'),
            ...getCategoryProducts('figuras-3d-mewtwo'),
            ...getCategoryProducts('figuras-3d-mapache'),
            ...getCategoryProducts('figuras-3d-t-rex'),
            ...getCategoryProducts('figuras-3d-personalizadas')
        ].filter(p => {
            if (seen.has(p.id)) return false;
            seen.add(p.id);
            return true;
        });
    }
    if (categoryId === 'soportes' || categoryId === 'soportes-celulares') {
        return PRODUCTS_DB['soportes'] || [];
    }
    if (categoryId === 'combos' || categoryId === 'packs') {
        return [
            ...getCategoryProducts('kit-pareja-dragon'),
            ...getCategoryProducts('box-tematicas'),
            ...getCategoryProducts('combo-avengers'),
            ...getCategoryProducts('combo-batman'),
            ...getCategoryProducts('combo-bob-esponja'),
            ...getCategoryProducts('combo-caballeros-del-zodiaco'),
            ...getCategoryProducts('combo-friends'),
            ...getCategoryProducts('combo-looney-tunes'),
            ...getCategoryProducts('combo-los-simpson'),
            ...getCategoryProducts('combo-mugs-one-piece')
        ];
    }
    const ACCESORIOS_3D_IDS = new Set([
        'colgador-3d-huevo-frito',
        'imanes-3d-16cm-personajes-coleccionables',
        'lagartija-moto-bici-3d'
    ]);
    if (categoryId === 'accesorios-3d') {
        return (PRODUCTS_DB['variedades'] || []).filter(p => ACCESORIOS_3D_IDS.has(p.id));
    }
    if (categoryId === 'variedades') {
        return (PRODUCTS_DB['variedades'] || []).filter(p => !ACCESORIOS_3D_IDS.has(p.id));
    }
    if (categoryId === 'llaveros-sublimacion') {
        const seen = new Set();
        const mdfSublimados = (PRODUCTS_DB['llaveros'] || []).filter(p =>
            p.id === 'box-llavero-mdf-formas-variadas' || p.id === 'box-llavero-mdf-rectangular'
        );
        return [
            ...getCategoryProducts('llaveros-acrilicos-personalizados'),
            ...getCategoryProducts('llaveros-metalizados-personalizados'),
            ...mdfSublimados
        ].filter(p => {
            if (seen.has(p.id)) return false;
            seen.add(p.id);
            return true;
        });
    }
    if (categoryId === 'impresiones-3d') {
        const seen = new Set();
        return [
            ...getCategoryProducts('figuras-3d'),
            ...getCategoryProducts('llaveros-impresion-3d'),
            ...getCategoryProducts('soportes'),
            ...getCategoryProducts('accesorios-3d')
        ].filter(p => {
            if (seen.has(p.id)) return false;
            seen.add(p.id);
            return true;
        });
    }
    if (categoryId === 'sublimacion') {
        const seen = new Set();
        return [
            ...getCategoryProducts('mugs-personalizados'),
            ...getCategoryProducts('mug-color-interno-corazon'),
            ...getCategoryProducts('vasos-personalizados'),
            ...getCategoryProducts('rompecabezas'),
            ...getCategoryProducts('llaveros-sublimacion'),
            ...getCategoryProducts('variedades')
        ].filter(p => {
            if (seen.has(p.id)) return false;
            seen.add(p.id);
            return true;
        });
    }
    if (categoryId === 'llaveros-impresion-3d' || categoryId === 'llaveros-3d') {
        return PRODUCTS_DB['llaveros-3d'] || [];
    }
    if (categoryId === 'llaveros-acrilicos-personalizados' || categoryId === 'llaveros-acrilicos') {
        return PRODUCTS_DB['llaveros-acrilicos'] || [];
    }
    if (categoryId === 'llaveros-metalizados-personalizados' || categoryId === 'llaveros-metalicos') {
        return PRODUCTS_DB['llaveros-metalicos'] || [];
    }
    if (categoryId === 'llaveros') {
        const seen = new Set();
        return [
            ...getCategoryProducts('llaveros-impresion-3d'),
            ...getCategoryProducts('llaveros-acrilicos-personalizados'),
            ...getCategoryProducts('llaveros-metalizados-personalizados'),
            ...(PRODUCTS_DB['llaveros'] || [])
        ].filter(p => {
            if (seen.has(p.id)) return false;
            seen.add(p.id);
            return true;
        });
    }
    if (categoryId === 'personalizamos') {
        const seen = new Set();
        return [
            ...getCategoryProducts('mugs-personalizados'),
            ...getCategoryProducts('vasos-personalizados'),
            ...getCategoryProducts('llaveros'),
            ...getCategoryProducts('rompecabezas'),
            ...getCategoryProducts('figuras-3d'),
            ...getCategoryProducts('soportes'),
            ...getCategoryProducts('variedades')
        ].filter(p => {
            if (seen.has(p.id)) return false;
            seen.add(p.id);
            return true;
        });
    }
    const products = PRODUCTS_DB[categoryId] || [
        {
            id: `${categoryId}-special`,
            name: `Box/Producto de ${categoryId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}`,
            subtitle: 'Detalle único y especial',
            description: 'Un detalle único y personalizado',
            price: 45000,
            isNew: true,
            image: breakLabLogo,
            images: [breakLabLogo]
        }
    ];
    return products.map(p => {
        const mainImg = p.image || breakLabLogo;
        let pImages = p.images && p.images.length > 0 ? [...p.images] : [mainImg];
        return {
            ...p,
            image: mainImg,
            images: pImages,
            subtitle: p.subtitle || 'Detalle único y especial'
        };
    });
};

export const getProductById = (productId) => {
    if (!productId || typeof productId !== 'string') {
        return null;
    }
    if (productId === 'combo-caballeros-del-zodiaco-saint-seiya-caballeros-zodiaco-grupo') {
        productId = 'combo-caballeros-del-zodiaco-completo';
    }
    if (productId === 'rompecabezas-magnetico-one-piece-luffy') {
        productId = 'rompecabezas-one-piece';
    }
    if (productId === 'rompecabezas-mario-personalizado-magnetico') {
        productId = 'rompecabezas-super-mario';
    }
    for (const category in PRODUCTS_DB) {
        const product = PRODUCTS_DB[category].find(p => p.id === productId);
        if (product) {
            const mainImg = product.image || breakLabLogo;
            let pImages = product.images && product.images.length > 0 ? [...product.images] : [mainImg];
            return {
                ...product,
                image: mainImg,
                images: pImages,
                subtitle: product.subtitle || 'Detalle único y especial'
            };
        }
    }
    // Fallback if dynamically generated
    return {
        id: productId,
        name: productId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        subtitle: 'Detalle único y especial',
        description: 'Personalizado y creado con amor',
        price: 45000,
        isNew: false,
        image: breakLabLogo,
        images: [breakLabLogo]
    };
};
