# Interactive tools

Plan your move and explore your monthly expenses. Everything runs in your browser; no account or paid service is required.

## Relocation checklist

Use this as a planning aid, not a list of legal requirements. Your situation and eligibility may differ.

<div class="ai-tool" id="relocation-tool">
  <div class="ai-progress-label"><strong>Your progress</strong><output id="checklist-status" aria-live="polite">0 of 8 completed</output></div>
  <progress id="checklist-progress" value="0" max="8" aria-label="Relocation checklist progress"></progress>
  <div class="ai-checks">
    <label><input type="checkbox" value="documents"> Organize travel and immigration documents</label>
    <label><input type="checkbox" value="housing"> Plan housing and home essentials</label>
    <label><input type="checkbox" value="insurance"> Review health insurance arrangements</label>
    <label><input type="checkbox" value="ssn"> Check Social Security number eligibility and process</label>
    <label><input type="checkbox" value="banking"> Research banking and phone options</label>
    <label><input type="checkbox" value="transport"> Plan transportation and driving arrangements</label>
    <label><input type="checkbox" value="work"> Check work authorization requirements, if applicable</label>
    <label><input type="checkbox" value="groceries"> Find local grocery stores and everyday resources</label>
  </div>
  <button type="button" class="ai-reset" id="checklist-reset">Clear checklist</button>
  <p class="ai-note" id="checklist-storage">Progress is saved on this browser only when local storage is available.</p>
  <noscript><p>Enable JavaScript to track and save progress.</p></noscript>
</div>

Related reads: [EAD guide](ead.md) · [NC driver's license](dmv-license.md) · [Groceries](groceries.md)

## Monthly living expense calculator

Enter your own monthly estimates in US dollars. This is an arithmetic budgeting tool, not a cost-of-living forecast.

<div class="ai-tool" id="budget-tool">
  <div class="ai-budget-fields">
    <label>Take-home income ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="income" placeholder="0"></label>
    <label>Housing ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
    <label>Utilities &amp; internet ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
    <label>Groceries &amp; dining ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
    <label>Transportation ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
    <label>Childcare ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
    <label>Insurance &amp; healthcare ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
    <label>Other expenses ($)<input type="number" min="0" step="0.01" inputmode="decimal" data-budget="expense" placeholder="0"></label>
  </div>
  <div class="ai-budget-output" aria-live="polite">
    <div><span>Total monthly expenses</span><output id="budget-expenses">$0.00</output></div>
    <div><span>Income remaining</span><output id="budget-remaining">$0.00</output></div>
  </div>
  <p class="ai-note" id="budget-error" role="status"></p>
  <button type="button" class="ai-reset" id="budget-reset">Reset calculator</button>
  <p class="ai-note">Amounts are not saved or sent anywhere by this tool.</p>
  <noscript><p>Enable JavaScript to calculate totals.</p></noscript>
</div>
