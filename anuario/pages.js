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
      "top": 0.16111940298507463,
      "bottom": 0.9414427860696518,
      "margin": 0.02756076388888889,
      "gap": 0.020946180555555558,
      "photos": []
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
      "top": 0.1658582597225476,
      "bottom": 0.9849937748730416,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6325231672875663,
          "y": 0,
          "w": 0.36747683271243364,
          "h": 0.15796024579054802,
          "src": "media/fotos/carlos-albisu-1.jpg",
          "iw": 619,
          "ih": 495,
          "light": 1,
          "contrast": 1.04
        },
        {
          "x": 0.027560762293937367,
          "y": 0.7632126361692003,
          "w": 0.46435474743317434,
          "h": 0.22178145462433893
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
      "top": 0.19534417249574912,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6060648352301943,
          "y": 0,
          "w": 0.3939351647698058,
          "h": 0.18744615856374947,
          "src": "media/fotos/saul-severo-1.jpg",
          "iw": 900,
          "ih": 844,
          "light": 0.95,
          "contrast": 1.04
        },
        {
          "x": 0.027560762293937367,
          "y": 0.19534417249574912,
          "w": 0.46435474743317434,
          "h": 0.21166673336099392,
          "src": "media/fotos/saul-severo-2.jpg",
          "iw": 900,
          "ih": 675,
          "light": 0.98,
          "contrast": 1.04
        },
        {
          "x": 0.5080844902728883,
          "y": 0.7743801095054142,
          "w": 0.46435474743317434,
          "h": 0.21166673336099392,
          "src": "media/fotos/saul-severo-3.jpg",
          "iw": 900,
          "ih": 675,
          "light": 0.98,
          "contrast": 1.02
        }
      ]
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
      "top": 0.15638064479593594,
      "bottom": 0.9878897127672841,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6185590468746639,
          "y": 0,
          "w": 0.38144095312533605,
          "h": 0.14869324452897215,
          "src": "media/fotos/walter-texeira-1.jpg",
          "iw": 532,
          "ih": 375
        },
        {
          "x": 0.027560762293937367,
          "y": 0.15638064479593594,
          "w": 0.46435474743317434,
          "h": 0.155854112126503,
          "src": "media/fotos/walter-texeira-2.jpg",
          "iw": 819,
          "ih": 1024,
          "light": 0.9,
          "contrast": 1
        },
        {
          "x": 0.5080844902728883,
          "y": 0.8320356006407811,
          "w": 0.46435474743317434,
          "h": 0.155854112126503,
          "src": "media/fotos/walter-texeira-3.jpg",
          "iw": 2048,
          "ih": 1637,
          "light": 1,
          "contrast": 1.04
        }
      ]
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
      "top": 0.21851167564968874,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.635462982017317,
          "y": 0,
          "w": 0.36453701798268295,
          "h": 0.20956059339251004,
          "src": "media/fotos/maria-eugenia-almiron-1.jpg",
          "iw": 579,
          "ih": 488,
          "light": 0.86,
          "contrast": 1.04
        },
        {
          "x": 0.027560762293937367,
          "y": 0.21851167564968874,
          "w": 0.46435474743317434,
          "h": 0.22851582656385913,
          "src": "media/fotos/maria-eugenia-almiron-2.jpg",
          "iw": 1600,
          "ih": 1204
        }
      ]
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
      "top": 0.24694452042952375,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.5457986356095664,
          "y": 0,
          "w": 0.45420136439043357,
          "h": 0.23799343817234506,
          "src": "media/fotos/gustavo-fernandez-1.webp",
          "iw": 1600,
          "ih": 1200,
          "light": 1,
          "contrast": 1.04
        }
      ]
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
      "top": 0.22588315425775485,
      "bottom": 0.9849937748730416,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6060648355704504,
          "y": 0,
          "w": 0.3939351644295495,
          "h": 0.21693207200057613,
          "src": "media/fotos/martin-de-abreu-1.jpg",
          "iw": 1075,
          "ih": 880,
          "light": 1,
          "contrast": 1.02
        },
        {
          "x": 0.027560762293937367,
          "y": 0.22588315425775485,
          "w": 0.46435474743317434,
          "h": 0.17796854695526354,
          "src": "media/fotos/martin-de-abreu-2.jpg",
          "iw": 739,
          "ih": 415,
          "light": 1,
          "contrast": 1.02
        }
      ]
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
      "top": 0.23746690550291208,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6428125184589055,
          "y": 0,
          "w": 0.3571874815410944,
          "h": 0.22851582324573338,
          "src": "media/fotos/turismo-salto-1.jpg",
          "iw": 1063,
          "ih": 1600,
          "light": 0.95,
          "contrast": 1
        }
      ]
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
      "top": 0.21166673336099392,
      "bottom": 0.9802549689028923,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.7236574233994546,
          "y": 0,
          "w": 0.2763425766005453,
          "h": 0.19797684513366595,
          "src": "media/fotos/ignacio-cujo-1.webp",
          "iw": 200,
          "ih": 200
        },
        {
          "x": 0.027560762293937367,
          "y": 0.21166673336099392,
          "w": 0.46435474743317434,
          "h": 0.22178145462433893,
          "src": "media/fotos/ignacio-cujo-2.webp",
          "iw": 960,
          "ih": 640,
          "light": 0.95,
          "contrast": 1
        },
        {
          "x": 0.7483462807669976,
          "y": 0.7786696798461678,
          "w": 0.22409280994833275,
          "h": 0.2015856049772221,
          "src": "media/fotos/ignacio-cujo-3.webp",
          "iw": 399,
          "ih": 501,
          "light": 1,
          "contrast": 1.02
        }
      ]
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
      "top": 0.2522098620554191,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.7317419123113177,
          "y": 0,
          "w": 0.26825808768868226,
          "h": 0.24431184812341952,
          "src": "media/fotos/lucia-molinari-1.webp",
          "iw": 1200,
          "ih": 1600,
          "light": 1,
          "contrast": 1.02
        },
        {
          "x": 0.5080844902728883,
          "y": 0.7365430486612325,
          "w": 0.46435474743317434,
          "h": 0.24950411012567317,
          "src": "media/fotos/lucia-molinari-2.webp",
          "iw": 900,
          "ih": 675,
          "light": 0.95,
          "contrast": 1
        }
      ]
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
      "top": 0.22377701910055328,
      "bottom": 0.977148417343614,
      "margin": 0.0338078684138965,
      "gap": 0.030868053769209848,
      "photos": [
        {
          "x": 0.0338078684138965,
          "y": 0.5428567216298128,
          "w": 0.4507580753033521,
          "h": 0.18164884173014914,
          "src": "media/fotos/mgap-salto-1.jpg",
          "iw": 1920,
          "ih": 1080,
          "light": 0.98,
          "contrast": 1
        },
        {
          "x": 0.5154339974864585,
          "y": 0.5428567216298128,
          "w": 0.4507580753033521,
          "h": 0.18230351324654648,
          "src": "media/fotos/mgap-salto-2.jpg",
          "iw": 1449,
          "ih": 818,
          "light": 0.95,
          "contrast": 1.02
        }
      ]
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
      "top": 0.27379776305340275,
      "bottom": 0.9849937748730416,
      "margin": 0.027560762293937367,
      "gap": 0.019843748851634903,
      "photos": [
        {
          "x": 0.7111631510872822,
          "y": 0,
          "w": 0.2888368489127178,
          "h": 0.26432014663363446,
          "src": "media/fotos/jorge-rodriguez-1.webp",
          "iw": 1536,
          "ih": 2048
        },
        {
          "x": 0.027560762293937367,
          "y": 0.6007006259249515,
          "w": 0.3017303014044964,
          "h": 0.3842934648685876
        }
      ]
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
      "top": 0.2121932656986143,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6398483771032264,
          "y": 0,
          "w": 0.36015162289677366,
          "h": 0.20324218344143558,
          "src": "media/fotos/pablo-bonet-1.webp",
          "iw": 882,
          "ih": 727,
          "light": 1,
          "contrast": 1.02
        },
        {
          "x": 0.027560762293937367,
          "y": 0.2121932656986143,
          "w": 0.46435471803502787,
          "h": 0.22018738297778237,
          "src": "media/fotos/pablo-bonet-2.webp",
          "iw": 1600,
          "ih": 1059,
          "light": 0.825,
          "contrast": 1.04
        },
        {
          "x": 0.027560762293937367,
          "y": 0.7989190656619675,
          "w": 0.46435471803502787,
          "h": 0.18712809312493814,
          "src": "media/fotos/pablo-bonet-3.webp",
          "iw": 1600,
          "ih": 900,
          "light": 0.86,
          "contrast": 1.02
        },
        {
          "x": 0.5080844608747418,
          "y": 0.8290157057421692,
          "w": 0.46435471803502787,
          "h": 0.15703145304473645,
          "src": "media/fotos/pablo-bonet-4.webp",
          "iw": 1305,
          "ih": 616,
          "light": 0.825,
          "contrast": 1.065
        },
        {
          "x": 0.7483463101651441,
          "y": 0.6163175762021285,
          "w": 0.22409286874462564,
          "h": 0.20322051461342916,
          "src": "media/fotos/pablo-bonet-5.webp",
          "iw": 1264,
          "ih": 1600
        }
      ]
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
          "ih": 1200,
          "light": 0.9,
          "contrast": 1.065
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
      "top": 0.29485912922517166,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.019843748851634903,
      "photos": [
        {
          "x": 0.7106293984254569,
          "y": 0,
          "w": 0.28937060157454303,
          "h": 0.2853815128054034,
          "src": "media/fotos/marcelo-alario-1.webp",
          "iw": 1121,
          "ih": 1600,
          "light": 1,
          "contrast": 1.02
        },
        {
          "x": 0.027560762293937367,
          "y": 0.6978270548701233,
          "w": 0.3017303014044964,
          "h": 0.2882201039167823,
          "src": "media/fotos/marcelo-alario-2.webp",
          "iw": 768,
          "ih": 1024
        }
      ]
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
      "top": 0.28811949376899476,
      "bottom": 0.98025528482339,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0.5145283287888698,
          "y": 0,
          "w": 0.4854716124148372,
          "h": 0.27169162789620116,
          "src": "media/fotos/varela-minutti-1.webp",
          "iw": 1179,
          "ih": 921,
          "alt": "Varela Minutti"
        }
      ]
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
      "top": 0.304810626723083,
      "bottom": 0.977885881091737,
      "margin": 0.030868053769209848,
      "gap": 0.03160300743038151,
      "photos": [
        {
          "x": 0.5963501025260357,
          "y": 0,
          "w": 0.40364983867767135,
          "h": 0.28748765277388727,
          "src": "media/fotos/opp-salto-1.webp",
          "iw": 1024,
          "ih": 1018,
          "alt": "Mijail Pastorino al micrófono",
          "light": 0.98,
          "contrast": 1.02
        },
        {
          "x": 0.5158014743170443,
          "y": 0.7343052697645129,
          "w": 0.4533304131174529,
          "h": 0.24358061132722414,
          "src": "media/fotos/opp-salto-2.webp",
          "iw": 1600,
          "ih": 1200,
          "alt": "Mijail Pastorino junto a dos personas al aire libre"
        }
      ]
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
      "top": 0.3155991326929274,
      "bottom": 0.9814663133973459,
      "margin": 0.030868053769209848,
      "gap": 0.03160300743038151,
      "photos": [
        {
          "x": 0,
          "y": 0.08845773931504224,
          "w": 0.49779510961833856,
          "h": 0.20060407158337248,
          "src": "media/fotos/hospital-y-rap-salto-1.webp",
          "iw": 1024,
          "ih": 576,
          "alt": "Dra. Gabriela González, directora del Hospital Regional de Salto",
          "light": 0.95,
          "contrast": 1
        },
        {
          "x": 0.5022048315853685,
          "y": 0.08845773931504224,
          "w": 0.49779510961833856,
          "h": 0.20060407158337248,
          "src": "media/fotos/hospital-y-rap-salto-2.webp",
          "iw": 1024,
          "ih": 576,
          "alt": "Corte de cinta en el área de fisioterapia del Hospital Regional de Salto",
          "light": 0.98,
          "contrast": 1
        },
        {
          "x": 0.4574602353321623,
          "y": 0.5917190919181218,
          "w": 0.30350086357055184,
          "h": 0.14269075806176457,
          "src": "media/fotos/hospital-y-rap-salto-3.webp",
          "iw": 1600,
          "ih": 1050,
          "alt": "Dr. Roberto Varela, director de la RAP Salto, en conferencia de prensa"
        },
        {
          "x": 0.7644888764763381,
          "y": 0.5917190919181218,
          "w": 0.23551106472736894,
          "h": 0.14269075806176457,
          "src": "media/fotos/hospital-y-rap-salto-4.webp",
          "iw": 2048,
          "ih": 1732,
          "alt": "Equipo de salud junto a la policlínica de Laureles",
          "light": 0.98,
          "contrast": 1
        }
      ]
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
      "top": 0.20113605010920318,
      "bottom": 0.9035326230036457,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0.022636572764087225,
          "y": 0.49578456749430816,
          "w": 0.3108437268030251,
          "h": 0.12429438103803052,
          "src": "media/fotos/gestion-carlos-albisu-1.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de la gestión del intendente Carlos Albisu"
        },
        {
          "x": 0.3445780998508044,
          "y": 0.49578456749430816,
          "w": 0.3108437268030251,
          "h": 0.12429438103803052,
          "src": "media/fotos/gestion-carlos-albisu-2.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de la gestión del equipo de gobierno departamental"
        },
        {
          "x": 0.6665196416365947,
          "y": 0.49578456749430816,
          "w": 0.3108437268030251,
          "h": 0.12429438103803052,
          "src": "media/fotos/gestion-carlos-albisu-3.png",
          "iw": 1376,
          "ih": 768,
          "alt": "Evolución de las expectativas sobre la futura gestión de Carlos Albisu"
        }
      ]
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
      "top": 0.19323803767036013,
      "bottom": 0.98025528482339,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0.627420489038166,
          "y": 0,
          "w": 0.37257945216554095,
          "h": 0.1800746836056217,
          "src": "media/fotos/sergio-bruzzone-1.webp",
          "iw": 544,
          "ih": 367,
          "alt": "El Dr. Sergio Bruzzone ante los micrófonos"
        },
        {
          "x": 0.027560762293937367,
          "y": 0.8602165003169736,
          "w": 0.30099534774332476,
          "h": 0.12003878450641634,
          "src": "media/fotos/sergio-bruzzone-2.webp",
          "iw": 600,
          "ih": 334,
          "alt": "Fachada de la clínica"
        },
        {
          "x": 0.6714438311664449,
          "y": 0.4616038967740305,
          "w": 0.30099534774332476,
          "h": 0.2156385385096556,
          "src": "media/fotos/sergio-bruzzone-3.jpg",
          "iw": 447,
          "ih": 447,
          "alt": "Instalación de un cartel que señala la ubicación de un desfibrilador externo automático (DEA)",
          "light": 1,
          "contrast": 1.02
        }
      ]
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
      "top": 0.2829394401467556,
      "bottom": 0.98025528482339,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0,
          "y": 0.11425791328192957,
          "w": 0.28884853339996913,
          "h": 0.1552022523025339,
          "src": "media/fotos/marcelo-malaquina-1.webp",
          "iw": 1600,
          "ih": 1200,
          "alt": "Marcelo Malaquina en el estudio de radio"
        },
        {
          "x": 0.2932582553669991,
          "y": 0.11425791328192957,
          "w": 0.3151074869729463,
          "h": 0.1552022523025339,
          "src": "media/fotos/marcelo-malaquina-2.webp",
          "iw": 1440,
          "ih": 990,
          "alt": "Marcelo Malaquina junto a otro participante en un encuentro",
          "light": 1.04,
          "contrast": 1.04
        },
        {
          "x": 0.6127754643069754,
          "y": 0.11425791328192957,
          "w": 0.3872244768967316,
          "h": 0.1552022523025339,
          "src": "media/fotos/marcelo-malaquina-3.jpg",
          "iw": 740,
          "ih": 414,
          "alt": "Malaquina en una actividad al aire libre"
        }
      ]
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
      "top": 0.38397718632780337,
      "bottom": 0.8021552201649947,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0.5296295980538427,
          "y": 0,
          "w": 0.47037034314986437,
          "h": 0.1729335640255011,
          "src": "media/fotos/lista-2030-1.webp",
          "iw": 2048,
          "ih": 1051,
          "alt": "Día de la Familia",
          "light": 0.98,
          "contrast": 1
        },
        {
          "x": 0,
          "y": 0.19662760134203028,
          "w": 0.29572592108067586,
          "h": 0.15196648925975614,
          "src": "media/fotos/lista-2030-2.webp",
          "iw": 2048,
          "ih": 1469,
          "alt": "Día Internacional de la Mujer",
          "light": 0.9,
          "contrast": 1.04
        },
        {
          "x": 0.3001356430477058,
          "y": 0.19662760134203028,
          "w": 0.33714407296619947,
          "h": 0.15196648925975614,
          "src": "media/fotos/lista-2030-3.webp",
          "iw": 1920,
          "ih": 1208,
          "alt": "Día Internacional de la Mujer",
          "light": 0.86,
          "contrast": 1.04
        },
        {
          "x": 0.6416894379809353,
          "y": 0.19662760134203028,
          "w": 0.3583105032227718,
          "h": 0.15196648925975614,
          "src": "media/fotos/lista-2030-4.webp",
          "iw": 2000,
          "ih": 1184,
          "alt": "Plenario de jóvenes en Ceibal",
          "light": 0.86,
          "contrast": 1.02
        },
        {
          "x": 0,
          "y": 0.8368011680633862,
          "w": 0.30373163902015976,
          "h": 0.16319914785711126,
          "src": "media/fotos/lista-2030-5.webp",
          "iw": 2000,
          "ih": 1500,
          "alt": "Segundo encuentro de jóvenes",
          "light": 0.9,
          "contrast": 1.04
        },
        {
          "x": 0.30814136098718975,
          "y": 0.8368011680633862,
          "w": 0.17084904786753194,
          "h": 0.16319914785711126,
          "src": "media/fotos/lista-2030-6.webp",
          "iw": 1512,
          "ih": 2016,
          "alt": "Octubre Rosa",
          "light": 0.86,
          "contrast": 1.04
        },
        {
          "x": 0.4834001308217516,
          "y": 0.8368011680633862,
          "w": 0.34134104054739345,
          "h": 0.16319914785711126,
          "src": "media/fotos/lista-2030-7.webp",
          "iw": 1912,
          "ih": 1276,
          "alt": "Incorporación a ACTIVAR con Martín Lema",
          "light": 0.98,
          "contrast": 1.02
        },
        {
          "x": 0.8291508933361751,
          "y": 0.8368011680633862,
          "w": 0.17084904786753194,
          "h": 0.16319914785711126,
          "src": "media/fotos/lista-2030-8.webp",
          "iw": 1500,
          "ih": 2000,
          "alt": "Encuentro con Martín Lema",
          "light": 0.98,
          "contrast": 1.04
        }
      ]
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
      "top": 0.3043367459767525,
      "bottom": 0.98025528482339,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0.6955095066256072,
          "y": 0,
          "w": 0.3044904345780998,
          "h": 0.27274469622138026,
          "src": "media/fotos/deporte-salteno-en-el-mundo-1.webp",
          "iw": 1638,
          "ih": 2048,
          "alt": "Emilia Milich en el podio del Sudamericano de canotaje en Chile",
          "light": 1,
          "contrast": 1.02
        },
        {
          "x": 0.34950228938065453,
          "y": 0.5785360770677523,
          "w": 0.30099534774332476,
          "h": 0.14375903269355922,
          "src": "media/fotos/deporte-salteno-en-el-mundo-2.webp",
          "iw": 1080,
          "ih": 720,
          "alt": "Luciano Pereira en su combate de la Professional Fighters League",
          "light": 0.86,
          "contrast": 1
        }
      ]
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
      "top": 0.33897429038990906,
      "bottom": 0.98025528482339,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0,
          "y": 0.1458499630373018,
          "w": 0.30111936382411086,
          "h": 0.16179554467852983,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-1.webp",
          "iw": 1024,
          "ih": 768,
          "alt": "Cuerpo técnico de la selección salteña Sub-18, tricampeona del Interior",
          "light": 0.9,
          "contrast": 1
        },
        {
          "x": 0.30552908579114085,
          "y": 0.1458499630373018,
          "w": 0.16944678568016286,
          "h": 0.16179554467852983,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-2.webp",
          "iw": 1262,
          "ih": 1682,
          "alt": "Bautista Fassana en su moto tras la conquista del campeonato",
          "light": 0.9,
          "contrast": 1.04
        },
        {
          "x": 0.4793855934383337,
          "y": 0.1458499630373018,
          "w": 0.22583953021761977,
          "h": 0.16179554467852983,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-3.webp",
          "iw": 447,
          "ih": 447,
          "alt": "Mario Furtado con el cinturón de campeón uruguayo de boxeo",
          "light": 0.9,
          "contrast": 1
        },
        {
          "x": 0.7096348309239102,
          "y": 0.1458499630373018,
          "w": 0.29036511027979683,
          "h": 0.16179554467852983,
          "src": "media/fotos/deporte-salteno-titulos-y-revelaciones-4.webp",
          "iw": 648,
          "ih": 504,
          "alt": "Mateo Fontes en competencia en el Campeonato Nacional de Karting"
        }
      ]
    }
  },
  {
    "file": "carnaval-2027",
    "original": "svg",
    "title": "Agenda de Carnaval",
    "alt": "Calendario del Carnaval de Salto 2027. Elección de la reina, desfiles de escuelas de samba, concurso de murgas y llamadas al puerto.",
    "transcript": "media/pages/carnaval-2027.json"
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
      "top": 0.2606344104818209,
      "bottom": 0.7414720420890348,
      "margin": 0.030868053769209848,
      "gap": 0.03160300743038151,
      "photos": [
        {
          "x": 0.48719016925982817,
          "y": 0,
          "w": 0.5128097719438789,
          "h": 0.24431185144154524,
          "src": "media/fotos/agustina-escanellas-1.webp",
          "iw": 1600,
          "ih": 1064,
          "alt": "Dos integrantes de la agrupación en sala",
          "light": 0.72,
          "contrast": 1.065
        },
        {
          "x": 0,
          "y": 0.7577946011293105,
          "w": 0.22590511748234274,
          "h": 0.24220571479118708,
          "src": "media/fotos/agustina-escanellas-2.webp",
          "iw": 1015,
          "ih": 1519,
          "alt": "Retrato que acompaña la columna de Agustina Escanellas",
          "light": 0.9,
          "contrast": 1
        },
        {
          "x": 0.3753558572132027,
          "y": 0.7725375576818175,
          "w": 0.22163433115542064,
          "h": 0.15901331710204022
        },
        {
          "x": 0.7464409280994833,
          "y": 0.7577946011293105,
          "w": 0.25355901310422374,
          "h": 0.24220571479118708,
          "src": "media/fotos/agustina-escanellas-4.webp",
          "iw": 1200,
          "ih": 1600,
          "alt": "Firma de una bandera durante un encuentro al aire libre",
          "light": 0.9,
          "contrast": 1
        }
      ]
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
      "top": 0.23430770052737487,
      "bottom": 0.9860468428664081,
      "margin": 0.027560762293937367,
      "gap": 0.016168980545776587,
      "photos": [
        {
          "x": 0.6692708503461495,
          "y": 0,
          "w": 0.33072914965385053,
          "h": 0.22535661827019615,
          "src": "media/fotos/marcelo-garcia-da-rosa-1.webp",
          "iw": 1200,
          "ih": 1600,
          "light": 1,
          "contrast": 1.04
        },
        {
          "x": 0.5080844902728883,
          "y": 0.6116279786216582,
          "w": 0.22409280994833275,
          "h": 0.08960611032365003,
          "src": "media/fotos/marcelo-garcia-da-rosa-2.jpg",
          "iw": 301,
          "ih": 168,
          "light": 0.95,
          "contrast": 1.02
        }
      ]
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
      "top": 0.2792210664212315,
      "bottom": 0.8294032472414875,
      "margin": 0.027560762293937367,
      "gap": 0.020946179343392397,
      "photos": [
        {
          "x": 0.5546422319072782,
          "y": 0,
          "w": 0.44535770929642876,
          "h": 0.2648466837825372,
          "src": "media/fotos/mides-salto-1.webp",
          "iw": 1024,
          "ih": 850,
          "alt": "Director departamental del MIDES en Salto"
        }
      ]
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
      "top": 0.36067590137383293,
      "bottom": 0.977885881091737,
      "margin": 0.030868053769209848,
      "gap": 0.03160300743038151,
      "photos": [
        {
          "x": 0.5900004556712699,
          "y": 0,
          "w": 0.4099994855324372,
          "h": 0.34224720568319916,
          "src": "media/fotos/marcia-sagradini-1.webp",
          "iw": 1338,
          "ih": 1559,
          "alt": "Psicóloga Marcia Sagradini"
        }
      ]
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
