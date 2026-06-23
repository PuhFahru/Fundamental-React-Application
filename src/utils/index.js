const showFormattedDate = (date, locale = 'id') => {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const localeMap = {
    id: 'id-ID',
    en: 'en-US',
  };

  return new Date(date).toLocaleDateString(localeMap[locale] || 'id-ID', options);
};

export { showFormattedDate };
