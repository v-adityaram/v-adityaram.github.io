// The markup remains readable without JS. Only sibling panes change together.
for (const group of document.querySelectorAll('.switch, .columns')) {
  const plot = group.classList.contains('columns');
  const buttons = [...group.querySelectorAll(plot ? ':scope > button' : ':scope > .choices > button')];
  const panes = group.querySelectorAll(':scope > .panes > .pane');
  const output = plot && group.parentElement.querySelector('[role=status]');
  function show(current) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed',String(i === current));
      if (!plot) panes[i].hidden = i !== current;
    });
    if (plot) output.textContent = buttons[current].dataset.note;
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => show(i));
    if (plot) {
      button.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(i); });
      button.addEventListener('focus', () => show(i));
    }
    button.addEventListener('keydown', e => {
      const next = { ArrowLeft:i-1, ArrowUp:i-1, ArrowRight:i+1, ArrowDown:i+1, Home:0, End:buttons.length-1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const target = (next + buttons.length) % buttons.length;
      buttons[target].focus();
      show(target);
    });
  });
  show(buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true'));
}
