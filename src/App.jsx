import React, { useState } from 'react'
import CampaignForm from './components/CampaignForm'
import ParticipantForm from './components/ParticipantForm'
import LanguageSwitcher from './components/LanguageSwitcher'
import { translations, getLanguage } from './translations'
import './App.css'

function App() {
  // Получаем параметры из URL
  const urlParams = new URLSearchParams(window.location.search)
  const campaignName = urlParams.get('campaign')
  const isParticipantForm = urlParams.get('form') === 'participant'

  // Если это форма участника, показываем её
  if (isParticipantForm) {
    // Получаем товары из localStorage или используем моковые данные
    const savedProducts = localStorage.getItem('campaignProducts')
    let products = []
    
    if (savedProducts) {
      try {
        products = JSON.parse(savedProducts)
      } catch (error) {
        console.error('Ошибка при загрузке товаров:', error)
      }
    }

    return (
      <div className="app">
        <ParticipantForm campaignName={campaignName || ''} products={products} />
      </div>
    )
  }

  // Иначе показываем форму создания кампании
  const [appLanguage, setAppLanguage] = useState(getLanguage())
  const t = translations[appLanguage] || translations.ru
  
  const handleLanguageChange = (lang) => {
    setAppLanguage(lang)
  }
  
  return (
    <div className="app">
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">{t.campaignCreation}</h1>
          <div className="language-switcher-container">
            <LanguageSwitcher onLanguageChange={handleLanguageChange} />
          </div>
        </div>
        <CampaignForm currentLanguage={appLanguage} />
      </div>
    </div>
  )
}

export default App
