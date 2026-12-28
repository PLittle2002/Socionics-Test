// Sustituye estas preguntas de demostración por tus 64 statements definitivos.
// weight: intensidad de 1 a 5.
// direction: 1 si estar de acuerdo favorece groupA; -1 si estar de acuerdo favorece groupB.
// groupC se calcula automáticamente: todos los tipos que no estén en groupA ni groupB.
window.TEST_QUESTIONS = [
  { id: 1, element: "Se", text: "Me siento confiado en mi capacidad y derecho de liderar y movilizar a otras personas.", weight: 3, direction: 1, groupA: ["SEE", "SLE"], groupB: ["LII", "EII"] },
  { id: 2, element: "Ti", text: "Me resulta importante que las ideas y afirmaciones formen un sistema lógico y coherente.", weight: 2, direction: 1, groupA: ["LII", "LSI"], groupB: ["SEE", "IEE"] },
  { id: 3, element: "Ne", text: "Suelo detectar posibilidades alternativas que otras personas no habían considerado.", weight: 2, direction: 1, groupA: ["ILE", "IEE"], groupB: ["SLE", "LSI"] },
  { id: 4, element: "Si", text: "Me doy cuenta con facilidad de pequeños cambios en la comodidad física y el ambiente.", weight: 2, direction: 1, groupA: ["SEI", "SLI"], groupB: ["EIE", "LIE"] },
  { id: 5, element: "Fe", text: "Me resulta natural ajustar la expresión emocional para influir en el ambiente de un grupo.", weight: 3, direction: 1, groupA: ["ESE", "EIE"], groupB: ["LII", "ILI"] },
  { id: 6, element: "Fi", text: "Presto atención a la cercanía, distancia y calidad personal de mis relaciones.", weight: 3, direction: 1, groupA: ["ESI", "EII"], groupB: ["SLE", "ILE"] },
  { id: 7, element: "Te", text: "Prefiero comprobar qué métodos funcionan en la práctica y utilizar información verificable.", weight: 2, direction: 1, groupA: ["LIE", "LSE"], groupB: ["IEI", "EII"] },
  { id: 8, element: "Ni", text: "Suelo pensar en cómo se desarrollará una situación con el paso del tiempo.", weight: 2, direction: 1, groupA: ["ILI", "IEI"], groupB: ["SEE", "ESE"] }
];
