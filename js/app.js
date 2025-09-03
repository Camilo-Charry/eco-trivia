// === Estado global ===
const state = {
  playerName: null,
  startedAt: null,
  currentDifficulty: "easy",
  indexInDifficulty: 0,
  stats: { easy: 0, medium: 0, hard: 0 },
  statsWrong: { easy: 0, medium: 0, hard: 0 },
  lifelines: { fifty: false, hint: false, skip: false },
  removedOptions: new Set(),
  pendingAfterResult: null,
  resultAutoTimer: null,
};

const MAX_PER_DIFFICULTY = 6;
const ORDER = ["easy", "medium", "hard"];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function safeRun(fn){
  try{ fn(); }catch(e){ console.error(e); showToast("Hubo un problema iniciando el juego."); }
}

function showToast(msg){
  const el = $("#feedback");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1400);
}

function setProgressBar(){
  const totalIndex = ORDER.indexOf(state.currentDifficulty) * MAX_PER_DIFFICULTY + state.indexInDifficulty;
  const percentage = Math.round(((totalIndex) / (MAX_PER_DIFFICULTY * ORDER.length)) * 100);
  $("#levels-bar-inner").style.width = Math.min(100, percentage) + "%";
  $("#level-text").textContent = `Nivel ${totalIndex + 1}/18`;
  $("#chip-difficulty").textContent = DIFFICULTY_LABELS[state.currentDifficulty];
}

function getCurrentQuestion(){
  const qs = QUESTION_SETS[state.currentDifficulty];
  return qs[state.indexInDifficulty];
}

function shuffle(arr){ return arr.map(v=>[Math.random(), v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]); }

function renderQuestion(){
  const q = getCurrentQuestion();
  state.removedOptions.clear();
  $("#question-image").src = q.image;
  $("#question-caption").textContent = q.caption ?? "";
  $("#question-text").textContent = q.text;
  const answersGrid = $(".answers-grid");
  answersGrid.innerHTML = "";
  Object.entries(q.options).forEach(([key, text]) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.type = "button";
    btn.dataset.key = key;
    btn.innerHTML = `<span class="tag">${key}.</span> <span class="text">${text}</span>`;
    btn.addEventListener("click", () => handleAnswer(key));
    answersGrid.appendChild(btn);
  });
  $("#tip-overlay").classList.add("hidden");
  $("#result-overlay").classList.add("hidden");
}

function advanceLevel(){
  state.stats[state.currentDifficulty] += 1;
  const q = getCurrentQuestion();
  showTip(q.tip);
}

function showTip(text){
  $("#tip-text").textContent = text || "Cuida el planeta: cada acción cuenta.";
  $("#tip-overlay").classList.remove("hidden");
}

function closeTipAndAdvance(){
  const curIdx = state.indexInDifficulty;
  if (curIdx < MAX_PER_DIFFICULTY - 1){
    state.indexInDifficulty += 1;
  } else {
    const currentOrderIndex = ORDER.indexOf(state.currentDifficulty);
    if (currentOrderIndex < ORDER.length - 1){
      state.currentDifficulty = ORDER[currentOrderIndex + 1];
      state.indexInDifficulty = 0;
      showToast(`¡Avanzas a ${DIFFICULTY_LABELS[state.currentDifficulty]}!`);
    } else {
      return endGame();
    }
  }
  setProgressBar();
  renderQuestion();
}

function showResult(isCorrect, message){
  const overlay = $("#result-overlay");
  const modal = $("#result-modal");
  const title = $("#result-title");
  const text = $("#result-text");
  modal.classList.remove("mini-modal--success","mini-modal--error");
  if (isCorrect){
    modal.classList.add("mini-modal--success");
    title.textContent = "¡Correcto!";
    text.textContent = message || "Tu respuesta es correcta.";
  } else {
    modal.classList.add("mini-modal--error");
    title.textContent = "Incorrecto";
    text.textContent = message || "Respuesta incorrecta. Pasas al siguiente nivel.";
  }
  overlay.classList.remove("hidden");
  if (state.resultAutoTimer){ clearTimeout(state.resultAutoTimer); }
  state.resultAutoTimer = setTimeout(() => {
    if (!overlay.classList.contains("hidden")){
      $("#result-continue").click();
    }
  }, 1600);
}

function endGame(){
  const finishedAt = new Date();
  const elapsedSec = Math.floor((finishedAt - state.startedAt)/1000);
  const lifelineCount = Object.values(state.lifelines).filter(Boolean).length;
  const playerRecord = {
    name: state.playerName,
    startedAt: state.startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    stats: state.stats,
    statsWrong: state.statsWrong,
    lifelines: state.lifelines,
    elapsedSec
  };
  try {
    const existing = JSON.parse(localStorage.getItem("ecoTriviaPlayers") || "[]");
    existing.push(playerRecord);
    localStorage.setItem("ecoTriviaPlayers", JSON.stringify(existing));
  } catch(e) { console.warn("No se pudo guardar en localStorage", e); }

  $("#screen-game").classList.add("hidden");
  $("#screen-end").classList.remove("hidden");
  $("#end-player").textContent = state.playerName;
  $("#sum-easy").textContent = state.stats.easy;
  $("#sum-medium").textContent = state.stats.medium;
  $("#sum-hard").textContent = state.stats.hard;
  $("#sum-wrong-easy").textContent = state.statsWrong.easy;
  $("#sum-wrong-medium").textContent = state.statsWrong.medium;
  $("#sum-wrong-hard").textContent = state.statsWrong.hard;
  const totalCorrect = state.stats.easy + state.stats.medium + state.stats.hard;
  const totalWrong = state.statsWrong.easy + state.statsWrong.medium + state.statsWrong.hard;
  $("#sum-total-correct").textContent = totalCorrect;
  $("#sum-total-wrong").textContent = totalWrong;
  $("#sum-lifelines").textContent = lifelineCount;
  const m = Math.floor(elapsedSec/60).toString();
  const s = (elapsedSec%60).toString().padStart(2,"0");
  $("#sum-time").textContent = `${m}:${s}`;
}

function handleAnswer(key){
  const q = getCurrentQuestion();
  const all = $$(".answer");
  all.forEach(btn => btn.disabled = true);
  const selectedBtn = all.find(b => b.dataset.key === key);
  if (key === q.correct){
    selectedBtn.classList.add("correct");
    showToast("¡Correcto!");
    state.pendingAfterResult = () => { advanceLevel(); };
    showResult(true, "¡Bien hecho! Avanzas al siguiente nivel.");
  } else {
    selectedBtn.classList.add("incorrect");
    showToast("Incorrecto. Avanzas al siguiente nivel.");
    state.statsWrong[state.currentDifficulty] += 1;
    const tipText = getCurrentQuestion().tip;
    state.pendingAfterResult = () => { showTip(tipText); };
    showResult(false, "¡Sigue intentando! Aprendes con cada pregunta.");
  }
}

// === Comodines ===
function lifeline5050(){
  if (state.lifelines.fifty) return;
  const q = getCurrentQuestion();
  const wrongKeys = Object.keys(q.options).filter(k => k !== q.correct);
  const toRemove = shuffle(wrongKeys).slice(0,2);
  state.removedOptions = new Set(toRemove);
  $$(".answer").forEach(btn => {
    if (state.removedOptions.has(btn.dataset.key)){
      btn.classList.add("removed");
      btn.disabled = true;
    }
  });
  state.lifelines.fifty = true;
  $("#lifeline-5050").classList.add("used");
}

function lifelineHint(){
  if (state.lifelines.hint) return;
  const q = getCurrentQuestion();
  showTip(q.hint || "Piensa en los componentes del ecosistema.");
  state.lifelines.hint = true;
  $("#lifeline-hint").classList.add("used");
}

function lifelineSkip(){
  if (state.lifelines.skip) return;
  state.lifelines.skip = true;
  $("#lifeline-skip").classList.add("used");
  showToast("Usaste Eco‑salto. Avanzas al siguiente nivel.");
  const tipText = getCurrentQuestion().tip;
  showTip(tipText);
}

// === UI y flujo ===
function setupUI(){
  $("#player-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#player-name").value.trim();
    if (!name){ $("#player-name").focus(); showToast("Escribe tu nombre"); return; }
    startGame(name);
  });

  $("#lifeline-5050").addEventListener("click", lifeline5050);
  $("#lifeline-hint").addEventListener("click", lifelineHint);
  $("#lifeline-skip").addEventListener("click", lifelineSkip);

  $("#tip-close").addEventListener("click", () => {
    $("#tip-overlay").classList.add("hidden");
    closeTipAndAdvance();
  });

  $("#result-continue").addEventListener("click", () => {
    if (state.resultAutoTimer){ clearTimeout(state.resultAutoTimer); state.resultAutoTimer = null; }
    $("#result-overlay").classList.add("hidden");
    if (state.pendingAfterResult){
      const fn = state.pendingAfterResult;
      state.pendingAfterResult = null;
      fn();
    }
  });

  $("#btn-restart").addEventListener("click", () => {
    resetState();
    $("#screen-end").classList.add("hidden");
    $("#screen-start").classList.remove("hidden");
  });
  $("#btn-exit").addEventListener("click", () => {
    resetState();
    location.reload();
  });
}

function resetState(){
  state.playerName = null;
  state.startedAt = null;
  state.currentDifficulty = "easy";
  state.indexInDifficulty = 0;
  state.stats = { easy: 0, medium: 0, hard: 0 };
  state.statsWrong = { easy: 0, medium: 0, hard: 0 };
  state.lifelines = { fifty: false, hint: false, skip: false };
  state.removedOptions.clear();
  state.pendingAfterResult = null;
  if (state.resultAutoTimer){ clearTimeout(state.resultAutoTimer); state.resultAutoTimer = null; }
}

function startGame(name){
  resetState();
  state.playerName = name;
  state.startedAt = new Date();
  $("#player-pill").textContent = `👤 ${name}`;
  $("#screen-start").classList.add("hidden");
  $("#screen-game").classList.remove("hidden");
  setProgressBar();
  renderQuestion();
}

document.addEventListener("DOMContentLoaded", () => {
  safeRun(setupUI);
});
