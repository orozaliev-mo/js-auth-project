import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthForm } from '../scripts/components/AuthForm';

beforeEach(() => {
    localStorage.clear();
});

afterEach(() => {
    cleanup();
});

describe('Форма авторизации', () => {
    it('Отображает поля ввода и кнопку', () => {
        render(<AuthForm />);

        expect(screen.getByLabelText('Электронная почта:')).toBeTruthy();
        expect(screen.getByLabelText('Пароль:')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Войти' })).toBeTruthy();
    });

    it('Выполняет успешный вход', async () => {
        const user = userEvent.setup();

        render(<AuthForm />);

        await user.type(screen.getByLabelText('Электронная почта:'), 'test@mail.com');
        await user.type(screen.getByLabelText('Пароль:'), '123456');
        await user.click(screen.getByRole('button', { name: 'Войти' }));

        expect(screen.getByRole('status').textContent).toBe("You're the real hero.");
    });

    it('Отклоняет неправильный пароль', async () => {
        const user = userEvent.setup();

        render(<AuthForm />);

        await user.type(screen.getByLabelText('Электронная почта:'), 'test@mail.com');
        await user.type(screen.getByLabelText('Пароль:'), '111111');
        await user.click(screen.getByRole('button', { name: 'Войти' }));

        expect(screen.getByRole('status').textContent).toBe('Неверная почта или пароль');
    });

    it('Сохраняет тестовые данные при установленной галочке', async () => {
        const user = userEvent.setup();

        render(<AuthForm />);

        await user.type(screen.getByLabelText('Электронная почта:'), 'test@mail.com');
        await user.type(screen.getByLabelText('Пароль:'), '123456');
        await user.click(screen.getByLabelText('Сохранять сессию'));
        await user.click(screen.getByRole('button', { name: 'Войти' }));

        expect(localStorage.getItem('email')).toBe('test@mail.com');
        expect(localStorage.getItem('password')).toBe('123456');
    });
});
