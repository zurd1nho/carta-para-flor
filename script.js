const envelopeWrapper = document.getElementById('envelopeWrapper');
const letterModal = document.getElementById('letterModal');

envelopeWrapper.addEventListener('click', () => {
  // 1. Abre la solapa del sobre y oculta el corazón
  envelopeWrapper.classList.add('open');

  // 2. Después de 600ms, desvanece el sobre y muestra la carta con animación
  setTimeout(() => {
    envelopeWrapper.classList.add('fade-out');
    letterModal.classList.add('show');
  }, 600);
});