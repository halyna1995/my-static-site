// Small example of interactivity: show a greeting when the button is clicked.
const button = document.getElementById('greet-btn');
const greeting = document.getElementById('greeting');

if (button && greeting) {
  button.addEventListener('click', () => {
    greeting.textContent = 'Hello from JavaScript!';
  });
}
