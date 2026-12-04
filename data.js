// --- DATOS DE PROMOCIONES --- 
const promotions = [
  {
    "id": "kenua-venta-nocturna",
    "categoryKey": "kenua-departamentos",
    "categoryName": "Kenúa Departamentos",
    "title": "Venta Nocturna - Kenúa Departamentos",
    "subtitle": "¡Cierra el año estrenando oportunidades!",
    "image": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796410460/promocion-kenua-vertical.png",
    "benefit": "Descuento desde $578,000 MXN",
    "tag": "Venta Nocturna",
    "targetDate": "2026-12-31T23:59:59",
    "highlights": [
      "Descuento desde $578,000 MXN sobre el precio de venta",
      "Últimas unidades disponibles",
      "Válido solo para departamentos de la Torre 1 y 2",
      "Sujeto a disponibilidad y restricciones"
    ],
    "terms": "Válido del 1 al 31 de diciembre de 2026. Válido solo para departamentos de la Torre 1 y 2. Aplican restricciones. Imágenes ilustrativas. Orve Inmobiliaria.",
    "validity": "1 - 31 Diciembre 2026"
  },
  {
    "id": "tulum-ha-descuento",
    "categoryKey": "tulum-ha",
    "categoryName": "Tulum Ha Comunidad Natural",
    "title": "Descuento Especial - Tulum Ha",
    "subtitle": "Comunidad Natural con últimas unidades disponibles.",
    "image": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796410461/promocion-tulum-ha.png",
    "benefit": "Descuento desde $143,298 MXN",
    "tag": "Descuento Directo",
    "targetDate": "2026-12-31T23:59:59",
    "highlights": [
      "Descuento desde $143,298 MXN sobre el valor de la unidad",
      "Últimas unidades disponibles",
      "Entorno de comunidad natural",
      "Sujeto a disponibilidad y restricciones"
    ],
    "terms": "Válido del 1 al 31 de diciembre de 2026. Aplican restricciones. Imágenes ilustrativas. Orve Inmobiliaria.",
    "validity": "1 - 31 Diciembre 2026"
  },
  {
    "id": "ukana-merida-descuento",
    "categoryKey": "ukana-merida",
    "categoryName": "Ukana Mérida",
    "title": "6% de Descuento - Ukana Mérida",
    "subtitle": "Invierte en un espacio propio y dale forma a tus próximos sueños.",
    "image": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796410462/promocion-ukana-merida.png",
    "benefit": "6% de descuento sobre el valor de la unidad",
    "tag": "6% de Descuento",
    "targetDate": "2026-12-31T23:59:59",
    "highlights": [
      "6% de descuento sobre el valor de la unidad",
      "Últimas unidades disponibles",
      "Válido solo para Torre 1",
      "Sujeto a disponibilidad y restricciones"
    ],
    "terms": "Válido del 1 al 31 de diciembre de 2026. Válido solo para Torre 1. Aplican restricciones. Imágenes ilustrativas. Orve Inmobiliaria.",
    "validity": "1 - 31 Diciembre 2026"
  },
  {
    "id": "ukana-playa-del-carmen-descuento",
    "categoryKey": "ukana-playa-del-carmen",
    "categoryName": "Ukana Playa del Carmen",
    "title": "Descuento Especial - Ukana Playa del Carmen",
    "subtitle": "Estrena departamento este 2027 con entrega inmediata.",
    "image": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796410463/promocion-ukana-playa-del-carmen.png",
    "benefit": "Descuento de $325,282 MXN",
    "tag": "Entrega Inmediata",
    "targetDate": "2026-12-31T23:59:59",
    "highlights": [
      "$325,282 MXN de descuento sobre el valor de la unidad",
      "Entrega inmediata",
      "Ubicación en Playa del Carmen",
      "Sujeto a disponibilidad y restricciones"
    ],
    "terms": "Válido del 1 al 31 de diciembre de 2026. Aplican restricciones. Imágenes ilustrativas. Orve Inmobiliaria.",
    "validity": "1 - 31 Diciembre 2026"
  },
  {
    "id": "xook-living-temozon-norte",
    "categoryKey": "xook-living",
    "categoryName": "Xo'ok Living",
    "title": "Mensualidad y Descuento - Xo'ok Living",
    "subtitle": "Un nuevo año merece un nuevo comienzo. Construye tu futuro en Temozón Norte.",
    "image": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796410465/promocion-xook-terrenos.png",
    "benefit": "Mensualidad desde $7,711 MXN y 30% de descuento",
    "tag": "30% Descuento Saldos Insolutos",
    "targetDate": "2026-12-31T23:59:59",
    "highlights": [
      "Mensualidad desde $7,711 MXN",
      "30% de descuento sobre saldos insolutos al finalizar los 40 meses sin intereses",
      "Ubicado en Temozón Norte, Mérida, Yucatán",
      "Válido solo para cotizaciones de 180 meses"
    ],
    "terms": "Válido del 1ro al 31 de diciembre 2026. Válido solo para cotizaciones de 180 meses. No aplica con otras promociones o descuentos. Aplican términos y condiciones. Imágenes ilustrativas. Orve Inmobiliaria.",
    "validity": "1 - 31 Diciembre 2026"
  }
];

// --- DATOS DE DESARROLLOS --- 
const developments = [     
    {         
        id: "ccm",         
        title: "Ciudad Central Mérida",         
        category: ["Terrenos Residenciales","Viviendas"],         
        categoryLabel: ["Terrenos Residenciales","Viviendas"],         
        location: "Tixkokob, Yucatán",         
        size: "A partir de 133 m²",         
        price: "$678,300 MXN",
        imagePath: "/plusvatan/CCM",
        media: [             
            { type: 'video', url: 'https://www.youtube.com/embed/Tu_Mv-QHIUs' },             
            { type: 'video', url: 'https://www.youtube.com/embed/pv2hGwE_UKA' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794001175/ACCESO_NORTE_1.jpg' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1792998539/CCM_General.jpg' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1792998325/06.jpg' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1792998324/01_Fachada.jpg' }         
        ],         
        badge: "Preventa",         
        payments: ["Recursos propios", "A pagos", "Crédito bancario"],         
        description: "Terrenos residenciales y townhouses a minutos de Mérida, Yucatán, dentro de una comunidad planeada con amenidades de primer nivel. Una opción para vivir, invertir y construir patrimonio en una zona estratégica de la ciudad.",         
        lots: [             
            {                 
                "id": "lote-133-m2-ccm",
                "title": "Lote 133 M²", 
                "imagePath": "/plusvatan/CCM/Catálogo/Lotes/Lote 133 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794036175/Lote-133-M2-CCM.png",                 
                "dimensions": {                   
                    "total_area": "133 m²",                   
                    "front": "7 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$678,300 MXN",   
                },                 
                "financing": {                   
                    "reservation": "$1,000 MXN",                   
                    "down_payment": "$81,396 MXN (12%)",                   
                    "payment_methods": [ 
                        "Recursos propios",
                        "De contado",
                        "A pagos"
                  ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $3,316 MXN"
                ],
                /*photographs: [],*/
                "video_url": "https://www.youtube.com/embed/LjqOJavyzJc"             
            },             
            {                 
                "id": "lote-irregular-247-29-m2-ccm",
                "title": "Lote Irregular 247.29 M²",        
                "imagePath": "/plusvatan/CCM/Catálogo/Lotes/Lote 247.29 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794001393/Lote-247.29-M2-CCM.png",                 
                "dimensions": {                   
                    "total_area": "247.29 M²",                   
                    "front": "7 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,261,179 MXN"
                },                 
                "financing": {                   
                    "reservation": "$1,000 MXN",                   
                    "down_payment": "$151,341.48  MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"
                  ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $6,165 MXN",
                    "Terreno Irregular"
                ]             
            },             
            {                 
                "id": "lote-irregular-304-3-m2-ccm",
                "title": "Lote Irregular 304.3 M²",         
                "imagePath": "/plusvatan/CCM/Catálogo/Lotes/Lote 304.3 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794001441/Lote-304.3-M2-CCM.png",                 
                "dimensions": {                   
                    "total_area": "304.3 M²",                   
                    "front": "7 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,551,930 MXN"                 
                },                 
                "financing": {                   
                    "reservation": "$1,000 MXN",                   
                    "down_payment": "$186,231.60 MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"   ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $7,587 MXN",
                    "Terreno Irregular"
                    
                ]
            }         
        ],
        homes: [             
            {                 
                "id": "townhouse-ccm",
                "title": "Townhouse",     
                "imagePath": "/plusvatan/CCM/Catálogo/Viviendas/Townhouse",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794294943/Townhouse-CCM.jpg",            
                "dimensions": {   
                    
                    "built_area" : "120 m²",
                    
                    "total_area": "133 m²",                   
                    "front": "7 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$2,600,524.80 MXN"                 
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "260,052.48 MXN (10%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "Crédito bancario"                   ],
                    "delivery": "Inmediata"
                },                 
                "description": [      
                    "3 Recámaras",
                    "3 Baños completos",
                    "Cocina equipada",
                    "Sala - comedor", 
                    "Área de lavado",
                    "Jardín"  
                ],
                photographs: [
                  {
                    "display_name": "Fachada",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1792998324/01_Fachada.jpg"
                  },
                  {
                    "display_name": "Habitación Planta Baja",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796053417/02_Habitaci%C3%B3n_Planta_Baja.jpg"
                  },
                  {
                    "display_name": "Sala / Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796053416/03_Sala-Comedor.jpg"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796053417/04_Ba%C3%B1o.jpg"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796053417/05_Cocina.jpg"
                  },
                  {
                    "display_name": "Habitación planta alta",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796053417/06_Habitaci%C3%B3n_planta_alta.jpg"
                  }
                ],
                "video_url": "https://www.youtube.com/embed/Je3SkMNYmQY"             
            },             
            {                 
                "id": "vivienda-par-uno-ccm",
                "title": "Vivienda Par Uno",
                "imagePath": "/plusvatan/CCM/Catálogo/Viviendas/Par Uno",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795114497/Vivienda_Par_Uno_CCM.png.png",                 
                "dimensions": {   
                    
                    "built_area" : "143.53 m2",
                    
                    "total_area": "152 m²",                   
                    "front": "8 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$3,081,443 MXN",                   
                    "discount": "3%",                   
                    "final_price": "$2,989,000 MXN"                 
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "$616,289 MXN (20%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos",
                        "Crédito bancario"                   ],
                    "delivery": "Noviembre 2028"
                },                 
                "description": [      "2 Recámaras con closet",
                    "2 Baños ½",
                    "Sala/Comedor",
                    "Cocina",
                    "Área de lavado",
                    "Cochera",
                    "Jardín"
                    
                ],
                renders: [
                  {
                    "display_name": "Fachada",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271364/ccm-par-uno-fachada.png"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271366/ccm-par-uno-cocina.png"
                  },
                  {
                    "display_name": "Cocina 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271367/ccm-par-uno-cocina-2.png"
                  },
                  {
                    "display_name": "Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271606/ccm-par-uno-sala-comedor.png"
                  },
                  {
                    "display_name": "Sala - Comedor Render 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271609/ccm-par-uno-sala-comedor-render-2.png"
                  },
                  {
                    "display_name": "Medio Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271367/ccm-par-uno-medio-bano.png"
                  },
                  {
                    "display_name": "Área De Jardín",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271369/ccm-par-uno-area-de-jardin.png"
                  },
                  {
                    "display_name": "Recámara 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271370/ccm-par-uno-recamara-1.png"
                  },
                  {
                    "display_name": "Baño 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271371/ccm-par-uno-bano-1.png"
                  },
                  {
                    "display_name": "Recámara 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271373/ccm-par-uno-recamara-2.png"
                  },
                  {
                    "display_name": "Baño 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796271373/ccm-par-uno-bano-2.png"
                  }
],
                "video_url": "https://www.youtube.com/embed/LTKgafSL0mU" 
            }
        ],  
        amenities: [             
            "Casa Club",             
            "Piscinas",             
            "Terrazas",             
            "Espacios sociales",             
            "Parque Urbano",             
            "Áreas verdes",             
            "Conectividad peatonal",             
            "Espacios para eventos",             
            "Campo de Golf",             
            "Canchas deportivas",             
            "Ciclovías / Bikepark",             
            "Áreas de juegos infantiles",             
            "Zonas de lectura",             
            "Espacios culturales",             
            "Club de Playa exclusivo"         
        ],         
        infrastructure: [             
            "Calles pavimentadas y banquetas amplias",             
            "Iluminación LED en vialidades y áreas comunes",             
            "Servicios subterráneos",             
            "Acceso controlado y vigilancia 24/7",             
            "Área de food trucks",             
            "Estacionamientos"         
        ],         
        strategicLocation: [             
            "A minutos de centros comerciales, hospitales y universidades",             
            "Conectado al periférico para moverte fácilmente por toda la ciudad",             
            "Cercano a zonas de crecimiento y desarrollo urbano",             
            "Acceso rápido a servicios, entretenimiento y cultura"         
        ],         
        mapUrl: "https://maps.google.com/maps?q=Ciudad%20Central%2C%20M%C3%A9rida%2C%20Yucat%C3%A1n&t=&z=10&ie=UTF8&iwloc=&output=embed"     
    },     
    {         
        id: "ccp",         
        title: "Ciudad Central Progreso",         
        category: "Terrenos Residenciales",         
        categoryLabel: "Terrenos Residenciales",         
        location: "Progreso, Yucatán",         
        size: "A partir de 133 m²",         
        price: "$632,282 MXN",
        imagePath: "/plusvatan/CCP",
        media: [             
            { type: 'video', url: 'https://www.youtube.com/embed/rQFU3isW9b4' },             
            { type: 'video', url: 'https://www.youtube.com/embed/pv2hGwE_UKA' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794002660/ciudad-central-progreso-terrenos-residenciales-en-yucatan-1536x864.jpg' }         
        ],         
        badge: "Preventa",         
        payments: ["Recursos propios", "A pagos", "Crédito bancario"],         
        description: "Terrenos residenciales cerca del mar en Progreso, Yucatán, dentro de un desarrollo de gran escala con amenidades y espacios recreativos. Ideal para quienes buscan inversión inmobiliaria con conexión a Mérida y la costa Yucateca.",         
        lots: [             
            {                 
                "id": "lote-133-m2-ccp",
                "title": "Lote 133 M²",   
                "imagePath": "/plusvatan/CCP/Catálogo/Lotes/Lote 133 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794001335/Lote-133-M2-CCP.png",                 
                "dimensions": {                   
                    "total_area": "133 m²",                   
                    "front": "7 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$632,282 MXN"               
                },                 
                "financing": {                   
                    "reservation": "$1,000 MXN",                   
                    "down_payment": "$75,873.84  MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"
                     ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $3,091 MXN"                 ]
            },             
            {                 
                "id": "lote-irregular-250-75-m2-ccp",
                "title": "Lote Irregular 250.75 M²",        
                "imagePath": "/plusvatan/CCP/Catálogo/Lotes/Lote 250.75 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794002804/Lote-250.75-M2-CCP.webp",                 
                "dimensions": {                   
                    "total_area": "250.75 M²",                   
                    "front": "14 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,192,065 MXN"
                },                 
                "financing": {                   
                    "reservation": "$1,000 MXN",                   
                    "down_payment": "$143,047.86 MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"
                    ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $5,827 MXN",
                    "Terreno Irregular"]             
            },             
            {                 
                "id": "lote-irregular-299-84-m2-ccp",
                "title": "Lote Irregular 299.84 M²",            
                "imagePath": "/plusvatan/CCP/Catálogo/Lotes/Lote 299.84 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794002855/Lote-299.84-M2-CCP.webp",                 
                "dimensions": {                   
                    "total_area": "299.84 M²",                   
                    "front": "17.37 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,425,439 MXN"                 
                },                 
                "financing": {                   
                    "reservation": "$1,000 MXN",                   
                    "down_payment": "$ 171,052.72 MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"       
                    ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $6,968 MXN",
                    "Terreno Irregular"]
            }         
        ],         
        amenities: [             
            "Club de playa",             
            "Área de camastros",             
            "Pool bar",             
            "Rooftop",             
            "Canales de agua",             
            "Lago con muelle",             
            "Ojos de agua",             
            "Kayaks",             
            "Ciclovías",             
            "Canchas deportivas",             
            "Espacios recreativos",             
            "Zonas deportivas"         ],         
        infrastructure: [             
            "Calles pavimentadas y banquetas amplias",             
            "Iluminación LED en vialidades y áreas comunes",             
            "Servicios subterráneos para una estética limpia y funcional",             
            "Acceso controlado y vigilancia 24/7"         ],         
        strategicLocation: [             
            "Playa de Progreso, galardonada como Blue Flag (14 km)",             
            "Mérida (19 km)",             
            "Chicxulub puerto (Lugar donde cayó el meteorito)",             
            "Museo del meteorito",             
            "Universidades"         ],         
        mapUrl: "https://maps.google.com/maps?q=Ciudad%20Central%20Progreso%2C%20Para%C3%ADso%2C%20Yucat%C3%A1n&t=&z=10&ie=UTF8&iwloc=A&output=embed"     },     
    {         
        id: "xook",         
        title: "XO'OK",         
        category: ["Terrenos residenciales", "Departamentos"],         
        categoryLabel: ["Terrenos residenciales", "Departamentos"],         
        location: "Temozón Norte, Mérida, Yucatán",         
        size: "A partir de 133 m²",         
        price: "$1,577,380 MXN",
        imagePath: "/plusvatan/Xook",
        media: [             
            { type: 'video', url: 'https://www.youtube.com/embed/0OVXY2eSCb4' },             
            { type: 'video', url: 'https://www.youtube.com/embed/pv2hGwE_UKA' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1793041033/XOOK-T1-y-2-1536x672.webp' }         
        ],         
        badge: "Preventa",         
        payments: ["Recursos propios", "A pagos", "Crédito bancario"],         
        description: "Departamentos y terrenos residenciales en Temozón Norte, Mérida. Un proyecto contemporáneo con áreas verdes y opciones flexibles para invertir en una de las zonas de expansión de la ciudad.",         
        lots: [             
            {                 
                "id": "lote-133-m2-xook",
                "title": "Lote 133 M²", 
                "imagePath": "/plusvatan/Xook/Catálogo/Lotes/Lote 133 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794518456/Lote_133_M2_Xook.jpg",                 
                "dimensions": {                   
                    "total_area": "133 m²",                   
                    "front": "7 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,577,380 MXN"
                },                 
                "financing": {                   
                    "reservation": "$5,000 MXN",                   
                    "down_payment": "$189,285.60 MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"
                    ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $7,711 MXN"
                ]
            },
            {                 
                "id": "lote-152-m2-xook",
                "title": "Lote 152 M²", 
                "imagePath": "/plusvatan/Xook/Catálogo/Lotes/Lote 152 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794518536/Lote_152_M2_Xook.jpg",                 
                "dimensions": {                   
                    "total_area": "152 m²",                   
                    "front": "8 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,802,720 MXN"
                },                 
                "financing": {                   
                    "reservation": "$5,000 MXN",                   
                    "down_payment": "$216,326.40 MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"
                    ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $8,813 MXN"
                ]
            },
            {                 
                "id": "lote-215-33-m2-xook",
                "title": "Lote 215.33 M²",
                "imagePath": "/plusvatan/Xook/Catálogo/Lotes/Lote +152 M²",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794518628/Lote_%2B152_M2_Xook.jpg",                 
                "dimensions": {                   
                    "total_area": "215.33 m²",                   
                    "front": "11.79 M",                   
                    "depth": "19 M"                 
                },                 
                "price": {                   
                    "list_price": "$2,553,813.80 MXN"
                },                 
                "financing": {                   
                    "reservation": "$5,000 MXN",                   
                    "down_payment": "$306,457.66 MXN (12%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "A pagos"
                    ],
                    "delivery": "5 años"
                },                 
                "description": [                   
                    "Mensualidades desde $12,485 MXN"
                ]
            }
        ],
        apartments: [
            {                 
                "id": "departamento-modelo-b-xook",
                "title": "Departamento Modelo B",           
                "imagePath": "/plusvatan/Xook/Catálogo/Departamentos/Modelo B",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794510131/Departamento_Modelo_B_Xook.jpg",                 
                "dimensions": {                   
                    "total_area": "62.15 m²",                   
                    "front": "6.7 M",                   
                    "depth": "9.2 M"                 
                },                 
                "price": {                   
                    "list_price": "$2,940,938 MXN"
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "$735,234.50 MXN (25%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "Crédito bancario",
                        "Enganche diferible hasta 36 mensualidades"
                    ],
                    "delivery": "Septiembre 2028"
                },                 
                "description": [
                    "2 recámaras",
                    "2 baños",
                    "1 cajón de estacionamiento asignado",
                    "Áreas incluidas: sala, cocina y comedor",
                    "Altura interior de 2.60 m",
                    "Sin ventilación cruzada",
                    "Preparaciones para aire acondicionado en habitaciones y sala",
                    "Preparaciones para ventiladores en sala, comedor y recámaras",
                    "Pisos cerámicos 60 x 60",
                    "Cocina integral con granito y gavetas inferiores",
                    "Parrilla eléctrica de 4 quemadores",
                    "Puertas de madera",
                    "Cancelería de aluminio y cancel fijo de cristal templado",
                    "Mármol en baño, inodoro, lavabo, tarja y grifería",
                    "Clósets semivestidos",
                    "Calentador eléctrico incluido (proyecto 100% eléctrico, sin gas)",
                    "No incluye mobiliario (las imágenes son ilustrativas y no incluyen muebles)",
                    "Incluye fideicomiso",
                    "Contrato de promesa de compraventa firmada por TRATO",
                    "Se aceptan mascotas"
                ],
                renders: [
                  {
                    "display_name": "Sala - Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796276446/xook-modelo-b-sala-comedor-cocina.png"
                  },
                  {
                    "display_name": "Comedor - Sala",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796276447/xook-modelo-b-comedor-sala.png"
                  },
                  {
                    "display_name": "Recámara 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796276448/xook-modelo-b-recamara-1.png"
                  },
                  {
                    "display_name": "Recámara 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796276675/xook-modelo-b-recamara-2.png"
                  }
                ]
            }
        ],
        amenities: [             
            "Parque central",             
            "Terrazas",             
            "Jardines",             
            "Área de niños",             
            "Casa Club",             
            "Pet Park",             
            "4 privados",             
            "Albercas",             
            "Albercas naturales",             
            "Recepción",             
            "Spa",             
            "Bares Privados"         ],         
        infrastructure: [             
            "Caseta de acceso (cuatro carriles de entrada y tres carriles de salida)",             
            "Agua potable",             
            "Suministro eléctrico baja tensión",             
            "Sistema de tratamiento de aguas residuales por medio de planta de tratamiento de aguas residuales",             
            "Alumbrado público en postes",             
            "Calles de Concreto Hidráulico",             
            "Barda perimetral en el desarrollo",             
            "Pozos pluviales"         ],         
        strategicLocation: [             
            "Temozón Norte, Mérida, Yucatán",             
            "Anáhuac Mayab: 11.2 km / 18 min",             
            "Universidad Marista: 5.8 km / 10 min",             
            "UVM: 6.8 km / 11 min",             
            "La Isla Mérida: 3.3 km / 7 min",             
            "Hospital Faro del Mayab: 4.7 km / 9 min",             
            "Galerías Mérida: 8.1 km / 15 min",             
            "Progreso: 32.2 km / 32 min",             
            "Centro de Mérida: 5 km / 6 min"         ],         
        mapUrl: "https://maps.google.com/maps?q=XO%27OK%2C%20Temoz%C3%B3n%20Norte%2C%20M%C3%A9rida%2C%20Yucat%C3%A1n&t=&z=10&ie=UTF8&iwloc=A&output=embed"     
    },     
    /*{         
        id: "nuva-II",         
        title: "Nuva II",         
        category: "Departamentos",         
        categoryLabel: "Departamentos",         
        location: "San Antonio Cucul, Mérida, Yucatán",         
        size: "68 m² (1 recámara)",         
        price: "$3,060,000.00 MXN",         
        media: [             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1793046400/18.218.77.79-nuva-ii-nuva-ii-mesa-de-trabajo-1-06-1536x1063.jpg' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1793046400/18.218.77.79-nuva-ii-nuva-ii-mesa-de-trabajo-1-02-1-1536x1063.jpg' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1793046401/18.218.77.79-nuva-ii-nuva-ii-mesa-de-trabajo-1-01-1536x1063.jpg' }         
        ],         
        badge: "Entrega Inmediata",         
        payments: ["Recursos propios", "Crédito bancario"],         
        description: "NUVA II es un desarrollo residencial ubicado en una de las zonas con mayor crecimiento de Mérida. Con arquitectura contemporánea y espacios funcionales pensados para el estilo de vida moderno, NUVA II se consolidó como una excelente opción de inversión.",
       apartments: [
            {    
                "id": "departamento-11B-green-loft-nuva-ii",
                "title": "Departamento 11B (Green Loft)",                 
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794522213/Departamento_11B_Green_Loft_Nuva_II.jpg",                 
                "dimensions": {                   
                    "total_area": "68 m²",                   
                    "front": "7.79 M",                   
                    "depth": "11.6 M"                 
                },                 
                "price": {                   
                    "list_price": "$3,060,000 MXN"
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "$612,000 MXN (20%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "Crédito bancario"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [
                    "1 recámara",
                    "1 baño ½",
                    "Balcón privado",
                    "1 cajón de estacionamiento",
                    "Altura efectiva de 2.70 m",
                    "Orientación norte-sur",
                    "Mobiliario incluido - Cocina: refrigerador, microondas, parrilla eléctrica y carpintería en alacena y bajo barra",
                    "Mobiliario incluido - Comedor: Para 4 personas",
                    "Mobiliario incluido - Sala: sofá cama, mesa de centro, mueble para TV de 50\", aire acondicionado, ventilador y persianas",
                    "Mobiliario incluido - Recámara: colchón, base y cabecera Queen, buró, mueble para TV, clóset semivestido y aire acondicionado",
                    "Mobiliario incluido - Baño: fijo de cristal templado",
                    "Mascotas domésticas permitidas, apegadas al reglamento"
                ],
               "video_url": "https://www.youtube.com/embed/uXrQul-NfIM"  
            }
        ],
        amenities: [             
            "Roof Top",             
            "Estacionamiento",             
            "Seguridad 24/7",             
            "Locales comerciales / con servicios",             
            "Circulación vertical",             
            "Cuarto de basura"         ],         
        infrastructure: [             
            "Acceso vehicular restringido con portón eléctrico",             
            "Mantenimiento de áreas comunes y jardines",             
            "Acabados y pisos de alta calidad",             
            "Iluminación indirecta",             
            "Interfón",             
            "Llaves monomando y regaderas"         ],         
        strategicLocation: [             
            "Desarrollo ubicado dentro del Periférico",             
            "Cerca de plazas comerciales (City Center, The Harbor, La Isla, Altabrisa, Galerías, etc.)",             
            "Cerca de servicios de salud (Hospital El Faro, Star Médica, Hospital de Alta Especialidad, etc.)",             
            "Cerca de restaurantes, bancos, escuelas, universidades, gasolineras y gimnasios"         ],         
        mapUrl: "https://maps.google.com/maps?q=NUVA%20II%2C%20San%20Antonio%20Cucul%2C%20M%C3%A9rida%2C%20Yucat%C3%A1n&t=&z=12&ie=UTF8&iwloc=A&output=embed"   
    },*/     
    {         
        id: "ukana-merida",         
        title: "Ukana Mérida",         
        category: "Departamentos",         
        categoryLabel: "Departamentos",         
        location: "Cholul, Mérida, Yucatán",         
        size: "A partir de 40.05 m²",         
        price: "$1,802,250 MXN", 
        imagePath: "/plusvatan/Ukana Mérida",
        media: [
            { type: 'video', url: 'https://www.youtube.com/embed/aIRcGwR2t7w'
            },            
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794251546/Torre_1-2.jpg' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794251526/Torre_1-1.png' }         
        ],         
        badge: "Preventa / Entrega Inmediata",         
        payments: ["Recursos propios", "Crédito bancario"
        ],         
        description: "Departamentos en la zona norte de Mérida con amenidades, áreas verdes y diseño moderno. Una alternativa residencial para quienes buscan invertir en una zona con crecimiento urbano.",         
        apartments: [             
            {                 
                "id": "departamento-modelo-a-ukana-merida",
                "title": "Departamento Modelo A",           
                "imagePath": "/plusvatan/Ukana Mérida/Catálogo/Departamentos/Modelo A",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794555937/Departamento_Modelo_A_4214_Ukana_Merida.png",                 
                "dimensions": {                   
                    "total_area": "40.05 m²",                   
                    "front": "4.15 M",                   
                    "depth": "9.65 M"                 
                },                 
                "price": {                   
                    "list_price": "$1,802,250 MXN"           
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "$360,450 MXN (20%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario" 
                    ],
                    "delivery": "Agosto 2028"
                },                 
                "description": [
                    "1 recámara",
                    "1 baño",
                    "Cocina integral",
                    "Sala",
                    "Comedor",
                    "Clóset de servicio",
                    "1 cajón estacionamiento",
                    "Altura interior de 2.70 m",
                    "Cocina con mesetas de granito y parrilla, calentador y parrilla eléctricos, sistema 100% eléctrico",
                    "Preparaciones para aire acondicionado en habitaciones y sala, y ventiladores en sala, comedor y habitaciones",
                    "Medidor de luz propio por unidad",
                    "Sin ventilación cruzada"
                ],
                renders: [
                  {
                    "display_name": "Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796280329/ukana-merida-modelo-a-sala-comedor.jpg"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796280330/ukana-merida-modelo-a-recamara.jpg"
                  }
                ],
            },             
            {                 
                "id": "departamento-modelo-b2-ukana-merida",
                "title": "Departamento Modelo B2",          
                "imagePath": "/plusvatan/Ukana Mérida/Catálogo/Departamentos/Modelo B2",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794556007/Departamento_B2_3306_Ukana_Merida.png",                 
                "dimensions": {                   
                    "total_area": "57.85 m²",                   
                    "front": "4.15 M",                   
                    "depth": "14.55 M"                 
                },                 
                "price": {                   
                    "list_price": "$2,653,250 MXN"           
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "$530,650 MXN (20%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",
                        "Crédito bancario"                   ],
                    "delivery": "Agosto 2028"
                },                 
                "description": [      
                    "2 recámaras",
                    "2 baños", 
                    "Cocina", 
                    "Sala", 
                    "Comedor",
                    "1 cajón de estacionamiento",
                    "Sistema 100% eléctrico, sin gas",
                    "Calentador y parrilla eléctricos",
                    "Preparaciones para aire acondicionado en habitaciones y sala",
                    "Preparaciones para ventiladores en sala, comedor y habitaciones",
                    "Mesetas de granito en cocina",
                    "Mesetas de mármol travertino en baños",
                    "Altura interior: 2.70 m"
                ],
                renders: [
                  {
                    "display_name": "Sala - Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796280573/ukana-merida-modelo-b2-sala-comedor-cocina.jpg"
                  },
                  {
                    "display_name": "Sala",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796280574/ukana-merida-modelo-b2-sala.jpg"
                  },
                  {
                    "display_name": "Recámara 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796280575/ukana-merida-modelo-b2-recamara-1.jpg"
                  },
                  {
                    "display_name": "Recámara 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796280576/ukana-merida-modelo-b2-recamara-2.jpg"
                  }
                ]
            },             
            {                 
                "id": "departamento-modelo-c-ukana-merida",
                "title": "Departamento Modelo C",           
                "imagePath": "/plusvatan/Ukana Mérida/Catálogo/Departamentos/Modelo C",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794556057/Departamento_C_1301_Ukana_Merida.png",                 
                "dimensions": {                   
                    "total_area": "104.63 m²",                   
                    "front": "5.30 M",                   
                    "depth": "12.15 M"                 
                },                 
                "price": {                   
                    "list_price": "$4,708,350 MXN"                 
                },                 
                "financing": {                   
                    "reservation": "$10,000 MXN",                   
                    "down_payment": "$941,670 MXN (20%)",                   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario"                   ],
                    "delivery": "Inmediata"
                },                 
                "description": [      
                    "2 recámaras",
                    "2 baños ½", 
                    "Cocina", 
                    "Sala", 
                    "Comedor",
                    "1 cajón de estacionamiento",
                    "Sistema 100% eléctrico, sin gas",
                    "Calentador y parrilla eléctricos",
                    "Preparaciones para aire acondicionado en habitaciones y sala",
                    "Preparaciones para ventiladores en sala, comedor y habitaciones",
                    "Mesetas de granito en cocina",
                    "Mesetas de mármol travertino en baños",
                    "Altura interior: 2.70 m"
                ],
                photographs: [
                  {
                    "display_name": "Sala - Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279385/ukana-merida-modelo-c-sala-comedor-cocina.jpg"
                  },
                  {
                    "display_name": "Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279387/ukana-merida-modelo-c-comedor-cocina.jpg"
                  },
                  {
                    "display_name": "Lavabo",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279389/ukana-merida-modelo-c-lavabo.jpg"
                  },
                  {
                    "display_name": "Medio Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279392/ukana-merida-modelo-c-medio-bano.jpg"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279394/ukana-merida-modelo-c-cocina.jpg"
                  },
                  {
                    "display_name": "Cocina Con Barra Desayunadora",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279396/ukana-merida-modelo-c-cocina-con-barra-desayunadora.jpg"
                  },
                  {
                    "display_name": "Clóset De Servicio",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279399/ukana-merida-modelo-c-closet-de-servicio.jpg"
                  },
                  {
                    "display_name": "Recámara 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279402/ukana-merida-modelo-c-recamara-1.jpg"
                  },
                  {
                    "display_name": "Baño 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279405/ukana-merida-modelo-c-bano-1.jpg"
                  },
                  {
                    "display_name": "Closet 1",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279408/ukana-merida-modelo-c-closet-1.jpg"
                  },
                  {
                    "display_name": "Baño 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279413/ukana-merida-modelo-c-bano-2.jpg"
                  },
                  {
                    "display_name": "Recámara 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279417/ukana-merida-modelo-c-recamara-2.jpg"
                  },
                  {
                    "display_name": "Escalera",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279420/ukana-merida-modelo-c-escalera.jpg"
                  },
                  {
                    "display_name": "Closet 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279422/ukana-merida-modelo-c-closet-2.jpg"
                  },
                  {
                    "display_name": "Baño 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279425/ukana-merida-modelo-c-bano-2.jpg"
                  },
                  {
                    "display_name": "Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279428/ukana-merida-modelo-c-closet-2-1.jpg"
                  },
                  {
                    "display_name": "Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796279431/ukana-merida-modelo-c-closet-2-2.jpg"
                  }
                ],
                "video_url": "https://www.youtube.com/embed/Tx6rJ1o-7_U"             
            }         
        ],                 
        amenities: [
            "Casa Club en 3 niveles",
            "Pet Park",
            "Rooftop Bar",
            "Club de Playa ORVE"
        ],
        infrastructure: [
            "Caseta de acceso principal",
            "Acceso controlado",
            "Seguridad 24/7"
        ],
        strategicLocation: [
            "Cercanía a plazas comerciales: La Isla Mérida y City Center",
            "Cercanía a clubes deportivos: Sports World",
            "Cercanía a hospitales: Hospital del Mayab y Hospital Faro del Mayab",
            "Cercanía a universidades: Universidad Marista y Colegio Teresiano Enrique de Ossó",
            "Conexión inmediata a carreteras con playas desde 27 min (Progreso, Chelem, Telchac, Sisal)"
        ],
        mapUrl: "https://maps.google.com/maps?q=Ukana%20M%C3%A9rida%2C%20Cholul%2C%20M%C3%A9rida%2C%20Yucat%C3%A1n&t=&z=12&ie=UTF8&iwloc=A&output=embed"     
    },
    {         
        id: "ukana-playa",         
        title: "Ukana Playa del Carmen",
        category: "Departamentos",         
        categoryLabel: "Departamentos", 
        location: "Playa del Carmen, Quintana Roo",         
        size: "A partir de 112.79 m²",  
        price: "$5,421,364.14 MXN",
        imagePath: "/plusvatan/Ukana Playa",
        media: [
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622748/Edificio_de_frente.png'
            }, 
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622749/Rooftop_de_frente.png' 
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622749/Vista_aerea_amenidades_planta_baja_de_perfil_2.jpg' 
            },    
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622750/vista_a%C3%A9rea_esquinada_tooftop.png' 
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622751/Vista_aerea_rooftop.png' 
            }, 
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622751/Vista_a%C3%A9rea_rooftop_2.png' 
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622752/vista_de_frente_rooftop.jpg' 
            },    
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622752/Vista_desde_arriba_rooftop_mas_de_cerca.png'
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622753/Vista_inerna_edificio_de_frente_en_area_de_jardin_de_hamacas.jpg' 
            }, 
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622754/Vista_inerna_edificio_de_frente.jpg' 
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622755/Vista_interior_edificio_2.jpg'
            },    
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795622755/Vista_primer_asoleadero_del_rooftop.png'
            }
        ],         
        badge: "Entrega Inmediata",     
        payments: ["Recursos propios", "Crédito bancario"
        ],         
        description: "UKANA Playa del Carmen es un exclusivo desarrollo de departamentos ubicado en una de las zonas con mayor plusvalía de la Riviera Maya. Con un diseño moderno, amenidades pensadas para el confort y una ubicación privilegiada, UKANA se convirtió en una oportunidad única para inversionistas y residentes.",         
        apartments: [             
            {                 
                "id": "departamento-modelo-c-ukana-playa",
                "title": "Departamento Modelo C",
                "imagePath": "/plusvatan/Ukana Playa/Catálogo/Departamentos/Modelo C",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795624527/Departamento_Modelo_C_Ukana_Playa.png",      
                "dimensions": {        
                    "total_area": "112.79 m²",                  
                    "front": "10.99 M",  
                    "depth": "13.33 M"  
                },                 
                "price": {              
                    "list_price": "5,421,364.14 MXN"          
                },                 
                "financing": {          
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$813,204.62 MXN (15%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [      
                    "1 Recámara con clósets",
                    "1 Baño completo con clósets",
                    "1 Estudio",
                    "Cocina con gabinetes, alacena y barra de granito",
                    "Sala",
                    "Comedor",
                    "Área de lavado",
                    "Balcón privado",
                    "1 Cajón de estacionamiento",
                    "Mini split en sala y recámara",
                    "Barra desayunadora"
                ],
                renders: [
                  {
                    "display_name": "Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796281640/ukana-playa-modelo-c-sala-comedor.png"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796281641/ukana-playa-modelo-c-cocina.png"
                  },
                  {
                    "display_name": "Estudio",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796281642/ukana-playa-modelo-c-estudio.png"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796281643/ukana-playa-modelo-c-recamara.png"
                  }
                ]
            }         
        ],                 
        amenities: [
            "Planta baja: Alberca, Jacuzzi, Área de hamacas, Área de camastros, Lobby, Baño, Elevador",
            "Planta alta (solo adultos): Alberca, Jacuzzi, Asoleadero, Área de camastros, Solario con vista al mar, Gimnasio equipado, Baños y regaderas" 
        ],
        infrastructure: [
            "Concierge",
            "Seguridad las 24 horas",
            "Elevador"
        ],
        strategicLocation: [
            "Dentro de Residencial El Cielo, zona Xcalacoco, Playa del Carmen",
            "A 800 metros de Playa Xcalacoco",
            "Cerca de Cancún, Tulum, Cozumel y Xcaret, entre otros destinos de la Riviera Maya"
        ],
        mapUrl: "https://maps.google.com/maps?q=Ukana%20Playa%20del%20Carmen%20Grupo%20ORVE%2C%20Playa%20del%20Carmen%2C%20Quintana%20Roo&t=&z=12&ie=UTF8&iwloc=A&output=embed"     
    },
    {         
        id: "kenua",         
        title: "Kenúa",         
        category: "Departamentos",         
        categoryLabel: "Departamentos",         
        location: "Cholul, Mérida, Yucatán",         
        size: "57.3 m²",         
        price: "$2,578,500 MXN",
        imagePath: "/plusvatan/Kenua",
        media: [
            { type: 'video', url: 'https://www.youtube.com/embed/lkUVeHaPLnE'
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794003689/Patio_tropical_con_piscina_y_palmeras_1.png' },             
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794003888/Terraza_moderna_con_piedra_y_vegetaci%C3%B3n_tropical.png' }, 
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794003888/Gimnasio_minimalista_ba%C3%B1ado_por_el_sol.png' },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794003887/Terraza_moderna_con_vista_arbolada.png' },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1794003886/Terraza_moderna_con_bar_y_p%C3%A9rgola.png' }
        ],         
        badge: "Preventa / Entrega Inmediata",         
        payments: ["Recursos propios", "Crédito bancario"],         
        description: "Departamentos en la zona norte de Mérida con diferentes modelos y torres en distintas etapas de desarrollo. Una opción para invertir en vivienda residencial dentro de una zona con crecimiento.",    
        apartments: [
            {                 
                "id": "departamento-modelo-a-kenua",
                "title": "Departamento Modelo A",
                "imagePath": "/plusvatan/Kenua/Catálogo/Departamentos/Modelo A",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794928111/Departamento_Modelo_A_Kenua.png",
                "dimensions": {
                    "total_area": "57.3 m²",                   
                    "front": "7.35 M",   
                    "depth": "7.80 M"   
                },                 
                "price": {
                    "list_price": "2,578,500 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$515,700 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 3 mensualidades"
                    ],                    "delivery": "Inmediata"
                },                 
                "description": [
                    "1 recámara",
                    "1 baños ½",
                    "Clóset vestidor",
                    "Sala",
                    "Comedor",
                    "Cocina integral",
                    "Área de servicio",
                    "1 cajón de estacionamiento",
                    "Pisos cerámicos 60 x 60 cm",
                    "Mármol y granito en mesetas",
                    "Baños con fijo de cristal templado",
                    "Cancelería de aluminio en ventanas",
                    "Puertas de madera",
                    "Cocina integral con gavetería y parrilla eléctrica",
                    "Calentador eléctrico",
                    "Grifos y muebles de baño de excelente calidad"
                ],
                photographs: [
                  {
                    "display_name": "Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269036/kenua-modelo-a-sala-comedor.png"
                  },
                  {
                    "display_name": "Sala - Comedor - Barra De Granito",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269037/kenua-modelo-a-sala-comedor-barra-de-granito.png"
                  },
                  {
                    "display_name": "Cocina Integral",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269038/kenua-modelo-a-cocina-integral.png"
                  },
                  {
                    "display_name": "Cocina Integral",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269040/kenua-modelo-a-cocina-integral-2.png"
                  },
                  {
                    "display_name": "Cocina - Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269041/kenua-modelo-a-cocina-sala-comedor.png"
                  },
                  {
                    "display_name": "Habitación Principal",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269042/kenua-modelo-a-habitacion-principal.png"
                  },
                  {
                    "display_name": "Baño Completo Y Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269043/kenua-modelo-a-bano-completo-y-closet.png"
                  },
                  {
                    "display_name": "Medio Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269044/kenua-modelo-a-medio-bano.png"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269045/kenua-modelo-a-bano.png"
                  },
                  {
                    "display_name": "Baño Completo",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269046/kenua-modelo-a-bano-completo.png"
                  },
                  {
                    "display_name": "Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269047/kenua-modelo-a-closet.png"
                  },
                  {
                    "display_name": "Lavabo",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269048/kenua-modelo-a-lavabo.png"
                  }
                ],
                "video_url": "https://www.youtube.com/embed/hUQ5u6vftMU"
            },
            {                 
                "id": "departamento-modelo-b-kenua",
                "title": "Departamento Modelo B",
                "imagePath": "/plusvatan/Kenua/Catálogo/Departamentos/Modelo B",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794928173/Departamento_Modelo_B_Kenua.png",
                "dimensions": {
                    "total_area": "85.4 m²",                   
                    "front": "10.95 M",   
                    "depth": "7.80 M"   
                },                 
                "price": {
                    "list_price": "$3,843,000 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$768,600 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 3 mensualidades"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [
                    "2 recámaras",
                    "2 baños ½",
                    "Balcón",
                    "Sala",
                    "Comedor",
                    "Cocina integral",
                    "Clóset vestidor",
                    "Área de servicio",
                    "1 cajón de estacionamiento",
                    "Pisos cerámicos 60 x 60 cm",
                    "Mármol y granito en mesetas",
                    "Baños con fijo de cristal templado",
                    "Cancelería de aluminio en ventanas",
                    "Puertas de madera",
                    "Cocina integral con gavetería y parrilla eléctrica",
                    "Calentador eléctrico",
                    "Grifos y muebles de baño de excelente calidad"             
                ],
                photographs: [
                  {
                    "display_name": "Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269716/kenua-modelo-b-sala-comedor.png"
                  },
                  {
                    "display_name": "Cocina Integral",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269717/kenua-modelo-b-cocina-integral.png"
                  },
                  {
                    "display_name": "Habitación Principal",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269719/kenua-modelo-b-habitacion-principal.png"
                  },
                  {
                    "display_name": "Baño Habitación Principal Con Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269720/kenua-modelo-b-bano-habitacion-principal-con-closet.png"
                  },
                  {
                    "display_name": "Habitación 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269722/kenua-modelo-b-habitacion-2.png"
                  },
                  {
                    "display_name": "Baño Completo",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269723/kenua-modelo-b-bano-completo.png"
                  },
                  {
                    "display_name": "Carpintería Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269724/kenua-modelo-b-carpinteria-closet.png"
                  },
                  {
                    "display_name": "Closet",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269725/kenua-modelo-b-closet.png"
                  },
                  {
                    "display_name": "Closet - Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269726/kenua-modelo-b-closet-bano.png"
                  },
                  {
                    "display_name": "Medio Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269727/kenua-modelo-b-medio-bano.png"
                  },
                  {
                    "display_name": "Sala Con Ventanal",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269729/kenua-modelo-b-sala-con-ventanal.png"
                  },
                  {
                    "display_name": "Terraza",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796269730/kenua-modelo-b-terraza.png"
                  }
],
                "video_url": "https://www.youtube.com/embed/76TKin5FysM"
            },
            {                 
                "id": "departamento-modelo-c-kenua",
                "title": "Departamento Modelo C",
                "imagePath": "/plusvatan/Kenua/Catálogo/Departamentos/Modelo C",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794928248/Departamento_Modelo_C_Kenua.png",
                "dimensions": {
                    "total_area": "84.9 m²",                   
                    "front": "7.35 M",   
                    "depth": "11.55 M"   
                },                 
                "price": {
                    "list_price": "$3,820,500 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$764,100 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 3 mensualidades"

                    ],
                    "delivery": "En proceso"
                },                 
                "description": [
                    "2 recámaras",
                    "2 baños ½",
                    "Terraza o balcón",
                    "Sala",
                    "Comedor",
                    "Cocina integral",
                    "Clóset vestidor",
                    "Área de servicio",
                    "1 cajón de estacionamiento",
                    "Pisos cerámicos 60 x 60 cm",
                    "Mármol y granito en mesetas",
                    "Baños con fijo de cristal templado",
                    "Cancelería de aluminio en ventanas",
                    "Puertas de madera",
                    "Cocina integral con gavetería y parrilla eléctrica",
                    "Calentador eléctrico",
                    "Grifos y muebles de baño de excelente calidad"             
                ],
                renders: [
                  {
                    "display_name": "Sala - Comedor - Cocina - Habitación",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796267250/kenua-modelo-c-sala-comedor-cocina-habitacion.png"
                  }
                ]
            },
            {                 
                "id": "departamento-modelo-d-kenua",
                "title": "Departamento Modelo D",
                "imagePath": "/plusvatan/Kenua/Catálogo/Departamentos/Modelo D",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1794928293/Departamento_Modelo_D_Kenua.png",
                "dimensions": {
                    "total_area": "64 m²",                   
                    "front": "3.75 M",   
                    "depth": "11.55 M"   
                },                 
                "price": {
                    "list_price": "$2,880,000 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$576,000 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 3 mensualidades"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [
                    "1 recámara",
                    "1 baño ½",
                    "Balcón",
                    "Sala",
                    "Comedor",
                    "Cocina integral",
                    "Área de servicio",
                    "1 cajón de estacionamiento",
                    "Pisos cerámicos 60 x 60 cm",
                    "Mármol y granito en mesetas",
                    "Baños con fijo de cristal templado",
                    "Cancelería de aluminio en ventanas",
                    "Puertas de madera",
                    "Cocina integral con gavetería y parrilla eléctrica",
                    "Calentador eléctrico",
                    "Grifos y muebles de baño de excelente calidad"              
                ],
                photographs: [
                  {
                    "display_name": "Loft",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270210/kenua-modelo-d-loft.png"
                  },
                  {
                    "display_name": "Área De Comedor Y Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270211/kenua-modelo-d-area-de-comedor-y-cocina.png"
                  },
                  {
                    "display_name": "Cocina Integral",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270212/kenua-modelo-d-cocina-integral.png"
                  },
                  {
                    "display_name": "Habitación Principal",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270214/kenua-modelo-d-habitacion-principal.png"
                  },
                  {
                    "display_name": "Habitación Principal - 2",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270215/kenua-modelo-d-habitacion-principal-2.png"
                  },
                  {
                    "display_name": "Baño Principal",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270216/kenua-modelo-d-bano-principal.png"
                  },
                  {
                    "display_name": "Medio Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270217/kenua-modelo-d-medio-bano.png"
                  },
                  {
                    "display_name": "Cuarto De Lavado",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270218/kenua-modelo-d-cuarto-de-lavado.png"
                  },
                  {
                    "display_name": "Escalera",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270219/kenua-modelo-d-escalera.png"
                  },
                  {
                    "display_name": "Escaleras - Terraza",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796270220/kenua-modelo-d-escaleras-terraza.png"
                  }
],
                "video_url": "https://www.youtube.com/embed/p7DTCHJUXzg"
            }
        ],
        amenities: [
            "Casa Club \"El Nido\"",
            "Alberca",
            "Rooftop",
            "Terraza con asadores",
            "Área de cowork",
            "Club de Playa ORVE"
        ],
        infrastructure: [ 
            "Control de acceso con seguridad",
            "Estacionamiento",
            "Instalaciones eléctricas en media y baja tensión",
            "Instalaciones hidráulicas y sanitarias",
            "Sistema de drenaje de condensados",
            "Sistema de tubería vacía para conducción de línea telefónica hasta pie de cada departamento",
            "Iluminación tipo LED en áreas comunes"
        ],
        strategicLocation: [
            "Ubicado al norte de la ciudad de Mérida, en una de las mejores zonas de crecimiento, rodeada de desarrollos ya establecidos, en una zona tranquila y privilegiada.",
            "Cercano a residenciales: Kinish (2 min, 800 mt), Julieta (1 min, 1 km), Silvano (1 min, 1 km), Citadella (2 min, 1.6 km), Cocoyoles (6 min, 4.5 km) y Cabo Norte (7 min, 5.2 km).",
            "A minutos de centroscomerciales: City Center (7 min, 5.1 km), Plaza La Isla (7 min, 5.4 km), Plaza The Harbor (8 min, 8.7 km), Plaza Galerías Mérida (10 min, 9.4 km) y Gran Plaza (12 min, 11 km).",
            "Cercano a la Universidad Marista (7 min, 7.3 km) y la UVM (11 min, 10 km).",
            "Próximo al Hospital El Faro del Mayab (6 min, 4.2 km) y Star Médica (12 min, 7.7 km).",
            "Con conexión a Periférico (3 min, 2.9 km), Carretera Progreso y Orión Business Hub (6 min, 4.6 km).",
            "Cercanía a las playas de Yucatán como Sisal, Puerto Progreso, Playa Chicxulub y Telchac Puerto."
        ],
        mapUrl: "https://maps.google.com/maps?q=Ken%C3%BAa%20Departamentos%2C%20Cholul%2C%20M%C3%A9rida%2C%20Yucat%C3%A1n&t=&z=12&ie=UTF8&iwloc=A&output=embed"
    },
    {         
        id: "rosenda",         
        title: "Rosenda",         
        category: "Departamentos",         
        categoryLabel: "Departamentos",
        location: "Temozón Norte, Mérida, Yucatán",         
        size: "50.7 m²",         
        price: "$2,112,500 MXN",
        imagePath: "/plusvatan/Rosenda",
        media: [
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795403994/Rosenda_Vista_Esquina.png'
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795370588/Rosenda_Recamara.jpg'
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795370589/Rosenda_Patio.jpg'
            }
        ],         
        badge: "Preventa / Entrega Inmediata",         
        payments: ["Recursos propios", "Crédito bancario"],         
        description: "<center>Rosenda, el camino para atreverte a un nuevo estilo de vida</center><br>Es un proyecto de departamentos pensado para quien busca un estilo de vida distinto, ya sea para vivir, trabajar o invertir.<br><br>Es una torre con un local comercial, con departamentos en varios niveles, incluidos dúplex en el segundo. Hay distintas tipologías de recámaras, algunas con terraza y jacuzzi, y el proyecto es pet friendly, con parque recreativo para mascotas.",
        apartments: [
            {                 
                "id": "departamento-modelo-1-rosenda",
                "title": "Departamento Modelo 1",
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 1",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795150817/Departamento_Modelo_1_Rosenda.png",
                "dimensions": {
                    "total_area": "78.00 m²",                   
                    "front": "7.80 M",   
                    "depth": "11.65 M"   
                },                 
                "price": {
                    "list_price": "$3,250,000 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$650,000 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "2 recámaras con clóset",
                    "1 baño ½",
                    "Terraza con jacuzzi",
                    "Área de centro de lavado",
                    "1 cajón de estacionamiento"
                ],
                photographs: [
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796406535/rosenda-modelo-1-recamara.jpg"
                  },
                  {
                    "display_name": "Terraza",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796406536/rosenda-modelo-1-terraza.jpg"
                  }
                ],
                "video_url": "https://www.youtube.com/embed/5yO8IK-sji8"
            },
            {                 
                "id": "departamento-modelo-2-rosenda",
                "title": "Departamento Modelo 2",
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 2",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795150865/Departamento_Modelo_2_Rosenda.png",
                "dimensions": {
                    "total_area": "53.30 m²",                   
                    "front": "5.00 M",   
                    "depth": "11.65 M"   
                },                 
                "price": {
                    "list_price": "$2,220,833 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$444,167 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "1 recámara con clóset",
                    "1 baño",
                    "Área de servicio",
                    "Jardín",
                    "1 cajón de estacionamiento"
                ],                 
            },
            {                 
                "id": "departamento-modelo-3-rosenda",
                "title": "Departamento Modelo 3", 
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 3",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795150898/Departamento_Modelo_3_Rosenda.png",
                "dimensions": {
                    "total_area": "75.80 m²",                   
                    "front": "7.80 M",   
                    "depth": "12.10 M"   
                },                 
                "price": {
                    "list_price": "$3,158,333 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$631,667 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "2 recámaras con clóset",
                    "2 baños",
                    "Clóset de blancos",
                    "Área de centro de lavado",
                    "Jardinera",
                    "1 cajón de estacionamiento"
                ],                 
            },
            {                 
                "id": "departamento-modelo-4-rosenda",
                "title": "Departamento Modelo 4",  
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 4",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795150929/Departamento_Modelo_4_Rosenda.png",
                "dimensions": {
                    "total_area": "50.70 m²",                   
                    "front": "4.00 M",   
                    "depth": "12.10 M"   
                },                 
                "price": {
                    "list_price": "$2,112,500 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$422,500 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "1 recámara con clóset",
                    "1 baño",
                    "Área de centro de lavado",
                    "Jardinera",
                    "1 cajón de estacionamiento"
                ],                 
            },
            {                 
                "id": "departamento-modelo-5-rosenda",
                "title": "Departamento Modelo 5",
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 5",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795150960/Departamento_Modelo_5_Rosenda.png",
                "dimensions": {
                    "total_area": "115.10 m²",               
                    "front": "7.80 M",   
                    "depth": "12.55 M"   
                },                 
                "price": {
                    "list_price": "$4,795,834 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$959,167 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "1 recámara con clóset",
                    "1 recámara con clóset vestidor",
                    "2 baños",
                    "Área de centro de lavado y blancos",
                    "Jardinera",
                    "Terraza con jacuzzi",
                    "1 cajón de estacionamiento"
                ],                 
            },
            {                 
                "id": "departamento-modelo-6-rosenda",
                "title": "Departamento Modelo 6", 
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 6",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795150991/Departamento_Modelo_6_Rosenda.png",
                "dimensions": {
                    "total_area": "71.00 m²",               
                    "front": "7.80 M",   
                    "depth": "11.50 M"   
                },                 
                "price": {
                    "list_price": "$2,958,334 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$591,667 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "1 recámara con clóset vestidor",
                    "1 baño",
                    "Área de centro de lavado y blancos",
                    "Jardinera",
                    "Terraza con jacuzzi",
                    "1 cajón de estacionamiento"
                ],                 
            },
            {                 
                "id": "departamento-modelo-6a-rosenda",
                "title": "Departamento Modelo 6A", 
                "imagePath": "/plusvatan/Rosenda/Catálogo/Departamentos/Modelo 6A",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795151050/Departamento_Modelo_6A_Rosenda.png",
                "dimensions": {
                    "total_area": "113.90 m²",               
                    "front": "7.80 M",   
                    "depth": "11.50 M"   
                },                 
                "price": {
                    "list_price": "$4,827,083 MXN"           
                },                 
                "financing": {              
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$965,417 MXN (20%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario",
                        "Enganche diferible hasta 2 meses"
                    ],
                    "delivery": "Noviembre 2026"
                },                 
                "description": [
                    "Sala",
                    "Comedor",
                    "Cocina",
                    "2 recámaras con clóset vestidor",
                    "2 baños",
                    "Área de centro de lavado y blancos",
                    "Jardinera",
                    "Terraza con jacuzzi",
                    "1 cajón de estacionamiento"
                ],                 
            }            
        ],
        amenities: [
            "Lobby",
            "2 salas de juntas, con coffee station afuera",
            "Parque recreativo pet friendly",
            "Rooftop con terraza y alberca",
            "2 salas lounge",
            "Salón multi-fitness",
            "Local comercial",
            "Área recreativa",
            "Club de Playa ORVE"
        ],
        infrastructure: [
            "Agua : Abastecimiento por pozo, así que no hay contrato con JAPAY",
            "Luz : La energía de áreas comunes se paga a CFE dentro de la cuota de mantenimiento",
            "Internet : Hay alternativas de contratación, con asesoría al entregar el departamento",
            "Basura : Recolección con SANA, incluida en la cuota",
            "Estacionamiento : 1 cajón por departamento y quedan cajones adicionales para venta"
        ],
        strategicLocation: [
            "Educación : Universidad Marista a 4.2 km (5 min) y Anáhuac Mayab a 9.6 km (16 min)",
            "Compras y entretenimiento : La Isla Mall a 3.3 km (7 min), The Harbor a 5.7 km (9 min) y Plaza Galerías a 6.3 km (10 min)",
            "Salud : Hospital Faro del Mayab a 6.6 km (9 min)",
            "Recreación y cultura : Foro GNP a 8 km (10 min) y Gran Museo del Mundo Maya a 6.7 km (11 min)",
            "Playa : Puerto Progreso a 30 km (25 min)"
        ],
        mapUrl: "https://maps.google.com/maps?q=Rosenda%2C%20M%C3%A9rida%2C%20Yucat%C3%A1n&t=&z=12&ie=UTF8&iwloc=A&output=embed"
    },
    {         
        id: "tulum-ha",         
        title: "Tulum Ha",
        category: "Departamentos",         
        categoryLabel: "Departamentos", 
        location: "Tulum, Quintana Roo",
        size: "A partir de 52.49 m²",  
        price: "$3,582,442.50 MXN",
        imagePath: "/plusvatan/Tulum Ha",
        media: [
            { type: 'video', url: 'https://www.youtube.com/embed/RiwfT298BTM'
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795631679/tulum-ha-fachada.webp'
            }, 
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795631679/tulum-ha-fachada-2.webp' 
            },
            { type: 'image', url: 'https://res.cloudinary.com/crnwqzqq/image/upload/v1795631706/tulum-ha-interior.webp'
            }
        ],         
        badge: "Entrega Inmediata",     
        payments: ["Recursos propios", "Crédito bancario"
        ],         
        description: "Departamentos en Tulum, Quintana Roo, a pocos kilómetros de la zona hotelera y de las playas. Proyecto entregado para quienes buscan una propiedad en un destino turístico con potencial de renta vacacional.",         
        apartments: [             
            {                 
                "id": "departamento-modelo-lik-tulum-ha",
                "title": "Departamento Modelo Lik",
                "imagePath": "/plusvatan/Tulum Ha/Catálogo/Departamentos/Departamento Modelo Lik",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795816172/Departamento_Modelo_Lik_Tulum_Ha.png",      
                "dimensions": {        
                    "total_area": "77.98 m²",                  
                    "front": "10.50 M",  
                    "depth": "7.50 M"  
                },                 
                "price": {              
                    "list_price": "5,322,135.00 MXN"          
                },                 
                "financing": {          
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$1,330,533.75 MXN (25%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [      
                    "2 Recámaras con clóset",
                    "3 Baños",
                    "Cocina",
                    "Comedor",
                    "Sala",
                    "Clóset de servicio"
                ],
                renders: [
                  {
                    "display_name": "Sala",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796306983/tulum-ha-modelo-lik-sala.jpg"
                  },
                  {
                    "display_name": "Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796306983/tulum-ha-modelo-lik-comedor.jpg"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796306984/tulum-ha-modelo-lik-cocina.jpg"
                  },
                  {
                    "display_name": "Recámara Principal",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796306985/tulum-ha-modelo-lik-recamara-principal.jpg"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796306986/tulum-ha-modelo-lik-recamara-lik.jpg"
                  },
                  {
                    "display_name": "Rooftop",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796306987/tulum-ha-modelo-lik-rooftop.jpg"
                  }
                ]
            },
            {                 
                "id": "departamento-modelo-kiin-tulum-ha",
                "title": "Departamento Modelo K´iin",
                "imagePath": "/plusvatan/Tulum Ha/Catálogo/Departamentos/Departamento Modelo K´iin",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795816225/Departamento_Modelo_Kiin_Tulum_Ha.png",      
                "dimensions": {        
                    "total_area": "52.49 m²",                  
                    "front": "6.90 M",  
                    "depth": "7.50 M"  
                },                 
                "price": {              
                    "list_price": "3,582,442.50 MXN"          
                },                 
                "financing": {          
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$895,610.62 MXN (25%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [      
                    "1 Recámara con clóset",
                    "2 Baños",
                    "Cocina",
                    "Comedor",
                    "Sala",
                    "Clóset de servicio"
                ],
                photographs: [
                  {
                    "display_name": "Sala - Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403841/tulum-ha-modelo-kiin-sala-comedor-cocina.jpg"
                  },
                  {
                    "display_name": "Sala - Comedor - Cocina - Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403844/tulum-ha-modelo-kiin-sala-comedor-cocina-bano.jpg"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403846/tulum-ha-modelo-kiin-bano.jpg"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403848/tulum-ha-modelo-kiin-recamara.jpg"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403854/tulum-ha-modelo-kiin-bano-2.jpg"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403858/tulum-ha-modelo-kiin-bano-3.jpg"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403863/tulum-ha-modelo-kiin-bano-4.jpg"
                  },
                  {
                    "display_name": "Clóset",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403866/tulum-ha-modelo-kiin-closet.jpg"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403870/tulum-ha-modelo-kiin-recamara-01.jpg"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403877/tulum-ha-modelo-kiin-cocina.jpg"
                  },
                  {
                    "display_name": "Sala - Comedor",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403884/tulum-ha-modelo-kiin-sala-comedor.jpg"
                  },
                  {
                    "display_name": "Recámara - Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403889/tulum-ha-modelo-kiin-recamara-bano.jpg"
                  },
                  {
                    "display_name": "Barra De Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403892/tulum-ha-modelo-kiin-barra-de-cocina.jpg"
                  },
                  {
                    "display_name": "Barra De Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796403896/tulum-ha-modelo-kiin-barra-de-cocina-2.jpg"
                  }
                ]
            },
            {                 
                "id": "departamento-modelo-kiin-con-rooftop-tulum-ha",
                "title": "Departamento Modelo K´iin con Rooftop",
                "imagePath": "/plusvatan/Tulum Ha/Catálogo/Departamentos/Departamento Modelo K´iin con Rooftop",
                "blueprint_url": "https://res.cloudinary.com/crnwqzqq/image/upload/v1795816259/Departamento_Modelo_Kiin_con_Rooftop_Tulum_Ha.png",      
                "dimensions": {        
                    "total_area": "79.94 m²",                  
                    "front": "7.05 M",  
                    "depth": "7.50 M"  
                },                 
                "price": {              
                    "list_price": "5,455,905.00 MXN"          
                },                 
                "financing": {          
                    "reservation": "$10,000 MXN",               
                    "down_payment": "$1,363,976.25 MXN (25%)",   
                    "payment_methods": [      "Recursos propios",
                        "De contado",   
                        "Crédito bancario"
                    ],
                    "delivery": "Inmediata"
                },                 
                "description": [      
                    "1 Recámara con clóset",
                    "2 Baños",
                    "Cocina",
                    "Comedor",
                    "Sala",
                    "Rooftop / Asador",
                    "Alberca",
                    "Cuarto de lavado"
                ],
                photographs: [
                  {
                    "display_name": "Sala - Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405348/tulum-ha-modelo-kiin-con-rooftop-sala-comedor-cocina.png"
                  },
                  {
                    "display_name": "Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405350/tulum-ha-modelo-kiin-con-rooftop-cocina.png"
                  },
                  {
                    "display_name": "Comedor - Cocina",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405352/tulum-ha-modelo-kiin-con-rooftop-comedor-cocina.jpg"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405354/tulum-ha-modelo-kiin-con-rooftop-recamara.jpg"
                  },
                  {
                    "display_name": "Recámara",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405357/tulum-ha-modelo-kiin-con-rooftop-recamara-1.jpg"
                  },
                  {
                    "display_name": "Baño",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405359/tulum-ha-modelo-kiin-con-rooftop-bano.jpg"
                  },
                  {
                    "display_name": "Regadera",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405361/tulum-ha-modelo-kiin-con-rooftop-regadera.jpg"
                  },
                  {
                    "display_name": "Rooftop",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405363/tulum-ha-modelo-kiin-con-rooftop-rooftop.jpg"
                  },
                  {
                    "display_name": "Rooftop",
                    "public_id": "https://res.cloudinary.com/crnwqzqq/image/upload/v1796405364/tulum-ha-modelo-kiin-con-rooftop-rooftop-vista-2.jpg"
                  }
]
            }
        ],
        amenities: [
            "Alberca con isla",
            "Bar con terraza en planta baja",
            "Asoleaderos",
            "Coworking en el top floor",
            "Lobby",
            "Baños y regaderas exteriores"
        ],
        infrastructure: [
            "Elevador",
            "Estacionamiento",
            "Bike parking"
        ],
        strategicLocation: [
            "Región 15 de Tulum, a 4 km de la zona hotelera",
            "A 5 min de Downtown Tulum y 15 min de Tulum Beach",
            "A 45 min de Sian Ka'an y Puerto Aventuras, y 50 min de Xcaret",
            "A 1 h de Playa del Carmen y 1 h 50 min del aeropuerto de Cancún",
            "Cerca de cenotes y de la Zona Arqueológica de Tulum"
        ],
        mapUrl: "https://maps.google.com/maps?q=Tulum%20Ha%2C%20Tulum%2C%20Quintana%20Roo&t=&z=12&ie=UTF8&iwloc=A&output=embed"     
    }
];
