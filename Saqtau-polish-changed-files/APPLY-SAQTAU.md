# Saqtau — обновление интерфейса

Только изменённые и новые файлы. База: v1.4.7 / abe5cbd04db9859ceed2133103a02fa46d4ac37b.

## Установка
1. Сохраните свои изменения в Git или сделайте резервную копию.
2. Скопируйте папку front-end из ZIP в корень проекта Saqtau с объединением папок и заменой совпадающих файлов. Не удаляйте существующую папку front-end.
3. Дополнительных зависимостей нет. Если проект уже установлен, npm install повторно не требуется.
4. Локальный запуск из корня: npm run dev.
5. Перед production-сборкой задайте BACKEND_URL в настройках хостинга: действующий HTTPS-адрес backend сайта без /api и завершающего слеша. Для локальной сборки — front-end/.env.local. Без BACKEND_URL production-сборка теперь останавливается с понятной ошибкой вместо скрытой переадресации на localhost.
6. Проверки: npm run lint и npm run build. Затем закоммитьте изменения привычным способом.

## Что изменено
- Единая липкая шапка с полной навигацией. На телефонах — горизонтальная прокрутка ссылок без бургер-меню.
- Более компактный первый экран, пропорциональные изображения устройств, меньше повторяющихся призывов к действию.
- Уменьшены интервалы между секциями, приведены к общей системе размеры текста, карточки и адаптивная сетка.
- Убраны конфликтующие CSS-правила обновлённых блоков. Основные настройки находятся в app/style/design.css.
- Интро один раз за сессию, максимум 3 секунды; есть пропуск и поддержка reduced motion.
- Анимации появления без постоянного отслеживания курсора и тяжёлых эффектов.
- Компактные карточки команды, раскрываемые биографии советников, RU/EN/KK.
- Логотипы клиник, оформление партнёров, различимое отображение полученных и ожидаемых средств, блок призовых $18 000.
- Исправлены нумерация, FAQ о тестировании и устаревшая дата в заключительном блоке.
- Обновлены метаданные; добавлены Open Graph, sitemap и robots.
- Исправлены ошибки ESLint во внутренних ссылках страницы сброса пароля.

## Проверки и ограничения
Production-сборка прошла с тестовым BACKEND_URL. ESLint: 0 ошибок, 2 предупреждения об имеющихся img. Отправка форм в реальный API и визуальная проверка новой версии в браузерах не выполнялись.

В исходном iPhone-main.png написано 60 секунд, в тексте сайта — 20 секунд. Для устранения расхождения нужен актуальный экспорт приложения: замените front-end/public/showcase/iPhone-main.png. Само изображение не изменено.

Статусы партнёрств и суммы не проверялись по независимым документам. Backend и API-контракты не изменены, секреты не включены. Картинки и видео используются из вашего репозитория и повторно в ZIP не входят.

Если после базового коммита вы меняли перечисленные ниже файлы, сравните изменения перед заменой.

## Состав
- front-end/app/globals.css
- front-end/app/layout.jsx
- front-end/app/opengraph-image.jsx
- front-end/app/robots.js
- front-end/app/sitemap.js
- front-end/app/style/design.css
- front-end/app/style/motion.css
- front-end/next.config.mjs
- front-end/src/common/footer/Footer.jsx
- front-end/src/common/header/Header.jsx
- front-end/src/components/VideoIntro/VideoIntro.jsx
- front-end/src/components/sections/DoctorSection/DoctorSection.jsx
- front-end/src/components/sections/FinalCtaSection/FinalCtaSection.jsx
- front-end/src/components/sections/HeroSection/HeroSection.jsx
- front-end/src/components/sections/ProgressSection/ProgressSection.jsx
- front-end/src/components/sections/TeamSection/TeamSection.jsx
- front-end/src/components/sections/TeamSection/teamCopy.js
- front-end/src/feature/password-reset/ResetPasswordForm.jsx
- front-end/src/hooks/useSiteMotion.js
- front-end/src/utils/content.js
- front-end/src/utils/navigation.js
