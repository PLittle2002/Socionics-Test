// Motor de puntuación. No guarda respuestas ni las envía a ningún servidor.
window.SOCIONICS_TYPES = [
  "ILE", "SEI", "ESE", "LII",
  "EIE", "LSI", "SLE", "IEI",
  "SEE", "ILI", "LIE", "ESI",
  "LSE", "EII", "IEE", "SLI"
];

window.RESPONSE_FACTORS = { 1: -2, 2: -1, 3: 0, 4: 1, 5: 2 };

window.getGroups = function(question) {
  const a = new Set(question.groupA || []);
  const b = new Set(question.groupB || []);
  const overlap = [...a].filter(type => b.has(type));
  if (overlap.length) {
    throw new Error(`Pregunta ${question.id}: tipos en A y B a la vez: ${overlap.join(", ")}`);
  }
  const known = new Set(window.SOCIONICS_TYPES);
  for (const type of [...a, ...b]) {
    if (!known.has(type)) throw new Error(`Pregunta ${question.id}: sociotipo desconocido "${type}".`);
  }
  return {
    A: [...a],
    B: [...b],
    C: window.SOCIONICS_TYPES.filter(type => !a.has(type) && !b.has(type))
  };
};

window.calculateScores = function(answers, questions = window.TEST_QUESTIONS) {
  const scores = Object.fromEntries(window.SOCIONICS_TYPES.map(type => [type, 0]));
  const contributions = Object.fromEntries(window.SOCIONICS_TYPES.map(type => [type, []]));

  questions.forEach((question, index) => {
    const answer = answers[index];
    if (answer == null) return;
    const responseFactor = window.RESPONSE_FACTORS[answer];
    if (responseFactor === undefined) throw new Error(`Respuesta inválida en la pregunta ${question.id}.`);
    const groups = window.getGroups(question);
    const amount = question.weight * responseFactor * (question.direction ?? 1);
    groups.A.forEach(type => { scores[type] += amount; contributions[type].push({ id: question.id, amount }); });
    groups.B.forEach(type => { scores[type] -= amount; contributions[type].push({ id: question.id, amount: -amount }); });
    // Los tipos del grupo C no reciben ninguna contribución.
  });

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const min = Math.min(...Object.values(scores));
  const max = Math.max(...Object.values(scores));
  // Índice relativo min-max solo para visualización; no es una probabilidad.
  const relative = Object.fromEntries(Object.entries(scores).map(([type, score]) => [
    type, max === min ? 0 : Math.round(((score - min) / (max - min)) * 100)
  ]));
  return { scores, sorted, relative, contributions };
};
