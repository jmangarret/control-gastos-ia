import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Theme, useTheme } from '../context/ThemeContext';
import { useFontSize, FontSize } from '../context/FontSizeContext';

const Register: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const { t, i18n } = useTranslation();
    const { theme, setTheme } = useTheme();
    const { fontSize, setFontSize } = useFontSize();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        try {
            const response = await api.post('/auth/register', { email, password, name });
            login(response.data.token, response.data.user);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Registration failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="login-page relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 text-[var(--text-base)] transition-colors duration-300 sm:px-8">
            <div className="login-orb login-orb-one" aria-hidden="true" />
            <div className="login-orb login-orb-two" aria-hidden="true" />
            <div className="login-orb login-orb-three" aria-hidden="true" />

            <div className="absolute right-4 top-4 z-20 flex max-w-[calc(100%-2rem)] flex-wrap justify-end gap-2 sm:right-8 sm:top-8 sm:gap-3">
                <select
                    onChange={(e) => setFontSize(e.target.value as FontSize)}
                    value={fontSize}
                    aria-label="Tamaño de fuente"
                    className="login-control rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-base)] shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                >
                    <option value="small10">Aa (Muy Pequeño)</option>
                    <option value="small">Aa (Pequeño)</option>
                    <option value="medium">Aa (Normal)</option>
                    <option value="large">Aa (Grande)</option>
                </select>
                <select
                    onChange={(e) => setTheme(e.target.value as Theme)}
                    value={theme}
                    aria-label="Tema"
                    className="login-control rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-base)] shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="midnight">Midnight</option>
                    <option value="forest">Forest</option>
                    <option value="sunset">Sunset</option>
                    <option value="ocean">Ocean</option>
                </select>
                <select
                    onChange={(e) => i18n.changeLanguage(e.target.value)}
                    value={i18n.language}
                    aria-label="Idioma"
                    className="login-control rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-base)] shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                >
                    <option value="es">ES</option>
                    <option value="en">EN</option>
                </select>
            </div>

            <div className="login-layout relative z-10 grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
                <section className="login-art relative hidden min-h-[440px] items-center justify-center lg:flex" aria-hidden="true">
                    <div className="login-art-ring login-art-ring-one" />
                    <div className="login-art-ring login-art-ring-two" />
                    <div className="login-art-card login-art-card-main">
                        <div className="login-art-card-top">
                            <span className="login-art-mark">$</span>
                            <span className="login-art-dots"><i /><i /><i /></span>
                        </div>
                        <div className="login-art-amount" />
                        <div className="login-art-caption" />
                        <div className="login-art-chart">
                            <i /><i /><i /><i /><i /><i /><i />
                        </div>
                    </div>
                    <div className="login-art-card login-art-card-small">
                        <span className="login-art-small-icon">↗</span>
                        <span className="login-art-small-line" />
                        <span className="login-art-small-line short" />
                    </div>
                    <span className="login-art-spark login-art-spark-one">✦</span>
                    <span className="login-art-spark login-art-spark-two">✧</span>
                </section>

                <section className="login-card w-full rounded-3xl border p-7 sm:p-10">
                    <div className="mb-7 flex items-center justify-center gap-3 lg:justify-start">
                        <span className="login-brand-mark" aria-hidden="true">$</span>
                        <span className="text-sm font-semibold tracking-[0.18em] text-[var(--text-muted)]">GASTOS</span>
                    </div>
                    <h1 className="mb-6 text-center text-3xl font-bold tracking-tight sm:text-4xl lg:text-left">{t('common.register')}</h1>
                    {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="register-name" className="mb-2 block text-sm font-medium text-[var(--text-muted)]">{t('common.name')}</label>
                            <input
                                id="register-name"
                                type="text"
                                autoComplete="name"
                                className="login-input w-full rounded-xl border px-4 py-3.5 text-[var(--text-base)] outline-none transition-all"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-[var(--text-muted)]">{t('common.email')}</label>
                            <input
                                id="register-email"
                                type="email"
                                autoComplete="email"
                                className="login-input w-full rounded-xl border px-4 py-3.5 text-[var(--text-base)] outline-none transition-all"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-[var(--text-muted)]">{t('common.password')}</label>
                            <input
                                id="register-password"
                                type="password"
                                autoComplete="new-password"
                                className="login-input w-full rounded-xl border px-4 py-3.5 text-[var(--text-base)] outline-none transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="login-submit w-full rounded-xl py-3.5 font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? t('common.loading') : t('common.register')}
                        </button>
                    </form>
                    <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
                        {t('auth.haveAccount')} <Link to="/login" className="font-semibold text-[var(--primary)] hover:underline">{t('common.login')}</Link>
                    </p>
                </section>
            </div>
        </main>
    );
};

export default Register;
