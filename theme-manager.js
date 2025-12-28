// Объект для управления темой приложения
const ThemeManager = {
    // Название ключа в localStorage для сохранения состояния тёмного режима
    DARK_MODE_KEY: 'darkMode',
    
    // Класс который добавляется к body при включении тёмного режима
    DARK_MODE_CLASS: 'dark-mode',

    // Инициализация менеджера темы (должна быть вызвана при загрузке страницы)
    init() {
        console.log('ThemeManager init...');
        
        // Применяем сохраненную тему при загрузке страницы
        this.applyThemeFromStorage();
        
        // Добавляем стили для тёмного режима в документ
        this.injectDarkModeStyles();
        
        // Подключаем обработчик для кнопки переключения темы
        this.attachToggleButton();
        
        // Проверяем системные настройки
        this.checkSystemPreference();
    },

    // Проверяет системные настройки темной темы
    checkSystemPreference() {
        // Если пользователь еще не выбирал тему, используем системную
        if (!localStorage.getItem(this.DARK_MODE_KEY)) {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (prefersDark) {
                this.enableDarkMode();
            }
        }
    },

    // Применяет тёмный режим если он был сохранен в localStorage
    applyThemeFromStorage() {
        console.log('Applying theme from storage...');
        
        // Получаем состояние тёмного режима из localStorage
        const isDarkMode = localStorage.getItem(this.DARK_MODE_KEY) === 'true';
        
        console.log('Dark mode saved state:', isDarkMode);
        
        // Если тёмный режим был включен, добавляем класс к body
        if (isDarkMode) {
            document.body.classList.add(this.DARK_MODE_CLASS);
            console.log('Dark mode class added');
        } else {
            document.body.classList.remove(this.DARK_MODE_CLASS);
            console.log('Dark mode class removed');
        }
        
        // Сразу обновляем иконку
        this.updateToggleIcon();
    },

    // Добавляет CSS стили для тёмного режима в документ
    injectDarkModeStyles() {
        console.log('Injecting dark mode styles...');
        
        // Проверяем не был ли уже добавлен стиль (чтобы избежать дублирования)
        if (document.getElementById('theme-manager-styles')) {
            console.log('Styles already injected');
            return;
        }

        // Создаем элемент style с уникальным ID
        const styleElement = document.createElement('style');
        styleElement.id = 'theme-manager-styles';
        
        // CSS стили для тёмного режима
        styleElement.textContent = `
            /* Основные стили для тёмного режима */
            body.dark-mode {
                background-color: #1a1a1a !important;
                color: #e5e5e5 !important;
            }

            /* Тёмный режим для Tailwind классов */
            body.dark-mode .bg-white {
                background-color: #2a2a2a !important;
                color: #e5e5e5 !important;
            }
            
            body.dark-mode .bg-gray-50 {
                background-color: #1a1a1a !important;
            }
            
            body.dark-mode .text-gray-800 {
                color: #e5e5e5 !important;
            }
            
            body.dark-mode .text-gray-700 {
                color: #d5d5d5 !important;
            }
            
            body.dark-mode .text-gray-600 {
                color: #b5b5b5 !important;
            }
            
            body.dark-mode .text-gray-900 {
                color: #ffffff !important;
            }
            
            body.dark-mode .border-gray-300 {
                border-color: #3a3a3a !important;
            }
            
            body.dark-mode .shadow-lg {
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.8) !important;
            }
            
            body.dark-mode input,
            body.dark-mode textarea {
                background-color: #2a2a2a !important;
                color: #e5e5e5 !important;
                border-color: #3a3a3a !important;
            }
            
            body.dark-mode .bg-gray-800 {
                background-color: #0d0d0d !important;
            }
            
            body.dark-mode .bg-primary {
                background-color: #654321 !important;
            }
            
            body.dark-mode .hover\\:bg-primary-dark:hover {
                background-color: #543210 !important;
            }
            
            body.dark-mode .from-primary\\/5 {
                --tw-gradient-from: rgba(101, 67, 33, 0.1) var(--tw-gradient-from-position) !important;
            }
            
            body.dark-mode .to-primary\\/10 {
                --tw-gradient-to: rgba(101, 67, 33, 0.2) var(--tw-gradient-to-position) !important;
            }
            
            body.dark-mode .bg-gradient-to-r {
                background-image: linear-gradient(to right, var(--tw-gradient-stops)) !important;
            }
            
            /* Улучшения для карточек */
            body.dark-mode .service-card,
            body.dark-mode .review-card,
            body.dark-mode .feature {
                background-color: #2a2a2a !important;
                border-color: #3a3a3a !important;
            }
            
            /* Улучшения для заголовков */
            body.dark-mode h1,
            body.dark-mode h2,
            body.dark-mode h3,
            body.dark-mode h4,
            body.dark-mode h5,
            body.dark-mode h6 {
                color: #e5e5e5 !important;
            }
            
            /* Улучшения для кнопок */
            body.dark-mode .cta-button.secondary {
                border-color: #654321 !important;
                color: #654321 !important;
            }
            
            body.dark-mode .cta-button.secondary:hover {
                background-color: #654321 !important;
                color: #ffffff !important;
            }
            
            /* Специальные стили для изображений-заглушек */
            body.dark-mode .image-placeholder {
                background-color: rgba(42, 42, 42, 0.5) !important;
                border-color: rgba(101, 67, 33, 0.3) !important;
                color: #b5b5b5 !important;
            }
            
            body.dark-mode .image-placeholder i {
                color: #654321 !important;
            }
            
            /* Улучшения для форм */
            body.dark-mode .contact-form input:focus,
            body.dark-mode .contact-form textarea:focus {
                box-shadow: 0 0 0 3px rgba(101, 67, 33, 0.3) !important;
            }
            
            /* Темный режим для страницы входа */
            body.dark-mode .bg-gradient-to-br {
                background-color: #2a2a2a !important;
            }
            
            /* Темный режим для корзины */
            body.dark-mode .cart-item {
                background-color: #2a2a2a !important;
            }
            
            body.dark-mode .bg-success {
                background-color: #059669 !important;
            }
            
            body.dark-mode .bg-success\\/20 {
                background-color: rgba(5, 150, 105, 0.2) !important;
            }
        `;
        
        // Добавляем стили в head документа
        document.head.appendChild(styleElement);
        console.log('Dark mode styles injected');
    },

    // Подключает обработчик к кнопке переключения темы
    attachToggleButton() {
        console.log('Attaching toggle button...');
// Получаем кнопку переключения темы из DOM
        const toggleButton = document.getElementById('darkModeToggle');
        
        console.log('Toggle button found:', !!toggleButton);
        
        // Если кнопка найдена, добавляем обработчик клика
        if (toggleButton) {
            toggleButton.addEventListener('click', () => {
                console.log('Toggle button clicked');
                this.toggleTheme();
            });
            
            // Обновляем иконку при загрузке страницы
            this.updateToggleIcon();
            console.log('Toggle button attached and icon updated');
        } else {
            console.error('Toggle button not found!');
            
            // Создаем кнопку, если её нет
            setTimeout(() => this.createToggleButton(), 100);
        }
    },

    // Создает кнопку если её нет на странице
    createToggleButton() {
        const button = document.createElement('button');
        button.id = 'darkModeToggle';
        button.className = 'absolute top-1/2 right-4 transform -translate-y-1/2 z-50 w-10 h-10 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-dark transition-all duration-300 hover:scale-110 md:right-6';
        button.innerHTML = '<i class="fas fa-moon text-sm"></i>';
        button.title = 'Переключить тему';
        
        // Вставляем кнопку в body или header
        const header = document.querySelector('header');
        if (header) {
            header.style.position = 'relative';
            header.appendChild(button);
        } else {
            document.body.appendChild(button);
        }
        
        // Добавляем обработчик
        button.addEventListener('click', () => this.toggleTheme());
        this.updateToggleIcon();
        
        console.log('Toggle button created');
    },

    // Переключает тёмный режим
    toggleTheme() {
        console.log('Toggling theme...');
        
        // Переключаем класс тёмного режима на body
        const isDarkMode = document.body.classList.toggle(this.DARK_MODE_CLASS);
        
        console.log('Dark mode after toggle:', isDarkMode);
        
        // Сохраняем новое состояние в localStorage
        localStorage.setItem(this.DARK_MODE_KEY, isDarkMode);
        
        // Обновляем иконку кнопки
        this.updateToggleIcon();
        
        // Показываем уведомление (опционально)
        this.showThemeNotification(isDarkMode);
    },

    // Обновляет иконку кнопки переключения темы
    updateToggleIcon() {
        // Получаем кнопку переключения темы из DOM
        const toggleButton = document.getElementById('darkModeToggle');
        
        // Если кнопка найдена
        if (toggleButton) {
            // Проверяем включен ли тёмный режим
            const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
            
            // Устанавливаем иконку в зависимости от состояния
            const icon = isDarkMode ? 
                '<i class="fas fa-sun text-sm"></i>' : 
                '<i class="fas fa-moon text-sm"></i>';
            
            toggleButton.innerHTML = icon;
            toggleButton.title = isDarkMode ? 'Переключить на светлую тему' : 'Переключить на темную тему';
            
            console.log('Icon updated to:', isDarkMode ? 'sun' : 'moon');
        }
    },

    // Показывает уведомление о смене темы
    showThemeNotification(isDarkMode) {
        // Создаем уведомление
        const notification = document.createElement('div');
        notification.className = `fixed top-24 right-6 z-50 p-3 rounded-lg shadow-lg transform transition-all duration-300 animate-slide-up ${
            isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800 border border-gray-200'
};
        
        notification.innerHTML = 
            <div class="flex items-center gap-2">
                <i class="fas fa-${isDarkMode ? 'moon' : 'sun'}"></i>
                <span>${isDarkMode ? 'Темная тема включена' : 'Светлая тема включена'}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Удаляем уведомление через 2 секунды
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 2000);
    },

    // Отключает тёмный режим
    disableDarkMode() {
        document.body.classList.remove(this.DARK_MODE_CLASS);
        localStorage.setItem(this.DARK_MODE_KEY, false);
        this.updateToggleIcon();
        this.showThemeNotification(false);
    },

    // Включает тёмный режим
    enableDarkMode() {
        document.body.classList.add(this.DARK_MODE_CLASS);
        localStorage.setItem(this.DARK_MODE_KEY, true);
        this.updateToggleIcon();
        this.showThemeNotification(true);
    },

    // Проверяет включен ли тёмный режим
    isDarkModeEnabled() {
        return document.body.classList.contains(this.DARK_MODE_CLASS);
    }
};

// Инициализируем ThemeManager при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing ThemeManager...');
    ThemeManager.init();
});

// Также инициализируем при полной загрузке страницы
window.addEventListener('load', () => {
    console.log('Page fully loaded');
    ThemeManager.updateToggleIcon();
});