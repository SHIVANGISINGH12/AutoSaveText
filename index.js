let textArea = document.querySelector('textarea');
let button = document.querySelector('button');
let text;

textArea.value = localStorage.getItem('text') || '';

textArea.addEventListener('input', () => {
    text = textArea.value;
    localStorage.setItem('text', text);
});

button.addEventListener('click', () => {
    localStorage.clear();
    textArea.value= '';
});