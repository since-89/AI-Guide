(() => {
  function initGuide() {
    const checklist = document.getElementById('relocation-tool');
    if (checklist && !checklist.dataset.ready) {
      checklist.dataset.ready = 'true';
      const items = [...checklist.querySelectorAll('input[type=checkbox]')];
      const status = document.getElementById('checklist-status');
      const progress = document.getElementById('checklist-progress');
      const key = 'ai-guide-relocation-v1';
      let canSave = true;
      const storageNote = document.getElementById('checklist-storage');
      function storageUnavailable() {
        canSave = false;
        storageNote.textContent = 'Storage unavailable. Progress will reset when you leave or reload.';
      }
      try {
        const saved = JSON.parse(localStorage.getItem(key) || '[]');
        if (Array.isArray(saved)) items.forEach(item => { item.checked = saved.includes(item.value); });
      } catch (_) { storageUnavailable(); }
      function update(save) {
        const checked = items.filter(item => item.checked).map(item => item.value);
        status.textContent = checked.length + ' of ' + items.length + ' completed';
        progress.max = items.length; progress.value = checked.length;
        if (save && canSave) {
          try { localStorage.setItem(key, JSON.stringify(checked)); }
          catch (_) { storageUnavailable(); }
        }
      }
      items.forEach(item => item.addEventListener('change', () => update(true)));
      document.getElementById('checklist-reset').addEventListener('click', () => {
        items.forEach(item => { item.checked = false; }); update(true);
      });
      update(false);
    }
    const budget = document.getElementById('budget-tool');
    if (budget && !budget.dataset.ready) {
      budget.dataset.ready = 'true';
      const fields = [...budget.querySelectorAll('[data-budget]')];
      const money = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
      const expenses = document.getElementById('budget-expenses');
      const remaining = document.getElementById('budget-remaining');
      const error = document.getElementById('budget-error');
      function calculate() {
        const invalid = fields.some(field => !field.validity.valid || (field.value !== '' && !Number.isFinite(field.valueAsNumber)));
        if (invalid) {
          error.textContent = 'Enter nonnegative dollar amounts with at most two decimal places.';
          expenses.textContent = remaining.textContent = '—'; return;
        }
        const value = field => Math.round((field.valueAsNumber || 0) * 100);
        const sum = fields.filter(field => field.dataset.budget === 'expense').reduce((total, field) => total + value(field), 0);
        const income = value(fields.find(field => field.dataset.budget === 'income'));
        if (![sum, income, income-sum].every(Number.isSafeInteger)) {
          error.textContent = 'Please enter smaller amounts.'; expenses.textContent = remaining.textContent = '—'; return;
        }
        error.textContent = '';
        expenses.textContent = money.format(sum / 100);
        remaining.textContent = money.format((income - sum) / 100);
      }
      fields.forEach(field => field.addEventListener('input', calculate));
      document.getElementById('budget-reset').addEventListener('click', () => {
        fields.forEach(field => { field.value = ''; }); calculate();
      });
      calculate();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGuide);
  else initGuide();
  if (typeof document$ !== 'undefined') document$.subscribe(initGuide);
})();
