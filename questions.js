// Sustituye estas preguntas de demostración por tus 64 statements definitivos.
// weight: intensidad de 1 a 5.
// direction: 1 si estar de acuerdo favorece groupA; -1 si estar de acuerdo favorece groupB.
// groupC se calcula automáticamente: todos los tipos que no estén en groupA ni groupB.
window.TEST_QUESTIONS = [
  { id: 1, element: "Se", text: "Me visto de manera convencional o normativa, intentando no destacar demasiado.", weight: 1, direction: 1, groupA: ["ILE", "LII", "EII"], groupB: ["LSI", "ESI"] },
  { id: 2, element: "Se", text: "Tengo mi propio gusto estético marcado y priorizo que mi vestimenta me guste a mí antes que a los demás.", weight: 3, direction: 1, groupA: ["SLE", "LSI", "SEE", "ESI"], groupB: ["ILE", "LII", "IEI", "LIE", "ILI", "IEE", "EII"] },
  { id: 3, element: "Se", text: "Me siento confiado en mi derecho de liderar y movilizar a otras personas.", weight: 4, direction: 1, groupA: ["SLE", "SEE"], groupB: ["ILE", "LII", "IEI", "LIE", "ILI", "IEE", "EII"] },
  { id: 4, element: "Se", text: "Soy una persona con mucha energía y que está dispuesta a gastarla.", weight: 2, direction: 1, groupA: ["ESE", "SLE", "SEE", "LSE"], groupB: ["IEI", "ILI"] },
  { id: 5, element: "Se", text: "Soy una persona de metas y objetivos concretos y que está completamente dispuesta a cumplirlos sin que se sienta forzado o por obligación.", weight: 2, direction: 1, groupA: ["SLE", "SEE"], groupB: ["LII", "IEI", "ILI", "EII"] },
  { id: 6, element: "Se", text: "Tengo un uso reservado del dinero; soy más de ahorrar que de gastar, incluso cuando tengo de sobra.", weight: 2, direction: 1, groupA: ["SEI", "LII", "SLE", "EIE", "SEE", "LIE", "SLI", "EII"], groupB: ["ILE", "ESE", "IEI", "LSI", "ILI", "ESI", "IEE", "LSE"] },
  { id: 7, element: "Se", text: "Me gusta demostrar y que los demás vean la calidad de mis objetos, como ropa de marca, accesorios caros, etc.", weight: 3, direction: 1, groupA: ["ESE", "LSI", "ESI", "IEE"], groupB: ["SEI", "LII", "SLI", "EII"] },
  { id: 8, element: "Se", text: "Soy una persona que impone con su presencia o actitud sin necesidad de ser agresiva.", weight: 2, direction: 1, groupA: ["SLE", "SEE"], groupB: ["LII", "IEI", "ILI", "EII"] },
  { id: 9, element: "Ne", text: "Una vez que entiendo la personalidad de una persona, dudo mucho que cambie o se desarrolle.", weight: 4, direction: 1, groupA: ["SLE", "LSI", "SEE", "ESI"], groupB: ["ILE", "LII", "IEE", "EII"] },
  { id: 10, element: "Ne", text: "Veo fácilmente el potencial de una persona u objeto y sé cómo hacer para que se desarrolle.", weight: 2, direction: 1, groupA: ["ILE", "LII", "IEE", "EII"], groupB: ["SEI", "ESE", "LSI", "ESI", "SLI", "LSE"] },
  { id: 11, element: "Ne", text: "Tiendo a reflexionar o filosofar muy seguido acerca de la esencia de las cosas.", weight: 3, direction: 1, groupA: ["ILE", "LII", "IEI", "ILI", "IEE", "EII"], groupB: ["SLE", "LSI", "SEE", "ESI"] },
  { id: 12, element: "Ne", text: "Soy una persona que vive por propósitos en el sentido de buscar un significado a la vida o las cosas", weight: 1, direction: 1, groupA: ["ILE", "LII", "IEE", "EII"], groupB: ["SLE", "LSI", "SEE", "ESI", "SLI", "LSE"] },
  { id: 13, element: "Ne", text: "No me gusta que me hablen acerca de quién soy; eso lo defino solo yo.", weight: 2, direction: 1, groupA: ["SLE", "LSI", "SEE", "ESI"], groupB: ["ILE", "SEI", "ESE", "LII", "IEE", "SLI", "LSE", "EII"] },
  { id: 14, element: "Ne", text: "Tiendo a ocultar mi verdadero yo de los demás; como máximo, solo lo muestro con mis más cercanos.", weight: 3, direction: 1, groupA: ["LSI", "ESI"], groupB: ["ILE", "EIE", "LIE", "IEE"] },
  { id: 15, element: "Ne", text: "No tengo vergüenza de demostrar mis habilidades o capacidades a los demás.", weight: 4, direction: 1, groupA: ["LSI", "ESI"], groupB: ["ILE", "LII", "EIE", "LIE", "IEE", "EII"] },
  { id: 16, element: "Ne", text: "Me fijo en la esencia de las personas para que se desarrollen y lograr mejorarlas.", weight: 2, direction: 1, groupA: ["SLE", "LSI", "SEE", "ESI"], groupB: ["ILE", "LII", "IEE", "EII"] },
  { id: 17, element: "Fi", text: "Me cuesta identificar en quién puedo o no confiar y esto me lleva, ya sea a desconfiar de todos, o confiar en quienes no debía.", weight: 3, direction: 1, groupA: ["ESI", "EII"], groupB: ["SLE", "ILE"] },
  
  { id: 2, element: "Ti", text: "Me resulta importante que las ideas y afirmaciones formen un sistema lógico y coherente.", weight: 2, direction: 1, groupA: ["LII", "LSI"], groupB: ["SEE", "IEE"] },
  { id: 3, element: "Ne", text: "Una vez que entiendo la personalidad de una persona, dudo mucho que cambie o se desarrolle.", weight: 2, direction: 1, groupA: ["ILE", "IEE"], groupB: ["SLE", "LSI"] },
  { id: 4, element: "Si", text: "Me doy cuenta con facilidad de pequeños cambios en la comodidad física y el ambiente.", weight: 2, direction: 1, groupA: ["SEI", "SLI"], groupB: ["EIE", "LIE"] },
  { id: 5, element: "Fe", text: "Me resulta natural ajustar la expresión emocional para influir en el ambiente de un grupo.", weight: 3, direction: 1, groupA: ["ESE", "EIE"], groupB: ["LII", "ILI"] },
  { id: 6, element: "Fi", text: "Presto atención a la cercanía, distancia y calidad personal de mis relaciones.", weight: 3, direction: 1, groupA: ["ESI", "EII"], groupB: ["SLE", "ILE"] },
  { id: 7, element: "Te", text: "Prefiero comprobar qué métodos funcionan en la práctica y utilizar información verificable.", weight: 2, direction: 1, groupA: ["LIE", "LSE"], groupB: ["IEI", "EII"] },
  { id: 8, element: "Ni", text: "Suelo pensar en cómo se desarrollará una situación con el paso del tiempo.", weight: 2, direction: 1, groupA: ["ILI", "IEI"], groupB: ["SEE", "ESE"] }
];
