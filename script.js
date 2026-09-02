// Função para simular o botão de curtida dos cards
function curtirCard(botao) {
  const contadorSpan = botao.querySelector('span');
  let totalCurtidas = parseInt(contadorSpan.textContent, 10);
  
  // Incrementa a curtida
  totalCurtidas += 1;
  contadorSpan.textContent = totalCurtidas;
  
  // Feedback visual com pequena animação
  botao.style.transform = 'scale(1.15)';
  botao.style.backgroundColor = '#fed7aa';
  
  setTimeout(() => {
    botao.style.transform = 'scale(1)';
    botao.style.backgroundColor = '#f0fdf4';
  }, 200);
}