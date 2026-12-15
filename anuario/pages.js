// Posiciones del original de 24 × 33,5 cm, relativas al tamaño de la hoja.
const sheetWidth=680.315, sheetHeight=949.606;
const photo=(x,y,w,h)=>({
  x:x/sheetWidth, y:y/sheetHeight, w:w/sheetWidth, h:h/sheetHeight
});
const obras=photo(18.75,720.2513,315.9075,210.605);
const animalPolitico=photo(18.75,565.92892,205.27165,364.92738);

// La primera entrada es la página de apertura. Las vistas previas se usan
// para las hojas de los costados, el movimiento del papel y la tira inferior.
export const pages = [
  {
    file: '01', title: 'Portada', zoomSrc: 'media/pages/01-hq.webp',
    alt: 'El Salto que crece. Anuario 2026 de Quinto Elemento. Salto, 270 años. Vista aérea de la ciudad al anochecer.'
  },
  {
    file: 'walter-texeira', title: 'Entrevista a Walter Texeira Nuñez', original: 'svg',
    alt: 'Walter Texeira Nuñez, secretario general. Retrato al aire libre, charla de Bomberos y Albisu en su despacho.',
    transcript: 'media/pages/walter-texeira.json',
    reading: {
      columns:4, top:144/sheetHeight, bottom:933.606/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[
        photo(455.815,0,224.5,132.2),
        photo(18.75,144,315.9075,148),
        photo(345.6575,785.606,315.9075,148)
      ]
    }
  },
  {
    file: 'carlos-albisu', title: 'Entrevista a Carlos Albisu', original: 'svg',
    alt: 'Carlos Albisu, intendente de Salto, firma un documento en su despacho. Al pie, cuadrillas y maquinaria trabajan en las calles de Salto.',
    transcript: 'media/pages/carlos-albisu.json',
    film: {src:'media/obras-salto.mp4',area:obras},
    reading: {
      columns:4, top:153/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[photo(455.315,0,225,141),obras]
    }
  },
  {
    file: 'bisio-hnos', title: 'Bisio Hnos. S.A.',
    alt: 'Bisio Hnos. Maquinaria vial en blanco y negro con los chalecos de los trabajadores en color.',
    transcript: 'media/pages/bisio-hnos.json',
    film: {
      src:'media/bisio-obras.mp4', prewarm:true, area:{x:0,y:0,w:1,h:1},
      overlay:'media/pages/bisio-capa.svg'
    }
  },
  {
    file: 'saul-severo', title: 'Saúl Severo · Comunidad Empezar de Nuevo', original: 'svg',
    alt: 'Entrada de la comunidad terapéutica Empezar de Nuevo, corrales de la chacra y jardín arbolado.',
    transcript: 'media/pages/saul-severo.json',
    reading: {
      columns:4, top:180/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[
        photo(440.315,0,240,168),
        photo(18.75,180,315.9075,201),
        photo(345.6575,729.856,315.9075,201)
      ]
    }
  },
  {
    file: 'turismo-salto', title: 'Alicia Olivera · Salto tiene mucho que contar: ¿estamos preparados para mostrarlo?', original: 'svg',
    alt: 'Alicia Olivera, guía turística, junto al título de su columna sobre el turismo en Salto y la región.',
    transcript: 'media/pages/turismo-salto.json',
    reading: {
      columns:4, top:220/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[photo(463.315,0,217,207)]
    }
  },
  {
    file: 'martin-de-abreu', title: 'Martín De Abreu · Central Hortícola del Norte', original: 'svg',
    alt: 'Martín De Abreu frente a los galpones y fachada de la Central Hortícola del Norte con las letras CHN.',
    transcript: 'media/pages/martin-de-abreu.json',
    reading: {
      columns:4, top:210/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[photo(436.315,0,244,197),photo(18.75,210,315.9075,169)]
    }
  },
  {
    file: 'junta-de-salto', title: 'Junta Departamental de Salto · Saludo de fin de año',
    alt: 'Saludo de la Junta Departamental de Salto para las fiestas y el año 2027, sobre un mosaico azul de fotografías de la Junta.',
    transcript: 'media/pages/junta-de-salto.json',
    zoomSrc: 'media/pages/junta-de-salto-hq.webp'
  },
  {
    file: 'maria-eugenia-almiron', title: 'María Eugenia Almirón · Vivienda y hábitat', original: 'svg',
    alt: 'María Eugenia Almirón señala un plano de Salto. En la segunda foto, el equipo revisa mapas y documentos en la oficina.',
    transcript: 'media/pages/maria-eugenia-almiron.json',
    reading: {
      columns:4, top:202/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[photo(456.315,0,224,189),photo(18.75,202,315.9075,217)]
    }
  },
  {
    file: 'gustavo-fernandez', title: 'Lic. Gustavo Fernández · Comercio exterior', original: 'svg',
    alt: 'Gustavo Fernández frente al micrófono en el estudio de radio. Entrevista sobre el comercio exterior y la economía uruguaya.',
    transcript: 'media/pages/gustavo-fernandez.json',
    reading: {
      columns:4, top:229/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[photo(392.315,0,288,216)]
    }
  },
  {
    file: 'marcelo-garcia-da-rosa', title: 'Dr. Marcelo García Da Rosa · Gimnasio Bernasconi', original: 'svg',
    alt: 'Marcelo García Da Rosa en el estudio de radio y una vista del proyecto del nuevo Gimnasio Bernasconi.',
    transcript: 'media/pages/marcelo-garcia-da-rosa.json',
    reading: {
      columns:4, top:217/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[photo(480.315,0,200,204),photo(345.6575,575.3056,152.4537,85.0905)]
    }
  },
  {
    file: 'blardoni', title: 'Blardoni Constructora · Cada obra cuenta una historia de trabajo en equipo',
    alt: 'Anuncio de Blardoni Constructora con imágenes del Club Remeros Salto, el estacionamiento de Salto Shopping y el Liceo N.º 8.',
    transcript: 'media/pages/blardoni.json',
    zoomSrc: 'media/pages/blardoni-hq.webp'
  },
  {
    file: 'ignacio-cujo', title: 'Ignacio Cujó · Cujó Construcciones', original: 'svg',
    alt: 'Ignacio Cujó, una excavadora junto a un camión en una calle arbolada y una vista aérea de una obra junto al mar.',
    transcript: 'media/pages/ignacio-cujo.json',
    reading: {
      columns:4, top:201/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[
        photo(492.315,0,188,188),
        photo(18.75,201,315.9075,210.605),
        photo(509.1112,739.4294,152.4537,191.4269)
      ]
    }
  },
  {
    file: 'lucia-molinari', title: 'Esc. Lucía Molinari · Área de Juventud', original: 'svg',
    alt: 'Lucía Molinari frente al micrófono y cuatro mujeres en la premiación de las pruebas de rienda, con trofeos y sobres.',
    transcript: 'media/pages/lucia-molinari.json',
    reading: {
      columns:4, top:234/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[
        photo(513.815,0,166.5,222),
        photo(345.6575,693.9257,315.9075,236.9306)
      ]
    }
  },
  {
    file: 'jorge-rodriguez', title: 'Jorge Rodríguez · ¿Qué sociedad estamos construyendo?', original: 'svg',
    alt: 'Jorge Rodríguez en el estudio de Animal Político. Debajo del primer bloque de la columna se reproduce una promoción del programa sin sonido.',
    transcript: 'media/pages/jorge-rodriguez.json',
    film: {src:'media/animal-politico.mp4', prewarm:true, area:animalPolitico},
    reading: {
      columns:3, top:255.5/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:13.5/sheetWidth,
      photos:[photo(498.81496,0,181.5,242),animalPolitico]
    }
  },
  {
    file: 'pablo-bonet', title: 'Pablo Bonet · Cultura', original: 'svg',
    alt: 'Pablo Bonet frente al micrófono. Una actuación al aire libre, una orquesta, el público visto desde el escenario del teatro y cuatro personas con una acuarela de Salto.',
    transcript: 'media/pages/pablo-bonet.json',
    reading: {
      columns:4, top:196/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:11/sheetWidth,
      photos:[
        photo(458.29845,0,222.01651,183),
        photo(18.75,196,315.90748,209.09126),
        photo(18.75,753.15834,315.90748,177.69796),
        photo(345.65748,781.73829,315.90748,149.11801),
        photo(509.11122,579.75887,152.45374,192.97942)
      ]
    }
  },
  {
    file: 'marcelo-alario', title: 'Cr. Marcelo Alario · Miradas', original: 'svg',
    alt: 'Marcelo Alario al micrófono en dos momentos de Miradas. Arriba, en el estudio con fondo rojo. Abajo, conversando con un invitado frente a sus apuntes.',
    transcript: 'media/pages/marcelo-alario.json',
    reading: {
      columns:3, top:274.5/sheetHeight, bottom:930.856/sheetHeight,
      margin:18.75/sheetWidth, gap:13.5/sheetWidth,
      photos:[
        photo(497.45184,0,182.86313,261),
        photo(18.75,657.16076,205.27165,273.69554)
      ]
    }
  },
  {
    file: 'mgap-salto', title: 'MGAP Salto · La Central Hortícola fue la referencia en el 2026', original: 'svg',
    alt: 'Nota del MGAP de Salto. Reunión por la emergencia granjera y primeros egresados del anexo UTU Valentín.',
    transcript: 'media/pages/mgap-salto.json',
    reading: {
      columns:2, top:212.500/sheetHeight, bottom:927.906/sheetHeight,
      margin:23/sheetWidth, gap:21/sheetWidth,
      photos:[
        photo(23.0,515.5,306.65748,172.49483),
        photo(350.65748,515.5,306.65748,173.11651)
      ]
    }
  },
  {
    file: 'vamos-salto', title: 'Vamos Uruguay y Vamos Salto · Estimados salteños', original: 'svg',
    alt: 'Saludo de Vamos Uruguay y Vamos Salto. A la derecha, un grupo al aire libre con banderas y dos encuentros en salones.',
    transcript: 'media/pages/vamos-salto.json',
    reading: {
      columns:1, top:0.000/sheetHeight, bottom:949.606/sheetHeight,
      margin:21.5/sheetWidth, rightMargin:439.99169/sheetWidth, gap:21/sheetWidth,
      photos:[
        photo(261.82327,0.0,418.49169,313.86877),
        photo(261.82327,317.86877,418.49169,313.86877),
        photo(261.82327,635.73753,418.49169,313.86877)
      ]
    }
  },
  {
    file: 'gestion-carlos-albisu', title: 'La gestión del Intendente Carlos Albisu: aprobación, gabinete y expectativas', original: 'svg',
    alt: 'Estudio de opinión en Salto con tres gráficas ampliables sobre la gestión de Carlos Albisu, su equipo de gobierno y las expectativas para el resto del período.',
    transcript: 'media/pages/gestion-carlos-albisu.json',
    reading: {
      columns:3, top:191/sheetHeight, bottom:858/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(15.4,470.8,211.47165,118.03069),
        photo(234.42165,470.8,211.47165,118.03069),
        photo(453.44331,470.8,211.47165,118.03069)
      ]
    }
  },
  {
    file: 'lista-2030', title: 'Un Salto a la Esperanza 2030 · Balance anual de actividades – Año 2026', original: 'svg',
    alt: 'Balance anual de la Lista 2030. Ocho fotos del Día de la Familia, el Día Internacional de la Mujer, los plenarios de jóvenes, Octubre Rosa y el encuentro con Martín Lema.',
    transcript: 'media/pages/lista-2030.json',
    reading: {
      columns:3, top:364.62704/sheetHeight, bottom:761.73141/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(360.31496,0,320,164.21875),
        photo(0,186.71875,201.18678,144.30829),
        photo(204.18678,186.71875,229.36417,144.30829),
        photo(436.55095,186.71875,243.76401,144.30829),
        photo(0,794.63141,206.63319,154.97489),
        photo(209.63319,794.63141,116.23117,154.97489),
        photo(328.86436,794.63141,232.21943,154.97489),
        photo(564.08379,794.63141,116.23117,154.97489)
      ]
    }
  },
  {
    file: 'varela-minutti', title: 'Varela Minutti · «La vida real está afuera del microclima político».', original: 'svg',
    alt: 'Varela Minutti, de camisa azul, sentado en una sala de sesiones. Columna «La vida real está afuera del microclima político».',
    transcript: 'media/pages/varela-minutti.json',
    reading: {
      columns:3, top:273.6/sheetHeight, bottom:930.8563/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(350.04134,0,330.27362,258)
      ]
    }
  },
  {
    file: 'opp-salto', title: 'Mijail Pastorino · OPP - Salto: obras, empleo e inversión impulsan el desarrollo departamental.', original: 'svg',
    alt: 'Mijail Pastorino habla con un micrófono y aparece en otra foto al aire libre. Nota sobre la OPP, las obras y el empleo en Salto.',
    transcript: 'media/pages/opp-salto.json',
    reading: {
      columns:2, top:289.45/sheetHeight, bottom:928.6063/sheetHeight,
      margin:21/sheetWidth, gap:21.5/sheetWidth,
      photos:[
        photo(405.70592,0,274.60904,273),
        photo(350.90748,697.30069,308.40748,231.30561)
      ]
    }
  },
  {
    file: 'hospital-y-rap-salto', title: 'Mijail Pastorino · Hospital Regional de Salto y RAP Salto', original: 'svg',
    alt: 'Hospital Regional y RAP Salto. La Dra. Gabriela González y la inauguración del área de fisioterapia. El Dr. Roberto Varela en conferencia de prensa y el equipo de salud en la policlínica de Laureles.',
    transcript: 'media/pages/hospital-y-rap-salto.json',
    reading: {
      columns:2, top:299.69483/sheetHeight, bottom:932.0063/sheetHeight,
      margin:21/sheetWidth, gap:21.5/sheetWidth,
      photos:[
        photo(0,84,338.65748,190.49483),
        photo(341.65748,84,338.65748,190.49483),
        photo(311.21706,561.9,206.47619,135.5),
        photo(520.09325,561.9,160.22171,135.5)
      ]
    }
  },
  {
    file: 'mides-salto', title: 'MIDES Salto – hitos de gestión 2026', original: 'svg',
    alt: 'MIDES Salto. Hitos de gestión 2026, con el director departamental en una reunión. Doce acciones de gestión y los seis ejes del año.',
    transcript: 'media/pages/mides-salto.json',
    reading: {
      columns:3, top:265.15/sheetHeight, bottom:787.6063/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(377.33143,0,302.98353,251.5)
      ]
    }
  },
  {
    file: 'saludo-fin-de-ano', title: 'Saludo de fin de año · Lista 404',
    alt: '¡Felices Fiestas! Saludo de la Lista 404 con su logotipo y un montaje de fotografías.',
    transcript: 'media/pages/saludo-fin-de-ano.json',
    zoomSrc: 'media/pages/saludo-fin-de-ano-hq.webp'
  },
  {
    file: 'bioestetica', title: 'Natalia Silva, 16 años de BIOESTÉTICA y un gracias a las salteñas que la siguen eligiendo', original: 'svg',
    alt: 'Natalia Silva celebra 16 años de Bioestética en Salto. Retrato de Natalia, logo de la clínica e imágenes de un tratamiento corporal y de plasma rico en plaquetas.',
    transcript: 'media/pages/bioestetica.json',
    reading: {
      columns:2, top:327.2/sheetHeight, bottom:761.55085/sheetHeight,
      margin:21/sheetWidth, gap:21.5/sheetWidth,
      photos:[
        photo(448.11882,0,232.19614,311.6),
        photo(0,777.25085,172.35545,172.35545),
        photo(175.35545,777.25085,329.60405,172.35545),
        photo(507.95951,777.25085,172.35545,172.35545)
      ]
    }
  },
  {
    file: 'pablo-constenla', title: 'Pablo Constenla · Otro año de trabajo y compromiso',
    alt: 'Diputado Pablo Constenla. Balance de 2026. Fotografías de su actividad parlamentaria y en Salto.',
    transcript: 'media/pages/pablo-constenla.json',
    zoomSrc: 'media/pages/pablo-constenla-hq.webp'
  },
  {
    file: 'sergio-bruzzone', title: 'Dr. Sergio Bruzzone · Salud e Higiene', original: 'svg',
    alt: 'Dr. Sergio Bruzzone, encargado de Salud e Higiene del Gobierno Departamental. Retrato, fachada de la clínica y colocación de un cartel de DEA.',
    transcript: 'media/pages/sergio-bruzzone.json',
    reading: {
      columns:3, top:183.5/sheetHeight, bottom:930.8563/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(426.84357,0,253.47139,171),
        photo(18.75,816.86675,204.77165,113.98955),
        photo(456.79331,438.34183,204.77165,204.77165)
      ]
    }
  },
  {
    file: 'marcelo-malaquina', title: 'Marcelo Malaquina · La ley de descentralización', original: 'svg',
    alt: 'Marcelo Malaquina, coordinador de Municipios por la CORE. Fotografías en un estudio de radio, en un encuentro y en una actividad al aire libre.',
    transcript: 'media/pages/marcelo-malaquina.json',
    reading: {
      columns:3, top:268.68099/sheetHeight, bottom:930.8563/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(0,108.5,196.50799,147.38099),
        photo(199.50799,108.5,214.37235,147.38099),
        photo(416.88034,108.5,263.43462,147.38099)
      ]
    }
  },
  {
    file: 'venturini', title: 'Venturini · Un nuevo año que compartimos en familia', original: 'svg',
    alt: 'El equipo de Venturini frente a la planta y los camiones. ¡Gracias por este 2026 lleno de trabajo y buenos momentos!',
    transcript: 'media/pages/venturini.json'
  },
  {
    file: 'deporte-salteno-en-el-mundo', title: 'Nico C · Un año inolvidable para el deporte salteño, con figuras que brillaron en el mundo', original: 'svg',
    alt: 'Nico C. Un año inolvidable para el deporte salteño, con figuras que brillaron en el mundo. Emilia Milich en el podio del Sudamericano de canotaje en Chile. Luciano Pereira en su combate de la Professional Fighters League.',
    transcript: 'media/pages/deporte-salteno-en-el-mundo.json',
    reading: {
      columns:3, top:289/sheetHeight, bottom:930.8563/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(473.16555,0,207.14941,259),
        photo(237.77165,549.38133,204.77165,136.51444)
      ]
    }
  },
  {
    file: 'deporte-salteno-titulos-y-revelaciones', title: 'Nico C · Salto volvió a dejar su huella con títulos, revelaciones y grandes conquistas colectivas', original: 'svg',
    alt: 'Nico C. Salto volvió a dejar su huella con títulos, revelaciones y grandes conquistas colectivas. Cuerpo técnico de la selección salteña Sub-18, tricampeona del Interior. Bautista Fassana en su moto tras la conquista del campeonato. Mario Furtado con el cinturón de campeón uruguayo de boxeo. Mateo Fontes en competencia en el Campeonato Nacional de Karting.',
    transcript: 'media/pages/deporte-salteno-titulos-y-revelaciones.json',
    reading: {
      columns:3, top:321.89202/sheetHeight, bottom:930.8563/sheetHeight,
      margin:18.75/sheetWidth, gap:14.25/sheetWidth,
      photos:[
        photo(0,138.5,204.85602,153.64202),
        photo(207.85602,138.5,115.27719,153.64202),
        photo(326.13321,138.5,153.64202,153.64202),
        photo(482.77522,138.5,197.53974,153.64202)
      ]
    }
  },
  {
    file: 'todo-en-vivo', title: 'Todo en Vivo · ¡El verano entero en Todo en Vivo!', original: 'svg',
    alt: 'Anuncio de Todo en Vivo con el atardecer, un estadio y serpentinas. Programación de fútbol, música y carnaval en enero y febrero. todoenvivo.com.uy.',
    transcript: 'media/pages/todo-en-vivo.json'
  },
  {
    file: 'carnaval-2027', title: 'Fechas del Carnaval 2027 de Salto', original: 'svg',
    alt: 'Calendario del Carnaval de Salto 2027. Elección de la reina, desfiles de escuelas de samba, concurso de murgas y llamadas al puerto.',
    transcript: 'media/pages/carnaval-2027.json'
  },
  {
    file: 'marcia-sagradini', title: 'Psicóloga Marcia Sagradini · Hiperconectividad y vínculos humanos', original: 'svg',
    alt: 'La psicóloga Marcia Sagradini reflexiona sobre la comunicación digital, la soledad y el tiempo que dedicamos a escuchar a los demás. Retrato de la autora.',
    transcript: 'media/pages/marcia-sagradini.json',
    reading: {
      columns:2, top:342.5/sheetHeight, bottom:928.6063/sheetHeight,
      margin:21/sheetWidth, gap:21.5/sheetWidth,
      photos:[
        photo(401.38616,0,278.9288,325)
      ]
    }
  },
  {
    file: 'agustina-escanellas', title: 'Agustina Escanellas · Hacia nuevos desafíos', original: 'svg',
    alt: 'Agustina Escanellas presenta el balance de su agrupación y saluda a las familias para 2027. Fotos en sala y en un encuentro, retrato y logo de la Lista 25.',
    transcript: 'media/pages/agustina-escanellas.json',
    reading: {
      columns:2, top:247.5/sheetHeight, bottom:704.1063/sheetHeight,
      margin:21/sheetWidth, gap:21.5/sheetWidth,
      photos:[
        photo(331.44278,0,348.87218,232),
        photo(0,719.6063,153.68664,230),
        photo(255.36022,733.6063,150.78116,151),
        photo(507.81496,719.6063,172.5,230)
      ]
    }
  },
  // Las próximas notas se agregan antes de la contraportada.
  {
    file: 'contraportada', title: 'Contraportada', original: 'jpg',
    alt: 'Contraportada de Cujó. Dos trabajadores de la construcción en una obra. cujo.com.uy.'
  }
].map(({file,original='webp',...page}) => ({
  ...page, slug:file, src:'media/pages/'+file+'.'+original,
  preview:'media/pages/'+file+'.webp', small:'media/small/'+file+'.webp'
}));
