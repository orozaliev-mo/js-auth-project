import { useState } from 'react';
import { InputField } from './InputField';
import { isValidEmail, isValidPassword, checkCredentials } from '../auth';
import type { FormEvent } from 'react';

export function AuthForm() {
    const [email, setEmail] = useState(localStorage.getItem('email') ?? '');
    const [password, setPassword] = useState(localStorage.getItem('password') ?? '');
    const [remember, setRemember] = useState(localStorage.getItem('email') !== null);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    function showMessage(text: string, type: 'success' | 'error') {
        setMessage(text);
        setMessageType(type);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const emailInput = event.currentTarget.elements.namedItem('email') as HTMLInputElement;

        if (!isValidEmail(email, emailInput.validity.valid)) {
            showMessage('Введите корректную электронную почту', 'error');
            return;
        }

        if (!isValidPassword(password)) {
            showMessage('Пароль должен содержать минимум 6 символов', 'error');
            return;
        }

        if (checkCredentials(email, password)) {
            showMessage("You're the real hero.", 'success');

            if (remember) {
                localStorage.setItem('email', email);
                localStorage.setItem('password', password);
            } else {
                localStorage.removeItem('email');
                localStorage.removeItem('password');
            }
        } else {
            showMessage('Неверная почта или пароль', 'error');
        }
    }

    return (
        <main>
            <h1>Вход в систему</h1>

            <div className="auth-card">
                <button type="button">Войти через Google</button>
                <button type="button">Войти через Vought ID</button>

                <form noValidate onSubmit={handleSubmit}>
                    <InputField
                        id="email"
                        label="Электронная почта:"
                        type="email"
                        value={email}
                        onChange={setEmail}
                    />

                    <InputField
                        id="password"
                        label="Пароль:"
                        type="password"
                        value={password}
                        onChange={setPassword}
                    />

                    <div className="remember-group">
                        <input
                            type="checkbox"
                            id="remember"
                            checked={remember}
                            onChange={(event) => setRemember(event.target.checked)}
                        />
                        <label htmlFor="remember">Сохранять сессию</label>
                    </div>

                    <input type="submit" value="Войти" />

                    <p id="message" role="status" className={messageType}>
                        {message}
                    </p>
                </form>
            </div>
        </main>
    );
}
