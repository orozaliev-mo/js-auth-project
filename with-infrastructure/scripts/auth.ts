const correctEmail = 'test@mail.com';
const correctPassword = '123456';

export function isValidPassword(password: string): boolean {
    return password.length >= 6;
}

export function isValidEmail(email: string, valid: boolean): boolean {
    return email.trim() !== '' && valid;
}

export function checkCredentials(email: string, password: string): boolean {
    return email === correctEmail && password === correctPassword;
}
