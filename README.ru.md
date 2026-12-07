<div align="center">

<img src="src-tauri/icons/128x128@2x.png" alt="Cascade" width="76" />

# Cascade
### Файловый менеджер с колонками Миллера в стиле Finder для Linux

<p align="center">
  <img src="docs/media/social-preview.png" alt="Cascade — Файловый менеджер для Linux" width="100%" />
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.zh-CN.md">简体中文</a> · <b>Русский</b>
</p>

<p align="center">
  <b>Быстрый, чистый и удобный настольный файловый менеджер для Linux на базе Tauri v2, Rust и React.</b><br>
  Каскадные колонки без потери контекста, мгновенный Quick Look, фоновая передача больших файлов без зависаний, обзор хранилища и безопасная очистка системы.
</p>

<p align="center">
  <a href="https://github.com/andremporto/cascade-files/releases/latest"><img src="https://img.shields.io/badge/Release-v0.1.1-1F1E1C?style=flat-square" height="22" alt="Release" /></a>
  <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20GNOME%20%7C%20Wayland-4C7BD9?style=flat-square&logo=linux&logoColor=white" height="22" alt="Platform" />
  <img src="https://img.shields.io/badge/Stack-Tauri%20v2%20%2B%20Rust%20%2B%20React-E05A4F?style=flat-square&logo=rust&logoColor=white" height="22" alt="Stack" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2FA86E?style=flat-square" height="22" alt="License" /></a>
</p>

</div>

---

<p align="center">
  <b>Разделы:</b>
  <a href="#preview">🎬 Демонстрация</a> ·
  <a href="#gallery">📸 Галерея</a> ·
  <a href="#features">✨ Возможности</a> ·
  <a href="#installation">📦 Установка</a>
</p>

<a id="preview"></a>
## 🎬 Демонстрация

<p align="center">
  <img src="docs/media/demo.gif" alt="Демонстрация Cascade" width="100%" />
</p>

---

<a id="gallery"></a>
## 📸 Галерея

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/01-miller-columns.png" alt="Колонки Миллера" width="100%" />
      <br /><sub><b>Колонки Миллера, теги и предпросмотр</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/02-storage-overview.png" alt="Обзор хранилища" width="100%" />
      <br /><sub><b>Хранилище</b> — Диаграмма категорий и внешние диски</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/03-system-cleaner.png" alt="Очистка системы" width="100%" />
      <br /><sub><b>Очистка</b> — Безопасное удаление кэша и корзины</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/04-dark-gallery.png" alt="Тёмная тема и галерея" width="100%" />
      <br /><sub><b>Режим галереи и тёмная тема</b></sub>
    </td>
  </tr>
</table>

---

<a id="features"></a>
## ✨ Основные возможности

- **4 режима просмотра:** Значки (`Ctrl+1`), Список (`Ctrl+2`), Колонки Миллера (`Ctrl+3`) и Галерея (`Ctrl+4`).
- **Quick Look (`Пробел`):** Мгновенный встроенный предпросмотр изображений, видео, аудио, PDF, DOCX/ODT, PSD и исходного кода.
- **Теги и цвета папок:** 7 цветных тегов в стиле Finder и индивидуальный цвет для каждой папки.
- **Хранилище и очистка:** Кольцевая диаграмма по 6 категориям, обнаружение USB-накопителей и очистка кэша.
- **Фоновая передача файлов:** Копирование и перемещение большими блоками с карточкой прогресса и кнопкой **Отмена** без зависания интерфейса.
- **Редактируемая адресная строка:** Клик по пустому месту (`Ctrl+L`) или копирование пути в один клик (`Ctrl+Shift+C`).

---

<a id="installation"></a>
## 📦 Установка

Скачайте нужный пакет на странице [**Releases**](https://github.com/andremporto/cascade-files/releases/latest):

```bash
# Debian / Ubuntu / Mint (.deb)
sudo apt install ./Cascade_0.1.1_amd64.deb

# Универсальный Flatpak (.flatpak)
flatpak install --user ./Cascade_0.1.1_x86_64.flatpak && flatpak run com.cascade.files

# Портативный AppImage (.AppImage)
chmod +x ./Cascade_0.1.1_amd64.AppImage && ./Cascade_0.1.1_amd64.AppImage
```

---

<div align="center">
  <sub>© 2026 <strong>Cascade</strong> · Лицензия MIT · <a href="https://andreporto.vercel.app/" target="_blank">André Porto</a></sub>
</div>
