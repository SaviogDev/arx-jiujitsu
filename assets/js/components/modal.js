const form = document.querySelector('
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const message = form.querySelector('textarea').value;

    const whatsappNumber = '5500000000000'; // <-- TROQUE PELO NÚMERO REAL

    const text = `
Olá! Me chamo ${name}.
Meu WhatsApp é ${phone}.

Mensagem:
${message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  });
}
