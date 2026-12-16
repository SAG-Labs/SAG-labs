// Keeps the clock on the drawn Antinfo window showing the visitor's own time.
// Nothing here talks to the network.
{
  const fill = () => {
    const d = new Date();
    const h = d.getHours();
    for (const el of document.querySelectorAll('[data-clock]')) {
      const kind = el.dataset.clock;
      if (kind === 'greeting') el.textContent = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
      else if (kind === 'time') el.textContent = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      else if (kind === 'date') el.textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    }
  };
  fill();
  setInterval(fill, 15000);
}
