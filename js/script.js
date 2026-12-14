const botaoLocalizacao = document.querySelector('#como-chegar');
const janelaLocalizacao = document.querySelector('#localizacao');

botaoLocalizacao.addEventListener('click', () => {
  janelaLocalizacao.showModal();
});
