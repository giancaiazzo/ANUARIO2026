// Orden de lectura. Las coordenadas de las fotografías son fracciones de la hoja.
// La página reservada se reemplaza al recibir el material de Daymán.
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
      "top": 0.1394016831266553,
      "bottom": 0.8145431680733977,
      "margin": 0.09124212559885755,
      "gap": 0.01812278825778515,
      "photos": []
    },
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
    "file": "carlos-albisu",
    "original": "svg",
    "title": "Carlos Albisu · Calles y avenidas, la prioridad de la gestión",
    "alt": "Carlos Albisu, intendente de Salto, firma un documento en su despacho. Al pie, cuadrillas y maquinaria trabajan en las calles de Salto.",
    "transcript": "media/pages/carlos-albisu.json",
    "film": {
      "src": "media/obras-salto.mp4",
      "photoIndex": 1
    },
    "reading": {
      "columns": 4,
      "top": 0.13940172705091422,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.6464543767032902,
          "y": 0.0,
          "w": 0.28614927172125376,
          "h": 0.12846825826260724,
          "src": "media/fotos/carlos-albisu-1.jpg",
          "iw": 619,
          "ih": 495
        },
        {
          "x": 0.09124212421889386,
          "y": 0.656237092357295,
          "w": 0.40176311580569773,
          "h": 0.19188693284678293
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "overlay": "media/pages/bisio-capa.svg"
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
      "top": 0.164002031824605,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.6273777585885398,
          "y": 0.0,
          "w": 0.305225889836004,
          "h": 0.15306856303629796,
          "src": "media/fotos/saul-severo-1.jpg",
          "iw": 900,
          "ih": 844
        },
        {
          "x": 0.09124212421889386,
          "y": 0.164002031824605,
          "w": 0.40176311580569773,
          "h": 0.1831356022041422,
          "src": "media/fotos/saul-severo-2.jpg",
          "iw": 900,
          "ih": 675
        },
        {
          "x": 0.5069947599754083,
          "y": 0.6649881496632161,
          "w": 0.40176311580569773,
          "h": 0.1831356022041422,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.13120162545968397,
      "bottom": 0.8506293384646786,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.6470902639737819,
          "y": 0.0,
          "w": 0.2855133844507621,
          "h": 0.12045038115118209,
          "src": "media/fotos/walter-texeira-1.jpg",
          "iw": 532,
          "ih": 375
        },
        {
          "x": 0.09124212421889386,
          "y": 0.13120162545968397,
          "w": 0.40176311580569773,
          "h": 0.1348461150557863,
          "src": "media/fotos/walter-texeira-2.jpg",
          "iw": 819,
          "ih": 1024
        },
        {
          "x": 0.5069947599754083,
          "y": 0.7157832234088922,
          "w": 0.40176311580569773,
          "h": 0.1348461150557863,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.1840467246031678,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.6477261512442734,
          "y": 0.0,
          "w": 0.28487749718027044,
          "h": 0.17220213341583523,
          "src": "media/fotos/maria-eugenia-almiron-1.jpg",
          "iw": 579,
          "ih": 488
        },
        {
          "x": 0.09124212421889386,
          "y": 0.1840467246031678,
          "w": 0.40176311580569773,
          "h": 0.19771356058855155,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.20864702937685856,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.5663325806213391,
          "y": 0.0,
          "w": 0.36627106780320484,
          "h": 0.19680243818952595,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.19133570379537246,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.6222906604246063,
          "y": 0.0,
          "w": 0.31031298799993745,
          "h": 0.17949111260803988,
          "src": "media/fotos/martin-de-abreu-1.jpg",
          "iw": 1075,
          "ih": 880
        },
        {
          "x": 0.09124212421889386,
          "y": 0.19133570379537246,
          "w": 0.40176311580569773,
          "h": 0.15397968543532353,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.19605547569525467,
      "bottom": 0.8295427994717363,
      "margin": 0.10019731573959086,
      "gap": 0.013683033304650639,
      "photos": [
        {
          "x": 0.6531971067470463,
          "y": 0.0,
          "w": 0.26992892973719895,
          "h": 0.18447037940417144,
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
      "x": 0.3310558127245371,
      "w": 0.6689441872754629,
      "y": 0.8494112769485904,
      "h": 0.15058872305140963
    },
    "remote": {
      "id": "1Q439m1RrpU",
      "title": "Termas del Daymán",
      "credit": "VTV Uruguay",
      "year": 2025,
      "start": 21,
      "duration": 18,
      "area": {
        "x": 0,
        "y": 0.8494112769485904,
        "w": 0.32664609050231486,
        "h": 0.13163349915764927
      },
      "linkHeight": 0.01895522389376036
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
      "top": 0.17912341188520994,
      "bottom": 0.8295427994717363,
      "margin": 0.10019731573959086,
      "gap": 0.013683033304650639,
      "photos": [
        {
          "x": 0.6892705581865799,
          "y": 0.0,
          "w": 0.23385547829766545,
          "h": 0.1675383155941267,
          "src": "media/fotos/ignacio-cujo-1.webp",
          "iw": 200,
          "ih": 200
        },
        {
          "x": 0.10019731573959086,
          "y": 0.17912341188520994,
          "w": 0.3929611676080838,
          "h": 0.18768301572181412,
          "src": "media/fotos/ignacio-cujo-2.webp",
          "iw": 960,
          "ih": 640
        },
        {
          "x": 0.7101635549130867,
          "y": 0.6589508307275306,
          "w": 0.18963900495611066,
          "h": 0.17059223609258156,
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
      "x": 0.3310558127245371,
      "w": 0.6689441872754629,
      "y": 0.8494112769485904,
      "h": 0.15058872305140963
    },
    "remote": {
      "id": "4WHmuFTxhGU",
      "title": "Cujó sobre Av. Apolón",
      "credit": "Canal 4 HD Salto",
      "year": 2023,
      "start": 12,
      "duration": 16,
      "area": {
        "x": 0,
        "y": 0.8494112769485904,
        "w": 0.32664609050231486,
        "h": 0.13163349915764927
      },
      "linkHeight": 0.01895522389376036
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
      "top": 0.21320264137198647,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.7208531873508162,
          "y": 0.0,
          "w": 0.2117504610737278,
          "h": 0.20226917258367946,
          "src": "media/fotos/lucia-molinari-1.webp",
          "iw": 1200,
          "ih": 1600
        },
        {
          "x": 0.5069947599754083,
          "y": 0.6322512485295072,
          "w": 0.40176311580569773,
          "h": 0.21587277667457083,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.19361350979293643,
      "bottom": 0.8454359407902328,
      "margin": 0.09664716601807309,
      "gap": 0.02670726536065035,
      "photos": [
        {
          "x": 0.09664716601807309,
          "y": 0.4696835966976881,
          "w": 0.3899991758661109,
          "h": 0.15716390332911015,
          "src": "media/fotos/mgap-salto-1.jpg",
          "iw": 1920,
          "ih": 1080
        },
        {
          "x": 0.5133536072448344,
          "y": 0.4696835966976881,
          "w": 0.3899991758661109,
          "h": 0.15773032990213637,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "photoIndex": 1
    },
    "reading": {
      "columns": 3,
      "top": 0.23279177295103654,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.017168956303275227,
      "photos": [
        {
          "x": 0.7017765183650841,
          "y": 0.0,
          "w": 0.23082707918847806,
          "h": 0.2204916205641911,
          "src": "media/fotos/jorge-rodriguez-1.webp",
          "iw": 1536,
          "ih": 2048
        },
        {
          "x": 0.09124212421889386,
          "y": 0.5156305152683572,
          "w": 0.2610592584556449,
          "h": 0.33249350993572063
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.1746676056194087,
      "bottom": 0.8295427994717363,
      "margin": 0.10019731573959086,
      "gap": 0.013683033304650639,
      "photos": [
        {
          "x": 0.6469569594084605,
          "y": 0.0,
          "w": 0.27616902731930015,
          "h": 0.16308250932832546,
          "src": "media/fotos/pablo-bonet-1.webp",
          "iw": 882,
          "ih": 727
        },
        {
          "x": 0.10019731573959086,
          "y": 0.1746676056194087,
          "w": 0.39296114272984145,
          "h": 0.18633402928645534,
          "src": "media/fotos/pablo-bonet-2.webp",
          "iw": 1600,
          "ih": 1059
        },
        {
          "x": 0.10019731573959086,
          "y": 0.6711855301024924,
          "w": 0.39296114272984145,
          "h": 0.1583575367176197,
          "src": "media/fotos/pablo-bonet-3.webp",
          "iw": 1600,
          "ih": 900
        },
        {
          "x": 0.5068414917740829,
          "y": 0.6966548741597497,
          "w": 0.39296114272984145,
          "h": 0.13288819266036248,
          "src": "media/fotos/pablo-bonet-4.webp",
          "iw": 1305,
          "ih": 616
        },
        {
          "x": 0.710163579791329,
          "y": 0.5166586411199696,
          "w": 0.1896390547125954,
          "h": 0.17197578176133793,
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
      "x": 0.3310558127245371,
      "w": 0.6689441872754629,
      "y": 0.8494112769485904,
      "h": 0.15058872305140963
    },
    "remote": {
      "id": "57nkwTxxnLg",
      "title": "Gala en el Larrañaga",
      "credit": "VTV Uruguay",
      "year": 2025,
      "start": 25,
      "duration": 21,
      "area": {
        "x": 0,
        "y": 0.8494112769485904,
        "w": 0.32664609050231486,
        "h": 0.13163349915764927
      },
      "linkHeight": 0.01895522389376036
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
      "margin": 0.03160300743038151,
      "rightMargin": 0.6467470069012148,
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
      "top": 0.2501030985325226,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.017168956303275227,
      "photos": [
        {
          "x": 0.700042937052779,
          "y": 0.0,
          "w": 0.23256067321852872,
          "h": 0.2378029461456772,
          "src": "media/fotos/marcelo-alario-1.webp",
          "iw": 1121,
          "ih": 1600
        },
        {
          "x": 0.09124212421889386,
          "y": 0.5987538881966754,
          "w": 0.2610592584556449,
          "h": 0.24937013700740246,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
    }
  },
  {
    "file": "varela-minutti",
    "original": "svg",
    "title": "Varela Minutti · «La vida real está afuera del microclima político».",
    "alt": "Varela Minutti, de camisa azul, sentado en una sala de sesiones. Columna «La vida real está afuera del microclima político».",
    "transcript": "media/pages/varela-minutti.json",
    "reading": {
      "columns": 3,
      "top": 0.2492830883733996,
      "bottom": 0.848124025204078,
      "margin": 0.09124212421889386,
      "gap": 0.01812278720901274,
      "photos": [
        {
          "x": 0.5125700160791529,
          "y": 0.0,
          "w": 0.42003358147440945,
          "h": 0.23506957894860045,
          "src": "media/fotos/varela-minutti-1.webp",
          "iw": 1179,
          "ih": 921,
          "alt": "Varela Minutti"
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
    }
  },
  {
    "file": "opp-salto",
    "original": "svg",
    "title": "Mijail Pastorino · OPP: obras, empleo e inversión impulsan el desarrollo departamental.",
    "alt": "Mijail Pastorino habla con un micrófono y aparece en otra foto al aire libre. Nota sobre la OPP, las obras y el empleo en Salto.",
    "transcript": "media/pages/opp-salto.json",
    "reading": {
      "columns": 2,
      "top": 0.26372437839795504,
      "bottom": 0.8460739998062704,
      "margin": 0.09410361693610639,
      "gap": 0.027343152631142027,
      "photos": [
        {
          "x": 0.5833628117576839,
          "y": 0.0,
          "w": 0.3492407857958785,
          "h": 0.2487364149339842,
          "src": "media/fotos/opp-salto-1.webp",
          "iw": 1024,
          "ih": 1018,
          "alt": "Mijail Pastorino al micrófono"
        },
        {
          "x": 0.5136715508800802,
          "y": 0.6353262775149945,
          "w": 0.3922247813128317,
          "h": 0.21074772229127592,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.2730586724851643,
      "bottom": 0.8491718159629574,
      "margin": 0.09410361693610639,
      "gap": 0.027343152631142027,
      "photos": [
        {
          "x": 0.06739635157545604,
          "y": 0.07653428151814898,
          "w": 0.43069596117757813,
          "h": 0.17356410651157064,
          "src": "media/fotos/hospital-y-rap-salto-1.webp",
          "iw": 1024,
          "ih": 576,
          "alt": "Dra. Gabriela González, directora del Hospital Regional de Salto"
        },
        {
          "x": 0.5019076363759842,
          "y": 0.07653428151814898,
          "w": 0.43069596117757813,
          "h": 0.17356410651157064,
          "src": "media/fotos/hospital-y-rap-salto-2.webp",
          "iw": 1024,
          "ih": 576,
          "alt": "Corte de cinta en el área de fisioterapia del Hospital Regional de Salto"
        },
        {
          "x": 0.4631942852031438,
          "y": 0.5119596760124752,
          "w": 0.262591161761241,
          "h": 0.12345708506796652,
          "src": "media/fotos/hospital-y-rap-salto-3.webp",
          "iw": 1600,
          "ih": 1050,
          "alt": "Dr. Roberto Varela, director de la RAP Salto, en conferencia de prensa"
        },
        {
          "x": 0.7288377058627449,
          "y": 0.5119596760124752,
          "w": 0.20376589169081746,
          "h": 0.12345708506796652,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
    }
  },
  {
    "file": "dayman",
    "title": "Daymán",
    "alt": "Página en blanco reservada para Daymán."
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
    "title": "La gestión del Intendente Carlos Albisu: aprobación, gabinete y expectativas",
    "alt": "Estudio de opinión en Salto con tres gráficas ampliables sobre la gestión de Carlos Albisu, su equipo de gobierno y las expectativas para el resto del período.",
    "transcript": "media/pages/gestion-carlos-albisu.json",
    "reading": {
      "columns": 3,
      "top": 0.1740243782138864,
      "bottom": 0.7817430183639503,
      "margin": 0.09124212421889386,
      "gap": 0.01812278720901274,
      "photos": [
        {
          "x": 0.08698167950659963,
          "y": 0.4289564254612446,
          "w": 0.2689442606097417,
          "h": 0.10754040543144491,
          "src": "media/fotos/gestion-carlos-albisu-1.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de la gestión del intendente Carlos Albisu"
        },
        {
          "x": 0.3655278379007656,
          "y": 0.4289564254612446,
          "w": 0.2689442606097417,
          "h": 0.10754040543144491,
          "src": "media/fotos/gestion-carlos-albisu-2.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de la gestión del equipo de gobierno departamental"
        },
        {
          "x": 0.6440740090126769,
          "y": 0.4289564254612446,
          "w": 0.2689442606097417,
          "h": 0.10754040543144491,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.1671909602211945,
      "bottom": 0.848124025204078,
      "margin": 0.09124212421889386,
      "gap": 0.01812278720901274,
      "photos": [
        {
          "x": 0.6102451368839006,
          "y": 0.0,
          "w": 0.32235846066966173,
          "h": 0.1558019302333747,
          "src": "media/fotos/sergio-bruzzone-1.webp",
          "iw": 544,
          "ih": 367,
          "alt": "El Dr. Sergio Bruzzone ante los micrófonos"
        },
        {
          "x": 0.09124212421889386,
          "y": 0.7442655929442313,
          "w": 0.26042337118515324,
          "h": 0.10385843225984666,
          "src": "media/fotos/sergio-bruzzone-2.webp",
          "iw": 600,
          "ih": 334,
          "alt": "Fachada de la clínica"
        },
        {
          "x": 0.6483344537249711,
          "y": 0.39938305974286437,
          "w": 0.26042337118515324,
          "h": 0.18657203700042707,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.24480126818136871,
      "bottom": 0.848124025204078,
      "margin": 0.09124212421889386,
      "gap": 0.01812278720901274,
      "photos": [
        {
          "x": 0.06739635157545604,
          "y": 0.09885678029427578,
          "w": 0.24991385878181077,
          "h": 0.13428212117956548,
          "src": "media/fotos/marcelo-malaquina-1.webp",
          "iw": 1600,
          "ih": 1200,
          "alt": "Marcelo Malaquina en el estudio de radio"
        },
        {
          "x": 0.32112553398021687,
          "y": 0.09885678029427578,
          "w": 0.2726332970207721,
          "h": 0.13428212117956548,
          "src": "media/fotos/marcelo-malaquina-2.webp",
          "iw": 1440,
          "ih": 990,
          "alt": "Marcelo Malaquina junto a otro participante en un encuentro"
        },
        {
          "x": 0.597574154623939,
          "y": 0.09885678029427578,
          "w": 0.3350294429296233,
          "h": 0.13428212117956548,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.3322198634343973,
      "bottom": 0.6940305496923401,
      "margin": 0.09124212421889386,
      "gap": 0.01812278720901274,
      "photos": [
        {
          "x": 0.5256357444388902,
          "y": 0.0,
          "w": 0.40696785311467204,
          "h": 0.1496233814649825,
          "src": "media/fotos/lista-2030-1.webp",
          "iw": 2048,
          "ih": 1051,
          "alt": "Día de la Familia"
        },
        {
          "x": 0.06739635157545604,
          "y": 0.1701236354430581,
          "w": 0.2558642247864183,
          "h": 0.13148251538407957,
          "src": "media/fotos/lista-2030-2.webp",
          "iw": 2048,
          "ih": 1469,
          "alt": "Día Internacional de la Mujer"
        },
        {
          "x": 0.32707589998482434,
          "y": 0.1701236354430581,
          "w": 0.2916995120197771,
          "h": 0.13148251538407957,
          "src": "media/fotos/lista-2030-3.webp",
          "iw": 1920,
          "ih": 1208,
          "alt": "Día Internacional de la Mujer"
        },
        {
          "x": 0.6225907356275515,
          "y": 0.1701236354430581,
          "w": 0.3100128619260108,
          "h": 0.13148251538407957,
          "src": "media/fotos/lista-2030-4.webp",
          "iw": 2000,
          "ih": 1184,
          "alt": "Plenario de jóvenes en Ceibal"
        },
        {
          "x": 0.06739635157545604,
          "y": 0.7240064766202817,
          "w": 0.2627908303641754,
          "h": 0.14120109356552585,
          "src": "media/fotos/lista-2030-5.webp",
          "iw": 2000,
          "ih": 1500,
          "alt": "Segundo encuentro de jóvenes"
        },
        {
          "x": 0.3340025055625815,
          "y": 0.7240064766202817,
          "w": 0.14781984287470773,
          "h": 0.14120109356552585,
          "src": "media/fotos/lista-2030-6.webp",
          "iw": 1512,
          "ih": 2016,
          "alt": "Octubre Rosa"
        },
        {
          "x": 0.4856376720602392,
          "y": 0.7240064766202817,
          "w": 0.2953307589956652,
          "h": 0.14120109356552585,
          "src": "media/fotos/lista-2030-7.webp",
          "iw": 1912,
          "ih": 1276,
          "alt": "Incorporación a ACTIVAR con Martín Lema"
        },
        {
          "x": 0.7847837546788545,
          "y": 0.7240064766202817,
          "w": 0.14781984287470773,
          "h": 0.14120109356552585,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.25754560216331185,
      "bottom": 0.8295430668201123,
      "margin": 0.10019731573959086,
      "gap": 0.0177257476901156,
      "photos": [
        {
          "x": 0.665450325266967,
          "y": 0.0,
          "w": 0.2576756614607936,
          "h": 0.23081076456850438,
          "src": "media/fotos/deporte-salteno-en-el-mundo-1.webp",
          "iw": 1638,
          "ih": 2048,
          "alt": "Emilia Milich en el podio del Sudamericano de canotaje en Chile"
        },
        {
          "x": 0.37264100041136683,
          "y": 0.48958735450564406,
          "w": 0.25471793698166034,
          "h": 0.12165637942486955,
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
      "x": 0.3310558127245371,
      "w": 0.6689441872754629,
      "y": 0.8494112769485904,
      "h": 0.15058872305140963
    },
    "remote": {
      "id": "d9Ne0rcTKW0",
      "title": "Tomás Granzella",
      "credit": "VTV Uruguay",
      "year": 2026,
      "start": 17,
      "duration": 18,
      "area": {
        "x": 0,
        "y": 0.8494112769485904,
        "w": 0.32664609050231486,
        "h": 0.13163349915764927
      },
      "linkHeight": 0.01895522389376036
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
      "top": 0.28685769592548377,
      "bottom": 0.8295430668201123,
      "margin": 0.10019731573959086,
      "gap": 0.0177257476901156,
      "photos": [
        {
          "x": 0.07687396351575454,
          "y": 0.12342583356269443,
          "w": 0.25482288584710705,
          "h": 0.13691981508127196,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-1.webp",
          "iw": 1024,
          "ih": 768,
          "alt": "Cuerpo técnico de la selección salteña Sub-18, tricampeona del Interior"
        },
        {
          "x": 0.3354285857186754,
          "y": 0.12342583356269443,
          "w": 0.14339469363968543,
          "h": 0.13691981508127196,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-2.webp",
          "iw": 1262,
          "ih": 1682,
          "alt": "Bautista Fassana en su moto tras la conquista del campeonato"
        },
        {
          "x": 0.48255501571417464,
          "y": 0.12342583356269443,
          "w": 0.19111717060489086,
          "h": 0.13691981508127196,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-3.webp",
          "iw": 447,
          "ih": 447,
          "alt": "Mario Furtado con el cinturón de campeón uruguayo de boxeo"
        },
        {
          "x": 0.6774039102357581,
          "y": 0.12342583356269443,
          "w": 0.24572207649200253,
          "h": 0.13691981508127196,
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
      "x": 0.3310558127245371,
      "w": 0.6689441872754629,
      "y": 0.8494112769485904,
      "h": 0.15058872305140963
    },
    "remote": {
      "id": "JLIUj-yntQs",
      "title": "Salto y Soriano · Sub-18",
      "credit": "OFI TV",
      "year": 2026,
      "start": 2400,
      "duration": 22,
      "area": {
        "x": 0,
        "y": 0.8494112769485904,
        "w": 0.32664609050231486,
        "h": 0.13163349915764927
      },
      "linkHeight": 0.01895522389376036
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
      "top": 0.22550279375883184,
      "bottom": 0.641527021225027,
      "margin": 0.09410361693610639,
      "gap": 0.027343152631142027,
      "photos": [
        {
          "x": 0.48891684097220156,
          "y": 0.0,
          "w": 0.4436867565813607,
          "h": 0.21138039657393531,
          "src": "media/fotos/agustina-escanellas-1.webp",
          "iw": 1600,
          "ih": 1064,
          "alt": "Dos integrantes de la agrupación en sala"
        },
        {
          "x": 0.06739635157545604,
          "y": 0.6556494184099235,
          "w": 0.1954547560412734,
          "h": 0.20955815177588413,
          "src": "media/fotos/agustina-escanellas-2.webp",
          "iw": 1015,
          "ih": 1519,
          "alt": "Retrato que acompaña la columna de Agustina Escanellas"
        },
        {
          "x": 0.39215697815136336,
          "y": 0.6684051319962817,
          "w": 0.1917596405479371,
          "h": 0.13757948225286307
        },
        {
          "x": 0.7132224892339343,
          "y": 0.6556494184099235,
          "w": 0.2193811083196279,
          "h": 0.20955815177588413,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.19771356058855155,
      "bottom": 0.8481237518673582,
      "margin": 0.09124212421889386,
      "gap": 0.013989519950816851,
      "photos": [
        {
          "x": 0.6782487402278738,
          "y": 0.0,
          "w": 0.25435490819667006,
          "h": 0.18586896940121897,
          "src": "media/fotos/marcelo-garcia-da-rosa-1.webp",
          "iw": 1200,
          "ih": 1600
        },
        {
          "x": 0.5069947599754083,
          "y": 0.5241738184448526,
          "w": 0.19388673433871337,
          "h": 0.0775278604942864,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.24158410410163336,
      "bottom": 0.7176057415436632,
      "margin": 0.09124212421889386,
      "gap": 0.01812278720901274,
      "photos": [
        {
          "x": 0.5472768577622972,
          "y": 0.0,
          "w": 0.385326739791265,
          "h": 0.22914728335493417,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
      "top": 0.3120594216662622,
      "bottom": 0.8460739998062704,
      "margin": 0.09410361693610639,
      "gap": 0.027343152631142027,
      "photos": [
        {
          "x": 0.5778690509665256,
          "y": 0.0,
          "w": 0.35473454658703674,
          "h": 0.29611477968331457,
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
      "y": 0.8683665008291874,
      "h": 0.1316334991708126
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
