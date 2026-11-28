/* Public teaching examples only. No timers, requests, media or generated answers. */
(() => {
  'use strict';
  function agentSteps(scenario) {
    const knowledge = scenario === 'knowledge';
    const scope = scenario === 'scope';
    const failure = scenario === 'failure';
    return [
      ['Routing', knowledge ? 'Fictional question: what does the demo service guide say? Route to knowledge retrieval.' : 'Fictional question: show my demo account balance. Route to an account specialist.', 'route: ' + (knowledge ? 'knowledge' : 'account')],
      ['Context', knowledge ? 'Public knowledge scope. No account tool or subscriber context is needed.' : scope ? 'No verified demo account is present. Carry an unresolved scope, not a guessed account.' : 'Context binds this fictional request to demo-account-A. The model cannot choose another account.', 'account_scope: ' + (knowledge ? 'not required' : scope ? 'unresolved' : 'demo-account-A')],
      ['Tool validation', knowledge ? 'No account-tool call is approved for a knowledge-only question.' : scope ? 'Reject account execution because the account scope is unresolved.' : 'Validate the demo balance schema and scoped identifier against the approved tool boundary.', 'account_tool: ' + (knowledge ? 'not selected' : scope ? 'blocked' : 'validated')],
      ['Evidence', knowledge ? 'Retrieve fictional guide DEMO-KB-01: demo plans renew every 30 fictional days.' : scope ? 'No API call or account retrieval occurs. Ask which verified account context applies.' : failure ? 'The fictional API fails twice. The attempt budget is exhausted; there is no account result.' : 'The fictional tool returns { balance_units: 42 }. General document retrieval cannot establish an account balance.', 'evidence: ' + (knowledge ? 'DEMO-KB-01' : scope ? 'none; execution blocked' : failure ? 'none; 2/2 attempts exhausted' : 'demo balance tool: 42 units')],
      ['Response decision', scope ? 'Clarify the missing context. Do not generate an account value.' : failure ? 'Return an unavailable response. Switching models cannot repair this account API.' : knowledge ? 'Compose a fixed answer from the fictional guide and attach DEMO-KB-01.' : 'Use a fixed response template grounded in the tool result; do not invent missing fields.', 'response: ' + (scope ? 'clarification required' : failure ? 'unavailable; no invented balance' : knowledge ? 'demo renewal: 30 days [DEMO-KB-01]' : 'demo balance: 42 units')],
      ['Outcome and trace', failure ? 'Offer an approved human-support path only with consent. A failure trace records routing, scope, failed attempts and the response decision.' : scope ? 'Stop until the context is resolved. Trace the blocked validation without logging customer data.' : 'Record which route, context and evidence supported the response. A trace explains the decision; it does not prove real customer delivery.', 'outcome: ' + (failure ? 'unavailable; handover requires consent' : scope ? 'stopped safely' : 'fictional response supported by evidence')],
    ];
  }
  function voiceSteps(scenario) {
    const keep = scenario === 'keep';
    return [
      ['Playback', 'Response A is audible. Fictional account request B is still pending in the background.', 'playback: A active\npending: B waiting\nturn: 1'],
      ['Barge-in', 'A new user utterance interrupts. Stop playback A immediately; pending work B needs a separate decision.', 'playback: A cancelled\npending: B suspended\nturn: 2'],
      ['Intent and context', keep ? 'The user still wants the same account result. Keep B as a candidate for resumption, subject to scope validation.' : 'The user asks a different question. B is now obsolete; it must not resume automatically.', 'playback: stopped\npending: ' + (keep ? 'B retained, not resumed' : 'B obsolete') + '\nturn: 2'],
      ['Pending-request handling', keep ? 'Revalidate the fictional account scope before allowing B to continue. Do not replay the cancelled speech.' : 'Cancel application ownership of B. Any late result is ignored even if upstream work cannot be stopped. Use a fresh knowledge request C for the new intent.', 'pending: ' + (keep ? 'B revalidated, resume allowed' : 'B cancelled; C selected') + '\nplayback: A remains cancelled'],
      ['Stale playback protection', 'A late chunk for response A arrives. Its old turn correlation fails; discard it instead of restarting speech.', 'late_response: A discarded\nactive_turn: 2\nplayback: stopped'],
      ['Current response', keep ? 'The fictional B result is now ready and correlated with turn 2. Only the current response may begin playback.' : 'The fictional C answer is ready for turn 2. Late B data cannot overwrite the current response.', 'active_turn: 2\nplayback: ' + (keep ? 'B current' : 'C current') + '\nold_response_A: never resumed'],
    ];
  }
  document.querySelectorAll('[data-engineering-demo]').forEach(root => {
    const select = root.querySelector('[data-demo-scenario]');
    const next = root.querySelector('[data-demo-next]');
    const reset = root.querySelector('[data-demo-reset]');
    const trace = root.querySelector('[data-demo-trace]');
    const status = root.querySelector('[data-demo-status]');
    const state = root.querySelector('[data-demo-state]');
    let cursor = 0;
    const steps = () => root.dataset.engineeringDemo === 'agent' ? agentSteps(select.value) : voiceSteps(select.value);
    function clear() {
      cursor = 0;
      trace.replaceChildren();
      state.textContent = 'Not started.';
      status.textContent = 'Ready. Advance one step at a time.';
      next.disabled = false;
    }
    next.addEventListener('click', () => {
      const sequence = steps();
      if (cursor >= sequence.length) return;
      const [title, explanation, snapshot] = sequence[cursor];
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      const text = document.createElement('p');
      heading.textContent = title;
      text.textContent = explanation;
      item.append(heading, text);
      trace.append(item);
      state.textContent = snapshot;
      cursor++;
      status.textContent = `Step ${cursor} of ${sequence.length}: ${title}.${cursor === sequence.length ? ' Simulation complete. Reset or choose another scenario to compare.' : ''}`;
      next.disabled = cursor === sequence.length;
    });
    select.addEventListener('change', clear);
    reset.addEventListener('click', clear);
  });
})();
