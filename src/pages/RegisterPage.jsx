import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLocaleContext } from '../contexts/LocaleContext';
import useInput from '../hooks/useInput';
import { register } from '../utils/network-data';

function RegisterPage() {
  const navigate = useNavigate();
  const { text } = useLocaleContext();
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage(text.passwordMismatch);
      return;
    }

    setErrorMessage('');
    setSubmitting(true);

    const { error } = await register({ name, email, password });

    if (!error) {
      navigate('/login');
    }

    setSubmitting(false);
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>{text.registerTitle}</h1>
        <p>{text.registerDescription}</p>

        <form className="input-register" onSubmit={handleSubmit}>
          <label htmlFor="name">{text.nameLabel}</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={onNameChange}
            required
          />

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

          <label htmlFor="confirmPassword">{text.confirmPasswordLabel}</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={onConfirmPasswordChange}
            required
          />

          {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

          <button type="submit" disabled={submitting}>
            {submitting ? text.loading : text.registerButton}
          </button>
        </form>

        <p className="auth-link">
          {text.registerLinkPrompt}{' '}
          <Link to="/login">{text.registerLink}</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;
