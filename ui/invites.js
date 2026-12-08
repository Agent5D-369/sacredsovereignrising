(() => {
  const picker = document.getElementById('campaign');
  const quotes = JSON.parse(document.getElementById('invites').textContent);
  const quote = document.getElementById('quote');
  const status = document.getElementById('status');
  const es = document.documentElement.lang === 'es';
  const target = SSRLocale.publicInvitation('home', es ? 'es' : 'en');
  document.getElementById('share-destination').textContent = [target.notice, target.url].filter(Boolean).join(' ');
  document.getElementById('campaign-picker').hidden = false;
  document.getElementById('share-controls').hidden = false;
  const current = () => quotes[picker.value];
  picker.addEventListener('change', () => { quote.textContent = current(); status.textContent = ''; });
  document.getElementById('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText([current(), target.notice, target.url].filter(Boolean).join('\n'));
      status.textContent = es ? 'Invitación copiada.' : 'Invitation copied.';
    } catch {
      status.textContent = es ? 'Puedes seleccionar y copiar la invitación de arriba.' : 'Select and copy the invitation above.';
    }
  });
  document.getElementById('card').addEventListener('click', async () => {
    try {
      const logo = document.querySelector('.wordmark img');
      await logo.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 1080; canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0b2421'; ctx.fillRect(0, 0, 1080, 1080);
      ctx.strokeStyle = '#c77b39'; ctx.lineWidth = 2; ctx.strokeRect(40, 40, 1000, 1000);
      ctx.drawImage(logo, 90, 90, 80, 85);
      ctx.fillStyle = '#f0b15c'; ctx.font = '32px Georgia'; ctx.fillText('Sacred Sovereign Rising', 90, 240);
      ctx.fillStyle = '#fffdf7'; ctx.font = '64px Georgia';
      let line = '', y = 403;
      for (const word of current().split(' ')) {
        const candidate = line ? line + ' ' + word : word;
        if (ctx.measureText(candidate).width > 880 && line) {
          ctx.fillText(line, 90, y); y += 84; line = word;
        } else { line = candidate; }
      }
      ctx.fillText(line, 90, y);
      ctx.fillStyle = '#dce9e3'; ctx.font = '28px sans-serif'; if (target.notice) ctx.fillText(target.notice, 90, 916, 900);
      ctx.fillText(target.url.replace('https://',''), 90, 965, 900);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw Error('image');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'sacred-sovereign-invitation.png'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      status.textContent = es ? 'Tarjeta lista para descargar.' : 'Your invitation card is ready to download.';
    } catch {
      status.textContent = es ? 'Puedes copiar el texto de la invitación.' : 'You can copy the invitation text instead.';
    }
  });
})();
