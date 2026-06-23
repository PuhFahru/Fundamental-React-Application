import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLocaleContext } from '../contexts/LocaleContext';
import useInput from '../hooks/useInput';
import { login } from '../utils/network-data';

function LoginPage({ onLoginSuccess }) {
  const navigate = useNavigate();
  const { text } = useLocaleContext();
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    const { error, data } = await login({ email, password });

    if (!error) {
      const success = await onLoginSuccess(data);

      if (success) {
        navigate('/');
      }
    }

    setSubmitting(false);
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>{text.loginTitle}</h1>
        <p>{text.loginDescription}</p>

        <form className="input-login" onSubmit={handleSubmit}>
          <label htmlFor="email">{text.emailLabel}</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={onEmailChange}
            required
          />

          <label htmlFor="password">{text.passwordLabel}</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={onPasswordChange}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? text.loading : text.loginButton}
          </button>
        </form>

        <p className="auth-link">
          {text.loginLinkPrompt}{' '}
          <Link to="/register">{text.loginLink}</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
