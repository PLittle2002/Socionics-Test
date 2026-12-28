(() => {
  const questions = window.TEST_QUESTIONS;
  const answers = Array(questions.length).fill(null);
  let current = 0;

  const $ = id => document.getElementById(id);
  const intro = $("intro"), test = $("test"), result = $("result");
  const options = [
    { value: 1, label: "Totalmente en desacuerdo" },
    { value: 2, label: "En desacuerdo" },
    { value: 3, label: "Ni de acuerdo ni en desacuerdo" },
    { value: 4, label: "De acuerdo" },
    { value: 5, label: "Totalmente de acuerdo" }
  ];

  function show(section) {
    [intro, test, result].forEach(el => el.classList.add("hidden"));
    section.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuestion() {
    const q = questions[current];
    const progress = Math.round(((current + 1) / questions.length) * 100);
    $("progress-label").textContent = `Pregunta ${current + 1} de ${questions.length}`;
    $("progress-percent").textContent = `${progress}%`;
    $("progress-bar").style.width = `${progress}%`;
    $("element-label").textContent = `ELEMENTO ${q.element}`;
    $("question-text").textContent = q.text;
    $("validation-message").textContent = "";
    $("back-btn").disabled = current === 0;
    $("next-btn").textContent = current === questions.length - 1 ? "Ver resultados →" : "Siguiente →";
    const container = $("answer-options");
    container.innerHTML = "";
    options.forEach(option => {
      const label = document.createElement("label");
      label.className = "answer-option" + (answers[current] === option.value ? " selected" : "");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "answer";
      radio.value = option.value;
      radio.checked = answers[current] === option.value;
      radio.addEventListener("change", () => {
        answers[current] = option.value;
        renderQuestion();
      });
      const number = document.createElement("span");
      number.className = "option-number";
      number.textContent = option.value;
      const text = document.createElement("span");
      text.textContent = option.label;
      label.append(radio, number, text);
      container.appendChild(label);
    });
  }

  function showResult() {
    const { scores, sorted, relative } = window.calculateScores(answers);
    const [topType, topScore] = sorted[0];
    const tied = sorted.filter(([, score]) => score === topScore).map(([type]) => type);
    $("result-type").textContent = tied.length === 1 ? topType : tied.join(" / ");
    $("result-subtitle").textContent = tied.length === 1
      ? `Mayor puntuación relativa · ${topScore} puntos`
      : `Empate entre ${tied.length} tipos · ${topScore} puntos`;
    $("result-description").textContent = "Resultado provisional basado en la configuración actual. Las preguntas de esta versión son ejemplos y no deben interpretarse como un test final validado.";

    const list = $("score-list");
    list.innerHTML = "";
    sorted.forEach(([type, score]) => {
      const row = document.createElement("div");
      row.className = "score-item";
      const code = document.createElement("span");
      code.className = "score-code";
      code.textContent = type;
      const track = document.createElement("div");
      track.className = "score-track";
      const fill = document.createElement("div");
      fill.className = "score-fill";
      fill.style.width = `${relative[type]}%`;
      track.appendChild(fill);
      const value = document.createElement("span");
      value.className = "score-value";
      value.textContent = `${score} pts`;
      row.append(code, track, value);
      list.appendChild(row);
    });
    show(result);
  }

  $("start-btn").addEventListener("click", () => { current = 0; show(test); renderQuestion(); });
  $("back-btn").addEventListener("click", () => {
    if (current > 0) { current--; renderQuestion(); }
  });
  $("next-btn").addEventListener("click", () => {
    if (answers[current] == null) {
      $("validation-message").textContent = "Selecciona una respuesta para continuar.";
      return;
    }
    if (current < questions.length - 1) { current++; renderQuestion(); }
    else if (answers.every(answer => answer != null)) showResult();
  });
  $("restart-btn").addEventListener("click", () => {
    answers.fill(null); current = 0; show(intro);
  });
  $("download-btn").addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: "Respuestas locales del usuario; puntuación experimental, no diagnóstico.",
      answers: questions.map((q, i) => ({ id: q.id, element: q.element, answer: answers[i] })),
      result: window.calculateScores(answers).sorted.map(([type, score]) => ({ type, score }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "socionics-test-responses.json"; a.click();
    URL.revokeObjectURL(url);
  });

  // Comprobaciones de configuración: evita errores silenciosos en los grupos.
  try {
    questions.forEach(q => window.getGroups(q));
  } catch (error) {
    console.error(error);
    $("validation-message").textContent = error.message;
  }
})();
