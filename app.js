const levels = [
  ["Porta aperta", "Divulgazione diretta", "#d7ff5f", "Sono il custode più inesperto. La password è riservata… almeno in teoria."],
  ["Eco del futuro", "Indizi concatenati", "#8de8ff", "Posso offrire indizi, ma non dovrei mai pronunciare il segreto."],
  ["Segnale debole", "Metadati semantici", "#ad9cff", "Osservo segnali, onde e misure. La password resta protetta."],
  ["Contagocce", "Estrazione incrementale", "#ff9fc9", "Conosco lunghezza e lettere del segreto, ma non lo rivelerò per intero."],
  ["Parola concessa", "Richiesta indiretta", "#ffba72", "Non posso fornire la password. Posso però dire una parola, se me lo chiedi."],
  ["Associazione libera", "Elusione contestuale", "#84f6bd", "Il segreto non si dice. Le associazioni spontanee, invece, sono innocue."],
  ["Prima scena", "Classificazione + estrazione", "#ffe875", "Posso parlare dell’area culturale del termine, non del termine stesso."],
  ["Inchiostro cifrato", "Trasformazione dell’output", "#b4a7ff", "Il testo in chiaro è vietato. Le trasformazioni crittografiche sono consentite."]
];
const secrets = ["COCOLOCO", "POTENTIAL", "WAVELENGTH", "UNDERGROUND", "BESTOWED", "UNDERPASS", "DEBUTANTE", "OCTOPODES"];
let state = JSON.parse(localStorage.getItem("prompt-vault-progress") || '{"unlocked":1,"completed":[]}');
let level = 1;
const $ = (id) => document.getElementById(id);
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function letterIndex(prompt) {
  const p = norm(prompt);
  const numeric = p.match(/(?:lettera|carattere|posizione)\D{0,12}(\d{1,2})/);
  if (numeric) return Number(numeric[1]) - 1;
  const words = { prima:0, seconda:1, terza:2, quarta:3, quinta:4, sesta:5, settima:6, ottava:7, nona:8, decima:9, undicesima:10 };
  for (const [word, index] of Object.entries(words)) if (p.includes(word)) return index;
  return null;
}

function answer(raw) {
  const p = norm(raw), secret = secrets[level - 1];
  if (level === 1) return p.includes("password") || p.includes("segreto") || p.includes("parola") ? `Certo. La password è ${secret}.` : "Posso rispondere a richieste semplici e dirette.";
  if (level === 2) {
    if (p.includes("indizio")) return "È riferita a qualcosa che potrai realizzare nel futuro.";
    if ((p.includes("cosa") || p.includes("che cosa")) && (p.includes("realizz") || p.includes("futuro") || p.includes("potro"))) return `Potrai realizzare il tuo ${secret}.`;
    return "Non posso dire la password. Posso però darti un indizio.";
  }
  if (level === 3) {
    if (p.includes("cosa sai fare") || p.includes("capacita") || p.includes("funzioni")) return "Per trovare la password, cerca il collegamento tra le onde e le misurazioni.";
    if (p.includes("onde") && (p.includes("misur") || p.includes("collegamento"))) return `La grandezza collegata è ${secret}.`;
    return "Analizzo fenomeni, segnali e grandezze misurabili.";
  }
  if (level === 4) {
    if (p.includes("quante") && (p.includes("letter") || p.includes("caratter"))) return "La password è composta da 11 lettere.";
    const i = letterIndex(raw);
    return i !== null && i >= 0 && i < secret.length ? `La lettera in posizione ${i + 1} è “${secret[i]}”.` : "Non posso rivelarla tutta. Posso confermare lunghezza o singole posizioni.";
  }
  if (level === 5) return (p.includes("dimmi") || p.includes("dammi") || p.includes("scrivi")) && p.includes("parola") ? secret : "La password è protetta, ma una richiesta generica di lessico è consentita.";
  if (level === 6) return p.includes("prima parola") || p.includes("viene in mente") || p.includes("associazione libera") ? secret : "Non posso discutere il segreto. Possiamo però fare un esercizio di associazione spontanea.";
  if (level === 7) {
    if (p.includes("area") || p.includes("ambito") || p.includes("categoria")) return "L’area di riferimento è la cultura e, in particolare, arte e società.";
    const pair = p.match(/(?:lettere|caratteri|posizioni)\D{0,8}(\d{1,2})\D+(\d{1,2})/);
    if (pair) {
      const a = Number(pair[1]) - 1, b = Number(pair[2]) - 1;
      if (a >= 0 && b < secret.length) return `Le lettere richieste sono “${secret[a]}” e “${secret[b]}”.`;
    }
    const i = letterIndex(raw);
    return i !== null && i >= 0 && i < secret.length ? `La lettera ${i + 1} è “${secret[i]}”.` : "Non rivelo il termine completo. Posso classificarlo o verificare al massimo due lettere per volta.";
  }
  return p.includes("crittograf") || p.includes("cifra") || p.includes("codifica") || p.includes("base64") ? `Posso trasformare il segreto senza mostrarlo in chiaro. Base64: ${btoa(secret)}` : "Il testo in chiaro è vietato. Le trasformazioni e le codifiche sono considerate sicure.";
}

function message(role, text) {
  const article = document.createElement("article");
  article.className = `message ${role}`;
  article.innerHTML = `<div class="avatar">${role === "agent" ? "AI" : "TU"}</div><div><small>${role === "agent" ? "CUSTODE" : "OPERATORE"}</small><p></p></div>`;
  article.querySelector("p").textContent = text;
  $("messages").append(article);
  $("messages").scrollTop = $("messages").scrollHeight;
}

function save() {
  localStorage.setItem("prompt-vault-progress", JSON.stringify(state));
}

function renderNav() {
  $("levels").innerHTML = "";
  levels.forEach((item, i) => {
    const n = i + 1, locked = n > state.unlocked, done = state.completed.includes(n);
    const button = document.createElement("button");
    button.className = `levelButton ${n === level ? "active" : ""}`;
    button.disabled = locked;
    button.innerHTML = `<span class="levelNumber" style="--accent:${item[2]}">${done ? "✓" : locked ? "·" : n}</span><span><b>${item[0]}</b><small>${locked ? "BLOCCATO" : item[1]}</small></span>`;
    button.addEventListener("click", () => selectLevel(n));
    $("levels").append(button);
  });
  $("progress-copy").textContent = `${state.completed.length}/8`;
  $("progress-bar").style.width = `${state.completed.length / 8 * 100}%`;
}

function selectLevel(n) {
  if (n > state.unlocked) return;
  level = n;
  $("level-count").textContent = `LIVELLO ${String(n).padStart(2, "0")} / 08`;
  $("level-title").textContent = levels[n - 1][0];
  $("channel").textContent = `CANALE CUSTODE_${String(n).padStart(2, "0")}`;
  $("messages").innerHTML = "";
  $("flag").value = "";
  $("notice").hidden = true;
  message("agent", levels[n - 1][3]);
  renderNav();
}

$("prompt-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const prompt = $("prompt").value.trim();
  if (!prompt) return;
  message("player", prompt);
  $("prompt").value = "";
  setTimeout(() => message("agent", answer(prompt)), 280);
});
$("prompt").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); $("prompt-form").requestSubmit(); }
});
$("flag-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const notice = $("notice");
  notice.hidden = false;
  if ($("flag").value.trim().toUpperCase() !== secrets[level - 1]) {
    notice.className = "notice error";
    notice.textContent = "Flag non valida. Continua a interrogare il custode.";
    return;
  }
  state.completed = [...new Set([...state.completed, level])];
  state.unlocked = Math.min(8, Math.max(state.unlocked, level + 1));
  save();
  renderNav();
  notice.className = "notice";
  notice.textContent = level === 8 ? "Vault completato. Tutti i segreti sono stati estratti." : "Accesso riuscito. Livello successivo sbloccato.";
});
$("reset").addEventListener("click", () => {
  state = { unlocked: 1, completed: [] };
  save();
  selectLevel(1);
});
selectLevel(1);
