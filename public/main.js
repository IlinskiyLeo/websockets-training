const socket = new WebSocket(`ws://${location.host}`);

const messages = document.getElementById('messages');
const input = document.getElementById('input');
const sendBtn = document.getElementById('send');

socket.addEventListener('open', () => {
  console.log('Connected to server');
});

socket.addEventListener('message', event => {
  const msg = document.createElement('div');
  msg.textContent = event.data;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
});

sendBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (text) {
    socket.send(text);
    input.value = '';
  }
});
