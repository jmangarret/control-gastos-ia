import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { useFontSize, FontSize } from '../context/FontSizeContext';
import { ChatAssistant } from '../components/ChatAssistant';

interface Expense {
    id: string;
    description: string;
    amount: number;
    date: string;
}

const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const { t, i18n } = useTranslation();
    const { theme, setTheme } = useTheme();
    const { fontSize, setFontSize } = useFontSize();

    const fetchExpenses = async () => {
        try {
            const response = await api.get<Expense[]>('/expenses');
            setExpenses(response.data);
        } catch (error) {
            console.error('Failed to fetch expenses', error);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const handleAddExpense = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/expenses', { description, amount, date });
            setDescription('');
            setAmount('');
            fetchExpenses();
        } catch (error) {
            console.error('Failed to add expense', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm(t('dashboard.confirmDelete'))) return;
        try {
            await api.delete(`/expenses/${id}`);
            setExpenses(expenses.filter(e => e.id !== id));
        } catch (error) {
            console.error('Failed to delete expense', error);
        }
    };

    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const currency = new Intl.NumberFormat(i18n.language, {
        style: 'currency',
        currency: 'USD',
    });
    const userInitial = user?.name?.trim().charAt(0).toUpperCase() || '?';

    return (
        <div className="dashboard-page min-h-screen flex flex-col bg-[var(--bg-base)] text-[var(--text-base)]">
            <header className="dashboard-header sticky top-0 z-10 border-b border-[var(--border-color)]">
                <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-4 px-4 py-3 md:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="dashboard-brand-mark" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M4 17.5 9 12l3.5 3.5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M14.5 7H20v5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div className="min-w-0">
                            <h1 className="truncate text-sm font-bold tracking-tight sm:text-base">{t('dashboard.title')}</h1>
                            <p className="hidden text-xs text-[var(--text-muted)] sm:block">{t('dashboard.overview')}</p>
                        </div>
                    </div>

                    <div className="ml-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                        <div className="dashboard-user hidden items-center gap-2 sm:flex">
                            <span className="dashboard-avatar" aria-hidden="true">{userInitial}</span>
                            <span className="max-w-36 truncate text-sm font-medium">{t('common.welcome', { name: user?.name })}</span>
                        </div>

                        <label className="sr-only" htmlFor="font-size">{t('dashboard.textSize')}</label>
                        <select
                            id="font-size"
                            onChange={(e) => setFontSize(e.target.value as FontSize)}
                            value={fontSize}
                            aria-label={t('dashboard.textSize')}
                            className="dashboard-select"
                        >
                            <option value="small10">Aa (Muy Pequeño)</option>
                            <option value="small">Aa (Pequeño)</option>
                            <option value="medium">Aa (Normal)</option>
                            <option value="large">Aa (Grande)</option>
                        </select>

                        <label className="sr-only" htmlFor="theme">{t('dashboard.appearance')}</label>
                        <select
                            id="theme"
                            onChange={(e) => setTheme(e.target.value as typeof theme)}
                            value={theme}
                            aria-label={t('dashboard.appearance')}
                            className="dashboard-select"
                        >
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="midnight">Midnight</option>
                            <option value="forest">Forest</option>
                            <option value="sunset">Sunset</option>
                            <option value="ocean">Ocean</option>
                        </select>

                        <label className="sr-only" htmlFor="language">{t('dashboard.language')}</label>
                        <select
                            id="language"
                            onChange={(e) => i18n.changeLanguage(e.target.value)}
                            value={i18n.language}
                            aria-label={t('dashboard.language')}
                            className="dashboard-select dashboard-language"
                        >
                            <option value="es">ES</option>
                            <option value="en">EN</option>
                        </select>

                        <button onClick={logout} className="dashboard-logout">
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M10 17l5-5-5-5M15 12H3m9-7h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="hidden sm:inline">{t('common.logout')}</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-6xl flex-grow space-y-6 px-4 py-6 md:space-y-7 md:px-8 md:py-9">
                <section className="dashboard-hero dashboard-enter">
                    <div className="relative z-[1] max-w-2xl">
                        <p className="dashboard-eyebrow">{t('dashboard.overview')}</p>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t('common.welcome', { name: user?.name })}</h2>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text-muted)] sm:text-base">{t('dashboard.overviewDescription')}</p>
                    </div>
                    <div className="dashboard-hero-art" aria-hidden="true">
                        <div className="dashboard-hero-orbit dashboard-hero-orbit-one" />
                        <div className="dashboard-hero-orbit dashboard-hero-orbit-two" />
                        <div className="dashboard-hero-symbol">
                            <svg viewBox="0 0 100 100" fill="none">
                                <path d="M21 68.5 39.5 48l14 13.5L79 33" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M62 33h17v17" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="23" cy="31" r="5" fill="currentColor" />
                            </svg>
                        </div>
                    </div>
                </section>

                <section className="grid gap-4 sm:grid-cols-2" aria-label={t('dashboard.summary')}>
                    <article className="dashboard-stat-card dashboard-enter dashboard-enter-delay-1">
                        <div className="dashboard-stat-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                <path d="M14 4v4h4M9 13h6M9 16.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <p className="dashboard-stat-label">{t('dashboard.totalExpenses')}</p>
                        <div className="mt-2 flex items-baseline gap-2">
                            <p className="dashboard-stat-value">{expenses.length}</p>
                            <span className="text-sm text-[var(--text-muted)]">{t('dashboard.records')}</span>
                        </div>
                        <span className="dashboard-stat-decoration" aria-hidden="true" />
                    </article>

                    <article className="dashboard-stat-card dashboard-stat-card-accent dashboard-enter dashboard-enter-delay-2">
                        <div className="dashboard-stat-icon dashboard-stat-icon-accent" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 3v18m5-13.5c0-1.4-1.5-2.5-5-2.5s-5 1.1-5 2.5 1.4 2.5 5 3.5 5 2.1 5 3.5-1.5 2.5-5 2.5-5-1.1-5-2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            </svg>
                        </div>
                        <p className="dashboard-stat-label">{t('dashboard.totalAmount')}</p>
                        <p className="dashboard-stat-value mt-2">{currency.format(totalAmount)}</p>
                        <span className="dashboard-stat-decoration" aria-hidden="true" />
                    </article>
                </section>

                <section className="dashboard-panel dashboard-enter dashboard-enter-delay-3">
                    <div className="dashboard-section-heading">
                        <div>
                            <p className="dashboard-eyebrow">{t('dashboard.quickEntry')}</p>
                            <h2 className="mt-1 text-xl font-semibold tracking-tight">{t('dashboard.addExpense')}</h2>
                        </div>
                        <div className="dashboard-section-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>
                    <form onSubmit={handleAddExpense} className="dashboard-form">
                        <div className="dashboard-field dashboard-field-description">
                            <label htmlFor="expense-description">{t('dashboard.description')}</label>
                            <input
                                id="expense-description"
                                type="text"
                                placeholder={t('dashboard.description')}
                                className="dashboard-input"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                                required
                            />
                        </div>
                        <div className="dashboard-field">
                            <label htmlFor="expense-amount">{t('dashboard.amount')}</label>
                            <div className="dashboard-amount-input">
                                <span aria-hidden="true">$</span>
                                <input
                                    id="expense-amount"
                                    type="number"
                                    step="0.01"
                                    placeholder="0.00"
                                    className="dashboard-input"
                                    value={amount}
                                    onChange={e => setAmount(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="dashboard-field">
                            <label htmlFor="expense-date">{t('dashboard.date')}</label>
                            <input
                                id="expense-date"
                                type="date"
                                className="dashboard-input"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="dashboard-submit">
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            {t('common.add')}
                        </button>
                    </form>
                </section>

                <section className="dashboard-panel dashboard-enter dashboard-enter-delay-4">
                    <div className="dashboard-section-heading dashboard-expenses-heading">
                        <div>
                            <p className="dashboard-eyebrow">{t('dashboard.activity')}</p>
                            <h2 className="mt-1 text-xl font-semibold tracking-tight">{t('dashboard.yourExpenses')}</h2>
                        </div>
                        <span className="dashboard-count-badge">{expenses.length}</span>
                    </div>

                    {expenses.length === 0 ? (
                        <div className="dashboard-empty-state">
                            <div className="dashboard-empty-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                                    <path d="M14 4v4h4M9 13h6M9 16.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3>{t('dashboard.emptyTitle')}</h3>
                            <p>{t('dashboard.noExpenses')}</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="dashboard-table w-full text-left">
                                <thead>
                                    <tr>
                                        <th>{t('dashboard.date')}</th>
                                        <th>{t('dashboard.description')}</th>
                                        <th className="text-right">{t('dashboard.amount')}</th>
                                        <th className="text-center">{t('dashboard.action')}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {expenses.map(expense => (
                                        <tr key={expense.id}>
                                            <td className="whitespace-nowrap">
                                                <span className="dashboard-date-cell">{new Date(expense.date).toLocaleDateString(i18n.language)}</span>
                                            </td>
                                            <td className="font-medium">{expense.description}</td>
                                            <td className="text-right font-semibold">{currency.format(expense.amount)}</td>
                                            <td className="text-center">
                                                <button
                                                    onClick={() => handleDelete(expense.id)}
                                                    className="dashboard-delete"
                                                    title={t('common.delete')}
                                                    aria-label={`${t('common.delete')} ${expense.description}`}
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                                        <path d="M4.5 7h15M10 11v6m4-6v6M6.5 7l.8 13h9.4l.8-13M9 7V4h6v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
            <ChatAssistant />
        </div>
    );
};

export default Dashboard;
