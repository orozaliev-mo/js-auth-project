import { describe, it, expect } from 'vitest';
import { isValidPassword, isValidEmail, checkCredentials } from '../scripts/auth';

describe('Проверка пароля', () => {
    it('принимает пароль из 6 символов', () => {
        expect(isValidPassword('123456')).toBe(true);
    });

    it('отклоняет короткий пароль', () => {
        expect(isValidPassword('123')).toBe(false);
    });

    it('отклоняет пустой пароль', () => {
        expect(isValidPassword('')).toBe(false);
    });
});

describe('Проверка почты', () => {
    it('принимает корректную почту', () => {
        expect(isValidEmail('test@mail.com', true)).toBe(true);
    });

    it('отклоняет некорректную почту', () => {
        expect(isValidEmail('testmail', false)).toBe(false);
    });

    it('отклоняет пустую почту', () => {
        expect(isValidEmail('', false)).toBe(false);
    });
});

describe('авторизация', () => {
    it('принимает правильные данные', () => {
        expect(checkCredentials('test@mail.com', '123456')).toBe(true);
    });

    it('отклоняет неправильный пароль', () => {
        expect(checkCredentials('test@mail.com', '111111')).toBe(false);
    });

    it('отклоняет неправильную почту', () => {
        expect(checkCredentials('wrong@mail.com', '123456')).toBe(false);
    });
});
