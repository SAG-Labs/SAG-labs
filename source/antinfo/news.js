// The Copy address button on the Announcements page. It starts hidden, so it's never shown where
// it can't work.
{
  const button = document.querySelector('[data-copy-from]');
  const status = document.getElementById('copy-status');
  if (button && navigator.clipboard) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.getElementById(button.dataset.copyFrom).textContent);
        status.textContent = 'Address copied.';
      } catch {
        status.textContent = 'Copying didn\'t work here. Select the address and copy it yourself.';
      }
    });
  }
}
