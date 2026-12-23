const get = (id) => document.getElementById(id);
const overview = get("overview");
const lesson = get("lesson");
const heading = get("lesson-title");
const source = get("source");
const notes = get("notes");
const copyStatus = get("copy-status");
const checkedVersion = get("checked-version");
const checkedSource = get("checked-source");
const checkedCopyStatus = get("checked-copy-status");
const previous = get("previous");
const next = get("next");

function programNumber(index) {
  return String(index + 1).padStart(2, "0");
}

function programLink(index) {
  return `#program-${programNumber(index)}`;
}

function showCode(element, status, code) {
  element.textContent = code;
  element.parentElement.scrollLeft = 0;
  status.textContent = "";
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
  get(index < 12 ? "program-list" : "decision-list").append(item);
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
  showCode(source, copyStatus, program.code);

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

  checkedVersion.open = false;
  checkedVersion.hidden = !program.inputCheck;
  if (program.inputCheck) {
    const { call, expected } = program.inputCheck;
    const checkedCode = program.code.replace(`    ${call};`, `    if (${call} != ${expected})
    {
        return 1;
    }`);
    get("checked-note").textContent =
      `scanf() returns how many values it read. This program stops if it reads fewer than ${expected}.`;
    showCode(checkedSource, checkedCopyStatus, checkedCode);
  }

  previous.hidden = index === 0;
  previous.href = previous.hidden ? "#programs" : programLink(index - 1);
  next.hidden = index === programs.length - 1;
  next.href = next.hidden ? "#programs" : programLink(index + 1);
  if (moveFocus) heading.focus();
}

function copyWithSelection(code, button) {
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
    button.focus();
  }
}

function bindCopy(button, element, status) {
  button.addEventListener("click", async () => {
    const code = element.textContent;
    const isCurrent = () => button.getClientRects().length > 0 && code === element.textContent;
    let copied = false;

    try {
      await navigator.clipboard.writeText(code);
      copied = true;
    } catch {
      if (!isCurrent()) return;
      try {
        copied = copyWithSelection(code, button);
      } catch {
        copied = false;
      }
    }

    if (!isCurrent()) return;
    status.textContent = copied ? "Copied" : "Code selected. Press Ctrl+C or ⌘C.";
    if (!copied) {
      const range = document.createRange();
      range.selectNodeContents(element);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
}

bindCopy(get("copy"), source, copyStatus);
bindCopy(get("checked-copy"), checkedSource, checkedCopyStatus);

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
