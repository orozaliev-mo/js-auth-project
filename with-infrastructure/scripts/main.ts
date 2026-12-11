const form = document.querySelector<HTMLFormElement>('form')!;
const email = document.querySelector<HTMLInputElement>('#email')!;
const password = document.querySelector<HTMLInputElement>('#password')!;
const remember = document.querySelector<HTMLInputElement>('#remember')!;
const message = document.querySelector<HTMLParagraphElement>('#message')!;

const correctEmail = 'test@mail.com';
const correctPassword = '123456';

const savedEmail = localStorage.getItem('email');
const savedPassword = localStorage.getItem('password');

if (savedEmail !== null && savedPassword !== null) {
    email.value = savedEmail;
    password.value = savedPassword;
    remember.checked = true;
}

const showMessage = (text: string, type: 'success' | 'error') => {
    message.textContent = text;
    message.className = type;
};

function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (email.value.trim() === '' || !email.validity.valid) {
        showMessage('Введите корректную электронную почту', 'error');
        return;
    }

    if (password.value.length < 6) {
        showMessage('Пароль должен содержать минимум 6 символов', 'error');
        return;
    }

    if (email.value === correctEmail && password.value === correctPassword) {
        showMessage("You're the real hero.", 'success');

        if (remember.checked) {
            localStorage.setItem('email', email.value);
            localStorage.setItem('password', password.value);
        } else {
            localStorage.removeItem('email');
            localStorage.removeItem('password');
        }
    } else {
        showMessage('Неверная почта или пароль', 'error');
    }
}

form.addEventListener('submit', handleSubmit);

const particles = document.querySelector<HTMLDivElement>('#particles')!;

for (let i = 0; i < 50; i++) {
    const particle = document.createElement('span');
    const size = Math.random() * 3 + 1;
    const color = i % 2 === 0 ? '#ff536b' : '#75b4ff';

    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.backgroundColor = color;
    particle.style.boxShadow = `0 0 10px ${color}`;
    particle.style.animationDuration = Math.random() * 8 + 5 + 's';
    particle.style.animationDelay = -Math.random() * 10 + 's';

    particles.appendChild(particle);
}
