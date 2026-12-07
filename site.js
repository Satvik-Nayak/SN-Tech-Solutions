const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const compact = window.matchMedia('(max-width: 850px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.toggleAttribute('data-collapsed', compact.matches && !open);
}

function updateNavigation() {
  menu.hidden = !compact.matches;
  setMenu(!compact.matches);
}

updateNavigation();
compact.addEventListener('change', updateNavigation);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (compact.matches && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && compact.matches && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function setupEnquiry(form) {
  const status = form.querySelector('.form-status');
  const copyButton = form.querySelector('.copy');

  const topic = new URLSearchParams(window.location.search).get('topic');
  if ([...form.elements.topic.options].some((option) => option.value === topic)) {
    form.elements.topic.value = topic;
  }

  function buildDraft() {
    const values = new FormData(form);
    const subject = values.get('topic') + ' | SN Tech Solutions';
    const body = values.get('message').trim() + '\n\nFrom: ' + values.get('name').trim();
    return { subject, body };
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const draft = buildDraft();
    window.location.href = 'mailto:info@sntechsolutions.in?subject='
      + encodeURIComponent(draft.subject) + '&body=' + encodeURIComponent(draft.body);
    status.textContent = 'If your email app did not open, copy the message and email info@sntechsolutions.in.';
  });

  copyButton.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const draft = buildDraft();
    try {
      await navigator.clipboard.writeText(draft.subject + '\n\n' + draft.body);
      status.textContent = 'Message copied. Paste it into an email to info@sntechsolutions.in.';
    } catch {
      form.elements.message.select();
      status.textContent = 'Copy the selected text and email info@sntechsolutions.in.';
    }
  });
}

const form = document.querySelector('#enquiry');
if (form) setupEnquiry(form);

document.querySelector('#year').textContent = new Date().getFullYear();
