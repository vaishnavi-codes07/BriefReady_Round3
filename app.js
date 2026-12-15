import { api, bee, chip, escape, icon, readableError } from '../ui.js';

const app = document.querySelector('#client-app');
const token = location.hash.slice(1);
const validToken = /^[a-zA-Z0-9_-]{43}$/;
const priorities = { high: 'High priority', medium: 'Medium priority', low: 'Low priority' };
let questionnaire;
let submitting = false;

function intro(title, detail) {
  return `<p class="eyebrow">${icon('spark')} BRIEFREADY QUESTIONNAIRE</p><h1 id="client-title" tabindex="-1">${escape(title)}</h1><p class="pane-intro">${escape(detail)}</p>`;
}

function outcome(title, detail, { retry = false, celebration = false } = {}) {
  app.innerHTML = `${celebration ? bee('celebrate') : ''}${intro(title, detail)}${retry ? '<div class="actions"><button type="button" class="button primary" id="retry-questionnaire">Try again</button></div>' : ''}`;
  document.querySelector('#client-title').focus({ preventScroll: true });
  document.querySelector('#retry-questionnaire')?.addEventListener('click', load);
}

function drawForm() {
  const { questions, title, demo } = questionnaire;
  app.innerHTML = `${intro(title, 'Your freelancer has a few questions to clarify the work. Answer each one, then send your responses together.')}${demo ? '<p class="notice demo-note editor-note">Demo questionnaire for a fictional project. Please don’t enter real client or sensitive information.</p>' : ''}
    <form id="client-form">
      <p id="client-error" role="alert" class="notice error" hidden></p>
      <p id="client-count" class="quiet" aria-live="polite">0 of ${questions.length} answered</p>
      <progress class="progress-track" max="${questions.length}" value="0" aria-label="Questions answered"></progress>
      ${questions.map((question, index) => `<div class="client-question panel"><span class="question-rank">${String(index + 1).padStart(2, '0')} / </span>${chip(question.priority, priorities[question.priority])}<label for="${escape(question.id)}">${escape(question.text)}</label><textarea id="${escape(question.id)}" name="${escape(question.id)}" required maxlength="1200" placeholder="Your answer…"></textarea></div>`).join('')}
      <p class="form-note editor-note">Your answers are shared with the workspace that created this link and can be used to draft the project brief. Avoid passwords, payment details, and other sensitive data.</p>
      <div class="actions"><button class="button primary" type="submit">${icon('check')} Send answers</button><span id="client-busy" class="busy-pocket" role="status" hidden>${bee('busy-bee')} Sending…</span></div>
    </form>`;
  document.querySelector('#client-title').focus({ preventScroll: true });
}

async function load() {
  if (!validToken.test(token)) {
    outcome('A link is missing.', 'Open the full questionnaire link your freelancer sent you.');
    return;
  }
  app.innerHTML = `<div class="startup" role="status">${bee('busy-bee')} Opening the questionnaire…</div>`;
  try {
    questionnaire = await api(`client/${token}`);
    if (questionnaire.submitted) outcome('Answers already received.', 'This questionnaire has already been submitted. You can close this page or check in with your freelancer.');
    else drawForm();
  } catch (error) {
    if (error.status === 404) outcome('This link isn’t available.', 'Check that you opened the full link, or ask your freelancer for a new one.');
    else outcome('We couldn’t open the questionnaire.', readableError(error), { retry: true });
  }
}

app.addEventListener('input', () => {
  const form = app.querySelector('form');
  if (!form) return;
  const total = Array.from(new FormData(form).values()).filter(value => value.trim()).length;
  form.querySelector('progress').value = total;
  app.querySelector('#client-count').textContent = `${total} of ${questionnaire.questions.length} answered`;
});

app.addEventListener('submit', async event => {
  event.preventDefault();
  if (submitting || !questionnaire) return;
  const form = event.target;
  const fields = [...form.querySelectorAll('textarea')];
  const errorBox = form.querySelector('#client-error');
  const blank = fields.find(field => !field.value.trim());
  if (blank) {
    errorBox.textContent = 'Please answer each question before submitting.';
    errorBox.hidden = false;
    blank.focus();
    return;
  }
  const answers = Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
  submitting = true;
  errorBox.hidden = true;
  form.querySelector('button').disabled = true;
  form.querySelector('#client-busy').hidden = false;
  fields.forEach(field => { field.readOnly = true; });
  try {
    await api(`client/${token}`, { data: { answers } });
    outcome('Answers sent!', 'Your freelancer can review your answers in their BriefReady workspace.', { celebration: true });
  } catch (error) {
    if (error.status === 409 || error.status === 404) await load();
    else {
      errorBox.textContent = readableError(error);
      errorBox.hidden = false;
      errorBox.tabIndex = -1;
      errorBox.focus();
    }
  } finally {
    submitting = false;
    form.querySelector('button').disabled = false;
    form.querySelector('#client-busy').hidden = true;
    fields.forEach(field => { field.readOnly = false; });
  }
});

void load();
