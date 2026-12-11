import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Background } from './components/Background';
import { AuthForm } from './components/AuthForm';

export function App() {
    return (
        <>
            <Background />
            <Header />
            <AuthForm />
            <Footer />
        </>
    );
}
