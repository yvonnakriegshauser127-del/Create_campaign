import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useForm } from 'react-hook-form'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Popconfirm } from 'antd'
import 'antd/dist/reset.css'
import { EditOutlined, SaveOutlined, EyeOutlined, InfoCircleOutlined } from '@ant-design/icons'
import { translations, getLanguage } from '../translations'
import './CampaignForm.css'

const createPlaceholderImage = (text) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='100%' height='100%' rx='8' ry='8' fill='#eceffd'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-size='12' fill='#4a56a6'>${text}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const FALLBACK_IMAGE = createPlaceholderImage('No Image')

// Изображения Fortnite кепки
const createFortniteCapImage = (type) => {
  const images = {
    // Основное изображение - передняя часть кепки (главное фото)
    cap1: `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'>
      <rect width='400' height='400' fill='white'/>
      <!-- Основа кепки -->
      <ellipse cx='200' cy='180' rx='130' ry='110' fill='#2a2a2a'/>
      <!-- Панели кепки (секции) -->
      <path d='M 80 150 Q 100 80 200 70 Q 300 80 320 150' fill='#2a2a2a' stroke='#1a1a1a' stroke-width='2'/>
      <!-- Пуговица на макушке -->
      <circle cx='200' cy='75' r='8' fill='#1a1a1a' stroke='#000' stroke-width='1'/>
      <!-- Передняя панель кепки -->
      <rect x='90' y='140' width='220' height='80' fill='#2a2a2a' rx='10'/>
      <!-- Логотип FORTNITE (цветной) -->
      <text x='110' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#ffd700' letter-spacing='-2'>F</text>
      <text x='135' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#ff9500' letter-spacing='-2'>O</text>
      <text x='165' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#00bfff' letter-spacing='-2'>R</text>
      <text x='193' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#ff1493' letter-spacing='-2'>T</text>
      <text x='218' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#00ff7f' letter-spacing='-2'>N</text>
      <text x='245' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#ff6347' letter-spacing='-2'>I</text>
      <text x='260' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#ff1493' letter-spacing='-2'>T</text>
      <text x='282' y='195' font-family='Arial, sans-serif' font-size='42' font-weight='bold' fill='#ffa500' letter-spacing='-2'>E</text>
      <!-- Козырек -->
      <ellipse cx='200' cy='270' rx='150' ry='30' fill='#2a2a2a'/>
      <ellipse cx='200' cy='265' rx='145' ry='28' fill='#1a1a1a'/>
      <!-- Полоска на козырьке -->
      <path d='M 60 265 Q 200 275 340 265' stroke='#e0e0e0' stroke-width='2' fill='none'/>
      <!-- Строчки на кепке -->
      <path d='M 100 160 Q 200 155 300 160' stroke='#1a1a1a' stroke-width='1' fill='none'/>
      <line x1='150' y1='75' x2='150' y2='140' stroke='#1a1a1a' stroke-width='1'/>
      <line x1='200' y1='70' x2='200' y2='140' stroke='#1a1a1a' stroke-width='1'/>
      <line x1='250' y1='75' x2='250' y2='140' stroke='#1a1a1a' stroke-width='1'/>
    </svg>`,
    
    // Передняя часть кепки с логотипом FORTNITE
    cap2: `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'>
      <rect width='200' height='300' fill='white'/>
      <!-- Кепка -->
      <path d='M 40 100 Q 40 70 70 70 L 130 70 Q 160 70 160 100 L 160 220 Q 160 250 130 250 L 70 250 Q 40 250 40 220 Z' fill='#1a1a1a'/>
      <!-- Козырек -->
      <ellipse cx='100' cy='220' rx='60' ry='15' fill='#1a1a1a'/>
      <ellipse cx='100' cy='220' rx='58' ry='13' fill='#000'/>
      <path d='M 40 220 Q 100 235 160 220' stroke='white' stroke-width='1' fill='none'/>
      <!-- Логотип FORTNITE (стилизованный) -->
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#ffd700'>F</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#ff6b00' dx='15'>O</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#00aaff' dx='30'>R</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#ff0066' dx='45'>T</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#00ff88' dx='60'>N</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#ffaa00' dx='75'>I</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#ff0066' dx='85'>T</text>
      <text x='100' y='150' text-anchor='middle' font-family='Arial' font-size='24' font-weight='bold' fill='#ffaa00' dx='100'>E</text>
      <!-- Пуговица на макушке -->
      <circle cx='100' cy='80' r='5' fill='#1a1a1a'/>
    </svg>`,
    
    // График с характеристиками
    cap3: `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'>
      <rect width='200' height='300' fill='#e0e8f0'/>
      <!-- Левая панель FEATURE -->
      <rect x='10' y='20' width='85' height='260' fill='white' rx='5' stroke='#ddd' stroke-width='1'/>
      <text x='52' y='40' text-anchor='middle' font-family='Arial' font-size='12' font-weight='bold' fill='#333'>FEATURE</text>
      <!-- Иконки функций -->
      <circle cx='52' cy='70' r='15' fill='#667eea' opacity='0.2'/>
      <circle cx='52' cy='70' r='8' fill='#4a90e2'/>
      <text x='52' y='110' text-anchor='middle' font-family='Arial' font-size='8' fill='#333'>SUITABLE FOR</text>
      <text x='52' y='125' text-anchor='middle' font-family='Arial' font-size='8' fill='#333'>ANY OCCASION</text>
      <circle cx='52' cy='160' r='15' fill='#667eea' opacity='0.2'/>
      <rect x='44' y='152' width='16' height='16' fill='#4a90e2' rx='2'/>
      <text x='52' y='200' text-anchor='middle' font-family='Arial' font-size='8' fill='#333'>ADJUSTABLE</text>
      <text x='52' y='215' text-anchor='middle' font-family='Arial' font-size='8' fill='#333'>CLOSURE</text>
      <!-- Правая панель - кепка -->
      <path d='M 120 100 Q 120 70 150 70 L 180 70 Q 190 70 190 100 L 190 200 Q 190 230 180 230 L 150 230 Q 120 230 120 200 Z' fill='#1a1a1a'/>
      <ellipse cx='155' cy='200' rx='35' ry='10' fill='#1a1a1a'/>
      <text x='155' y='150' text-anchor='middle' font-family='Arial' font-size='16' font-weight='bold' fill='#ffd700'>FORTNITE</text>
      <!-- Нижний баннер -->
      <rect x='0' y='270' width='200' height='30' fill='#000'/>
      <text x='100' y='290' text-anchor='middle' font-family='Arial' font-size='14' font-weight='bold' fill='white'>FORTNITE</text>
    </svg>`,
    
    // Рекламное изображение с человеком
    cap4: `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'>
      <rect width='200' height='300' fill='#d0d0d0'/>
      <!-- Размытый фон поезда -->
      <rect x='0' y='150' width='200' height='150' fill='#b0b0b0' opacity='0.5'/>
      <rect x='20' y='180' width='160' height='30' fill='#e0e0e0' rx='5'/>
      <!-- Человек с кепкой (вид сзади) -->
      <ellipse cx='80' cy='100' rx='25' ry='30' fill='#1a1a1a'/>
      <rect x='55' y='100' width='50' height='80' fill='white'/>
      <!-- Кепка на голове -->
      <path d='M 60 80 Q 60 60 80 60 L 100 60 Q 120 60 120 80 L 120 100 Q 120 120 100 120 L 80 120 Q 60 120 60 100 Z' fill='#1a1a1a'/>
      <text x='90' y='95' text-anchor='middle' font-family='Arial' font-size='10' font-weight='bold' fill='#ffd700'>FORT</text>
      <!-- Рюкзак -->
      <rect x='70' y='130' width='20' height='30' fill='#f0f0f0' rx='3'/>
      <!-- Фигурка ламы -->
      <ellipse cx='140' cy='120' rx='20' ry='30' fill='#9b59b6'/>
      <ellipse cx='140' cy='100' rx='15' ry='20' fill='#8e44ad'/>
      <rect x='135' y='140' width='10' height='15' fill='#d4a574' rx='2'/>
      <!-- Текст -->
      <rect x='100' y='20' width='90' height='40' fill='#000' rx='5'/>
      <text x='145' y='35' text-anchor='middle' font-family='Arial' font-size='8' fill='white'>FORTNITE CAP</text>
      <text x='145' y='50' text-anchor='middle' font-family='Arial' font-size='7' fill='white'>ADJUSTABLE</text>
      <!-- Нижний баннер -->
      <rect x='0' y='270' width='200' height='30' fill='#000'/>
      <text x='100' y='290' text-anchor='middle' font-family='Arial' font-size='14' font-weight='bold' fill='white'>FORTNITE</text>
    </svg>`,
    
    // Кепка под углом с текстом
    cap5: `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'>
      <rect width='200' height='300' fill='white'/>
      <!-- Кепка под углом -->
      <path d='M 60 120 Q 60 90 90 90 L 130 90 Q 160 90 160 120 L 160 240 Q 160 270 130 270 L 90 270 Q 60 270 60 240 Z' fill='#1a1a1a' transform='rotate(-15 100 180)'/>
      <ellipse cx='100' cy='240' rx='50' ry='12' fill='#1a1a1a' transform='rotate(-15 100 240)'/>
      <path d='M 50 240 Q 100 250 150 240' stroke='white' stroke-width='1' fill='none' transform='rotate(-15 100 240)'/>
      <!-- Логотип FORTNITE на кепке -->
      <text x='100' y='180' text-anchor='middle' font-family='Arial' font-size='18' font-weight='bold' fill='#00aaff' transform='rotate(-15 100 180)'>FORTNITE</text>
      <!-- Верхний текст -->
      <rect x='10' y='20' width='180' height='30' fill='#000' rx='5'/>
      <text x='100' y='40' text-anchor='middle' font-family='Arial' font-size='10' font-weight='bold' fill='white'>OFFERS EXTREME COMFORT</text>
      <!-- Иконки внизу -->
      <circle cx='30' cy='260' r='12' fill='white' stroke='#000' stroke-width='2'/>
      <circle cx='30' cy='260' r='6' fill='#000'/>
      <circle cx='60' cy='260' r='12' fill='white' stroke='#000' stroke-width='2'/>
      <rect x='54' y='254' width='12' height='12' fill='#000' rx='2'/>
      <!-- Нижний баннер -->
      <rect x='100' y='250' width='90' height='40' fill='#000' rx='5'/>
      <text x='145' y='275' text-anchor='middle' font-family='Arial' font-size='14' font-weight='bold' fill='white'>FORTNITE</text>
    </svg>`
  }
  
  return `data:image/svg+xml;utf8,${encodeURIComponent(images[type] || images.cap1)}`
}

// Реальные изображения Fortnite кепки с Amazon
const FORTNITE_CAP_IMAGES = [
  'https://m.media-amazon.com/images/I/71amz8wy-pL._AC_SX569_.jpg',
  'https://m.media-amazon.com/images/I/71DZxLiA2dL._AC_SX569_.jpg',
  'https://m.media-amazon.com/images/I/71wRJp7Mt6L._AC_SX569_.jpg',
  'https://m.media-amazon.com/images/I/71Xadj-JcIL._AC_SX569_.jpg'
]

// Иконка информации из Ant Design
const InfoIcon = ({ onMouseEnter, onMouseLeave }) => (
  <InfoCircleOutlined
    className="info-icon"
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  />
)

const CampaignForm = ({ currentLanguage }) => {
  const [language, setLanguage] = useState(currentLanguage || getLanguage())
  const t = translations[language] || translations.ru

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      campaignName: '',
      description: '',
      startDate: null,
      endDate: null,
      budget: '',
      commission: '',
    },
  })

  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [previewImage, setPreviewImage] = useState(null)
  const [previewPosition, setPreviewPosition] = useState({ x: 0, y: 0 })
  const [hoveredProductImage, setHoveredProductImage] = useState(null)
  const [productPreviewModal, setProductPreviewModal] = useState(null)
  const [participantFormUrl, setParticipantFormUrl] = useState('')
  const [copyButtonState, setCopyButtonState] = useState('idle') // 'idle', 'success'
  const [templateName, setTemplateName] = useState('')
  const [savedTemplates, setSavedTemplates] = useState([])
  const [showTemplatesDropdown, setShowTemplatesDropdown] = useState(false)
  const [saveTemplateError, setSaveTemplateError] = useState('')
  const [publishError, setPublishError] = useState('')
  const [selectedTemplateName, setSelectedTemplateName] = useState('')
  const [showDescriptionField, setShowDescriptionField] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState(null)
  const [viewTemplateModal, setViewTemplateModal] = useState(null)
  const [selectedProducts, setSelectedProducts] = useState([])
  const [allProductsSelected, setAllProductsSelected] = useState(false)
  const [productCarouselIndex, setProductCarouselIndex] = useState({})
  const [previewModalCarouselIndex, setPreviewModalCarouselIndex] = useState(0)
  const [currentStep, setCurrentStep] = useState(1) // 1 - первый шаг, 2 - второй шаг (проверка)
  const [isPublished, setIsPublished] = useState(false) // Флаг публикации кампании
  const [tooltip, setTooltip] = useState({ show: false, text: '', x: 0, y: 0 })
  const descriptionTextareaRef = useRef(null)
  const descriptionStep2TextareaRef = useRef(null)

  const watchedValues = watch()

  // Обновляем язык при изменении пропа currentLanguage
  useEffect(() => {
    if (currentLanguage) {
      setLanguage(currentLanguage)
    }
  }, [currentLanguage])
  
  // Также слушаем изменения языка через кастомное событие (для обратной совместимости)
  useEffect(() => {
    const handleLanguageUpdate = () => {
      const currentLang = getLanguage()
      setLanguage(currentLang)
    }
    
    // Слушаем кастомное событие для обновления языка
    window.addEventListener('languageChanged', handleLanguageUpdate)
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageUpdate)
    }
  }, [])

  // Восстанавливаем высоту поля описания кампании из localStorage
  useEffect(() => {
    // Восстанавливаем высоту только на первом шаге и когда поле видимо
    if (currentStep !== 1 || !showDescriptionField) return
    
    const restoreHeight = () => {
      const textarea = descriptionTextareaRef.current
      if (!textarea) return

      const savedHeight = localStorage.getItem('campaignDescriptionHeight')
      if (savedHeight) {
        textarea.style.height = savedHeight
      }
    }

    // Используем двойной requestAnimationFrame для гарантии, что элемент полностью отрендерен
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        restoreHeight()
      })
    })
  }, [showDescriptionField, currentStep])

  // Дополнительное восстановление высоты при переходе на первый шаг
  useEffect(() => {
    if (currentStep === 1 && showDescriptionField) {
      const restoreHeight = () => {
        const textarea = descriptionTextareaRef.current
        if (textarea) {
          const savedHeight = localStorage.getItem('campaignDescriptionHeight')
          if (savedHeight) {
            textarea.style.height = savedHeight
          }
        }
      }
      // Небольшая задержка для гарантии, что DOM обновился
      const timeoutId = setTimeout(() => {
        restoreHeight()
      }, 50)
      return () => clearTimeout(timeoutId)
    }
  }, [currentStep])

  // Сохраняем высоту поля описания кампании в localStorage при изменении размера
  useEffect(() => {
    // Сохраняем высоту только на первом шаге и когда поле видимо
    if (currentStep !== 1 || !showDescriptionField) return
    
    const textarea = descriptionTextareaRef.current
    if (!textarea) return

    let saveTimeout = null

    const saveHeight = () => {
      // Получаем текущую высоту элемента
      const currentHeight = textarea.offsetHeight
      if (currentHeight > 0) {
        // Сохраняем высоту в пикселях
        // Если style.height установлен и содержит значение, используем его, иначе используем offsetHeight
        const styleHeight = textarea.style.height
        if (styleHeight && styleHeight !== 'auto' && styleHeight !== '') {
          localStorage.setItem('campaignDescriptionHeight', styleHeight)
        } else {
          localStorage.setItem('campaignDescriptionHeight', currentHeight + 'px')
        }
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      // Используем debounce для избежания частых сохранений
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }
      saveTimeout = setTimeout(() => {
        saveHeight()
      }, 100)
    })

    // Сохраняем высоту при завершении изменения размера (mouseup)
    const handleMouseUp = () => {
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }
      saveHeight()
    }

    resizeObserver.observe(textarea)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }
      resizeObserver.disconnect()
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [showDescriptionField, currentStep])

  useEffect(() => {
    // Загружаем сохраненные шаблоны из localStorage
    const templates = JSON.parse(localStorage.getItem('campaignTemplates') || '[]')
    setSavedTemplates(templates)
    
    // Инициализируем список товаров (моковые данные) только если список пуст
    if (products.length === 0) {
      const initialProducts = [
        {
          id: '1',
          asin: 'B0B4ST3LQX',
          title: 'Fortnite Baseball Cap B0B4ST3LQX - Черная бейсболка с разноцветным логотипом',
          images: [...FORTNITE_CAP_IMAGES, 'https://m.media-amazon.com/images/I/61mow7+BmOL._AC_SX569_.jpg', 'https://m.media-amazon.com/images/I/81h5vGeX+bL._AC_SX569_.jpg'],
          sku: 'SKU-B0B4ST3LQX-001',
        },
        {
          id: '2',
          asin: 'B08TCJFK1F',
          title: 'Zephyr Unisex-Youth Adjustable University Hat Kids Team Color',
          images: [
            'https://m.media-amazon.com/images/I/81ui8d0MQnL._AC_SX569_.jpg',
            'https://m.media-amazon.com/images/I/81AucIXwSnL._AC_SX569_.jpg',
            'https://m.media-amazon.com/images/I/81FyDatNz7L._AC_SX569_.jpg',
            'https://m.media-amazon.com/images/I/81GgOC9yPQL._AC_SX569_.jpg'
          ],
          sku: 'FK6N4MC2FHD9KR3JX74M',
        }
      ]
      setProducts(initialProducts)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Закрываем дропдаун при клике вне его
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Не закрываем дропдаун, если клик был на Popconfirm или его элементах
      const target = event.target
      const isPopconfirm = target.closest('.ant-popover') || 
                          target.closest('.ant-popconfirm') ||
                          target.closest('.delete-template-popconfirm') ||
                          target.classList.contains('ant-btn') ||
                          target.closest('.ant-btn')
      
      if (showTemplatesDropdown && 
          !event.target.closest('.templates-dropdown-wrapper') &&
          !isPopconfirm) {
        setShowTemplatesDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showTemplatesDropdown])


  const isFormValid = () => {
    return (
      watchedValues.campaignName.trim() !== '' &&
      watchedValues.description.trim() !== '' &&
      startDate !== null &&
      endDate !== null &&
      watchedValues.budget.trim() !== '' &&
      watchedValues.commission.trim() !== '' &&
      !errors.commission &&
      selectedProducts.length > 0
    )
  }

  const handleStartDateChange = (date) => {
    setStartDate(date)
    setValue('startDate', date, { shouldValidate: true })
    if (!date) {
      setValue('startDate', null, { shouldValidate: true })
    }
  }

  const handleEndDateChange = (date) => {
    setEndDate(date)
    setValue('endDate', date, { shouldValidate: true })
    if (!date) {
      setValue('endDate', null, { shouldValidate: true })
    }
  }

  const handleNumericInput = (e, fieldName) => {
    const value = e.target.value
    // Разрешаем только цифры, точку и запятую
    const filteredValue = value.replace(/[^0-9.,]/g, '')
    // Заменяем запятую на точку для единообразия
    const normalizedValue = filteredValue.replace(',', '.')
    setValue(fieldName, normalizedValue, { shouldValidate: true })
  }

  const parseProducts = async () => {
    const asinValue = watchedValues.asin.trim()
    if (!asinValue) {
      alert(t.asinRequired)
      return
    }

    setIsLoading(true)

    const asinList = asinValue
      .split(',')
      .map((asin) => asin.trim())
      .filter((asin) => asin.length > 0)

    try {
      const mockProducts = asinList.map((asin, index) => {
        // Для первого продукта используем изображения Fortnite кепки и заданный ASIN
        if (index === 0) {
          return {
            asin: 'B0B4ST3LQX',
            title: `Fortnite Baseball Cap B0B4ST3LQX - Черная бейсболка с разноцветным логотипом`,
            images: [...FORTNITE_CAP_IMAGES],
            sku: `SKU-B0B4ST3LQX-${Date.now()}-${index}`,
          }
        }
        
        // Для второго продукта используем заданные данные
        if (index === 1) {
          const images = [
            'https://m.media-amazon.com/images/I/81ui8d0MQnL._AC_SX569_.jpg',
            'https://m.media-amazon.com/images/I/81AucIXwSnL._AC_SX569_.jpg',
            'https://m.media-amazon.com/images/I/81FyDatNz7L._AC_SX569_.jpg',
            'https://m.media-amazon.com/images/I/81GgOC9yPQL._AC_SX569_.jpg'
          ]
          return {
            asin: 'B08TCJFK1F',
            title: 'Zephyr Unisex-Youth Adjustable University Hat Kids Team Color',
            images,
            sku: 'FK6N4MC2FHD9KR3JX74M',
          }
        }
        
        // Для конкретного ASIN используем изображения Fortnite кепки
        if (asin === 'B08N5WRWNW') {
          return {
            asin,
            title: `Fortnite Baseball Cap ${asin} - Черная бейсболка с разноцветным логотипом`,
            images: [...FORTNITE_CAP_IMAGES],
            sku: `SKU-${asin}-${Date.now()}-${index}`,
          }
        }
        
        // Для остальных товаров генерируем обычные изображения
        const imageCount = 3 + Math.floor(Math.random() * 3)
        const images = Array.from({ length: imageCount }, (_, imgIndex) => 
          createPlaceholderImage(`${asin}-${imgIndex + 1}`)
        )
        
        return {
          asin,
          title: `Товар ${asin} - Название товара ${index + 1}`,
          images,
          sku: `SKU-${asin}-${Date.now()}-${index}`,
        }
      })

      await new Promise((resolve) => setTimeout(resolve, 1000))

      setProducts(mockProducts)
    } catch (error) {
      console.error('Ошибка при парсинге товаров:', error)
      alert('Произошла ошибка при получении информации о товарах')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateTemplate = () => {
    setShowDescriptionField(true)
    setTemplateName('')
    setEditingTemplate(null)
    setValue('description', '')
    setSaveTemplateError('')
  }

  const handleEditTemplate = (template, e) => {
    e.stopPropagation()
    setShowDescriptionField(true)
    setTemplateName(template.name)
    setValue('description', template.description)
    setEditingTemplate(template)
    setSaveTemplateError('')
    setShowTemplatesDropdown(false)
  }

  const handleViewTemplate = (template, e) => {
    e.stopPropagation()
    setViewTemplateModal(template)
    setShowTemplatesDropdown(false)
  }

  const showTooltip = (e, text) => {
    const rect = e.target.getBoundingClientRect()
    const tooltipWidth = 300
    const tooltipHeight = 80
    let x = rect.right + 10
    let y = rect.top

    // Проверяем, не выходит ли тултип за правый край экрана
    if (x + tooltipWidth > window.innerWidth) {
      x = rect.left - tooltipWidth - 10
    }

    // Проверяем, не выходит ли тултип за нижний край экрана
    if (y + tooltipHeight > window.innerHeight) {
      y = window.innerHeight - tooltipHeight - 10
    }

    // Проверяем, не выходит ли тултип за верхний край экрана
    if (y < 10) {
      y = 10
    }

    setTooltip({
      show: true,
      text,
      x,
      y,
    })
  }

  const hideTooltip = () => {
    setTooltip({ show: false, text: '', x: 0, y: 0 })
  }

  const handleSaveTemplate = async () => {
    const description = watchedValues.description.trim()
    const name = templateName.trim()
    
    if (!description) {
      setSaveTemplateError(t.templateDescriptionRequired)
      return
    }

    if (!name) {
      setSaveTemplateError(t.templateNameRequired)
      return
    }

    // Проверяем наличие {{URL}} в описании шаблона
    if (!description.includes('{{URL}}')) {
      setSaveTemplateError(t.templateUrlRequired)
      return
    }

    // TODO: В будущем данные будут сохраняться в БД вместо localStorage
    const templates = JSON.parse(localStorage.getItem('campaignTemplates') || '[]')
    const newTemplate = {
      id: editingTemplate ? editingTemplate.id : Date.now().toString(),
      name,
      description,
      createdAt: editingTemplate ? editingTemplate.createdAt : new Date().toISOString()
    }
    
    // Проверяем, нет ли шаблона с таким же именем (кроме редактируемого)
    const existingIndex = templates.findIndex(t => t.name === name && (!editingTemplate || t.id !== editingTemplate.id))
    if (existingIndex !== -1) {
      templates[existingIndex] = newTemplate
    } else if (editingTemplate) {
      // Обновляем существующий шаблон
      const index = templates.findIndex(t => t.id === editingTemplate.id)
      if (index !== -1) {
        templates[index] = newTemplate
      }
    } else {
      templates.push(newTemplate)
    }
    
    localStorage.setItem('campaignTemplates', JSON.stringify(templates))
    setSavedTemplates(templates)
    
    // Очищаем форму
    setShowDescriptionField(false)
    setTemplateName('')
    setEditingTemplate(null)
    setSaveTemplateError('')
    setSelectedTemplateName(name)
  }

  const handleCancelTemplate = () => {
    setShowDescriptionField(false)
    setTemplateName('')
    setEditingTemplate(null)
    setSaveTemplateError('')
    if (!selectedTemplateName) {
      setValue('description', '')
    }
  }

  const handleToggleProduct = (productId) => {
    setSelectedProducts(prev => {
      const newSelected = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
      
      // Обновляем состояние общего чекбокса
      setAllProductsSelected(newSelected.length === products.length && products.length > 0)
      
      return newSelected
    })
  }

  const handleToggleAllProducts = (checked) => {
    if (checked) {
      const allIds = products.map(p => p.id)
      setSelectedProducts(allIds)
      setAllProductsSelected(true)
    } else {
      setSelectedProducts([])
      setAllProductsSelected(false)
    }
  }

  useEffect(() => {
    // Обновляем состояние общего чекбокса при изменении выбранных товаров
    setAllProductsSelected(selectedProducts.length === products.length && products.length > 0)
  }, [selectedProducts, products])

  const handleSelectTemplate = (template) => {
    setValue('description', template.description, { shouldValidate: true, shouldDirty: true })
    setSelectedTemplateName(template.name)
    setShowTemplatesDropdown(false)
    // Закрываем режим редактирования и очищаем поле названия шаблона
    setShowDescriptionField(false)
    setTemplateName('')
    setEditingTemplate(null)
    setSaveTemplateError('')
  }

  const handleClearTemplate = () => {
    setValue('description', '', { shouldValidate: true, shouldDirty: true })
    setSelectedTemplateName('')
    setShowTemplatesDropdown(false)
    // Закрываем режим редактирования и очищаем поле названия шаблона
    setShowDescriptionField(false)
    setTemplateName('')
    setEditingTemplate(null)
    setSaveTemplateError('')
  }


  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      // Показываем галочку
      setCopyButtonState('success')
      // Через 2 секунды возвращаем кнопку в исходное состояние
      setTimeout(() => {
        setCopyButtonState('idle')
      }, 2000)
    }).catch(() => {
      // Fallback для старых браузеров
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand('copy')
        // Показываем галочку
        setCopyButtonState('success')
        // Через 2 секунды возвращаем кнопку в исходное состояние
        setTimeout(() => {
          setCopyButtonState('idle')
        }, 2000)
      } catch (err) {
        // Игнорируем ошибку
      }
      document.body.removeChild(textArea)
    })
  }

  const onSubmit = (data) => {
    // Сохраняем высоту перед переходом на второй шаг
    if (descriptionTextareaRef.current) {
      const textarea = descriptionTextareaRef.current
      const currentHeight = textarea.offsetHeight
      if (currentHeight > 0) {
        const styleHeight = textarea.style.height
        if (styleHeight && styleHeight !== 'auto' && styleHeight !== '') {
          localStorage.setItem('campaignDescriptionHeight', styleHeight)
        } else {
          localStorage.setItem('campaignDescriptionHeight', currentHeight + 'px')
        }
      }
    }
    // Переходим на второй шаг (проверка)
    setCurrentStep(2)
    // Восстанавливаем высоту для второго шага после перехода
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (descriptionStep2TextareaRef.current) {
          const savedHeight = localStorage.getItem('campaignDescriptionStep2Height')
          if (savedHeight) {
            descriptionStep2TextareaRef.current.style.height = savedHeight
          }
        }
      })
    })
  }

  const handleGoBack = () => {
    // Сохраняем высоту поля описания на втором шаге перед возвратом на первый шаг
    if (descriptionStep2TextareaRef.current) {
      const textarea = descriptionStep2TextareaRef.current
      const currentHeight = textarea.offsetHeight
      if (currentHeight > 0) {
        const styleHeight = textarea.style.height
        if (styleHeight && styleHeight !== 'auto' && styleHeight !== '') {
          localStorage.setItem('campaignDescriptionStep2Height', styleHeight)
        } else {
          localStorage.setItem('campaignDescriptionStep2Height', currentHeight + 'px')
        }
      }
    }
    // Возвращаемся на первый шаг
    setCurrentStep(1)
    setPublishError('')
    // Восстанавливаем высоту при возврате на первый шаг
    // Используем двойной requestAnimationFrame для гарантии, что компонент перерендерился
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (showDescriptionField && descriptionTextareaRef.current) {
          const savedHeight = localStorage.getItem('campaignDescriptionHeight')
          if (savedHeight) {
            descriptionTextareaRef.current.style.height = savedHeight
          }
        }
      })
    })
  }

  const handleCreateNewCampaign = () => {
    // Сбрасываем все данные формы
    reset({
      campaignName: '',
      description: '',
      startDate: null,
      endDate: null,
      budget: '',
      commission: '',
    })
    
    // Инициализируем начальные товары заново
    const initialProducts = [
      {
        id: '1',
        asin: 'B0B4ST3LQX',
        title: 'Fortnite Baseball Cap B0B4ST3LQX - Черная бейсболка с разноцветным логотипом',
        images: [...FORTNITE_CAP_IMAGES, 'https://m.media-amazon.com/images/I/61mow7+BmOL._AC_SX569_.jpg', 'https://m.media-amazon.com/images/I/81h5vGeX+bL._AC_SX569_.jpg'],
        sku: 'SKU-B0B4ST3LQX-001',
      },
      {
        id: '2',
        asin: 'B08TCJFK1F',
        title: 'Zephyr Unisex-Youth Adjustable University Hat Kids Team Color',
        images: [
          'https://m.media-amazon.com/images/I/81ui8d0MQnL._AC_SX569_.jpg',
          'https://m.media-amazon.com/images/I/81AucIXwSnL._AC_SX569_.jpg',
          'https://m.media-amazon.com/images/I/81FyDatNz7L._AC_SX569_.jpg',
          'https://m.media-amazon.com/images/I/81GgOC9yPQL._AC_SX569_.jpg'
        ],
        sku: 'FK6N4MC2FHD9KR3JX74M',
      }
    ]
    
    // Сбрасываем все состояния
    setStartDate(null)
    setEndDate(null)
    setProducts(initialProducts)
    setSelectedProducts([])
    setAllProductsSelected(false)
    setParticipantFormUrl('')
    setIsPublished(false)
    setTemplateName('')
    setSelectedTemplateName('')
    setShowDescriptionField(false)
    setEditingTemplate(null)
    setProductCarouselIndex({})
    setPreviewModalCarouselIndex(0)
    setReviewProducts([])
    setIsLoading(false)
    setSaveTemplateError('')
    setShowTemplatesDropdown(false)
    setShowDeleteConfirmModal(false)
    setTemplateToDelete(null)
    setViewTemplateModal(null)
    setProductPreviewModal(null)
    setCopyButtonState('idle')
    setPublishError('')
    
    // Возвращаемся на первый шаг
    setCurrentStep(1)
  }

  const handlePublish = () => {
    const currentDescription = watchedValues.description || ''
    
    // Проверяем наличие {{URL}} в описании кампании
    if (!currentDescription.includes('{{URL}}')) {
      setPublishError(t.descriptionUrlRequired)
      return
    }

    // Очищаем ошибку при успешной проверке
    setPublishError('')

    const selectedProductsData = products.filter(p => selectedProducts.includes(p.id))
    const campaignData = {
      ...watchedValues,
      startDate: startDate?.toISOString(),
      endDate: endDate?.toISOString(),
      products: selectedProductsData,
    }

    // Сохраняем выбранные товары в localStorage для формы участника
    if (selectedProductsData.length > 0) {
      localStorage.setItem('campaignProducts', JSON.stringify(selectedProductsData))
    }

    // Генерируем ссылку на форму участника (в будущем это будет приходить от бекэнда)
    const url = `${window.location.origin}${window.location.pathname}?form=participant&campaign=${encodeURIComponent(watchedValues.campaignName)}`
    setParticipantFormUrl(url)
    
    // Заменяем {{URL}} на реальную ссылку в описании кампании
    const updatedDescription = currentDescription.replace(/\{\{URL\}\}/g, url)
    setValue('description', updatedDescription, { shouldValidate: true })
    
    setIsPublished(true)
  }

  // Форматирование даты для отображения
  const formatDate = (date) => {
    if (!date) return ''
    const d = new Date(date)
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    return `${day}.${month}.${year}`
  }

  // Безопасное получение значения для контролируемых полей
  // Всегда возвращает строку, чтобы избежать предупреждения о неконтролируемых полях
  const getValue = (value) => {
    // Используем строгую проверку на undefined, null и пустую строку
    if (value === null || value === undefined || value === '') {
      return ''
    }
    // Преобразуем в строку, если это не строка
    return String(value)
  }
  
  // Получаем значения для второго шага, гарантируя что они всегда определены
  // Используем useMemo для стабильности значений
  const step2Values = useMemo(() => {
    // Убеждаемся, что watchedValues всегда объект
    const values = watchedValues && typeof watchedValues === 'object' ? watchedValues : {}
    
    // Всегда возвращаем строки, никогда undefined или null
    return {
      campaignName: String(getValue(values.campaignName ?? '')),
      description: String(getValue(values.description ?? '')),
      budget: String(getValue(values.budget ?? '')),
      commission: String(getValue(values.commission ?? '')),
      startDate: String(formatDate(startDate) ?? ''),
      endDate: String(formatDate(endDate) ?? ''),
    }
  }, [watchedValues, startDate, endDate])

  // Получаем выбранные товары для отображения на втором шаге
  // Создаем копию для безопасного обновления изображений на втором шаге
  const [reviewProducts, setReviewProducts] = useState([])
  
  useEffect(() => {
    if (currentStep === 2) {
      // При переходе на второй шаг создаем копию выбранных товаров
      const selectedProductsData = products.filter(p => selectedProducts.includes(p.id))
      setReviewProducts(selectedProductsData.map(p => ({ ...p, images: [...p.images] })))
    }
  }, [currentStep, products, selectedProducts])
  
  const selectedProductsData = currentStep === 2 ? reviewProducts : products.filter(p => selectedProducts.includes(p.id))

  // Восстанавливаем высоту поля описания на втором шаге из localStorage
  useEffect(() => {
    if (currentStep !== 2) return
    
    const restoreHeight = () => {
      const textarea = descriptionStep2TextareaRef.current
      if (!textarea) return

      const savedHeight = localStorage.getItem('campaignDescriptionStep2Height')
      if (savedHeight) {
        textarea.style.height = savedHeight
      }
    }

    // Используем двойной requestAnimationFrame для гарантии, что элемент полностью отрендерен
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        restoreHeight()
      })
    })
  }, [currentStep])

  // Сохраняем высоту поля описания на втором шаге в localStorage при изменении размера
  useEffect(() => {
    if (currentStep !== 2) return
    
    const textarea = descriptionStep2TextareaRef.current
    if (!textarea) return

    let saveTimeout = null

    const saveHeight = () => {
      // Получаем текущую высоту элемента
      const currentHeight = textarea.offsetHeight
      if (currentHeight > 0) {
        // Сохраняем высоту в пикселях
        // Если style.height установлен и содержит значение, используем его, иначе используем offsetHeight
        const styleHeight = textarea.style.height
        if (styleHeight && styleHeight !== 'auto' && styleHeight !== '') {
          localStorage.setItem('campaignDescriptionStep2Height', styleHeight)
        } else {
          localStorage.setItem('campaignDescriptionStep2Height', currentHeight + 'px')
        }
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      // Используем debounce для избежания частых сохранений
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }
      saveTimeout = setTimeout(() => {
        saveHeight()
      }, 100)
    })

    // Сохраняем высоту при завершении изменения размера (mouseup)
    const handleMouseUp = () => {
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }
      saveHeight()
    }

    resizeObserver.observe(textarea)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      if (saveTimeout) {
        clearTimeout(saveTimeout)
      }
      resizeObserver.disconnect()
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [currentStep])

  // Если мы на втором шаге, отображаем форму проверки
  if (currentStep === 2) {
    // Убеждаемся, что все значения определены перед рендерингом
    const safeValues = {
      campaignName: step2Values.campaignName ?? '',
      description: step2Values.description ?? '',
      budget: step2Values.budget ?? '',
      commission: step2Values.commission ?? '',
      startDate: step2Values.startDate ?? '',
      endDate: step2Values.endDate ?? '',
    }
    
    return (
      <div className="campaign-form-wrapper">
        <form className="campaign-form" noValidate>
          <div className="form-group">
            <label className="form-label">
              {t.campaignName} <span className="required">*</span>
            </label>
            <input
              key="step2-campaignName"
              type="text"
              value={safeValues.campaignName}
              readOnly
              className="form-input readonly"
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              {t.description} <span className="required">*</span>
            </label>
            <textarea
              key="step2-description"
              ref={descriptionStep2TextareaRef}
              value={safeValues.description}
              readOnly
              className="form-textarea readonly"
              rows={4}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                {t.startDate} <span className="required">*</span>
              </label>
              <input
                key="step2-startDate"
                type="text"
                value={safeValues.startDate}
                readOnly
                className="form-input readonly"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {t.endDate} <span className="required">*</span>
              </label>
              <input
                key="step2-endDate"
                type="text"
                value={safeValues.endDate}
                readOnly
                className="form-input readonly"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                {t.budget} <span className="required">*</span>
              </label>
              <input
                key="step2-budget"
                type="text"
                value={safeValues.budget}
                readOnly
                className="form-input readonly"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {t.commission} <span className="required">*</span>
              </label>
              <input
                key="step2-commission"
                type="text"
                value={safeValues.commission}
                readOnly
                className="form-input readonly"
              />
            </div>
          </div>

          {selectedProductsData.length > 0 && (
            <div className="form-group">
              <label className="form-label">
                <span>{t.productsInfo}</span>
                <span className="required">*</span>
              </label>
              <div className="products-selection">
                {selectedProductsData.map((product, index) => (
                  <div key={product.id} className="product-item">
                    <div className="product-label">
                      <div className="product-content">
                        <div className="product-image-carousel-container">
                          <div 
                            className="product-main-image-container"
                            onMouseEnter={() => setHoveredProductImage(product.id)}
                            onMouseLeave={() => setHoveredProductImage(null)}
                            onClick={(e) => {
                              e.stopPropagation()
                              setPreviewModalCarouselIndex(0)
                              setProductPreviewModal({
                                images: product.images,
                                title: product.title,
                                currentIndex: 0
                              })
                            }}
                          >
                            <img
                              src={product.images?.[0] || FALLBACK_IMAGE}
                              alt={product.title}
                              className={`product-image-main-carousel ${hoveredProductImage === product.id ? 'darkened' : ''}`}
                              loading="lazy"
                              onError={(e) => {
                                e.target.onerror = null
                                e.target.src = FALLBACK_IMAGE
                              }}
                            />
                            {hoveredProductImage === product.id && (
                              <div className="eye-icon-overlay">
                                <EyeOutlined />
                              </div>
                            )}
                          </div>
                          {product.images && product.images.length > 1 && (
                            <div 
                              className="product-thumbnails-carousel"
                              onClick={(e) => e.stopPropagation()}
                              onMouseDown={(e) => e.stopPropagation()}
                            >
                              {product.images.slice(1).length > 3 && (productCarouselIndex[product.id] || 0) > 0 && (
                                <button
                                  type="button"
                                  className="carousel-arrow carousel-arrow-left"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    setProductCarouselIndex(prev => ({
                                      ...prev,
                                      [product.id]: Math.max(0, (prev[product.id] || 0) - 1)
                                    }))
                                    return false
                                  }}
                                  onMouseDown={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    return false
                                  }}
                                >
                                  ↑
                                </button>
                              )}
                              <div className="thumbnails-wrapper">
                                {product.images.slice(1).slice(
                                  productCarouselIndex[product.id] || 0,
                                  (productCarouselIndex[product.id] || 0) + 3
                                ).map((image, imgIndex) => {
                                  const actualIndex = (productCarouselIndex[product.id] || 0) + imgIndex + 1
                                  return (
                                    <img
                                      key={actualIndex}
                                      src={image}
                                      alt={`${product.title} - фото ${actualIndex + 1}`}
                                      className="product-thumbnail-carousel"
                                      loading="lazy"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const newImages = [...product.images]
                                        newImages[0] = image
                                        newImages[actualIndex] = product.images[0]
                                        const updatedProducts = reviewProducts.map(p => 
                                          p.id === product.id ? { ...p, images: newImages } : p
                                        )
                                        setReviewProducts(updatedProducts)
                                      }}
                                      onError={(e) => {
                                        e.target.onerror = null
                                        e.target.src = FALLBACK_IMAGE
                                      }}
                                    />
                                  )
                                })}
                              </div>
                              {product.images.slice(1).length > 3 && (productCarouselIndex[product.id] || 0) < product.images.slice(1).length - 3 && (
                                <button
                                  type="button"
                                  className="carousel-arrow carousel-arrow-right"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    setProductCarouselIndex(prev => ({
                                      ...prev,
                                      [product.id]: Math.min(
                                        product.images.slice(1).length - 3,
                                        (prev[product.id] || 0) + 1
                                      )
                                    }))
                                    return false
                                  }}
                                  onMouseDown={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    return false
                                  }}
                                >
                                  ↓
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="product-info">
                          <div className="product-title">{product.title}</div>
                          <div className="product-asin">
                            ASIN:{' '}
                            <a
                              href={`https://www.amazon.com/dp/${product.asin}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="asin-link"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {product.asin}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {publishError && (
            <div className="form-group">
              <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
                {publishError}
              </p>
            </div>
          )}
          <div className="submit-button-container" style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="button-secondary"
              onClick={isPublished ? handleCreateNewCampaign : handleGoBack}
              style={{ marginRight: 'auto' }}
            >
              {isPublished ? t.createNewCampaign : t.goBackToPreviousStep}
            </button>
            {!isPublished && (
              <button
                type="button"
                className="submit-button active"
                onClick={handlePublish}
              >
                {t.publish}
              </button>
            )}
          </div>

          {/* Модальное окно превью товара */}
          {productPreviewModal && (
            <div className="modal-overlay" onClick={() => {
              setProductPreviewModal(null)
              setPreviewModalCarouselIndex(0)
            }}>
              <div className="modal-content product-preview-modal" onClick={(e) => e.stopPropagation()}>
                <div className="product-preview-header">
                  <h3>{productPreviewModal.title}</h3>
                  <button
                    type="button"
                    className="preview-close-button"
                    onClick={() => {
                      setProductPreviewModal(null)
                      setPreviewModalCarouselIndex(0)
                    }}
                  >
                    ×
                  </button>
                </div>
                <div className="product-preview-content">
                  <div className="preview-main-image">
                    <img
                      src={productPreviewModal.images[productPreviewModal.currentIndex]}
                      alt={productPreviewModal.title}
                      className="preview-image-large"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = FALLBACK_IMAGE
                      }}
                    />
                  </div>
                  {productPreviewModal.images.length > 1 && (
                    <div className="preview-thumbnails-carousel">
                      {productPreviewModal.images.length > 5 && previewModalCarouselIndex > 0 && (
                        <button
                          type="button"
                          className="preview-carousel-arrow preview-carousel-arrow-left"
                          onClick={(e) => {
                            e.stopPropagation()
                            setPreviewModalCarouselIndex(prev => Math.max(0, prev - 1))
                          }}
                        >
                          ‹
                        </button>
                      )}
                      <div className="preview-thumbnails-wrapper">
                        {productPreviewModal.images.slice(
                          previewModalCarouselIndex,
                          previewModalCarouselIndex + 5
                        ).map((image, index) => {
                          const actualIndex = previewModalCarouselIndex + index
                          return (
                            <img
                              key={actualIndex}
                              src={image}
                              alt={`${productPreviewModal.title} - фото ${actualIndex + 1}`}
                              className={`preview-thumbnail ${productPreviewModal.currentIndex === actualIndex ? 'active' : ''}`}
                              onClick={() => setProductPreviewModal({
                                ...productPreviewModal,
                                currentIndex: actualIndex
                              })}
                              onError={(e) => {
                                e.target.onerror = null
                                e.target.src = FALLBACK_IMAGE
                              }}
                            />
                          )
                        })}
                      </div>
                      {productPreviewModal.images.length > 5 && previewModalCarouselIndex < productPreviewModal.images.length - 5 && (
                        <button
                          type="button"
                          className="preview-carousel-arrow preview-carousel-arrow-right"
                          onClick={(e) => {
                            e.stopPropagation()
                            setPreviewModalCarouselIndex(prev => Math.min(
                              productPreviewModal.images.length - 5,
                              prev + 1
                            ))
                          }}
                        >
                          ›
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    )
  }

  return (
    <div className="campaign-form-wrapper">
      <form onSubmit={handleSubmit(onSubmit)} className="campaign-form" noValidate>
      <div className="form-group">
        <label htmlFor="campaignName" className="form-label">
          {t.campaignName} <span className="required">*</span>
        </label>
        <input
          id="campaignName"
          type="text"
          {...register('campaignName', { required: t.campaignNameRequired })}
          className={`form-input ${errors.campaignName ? 'error' : ''}`}
          placeholder={t.campaignName}
        />
        {errors.campaignName && (
          <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
            {errors.campaignName.message}
          </p>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">
          <span>{t.savedTemplates}</span>
          <InfoIcon
            onMouseEnter={(e) => showTooltip(e, t.templateUrlHint)}
            onMouseLeave={hideTooltip}
          />
        </label>
        <div className="templates-dropdown-wrapper">
          <input
            id="savedTemplates"
            type="text"
            readOnly
            className="form-input templates-dropdown-input"
            placeholder={t.selectTemplate}
            onClick={() => setShowTemplatesDropdown(!showTemplatesDropdown)}
            value={selectedTemplateName}
          />
          <svg 
            className="dropdown-arrow"
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ transform: showTemplatesDropdown ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {showTemplatesDropdown && (
            <div className="templates-dropdown">
              <div
                className="template-dropdown-item"
                onClick={handleClearTemplate}
              >
                <span className="template-item-name">{t.noTemplate}</span>
              </div>
              {savedTemplates.length > 0 && savedTemplates.map((template) => (
                <div
                  key={template.id}
                  className="template-dropdown-item"
                  onClick={() => handleSelectTemplate(template)}
                >
                  <span className="template-item-name">{template.name}</span>
                  <div className="template-item-actions">
                    <button
                      type="button"
                      className="template-view-btn"
                      onClick={(e) => handleViewTemplate(template, e)}
                      title={t.viewTemplate}
                    >
                      <EyeOutlined />
                    </button>
                    <button
                      type="button"
                      className="template-edit-btn"
                      onClick={(e) => handleEditTemplate(template, e)}
                      title={t.editTemplate}
                    >
                      <EditOutlined />
                    </button>
                    <Popconfirm
                      title={t.deleteTemplateTitle}
                      description={t.deleteTemplateMessage}
                      onConfirm={(e) => {
                        e?.stopPropagation()
                        e?.preventDefault()
                        
                        const templateToDelete = savedTemplates.find(t => t.id === template.id)
                        if (templateToDelete) {
                          const deletedTemplate = templateToDelete
                          const templates = savedTemplates.filter(t => t.id !== template.id)
                          localStorage.setItem('campaignTemplates', JSON.stringify(templates))
                          setSavedTemplates(templates)
                          
                          // Если удаляемый шаблон был выбран, очищаем выбор
                          if (selectedTemplateName === deletedTemplate.name) {
                            setSelectedTemplateName('')
                            setValue('description', '')
                          }
                        }
                      }}
                      onCancel={(e) => {
                        e?.stopPropagation()
                      }}
                      okText={t.yes}
                      cancelText={t.no}
                      placement="top"
                      overlayClassName="delete-template-popconfirm"
                      getPopupContainer={() => document.body}
                    >
                      <button
                        type="button"
                        className="template-delete-btn"
                        onClick={(e) => e.stopPropagation()}
                        title={t.deleteTemplate}
                      >
                        ×
                      </button>
                    </Popconfirm>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showDescriptionField && (
        <>
          <div className="form-group">
            <label htmlFor="templateName" className="form-label">
              {t.templateName} <span className="required">*</span>
            </label>
            <input
              id="templateName"
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="form-input"
              placeholder={t.templateNamePlaceholder}
            />
          </div>
          <div className="form-group description-field-wrapper">
            <label htmlFor="description" className="form-label">
              {t.description} <span className="required">*</span>
            </label>
            <div className="description-textarea-wrapper">
              <textarea
                id="description"
                ref={descriptionTextareaRef}
                {...register('description', { required: t.descriptionRequired })}
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                placeholder={t.description}
                rows={4}
              />
              <button
                type="button"
                className="save-template-icon-btn"
                onClick={handleSaveTemplate}
                title={t.saveTemplate}
              >
                <SaveOutlined />
              </button>
            </div>
            {errors.description && (
              <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
                {errors.description.message}
              </p>
            )}
            {saveTemplateError && (
              <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
                {saveTemplateError}
              </p>
            )}
          </div>
        </>
      )}

      {!showDescriptionField && (
        <div className="form-group">
          <button
            type="button"
            className="create-template-button"
            onClick={handleCreateTemplate}
          >
            {t.createTemplate}
          </button>
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            {t.startDate} <span className="required">*</span>
          </label>
          <DatePicker
            id="startDate"
            selected={startDate}
            onChange={handleStartDateChange}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            minDate={new Date()}
            dateFormat="dd.MM.yyyy"
            placeholderText={t.startDate}
            className={`form-input date-picker ${errors.startDate ? 'error' : ''}`}
            wrapperClassName="date-picker-wrapper"
            portalId="portal-root"
            popperClassName="campaign-date-popper"
          />
          {errors.startDate && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.startDate.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            {t.endDate} <span className="required">*</span>
          </label>
          <DatePicker
            id="endDate"
            selected={endDate}
            onChange={handleEndDateChange}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate || new Date()}
            dateFormat="dd.MM.yyyy"
            placeholderText={t.endDate}
            className={`form-input date-picker ${errors.endDate ? 'error' : ''}`}
            wrapperClassName="date-picker-wrapper"
            portalId="portal-root"
            popperClassName="campaign-date-popper"
          />
          {errors.endDate && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.endDate.message}
            </p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="budget" className="form-label">
            {t.budget} <span className="required">*</span>
          </label>
          <input
            id="budget"
            type="text"
            {...register('budget', {
              required: t.budgetRequired,
              pattern: {
                value: /^[0-9]+([.,][0-9]+)?$/,
                message: t.budgetPattern,
              },
              validate: (value) => {
                const numValue = parseFloat(value.replace(',', '.'))
                if (isNaN(numValue)) return t.budgetNumber
                if (numValue <= 0) return t.budgetMin
                return true
              },
            })}
            onChange={(e) => handleNumericInput(e, 'budget')}
            className={`form-input ${errors.budget ? 'error' : ''}`}
            placeholder="0.00"
          />
          {errors.budget && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.budget.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="commission" className="form-label">
            {t.commission} <span className="required">*</span>
          </label>
          <input
            id="commission"
            type="text"
            {...register('commission', {
              required: t.commissionRequired,
              pattern: {
                value: /^[0-9]+([.,][0-9]+)?$/,
                message: t.commissionPattern,
              },
              validate: (value) => {
                const numValue = parseFloat(value.replace(',', '.'))
                if (isNaN(numValue)) return t.commissionNumber
                if (numValue < 0) return t.commissionMin
                if (numValue > 100) return t.commissionMax
                return true
              },
            })}
            onChange={(e) => handleNumericInput(e, 'commission')}
            className={`form-input ${errors.commission ? 'error' : ''}`}
            placeholder="0.00"
          />
          {errors.commission && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.commission.message}
            </p>
          )}
        </div>
      </div>

      {products.length > 0 && (
        <div className="form-group">
          <label className="form-label">
            <span>{t.productsInfo}</span>
            <span className="required">*</span>
          </label>
          <div className="products-selection">
            <div className="select-all-wrapper">
              <label className="select-all-checkbox-label">
                <input
                  type="checkbox"
                  checked={allProductsSelected}
                  onChange={(e) => handleToggleAllProducts(e.target.checked)}
                  className="select-all-checkbox"
                />
                <span>{t.selectAll}</span>
              </label>
              <div className="products-counter">
                <span className="counter-text">
                  {t.selectedProducts}: <span className="counter-value">{selectedProducts.length}</span> / <span className="counter-total">{products.length}</span>
                </span>
              </div>
            </div>
            {products.map((product, index) => (
              <div key={product.id} className="product-item">
                <input
                  type="checkbox"
                  id={`product-${product.id}-${index}`}
                  checked={selectedProducts.includes(product.id)}
                  onChange={(e) => {
                    e.stopPropagation()
                    handleToggleProduct(product.id)
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="product-checkbox"
                />
                <div className="product-label">
                  <div className="product-content">
                    <div className="product-image-carousel-container">
                      <div 
                        className="product-main-image-container"
                        onMouseEnter={() => setHoveredProductImage(product.id)}
                        onMouseLeave={() => setHoveredProductImage(null)}
                        onClick={(e) => {
                          e.stopPropagation()
                          setPreviewModalCarouselIndex(0)
                          setProductPreviewModal({
                            images: product.images,
                            title: product.title,
                            currentIndex: 0
                          })
                        }}
                      >
                        <img
                          src={product.images?.[0] || FALLBACK_IMAGE}
                          alt={product.title}
                          className={`product-image-main-carousel ${hoveredProductImage === product.id ? 'darkened' : ''}`}
                          loading="lazy"
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src = FALLBACK_IMAGE
                          }}
                        />
                        {hoveredProductImage === product.id && (
                          <div className="eye-icon-overlay">
                            <EyeOutlined />
                          </div>
                        )}
                      </div>
                      {product.images && product.images.length > 1 && (
                        <div 
                          className="product-thumbnails-carousel"
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                        >
                          {product.images.slice(1).length > 3 && (productCarouselIndex[product.id] || 0) > 0 && (
                            <button
                              type="button"
                              className="carousel-arrow carousel-arrow-left"
                              onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setProductCarouselIndex(prev => ({
                                  ...prev,
                                  [product.id]: Math.max(0, (prev[product.id] || 0) - 1)
                                }))
                                return false
                              }}
                              onMouseDown={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                return false
                              }}
                            >
                              ↑
                            </button>
                          )}
                          <div className="thumbnails-wrapper">
                            {product.images.slice(1).slice(
                              productCarouselIndex[product.id] || 0,
                              (productCarouselIndex[product.id] || 0) + 3
                            ).map((image, imgIndex) => {
                              const actualIndex = (productCarouselIndex[product.id] || 0) + imgIndex + 1
                              return (
                                <img
                                  key={actualIndex}
                                  src={image}
                                  alt={`${product.title} - фото ${actualIndex + 1}`}
                                  className="product-thumbnail-carousel"
                                  loading="lazy"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    const newImages = [...product.images]
                                    newImages[0] = image
                                    newImages[actualIndex] = product.images[0]
                                    const updatedProducts = [...products]
                                    const productIndex = products.findIndex(p => p.id === product.id)
                                    updatedProducts[productIndex] = { ...product, images: newImages }
                                    setProducts(updatedProducts)
                                  }}
                                  onError={(e) => {
                                    e.target.onerror = null
                                    e.target.src = FALLBACK_IMAGE
                                  }}
                                />
                              )
                            })}
                          </div>
                          {product.images.slice(1).length > 3 && (productCarouselIndex[product.id] || 0) < product.images.slice(1).length - 3 && (
                            <button
                              type="button"
                              className="carousel-arrow carousel-arrow-right"
                              onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setProductCarouselIndex(prev => ({
                                  ...prev,
                                  [product.id]: Math.min(
                                    product.images.slice(1).length - 3,
                                    (prev[product.id] || 0) + 1
                                  )
                                }))
                                return false
                              }}
                              onMouseDown={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                return false
                              }}
                            >
                              ↓
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    <label
                      htmlFor={`product-${product.id}-${index}`}
                      className="product-label-clickable"
                    >
                      <div className="product-info">
                        <div className="product-title">{product.title}</div>
                        <div className="product-asin">
                          ASIN:{' '}
                          <a
                            href={`https://www.amazon.com/dp/${product.asin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="asin-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {product.asin}
                          </a>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {selectedProducts.length === 0 && (
            <p className="form-hint" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {t.selectAtLeastOneProduct}
            </p>
          )}
        </div>
      )}

      <div className="submit-button-container">
        <button
          type="submit"
          className={`submit-button ${isFormValid() ? 'active' : 'disabled'}`}
          disabled={!isFormValid()}
        >
          {t.goToNextStep}
        </button>
      </div>

      {previewImage && (
        <div
          className="image-preview"
          style={{
            left: `${previewPosition.x}px`,
            top: `${previewPosition.y}px`,
          }}
          onMouseEnter={() => setPreviewImage(previewImage)}
          onMouseLeave={() => setPreviewImage(null)}
        >
          <img
            src={previewImage}
            alt="Preview"
            className="preview-image"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = FALLBACK_IMAGE
            }}
          />
        </div>
      )}


      {/* Модальное окно просмотра шаблона */}
      {viewTemplateModal && (
        <div className="modal-overlay" onClick={() => setViewTemplateModal(null)}>
          <div className="modal-content view-template-modal" onClick={(e) => e.stopPropagation()}>
            <div className="view-template-header">
              <h3>{t.viewTemplate}</h3>
              <button
                type="button"
                className="view-template-close-button"
                onClick={() => setViewTemplateModal(null)}
              >
                ×
              </button>
            </div>
            <div className="view-template-content">
              <div className="view-template-name">
                <label className="view-template-label">{t.templateName}</label>
                <div className="view-template-name-value">{viewTemplateModal.name}</div>
              </div>
              <div className="view-template-description">
                <label className="view-template-label">{t.description}</label>
                <div className="view-template-description-value">{viewTemplateModal.description}</div>
              </div>
            </div>
            <div className="view-template-actions">
              <button
                type="button"
                className="button-secondary"
                onClick={() => setViewTemplateModal(null)}
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно превью товара */}
      {productPreviewModal && (
        <div className="modal-overlay" onClick={() => {
          setProductPreviewModal(null)
          setPreviewModalCarouselIndex(0)
        }}>
          <div className="modal-content product-preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="product-preview-header">
              <h3>{productPreviewModal.title}</h3>
              <button
                type="button"
                className="preview-close-button"
                onClick={() => {
                  setProductPreviewModal(null)
                  setPreviewModalCarouselIndex(0)
                }}
              >
                ×
              </button>
            </div>
            <div className="product-preview-content">
              <div className="preview-main-image">
                <img
                  src={productPreviewModal.images[productPreviewModal.currentIndex]}
                  alt={productPreviewModal.title}
                  className="preview-image-large"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = FALLBACK_IMAGE
                  }}
                />
              </div>
              {productPreviewModal.images.length > 1 && (
                <div className="preview-thumbnails-carousel">
                  {productPreviewModal.images.length > 5 && previewModalCarouselIndex > 0 && (
                    <button
                      type="button"
                      className="preview-carousel-arrow preview-carousel-arrow-left"
                      onClick={(e) => {
                        e.stopPropagation()
                        setPreviewModalCarouselIndex(prev => Math.max(0, prev - 1))
                      }}
                    >
                      ‹
                    </button>
                  )}
                  <div className="preview-thumbnails-wrapper">
                    {productPreviewModal.images.slice(
                      previewModalCarouselIndex,
                      previewModalCarouselIndex + 5
                    ).map((image, index) => {
                      const actualIndex = previewModalCarouselIndex + index
                      return (
                        <img
                          key={actualIndex}
                          src={image}
                          alt={`${productPreviewModal.title} - фото ${actualIndex + 1}`}
                          className={`preview-thumbnail ${productPreviewModal.currentIndex === actualIndex ? 'active' : ''}`}
                          onClick={() => setProductPreviewModal({
                            ...productPreviewModal,
                            currentIndex: actualIndex
                          })}
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src = FALLBACK_IMAGE
                          }}
                        />
                      )
                    })}
                  </div>
                  {productPreviewModal.images.length > 5 && previewModalCarouselIndex < productPreviewModal.images.length - 5 && (
                    <button
                      type="button"
                      className="preview-carousel-arrow preview-carousel-arrow-right"
                      onClick={(e) => {
                        e.stopPropagation()
                        setPreviewModalCarouselIndex(prev => Math.min(
                          productPreviewModal.images.length - 5,
                          prev + 1
                        ))
                      }}
                    >
                      ›
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tooltip */}
      {tooltip.show && (
        <div
          className="tooltip"
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
          }}
        >
          {tooltip.text}
        </div>
      )}
    </form>
    </div>
  )
}

export default CampaignForm
