import React, { useState, useEffect, useRef } from 'react'
import { getLanguage, setLanguage } from '../translations'
import './LanguageSwitcher.css'

const FLAGS = {
  ru: {
    code: 'ru',
    name: 'Русский',
    icon: 'https://cdn-icons-png.flaticon.com/128/10601/10601017.png',
  },
  en: {
    code: 'en',
    name: 'English',
    icon: 'https://cdn-icons-png.flaticon.com/128/206/206592.png',
  },
  ua: {
    code: 'ua',
    name: 'Українська',
    icon: 'https://cdn-icons-png.flaticon.com/128/555/555614.png',
  },
}

const LanguageSwitcher = ({ onLanguageChange }) => {
  const [currentLang, setCurrentLang] = useState(getLanguage())
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLanguageSelect = (langCode) => {
    setLanguage(langCode)
    setCurrentLang(langCode)
    setIsOpen(false)
    if (onLanguageChange) {
      onLanguageChange(langCode)
    }
    // Отправляем кастомное событие для обновления языка во всех компонентах
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: langCode }))
    // Если нет обработчика, перезагружаем страницу (для обратной совместимости)
    if (!onLanguageChange) {
      window.location.reload()
    }
  }

  const currentFlag = FLAGS[currentLang] || FLAGS.ru

  return (
    <div className="language-switcher" ref={dropdownRef}>
      <button
        className="language-switcher-button"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <img
          src={currentFlag.icon}
          alt={currentFlag.name}
          className="language-flag-icon"
        />
      </button>
      {isOpen && (
        <div className="language-dropdown">
          {Object.values(FLAGS).map((flag) => (
            <button
              key={flag.code}
              className={`language-option ${currentLang === flag.code ? 'active' : ''}`}
              onClick={() => handleLanguageSelect(flag.code)}
              type="button"
            >
              <img
                src={flag.icon}
                alt={flag.name}
                className="language-flag-icon"
              />
              <span className="language-name">{flag.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSwitcher

