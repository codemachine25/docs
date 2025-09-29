const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON
app.use(express.json());

// Middleware для CORS (разрешаем запросы с любого домена)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Файл для хранения данных
const DATA_FILE = path.join(__dirname, 'user_data.json');

// Функция для загрузки данных из файла
function loadUserData() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
    }
    return [];
}

// Функция для сохранения данных в файл
function saveUserData(data) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Ошибка сохранения данных:', error);
        return false;
    }
}

// API endpoint для сохранения данных пользователя
app.post('/api/save-user-data', (req, res) => {
    try {
        const userData = req.body;
        
        // Добавляем время получения данных на сервере
        userData.serverTimestamp = new Date().toISOString();
        
        // Загружаем существующие данные
        const allData = loadUserData();
        
        // Добавляем новые данные
        allData.push(userData);
        
        // Ограничиваем количество записей (например, 10000)
        if (allData.length > 10000) {
            allData.splice(0, allData.length - 10000);
        }
        
        // Сохраняем данные
        if (saveUserData(allData)) {
            console.log(`✅ Данные пользователя ${userData.userId} сохранены на сервере`);
            res.json({
                success: true,
                message: 'Данные успешно сохранены',
                timestamp: userData.serverTimestamp
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Ошибка сохранения данных'
            });
        }
    } catch (error) {
        console.error('Ошибка обработки запроса:', error);
        res.status(500).json({
            success: false,
            message: 'Внутренняя ошибка сервера'
        });
    }
});

// API endpoint для получения всех данных
app.get('/api/get-all-data', (req, res) => {
    try {
        const allData = loadUserData();
        res.json({
            success: true,
            data: allData,
            count: allData.length
        });
    } catch (error) {
        console.error('Ошибка получения данных:', error);
        res.status(500).json({
            success: false,
            message: 'Ошибка получения данных'
        });
    }
});

// API endpoint для получения статистики
app.get('/api/stats', (req, res) => {
    try {
        const allData = loadUserData();
        
        // Подсчитываем статистику
        const uniqueUsers = [...new Set(allData.map(d => d.userId))];
        const uniqueBrowsers = [...new Set(allData.map(d => d.browser?.name || 'Неизвестно'))];
        const uniqueOS = [...new Set(allData.map(d => d.browser?.os || 'Неизвестно'))];
        
        const stats = {
            totalRecords: allData.length,
            uniqueUsers: uniqueUsers.length,
            uniqueBrowsers: uniqueBrowsers.length,
            uniqueOS: uniqueOS.length,
            lastUpdate: allData.length > 0 ? allData[allData.length - 1].serverTimestamp : null
        };
        
        res.json({
            success: true,
            stats: stats
        });
    } catch (error) {
        console.error('Ошибка получения статистики:', error);
        res.status(500).json({
            success: false,
            message: 'Ошибка получения статистики'
        });
    }
});

// Главная страница
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Пали - Сервер данных</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                    color: #333;
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    padding: 40px;
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                    text-align: center;
                }
                h1 {
                    color: #667eea;
                    margin-bottom: 20px;
                }
                .stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 20px;
                    margin: 30px 0;
                }
                .stat-card {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }
                .stat-number {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #667eea;
                }
                .stat-label {
                    color: #666;
                    margin-top: 5px;
                }
                .btn {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 8px;
                    cursor: pointer;
                    text-decoration: none;
                    display: inline-block;
                    margin: 10px;
                    transition: transform 0.3s ease;
                }
                .btn:hover {
                    transform: translateY(-2px);
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🚀 Пали - Сервер данных</h1>
                <p>Сервер для сохранения данных пользователей работает!</p>
                
                <div class="stats" id="stats">
                    <div class="stat-card">
                        <div class="stat-number" id="total-records">Загрузка...</div>
                        <div class="stat-label">Всего записей</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="unique-users">Загрузка...</div>
                        <div class="stat-label">Уникальных пользователей</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="unique-browsers">Загрузка...</div>
                        <div class="stat-label">Уникальных браузеров</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" id="unique-os">Загрузка...</div>
                        <div class="stat-label">Уникальных ОС</div>
                    </div>
                </div>
                
                <div>
                    <a href="/api/get-all-data" class="btn" target="_blank">📊 Получить все данные (JSON)</a>
                    <a href="/api/stats" class="btn" target="_blank">📈 Статистика</a>
                </div>
                
                <p style="margin-top: 30px; color: #666;">
                    <strong>API Endpoints:</strong><br>
                    POST /api/save-user-data - Сохранение данных пользователя<br>
                    GET /api/get-all-data - Получение всех данных<br>
                    GET /api/stats - Получение статистики
                </p>
            </div>
            
            <script>
                // Загружаем статистику при загрузке страницы
                fetch('/api/stats')
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            document.getElementById('total-records').textContent = data.stats.totalRecords;
                            document.getElementById('unique-users').textContent = data.stats.uniqueUsers;
                            document.getElementById('unique-browsers').textContent = data.stats.uniqueBrowsers;
                            document.getElementById('unique-os').textContent = data.stats.uniqueOS;
                        }
                    })
                    .catch(error => {
                        console.error('Ошибка загрузки статистики:', error);
                        document.getElementById('total-records').textContent = 'Ошибка';
                        document.getElementById('unique-users').textContent = 'Ошибка';
                        document.getElementById('unique-browsers').textContent = 'Ошибка';
                        document.getElementById('unique-os').textContent = 'Ошибка';
                    });
            </script>
        </body>
        </html>
    `);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Сервер Пали запущен на порту ${PORT}`);
    console.log(`📊 Статистика: http://localhost:${PORT}/api/stats`);
    console.log(`📁 Все данные: http://localhost:${PORT}/api/get-all-data`);
    console.log(`🌐 Главная: http://localhost:${PORT}/`);
});

module.exports = app;
