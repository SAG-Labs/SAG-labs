// The "Write to us" form on the Support pages. There's no server: the form puts the message
// together and opens it in the visitor's own email app, addressed to the support address. For
// people without an email app (webmail), it also offers the address and the whole message to
// copy. Nothing is sent anywhere by this page.
{
  const form = document.getElementById('support-form');
  if (form) {
    const address = form.dataset.to;
    const site = form.dataset.site;
    const done = document.getElementById('support-done');
    const preview = document.getElementById('support-text');
    const status = document.getElementById('support-status');
    const field = (id) => document.getElementById(id);

    const compose = () => {
      const topic = field('support-topic').value;
      const name = field('support-name').value.trim();
      const version = field('support-version') ? field('support-version').value.trim() : '';
      const message = field('support-message').value.trim();
      const lines = [message, ''];
      lines.push('Topic: ' + topic);
      if (name) lines.push('Name: ' + name);
      if (version) lines.push('Antinfo version: ' + version);
      lines.push('Sent from the support page on ' + site);
      return { subject: topic + ' (' + site + ')', body: lines.join('\n') };
    };

    const say = (text) => { status.textContent = text; };

    const copy = async (text, what) => {
      try {
        await navigator.clipboard.writeText(text);
        say(what + ' copied.');
      } catch {
        say('Copying didn\'t work here. Select the text and copy it yourself.');
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const message = field('support-message');
      if (!message.value.trim()) {
        say('Write your message first.');
        message.focus();
        return;
      }
      const { subject, body } = compose();
      preview.value = 'To: ' + address + '\nSubject: ' + subject + '\n\n' + body;
      done.hidden = false;
      say('');
      window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
      done.scrollIntoView({ block: 'nearest' });
    });

    for (const button of document.querySelectorAll('[data-copy]')) {
      button.addEventListener('click', () => {
        if (button.dataset.copy === 'address') copy(address, 'Address');
        else copy(preview.value, 'Message');
      });
    }
  }
}
