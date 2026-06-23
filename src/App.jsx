import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import Layout from './components/Layout';
import LoadingIndicator from './components/LoadingIndicator';
import { LocaleProvider } from './contexts/LocaleContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ArchivedPage from './pages/ArchivedPage';
import DetailPage from './pages/DetailPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NewNotePage from './pages/NewNotePage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';
import {
  getAccessToken,
  getUserLogged,
  putAccessToken,
} from './utils/network-data';

function AppContent() {
  const [initializing, setInitializing] = useState(true);
  const [authedUser, setAuthedUser] = useState(null);

  useEffect(() => {
    async function bootstrapApp() {
      const accessToken = getAccessToken();

      if (!accessToken) {
        setInitializing(false);
        return;
      }

      const { error, data } = await getUserLogged();

      if (error) {
        localStorage.removeItem('accessToken');
        setAuthedUser(null);
      } else {
        setAuthedUser(data);
      }

      setInitializing(false);
    }

    bootstrapApp();
  }, []);

  const handleLoginSuccess = async ({ accessToken }) => {
    putAccessToken(accessToken);

    const { error, data } = await getUserLogged();

    if (!error) {
      setAuthedUser(data);
      return true;
    }

    localStorage.removeItem('accessToken');
    setAuthedUser(null);
    return false;
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    setAuthedUser(null);
  };

  if (initializing) {
    return (
      <div className="app-container">
        <LoadingIndicator fullScreen />
      </div>
    );
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-container">
        <Routes>
          {authedUser ? (
            <>
              <Route
                element={<Layout authedUser={authedUser} onLogout={handleLogout} />}
              >
                <Route path="/" element={<HomePage />} />
                <Route path="/notes/new" element={<NewNotePage />} />
                <Route path="/notes/archived" element={<ArchivedPage />} />
                <Route path="/notes/:id" element={<DetailPage />} />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/register" element={<Navigate to="/" replace />} />
            </>
          ) : (
            <>
              <Route
                path="/login"
                element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
              />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          )}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AppContent />
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
