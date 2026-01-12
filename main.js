const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  // Создаем окно браузера
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    fullscreen: true, // Запуск в полноэкранном режиме
    kiosk: true, // Режим киоска для планшета, предотвращает выход
    autoHideMenuBar: true, // Скрыть меню
    frame: false // Без рамки окна
  });

  // Загружаем index.html
  mainWindow.loadFile('docs/index.html');

  // Открываем DevTools (для разработки, можно убрать в продакшене)
  // mainWindow.webContents.openDevTools();

  // Обработчик закрытия окна
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Предотвращаем выход из полноэкранного режима
  mainWindow.on('leave-full-screen', () => {
    mainWindow.setFullScreen(true);
  });

  // Блокируем горячие клавиши для выхода
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.key === 'F11' || (input.control && input.key === 'r') || (input.alt && input.key === 'F4')) {
      event.preventDefault();
    }
  });
}

// Когда Electron готов
app.whenReady().then(createWindow);

// Выход при закрытии всех окон
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});