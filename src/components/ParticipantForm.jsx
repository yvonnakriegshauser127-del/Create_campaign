import React, { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { InfoCircleOutlined, EyeOutlined } from '@ant-design/icons'
import { translations, getLanguage } from '../translations'
import LanguageSwitcher from './LanguageSwitcher'
import './ParticipantForm.css'

const createPlaceholderImage = (text) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='100%' height='100%' rx='8' ry='8' fill='#eceffd'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-size='12' fill='#4a56a6'>${text}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const FALLBACK_IMAGE = createPlaceholderImage('No Image')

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

const ParticipantForm = ({ campaignName, products = [] }) => {
  const [language, setLanguage] = useState(getLanguage())
  const t = translations[language] || translations.en

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      campaignName: campaignName || '',
      phone: '',
      email: '',
      storeUrl: '',
      fullName: '',
      deliveryAddress: '',
      selectedProducts: [],
    },
  })

  const [selectedProducts, setSelectedProducts] = useState([])
  const [tooltip, setTooltip] = useState({ show: false, text: '', x: 0, y: 0 })
  const [showClearModal, setShowClearModal] = useState(false)
  const [productCarouselIndex, setProductCarouselIndex] = useState({})
  const [hoveredProductImage, setHoveredProductImage] = useState(null)
  const [productPreviewModal, setProductPreviewModal] = useState(null)
  const [previewModalCarouselIndex, setPreviewModalCarouselIndex] = useState(0)
  const deliveryAddressTextareaRef = useRef(null)

  const watchedValues = watch()

  useEffect(() => {
    setLanguage(getLanguage())
  }, [])

  // Восстанавливаем высоту поля адреса доставки из localStorage
  useEffect(() => {
    const textarea = deliveryAddressTextareaRef.current
    if (!textarea) return

    const savedHeight = localStorage.getItem('participantDeliveryAddressHeight')
    if (savedHeight) {
      // Используем requestAnimationFrame для гарантии, что элемент уже отрендерен
      requestAnimationFrame(() => {
        if (textarea && savedHeight) {
          textarea.style.height = savedHeight
        }
      })
    }
  }, [])

  // Сохраняем высоту поля адреса доставки в localStorage при изменении размера
  useEffect(() => {
    const textarea = deliveryAddressTextareaRef.current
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
          localStorage.setItem('participantDeliveryAddressHeight', styleHeight)
        } else {
          localStorage.setItem('participantDeliveryAddressHeight', currentHeight + 'px')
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
  }, [])

  // Автозаполнение названия кампании
  useEffect(() => {
    if (campaignName) {
      setValue('campaignName', campaignName)
    }
  }, [campaignName, setValue])

  // Моковые данные товаров, если не переданы
  const defaultProducts = [
    {
      asin: 'B0B4ST3LQX',
      title: 'Fortnite Baseball Cap B0B4ST3LQX - Черная бейсболка с разноцветным логотипом',
      images: [...FORTNITE_CAP_IMAGES, 'https://m.media-amazon.com/images/I/61mow7+BmOL._AC_SX569_.jpg', 'https://m.media-amazon.com/images/I/81h5vGeX+bL._AC_SX569_.jpg'],
      sku: 'SKU-B0B4ST3LQX-001',
    },
  ]

  // Обновляем изображения для товара Fortnite Baseball Cap, если он есть в переданных товарах
  const displayProducts = products.length > 0 
    ? products.map(product => {
        if (product.asin === 'B0B4ST3LQX') {
          return {
            ...product,
            images: [...FORTNITE_CAP_IMAGES, 'https://m.media-amazon.com/images/I/61mow7+BmOL._AC_SX569_.jpg', 'https://m.media-amazon.com/images/I/81h5vGeX+bL._AC_SX569_.jpg']
          }
        }
        return product
      })
    : defaultProducts

  const handleProductToggle = (product, event) => {
    if (event) {
      event.stopPropagation()
    }
    setSelectedProducts((prev) => {
      const isSelected = prev.some((p) => p.asin === product.asin)
      if (isSelected) {
        return prev.filter((p) => p.asin !== product.asin)
      } else {
        return [...prev, product]
      }
    })
  }

  const showTooltip = (e, text) => {
    const rect = e.target.getBoundingClientRect()
    const tooltipWidth = 250
    const tooltipHeight = 60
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

  const onSubmit = (data) => {
    const formData = {
      ...data,
      selectedProducts: selectedProducts.map((p) => p.asin),
    }
    console.log('Participant form data:', formData)
      alert(t.formSubmitted)
  }

  const handleClearForm = () => {
    setShowClearModal(true)
  }

  const handleConfirmClear = () => {
    reset({
      campaignName: campaignName || '',
      phone: '',
      email: '',
      storeUrl: '',
      fullName: '',
      deliveryAddress: '',
      selectedProducts: [],
    })
    setSelectedProducts([])
    setShowClearModal(false)
  }

  const handleCancelClear = () => {
    setShowClearModal(false)
  }

  return (
    <div className="participant-form-container">
      <form onSubmit={handleSubmit(onSubmit)} className="participant-form">
        <div className="form-header">
          <h2 className="form-title">{t.participationForm}</h2>
          <div className="language-switcher-container">
            <LanguageSwitcher onLanguageChange={(lang) => setLanguage(lang)} />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="campaignName" className="form-label">
            {t.campaignName}
          </label>
          <input
            id="campaignName"
            type="text"
            {...register('campaignName')}
            className="form-input"
            disabled
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            {t.phoneNumber} <span className="required">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            {...register('phone', {
              required: t.phoneRequired,
              pattern: {
                value: /^[\d\s\-\+\(\)]+$/,
                message: t.phoneInvalid,
              },
            })}
            className={`form-input ${errors.phone ? 'error' : ''}`}
            placeholder="+1 (555) 123-4567"
          />
          {errors.phone && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            {t.email} <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: t.emailRequired,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t.emailInvalid,
              },
            })}
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="example@email.com"
          />
          {errors.email && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="storeUrl" className="form-label">
            {t.storeLink} <span className="required">*</span>
          </label>
          <input
            id="storeUrl"
            type="url"
            {...register('storeUrl', {
              required: t.storeLinkRequired,
              pattern: {
                value: /^https?:\/\/.+/,
                message: t.storeLinkInvalid,
              },
            })}
            className={`form-input ${errors.storeUrl ? 'error' : ''}`}
            placeholder="https://www.amazon.com/shops/your-store"
          />
          {errors.storeUrl && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.storeUrl.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="fullName" className="form-label">
            <span>{t.fullName}</span>
            <span className="required">*</span>
            <InfoIcon
              onMouseEnter={(e) => showTooltip(e, t.deliveryTooltip)}
              onMouseLeave={hideTooltip}
            />
          </label>
          <input
            id="fullName"
            type="text"
            {...register('fullName', {
              required: t.fullNameRequired,
            })}
            className={`form-input ${errors.fullName ? 'error' : ''}`}
            placeholder={t.fullName}
          />
          {errors.fullName && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="deliveryAddress" className="form-label">
            <span>{t.deliveryAddress}</span>
            <span className="required">*</span>
            <InfoIcon
              onMouseEnter={(e) => showTooltip(e, t.deliveryTooltip)}
              onMouseLeave={hideTooltip}
            />
          </label>
          <textarea
            id="deliveryAddress"
            ref={deliveryAddressTextareaRef}
            {...register('deliveryAddress', {
              required: t.deliveryAddressRequired,
            })}
            className={`form-textarea ${errors.deliveryAddress ? 'error' : ''}`}
            placeholder={t.deliveryAddress}
            rows={3}
          />
          {errors.deliveryAddress && (
            <p className="error-message" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
              {errors.deliveryAddress.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">
            <span>{t.productNameField}</span>
            <span className="required">*</span>
            <InfoIcon
              onMouseEnter={(e) => showTooltip(e, t.deliveryTooltip)}
              onMouseLeave={hideTooltip}
            />
          </label>
          <div className="products-selection">
            {displayProducts.map((product, index) => (
              <div key={product.asin + index} className="product-item">
                <input
                  type="checkbox"
                  id={`product-${product.asin}-${index}`}
                  name={`product-${product.asin}-${index}`}
                  value={product.asin}
                  checked={selectedProducts.some((p) => p.asin === product.asin)}
                  onChange={(e) => {
                    e.stopPropagation()
                    handleProductToggle(product, e)
                  }}
                  className="product-checkbox"
                />
                <label
                  htmlFor={`product-${product.asin}-${index}`}
                  className="product-label"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                >
                  <div className="product-content">
                    <div className="product-image-carousel-container">
                      <div 
                        className="product-main-image-container"
                        onMouseEnter={() => setHoveredProductImage(product.asin)}
                        onMouseLeave={() => setHoveredProductImage(null)}
                        onClick={(e) => {
                          e.stopPropagation()
                          setPreviewModalCarouselIndex(0)
                          setProductPreviewModal({
                            images: product.images || [],
                            title: product.title,
                            currentIndex: 0
                          })
                        }}
                      >
                        <img
                          src={product.images?.[0] || FALLBACK_IMAGE}
                          alt={product.title}
                          className={`product-image-main-carousel ${hoveredProductImage === product.asin ? 'darkened' : ''}`}
                          loading="lazy"
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src = FALLBACK_IMAGE
                          }}
                        />
                        {hoveredProductImage === product.asin && (
                          <div className="eye-icon-overlay">
                            <EyeOutlined />
                          </div>
                        )}
                      </div>
                      {product.images && product.images.length > 1 && (
                        <div 
                          className="product-thumbnails-carousel"
                          onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                          }}
                          onMouseDown={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                          }}
                        >
                          {product.images.slice(1).length > 3 && (productCarouselIndex[product.asin] || 0) > 0 && (
                            <button
                              type="button"
                              className="carousel-arrow carousel-arrow-left"
                              onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setProductCarouselIndex(prev => ({
                                  ...prev,
                                  [product.asin]: Math.max(0, (prev[product.asin] || 0) - 1)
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
                              productCarouselIndex[product.asin] || 0,
                              (productCarouselIndex[product.asin] || 0) + 3
                            ).map((image, imgIndex) => {
                              const actualIndex = (productCarouselIndex[product.asin] || 0) + imgIndex + 1
                              return (
                                <img
                                  key={actualIndex}
                                  src={image}
                                  alt={`${product.title} - фото ${actualIndex + 1}`}
                                  className="product-thumbnail-carousel"
                                  loading="lazy"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    // При клике на миниатюру открываем модальное окно с этим изображением
                                    setPreviewModalCarouselIndex(0)
                                    setProductPreviewModal({
                                      images: product.images || [],
                                      title: product.title,
                                      currentIndex: actualIndex
                                    })
                                  }}
                                  onMouseDown={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                  }}
                                  onError={(e) => {
                                    e.target.onerror = null
                                    e.target.src = FALLBACK_IMAGE
                                  }}
                                />
                              )
                            })}
                          </div>
                          {product.images.slice(1).length > 3 && (productCarouselIndex[product.asin] || 0) < product.images.slice(1).length - 3 && (
                            <button
                              type="button"
                              className="carousel-arrow carousel-arrow-right"
                              onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setProductCarouselIndex(prev => ({
                                  ...prev,
                                  [product.asin]: Math.min(
                                    product.images.slice(1).length - 3,
                                    (prev[product.asin] || 0) + 1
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
                </label>
              </div>
            ))}
          </div>
        </div>

        {selectedProducts.length === 0 && (
          <p className="form-hint" style={{ marginTop: '-8px', fontSize: '12px', color: '#e74c3c' }}>
            {t.selectProduct}
          </p>
        )}

        <div className="form-buttons">
          <button
            type="button"
            className="clear-button"
            onClick={handleClearForm}
          >
            {t.clearForm}
          </button>
          <button
            type="submit"
            className={`submit-button ${selectedProducts.length > 0 ? 'active' : 'disabled'}`}
            disabled={selectedProducts.length === 0}
          >
            {t.submit}
          </button>
        </div>
      </form>

      {/* Модальное окно подтверждения очистки формы */}
      {showClearModal && (
        <div className="modal-overlay" onClick={handleCancelClear}>
          <div className="modal-content clear-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{t.clearFormConfirm}</h3>
            <p className="modal-description">
              {t.clearFormMessage}
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="button-secondary"
                onClick={handleCancelClear}
              >
                {t.cancel}
              </button>
              <button
                type="button"
                className="button-danger"
                onClick={handleConfirmClear}
              >
                {t.clearFormConfirm}
              </button>
            </div>
          </div>
        </div>
      )}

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
    </div>
  )
}

export default ParticipantForm

