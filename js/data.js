const QUESTION_SETS = {
  easy: [
    {
      id: "E1",
      text: "¿Cuál de estos materiales es reciclable?",
      image: "img/p1.jpg", caption: "",
      options: { A: "Restos de comida", B: "Botellas plásticas", C: "Cáscaras de huevo", D: "Servilletas usadas" },
      correct: "B",
      hint: "",
      tip: "Tip ecológico: Lleva siempre una botella reutilizable y evita comprar botellas plásticas."
    },
    {
      id: "E2",
      text: "¿Qué gas causa principalmente el efecto invernadero?",
      image: "img/p2.jpg", caption: "",
      options: { A: "Nitrógeno", B: "Dióxido de carbono (CO₂)", C: "Oxígeno", D: "Helio" },
      correct: "B",
      hint: "Dato curioso: El CO₂ puede permanecer en la atmósfera entre 300 y 1000 años.",
      tip: ""
    },
    {
      id: "E3",
      text: "¿Qué color de caneca se usa normalmente para reciclar plástico?",
      image: "img/p3.jpeg", caption: "",
      options: { A: "Azul", B: "Verde", C: "Amarillo", D: "Negro" },
      correct: "C",
      hint: "",
      tip: "Tip ecológico: Aprende los colores de las canecas y úsalas correctamente."
    },
    {
      id: "E4",
      text: "¿Qué aparato consume más electricidad en un hogar promedio?",
      image: "img/p4.jpg", caption: "",
      options: { A: "Televisor", B: "Nevera", C: "Bombillo LED", D: "Radio" },
      correct: "B",
      hint: "",
      tip: "Tip ecológico: Mantén la puerta de la nevera cerrada y llena para consumir menos energía."
    },
    {
      id: "E5",
      text: "¿Cuál de estas acciones ayuda a ahorrar agua?",
      image: "img/p5.jpeg", caption: "",
      options: { A: "Dejar la llave abierta al cepillarse", B: "Usar regadera corta", C: "Lavar el carro con manguera", D: "Dejar gotear la llave" },
      correct: "B",
      hint: "",
      tip: "Tip ecológico: Reducir 2 minutos en la ducha ahorra hasta 20 litros de agua."
    },
    {
      id: "E6",
      text: "¿Qué animal está en peligro por el deshielo del Ártico?",
      image: "img/p6.jpeg", caption: "",
      options: { A: "Oso polar", B: "León", C: "Jirafa", D: "Tigre" },
      correct: "A",
      hint: "Dato curioso: Los osos polares pueden nadar más de 100 km seguidos buscando hielo.",
      tip: ""
    }
  ],
  medium: [
    {
      id: "M1",
      text: "¿Qué transporte genera menos contaminación?",
      image: "img/p7.png", caption: "",
      options: { A: "Bicicleta", B: "Avión", C: "Moto", D: "Automóvil" },
      correct: "A",
      hint: "",
      tip: "Tip ecológico: Si tu destino está cerca, camina o usa la bici."
    },
    {
      id: "M2",
      text: "El deshielo de los glaciares provoca:",
      image: "img/p8.jpg", caption: "",
      options: { A: "Aumento del nivel del mar", B: "Erupción de volcanes", C: "Más huracanes", D: "Desiertos" },
      correct: "A",
      hint: "Dato curioso: Si se derritieran todos los glaciares, el mar subiría más de 60 metros.",
      tip: ""
    },
    {
      id: "M3",
      text: "¿Qué significa compostar?",
      image: "img/p9.jpg", caption: "",
      options: { A: "Separar plástico", B: "Transformar desechos orgánicos en abono", C: "Congelar alimentos", D: "Guardar botellas" },
      correct: "B",
      hint: "",
      tip: "Tip ecológico: Con una compostera casera reduces la basura hasta en un 50%."
    },
    {
      id: "M4",
      text: "¿Qué país tiene la Amazonía como su mayor bosque tropical?",
      image: "img/p10.jpg", caption: "",
      options: { A: "Brasil", B: "México", C: "Chile", D: "Canadá" },
      correct: "A",
      hint: "Dato curioso: La Amazonía produce el 20% del oxígeno que respiramos.",
      tip: ""
    },
    {
      id: "M5",
      text: "¿Qué material tarda más en degradarse?",
      image: "img/p11.jpg", caption: "",
      options: { A: "Cáscara de banano (2 semanas)", B: "Bolsa plástica (150 años)", C: "Papel (2-5 meses)", D: "Cartón (1 año)" },
      correct: "B",
      hint: "",
      tip: "Tip ecológico: Usa bolsas de tela o mochilas en lugar de plásticas."
    },
    {
      id: "M6",
      text: "¿Cuál es el principal contaminante de los océanos?",
      image: "img/pregunta6.jpg", caption: "",
      options: { A: "Papel", B: "Vidrio", C: "Plástico", D: "Arena" },
      correct: "C",
      hint: "Dato curioso: Cada año 8 millones de toneladas de plástico llegan al mar.",
      tip: ""
    }
  ],
  hard: [
    {
      id: "H1",
      text: "¿Qué país es el mayor emisor de CO₂?",
      image: "img/p12.jpg", caption: "",
      options: { A: "Estados Unidos", B: "China", C: "India", D: "Rusia" },
      correct: "B",
      hint: "Dato curioso: China emite cerca del 30% del CO₂ global.",
      tip: ""
    },
    {
      id: "H2",
      text: "¿Cuál de estas actividades produce más gases de efecto invernadero?",
      image: "img/p13.jpg", caption: "",
      options: { A: "Ganadería vacuna", B: "Pesca artesanal", C: "Agricultura de maíz", D: "Cultivo de café" },
      correct: "A",
      hint: "",
      tip: "Tip ecológico: Un día sin carne equivale a ~7 kg de CO₂ menos en la atmósfera."
    },
    {
      id: "H3",
      text: "¿Qué significa “deforestación”?",
      image: "img/p14.jpg", caption: "",
      options: { A: "Tala masiva de árboles", B: "Plantar árboles", C: "Reciclar madera", D: "Guardar semillas" },
      correct: "A",
      hint: "",
      tip: "Tip ecológico: Siembra un árbol o adopta una planta en casa."
    },
    {
      id: "H4",
      text: "¿Qué recurso natural se contamina más con derrames de petróleo?",
      image: "img/p15.jpg", caption: "",
      options: { A: "Suelo", B: "Agua", C: "Aire", D: "Viento" },
      correct: "B",
      hint: "Dato curioso: Un litro de petróleo contamina 1 millón de litros de agua.",
      tip: ""
    },
    {
      id: "H5",
      text: "¿Qué acuerdo internacional busca reducir emisiones?",
      image: "img/p16.jpg", caption: "",
      options: { A: "Tratado de Versalles", B: "Protocolo de Kioto", C: "TLC", D: "GATT" },
      correct: "B",
      hint: "Dato curioso: En 2015, el Acuerdo de París amplió este compromiso global.",
      tip: ""
    },
    {
      id: "H6",
      text: "¿Qué país tiene más parques eólicos en el mundo?",
      image: "img/p17.jpg", caption: "",
      options: { A: "Alemania", B: "China", C: "España", D: "EE.UU." },
      correct: "B",
      hint: "",
      tip: "Tip ecológico: La energía eólica ya abastece ciudades enteras."
    }
  ]
};

const DIFFICULTY_LABELS = { easy: "Fácil", medium: "Medio", hard: "Difícil" };
