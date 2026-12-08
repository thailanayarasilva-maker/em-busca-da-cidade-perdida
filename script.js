const passos = document.querySelectorAll('.passo');
const imagemCenario = document.querySelector('#imagem-cenario');
const progresso = document.querySelector('#progresso');

const imagens = {
  0: 'img/biblioteca.svg',
  1: 'img/rio.svg',
  2: 'img/pernambuco.svg',
  3: 'img/rio.svg',
  4: 'img/biblioteca.svg',
  5: 'img/pernambuco.svg',
  6: 'img/pernambuco.svg',
  7: 'img/mapa.svg',
  8: 'img/floresta.svg',
  9: 'img/cidade.svg',
  10: 'img/floresta.svg'
};

function mostrarPasso(numero) {
  passos.forEach((passo) => passo.classList.remove('ativo'));
  const proximoPasso = document.querySelector(`#passo-${numero}`);
  if (proximoPasso) {
    proximoPasso.classList.add('ativo');
    imagemCenario.src = imagens[numero];
    progresso.textContent = `ETAPA ${Number(numero) + 1}`;
    document.title = `${proximoPasso.querySelector('h2').textContent} | Em busca da cidade perdida`;
  }
}

document.querySelectorAll('.btn-proximo').forEach((botao) => {
  botao.addEventListener('click', () => {
    const destino = botao.dataset.proximo;
    mostrarPasso(destino);
  });
});

document.querySelectorAll('.btn-voltar').forEach((botao) => {
  botao.addEventListener('click', () => mostrarPasso(botao.dataset.voltar));
});

document.querySelectorAll('.btn-reiniciar').forEach((botao) => {
  botao.addEventListener('click', () => mostrarPasso(0));
});
