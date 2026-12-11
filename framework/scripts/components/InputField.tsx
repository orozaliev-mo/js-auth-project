type InputFieldProps = {
    id: string;
    label: string;
    type: 'email' | 'password';
    value: string;
    onChange: (value: string) => void;
};

export function InputField({ id, label, type, value, onChange }: InputFieldProps) {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                name={id}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                required
                autoComplete={type === 'email' ? 'username' : 'current-password'}
            />
        </div>
    );
}
