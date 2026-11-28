# Иконки интерфейса

Использовать только Material Icons из локального material-icons.woff2.

Виджет работает внутри Shadow DOM. Одного @font-face в CSS shadow root недостаточно: content.js регистрирует шрифт через FontFace и document.fonts.add(), затем ожидает font.load() перед показом интерфейса. Не удалять эту регистрацию и ожидание.

Добавлять иконки через materialIcon('mic') либо <span class="material-icons" aria-hidden="true">mic</span>. CSS должен явно использовать font-family: 'SkyNet Material Icons' !important, font-feature-settings: 'liga', font-weight: 400 и line-height: 1. Кнопке задавать aria-label; декоративную иконку скрывать от screen reader.

Для кнопок с текстом использовать inline-flex, align-items:center, gap:6px; иконке фиксировать размер 20×20 и flex-shrink:0. Не заменять иконки emoji, символами Unicode или CSS content. При обновлении текста кнопки сохранять элемент иконки либо восстанавливать его через materialIcon().

Проверять фактическое отображение: слова close, mic, send не должны быть видны вместо значков. Проверять загрузку FontFace, а не только синтаксис JavaScript. Сохранять material-icons.woff2 и material-icons.css в web_accessible_resources manifest.json.
