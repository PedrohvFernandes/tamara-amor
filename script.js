const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const messagesContainer = document.getElementById('messagesContainer');
const imagesMessages = document.getElementById('floatingImages')
const heartDown = document.getElementsByClassName('heart-down');

let clickCount = 0;
const maxClicksBeforeMessage = 3;

// Lista de URLs de imagens a serem exibidas
const images = [
  // meme emoji
  "https://media.tenor.com/ZF_NNP-7O_AAAAAj/hmm.gif",
  "https://content.imageresizer.com/images/memes/Yellow-Emoji-Face-meme-4.jpg",
  "https://i.pinimg.com/736x/2b/2a/54/2b2a54618c40f35a706b4072e16db4cf.jpg",
  "https://i.imgflip.com/45tjub.jpg?a479616",
  "https://i.pinimg.com/736x/7f/8a/06/7f8a06244a624430fb862e51dc4c26c5.jpg",
  "https://i.pinimg.com/736x/28/2e/2c/282e2c3c6303fc62ec55d352e6f00cc7.jpg",
  "https://i.pinimg.com/236x/c6/d4/0d/c6d40da29b9842d4ab06f2c18b2c1b08.jpg",
  "https://media.tenor.com/M7aOdOPCS50AAAAM/emoji-staring-from-the-dark.gif",
];

noButton.addEventListener('click', () => {
  clickCount++;

  // Mover o botão "Não" para uma posição aleatória dentro da tela
  moveButtonWithinViewport(noButton);

  if (clickCount === maxClicksBeforeMessage) {
    let newImage = getNewImage();
    if (newImage) {
      displayImage(newImage);
    }
    clickCount = 0;
  }
});

yesButton.addEventListener('click', () => {
  displayCuteMessage();
  playMusic();

  yesButton.style.display = 'none';
  noButton.style.display = 'none';
  document.querySelector('.question-container').remove();
});

function getNewImage() {
  // Escolhe uma imagem aleatória da lista
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
}

function displayImage(imageUrl) {
  const imageElement = document.createElement('img');
  imageElement.src = imageUrl;
  imageElement.classList.add('message');
  imageElement.style.width = '150px';  // Ajusta o tamanho da imagem
  moveElementWithinViewport(imageElement);
  imagesMessages.appendChild(imageElement);
}

function displayCuteMessage() {
  const cuteMessage = document.createElement('div');
  cuteMessage.innerHTML = `
        <h1>PARABÉNS, AMOR!</h1>
        <h2>TE AMO MUITO AMOR 🤍</h2>
        <img class="image-fofo" src="https://i.pinimg.com/736x/cb/3e/01/cb3e014d6122af3b43933bb571859ae7.jpg" alt="Gif fofo">
        <p class="disclaimer">(Este não é o pedido oficial, porque ele vai acontecer ainda)</p>
    `;
  imagesMessages.innerHTML = '';  // Limpa todas as mensagens anteriores
  messagesContainer.innerHTML = '';  // Limpa todas as mensagens anteriores
  messagesContainer.appendChild(cuteMessage);
  heartDown[0].style.display = 'block';
}

function playMusic() {
  const audio = new Audio('./QueBomQueVocêChegou.m4a');
  audio.play();
}

// Função para garantir que o botão "Não" não saia da tela
function moveButtonWithinViewport(button) {
  const container = document.querySelector('.question-container');

  const containerRect = container.getBoundingClientRect();
  const buttonRect = button.getBoundingClientRect();

  const maxTop = containerRect.height - buttonRect.height;
  const maxLeft = containerRect.width - buttonRect.width;

  const newTop = Math.random() * maxTop;
  const newLeft = Math.random() * maxLeft;

  button.style.position = 'absolute';
  button.style.top = `${newTop}px`;
  button.style.left = `${newLeft}px`;
}

// Função para garantir que as imagens não saiam da tela
function moveElementWithinViewport(element) {
  const elementWidth = 150;  // Largura da imagem (ajustável)

  // Altura máxima disponível sem sobrepor o footer
  const maxTop = window.innerHeight - 120;  // Margem de segurança de 120px
  const minTop = 20;  // Margem de segurança a partir do header

  // Calcula a nova posição para o elemento dentro da área visível da tela
  const newTop = Math.random() * (maxTop - minTop) + minTop;
  const newLeft = Math.random() * (window.innerWidth - elementWidth - 20);  // 20px de margem nas laterais

  // Define a posição do elemento
  element.style.position = 'absolute';
  element.style.top = `${newTop}px`;
  element.style.left = `${newLeft}px`;
}