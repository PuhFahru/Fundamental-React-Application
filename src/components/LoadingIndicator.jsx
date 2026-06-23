import React from 'react';
import { useLocaleContext } from '../contexts/LocaleContext';

function LoadingIndicator({ fullScreen = false, message }) {
  const { text } = useLocaleContext();

  return (
    <div className={fullScreen ? 'loading loading--fullscreen' : 'loading'}>
      <div className="loading__spinner" />
      <p>{message || text.loading}</p>
    </div>
  );
}

export default LoadingIndicator;
