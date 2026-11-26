// Aviso rápido no canto da tela (substitui os alert() antigos).

export function toast(text, type = 'info') {
  const message = document.createElement('div');
  message.className = `myra-toast myra-toast--${type}`;
  message.setAttribute('role', 'status');
  message.textContent = text;
  document.body.appendChild(message);
  setTimeout(() => message.classList.add('myra-toast--saindo'), 2000);
  setTimeout(() => message.remove(), 2300);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  toast('Descrição copiada!', 'success');
}
