// Функция для парсинга User Agent
function parseUserAgent(userAgent) {
    const browserInfo = {
        browser: 'Неизвестно',
        version: 'Неизвестно',
        os: 'Неизвестно',
        device: 'Неизвестно'
    };

    // Определение браузера
    if (userAgent.includes('Chrome') && !userAgent.includes('Edge')) {
        browserInfo.browser = 'Google Chrome';
        const match = userAgent.match(/Chrome\/(\d+\.\d+)/);
        if (match) browserInfo.version = match[1];
    } else if (userAgent.includes('Firefox')) {
        browserInfo.browser = 'Mozilla Firefox';
        const match = userAgent.match(/Firefox\/(\d+\.\d+)/);
        if (match) browserInfo.version = match[1];
    } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
        browserInfo.browser = 'Safari';
        const match = userAgent.match(/Version\/(\d+\.\d+)/);
        if (match) browserInfo.version = match[1];
    } else if (userAgent.includes('Edge')) {
        browserInfo.browser = 'Microsoft Edge';
        const match = userAgent.match(/Edge\/(\d+\.\d+)/);
        if (match) browserInfo.version = match[1];
    } else if (userAgent.includes('Opera')) {
        browserInfo.browser = 'Opera';
        const match = userAgent.match(/Opera\/(\d+\.\d+)/);
        if (match) browserInfo.version = match[1];
    }

    // Определение операционной системы
    if (userAgent.includes('Windows NT 10.0')) {
        browserInfo.os = 'Windows 10/11';
    } else if (userAgent.includes('Windows NT 6.3')) {
        browserInfo.os = 'Windows 8.1';
    } else if (userAgent.includes('Windows NT 6.2')) {
        browserInfo.os = 'Windows 8';
    } else if (userAgent.includes('Windows NT 6.1')) {
        browserInfo.os = 'Windows 7';
    } else if (userAgent.includes('Mac OS X')) {
        browserInfo.os = 'macOS';
    } else if (userAgent.includes('Linux')) {
        browserInfo.os = 'Linux';
    } else if (userAgent.includes('Android')) {
        browserInfo.os = 'Android';
    } else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) {
        browserInfo.os = 'iOS';
    }

    // Определение типа устройства
    if (userAgent.includes('Mobile')) {
        browserInfo.device = 'Мобильное устройство';
    } else if (userAgent.includes('Tablet') || userAgent.includes('iPad')) {
        browserInfo.device = 'Планшет';
    } else {
        browserInfo.device = 'Настольный компьютер';
    }

    return browserInfo;
}

// Функция для получения дополнительной информации
function getAdditionalInfo() {
    return {
        language: navigator.language || navigator.userLanguage || 'Неизвестно',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Неизвестно',
        screen: `${screen.width}x${screen.height}`,
        colorDepth: `${screen.colorDepth} бит`,
        touchSupport: 'ontouchstart' in window ? 'Поддерживается' : 'Не поддерживается',
        cookieSupport: navigator.cookieEnabled ? 'Поддерживается' : 'Не поддерживается'
    };
}

// Функция для отображения информации
function displayInfo() {
    const userAgent = navigator.userAgent;
    const browserInfo = parseUserAgent(userAgent);
    const additionalInfo = getAdditionalInfo();

    // Отображение User Agent
    document.getElementById('user-agent').value = userAgent;

    // Отображение информации о браузере
    document.getElementById('browser').textContent = browserInfo.browser;
    document.getElementById('version').textContent = browserInfo.version;
    document.getElementById('os').textContent = browserInfo.os;
    document.getElementById('device').textContent = browserInfo.device;

    // Отображение дополнительной информации
    document.getElementById('language').textContent = additionalInfo.language;
    document.getElementById('timezone').textContent = additionalInfo.timezone;
    document.getElementById('screen').textContent = additionalInfo.screen;
    document.getElementById('color-depth').textContent = additionalInfo.colorDepth;
    document.getElementById('touch-support').textContent = additionalInfo.touchSupport;
    document.getElementById('cookie-support').textContent = additionalInfo.cookieSupport;
    
    // Автоматически сохраняем данные при загрузке страницы
    autoSaveOnLoad();
}

// Функция для копирования User Agent
function copyUserAgent() {
    const userAgentText = document.getElementById('user-agent').value;
    
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(userAgentText).then(() => {
            showNotification('User Agent скопирован в буфер обмена!');
        }).catch(() => {
            fallbackCopyTextToClipboard(userAgentText);
        });
    } else {
        fallbackCopyTextToClipboard(userAgentText);
    }
}

// Резервная функция копирования для старых браузеров
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification('User Agent скопирован в буфер обмена!');
        } else {
            showNotification('Не удалось скопировать User Agent');
        }
    } catch (err) {
        showNotification('Ошибка при копировании User Agent');
    }
    
    document.body.removeChild(textArea);
}

// Функция для показа уведомлений
function showNotification(message) {
    // Удаляем существующие уведомления
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Показываем уведомление
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Скрываем уведомление через 3 секунды
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Функция для обновления информации
function refreshInfo() {
    displayInfo();
    showNotification('Информация обновлена!');
    
    // Автоматически сохраняем данные при обновлении, если автосохранение включено
    if (autoSaveSettings.enabled) {
        autoSaveCurrentData();
    }
}

// Функция для анимации появления элементов
function animateElements() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Настройки автосохранения
let autoSaveSettings = {
    enabled: true, // По умолчанию включено
    format: 'json',
    prefix: 'user-agent',
    timestamp: true,
    cookies: true,
    autoSaveOnNavigation: true, // Автосохранение при переходах
    autoSaveOnLoad: true, // Автосохранение при загрузке
    autoSaveOnUnload: true // Автосохранение при закрытии
};

// Настройки сервера
let serverSettings = {
    enabled: false,
    url: '',
    apiKey: '',
    saveCookies: true,
    saveOnNavigation: true,
    saveOnLoad: true
};

// Переменная для хранения cookies
let currentCookies = [];

// Переменная для отслеживания URL
let currentURL = window.location.href;

// Лог сервера
let serverLog = [];

// Функция для загрузки настроек автосохранения
function loadAutoSaveSettings() {
    const saved = localStorage.getItem('autoSaveSettings');
    if (saved) {
        autoSaveSettings = { ...autoSaveSettings, ...JSON.parse(saved) };
    }
    
    // Применяем настройки к интерфейсу
    document.getElementById('auto-save-enabled').checked = autoSaveSettings.enabled;
    document.getElementById('auto-save-format').value = autoSaveSettings.format;
    document.getElementById('auto-save-prefix').value = autoSaveSettings.prefix;
    document.getElementById('auto-save-timestamp').checked = autoSaveSettings.timestamp;
    document.getElementById('auto-save-cookies').checked = autoSaveSettings.cookies;
    document.getElementById('auto-save-navigation').checked = autoSaveSettings.autoSaveOnNavigation;
    document.getElementById('auto-save-load').checked = autoSaveSettings.autoSaveOnLoad;
    document.getElementById('auto-save-unload').checked = autoSaveSettings.autoSaveOnUnload;
    
    updateAutoSaveStatus();
    updateCookieInfo();
}

// Функция для загрузки настроек сервера
function loadServerSettings() {
    const saved = localStorage.getItem('serverSettings');
    if (saved) {
        serverSettings = { ...serverSettings, ...JSON.parse(saved) };
    }
    
    // Применяем настройки к интерфейсу
    document.getElementById('server-save-enabled').checked = serverSettings.enabled;
    document.getElementById('server-url').value = serverSettings.url;
    document.getElementById('server-api-key').value = serverSettings.apiKey;
    document.getElementById('server-save-cookies').checked = serverSettings.saveCookies;
    document.getElementById('server-save-on-navigation').checked = serverSettings.saveOnNavigation;
    document.getElementById('server-save-on-load').checked = serverSettings.saveOnLoad;
    
    updateServerStatus();
}

// Функция для сохранения настроек автосохранения
function saveAutoSaveSettings() {
    localStorage.setItem('autoSaveSettings', JSON.stringify(autoSaveSettings));
}

// Функция для сохранения настроек сервера
function saveServerSettings() {
    localStorage.setItem('serverSettings', JSON.stringify(serverSettings));
}

// Функция для переключения отправки на сервер
function toggleServerSave() {
    serverSettings.enabled = document.getElementById('server-save-enabled').checked;
    saveServerSettings();
    updateServerStatus();
    
    if (serverSettings.enabled) {
        showNotification('Отправка на сервер включена!');
    } else {
        showNotification('Отправка на сервер отключена');
    }
}

// Функция для обновления статуса сервера
function updateServerStatus() {
    const statusElement = document.getElementById('server-status');
    const icon = statusElement.querySelector('i');
    const text = statusElement.querySelector('span');
    
    if (!serverSettings.enabled) {
        statusElement.className = 'server-status disconnected';
        icon.className = 'fas fa-times-circle';
        text.textContent = 'Сервер отключен';
    } else if (!serverSettings.url) {
        statusElement.className = 'server-status error';
        icon.className = 'fas fa-exclamation-triangle';
        text.textContent = 'URL сервера не указан';
    } else {
        statusElement.className = 'server-status connected';
        icon.className = 'fas fa-check-circle';
        text.textContent = `Подключен к ${serverSettings.url}`;
    }
}

// Функция для отправки данных на сервер
async function sendDataToServer(data = null) {
    if (!serverSettings.enabled || !serverSettings.url) {
        showNotification('Сервер не настроен');
        return false;
    }
    
    try {
        const payload = data || collectAllData();
        
        // Подготавливаем данные для отправки
        const requestData = {
            timestamp: payload.timestamp,
            userAgent: payload.userAgent,
            browser: payload.browser,
            system: payload.system,
            navigator: payload.navigator,
            screen: payload.screen,
            window: payload.window,
            url: window.location.href,
            referrer: document.referrer
        };
        
        // Добавляем cookies если включено
        if (serverSettings.saveCookies && payload.cookies) {
            requestData.cookies = payload.cookies;
        }
        
        const headers = {
            'Content-Type': 'application/json'
        };
        
        // Добавляем API ключ если указан
        if (serverSettings.apiKey) {
            headers['Authorization'] = `Bearer ${serverSettings.apiKey}`;
        }
        
        const response = await fetch(serverSettings.url, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(requestData)
        });
        
        if (response.ok) {
            const result = await response.json();
            addServerLog('success', `Данные успешно отправлены: ${response.status}`);
            showNotification('Данные отправлены на сервер!');
            return true;
        } else {
            addServerLog('error', `Ошибка сервера: ${response.status} ${response.statusText}`);
            showNotification(`Ошибка сервера: ${response.status}`);
            return false;
        }
        
    } catch (error) {
        addServerLog('error', `Ошибка соединения: ${error.message}`);
        showNotification(`Ошибка соединения: ${error.message}`);
        return false;
    }
}

// Функция для тестирования соединения с сервером
async function testServerConnection() {
    if (!serverSettings.url) {
        showNotification('Укажите URL сервера');
        return;
    }
    
    try {
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (serverSettings.apiKey) {
            headers['Authorization'] = `Bearer ${serverSettings.apiKey}`;
        }
        
        const response = await fetch(serverSettings.url, {
            method: 'GET',
            headers: headers
        });
        
        if (response.ok) {
            addServerLog('success', `Соединение успешно: ${response.status}`);
            showNotification('Соединение с сервером установлено!');
        } else {
            addServerLog('error', `Ошибка сервера: ${response.status}`);
            showNotification(`Ошибка сервера: ${response.status}`);
        }
        
    } catch (error) {
        addServerLog('error', `Ошибка соединения: ${error.message}`);
        showNotification(`Ошибка соединения: ${error.message}`);
    }
}

// Функция для добавления записи в лог сервера
function addServerLog(type, message) {
    const timestamp = new Date().toLocaleTimeString();
    serverLog.unshift({
        timestamp: timestamp,
        type: type,
        message: message
    });
    
    // Ограничиваем лог до 50 записей
    if (serverLog.length > 50) {
        serverLog.splice(50);
    }
    
    updateServerLog();
}

// Функция для обновления лога сервера
function updateServerLog() {
    const logContainer = document.getElementById('server-log');
    if (!logContainer) return;
    
    if (serverLog.length === 0) {
        logContainer.innerHTML = '<div class="server-log-item info">Лог пуст</div>';
        return;
    }
    
    logContainer.innerHTML = serverLog.map(log => `
        <div class="server-log-item ${log.type}">
            <strong>[${log.timestamp}]</strong> ${log.message}
        </div>
    `).join('');
}

// Функция для переключения автосохранения
function toggleAutoSave() {
    autoSaveSettings.enabled = document.getElementById('auto-save-enabled').checked;
    saveAutoSaveSettings();
    updateAutoSaveStatus();
    
    if (autoSaveSettings.enabled) {
        showNotification('Автосохранение включено!');
        // Автоматически сохраняем текущие данные
        autoSaveCurrentData();
    } else {
        showNotification('Автосохранение отключено');
    }
}

// Функция для обновления формата автосохранения
function updateAutoSaveFormat() {
    autoSaveSettings.format = document.getElementById('auto-save-format').value;
    saveAutoSaveSettings();
}

// Функция для обновления префикса
function updateAutoSavePrefix() {
    autoSaveSettings.prefix = document.getElementById('auto-save-prefix').value;
    saveAutoSaveSettings();
}

// Функция для обновления статуса автосохранения
function updateAutoSaveStatus() {
    const statusElement = document.getElementById('auto-save-status');
    const icon = statusElement.querySelector('i');
    const text = statusElement.querySelector('span');
    
    if (autoSaveSettings.enabled) {
        statusElement.className = 'auto-save-status enabled';
        icon.className = 'fas fa-check-circle';
        text.textContent = `Автосохранение включено (${autoSaveSettings.format.toUpperCase()})`;
    } else {
        statusElement.className = 'auto-save-status disabled';
        icon.className = 'fas fa-times-circle';
        text.textContent = 'Автосохранение отключено';
    }
}

// Функция для автоматического сохранения текущих данных
function autoSaveCurrentData(silent = false) {
    if (!autoSaveSettings.enabled) return;
    
    const allData = collectAllData();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const prefix = autoSaveSettings.prefix || 'user-agent';
    const timestampSuffix = autoSaveSettings.timestamp ? `-${timestamp}` : '';
    
    let filename, content, mimeType;
    
    switch (autoSaveSettings.format) {
        case 'json':
            filename = `${prefix}${timestampSuffix}.json`;
            content = JSON.stringify(allData, null, 2);
            mimeType = 'application/json';
            break;
        case 'txt':
            filename = `${prefix}${timestampSuffix}.txt`;
            content = generateTXTContent(allData);
            mimeType = 'text/plain';
            break;
        case 'csv':
            filename = `${prefix}${timestampSuffix}.csv`;
            content = generateCSVContent(allData);
            mimeType = 'text/csv';
            break;
        case 'html':
            filename = `${prefix}${timestampSuffix}.html`;
            content = generateHTMLContent(allData);
            mimeType = 'text/html';
            break;
        default:
            return;
    }
    
    downloadFile(content, filename, mimeType);
    
    if (!silent) {
        showNotification(`Автосохранение: ${filename}`);
    }
}

// Функция для автоматического сохранения при переходах
function autoSaveOnNavigation() {
    if (!autoSaveSettings.enabled || !autoSaveSettings.autoSaveOnNavigation) return;
    
    const newURL = window.location.href;
    if (newURL !== currentURL) {
        currentURL = newURL;
        setTimeout(() => {
            autoSaveCurrentData(true); // Тихое сохранение
            // Отправляем на сервер если включено
            if (serverSettings.enabled && serverSettings.saveOnNavigation) {
                sendDataToServer();
            }
        }, 500); // Небольшая задержка для полной загрузки страницы
    }
}

// Функция для автоматического сохранения при загрузке
function autoSaveOnLoad() {
    if (!autoSaveSettings.enabled || !autoSaveSettings.autoSaveOnLoad) return;
    
    setTimeout(() => {
        autoSaveCurrentData(true); // Тихое сохранение
        // Отправляем на сервер если включено
        if (serverSettings.enabled && serverSettings.saveOnLoad) {
            sendDataToServer();
        }
    }, 2000); // Задержка для полной загрузки страницы
}

// Функция для автоматического сохранения перед закрытием
function autoSaveOnUnload() {
    if (!autoSaveSettings.enabled || !autoSaveSettings.autoSaveOnUnload) return;
    
    // Синхронное сохранение перед закрытием
    const allData = collectAllData();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const prefix = autoSaveSettings.prefix || 'user-agent';
    const timestampSuffix = autoSaveSettings.timestamp ? `-${timestamp}` : '';
    
    let filename, content, mimeType;
    
    switch (autoSaveSettings.format) {
        case 'json':
            filename = `${prefix}-unload${timestampSuffix}.json`;
            content = JSON.stringify(allData, null, 2);
            mimeType = 'application/json';
            break;
        case 'txt':
            filename = `${prefix}-unload${timestampSuffix}.txt`;
            content = generateTXTContent(allData);
            mimeType = 'text/plain';
            break;
        case 'csv':
            filename = `${prefix}-unload${timestampSuffix}.csv`;
            content = generateCSVContent(allData);
            mimeType = 'text/csv';
            break;
        case 'html':
            filename = `${prefix}-unload${timestampSuffix}.html`;
            content = generateHTMLContent(allData);
            mimeType = 'text/html';
            break;
        default:
            return;
    }
    
    // Создаем и скачиваем файл синхронно
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Функция для генерации TXT контента
function generateTXTContent(allData) {
    let txtContent = `=== АНАЛИЗ USER AGENT ===\n`;
    txtContent += `Дата и время: ${new Date(allData.timestamp).toLocaleString('ru-RU')}\n\n`;
    
    txtContent += `=== USER AGENT ===\n`;
    txtContent += `${allData.userAgent}\n\n`;
    
    txtContent += `=== БРАУЗЕР ===\n`;
    txtContent += `Название: ${allData.browser.name}\n`;
    txtContent += `Версия: ${allData.browser.version}\n`;
    txtContent += `ОС: ${allData.browser.os}\n`;
    txtContent += `Устройство: ${allData.browser.device}\n\n`;
    
    txtContent += `=== СИСТЕМА ===\n`;
    txtContent += `Язык: ${allData.system.language}\n`;
    txtContent += `Часовой пояс: ${allData.system.timezone}\n`;
    txtContent += `Разрешение экрана: ${allData.system.screen}\n`;
    txtContent += `Цветовая глубина: ${allData.system.colorDepth}\n`;
    txtContent += `Поддержка касаний: ${allData.system.touchSupport}\n`;
    txtContent += `Поддержка cookies: ${allData.system.cookieSupport}\n\n`;
    
    txtContent += `=== ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ ===\n`;
    txtContent += `Платформа: ${allData.navigator.platform}\n`;
    txtContent += `Производитель: ${allData.navigator.vendor}\n`;
    txtContent += `Приложение: ${allData.navigator.appName}\n`;
    txtContent += `Версия приложения: ${allData.navigator.appVersion}\n`;
    txtContent += `Онлайн: ${allData.navigator.onLine ? 'Да' : 'Нет'}\n`;
    txtContent += `Do Not Track: ${allData.navigator.doNotTrack || 'Не установлено'}\n`;
    txtContent += `Количество ядер: ${allData.navigator.hardwareConcurrency}\n`;
    txtContent += `Максимум касаний: ${allData.navigator.maxTouchPoints}\n`;
    txtContent += `WebDriver: ${allData.navigator.webdriver ? 'Да' : 'Нет'}\n\n`;
    
    txtContent += `=== ЭКРАН ===\n`;
    txtContent += `Ширина: ${allData.screen.width}px\n`;
    txtContent += `Высота: ${allData.screen.height}px\n`;
    txtContent += `Доступная ширина: ${allData.screen.availWidth}px\n`;
    txtContent += `Доступная высота: ${allData.screen.availHeight}px\n`;
    txtContent += `Глубина цвета: ${allData.screen.colorDepth} бит\n`;
    txtContent += `Глубина пикселей: ${allData.screen.pixelDepth} бит\n`;
    txtContent += `Ориентация: ${allData.screen.orientation}\n\n`;
    
    txtContent += `=== ОКНО ===\n`;
    txtContent += `Внутренняя ширина: ${allData.window.innerWidth}px\n`;
    txtContent += `Внутренняя высота: ${allData.window.innerHeight}px\n`;
    txtContent += `Внешняя ширина: ${allData.window.outerWidth}px\n`;
    txtContent += `Внешняя высота: ${allData.window.outerHeight}px\n`;
    txtContent += `Соотношение пикселей: ${allData.window.devicePixelRatio}\n\n`;
    
    txtContent += `=== ЛОКАЦИЯ ===\n`;
    txtContent += `URL: ${allData.window.location.href}\n`;
    txtContent += `Протокол: ${allData.window.location.protocol}\n`;
    txtContent += `Хост: ${allData.window.location.host}\n`;
    txtContent += `Хостнейм: ${allData.window.location.hostname}\n`;
    txtContent += `Порт: ${allData.window.location.port || 'по умолчанию'}\n`;
    txtContent += `Путь: ${allData.window.location.pathname}\n`;
    txtContent += `Поиск: ${allData.window.location.search || 'нет'}\n`;
    txtContent += `Хеш: ${allData.window.location.hash || 'нет'}\n`;
    
    return txtContent;
}

// Функция для генерации CSV контента
function generateCSVContent(allData) {
    let csvContent = 'Параметр,Значение\n';
    
    csvContent += `Дата и время,"${new Date(allData.timestamp).toLocaleString('ru-RU')}"\n`;
    csvContent += `User Agent,"${allData.userAgent.replace(/"/g, '""')}"\n`;
    csvContent += `Браузер,${allData.browser.name}\n`;
    csvContent += `Версия браузера,${allData.browser.version}\n`;
    csvContent += `ОС,${allData.browser.os}\n`;
    csvContent += `Устройство,${allData.browser.device}\n`;
    csvContent += `Язык,${allData.system.language}\n`;
    csvContent += `Часовой пояс,${allData.system.timezone}\n`;
    csvContent += `Разрешение экрана,${allData.system.screen}\n`;
    csvContent += `Цветовая глубина,${allData.system.colorDepth}\n`;
    csvContent += `Поддержка касаний,${allData.system.touchSupport}\n`;
    csvContent += `Поддержка cookies,${allData.system.cookieSupport}\n`;
    csvContent += `Платформа,${allData.navigator.platform}\n`;
    csvContent += `Производитель,${allData.navigator.vendor}\n`;
    csvContent += `Приложение,${allData.navigator.appName}\n`;
    csvContent += `Версия приложения,${allData.navigator.appVersion}\n`;
    csvContent += `Онлайн,${allData.navigator.onLine ? 'Да' : 'Нет'}\n`;
    csvContent += `Do Not Track,${allData.navigator.doNotTrack || 'Не установлено'}\n`;
    csvContent += `Количество ядер,${allData.navigator.hardwareConcurrency}\n`;
    csvContent += `Максимум касаний,${allData.navigator.maxTouchPoints}\n`;
    csvContent += `WebDriver,${allData.navigator.webdriver ? 'Да' : 'Нет'}\n`;
    csvContent += `Ширина экрана,${allData.screen.width}\n`;
    csvContent += `Высота экрана,${allData.screen.height}\n`;
    csvContent += `Доступная ширина,${allData.screen.availWidth}\n`;
    csvContent += `Доступная высота,${allData.screen.availHeight}\n`;
    csvContent += `Глубина цвета,${allData.screen.colorDepth}\n`;
    csvContent += `Глубина пикселей,${allData.screen.pixelDepth}\n`;
    csvContent += `Ориентация,${allData.screen.orientation}\n`;
    csvContent += `Внутренняя ширина окна,${allData.window.innerWidth}\n`;
    csvContent += `Внутренняя высота окна,${allData.window.innerHeight}\n`;
    csvContent += `Внешняя ширина окна,${allData.window.outerWidth}\n`;
    csvContent += `Внешняя высота окна,${allData.window.outerHeight}\n`;
    csvContent += `Соотношение пикселей,${allData.window.devicePixelRatio}\n`;
    csvContent += `URL,${allData.window.location.href}\n`;
    csvContent += `Протокол,${allData.window.location.protocol}\n`;
    csvContent += `Хост,${allData.window.location.host}\n`;
    csvContent += `Хостнейм,${allData.window.location.hostname}\n`;
    csvContent += `Порт,${allData.window.location.port || 'по умолчанию'}\n`;
    csvContent += `Путь,${allData.window.location.pathname}\n`;
    csvContent += `Поиск,${allData.window.location.search || 'нет'}\n`;
    csvContent += `Хеш,${allData.window.location.hash || 'нет'}\n`;
    
    return csvContent;
}

// Функция для генерации HTML контента
function generateHTMLContent(allData) {
    return `
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Анализ User Agent - ${new Date(allData.timestamp).toLocaleString('ru-RU')}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px; }
        h2 { color: #667eea; margin-top: 30px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; }
        .info-item { padding: 10px; background: #f8f9fa; border-radius: 5px; }
        .info-label { font-weight: bold; color: #555; }
        .user-agent { background: #e9ecef; padding: 15px; border-radius: 5px; font-family: monospace; word-break: break-all; }
        .timestamp { color: #666; font-style: italic; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🤖 Анализ User Agent</h1>
        <p class="timestamp">Создано: ${new Date(allData.timestamp).toLocaleString('ru-RU')}</p>
        
        <h2>📱 User Agent</h2>
        <div class="user-agent">${allData.userAgent}</div>
        
        <h2>🌐 Браузер</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Название:</div>
                <div>${allData.browser.name}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Версия:</div>
                <div>${allData.browser.version}</div>
            </div>
            <div class="info-item">
                <div class="info-label">ОС:</div>
                <div>${allData.browser.os}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Устройство:</div>
                <div>${allData.browser.device}</div>
            </div>
        </div>
        
        <h2>⚙️ Система</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Язык:</div>
                <div>${allData.system.language}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Часовой пояс:</div>
                <div>${allData.system.timezone}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Разрешение экрана:</div>
                <div>${allData.system.screen}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Цветовая глубина:</div>
                <div>${allData.system.colorDepth}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Поддержка касаний:</div>
                <div>${allData.system.touchSupport}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Поддержка cookies:</div>
                <div>${allData.system.cookieSupport}</div>
            </div>
        </div>
        
        <h2>🖥️ Дополнительная информация</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Платформа:</div>
                <div>${allData.navigator.platform}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Производитель:</div>
                <div>${allData.navigator.vendor}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Приложение:</div>
                <div>${allData.navigator.appName}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Версия приложения:</div>
                <div>${allData.navigator.appVersion}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Онлайн:</div>
                <div>${allData.navigator.onLine ? 'Да' : 'Нет'}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Количество ядер:</div>
                <div>${allData.navigator.hardwareConcurrency}</div>
            </div>
        </div>
        
        <h2>📊 Экран и окно</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Ширина экрана:</div>
                <div>${allData.screen.width}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Высота экрана:</div>
                <div>${allData.screen.height}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Внутренняя ширина окна:</div>
                <div>${allData.window.innerWidth}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Внутренняя высота окна:</div>
                <div>${allData.window.innerHeight}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Соотношение пикселей:</div>
                <div>${allData.window.devicePixelRatio}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Ориентация:</div>
                <div>${allData.screen.orientation}</div>
            </div>
        </div>
        
        <h2>🌍 Локация</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">URL:</div>
                <div>${allData.window.location.href}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Протокол:</div>
                <div>${allData.window.location.protocol}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Хост:</div>
                <div>${allData.window.location.host}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Путь:</div>
                <div>${allData.window.location.pathname}</div>
            </div>
        </div>
        
        <footer style="margin-top: 40px; text-align: center; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
            <p>Создано с помощью Пали - инструмента для анализа User Agent</p>
        </footer>
    </div>
</body>
</html>`;
}

// Функция для обновления информации о cookies
function updateCookieInfo() {
    const cookies = getCookies();
    currentCookies = cookies;
    
    // Обновляем статус cookies
    const cookieStatus = document.getElementById('cookie-status');
    const cookieCount = document.getElementById('cookie-count');
    
    if (navigator.cookieEnabled) {
        cookieStatus.textContent = 'Поддерживаются';
        cookieStatus.style.color = '#28a745';
    } else {
        cookieStatus.textContent = 'Не поддерживаются';
        cookieStatus.style.color = '#dc3545';
    }
    
    cookieCount.textContent = cookies.length;
}

// Функция для сохранения cookies
function saveCookies() {
    const cookies = getCookies();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    
    if (cookies.length === 0) {
        showNotification('Cookies не найдены');
        return;
    }
    
    // Сохраняем в localStorage
    const cookieHistory = JSON.parse(localStorage.getItem('cookieHistory') || '[]');
    const cookieData = {
        timestamp: new Date().toISOString(),
        cookies: cookies,
        domain: window.location.hostname,
        url: window.location.href
    };
    
    cookieHistory.unshift(cookieData);
    
    // Ограничиваем историю до 100 записей
    if (cookieHistory.length > 100) {
        cookieHistory.splice(100);
    }
    
    localStorage.setItem('cookieHistory', JSON.stringify(cookieHistory));
    showNotification(`Сохранено ${cookies.length} cookies`);
}

// Функция для просмотра cookies
function viewCookies() {
    const cookies = getCookies();
    const cookieList = document.getElementById('cookie-list');
    
    if (cookies.length === 0) {
        cookieList.innerHTML = '<div class="cookie-empty">Cookies не найдены</div>';
        return;
    }
    
    cookieList.innerHTML = cookies.map((cookie, index) => `
        <div class="cookie-item">
            <div class="cookie-info-details">
                <div class="cookie-name">${cookie.name}</div>
                <div class="cookie-value">${cookie.value}</div>
                <div class="cookie-meta">
                    Домен: ${cookie.domain} | Путь: ${cookie.path} | 
                    Безопасный: ${cookie.secure ? 'Да' : 'Нет'}
                </div>
            </div>
            <div class="cookie-actions-buttons">
                <button class="cookie-btn copy" onclick="copyCookieValue('${cookie.name}', '${cookie.value}')">
                    <i class="fas fa-copy"></i> Копировать
                </button>
                <button class="cookie-btn delete" onclick="deleteCookie('${cookie.name}')">
                    <i class="fas fa-trash"></i> Удалить
                </button>
            </div>
        </div>
    `).join('');
}

// Функция для экспорта cookies
function exportCookies() {
    const cookies = getCookies();
    
    if (cookies.length === 0) {
        showNotification('Cookies не найдены');
        return;
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const cookieData = {
        timestamp: new Date().toISOString(),
        domain: window.location.hostname,
        url: window.location.href,
        cookies: cookies
    };
    
    const content = JSON.stringify(cookieData, null, 2);
    downloadFile(content, `cookies-${timestamp}.json`, 'application/json');
    showNotification(`Экспортировано ${cookies.length} cookies`);
}

// Функция для очистки cookies
function clearCookies() {
    if (confirm('Вы уверены, что хотите очистить все cookies?')) {
        const cookies = getCookies();
        
        cookies.forEach(cookie => {
            document.cookie = `${cookie.name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${cookie.path}; domain=${cookie.domain}`;
        });
        
        updateCookieInfo();
        showNotification(`Удалено ${cookies.length} cookies`);
    }
}

// Функция для копирования значения cookie
function copyCookieValue(name, value) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(() => {
            showNotification(`Значение cookie "${name}" скопировано`);
        }).catch(() => {
            fallbackCopyTextToClipboard(value);
        });
    } else {
        fallbackCopyTextToClipboard(value);
    }
}

// Функция для удаления cookie
function deleteCookie(name) {
    if (confirm(`Удалить cookie "${name}"?`)) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
        updateCookieInfo();
        viewCookies();
        showNotification(`Cookie "${name}" удален`);
    }
}

// Функция для экспорта всей истории
function exportAllHistory() {
    const history = JSON.parse(localStorage.getItem('userAgentHistory') || '[]');
    
    if (history.length === 0) {
        showNotification('История пуста');
        return;
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const content = JSON.stringify(history, null, 2);
    downloadFile(content, `user-agent-history-${timestamp}.json`, 'application/json');
    showNotification(`Экспортирована вся история (${history.length} записей)`);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    displayInfo();
    animateElements();
    loadAutoSaveSettings();
    loadServerSettings();
    
    // Добавляем обработчики для кнопок
    document.querySelector('.btn-primary').addEventListener('click', copyUserAgent);
    document.querySelector('.btn-secondary').addEventListener('click', refreshInfo);
    
    // Добавляем обработчики для автосохранения
    document.getElementById('auto-save-prefix').addEventListener('input', updateAutoSavePrefix);
    document.getElementById('auto-save-timestamp').addEventListener('change', function() {
        autoSaveSettings.timestamp = this.checked;
        saveAutoSaveSettings();
    });
    document.getElementById('auto-save-cookies').addEventListener('change', function() {
        autoSaveSettings.cookies = this.checked;
        saveAutoSaveSettings();
    });
    document.getElementById('auto-save-navigation').addEventListener('change', function() {
        autoSaveSettings.autoSaveOnNavigation = this.checked;
        saveAutoSaveSettings();
    });
    document.getElementById('auto-save-load').addEventListener('change', function() {
        autoSaveSettings.autoSaveOnLoad = this.checked;
        saveAutoSaveSettings();
    });
    document.getElementById('auto-save-unload').addEventListener('change', function() {
        autoSaveSettings.autoSaveOnUnload = this.checked;
        saveAutoSaveSettings();
    });
    
    // Добавляем обработчики для сервера
    document.getElementById('server-url').addEventListener('input', function() {
        serverSettings.url = this.value;
        saveServerSettings();
        updateServerStatus();
    });
    document.getElementById('server-api-key').addEventListener('input', function() {
        serverSettings.apiKey = this.value;
        saveServerSettings();
    });
    document.getElementById('server-save-cookies').addEventListener('change', function() {
        serverSettings.saveCookies = this.checked;
        saveServerSettings();
    });
    document.getElementById('server-save-on-navigation').addEventListener('change', function() {
        serverSettings.saveOnNavigation = this.checked;
        saveServerSettings();
    });
    document.getElementById('server-save-on-load').addEventListener('change', function() {
        serverSettings.saveOnLoad = this.checked;
        saveServerSettings();
    });
    
    // Настраиваем автоматическое сохранение
    setupAutoSave();
});

// Функция для настройки автоматического сохранения
function setupAutoSave() {
    // Отслеживание изменений URL (для SPA)
    let lastURL = window.location.href;
    setInterval(() => {
        if (window.location.href !== lastURL) {
            lastURL = window.location.href;
            autoSaveOnNavigation();
        }
    }, 1000);
    
    // Отслеживание изменений в истории браузера
    window.addEventListener('popstate', function() {
        autoSaveOnNavigation();
    });
    
    // Отслеживание изменений размера окна
    window.addEventListener('resize', function() {
        if (autoSaveSettings.enabled) {
            setTimeout(() => {
                autoSaveCurrentData(true);
            }, 1000);
        }
    });
    
    // Отслеживание изменений ориентации экрана
    window.addEventListener('orientationchange', function() {
        if (autoSaveSettings.enabled) {
            setTimeout(() => {
                autoSaveCurrentData(true);
            }, 1000);
        }
    });
    
    // Сохранение перед закрытием страницы
    window.addEventListener('beforeunload', function() {
        autoSaveOnUnload();
    });
    
    // Сохранение при потере фокуса
    window.addEventListener('blur', function() {
        if (autoSaveSettings.enabled) {
            autoSaveCurrentData(true);
        }
    });
    
    // Сохранение при возвращении фокуса
    window.addEventListener('focus', function() {
        if (autoSaveSettings.enabled) {
            setTimeout(() => {
                autoSaveCurrentData(true);
            }, 500);
        }
    });
}

// Обработчик изменения размера окна
window.addEventListener('resize', function() {
    // Обновляем информацию о разрешении экрана
    const screenInfo = `${screen.width}x${screen.height}`;
    document.getElementById('screen').textContent = screenInfo;
});

// Функция для получения cookies
function getCookies() {
    const cookies = document.cookie.split(';').map(cookie => {
        const [name, value] = cookie.trim().split('=');
        return {
            name: name || '',
            value: value || '',
            domain: window.location.hostname,
            path: window.location.pathname,
            secure: window.location.protocol === 'https:',
            httpOnly: false, // Не можем определить из JavaScript
            sameSite: 'Lax' // По умолчанию
        };
    }).filter(cookie => cookie.name);
    
    return cookies;
}

// Функция для сбора всех данных
function collectAllData() {
    const userAgent = navigator.userAgent;
    const browserInfo = parseUserAgent(userAgent);
    const additionalInfo = getAdditionalInfo();
    const cookies = getCookies();
    
    const data = {
        timestamp: new Date().toISOString(),
        userAgent: userAgent,
        browser: {
            name: browserInfo.browser,
            version: browserInfo.version,
            os: browserInfo.os,
            device: browserInfo.device
        },
        system: {
            language: additionalInfo.language,
            timezone: additionalInfo.timezone,
            screen: additionalInfo.screen,
            colorDepth: additionalInfo.colorDepth,
            touchSupport: additionalInfo.touchSupport,
            cookieSupport: additionalInfo.cookieSupport
        },
        navigator: {
            platform: navigator.platform,
            vendor: navigator.vendor,
            vendorSub: navigator.vendorSub,
            product: navigator.product,
            productSub: navigator.productSub,
            appName: navigator.appName,
            appVersion: navigator.appVersion,
            appCodeName: navigator.appCodeName,
            userAgent: navigator.userAgent,
            language: navigator.language,
            languages: navigator.languages,
            cookieEnabled: navigator.cookieEnabled,
            onLine: navigator.onLine,
            doNotTrack: navigator.doNotTrack,
            hardwareConcurrency: navigator.hardwareConcurrency,
            maxTouchPoints: navigator.maxTouchPoints,
            webdriver: navigator.webdriver
        },
        screen: {
            width: screen.width,
            height: screen.height,
            availWidth: screen.availWidth,
            availHeight: screen.availHeight,
            colorDepth: screen.colorDepth,
            pixelDepth: screen.pixelDepth,
            orientation: screen.orientation ? screen.orientation.type : 'unknown'
        },
        window: {
            innerWidth: window.innerWidth,
            innerHeight: window.innerHeight,
            outerWidth: window.outerWidth,
            outerHeight: window.outerHeight,
            devicePixelRatio: window.devicePixelRatio,
            location: {
                href: window.location.href,
                protocol: window.location.protocol,
                host: window.location.host,
                hostname: window.location.hostname,
                port: window.location.port,
                pathname: window.location.pathname,
                search: window.location.search,
                hash: window.location.hash
            }
        }
    };
    
    // Добавляем cookies если они включены в настройках
    if (autoSaveSettings.cookies && cookies.length > 0) {
        data.cookies = cookies;
    }
    
    return data;
}

// Функция для сохранения всех данных
function saveAllData() {
    const allData = collectAllData();
    
    // Сохраняем в localStorage
    const history = JSON.parse(localStorage.getItem('userAgentHistory') || '[]');
    history.unshift(allData);
    
    // Ограничиваем историю до 50 записей
    if (history.length > 50) {
        history.splice(50);
    }
    
    localStorage.setItem('userAgentHistory', JSON.stringify(history));
    showNotification('Все данные сохранены в локальном хранилище!');
}

// Функция экспорта в JSON
function exportAsJSON() {
    const allData = collectAllData();
    const jsonString = JSON.stringify(allData, null, 2);
    downloadFile(jsonString, 'user-agent-data.json', 'application/json');
    showNotification('Данные экспортированы в JSON!');
}

// Функция экспорта в TXT
function exportAsTXT() {
    const allData = collectAllData();
    let txtContent = `=== АНАЛИЗ USER AGENT ===\n`;
    txtContent += `Дата и время: ${new Date(allData.timestamp).toLocaleString('ru-RU')}\n\n`;
    
    txtContent += `=== USER AGENT ===\n`;
    txtContent += `${allData.userAgent}\n\n`;
    
    txtContent += `=== БРАУЗЕР ===\n`;
    txtContent += `Название: ${allData.browser.name}\n`;
    txtContent += `Версия: ${allData.browser.version}\n`;
    txtContent += `ОС: ${allData.browser.os}\n`;
    txtContent += `Устройство: ${allData.browser.device}\n\n`;
    
    txtContent += `=== СИСТЕМА ===\n`;
    txtContent += `Язык: ${allData.system.language}\n`;
    txtContent += `Часовой пояс: ${allData.system.timezone}\n`;
    txtContent += `Разрешение экрана: ${allData.system.screen}\n`;
    txtContent += `Цветовая глубина: ${allData.system.colorDepth}\n`;
    txtContent += `Поддержка касаний: ${allData.system.touchSupport}\n`;
    txtContent += `Поддержка cookies: ${allData.system.cookieSupport}\n\n`;
    
    txtContent += `=== ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ ===\n`;
    txtContent += `Платформа: ${allData.navigator.platform}\n`;
    txtContent += `Производитель: ${allData.navigator.vendor}\n`;
    txtContent += `Приложение: ${allData.navigator.appName}\n`;
    txtContent += `Версия приложения: ${allData.navigator.appVersion}\n`;
    txtContent += `Онлайн: ${allData.navigator.onLine ? 'Да' : 'Нет'}\n`;
    txtContent += `Do Not Track: ${allData.navigator.doNotTrack || 'Не установлено'}\n`;
    txtContent += `Количество ядер: ${allData.navigator.hardwareConcurrency}\n`;
    txtContent += `Максимум касаний: ${allData.navigator.maxTouchPoints}\n`;
    txtContent += `WebDriver: ${allData.navigator.webdriver ? 'Да' : 'Нет'}\n\n`;
    
    txtContent += `=== ЭКРАН ===\n`;
    txtContent += `Ширина: ${allData.screen.width}px\n`;
    txtContent += `Высота: ${allData.screen.height}px\n`;
    txtContent += `Доступная ширина: ${allData.screen.availWidth}px\n`;
    txtContent += `Доступная высота: ${allData.screen.availHeight}px\n`;
    txtContent += `Глубина цвета: ${allData.screen.colorDepth} бит\n`;
    txtContent += `Глубина пикселей: ${allData.screen.pixelDepth} бит\n`;
    txtContent += `Ориентация: ${allData.screen.orientation}\n\n`;
    
    txtContent += `=== ОКНО ===\n`;
    txtContent += `Внутренняя ширина: ${allData.window.innerWidth}px\n`;
    txtContent += `Внутренняя высота: ${allData.window.innerHeight}px\n`;
    txtContent += `Внешняя ширина: ${allData.window.outerWidth}px\n`;
    txtContent += `Внешняя высота: ${allData.window.outerHeight}px\n`;
    txtContent += `Соотношение пикселей: ${allData.window.devicePixelRatio}\n\n`;
    
    txtContent += `=== ЛОКАЦИЯ ===\n`;
    txtContent += `URL: ${allData.window.location.href}\n`;
    txtContent += `Протокол: ${allData.window.location.protocol}\n`;
    txtContent += `Хост: ${allData.window.location.host}\n`;
    txtContent += `Хостнейм: ${allData.window.location.hostname}\n`;
    txtContent += `Порт: ${allData.window.location.port || 'по умолчанию'}\n`;
    txtContent += `Путь: ${allData.window.location.pathname}\n`;
    txtContent += `Поиск: ${allData.window.location.search || 'нет'}\n`;
    txtContent += `Хеш: ${allData.window.location.hash || 'нет'}\n`;
    
    downloadFile(txtContent, 'user-agent-data.txt', 'text/plain');
    showNotification('Данные экспортированы в TXT!');
}

// Функция экспорта в CSV
function exportAsCSV() {
    const allData = collectAllData();
    let csvContent = 'Параметр,Значение\n';
    
    csvContent += `Дата и время,"${new Date(allData.timestamp).toLocaleString('ru-RU')}"\n`;
    csvContent += `User Agent,"${allData.userAgent.replace(/"/g, '""')}"\n`;
    csvContent += `Браузер,${allData.browser.name}\n`;
    csvContent += `Версия браузера,${allData.browser.version}\n`;
    csvContent += `ОС,${allData.browser.os}\n`;
    csvContent += `Устройство,${allData.browser.device}\n`;
    csvContent += `Язык,${allData.system.language}\n`;
    csvContent += `Часовой пояс,${allData.system.timezone}\n`;
    csvContent += `Разрешение экрана,${allData.system.screen}\n`;
    csvContent += `Цветовая глубина,${allData.system.colorDepth}\n`;
    csvContent += `Поддержка касаний,${allData.system.touchSupport}\n`;
    csvContent += `Поддержка cookies,${allData.system.cookieSupport}\n`;
    csvContent += `Платформа,${allData.navigator.platform}\n`;
    csvContent += `Производитель,${allData.navigator.vendor}\n`;
    csvContent += `Приложение,${allData.navigator.appName}\n`;
    csvContent += `Версия приложения,${allData.navigator.appVersion}\n`;
    csvContent += `Онлайн,${allData.navigator.onLine ? 'Да' : 'Нет'}\n`;
    csvContent += `Do Not Track,${allData.navigator.doNotTrack || 'Не установлено'}\n`;
    csvContent += `Количество ядер,${allData.navigator.hardwareConcurrency}\n`;
    csvContent += `Максимум касаний,${allData.navigator.maxTouchPoints}\n`;
    csvContent += `WebDriver,${allData.navigator.webdriver ? 'Да' : 'Нет'}\n`;
    csvContent += `Ширина экрана,${allData.screen.width}\n`;
    csvContent += `Высота экрана,${allData.screen.height}\n`;
    csvContent += `Доступная ширина,${allData.screen.availWidth}\n`;
    csvContent += `Доступная высота,${allData.screen.availHeight}\n`;
    csvContent += `Глубина цвета,${allData.screen.colorDepth}\n`;
    csvContent += `Глубина пикселей,${allData.screen.pixelDepth}\n`;
    csvContent += `Ориентация,${allData.screen.orientation}\n`;
    csvContent += `Внутренняя ширина окна,${allData.window.innerWidth}\n`;
    csvContent += `Внутренняя высота окна,${allData.window.innerHeight}\n`;
    csvContent += `Внешняя ширина окна,${allData.window.outerWidth}\n`;
    csvContent += `Внешняя высота окна,${allData.window.outerHeight}\n`;
    csvContent += `Соотношение пикселей,${allData.window.devicePixelRatio}\n`;
    csvContent += `URL,${allData.window.location.href}\n`;
    csvContent += `Протокол,${allData.window.location.protocol}\n`;
    csvContent += `Хост,${allData.window.location.host}\n`;
    csvContent += `Хостнейм,${allData.window.location.hostname}\n`;
    csvContent += `Порт,${allData.window.location.port || 'по умолчанию'}\n`;
    csvContent += `Путь,${allData.window.location.pathname}\n`;
    csvContent += `Поиск,${allData.window.location.search || 'нет'}\n`;
    csvContent += `Хеш,${allData.window.location.hash || 'нет'}\n`;
    
    downloadFile(csvContent, 'user-agent-data.csv', 'text/csv');
    showNotification('Данные экспортированы в CSV!');
}

// Функция экспорта в HTML
function exportAsHTML() {
    const allData = collectAllData();
    const htmlContent = `
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Анализ User Agent - ${new Date(allData.timestamp).toLocaleString('ru-RU')}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px; }
        h2 { color: #667eea; margin-top: 30px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; }
        .info-item { padding: 10px; background: #f8f9fa; border-radius: 5px; }
        .info-label { font-weight: bold; color: #555; }
        .user-agent { background: #e9ecef; padding: 15px; border-radius: 5px; font-family: monospace; word-break: break-all; }
        .timestamp { color: #666; font-style: italic; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🤖 Анализ User Agent</h1>
        <p class="timestamp">Создано: ${new Date(allData.timestamp).toLocaleString('ru-RU')}</p>
        
        <h2>📱 User Agent</h2>
        <div class="user-agent">${allData.userAgent}</div>
        
        <h2>🌐 Браузер</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Название:</div>
                <div>${allData.browser.name}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Версия:</div>
                <div>${allData.browser.version}</div>
            </div>
            <div class="info-item">
                <div class="info-label">ОС:</div>
                <div>${allData.browser.os}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Устройство:</div>
                <div>${allData.browser.device}</div>
            </div>
        </div>
        
        <h2>⚙️ Система</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Язык:</div>
                <div>${allData.system.language}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Часовой пояс:</div>
                <div>${allData.system.timezone}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Разрешение экрана:</div>
                <div>${allData.system.screen}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Цветовая глубина:</div>
                <div>${allData.system.colorDepth}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Поддержка касаний:</div>
                <div>${allData.system.touchSupport}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Поддержка cookies:</div>
                <div>${allData.system.cookieSupport}</div>
            </div>
        </div>
        
        <h2>🖥️ Дополнительная информация</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Платформа:</div>
                <div>${allData.navigator.platform}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Производитель:</div>
                <div>${allData.navigator.vendor}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Приложение:</div>
                <div>${allData.navigator.appName}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Версия приложения:</div>
                <div>${allData.navigator.appVersion}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Онлайн:</div>
                <div>${allData.navigator.onLine ? 'Да' : 'Нет'}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Количество ядер:</div>
                <div>${allData.navigator.hardwareConcurrency}</div>
            </div>
        </div>
        
        <h2>📊 Экран и окно</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">Ширина экрана:</div>
                <div>${allData.screen.width}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Высота экрана:</div>
                <div>${allData.screen.height}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Внутренняя ширина окна:</div>
                <div>${allData.window.innerWidth}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Внутренняя высота окна:</div>
                <div>${allData.window.innerHeight}px</div>
            </div>
            <div class="info-item">
                <div class="info-label">Соотношение пикселей:</div>
                <div>${allData.window.devicePixelRatio}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Ориентация:</div>
                <div>${allData.screen.orientation}</div>
            </div>
        </div>
        
        <h2>🌍 Локация</h2>
        <div class="info-grid">
            <div class="info-item">
                <div class="info-label">URL:</div>
                <div>${allData.window.location.href}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Протокол:</div>
                <div>${allData.window.location.protocol}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Хост:</div>
                <div>${allData.window.location.host}</div>
            </div>
            <div class="info-item">
                <div class="info-label">Путь:</div>
                <div>${allData.window.location.pathname}</div>
            </div>
        </div>
        
        <footer style="margin-top: 40px; text-align: center; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
            <p>Создано с помощью Пали - инструмента для анализа User Agent</p>
        </footer>
    </div>
</body>
</html>`;
    
    downloadFile(htmlContent, 'user-agent-data.html', 'text/html');
    showNotification('Данные экспортированы в HTML!');
}

// Функция для скачивания файла
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Функция для показа истории
function showHistory() {
    const history = JSON.parse(localStorage.getItem('userAgentHistory') || '[]');
    const historyList = document.getElementById('history-list');
    
    if (history.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">История пуста</p>';
        return;
    }
    
    historyList.innerHTML = history.map((item, index) => `
        <div class="history-item">
            <div class="history-info">
                <div class="history-date">${new Date(item.timestamp).toLocaleString('ru-RU')}</div>
                <div class="history-browser">${item.browser.name} ${item.browser.version} на ${item.browser.os}</div>
            </div>
            <div class="history-actions">
                <button class="history-btn view" onclick="viewHistoryItem(${index})">
                    <i class="fas fa-eye"></i> Просмотр
                </button>
                <button class="history-btn delete" onclick="deleteHistoryItem(${index})">
                    <i class="fas fa-trash"></i> Удалить
                </button>
            </div>
        </div>
    `).join('');
}

// Функция для просмотра элемента истории
function viewHistoryItem(index) {
    const history = JSON.parse(localStorage.getItem('userAgentHistory') || '[]');
    const item = history[index];
    
    if (item) {
        // Обновляем отображение текущими данными из истории
        document.getElementById('user-agent').value = item.userAgent;
        document.getElementById('browser').textContent = item.browser.name;
        document.getElementById('version').textContent = item.browser.version;
        document.getElementById('os').textContent = item.browser.os;
        document.getElementById('device').textContent = item.browser.device;
        document.getElementById('language').textContent = item.system.language;
        document.getElementById('timezone').textContent = item.system.timezone;
        document.getElementById('screen').textContent = item.system.screen;
        document.getElementById('color-depth').textContent = item.system.colorDepth;
        document.getElementById('touch-support').textContent = item.system.touchSupport;
        document.getElementById('cookie-support').textContent = item.system.cookieSupport;
        
        showNotification(`Загружены данные от ${new Date(item.timestamp).toLocaleString('ru-RU')}`);
    }
}

// Функция для удаления элемента истории
function deleteHistoryItem(index) {
    const history = JSON.parse(localStorage.getItem('userAgentHistory') || '[]');
    history.splice(index, 1);
    localStorage.setItem('userAgentHistory', JSON.stringify(history));
    showHistory();
    showNotification('Элемент удален из истории');
}

// Функция для очистки истории
function clearHistory() {
    if (confirm('Вы уверены, что хотите очистить всю историю?')) {
        localStorage.removeItem('userAgentHistory');
        showHistory();
        showNotification('История очищена');
    }
}

// Экспорт функций для глобального использования
window.copyUserAgent = copyUserAgent;
window.refreshInfo = refreshInfo;
window.saveAllData = saveAllData;
window.exportAsJSON = exportAsJSON;
window.exportAsTXT = exportAsTXT;
window.exportAsCSV = exportAsCSV;
window.exportAsHTML = exportAsHTML;
window.showHistory = showHistory;
window.clearHistory = clearHistory;
window.viewHistoryItem = viewHistoryItem;
window.deleteHistoryItem = deleteHistoryItem;
window.toggleAutoSave = toggleAutoSave;
window.updateAutoSaveFormat = updateAutoSaveFormat;
window.exportAllHistory = exportAllHistory;
window.saveCookies = saveCookies;
window.viewCookies = viewCookies;
window.exportCookies = exportCookies;
window.clearCookies = clearCookies;
window.copyCookieValue = copyCookieValue;
window.deleteCookie = deleteCookie;
window.toggleServerSave = toggleServerSave;
window.testServerConnection = testServerConnection;
window.sendDataToServer = sendDataToServer;
