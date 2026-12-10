// Textos de las láminas en los tres idiomas. Cada figura calcula sus números (prendas,
// fichas, pasadas…) y aquí solo se redactan: las cifras nunca se escriben a mano.
// `label` es la descripción accesible del SVG; `lecturas` y `leyenda`, lo que se ve.

const pistaM = {
  es: 'Pasa el cursor para detenerlo',
  en: 'Hover to pause',
  fr: 'Survolez pour arrêter',
};
const pistaF = {
  es: 'Pasa el cursor para detenerla',
  en: 'Hover to pause',
  fr: 'Survolez pour arrêter',
};

/** Abreviatura de «lámina» delante del número: Lám. I, Pl. I (plate), Pl. I (planche). */
export const ABREVIATURA = { es: 'Lám.', en: 'Pl.', fr: 'Pl.' };

/** @type {Record<string, Record<string, any>>} */
export const TEXTOS = {
  burra: {
    es: {
      titulo: 'Burra con pocas prendas',
      pista: pistaF.es,
      prendas: [
        'blusa de lino',
        'vestido midi',
        'chaqueta de punto',
        'falda de vuelo',
        'kimono de algodón',
      ],
      label: (n) =>
        `Burra con ruedas y ${n} prendas colgadas. Las perchas se apartan para dejar sola, una a una, cada prenda; debajo, una balda con unas bailarinas y una pila de ropa doblada.`,
      lectura: (n, prenda) => `${n} prendas · ${prenda}`,
      leyenda:
        'Cinco prendas en la barra: las perchas se apartan para mirar cada una por separado.',
    },
    en: {
      titulo: 'A rail with few clothes',
      pista: pistaF.en,
      prendas: ['linen blouse', 'midi dress', 'knit cardigan', 'full skirt', 'cotton kimono'],
      label: (n) =>
        `Clothes rail on wheels with ${n} garments hanging. The hangers slide apart to leave each garment on its own, one by one; below, a shelf with a pair of ballet flats and a pile of folded clothes.`,
      lectura: (n, prenda) => `${n} garments · ${prenda}`,
      leyenda:
        'Five garments on the rail: the hangers slide apart so you can look at each one on its own.',
    },
    fr: {
      titulo: 'Un portant presque vide',
      pista: pistaF.fr,
      prendas: ['blouse en lin', 'robe midi', 'gilet en maille', 'jupe évasée', 'kimono en coton'],
      label: (n) =>
        `Portant à roulettes avec ${n} vêtements suspendus. Les cintres s’écartent pour isoler chaque vêtement, l’un après l’autre ; dessous, une étagère avec des ballerines et une pile de linge plié.`,
      lectura: (n, prenda) => `${n} vêtements · ${prenda}`,
      leyenda:
        'Cinq vêtements sur la tringle : les cintres s’écartent pour regarder chacun séparément.',
    },
  },
  fichero: {
    es: {
      titulo: 'Fichero',
      pista: pistaM.es,
      label: (tramo, fichas) =>
        `Fichero de madera con nueve cajones, uno por tramo del abecedario. El cajón ${tramo} se abre y enseña sus ${fichas} fichas, una por término del diccionario.`,
      cerrado: (tramo) => `cajón ${tramo} · cerrado`,
      abierto: (tramo, fichas) => `cajón ${tramo} · ${fichas} ${fichas === 1 ? 'ficha' : 'fichas'}`,
      leyenda: (tramo, fichas) =>
        `Nueve cajones, uno por tramo del abecedario. Se abre el de ${tramo}, el que más fichas tiene: ${fichas}, una por término publicado.`,
    },
    en: {
      titulo: 'Card cabinet',
      pista: pistaM.en,
      label: (tramo, fichas) =>
        `Wooden card cabinet with nine drawers, one for each stretch of the alphabet. Drawer ${tramo} slides open to show its ${fichas} cards, one per dictionary term.`,
      cerrado: (tramo) => `drawer ${tramo} · closed`,
      abierto: (tramo, fichas) => `drawer ${tramo} · ${fichas} ${fichas === 1 ? 'card' : 'cards'}`,
      leyenda: (tramo, fichas) =>
        `Nine drawers, one for each stretch of the alphabet. Drawer ${tramo} opens because it holds the most cards: ${fichas}, one per published term.`,
    },
    fr: {
      titulo: 'Fichier',
      pista: pistaM.fr,
      label: (tramo, fichas) =>
        `Fichier en bois à neuf tiroirs, un par tranche de l’alphabet. Le tiroir ${tramo} s’ouvre et montre ses ${fichas} fiches, une par terme du dictionnaire.`,
      cerrado: (tramo) => `tiroir ${tramo} · fermé`,
      abierto: (tramo, fichas) =>
        `tiroir ${tramo} · ${fichas} ${fichas === 1 ? 'fiche' : 'fiches'}`,
      leyenda: (tramo, fichas) =>
        `Neuf tiroirs, un par tranche de l’alphabet. S’ouvre celui des ${tramo}, le plus rempli : ${fichas} fiches, une par terme publié.`,
    },
  },
  horma: {
    es: {
      titulo: 'Horma y medidor',
      pista: pistaM.es,
      tipos: ['bajo', 'medio', 'alto'],
      label:
        'Horma de zapatero boca abajo sobre su pie de hierro y, delante, un medidor de altura que pasa por tres tacones de 3, 5 y 7 centímetros y baja el palpador sobre cada uno.',
      lectura: (cm, tipo) => `tacón ${cm} cm · ${tipo}`,
      leyenda:
        'El palpador baja hasta apoyar en el asiento de cada tacón; el borde inferior del carro marca su altura en la escala, a 3, 5 y 7 cm. Cada costura del tacón separa un centímetro de tapas.',
    },
    en: {
      titulo: 'Last and height gauge',
      pista: pistaM.en,
      tipos: ['low', 'mid', 'high'],
      label:
        'A shoemaker’s last upside down on its iron stand and, in front, a height gauge that moves across three heels of 3, 5 and 7 centimeters and lowers its probe onto each one.',
      lectura: (cm, tipo) => `${cm} cm heel · ${tipo}`,
      leyenda:
        'The probe comes down until it rests on the seat of each heel; the lower edge of the carriage marks its height on the scale, at 3, 5 and 7 cm. Each seam on the heel separates one centimeter of lifts.',
    },
    fr: {
      titulo: 'Forme et toise',
      pista: pistaM.fr,
      tipos: ['bas', 'moyen', 'haut'],
      label:
        'Une forme de cordonnier à l’envers sur son pied de fer et, devant, une toise qui passe sur trois talons de 3, 5 et 7 centimètres et abaisse son palpeur sur chacun.',
      lectura: (cm, tipo) => `talon ${cm} cm · ${tipo}`,
      leyenda:
        'Le palpeur descend jusqu’à se poser sur l’assise de chaque talon ; le bord inférieur du chariot indique sa hauteur sur l’échelle, à 3, 5 et 7 cm. Chaque couture du talon sépare un centimètre de bonbouts.',
    },
  },
  lacre: {
    es: {
      titulo: 'Prensa de lacre',
      pista: pistaF.es,
      label: (n) =>
        `Prensa de lacre sobre un documento de ${n} renglones, uno por cláusula de El Pacto. El sello baja, marca una estrella en el lacre y vuelve a subir.`,
      sinSellar: (n) => `${n} cláusulas · sin sellar`,
      selladas: (n) => `${n} cláusulas · selladas`,
      leyenda: (n) =>
        `${n} renglones, uno por cláusula. El sello baja hasta el lacre, deja su estrella y vuelve a subir.`,
    },
    en: {
      titulo: 'Wax seal press',
      pista: pistaF.en,
      label: (n) =>
        `Wax seal press over a document with ${n} lines, one for each clause of The Pact. The seal comes down, presses a star into the wax and rises again.`,
      sinSellar: (n) => `${n} clauses · unsealed`,
      selladas: (n) => `${n} clauses · sealed`,
      leyenda: (n) =>
        `${n} lines, one per clause. The seal comes down to the wax, leaves its star and rises again.`,
    },
    fr: {
      titulo: 'Presse à cacheter',
      pista: pistaF.fr,
      label: (n) =>
        `Presse à cacheter au-dessus d’un document de ${n} lignes, une par clause du Pacte. Le sceau descend, imprime une étoile dans la cire et remonte.`,
      sinSellar: (n) => `${n} clauses · non scellées`,
      selladas: (n) => `${n} clauses · scellées`,
      leyenda: (n) =>
        `${n} lignes, une par clause. Le sceau descend jusqu’à la cire, y laisse son étoile et remonte.`,
    },
  },
  maniqui: {
    es: {
      titulo: 'Maniquí de costura',
      pista: pistaM.es,
      label: (subida) =>
        `Maniquí de costura sobre un trípode con columna telescópica. La columna sube ${subida} cm y vuelve a bajar; una cinta métrica rodea la cintura.`,
      altura: (cm) => `altura ${cm} cm`,
      subiendo: 'subiendo la columna',
      bajando: 'bajando la columna',
      leyenda: (subida) =>
        `La columna telescópica sube el torso ${subida} cm para ajustar el bajo a la altura de quien cose; la cinta marca la cintura.`,
    },
    en: {
      titulo: 'Dress form',
      pista: pistaM.en,
      label: (subida) =>
        `Dress form on a tripod with a telescopic column. The column rises ${subida} cm and comes back down; a tape measure circles the waist.`,
      altura: (cm) => `height ${cm} cm`,
      subiendo: 'raising the column',
      bajando: 'lowering the column',
      leyenda: (subida) =>
        `The telescopic column raises the torso ${subida} cm to bring the hem to the height of whoever is sewing; the tape marks the waist.`,
    },
    fr: {
      titulo: 'Mannequin de couture',
      pista: pistaM.fr,
      label: (subida) =>
        `Mannequin de couture sur un trépied à colonne télescopique. La colonne monte de ${subida} cm puis redescend ; un mètre ruban entoure la taille.`,
      altura: (cm) => `hauteur ${cm} cm`,
      subiendo: 'la colonne monte',
      bajando: 'la colonne descend',
      leyenda: (subida) =>
        `La colonne télescopique monte le buste de ${subida} cm pour ajuster l’ourlet à la hauteur de la personne qui coud ; le ruban marque la taille.`,
    },
  },
  maquina: {
    es: {
      titulo: 'Máquina de escribir',
      pista: pistaF.es,
      label: (n) =>
        `Máquina de escribir portátil. Cada pulsación hace avanzar el carro un espacio a la izquierda y la línea crece en el papel; tras ${n} pulsaciones, retorno de carro.`,
      escribiendo: 'escribiendo · un espacio por tecla',
      finLinea: (n) => `fin de línea · ${n} espacios`,
      retorno: 'retorno de carro',
      leyenda: (n) =>
        `Cada tecla avanza el carro un espacio; la línea del papel crece con él. Tras ${n} pulsaciones, el carro vuelve al margen.`,
    },
    en: {
      titulo: 'Typewriter',
      pista: pistaF.en,
      label: (n) =>
        `Portable typewriter. Each keystroke moves the carriage one space to the left and the line grows on the paper; after ${n} keystrokes, carriage return.`,
      escribiendo: 'typing · one space per key',
      finLinea: (n) => `end of line · ${n} spaces`,
      retorno: 'carriage return',
      leyenda: (n) =>
        `Each key moves the carriage one space; the line on the paper grows with it. After ${n} keystrokes, the carriage returns to the margin.`,
    },
    fr: {
      titulo: 'Machine à écrire',
      pista: pistaF.fr,
      label: (n) =>
        `Machine à écrire portative. Chaque frappe fait avancer le chariot d’un espace vers la gauche et la ligne s’allonge sur le papier ; après ${n} frappes, retour chariot.`,
      escribiendo: 'frappe · un espace par touche',
      finLinea: (n) => `fin de ligne · ${n} espaces`,
      retorno: 'retour chariot',
      leyenda: (n) =>
        `Chaque touche fait avancer le chariot d’un espace ; la ligne sur le papier s’allonge avec lui. Après ${n} frappes, le chariot revient à la marge.`,
    },
  },
  tocador: {
    es: {
      titulo: 'Tocador con abanico de colores',
      pista: pistaM.es,
      label: (n, e) =>
        `Tocador con espejo de báscula, un tarro, una barra de labios, un peine y una regla. Sobre el tablero, un abanico de muestras con ${n} varillas, una por paleta de las ${e} estaciones, se abre y se vuelve a cerrar.`,
      cerrado: (n) => `${n} paletas · abanico cerrado`,
      abierto: (n, e) => `${n} paletas · ${e} estaciones`,
      leyenda: (n, e) =>
        `Un abanico de ${n} varillas, una por paleta: se abre de la primavera al invierno para ver las ${e} estaciones de un vistazo.`,
    },
    en: {
      titulo: 'Dressing table with a colour fan',
      pista: pistaM.en,
      label: (n, e) =>
        `Dressing table with a tilting mirror, a jar, a lipstick, a comb and a ruler. On the top, a swatch fan with ${n} blades, one per palette across the ${e} seasons, opens and closes again.`,
      cerrado: (n) => `${n} palettes · fan closed`,
      abierto: (n, e) => `${n} palettes · ${e} seasons`,
      leyenda: (n, e) =>
        `A fan of ${n} blades, one per palette: it opens from spring to winter so you can see all ${e} seasons at a glance.`,
    },
    fr: {
      titulo: 'Coiffeuse et éventail de couleurs',
      pista: pistaM.fr,
      label: (n, e) =>
        `Coiffeuse avec miroir basculant, un pot, un rouge à lèvres, un peigne et une règle. Sur le plateau, un éventail de ${n} lames, une par palette des ${e} saisons, s’ouvre puis se referme.`,
      cerrado: (n) => `${n} palettes · éventail fermé`,
      abierto: (n, e) => `${n} palettes · ${e} saisons`,
      leyenda: (n, e) =>
        `Un éventail de ${n} lames, une par palette : il s’ouvre du printemps à l’hiver pour voir les ${e} saisons d’un coup d’œil.`,
    },
  },
  muestrario: {
    es: {
      titulo: 'Muestrario giratorio',
      pista: pistaM.es,
      parejas: [
        'lino crudo + denim índigo',
        'algodón a rayas + ante camel',
        'gasa de lunares + punto beige',
        'batik + lino blanco',
        'cuadros vichy + vaquero',
        'crochet + seda cruda',
      ],
      label: (n) =>
        `Muestrario giratorio con ${n} parejas de retales. El plato gira y cada pareja se detiene bajo la aguja del brazo selector.`,
      leyenda:
        'Seis parejas de tejidos sobre un plato giratorio: cada una se detiene bajo la aguja para verla junta antes de pasar a la siguiente.',
    },
    en: {
      titulo: 'Rotating swatch stand',
      pista: pistaM.en,
      parejas: [
        'ecru linen + indigo denim',
        'striped cotton + camel suede',
        'polka-dot chiffon + beige knit',
        'batik + white linen',
        'gingham + denim',
        'crochet + raw silk',
      ],
      label: (n) =>
        `Rotating swatch stand with ${n} pairs of fabric scraps. The plate turns and each pair stops under the needle of the selector arm.`,
      leyenda:
        'Six pairs of fabrics on a turntable: each one stops under the needle so you can see the pair together before moving on to the next.',
    },
    fr: {
      titulo: 'Présentoir tournant',
      pista: pistaM.fr,
      parejas: [
        'lin écru + denim indigo',
        'coton rayé + daim camel',
        'mousseline à pois + maille beige',
        'batik + lin blanc',
        'vichy + jean',
        'crochet + soie sauvage',
      ],
      label: (n) =>
        `Présentoir tournant avec ${n} paires de chutes de tissu. Le plateau tourne et chaque paire s’arrête sous l’aiguille du bras sélecteur.`,
      leyenda:
        'Six paires de tissus sur un plateau tournant : chacune s’arrête sous l’aiguille pour être vue ensemble avant de passer à la suivante.',
    },
  },
  plancha: {
    es: {
      titulo: 'Plancha y etiqueta',
      pista: pistaF.es,
      tejidos: ['seda y sintéticos', 'lana y seda gruesa', 'algodón y lino'],
      label:
        'Plancha inalámbrica sobre su tabla, con la base de carga en la cola. El dial pasa por uno, dos y tres puntos (110, 150 y 200 °C, como en la etiqueta de cuidados) y la plancha recorre un paño de lino en cada ajuste.',
      leyenda:
        'Los puntos del símbolo de planchado marcan la temperatura máxima: uno, 110 °C; dos, 150 °C; tres, 200 °C (norma ISO 3758).',
    },
    en: {
      titulo: 'Iron and care label',
      pista: pistaF.en,
      tejidos: ['silk and synthetics', 'wool and heavy silk', 'cotton and linen'],
      label:
        'Cordless iron on its board, with the charging base at the narrow end. The dial moves through one, two and three dots (110, 150 and 200 °C, as on the care label) and the iron passes over a linen cloth at each setting.',
      leyenda:
        'The dots in the ironing symbol mark the maximum temperature: one, 110 °C; two, 150 °C; three, 200 °C (ISO 3758 standard).',
    },
    fr: {
      titulo: 'Fer et étiquette',
      pista: pistaF.fr,
      tejidos: ['soie et synthétiques', 'laine et soie épaisse', 'coton et lin'],
      label:
        'Fer sans fil sur sa planche, avec la base de charge à l’extrémité étroite. Le sélecteur passe par un, deux et trois points (110, 150 et 200 °C, comme sur l’étiquette d’entretien) et le fer parcourt un linge en lin à chaque réglage.',
      leyenda:
        'Les points du symbole de repassage indiquent la température maximale : un, 110 °C ; deux, 150 °C ; trois, 200 °C (norme ISO 3758).',
    },
  },
  prensa: {
    es: {
      titulo: 'Estampación con bloque',
      pista: pistaF.es,
      label: (p) =>
        `Mesa de estampación con bloque de madera. El bloque baja y estampa una flor de ${p} pétalos; después la tela avanza una repetición hacia la izquierda y el bloque vuelve a esperar.`,
      entintado: 'bloque entintado',
      estampa: (p) => `estampa · flor de ${p} pétalos`,
      avanza: 'la tela avanza una repetición',
      leyenda:
        'Cada golpe del bloque deja una flor; la tela avanza justo una repetición para que el siguiente motivo case con el anterior.',
    },
    en: {
      titulo: 'Block printing',
      pista: pistaF.en,
      label: (p) =>
        `Printing table with a wooden block. The block comes down and prints a flower with ${p} petals; then the fabric moves one repeat to the left and the block waits again.`,
      entintado: 'block inked',
      estampa: (p) => `print · ${p}-petal flower`,
      avanza: 'the fabric moves one repeat',
      leyenda:
        'Each strike of the block leaves a flower; the fabric moves exactly one repeat so the next motif lines up with the last.',
    },
    fr: {
      titulo: 'Impression à la planche',
      pista: pistaF.fr,
      label: (p) =>
        `Table d’impression avec une planche en bois. La planche descend et imprime une fleur à ${p} pétales ; puis le tissu avance d’un raccord vers la gauche et la planche attend à nouveau.`,
      entintado: 'planche encrée',
      estampa: (p) => `impression · fleur à ${p} pétales`,
      avanza: 'le tissu avance d’un raccord',
      leyenda:
        'Chaque coup de planche laisse une fleur ; le tissu avance d’un raccord exactement pour que le motif suivant se raccorde au précédent.',
    },
  },
  telar: {
    es: {
      titulo: 'Telar de bastidor',
      pista: pistaM.es,
      label: (hilos, hechas) =>
        `Telar de bastidor con ${hilos} hilos de urdimbre y un tapiz de ${hechas} pasadas con una fila de flecos de nudo rya. La lanzadera cruza la urdimbre de ida y de vuelta y deja dos pasadas nuevas.`,
      lectura: (pasada, total, hilos) =>
        `pasada ${pasada} de ${total} · urdimbre de ${hilos} hilos`,
      leyenda:
        'La trama pasa por encima de un hilo de urdimbre y por debajo del siguiente (tafetán); en la pasada siguiente se alterna. Los flecos son nudos rya anudados sobre la cuarta pasada.',
    },
    en: {
      titulo: 'Frame loom',
      pista: pistaM.en,
      label: (hilos, hechas) =>
        `Frame loom with ${hilos} warp threads and a tapestry of ${hechas} rows with a line of rya-knot fringe. The shuttle crosses the warp there and back and leaves two new rows.`,
      lectura: (pasada, total, hilos) => `row ${pasada} of ${total} · ${hilos}-thread warp`,
      leyenda:
        'The weft goes over one warp thread and under the next (plain weave); on the next row it alternates. The fringe is made of rya knots tied over the fourth row.',
    },
    fr: {
      titulo: 'Métier à tisser sur cadre',
      pista: pistaM.fr,
      label: (hilos, hechas) =>
        `Métier à tisser sur cadre avec ${hilos} fils de chaîne et une tapisserie de ${hechas} rangs avec une rangée de franges en nœuds rya. La navette traverse la chaîne à l’aller et au retour et laisse deux rangs nouveaux.`,
      lectura: (pasada, total, hilos) => `rang ${pasada} sur ${total} · chaîne de ${hilos} fils`,
      leyenda:
        'La trame passe au-dessus d’un fil de chaîne et sous le suivant (toile) ; au rang suivant, on alterne. Les franges sont des nœuds rya noués sur le quatrième rang.',
    },
  },
};

/** Textos de una figura en un idioma (español si falta). */
export const textos = (figura, lang = 'es') => TEXTOS[figura][lang] ?? TEXTOS[figura].es;
