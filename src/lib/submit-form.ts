// Client-side enhancement shared by the quote and click & collect forms.
// Messages come from data-* attributes on the <form> so they follow the page language.

type Options = {
  validate?: (form: HTMLFormElement) => string[]; // extra invalid field names
  onSuccess?: (form: HTMLFormElement) => void;
  invalidMessage?: (form: HTMLFormElement) => string | undefined; // overrides the generic message
};

export function enhanceForm(form: HTMLFormElement, opts: Options = {}) {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');
  const msg = form.dataset;

  const setStatus = (kind: 'success' | 'error' | '', text = '') => {
    if (!status) return;
    status.dataset.kind = kind;
    status.textContent = text;
  };

  const markInvalid = (names: string[]) => {
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    names.forEach((n) => form.querySelectorAll(`[name="${n}"]`).forEach((el) => el.setAttribute('aria-invalid', 'true')));
  };

  form.addEventListener('input', (e) => (e.target as HTMLElement).removeAttribute?.('aria-invalid'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('');

    const invalid = Array.from(form.elements)
      .filter((el): el is HTMLInputElement => 'checkValidity' in el && !(el as HTMLInputElement).checkValidity())
      .map((el) => el.name);
    invalid.push(...(opts.validate?.(form) ?? []));
    if (invalid.length) {
      markInvalid(invalid);
      setStatus('error', opts.invalidMessage?.(form) || msg.invalid);
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const label = submit?.textContent ?? '';
    if (submit) { submit.disabled = true; submit.textContent = msg.sending ?? '…'; }
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        markInvalid([]);
        setStatus('success', msg.success);
        opts.onSuccess?.(form);
      } else if (data.errors) {
        markInvalid(Object.keys(data.errors));
        setStatus('error', (data.errors.closed && msg.closed) || msg.invalid);
      } else {
        setStatus('error', msg.error);
      }
    } catch {
      setStatus('error', msg.error);
    } finally {
      if (submit) { submit.disabled = false; submit.textContent = label; }
      status?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}
