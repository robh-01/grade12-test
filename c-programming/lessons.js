const get = (id) => document.getElementById(id);
const overview = get("overview");
const lesson = get("lesson");
const heading = get("lesson-title");
const source = get("source");
const notes = get("notes");
const copyStatus = get("copy-status");
const previous = get("previous");
const next = get("next");

function programNumber(index) {
  return String(index + 1).padStart(2, "0");
}

function programLink(index) {
  return `#program-${programNumber(index)}`;
}

for (const [index, program] of programs.entries()) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  const number = document.createElement("span");
  number.className = "number";
  number.textContent = programNumber(index);
  link.href = programLink(index);
  link.append(number, program.title);
  item.append(link);
  get("program-list").append(item);
}

function showPage(moveFocus = false) {
  const match = location.hash.match(/^#program-(\d{2})$/);
  const index = match ? Number(match[1]) - 1 : -1;
  const program = programs[index];
  overview.hidden = Boolean(program);
  lesson.hidden = !program;

  if (!program) {
    document.title = "C Programming | Class 12";
    if (moveFocus) overview.querySelector("h1").focus();
    return;
  }

  document.title = `${program.title} | C Programming`;
  get("lesson-position").textContent = `Program ${index + 1} of ${programs.length}`;
  heading.textContent = program.title;
  get("problem").textContent = program.problem;
  source.textContent = program.code;
  source.parentElement.scrollLeft = 0;
  copyStatus.textContent = "";

  notes.replaceChildren();
  for (const [term, explanation] of program.notes) {
    const note = document.createElement("div");
    const label = document.createElement("dt");
    const code = document.createElement("code");
    const description = document.createElement("dd");
    code.textContent = term;
    label.append(code);
    description.textContent = explanation;
    note.append(label, description);
    notes.append(note);
  }

  for (const key of ["sample", "change", "practice"]) {
    const content = get(key);
    content.textContent = program[key];
    content.closest("details").open = false;
  }

  previous.hidden = index === 0;
  previous.href = previous.hidden ? "#programs" : programLink(index - 1);
  next.hidden = index === programs.length - 1;
  next.href = next.hidden ? "#programs" : programLink(index + 1);
  if (moveFocus) heading.focus();
}

function copyWithSelection(code) {
  const field = document.createElement("textarea");
  field.value = code;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    get("copy").focus();
  }
}

get("copy").addEventListener("click", async () => {
  const code = source.textContent;
  let copied = false;

  try {
    await navigator.clipboard.writeText(code);
    copied = true;
  } catch {
    if (lesson.hidden || code !== source.textContent) return;
    try {
      copied = copyWithSelection(code);
    } catch {
      copied = false;
    }
  }

  if (lesson.hidden || code !== source.textContent) return;
  copyStatus.textContent = copied ? "Copied" : "Code selected. Press Ctrl+C or ⌘C.";
  if (!copied) {
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});

window.addEventListener("hashchange", () => showPage(true));
document.addEventListener("keydown", (event) => {
  if (lesson.hidden || event.defaultPrevented || event.altKey || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.target.closest("button, a, summary, pre")) {
    return;
  }
  const link = { ArrowLeft: previous, ArrowRight: next }[event.key];
  if (link && !link.hidden) {
    event.preventDefault();
    location.hash = link.hash;
  }
});

showPage();
