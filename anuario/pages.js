// Orden de lectura. Las coordenadas de las fotografías son fracciones de la hoja.
export const pages = [
  {
    "file": "01",
    "title": "Portada",
    "alt": "El Salto que crece. Anuario 2026 de Quinto Elemento. Salto, 270 años. Vista aérea de la ciudad al anochecer.",
    "zoomSrc": "media/pages/01-hq.webp"
  },
  {
    "file": "editorial",
    "original": "svg",
    "title": "Editorial · Quinto Elemento Multimedios",
    "alt": "QUINTO ELEMENTO MULTIMEDIOS: Un año de crecimiento, nuevos desafíos y la felicidad de hacer lo que nos gusta",
    "transcript": "media/pages/editorial.json",
    "reading": {
      "columns": 3,
      "top": 0.14143771936143085,
      "bottom": 0.826440007249145,
      "margin": 0.0398441859449753,
      "gap": 0.02040157977610978,
      "photos": []
    },
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "carlos-albisu",
    "original": "svg",
    "title": "Carlos Albisu · Calles y avenidas, la prioridad de la gestión",
    "alt": "Carlos Albisu, intendente de Salto, firma un documento en su despacho. Al pie, cuadrillas y maquinaria trabajan en las calles de Salto.",
    "transcript": "media/pages/carlos-albisu.json",
    "film": {
      "src": "media/obras-salto.mp4",
      "photoIndex": 1,
      "fallback": "media/respaldo/obras-salto.webp",
      "prewarm": true
    },
    "reading": {
      "columns": 4,
      "top": 0.16111945373158476,
      "bottom": 0.980254968776262,
      "margin": 0.027560764262312576,
      "gap": 0.01616898047841,
      "photos": [
        {
          "x": 0.6692708517675,
          "y": 0.0,
          "w": 0.3307291461492954,
          "h": 0.14848263383106836,
          "src": "media/fotos/carlos-albisu-1.jpg",
          "iw": 619,
          "ih": 495
        },
        {
          "x": 0.027560764262312576,
          "y": 0.7584738301010705,
          "w": 0.4643547454984825,
          "h": 0.22178145459568896
        }
      ]
    }
  },
  {
    "file": "bisio-hnos",
    "title": "Bisio Hnos. S.A.",
    "alt": "Bisio Hnos. Maquinaria vial en blanco y negro con los chalecos de los trabajadores en color.",
    "transcript": "media/pages/bisio-hnos.json",
    "film": {
      "src": "media/bisio-obras.mp4",
      "prewarm": true,
      "area": {
        "x": 0,
        "y": 0,
        "w": 1,
        "h": 1
      },
      "overlay": "media/pages/bisio-capa.svg",
      "fallback": "media/respaldo/bisio-obras.webp"
    }
  },
  {
    "file": "saul-severo",
    "original": "svg",
    "title": "Saúl Severo · Comunidad Empezar de Nuevo",
    "alt": "Entrada de la comunidad terapéutica Empezar de Nuevo, corrales de la chacra y jardín arbolado.",
    "transcript": "media/pages/saul-severo.json",
    "reading": {
      "columns": 4,
      "top": 0.16639736932614954,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.6433944637315839,
          "y": 0.0,
          "w": 0.34360553423937457,
          "h": 0.15530421137107286,
          "src": "media/fotos/saul-severo-1.jpg",
          "iw": 900,
          "ih": 844
        },
        {
          "x": 0.03984418439149251,
          "y": 0.16639736932614954,
          "w": 0.45228152211552186,
          "h": 0.18581039574753364,
          "src": "media/fotos/saul-severo-2.jpg",
          "iw": 900,
          "ih": 675
        },
        {
          "x": 0.5078742934929855,
          "y": 0.6747006577050344,
          "w": 0.45228152211552186,
          "h": 0.18581039574753364,
          "src": "media/fotos/saul-severo-3.jpg",
          "iw": 900,
          "ih": 675
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "walter-texeira",
    "original": "svg",
    "title": "Entrevista a Walter Texeira Nuñez",
    "alt": "Walter Texeira Nuñez, secretario general. Retrato al aire libre, charla de Bomberos y Albisu en su despacho.",
    "transcript": "media/pages/walter-texeira.json",
    "reading": {
      "columns": 4,
      "top": 0.13311789546091962,
      "bottom": 0.8630532354839398,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.6655856544845437,
          "y": 0.0,
          "w": 0.32141434348641496,
          "h": 0.12220962347176093,
          "src": "media/fotos/walter-texeira-1.jpg",
          "iw": 532,
          "ih": 375
        },
        {
          "x": 0.03984418439149251,
          "y": 0.13311789546091962,
          "w": 0.45228152211552186,
          "h": 0.1368156147792785,
          "src": "media/fotos/walter-texeira-2.jpg",
          "iw": 819,
          "ih": 1024
        },
        {
          "x": 0.5078742934929855,
          "y": 0.7262376207046612,
          "w": 0.45228152211552186,
          "h": 0.1368156147792785,
          "src": "media/fotos/walter-texeira-3.jpg",
          "iw": 2048,
          "ih": 1637
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "junta-de-salto",
    "title": "Junta Departamental de Salto · Saludo de fin de año",
    "alt": "Saludo de la Junta Departamental de Salto para las fiestas y el año 2027, sobre un mosaico azul de fotografías de la Junta.",
    "transcript": "media/pages/junta-de-salto.json",
    "zoomSrc": "media/pages/junta-de-salto-hq.webp"
  },
  {
    "file": "maria-eugenia-almiron",
    "original": "svg",
    "title": "María Eugenia Almirón · “Los objetivos se han cumplido y estamos muy felices por eso”",
    "alt": "María Eugenia Almirón señala un plano de Salto. En la segunda foto, el equipo revisa mapas y documentos en la oficina.",
    "transcript": "media/pages/maria-eugenia-almiron.json",
    "reading": {
      "columns": 4,
      "top": 0.18673482557712334,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.6663014993475421,
          "y": 0.0,
          "w": 0.3206984986234163,
          "h": 0.17471723779245701,
          "src": "media/fotos/maria-eugenia-almiron-1.jpg",
          "iw": 579,
          "ih": 488
        },
        {
          "x": 0.03984418439149251,
          "y": 0.18673482557712334,
          "w": 0.45228152211552186,
          "h": 0.20060127302096917,
          "src": "media/fotos/maria-eugenia-almiron-2.jpg",
          "iw": 1600,
          "ih": 1204
        }
      ]
    },
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "gustavo-fernandez",
    "original": "svg",
    "title": "Lic. Gustavo Fernández · Comercio exterior",
    "alt": "Gustavo Fernández frente al micrófono en el estudio de radio. Entrevista sobre el comercio exterior y la economía uruguaya.",
    "transcript": "media/pages/gustavo-fernandez.json",
    "reading": {
      "columns": 4,
      "top": 0.2116944309760458,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.574673356883709,
          "y": 0.0,
          "w": 0.41232664108724953,
          "h": 0.1996768431913794,
          "src": "media/fotos/gustavo-fernandez-1.webp",
          "iw": 1600,
          "ih": 1200
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "martin-de-abreu",
    "original": "svg",
    "title": "Martín De Abreu · Central Hortícola del Norte",
    "alt": "Martín De Abreu frente a los galpones y fachada de la Central Hortícola del Norte con las letras CHN.",
    "transcript": "media/pages/martin-de-abreu.json",
    "reading": {
      "columns": 4,
      "top": 0.1941302642138411,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.6376677048275943,
          "y": 0.0,
          "w": 0.34933229314336417,
          "h": 0.18211267642917475,
          "src": "media/fotos/martin-de-abreu-1.jpg",
          "iw": 1075,
          "ih": 880
        },
        {
          "x": 0.03984418439149251,
          "y": 0.1941302642138411,
          "w": 0.45228152211552186,
          "h": 0.1562286412006626,
          "src": "media/fotos/martin-de-abreu-2.jpg",
          "iw": 739,
          "ih": 415
        }
      ]
    },
    "footer": {
      "alt": "Biassini & Ríos · Inmobiliaria y gestoría",
      "src": "media/avisos/biassini-rios.webp",
      "iw": 1600,
      "ih": 666,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "turismo-salto",
    "original": "svg",
    "title": "Alicia Olivera · Tenemos mucho que contar: ¿estamos preparados para mostrarlo?",
    "alt": "Alicia Olivera, guía turística, junto al título de su columna sobre el turismo en Salto y la región.",
    "transcript": "media/pages/turismo-salto.json",
    "reading": {
      "columns": 4,
      "top": 0.2033745625097383,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.6763233274295241,
          "y": 0.0,
          "w": 0.3106766705414345,
          "h": 0.19135697472507193,
          "src": "media/fotos/turismo-salto-1.jpg",
          "iw": 1063,
          "ih": 1600
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "blardoni",
    "title": "Blardoni Constructora · Cada obra cuenta una historia de trabajo en equipo",
    "alt": "Anuncio de Blardoni Constructora con imágenes del Club Remeros Salto, el estacionamiento de Salto Shopping y el Liceo N.º 8.",
    "transcript": "media/pages/blardoni.json",
    "zoomSrc": "media/pages/blardoni-hq.webp"
  },
  {
    "file": "ignacio-cujo",
    "original": "svg",
    "title": "Ignacio Cujó · Cujó Construcciones",
    "alt": "Ignacio Cujó, una excavadora junto a un camión en una calle arbolada y una vista aérea de una obra junto al mar.",
    "transcript": "media/pages/ignacio-cujo.json",
    "reading": {
      "columns": 4,
      "top": 0.18581039574753364,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.7178423294834485,
          "y": 0.0,
          "w": 0.2691576684875101,
          "h": 0.17379280796286728,
          "src": "media/fotos/ignacio-cujo-1.webp",
          "iw": 200,
          "ih": 200
        },
        {
          "x": 0.03984418439149251,
          "y": 0.18581039574753364,
          "w": 0.45228152211552186,
          "h": 0.1946895442607429,
          "src": "media/fotos/ignacio-cujo-2.webp",
          "iw": 960,
          "ih": 640
        },
        {
          "x": 0.7418892764592458,
          "y": 0.6835505942356286,
          "w": 0.21826639598028894,
          "h": 0.17696073654588826,
          "src": "media/fotos/ignacio-cujo-3.webp",
          "iw": 399,
          "ih": 501
        }
      ]
    },
    "footer": {
      "alt": "Biassini & Ríos · Inmobiliaria y gestoría",
      "src": "media/avisos/biassini-rios.webp",
      "iw": 1600,
      "ih": 666,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "lucia-molinari",
    "original": "svg",
    "title": "Esc. Lucía Molinari · Área de Juventud",
    "alt": "Lucía Molinari frente al micrófono y cuatro mujeres en la premiación de las pruebas de rienda, con trofeos y sobres.",
    "transcript": "media/pages/lucia-molinari.json",
    "reading": {
      "columns": 4,
      "top": 0.2163165801239944,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.7486236585923925,
          "y": 0.0,
          "w": 0.23837633937856614,
          "h": 0.20522342216891776,
          "src": "media/fotos/lucia-molinari-1.webp",
          "iw": 1200,
          "ih": 1600
        },
        {
          "x": 0.5078742934929855,
          "y": 0.641485616598927,
          "w": 0.45228152211552186,
          "h": 0.21902571418259,
          "src": "media/fotos/lucia-molinari-2.webp",
          "iw": 900,
          "ih": 675
        }
      ]
    },
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "mgap-salto",
    "original": "svg",
    "title": "MGAP · La Central Hortícola fue la referencia",
    "alt": "Nota del MGAP de Salto. Reunión por la emergencia granjera y primeros egresados del anexo UTU Valentín.",
    "transcript": "media/pages/mgap-salto.json",
    "reading": {
      "columns": 2,
      "top": 0.19644133878781542,
      "bottom": 0.8577839854552783,
      "margin": 0.045928865726981405,
      "gap": 0.030065484245945275,
      "photos": [
        {
          "x": 0.045928865726981405,
          "y": 0.47654357715350043,
          "w": 0.43903836351625136,
          "h": 0.15945936630200766,
          "src": "media/fotos/mgap-salto-1.jpg",
          "iw": 1920,
          "ih": 1080
        },
        {
          "x": 0.5150327134891781,
          "y": 0.47654357715350043,
          "w": 0.43903836351625136,
          "h": 0.160034065838467,
          "src": "media/fotos/mgap-salto-2.jpg",
          "iw": 1449,
          "ih": 818
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "jorge-rodriguez",
    "original": "svg",
    "title": "Jorge Rodríguez · ¿Qué sociedad estamos construyendo?",
    "alt": "Jorge Rodríguez en el estudio de Animal Político. Debajo del primer bloque de la columna se reproduce una promoción del programa sin sonido.",
    "transcript": "media/pages/jorge-rodriguez.json",
    "film": {
      "src": "media/animal-politico.mp4",
      "prewarm": true,
      "photoIndex": 1,
      "fallback": "media/respaldo/animal-politico.webp"
    },
    "reading": {
      "columns": 3,
      "top": 0.2361918214601734,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.019327811300964823,
      "photos": [
        {
          "x": 0.7271482554348424,
          "y": 0.0,
          "w": 0.25985168526852703,
          "h": 0.22371201876071212,
          "src": "media/fotos/jorge-rodriguez-1.webp",
          "iw": 1536,
          "ih": 2048
        },
        {
          "x": 0.05435075673371093,
          "y": 0.523161575075494,
          "w": 0.2648721676590962,
          "h": 0.3373497557060229
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "pablo-bonet",
    "original": "svg",
    "title": "Pablo Bonet · Cultura",
    "alt": "Pablo Bonet frente al micrófono. Una actuación al aire libre, una orquesta, el público visto desde el escenario del teatro y cuatro personas con una acuarela de Salto.",
    "transcript": "media/pages/pablo-bonet.json",
    "reading": {
      "columns": 4,
      "top": 0.18118824659958505,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.6691411843345719,
          "y": 0.0,
          "w": 0.31785875636879773,
          "h": 0.1691706588149187,
          "src": "media/fotos/pablo-bonet-1.webp",
          "iw": 882,
          "ih": 727
        },
        {
          "x": 0.03984418439149251,
          "y": 0.18118824659958505,
          "w": 0.45228149348172725,
          "h": 0.19329019785049975,
          "src": "media/fotos/pablo-bonet-2.webp",
          "iw": 1600,
          "ih": 1059
        },
        {
          "x": 0.03984418439149251,
          "y": 0.696242035900276,
          "w": 0.45228149348172725,
          "h": 0.1642692948812408,
          "src": "media/fotos/pablo-bonet-3.webp",
          "iw": 1600,
          "ih": 900
        },
        {
          "x": 0.5078742648591911,
          "y": 0.7226621942084588,
          "w": 0.45228149348172725,
          "h": 0.1378491365730581,
          "src": "media/fotos/pablo-bonet-4.webp",
          "iw": 1305,
          "ih": 616
        },
        {
          "x": 0.7418893050930404,
          "y": 0.5359463933972285,
          "w": 0.218266453247878,
          "h": 0.17839593234492293,
          "src": "media/fotos/pablo-bonet-5.webp",
          "iw": 1264,
          "ih": 1600
        }
      ]
    },
    "footer": {
      "alt": "Biassini & Ríos · Inmobiliaria y gestoría",
      "src": "media/avisos/biassini-rios.webp",
      "iw": 1600,
      "ih": 666,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "vamos-salto",
    "original": "svg",
    "title": "Vamos Uruguay y Vamos Salto · Estimados salteños",
    "alt": "Saludo de Vamos Uruguay y Vamos Salto. A la derecha, un grupo al aire libre con banderas y dos encuentros en salones.",
    "transcript": "media/pages/vamos-salto.json",
    "reading": {
      "columns": 1,
      "top": 0,
      "bottom": 1,
      "margin": 0.02235,
      "rightMargin": 0.63742,
      "gap": 0.030868053769209848,
      "photos": [
        {
          "x": 0.3848559417328737,
          "y": 0,
          "w": 0.6151439994708333,
          "h": 0.33052525994991605,
          "src": "media/fotos/vamos-salto-1.webp",
          "iw": 1600,
          "ih": 1200
        },
        {
          "x": 0.3848559417328737,
          "y": 0.3347375332506324,
          "w": 0.6151439994708333,
          "h": 0.33052525994991605,
          "src": "media/fotos/vamos-salto-2.webp",
          "iw": 1448,
          "ih": 1086
        },
        {
          "x": 0.3848559417328737,
          "y": 0.6694750559705814,
          "w": 0.6151439994708333,
          "h": 0.33052525994991605,
          "src": "media/fotos/vamos-salto-3.webp",
          "iw": 1440,
          "ih": 1080
        }
      ]
    }
  },
  {
    "file": "venturini",
    "original": "svg",
    "title": "Venturini · Un nuevo año que compartimos en familia",
    "alt": "El equipo de Venturini frente a la planta y los camiones. ¡Gracias por este 2026 lleno de trabajo y buenos momentos!",
    "transcript": "media/pages/venturini.json"
  },
  {
    "file": "marcelo-alario",
    "original": "svg",
    "title": "Cr. Marcelo Alario · Miradas",
    "alt": "Marcelo Alario al micrófono en dos momentos de Miradas. Arriba, en el estudio con fondo rojo. Abajo, conversando con un invitado frente a sus apuntes.",
    "transcript": "media/pages/marcelo-alario.json",
    "reading": {
      "columns": 3,
      "top": 0.25375598822237805,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.019327811300964823,
      "photos": [
        {
          "x": 0.7251966905355409,
          "y": 0.0,
          "w": 0.2618032644847259,
          "h": 0.24127618552291683,
          "src": "media/fotos/marcelo-alario-1.webp",
          "iw": 1121,
          "ih": 1600
        },
        {
          "x": 0.03984418439149251,
          "y": 0.6074990093798506,
          "w": 0.29388531234353304,
          "h": 0.2530123214016663,
          "src": "media/fotos/marcelo-alario-2.webp",
          "iw": 768,
          "ih": 1024
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "varela-minutti",
    "original": "svg",
    "title": "Eduardo Varela Minutti · «La vida real está afuera del microclima político»",
    "alt": "Eduardo Varela Minutti, de camisa azul, sentado en una sala de sesiones. Columna «La vida real está afuera del microclima político».",
    "transcript": "media/pages/varela-minutti.json",
    "reading": {
      "columns": 3,
      "top": 0.25292400137574733,
      "bottom": 0.860511330781517,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.514150592181402,
          "y": 0.0,
          "w": 0.4728493485219675,
          "h": 0.23850289603414765,
          "src": "media/fotos/varela-minutti-1.webp",
          "iw": 1179,
          "ih": 921,
          "alt": "Eduardo Varela Minutti"
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "opp-salto",
    "original": "svg",
    "title": "Mijail Pastorino · OPP: obras, empleo e inversión impulsan el desarrollo departamental",
    "alt": "Mijail Pastorino habla con un micrófono y aparece en otra foto al aire libre. Nota sobre la OPP, las obras y el empleo en Salto.",
    "transcript": "media/pages/opp-salto.json",
    "reading": {
      "columns": 2,
      "top": 0.2675762141747443,
      "bottom": 0.8584313636649401,
      "margin": 0.043065486274986575,
      "gap": 0.03078132910894397,
      "photos": [
        {
          "x": 0.5938449994693622,
          "y": 0.0,
          "w": 0.3931549412340075,
          "h": 0.25236934347799345,
          "src": "media/fotos/opp-salto-1.webp",
          "iw": 1024,
          "ih": 1018,
          "alt": "Mijail Pastorino al micrófono"
        },
        {
          "x": 0.5153906359206775,
          "y": 0.6446055580294939,
          "w": 0.4415438205367468,
          "h": 0.21382580563544615,
          "src": "media/fotos/opp-salto-2.webp",
          "iw": 1600,
          "ih": 1200,
          "alt": "Mijail Pastorino junto a dos personas al aire libre"
        }
      ]
    },
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "mides-salto",
    "original": "svg",
    "title": "MIDES · Hitos de gestión",
    "alt": "MIDES. Hitos de gestión, con el director departamental en una reunión. Doce acciones de gestión y los seis ejes del año.",
    "transcript": "media/pages/mides-salto.json",
    "reading": {
      "columns": 3,
      "top": 0.24511256931571415,
      "bottom": 0.7280867576927896,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.5532215336559463,
          "y": 0.0,
          "w": 0.43377840704742315,
          "h": 0.23249410214181448,
          "src": "media/fotos/mides-salto-1.webp",
          "iw": 1024,
          "ih": 850,
          "alt": "Director departamental del MIDES en Salto"
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "hospital-y-rap-salto",
    "original": "svg",
    "title": "Mijail Pastorino · Hospital Regional y RAP",
    "alt": "Hospital Regional y RAP Salto. La Dra. Gabriela González y la inauguración del área de fisioterapia. El Dr. Roberto Varela en conferencia de prensa y el equipo de salud en la policlínica de Laureles.",
    "transcript": "media/pages/hospital-y-rap-salto.json",
    "reading": {
      "columns": 2,
      "top": 0.27704684062581997,
      "bottom": 0.8615744250855452,
      "margin": 0.043065486274986575,
      "gap": 0.03078132910894397,
      "photos": [
        {
          "x": 0.013000002029041335,
          "y": 0.07765210568553643,
          "w": 0.4848524347481681,
          "h": 0.1760991032346226,
          "src": "media/fotos/hospital-y-rap-salto-1.webp",
          "iw": 1024,
          "ih": 576,
          "alt": "Dra. Gabriela González, directora del Hospital Regional de Salto"
        },
        {
          "x": 0.5021475059552016,
          "y": 0.07765210568553643,
          "w": 0.4848524347481681,
          "h": 0.1760991032346226,
          "src": "media/fotos/hospital-y-rap-salto-2.webp",
          "iw": 1024,
          "ih": 576,
          "alt": "Corte de cinta en el área de fisioterapia del Hospital Regional de Salto"
        },
        {
          "x": 0.45856626938615597,
          "y": 0.5194371212464635,
          "w": 0.29560983988608586,
          "h": 0.12526024190940702,
          "src": "media/fotos/hospital-y-rap-salto-3.webp",
          "iw": 1600,
          "ih": 1050,
          "alt": "Dr. Roberto Varela, director de la RAP Salto, en conferencia de prensa"
        },
        {
          "x": 0.7576121646146357,
          "y": 0.5194371212464635,
          "w": 0.22938777608873398,
          "h": 0.12526024190940702,
          "src": "media/fotos/hospital-y-rap-salto-4.webp",
          "iw": 2048,
          "ih": 1732,
          "alt": "Equipo de salud junto a la policlínica de Laureles"
        }
      ]
    },
    "footer": {
      "alt": "Biassini & Ríos · Inmobiliaria y gestoría",
      "src": "media/avisos/biassini-rios.webp",
      "iw": 1600,
      "ih": 666,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "dayman",
    "title": "Barraca Daymán · Daymán Home",
    "alt": "Barraca Daymán y Daymán Home. Vista del salón de materiales y del sector de muebles e iluminación.",
    "zoomSrc": "media/pages/dayman-hq.webp"
  },
  {
    "file": "bioestetica",
    "original": "svg",
    "title": "Natalia Silva, 16 años de BIOESTÉTICA y un gracias a las salteñas que la siguen eligiendo",
    "alt": "Natalia Silva celebra 16 años de Bioestética en Salto. Retrato de Natalia, logo de la clínica e imágenes de un tratamiento corporal y de plasma rico en plaquetas.",
    "transcript": "media/pages/bioestetica.json",
    "reading": {
      "columns": 2,
      "top": 0.3445639559985931,
      "bottom": 0.8019650781482004,
      "margin": 0.030868053769209848,
      "gap": 0.03160300743038151,
      "photos": [
        {
          "x": 0.658693134797851,
          "y": 0,
          "w": 0.3413068064058561,
          "h": 0.3281360901257996,
          "src": "media/fotos/bioestetica-1.webp",
          "iw": 386,
          "ih": 518,
          "alt": "Natalia Silva"
        },
        {
          "x": 0,
          "y": 0.8184982508535119,
          "w": 0.253346538000779,
          "h": 0.18150206506698566
        },
        {
          "x": 0.257756259967809,
          "y": 0.8184982508535119,
          "w": 0.48448740656901573,
          "h": 0.18150206506698566,
          "src": "media/fotos/bioestetica-3.webp",
          "iw": 960,
          "ih": 502,
          "alt": "Tratamiento corporal en la clínica"
        },
        {
          "x": 0.7466534032029281,
          "y": 0.8184982508535119,
          "w": 0.253346538000779,
          "h": 0.18150206506698566,
          "src": "media/fotos/bioestetica-4.webp",
          "iw": 1308,
          "ih": 1308,
          "alt": "Plasma rico en plaquetas. Rejuvenece tu piel con lo mejor de vos."
        }
      ]
    }
  },
  {
    "file": "saludo-fin-de-ano",
    "title": "Saludo de fin de año · Lista 404",
    "alt": "¡Felices Fiestas! Saludo de la Lista 404 con su logotipo y un montaje de fotografías.",
    "transcript": "media/pages/saludo-fin-de-ano.json",
    "zoomSrc": "media/pages/saludo-fin-de-ano-hq.webp"
  },
  {
    "file": "gestion-carlos-albisu",
    "original": "svg",
    "title": "La gestión del intendente Carlos Albisu: aprobación, gabinete y expectativas",
    "alt": "Estudio de opinión en Salto con tres gráficas ampliables sobre la gestión de Carlos Albisu, su equipo de gobierno y las expectativas para el resto del período.",
    "transcript": "media/pages/gestion-carlos-albisu.json",
    "reading": {
      "columns": 3,
      "top": 0.17656609745163646,
      "bottom": 0.7931607937879794,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.035048023809401196,
          "y": 0.43522156377084004,
          "w": 0.30276178864471687,
          "h": 0.10911109064305703,
          "src": "media/fotos/gestion-carlos-albisu-1.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de la gestión del intendente Carlos Albisu"
        },
        {
          "x": 0.34861906988539837,
          "y": 0.43522156377084004,
          "w": 0.30276178864471687,
          "h": 0.10911109064305703,
          "src": "media/fotos/gestion-carlos-albisu-2.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de la gestión del equipo de gobierno departamental"
        },
        {
          "x": 0.6621901302782927,
          "y": 0.43522156377084004,
          "w": 0.30276178864471687,
          "h": 0.10911109064305703,
          "src": "media/fotos/gestion-carlos-albisu-3.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de las expectativas sobre la futura gestión de Carlos Albisu"
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "todo-en-vivo",
    "original": "svg",
    "title": "Todo en Vivo · ¡El verano entero en Todo en Vivo!",
    "alt": "Anuncio de Todo en Vivo con el atardecer, un estadio y serpentinas. Programación de fútbol, música y carnaval en enero y febrero. todoenvivo.com.uy.",
    "transcript": "media/pages/todo-en-vivo.json"
  },
  {
    "file": "sergio-bruzzone",
    "original": "svg",
    "title": "Sergio Bruzzone · Desfibriladores y capacitación para ampliar la cardioprotección",
    "alt": "Dr. Sergio Bruzzone, encargado de Salud e Higiene del Gobierno Departamental. Retrato, fachada de la clínica y colocación de un cartel de DEA.",
    "transcript": "media/pages/sergio-bruzzone.json",
    "reading": {
      "columns": 3,
      "top": 0.16963287372971356,
      "bottom": 0.860511330781517,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.624107555806091,
          "y": 0.0,
          "w": 0.36289238489727865,
          "h": 0.15807750085984204,
          "src": "media/fotos/sergio-bruzzone-1.webp",
          "iw": 544,
          "ih": 367,
          "alt": "El Dr. Sergio Bruzzone ante los micrófonos"
        },
        {
          "x": 0.03984418439149251,
          "y": 0.7551359905000081,
          "w": 0.2931694674805343,
          "h": 0.10537534028150881,
          "src": "media/fotos/sergio-bruzzone-2.webp",
          "iw": 600,
          "ih": 334,
          "alt": "Fachada de la clínica"
        },
        {
          "x": 0.666986290860384,
          "y": 0.4052162632089459,
          "w": 0.2931694674805343,
          "h": 0.18929702151430572,
          "src": "media/fotos/sergio-bruzzone-3.jpg",
          "iw": 447,
          "ih": 447,
          "alt": "Instalación de un cartel que señala la ubicación de un desfibrilador externo automático (DEA)"
        }
      ]
    },
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "marcelo-malaquina",
    "original": "svg",
    "title": "Marcelo Malaquina · La ley de descentralización",
    "alt": "Marcelo Malaquina, coordinador de Municipios por la CORE. Fotografías en un estudio de radio, en un encuentro y en una actividad al aire libre.",
    "transcript": "media/pages/marcelo-malaquina.json",
    "reading": {
      "columns": 3,
      "top": 0.24837672179969716,
      "bottom": 0.860511330781517,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.013000002029041335,
          "y": 0.10030063651048458,
          "w": 0.2813384703593987,
          "h": 0.13624338347046416,
          "src": "media/fotos/marcelo-malaquina-1.webp",
          "iw": 1600,
          "ih": 1200,
          "alt": "Marcelo Malaquina en el estudio de radio"
        },
        {
          "x": 0.29863354156643224,
          "y": 0.10030063651048458,
          "w": 0.3069146910329175,
          "h": 0.13624338347046416,
          "src": "media/fotos/marcelo-malaquina-2.webp",
          "iw": 1440,
          "ih": 990,
          "alt": "Marcelo Malaquina junto a otro participante en un encuentro"
        },
        {
          "x": 0.6098433017773419,
          "y": 0.10030063651048458,
          "w": 0.3771566389260277,
          "h": 0.13624338347046416,
          "src": "media/fotos/marcelo-malaquina-3.jpg",
          "iw": 740,
          "ih": 414,
          "alt": "Malaquina en una actividad al aire libre"
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "lista-2030",
    "original": "svg",
    "title": "Un Salto a la Esperanza 2030 · Balance anual de actividades",
    "alt": "Balance anual de la Lista 2030. Ocho fotos del Día de la Familia, el Día Internacional de la Mujer, los plenarios de jóvenes, Octubre Rosa y el encuentro con Martín Lema.",
    "transcript": "media/pages/lista-2030.json",
    "reading": {
      "columns": 3,
      "top": 0.3370721124510039,
      "bottom": 0.7041672375394369,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.5288592283842033,
          "y": 0.0,
          "w": 0.45814071231916614,
          "h": 0.15180871107793678,
          "src": "media/fotos/lista-2030-1.webp",
          "iw": 2048,
          "ih": 1051,
          "alt": "Día de la Familia"
        },
        {
          "x": 0.013000002029041335,
          "y": 0.17260838224370548,
          "w": 0.28803704593249807,
          "h": 0.13340288793308383,
          "src": "media/fotos/lista-2030-2.webp",
          "iw": 2048,
          "ih": 1469,
          "alt": "Día Internacional de la Mujer"
        },
        {
          "x": 0.30533211713953157,
          "y": 0.17260838224370548,
          "w": 0.3283783257009198,
          "h": 0.13340288793308383,
          "src": "media/fotos/lista-2030-3.webp",
          "iw": 1920,
          "ih": 1208,
          "alt": "Día Internacional de la Mujer"
        },
        {
          "x": 0.6380055120184436,
          "y": 0.17260838224370548,
          "w": 0.3489944286849261,
          "h": 0.13340288793308383,
          "src": "media/fotos/lista-2030-4.webp",
          "iw": 2000,
          "ih": 1184,
          "alt": "Plenario de jóvenes en Ceibal"
        },
        {
          "x": 0.013000002029041335,
          "y": 0.7345809789329386,
          "w": 0.2958346151730675,
          "h": 0.14326341115338553,
          "src": "media/fotos/lista-2030-5.webp",
          "iw": 2000,
          "ih": 1500,
          "alt": "Segundo encuentro de jóvenes"
        },
        {
          "x": 0.3131296863801011,
          "y": 0.7345809789329386,
          "w": 0.16640697192965653,
          "h": 0.14326341115338553,
          "src": "media/fotos/lista-2030-6.webp",
          "iw": 1512,
          "ih": 2016,
          "alt": "Octubre Rosa"
        },
        {
          "x": 0.4838317274877497,
          "y": 0.7345809789329386,
          "w": 0.332466172107971,
          "h": 0.14326341115338553,
          "src": "media/fotos/lista-2030-7.webp",
          "iw": 1912,
          "ih": 1276,
          "alt": "Incorporación a ACTIVAR con Martín Lema"
        },
        {
          "x": 0.820592968773713,
          "y": 0.7345809789329386,
          "w": 0.16640697192965653,
          "h": 0.14326341115338553,
          "src": "media/fotos/lista-2030-8.webp",
          "iw": 1500,
          "ih": 2000,
          "alt": "Encuentro con Martín Lema"
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "deporte-salteno-en-el-mundo",
    "original": "svg",
    "title": "Nico C · Un año inolvidable para el deporte salteño, con figuras que brillaron en el mundo",
    "alt": "Nico C. Un año inolvidable para el deporte salteño, con figuras que brillaron en el mundo. Emilia Milich en el podio del Sudamericano de canotaje en Chile. Luciano Pereira en su combate de la Professional Fighters League.",
    "transcript": "media/pages/deporte-salteno-en-el-mundo.json",
    "reading": {
      "columns": 3,
      "top": 0.267160220751429,
      "bottom": 0.860511330781517,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.6904262586599477,
          "y": 0.0,
          "w": 0.2965736820434218,
          "h": 0.23942732586373738,
          "src": "media/fotos/deporte-salteno-en-el-mundo-1.webp",
          "iw": 1638,
          "ih": 2048,
          "alt": "Emilia Milich en el podio del Sudamericano de canotaje en Chile"
        },
        {
          "x": 0.3534152304674897,
          "y": 0.5078644892716736,
          "w": 0.2931694674805343,
          "h": 0.126198020505736,
          "src": "media/fotos/deporte-salteno-en-el-mundo-2.webp",
          "iw": 1080,
          "ih": 720,
          "alt": "Luciano Pereira en su combate de la Professional Fighters League"
        }
      ]
    },
    "footer": {
      "alt": "Biassini & Ríos · Inmobiliaria y gestoría",
      "src": "media/avisos/biassini-rios.webp",
      "iw": 1600,
      "ih": 666,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "deporte-salteno-titulos-y-revelaciones",
    "original": "svg",
    "title": "Nico C · El deporte local dejó su huella con títulos, revelaciones y grandes conquistas colectivas",
    "alt": "Nico C. El deporte local dejó su huella con títulos, revelaciones y grandes conquistas colectivas. Cuerpo técnico de la selección salteña Sub-18, tricampeona del Interior. Bautista Fassana en su moto tras la conquista del campeonato. Mario Furtado con el cinturón de campeón uruguayo de boxeo. Mateo Fontes en competencia en el Campeonato Nacional de Karting.",
    "transcript": "media/pages/deporte-salteno-titulos-y-revelaciones.json",
    "reading": {
      "columns": 3,
      "top": 0.29756658519489065,
      "bottom": 0.860511330781517,
      "margin": 0.03984418439149251,
      "gap": 0.020401578595462867,
      "photos": [
        {
          "x": 0.013000002029041335,
          "y": 0.12803353139817616,
          "w": 0.29329025914271667,
          "h": 0.1420312663664203,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-1.webp",
          "iw": 1024,
          "ih": 768,
          "alt": "Cuerpo técnico de la selección salteña Sub-18, tricampeona del Interior"
        },
        {
          "x": 0.3105853303497502,
          "y": 0.12803353139817616,
          "w": 0.16504116856484954,
          "h": 0.1420312663664203,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-2.webp",
          "iw": 1262,
          "ih": 1682,
          "alt": "Bautista Fassana en su moto tras la conquista del campeonato"
        },
        {
          "x": 0.479921568092592,
          "y": 0.12803353139817616,
          "w": 0.21996770151548617,
          "h": 0.1420312663664203,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-3.webp",
          "iw": 447,
          "ih": 447,
          "alt": "Mario Furtado con el cinturón de campeón uruguayo de boxeo"
        },
        {
          "x": 0.7041843244691731,
          "y": 0.12803353139817616,
          "w": 0.2828156162341965,
          "h": 0.1420312663664203,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-4.webp",
          "iw": 648,
          "ih": 504,
          "alt": "Mateo Fontes en competencia en el Campeonato Nacional de Karting"
        }
      ]
    },
    "footer": {
      "alt": "ABRA · Limpieza y servicios",
      "src": "media/avisos/abra.webp",
      "iw": 220,
      "ih": 220,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "carnaval-2027",
    "original": "svg",
    "title": "Agenda de Carnaval",
    "alt": "Calendario del Carnaval de Salto 2027. Elección de la reina, desfiles de escuelas de samba, concurso de murgas y llamadas al puerto.",
    "transcript": "media/pages/carnaval-2027.json",
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
    }
  },
  {
    "file": "pablo-constenla",
    "title": "Pablo Constenla · Otro año de trabajo y compromiso",
    "alt": "Diputado Pablo Constenla. Fotografías de su actividad parlamentaria y en Salto.",
    "transcript": "media/pages/pablo-constenla.json",
    "zoomSrc": "media/pages/pablo-constenla-hq.webp"
  },
  {
    "file": "agustina-escanellas",
    "original": "svg",
    "title": "Agustina Escanellas · Hacia nuevos desafíos",
    "alt": "Agustina Escanellas presenta el balance de su agrupación y saluda a las familias para 2027. Fotos en sala y en un encuentro, retrato y logo de la Lista 25.",
    "transcript": "media/pages/agustina-escanellas.json",
    "reading": {
      "columns": 2,
      "top": 0.2287963828234556,
      "bottom": 0.6508968669220481,
      "margin": 0.043065486274986575,
      "gap": 0.03078132910894397,
      "photos": [
        {
          "x": 0.487523224911056,
          "y": 0.0,
          "w": 0.49947671579231356,
          "h": 0.21446772046481496,
          "src": "media/fotos/agustina-escanellas-1.webp",
          "iw": 1600,
          "ih": 1064,
          "alt": "Dos integrantes de la agrupación en sala"
        },
        {
          "x": 0.013000002029041335,
          "y": 0.6652255292806887,
          "w": 0.2200315835110602,
          "h": 0.21261886080563552,
          "src": "media/fotos/agustina-escanellas-2.webp",
          "iw": 1015,
          "ih": 1519,
          "alt": "Retrato que acompaña la columna de Agustina Escanellas"
        },
        {
          "x": 0.37859660543147566,
          "y": 0.6781675468949447,
          "w": 0.21587183764596926,
          "h": 0.13958890426804768
        },
        {
          "x": 0.740033462968819,
          "y": 0.6652255292806887,
          "w": 0.2469664777345505,
          "h": 0.21261886080563552,
          "src": "media/fotos/agustina-escanellas-4.webp",
          "iw": 1200,
          "ih": 1600,
          "alt": "Firma de una bandera durante un encuentro al aire libre"
        }
      ]
    },
    "footer": {
      "alt": "Biassini & Ríos · Inmobiliaria y gestoría",
      "src": "media/avisos/biassini-rios.webp",
      "iw": 1600,
      "ih": 666,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "marcelo-garcia-da-rosa",
    "original": "svg",
    "title": "Dr. Marcelo García Da Rosa · Gimnasio Bernasconi",
    "alt": "Marcelo García Da Rosa en el estudio de radio y una vista del proyecto del nuevo Gimnasio Bernasconi.",
    "transcript": "media/pages/marcelo-garcia-da-rosa.json",
    "reading": {
      "columns": 4,
      "top": 0.20060127302096917,
      "bottom": 0.8605110534525681,
      "margin": 0.03984418439149251,
      "gap": 0.015748586985971334,
      "photos": [
        {
          "x": 0.7006620527714797,
          "y": 0.0,
          "w": 0.28633794519947886,
          "h": 0.1885836852363028,
          "src": "media/fotos/marcelo-garcia-da-rosa-1.webp",
          "iw": 1200,
          "ih": 1600
        },
        {
          "x": 0.5078742934929855,
          "y": 0.5318296577700115,
          "w": 0.21826639598028894,
          "h": 0.07866019641470405,
          "src": "media/fotos/marcelo-garcia-da-rosa-2.jpg",
          "iw": 301,
          "ih": 168
        }
      ]
    },
    "footer": {
      "alt": "Felice, San José y Avenida · Sorteo Chevrolet Montana 0 km",
      "src": "media/avisos/felice.webp",
      "iw": 1152,
      "ih": 667,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "marcia-sagradini",
    "original": "svg",
    "title": "Psicóloga Marcia Sagradini · Hiperconectividad y vínculos humanos",
    "alt": "La psicóloga Marcia Sagradini reflexiona sobre la comunicación digital, la soledad y el tiempo que dedicamos a escuchar a los demás. Retrato de la autora.",
    "transcript": "media/pages/marcia-sagradini.json",
    "reading": {
      "columns": 2,
      "top": 0.31661721663447895,
      "bottom": 0.8584313636649401,
      "margin": 0.043065486274986575,
      "gap": 0.03078132910894397,
      "photos": [
        {
          "x": 0.5876604434585876,
          "y": 0.0,
          "w": 0.399339497244782,
          "h": 0.3004396946166589,
          "src": "media/fotos/marcia-sagradini-1.webp",
          "iw": 1338,
          "ih": 1559,
          "alt": "Psicóloga Marcia Sagradini"
        }
      ]
    },
    "footer": {
      "alt": "Crematorio del Norte · La Salteña · Jardín de los Azahares",
      "src": "media/avisos/la-saltena.webp",
      "iw": 794,
      "ih": 134,
      "x": 0.0,
      "w": 1.0,
      "y": 0.881003316848256,
      "h": 0.11899668315174404
    }
  },
  {
    "file": "contraportada",
    "original": "jpg",
    "title": "Contraportada",
    "alt": "Contraportada de Cujó. Dos trabajadores de la construcción en una obra. cujo.com.uy."
  }
].map(({file,original='webp',...page}) => {
  // El video y su zona interactiva comparten posición y tamaño.
  if(page.film && page.reading)page.film.area=page.reading.photos[page.film.photoIndex];
  return {
    ...page, slug:file, src:'media/pages/'+file+'.'+original,
    preview:'media/pages/'+file+'.webp', small:'media/small/'+file+'.webp'
  };
});
