const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  // Tạo một cửa sổ trình duyệt.
  const win = new BrowserWindow({
    width: 650,
    height: 850,
    minWidth: 400,
    minHeight: 600,
    backgroundColor: '#050505', // Màu nền khớp với theme UI
    autoHideMenuBar: true,      // Ẩn thanh menu bar (File, Edit, View,...)
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  // Tải file main.html của ứng dụng.
  win.loadFile('layout.html')

  // Phóng to toàn màn hình (maximize) nếu chạy trên Windows
  if (process.platform === 'win32') {
    win.maximize()
  }
}

// Khởi tạo app khi Electron đã sẵn sàng
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    // Trên macOS, việc tạo lại cửa sổ khi click vào icon trên dock là bình thường.
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Đóng app khi tất cả cửa sổ bị đóng (trừ macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
