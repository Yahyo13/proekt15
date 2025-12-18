import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "a": "You can book a test drive here",
      "b": "Fill in your phone number, email address, and the date of the test drive."
    }
  },
  ru: {
    translation: {
      "a": "Вы можете записаться на тест-драйв здесь",
      "b: "Укажите свой номер телефона, адрес электронной почты и дату тест-драйва."
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // Язык по умолчанию
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;