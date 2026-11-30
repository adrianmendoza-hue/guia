import {
  AngleClassificationItem,
  MatchingItem,
  MultipleChoiceQuestion,
  OAId,
  OAInfo,
  PolygonAngleProblem,
} from '../types/guide';

export const OA_LIST: OAInfo[] = [
  {
    id: 'OA16',
    code: 'OA 16',
    shortTitle: 'Ángulos entre rectas',
    description:
      'Identificar ángulos opuestos por el vértice, complementarios (90°), suplementarios (180°) y ángulos entre rectas paralelas cortadas por una transversal.',
    keyFormula: 'Opuestos: α = β · Compl.: α + β = 90° · Supl.: α + β = 180°',
  },
  {
    id: 'OA17',
    code: 'OA 17',
    shortTitle: 'Triángulos y cuadriláteros',
    description:
      'Demostrar y aplicar que la suma de los ángulos interiores de un triángulo es 180° y la de un cuadrilátero es 360°.',
    keyFormula: 'Triángulo: α + β + γ = 180° · Cuadrilátero: Σ = 360°',
  },
  {
    id: 'OA18',
    code: 'OA 18',
    shortTitle: 'Área de cubos y paralelepípedos',
    description:
      'Calcular la superficie total de cubos y paralelepípedos a partir de sus redes o de la medida de sus aristas, en cm² y m².',
    keyFormula: 'Cubo: 6 · a² · Paralelepípedo: 2·(l·a + l·h + a·h)',
  },
  {
    id: 'OA19',
    code: 'OA 19',
    shortTitle: 'Volumen de cubos y paralelepípedos',
    description:
      'Determinar el volumen de cubos, paralelepípedos y cuerpos formados por cubos unitarios, expresado en cm³, m³ y mm³.',
    keyFormula: 'Volumen: V = largo · ancho · alto',
  },
  {
    id: 'OA20',
    code: 'OA 20',
    shortTitle: 'Medición con transportador',
    description:
      'Estimar, clasificar (agudo, recto, obtuso, llano) y medir ángulos en grados usando el transportador.',
    keyFormula: 'Agudo < 90° · Recto = 90° · Obtuso > 90° y < 180°',
  },
];

export const OA_MAP: Record<OAId, OAInfo> = OA_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<OAId, OAInfo>
);

export const MULTIPLE_CHOICE_QUESTIONS: MultipleChoiceQuestion[] = [
  {
    id: 1,
    oa: 'OA20',
    prompt: '¿Cuál es la medida del siguiente ángulo ubicado sobre el transportador?',
    diagram: 'q1_protractor',
    options: [
      { letter: 'A', label: '30°' },
      { letter: 'B', label: '85°' },
      { letter: 'C', label: '115°' },
      { letter: 'D', label: '145°' },
    ],
    correctLetter: 'B',
    hint: 'Como ninguno de los rayos está en 0°, resta la marca menor a la marca mayor en la misma escala (de derecha a izquierda).',
    explanation:
      'El rayo A apunta a 30° y el rayo B apunta a 115° en la escala interior (que parte en 0° a la derecha). La abertura del ángulo es 115° − 30° = 85°.',
  },
  {
    id: 2,
    oa: 'OA20',
    prompt: '¿Cuál es la medida estimada del ángulo que se representa a continuación?',
    diagram: 'q2_estimate_obtuse',
    options: [
      { letter: 'A', label: '45°' },
      { letter: 'B', label: '90°' },
      { letter: 'C', label: '135°' },
      { letter: 'D', label: '180°' },
    ],
    correctLetter: 'C',
    hint: 'Observa si su abertura es mayor que un ángulo recto (90°), pero menor que una línea recta (180°).',
    explanation:
      'Es un ángulo obtuso (mayor que 90° y menor que 180°). Visualmente supera en unos 45° al ángulo recto: 90° + 45° = 135°.',
  },
  {
    id: 3,
    oa: 'OA16',
    prompt: '¿Cuál es la medida del ángulo α del triángulo rectángulo?',
    diagram: 'q3_right_triangle_ext',
    options: [
      { letter: 'A', label: '34°' },
      { letter: 'B', label: '56°' },
      { letter: 'C', label: '90°' },
      { letter: 'D', label: '124°' },
    ],
    correctLetter: 'B',
    hint: 'El ángulo interior en A es opuesto por el vértice al de 34°, y en C hay un ángulo recto (90°).',
    explanation:
      'Por ser opuestos por el vértice, el ángulo interior en A mide 34°. Como los tres ángulos interiores suman 180°: α = 180° − 90° − 34° = 56°.',
  },
  {
    id: 4,
    oa: 'OA18',
    prompt:
      '¿Cuál es el área total del siguiente paralelepípedo del cual se presenta su red y sus medidas principales?',
    diagram: 'q4_prism_net',
    options: [
      { letter: 'A', label: '50 cm²' },
      { letter: 'B', label: '56 cm²' },
      { letter: 'C', label: '100 cm²' },
      { letter: 'D', label: '112 cm²' },
    ],
    correctLetter: 'C',
    hint: 'Un paralelepípedo tiene 3 pares de caras rectangulares iguales: 2 · (7×4), 2 · (7×2) y 2 · (4×2).',
    explanation:
      'Calculamos las tres parejas de caras: 2·(7·4) = 56 cm², 2·(7·2) = 28 cm² y 2·(4·2) = 16 cm². Sumamos: 56 + 28 + 16 = 100 cm².',
  },
  {
    id: 5,
    oa: 'OA18',
    prompt: '¿Cuál es el área total del siguiente cubo?',
    diagram: 'q5_cube_3d',
    options: [
      { letter: 'A', label: '16 cm²' },
      { letter: 'B', label: '64 cm²' },
      { letter: 'C', label: '96 cm²' },
      { letter: 'D', label: '144 cm²' },
    ],
    correctLetter: 'C',
    hint: 'Calcula primero el área de una cara cuadrada (4 cm × 4 cm) y luego multiplica por las 6 caras del cubo.',
    explanation:
      'Cada cara mide 4 cm × 4 cm = 16 cm². Como el cubo tiene 6 caras cuadradas congruentes: Área total = 6 × 16 = 96 cm².',
  },
  {
    id: 6,
    oa: 'OA18',
    prompt: '¿Cuál de las siguientes redes te permite construir un cubo?',
    diagram: 'q6_cube_net_options',
    options: [
      { letter: 'A', label: 'Red A' },
      { letter: 'B', label: 'Red B' },
      { letter: 'C', label: 'Red C' },
      { letter: 'D', label: 'Red D' },
    ],
    correctLetter: 'B',
    hint: 'Un cubo necesita exactamente 6 caras cuadradas; al doblarlas, no pueden quedar dos tapas en el mismo lado.',
    explanation:
      'La Red B tiene 6 cuadrados con una tapa a cada lado de la franja central (patrón 1-4-1). La A tiene las dos tapas en el mismo lado (se superponen), la C tiene triángulos y la D tiene sectores circulares.',
  },
  {
    id: 7,
    oa: 'OA18',
    prompt: '¿Cuál es el área total de la red que se representa a continuación?',
    diagram: 'q7_square_prism_net',
    options: [
      { letter: 'A', label: '40 cm²' },
      { letter: 'B', label: '96 cm²' },
      { letter: 'C', label: '112 cm²' },
      { letter: 'D', label: '128 cm²' },
    ],
    correctLetter: 'D',
    hint: 'Cuenta las 2 caras cuadradas de 4 cm × 4 cm y los 4 rectángulos centrales de 4 cm × 6 cm.',
    explanation:
      'Las 2 bases cuadradas suman 2 × (4 × 4) = 32 cm². Los 4 rectángulos laterales suman 4 × (4 × 6) = 96 cm². Área total = 32 + 96 = 128 cm².',
  },
  {
    id: 8,
    oa: 'OA18',
    prompt: '¿Cuál es el área total del paralelepípedo?',
    diagram: 'q8_prism_meters',
    options: [
      { letter: 'A', label: '71 m²' },
      { letter: 'B', label: '105 m²' },
      { letter: 'C', label: '142 m²' },
      { letter: 'D', label: '210 m²' },
    ],
    correctLetter: 'C',
    hint: 'Multiplica cada par de dimensiones (7×5, 7×3, 5×3), suma los resultados y multiplica por 2.',
    explanation:
      'Caras superior e inferior: 2·(7·5) = 70 m². Caras frontal y trasera: 2·(7·3) = 42 m². Caras laterales: 2·(5·3) = 30 m². Total: 70 + 42 + 30 = 142 m².',
  },
  {
    id: 9,
    oa: 'OA16',
    prompt:
      'Observa los ángulos a continuación. ¿Cuál es la medida del ángulo x si los ángulos son complementarios?',
    diagram: 'q9_complementary',
    options: [
      { letter: 'A', label: '28°' },
      { letter: 'B', label: '62°' },
      { letter: 'C', label: '90°' },
      { letter: 'D', label: '152°' },
    ],
    correctLetter: 'B',
    hint: 'Dos ángulos complementarios suman exactamente 90° (forman un ángulo recto).',
    explanation: 'Como son complementarios, x + 28° = 90°. Despejando: x = 90° − 28° = 62°.',
  },
  {
    id: 10,
    oa: 'OA16',
    prompt:
      'Observa los siguientes ángulos formados por dos rectas que se cortan. ¿Cuál es la medida del ángulo y?',
    diagram: 'q10_intersecting_lines',
    options: [
      { letter: 'A', label: '38°' },
      { letter: 'B', label: '52°' },
      { letter: 'C', label: '90°' },
      { letter: 'D', label: '128°' },
    ],
    correctLetter: 'B',
    hint: 'El ángulo y está justo frente al ángulo de 52°, compartiendo el mismo vértice O.',
    explanation:
      'Los ángulos y y 52° son opuestos por el vértice, por lo tanto tienen exactamente la misma medida: y = 52°.',
  },
  {
    id: 11,
    oa: 'OA19',
    prompt: 'Observa las medidas del siguiente paralelepípedo. ¿Cuál es su volumen?',
    diagram: 'q11_prism_volume',
    options: [
      { letter: 'A', label: '13 cm³' },
      { letter: 'B', label: '36 cm³' },
      { letter: 'C', label: '72 cm³' },
      { letter: 'D', label: '108 cm³' },
    ],
    correctLetter: 'C',
    hint: 'El volumen de un paralelepípedo se obtiene multiplicando largo × ancho × alto.',
    explanation: 'Volumen = 6 cm × 3 cm × 4 cm = 72 cm³.',
  },
  {
    id: 12,
    oa: 'OA18',
    prompt:
      'La siguiente imagen muestra la red desplegada de un cubo, el área de una de sus caras y el cubo armado. ¿Cuál es el área de la superficie total del cubo?',
    diagram: 'q12_cube_net_face_area',
    options: [
      { letter: 'A', label: '64 cm²' },
      { letter: 'B', label: '80 cm²' },
      { letter: 'C', label: '96 cm²' },
      { letter: 'D', label: '256 cm²' },
    ],
    correctLetter: 'C',
    hint: 'Un cubo tiene 6 caras cuadradas idénticas; ya conoces el área de una de ellas (16 cm²).',
    explanation: 'Como cada una de las 6 caras mide 16 cm², el área total es 6 × 16 cm² = 96 cm².',
  },
  {
    id: 13,
    oa: 'OA16',
    prompt:
      'Observa los ángulos que se forman cuando las rectas paralelas L1 y L2 son cortadas por una transversal L3. ¿Cuánto mide el ángulo β?',
    diagram: 'q13_parallel_corresponding',
    options: [
      { letter: 'A', label: '26°' },
      { letter: 'B', label: '64°' },
      { letter: 'C', label: '90°' },
      { letter: 'D', label: '116°' },
    ],
    correctLetter: 'B',
    hint: 'El ángulo de 64° y el ángulo β ocupan la misma posición (arriba a la derecha) respecto a cada recta paralela.',
    explanation:
      'Al ser L1 // L2, los ángulos correspondientes tienen igual medida. Por lo tanto, β = 64°.',
  },
  {
    id: 14,
    oa: 'OA17',
    prompt: 'Observa los ángulos en el siguiente triángulo. ¿Cuál es la medida del ángulo x?',
    diagram: 'q14_triangle_exterior',
    options: [
      { letter: 'A', label: '40°' },
      { letter: 'B', label: '55°' },
      { letter: 'C', label: '85°' },
      { letter: 'D', label: '125°' },
    ],
    correctLetter: 'A',
    hint: 'Primero encuentra el ángulo interior junto al de 125° (juntos forman un ángulo extendido de 180°).',
    explanation:
      'El ángulo interior inferior derecho mide 180° − 125° = 55°. Luego, como la suma interior del triángulo es 180°: x = 180° − 85° − 55° = 40°.',
  },
  {
    id: 15,
    oa: 'OA17',
    prompt:
      'Observa el siguiente cuadrilátero dividido por una diagonal en dos triángulos. ¿Qué resultado se obtiene al sumar los ángulos interiores 1, 2, 3 y 4?',
    diagram: 'q15_quad_sum',
    options: [
      { letter: 'A', label: '90°' },
      { letter: 'B', label: '180°' },
      { letter: 'C', label: '270°' },
      { letter: 'D', label: '360°' },
    ],
    correctLetter: 'D',
    hint: 'Si cada triángulo suma 180° en sus ángulos interiores, ¿cuánto suman dos triángulos juntos?',
    explanation:
      'Al trazar una diagonal, el cuadrilátero se divide en 2 triángulos. Como cada uno suma 180°, los ángulos interiores del cuadrilátero suman 180° + 180° = 360°.',
  },
  {
    id: 16,
    oa: 'OA16',
    prompt: 'Observa los ángulos α y β formados entre dos rectas que se cortan. ¿Qué relación hay entre ellos?',
    diagram: 'q16_vertical_angles',
    options: [
      { letter: 'A', label: 'La medida de los ángulos es distinta.' },
      { letter: 'B', label: 'La medida de los ángulos suma 90°.' },
      { letter: 'C', label: 'La medida de los ángulos suma 180°.' },
      { letter: 'D', label: 'La medida de los ángulos es la misma.' },
    ],
    correctLetter: 'D',
    hint: 'Recuerda la propiedad de los ángulos opuestos por el vértice al rotar una recta en 180°.',
    explanation:
      'α y β son ángulos opuestos por el vértice, por lo que siempre tienen exactamente la misma medida (α = β).',
  },
  {
    id: 17,
    oa: 'OA18',
    prompt:
      'La siguiente figura muestra la red de un cubo con una arista de 5 cm. ¿Cuánto mide el área total del cubo que se arma con esta red?',
    diagram: 'q17_cube_net_edge',
    options: [
      { letter: 'A', label: '25 cm²' },
      { letter: 'B', label: '100 cm²' },
      { letter: 'C', label: '125 cm²' },
      { letter: 'D', label: '150 cm²' },
    ],
    correctLetter: 'D',
    hint: 'Cada cuadrado de la red tiene lado 5 cm. Calcula el área de un cuadrado y multiplícala por 6.',
    explanation:
      'Área de 1 cara = 5 cm × 5 cm = 25 cm². Área total de las 6 caras = 6 × 25 cm² = 150 cm².',
  },
  {
    id: 18,
    oa: 'OA19',
    prompt: 'Observa las medidas del siguiente paralelepípedo. ¿Cuál es su volumen?',
    diagram: 'q18_tall_prism_volume',
    options: [
      { letter: 'A', label: '13 cm³' },
      { letter: 'B', label: '24 cm³' },
      { letter: 'C', label: '48 cm³' },
      { letter: 'D', label: '104 cm³' },
    ],
    correctLetter: 'C',
    hint: 'Multiplica el ancho (2 cm), el fondo (3 cm) y la altura (8 cm).',
    explanation: 'Volumen = 2 cm × 3 cm × 8 cm = 48 cm³.',
  },
  {
    id: 19,
    oa: 'OA19',
    prompt:
      'Observa la figura tridimensional formada por cubos unitarios. ¿Cuál es el volumen total si cada cubo pequeño representa 1 unidad cúbica?',
    diagram: 'q19_unit_cubes',
    options: [
      { letter: 'A', label: '18 unidades cúbicas' },
      { letter: 'B', label: '24 unidades cúbicas' },
      { letter: 'C', label: '28 unidades cúbicas' },
      { letter: 'D', label: '32 unidades cúbicas' },
    ],
    correctLetter: 'B',
    hint: 'Cuenta cuántos cubos hay a lo largo (frente), cuántos a lo ancho (profundidad) y cuántos pisos de alto.',
    explanation:
      'La figura tiene 4 cubos de largo, 3 cubos de profundidad y 2 pisos de alto: 4 × 3 × 2 = 24 unidades cúbicas.',
  },
  {
    id: 20,
    oa: 'OA16',
    prompt:
      'En la siguiente imagen las rectas L1 y L2 son paralelas y la recta T es una transversal. ¿Cuánto mide el ángulo α?',
    diagram: 'q20_parallel_supplementary',
    options: [
      { letter: 'A', label: '22°' },
      { letter: 'B', label: '68°' },
      { letter: 'C', label: '112°' },
      { letter: 'D', label: '180°' },
    ],
    correctLetter: 'C',
    hint: 'El ángulo agudo de 68° y el ángulo obtuso α son conjugados internos (juntos suman 180°).',
    explanation:
      'Al trasladar el ángulo de 68° sobre la recta L2, queda adyacente y suplementario con α: α = 180° − 68° = 112°.',
  },
  {
    id: 21,
    oa: 'OA20',
    prompt: 'La clasificación del siguiente ángulo representado es:',
    diagram: 'q21_classify_acute',
    options: [
      { letter: 'A', label: 'Agudo' },
      { letter: 'B', label: 'Recto' },
      { letter: 'C', label: 'Obtuso' },
      { letter: 'D', label: 'Llano o extendido' },
    ],
    correctLetter: 'A',
    hint: 'Compara su abertura con la esquina de una hoja (90°). ¿Es menor o mayor que 90°?',
    explanation:
      'Su abertura mide aproximadamente 52° (mayor que 0° y menor que 90°), por lo tanto se clasifica como ángulo agudo.',
  },
];

export const MATCHING_ITEMS: MatchingItem[] = [
  {
    id: 'ramp',
    label: 'Rampa de accesibilidad',
    correctOptionNumber: 4,
    angleDeg: 15,
    contextType: 'ramp',
  },
  {
    id: 'roof',
    label: 'Inclinación de un techo',
    correctOptionNumber: 1,
    angleDeg: 35,
    contextType: 'roof',
  },
  {
    id: 'ladder',
    label: 'Escalera apoyada en muro',
    correctOptionNumber: 2,
    angleDeg: 70,
    contextType: 'ladder',
  },
  {
    id: 'pole',
    label: 'Poste perpendicular al suelo',
    correctOptionNumber: 3,
    angleDeg: 90,
    contextType: 'pole',
  },
];

export const MATCHING_COLUMN_B = [
  { number: 1, label: '35°' },
  { number: 2, label: '70°' },
  { number: 3, label: '90°' },
  { number: 4, label: '15°' },
];

export const ANGLE_CLASSIFICATION_ITEMS: AngleClassificationItem[] = [
  { id: 'a', letter: 'a', angleDeg: 42, rotationDeg: -12, correct: 'lt90' },
  { id: 'b', letter: 'b', angleDeg: 118, rotationDeg: 0, correct: 'gt90' },
  { id: 'c', letter: 'c', angleDeg: 58, rotationDeg: -35, correct: 'lt90' },
  { id: 'd', letter: 'd', angleDeg: 145, rotationDeg: 15, correct: 'gt90' },
  { id: 'e', letter: 'e', angleDeg: 128, rotationDeg: -8, correct: 'gt90' },
  { id: 'f', letter: 'f', angleDeg: 32, rotationDeg: 25, correct: 'lt90' },
];

export const POLYGON_PROBLEMS: PolygonAngleProblem[] = [
  {
    id: 'tri1',
    title: 'Triángulo A',
    type: 'triangle1',
    variableName: 'α',
    correctValue: 60,
    hint: 'Suma los dos ángulos conocidos (55° + 65°) y réstalos a 180°.',
    explanation: '55° + 65° = 120°. Luego α = 180° − 120° = 60°.',
  },
  {
    id: 'tri2',
    title: 'Triángulo B',
    type: 'triangle2',
    variableName: 'γ',
    correctValue: 45,
    hint: 'Suma 25° + 110° y resta el resultado a 180°.',
    explanation: '25° + 110° = 135°. Luego γ = 180° − 135° = 45°.',
  },
  {
    id: 'quad1',
    title: 'Cuadrilátero C',
    type: 'quadrilateral',
    variableName: 'δ',
    correctValue: 65,
    hint: 'Los ángulos interiores de todo cuadrilátero suman 360°. Dos de ellos son rectos (90°).',
    explanation: '90° + 90° + 115° = 295°. Luego δ = 360° − 295° = 65°.',
  },
];
