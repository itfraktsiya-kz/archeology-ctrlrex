// Массив для хранения артефактов
let artifacts = [];

// Генератор ID для артефактов
let artifactCounter = 1;

// Текущие выбранные координаты
let selectedCoordinates = null;

// Текущий язык
let currentLang = 'ru';

// Подсвеченные клетки
let highlightedCells = new Set();

// Папка для сохранения фото
const IMAGES_FOLDER = 'images/';

// Переводы для всех языков
const translations = {
    ru: {
        // Общие
        siteTitle: "Цифровой паспорт археологических артефактов",
        siteSubtitle: "Система документирования находок, обнаруженных роботом-археологом",
        footerTitle: "Цифровой паспорт археологических артефактов",
        footerDescription: "Система для документирования находок, обнаруженных роботом на макете раскопок",
        footerNote: "Для демонстрационных целей",
        
        // Навигация
        navHome: "Главная",
        navMap: "Карта раскопок",
        navAdd: "Добавить артефакт",
        navCatalog: "Каталог артефактов",
        
        // Карта
        mapTitle: "Карта раскопок (6x6)",
        mapDescription: "Нажмите на клетку, чтобы привязать артефакт к координатам. Артефакты можно добавлять и без координат.",
        resetHighlights: "Сбросить подсветку",
        clearMap: "Очистить карту",
        foundArtifacts: "Найдено артефактов:",
        withCoordinates: "с координатами:",
        emptyCell: "Пустая клетка",
        newArtifact: "Новый артефакт",
        artifactFound: "Артефакт найден",
        selected: "Выбрано",
        
        // Форма добавления
        addArtifactTitle: "Добавить новый артефакт",
        addArtifactDescription: "Заполните форму для создания цифрового паспорта артефакта. Координаты - необязательное поле.",
        artifactPhoto: "Фото артефакта",
        uploadPhoto: "Перетащите или выберите фото",
        bluetoothHint: "Поддержка Bluetooth (имитация)",
        simulateBluetooth: "Имитация Bluetooth",
        clearPhoto: "Удалить фото",
        fileHint: "Максимальный размер: 5MB. Поддерживаемые форматы: JPG, PNG, WebP",
        artifactName: "Название артефакта",
        artifactNamePlaceholder: "Например: Акбэурская пещера, Бронзовый наконечник",
        artifactType: "Тип артефакта",
        artifactTypePlaceholder: "Выберите тип",
        artifactEpoch: "Эпоха / культура",
        artifactEpochPlaceholder: "Выберите эпоху",
        artifactRegion: "Регион",
        artifactRegionPlaceholder: "Выберите регион",
        artifactCoordinates: "Координаты (необязательно)",
        notSelected: "Не выбрано",
        coordinatesHint: "Перейдите на страницу карты, чтобы выбрать координаты",
        artifactMaterial: "Материал",
        artifactMaterialPlaceholder: "Выберите материал",
        artifactSize: "Размеры",
        artifactSizePlaceholder: "Например: 5x2 см, 15x10 см, Пещера: 6–7 м",
        artifactNote: "Заметка / интересный факт",
        artifactNotePlaceholder: "Дополнительная информация об артефакте, интересные факты, история находки",
        saveArtifact: "Сохранить артефакт",
        simulateRobot: "Симуляция данных с робота",
        clearForm: "Очистить форму",
        testFunction: "Тест функции addArtifact()",
        
        // Каталог
        catalogTitle: "Каталог артефактов",
        catalogDescription: "Все найденные артефакты с полной информацией",
        searchPlaceholder: "Поиск по названию, эпохе, региону, заметкам...",
        filterType: "Тип артефакта",
        allTypes: "Все типы",
        filterEpoch: "Эпоха / культура",
        allEpochs: "Все эпохи",
        filterRegion: "Регион",
        allRegions: "Все регионы",
        filterMaterial: "Материал",
        allMaterials: "Все материалы",
        noArtifactsTitle: "Артефакты не найдены",
        noArtifactsDescription: "Добавьте первый артефакт с помощью формы выше",
        
        // Модальные окна
        viewArtifactTitle: "Просмотр артефакта",
        photoModalTitle: "Фото артефакта",
        
        // Футер
        totalArtifacts: "Всего артефактов:",
        withCoordinatesFooter: "С координатами:",
        filledCells: "Заполнено клеток:",
        totalSaved: "Всего сохранено:",
        artifacts: "артефактов",
        photosSaved: "Фото сохранены в:",
        exportData: "Экспорт данных",
        importData: "Импорт данных",
        
        // Системные сообщения
        artifactSaved: "Артефакт успешно добавлен! ID:",
        artifactWithoutCoords: " (без координат)",
        robotDiscovered: "Робот обнаружил возможный артефакт!",
        coordinatesAssigned: "Координаты:",
        robotNoCoords: "Артефакт без координат (только фото и описание).",
        robotMessage: "Данные заполнены автоматически. Проверьте и сохраните артефакт.",
        cellOccupied: "Клетка уже содержит артефакт",
        fillAllFields: "Пожалуйста, заполните все обязательные поля (кроме координат).",
        fileTooLarge: "Файл слишком большой. Максимальный размер - 5MB.",
        invalidFileType: "Пожалуйста, загрузите изображение в формате JPG, PNG или WebP.",
        noDataExport: "Нет данных для экспорта. Добавьте хотя бы один артефакт.",
        importSuccess: "Успешно импортировано артефактов!",
        importSkipped: "Пропущено артефактов с уже занятыми координатами.",
        invalidFileStructure: "Ошибка: файл должен содержать массив артефактов",
        fileReadError: "Ошибка при чтении файла:",
        highlightsReset: "Подсветка всех клеток сброшена",
        mapCleared: "Карта и все артефакты очищены",
        confirmClear: "Вы уверены, что хотите очистить всю карту? Все артефакты будут удалены.",
        bluetoothConnected: "Подключение к Bluetooth устройству...",
        deviceFound: "Устройство обнаружено",
        photoReceived: "Фото получено",
        photoSaved: "Фото сохранено через Bluetooth!",
        artifactUpdated: "Артефакт обновлен",
        artifactDeleted: "Артефакт удален",
        editButton: "Редактировать",
        deleteButton: "Удалить"
    },
    
    kz: {
        // Общие
        siteTitle: "Археологиялық артефактілердің сандық паспорты",
        siteSubtitle: "Робот-археолог тапқан табылған заттарды құжаттау жүйесі",
        footerTitle: "Археологиялық артефактілердің сандық паспорты",
        footerDescription: "Қазба макетінде робот тапқан заттарды құжаттау жүйесі",
        footerNote: "Демонстрациялық мақсаттар үшін",
        
        // Навигация
        navHome: "Басты бет",
        navMap: "Қазба картасы",
        navAdd: "Артефакті қосу",
        navCatalog: "Артефактілер каталогы",
        
        // Карта
        mapTitle: "Қазба картасы (6x6)",
        mapDescription: "Артефактіні координаттарға байлау үшін ұяшықты басыңыз. Артефактілерді координаттарсыз да қосуға болады.",
        resetHighlights: "Түс белгілерін өшіру",
        clearMap: "Картаны тазалау",
        foundArtifacts: "Табылған артефактілер:",
        withCoordinates: "координатасы бар:",
        emptyCell: "Бос ұяшық",
        newArtifact: "Жаңа артефакті",
        artifactFound: "Артефакті табылды",
        selected: "Таңдалған",
        
        // Форма добавления
        addArtifactTitle: "Жаңа артефакті қосу",
        addArtifactDescription: "Артефактінің сандық паспортын жасау үшін форманы толтырыңыз. Координаттар - міндетті емес өріс.",
        artifactPhoto: "Артефактінің фотосуреті",
        uploadPhoto: "Суретті сүйреп тастаңыз немесе таңдаңыз",
        bluetoothHint: "Bluetooth қолдауы (симуляция)",
        simulateBluetooth: "Bluetooth симуляциясы",
        clearPhoto: "Фотоны жою",
        fileHint: "Максималды өлшем: 5MB. Қолдау көрсетілетін форматтар: JPG, PNG, WebP",
        artifactName: "Артефакті атауы",
        artifactNamePlaceholder: "Мысалы: Ақбәур үңгірі, Қола жебе ұшы",
        artifactType: "Артефакті түрі",
        artifactTypePlaceholder: "Түрін таңдаңыз",
        artifactEpoch: "Дәуір / мәдениет",
        artifactEpochPlaceholder: "Дәуірді таңдаңыз",
        artifactRegion: "Аймақ",
        artifactRegionPlaceholder: "Аймақты таңдаңыз",
        artifactCoordinates: "Координаттар (міндетті емес)",
        notSelected: "Таңдалмаған",
        coordinatesHint: "Координаттарды таңдау үшін карта бетіне өтіңіз",
        artifactMaterial: "Материал",
        artifactMaterialPlaceholder: "Материалды таңдаңыз",
        artifactSize: "Өлшемдер",
        artifactSizePlaceholder: "Мысалы: 5x2 см, 15x10 см, Үңгір: 6–7 м",
        artifactNote: "Ескертпе / қызықты факт",
        artifactNotePlaceholder: "Артефакті туралы қосымша ақпарат, қызықты фактілер, табылу тарихы",
        saveArtifact: "Артефактіні сақтау",
        simulateRobot: "Роботтан деректерді симуляциялау",
        clearForm: "Форманы тазалау",
        testFunction: "addArtifact() функциясын тексеру",
        
        // Каталог
        catalogTitle: "Артефактілер каталогы",
        catalogDescription: "Толық ақпаратпен барлық табылған артефактілер",
        searchPlaceholder: "Атау, дәуір, аймақ, ескертпелер бойынша іздеу...",
        filterType: "Артефакті түрі",
        allTypes: "Барлық түрлер",
        filterEpoch: "Дәуір / мәдениет",
        allEpochs: "Барлық дәуірлер",
        filterRegion: "Аймақ",
        allRegions: "Барлық аймақтар",
        filterMaterial: "Материал",
        allMaterials: "Барлық материалдар",
        noArtifactsTitle: "Артефактілер табылмады",
        noArtifactsDescription: "Жоғарыдағы форма арқылы бірінші артефактіні қосыңыз",
        
        // Модальные окна
        viewArtifactTitle: "Артефактіні қарау",
        photoModalTitle: "Артефактінің фотосуреті",
        
        // Футер
        totalArtifacts: "Барлығы артефактілер:",
        withCoordinatesFooter: "Координатасы бар:",
        filledCells: "Толтырылған ұяшықтар:",
        totalSaved: "Барлығы сақталған:",
        artifacts: "артефакті",
        photosSaved: "Фотосуреттер сақталған:",
        exportData: "Деректерді экспорттау",
        importData: "Деректерді импорттау",
        
        // Системные сообщения
        artifactSaved: "Артефакті сәтті қосылды! ID:",
        artifactWithoutCoords: " (координаттары жоқ)",
        robotDiscovered: "Робот мүмкін болатын артефактіні анықтады!",
        coordinatesAssigned: "Координаттар:",
        robotNoCoords: "Координаттары жоқ артефакті (тек фото және сипаттама).",
        robotMessage: "Деректер автоматты түрде толтырылды. Артефактіні тексеріп, сақтаңыз.",
        cellOccupied: "Ұяшықта артефакті бар",
        fillAllFields: "Барлық міндетті өрістерді толтырыңыз (координаттардан басқа).",
        fileTooLarge: "Файл өте үлкен. Максималды өлшем - 5MB.",
        invalidFileType: "JPG, PNG немесе WebP форматында кескін жүктеңіз.",
        noDataExport: "Экспорттау үшін деректер жоқ. Кем дегенде бір артефакті қосыңыз.",
        importSuccess: "Артефактілер сәтті импортталды!",
        importSkipped: "Координаттары бос емес артефактілер өткізілді.",
        invalidFileStructure: "Қате: файл артефактілер массивін қамтуы керек",
        fileReadError: "Файлды оқу кезіндегі қате:",
        highlightsReset: "Барлық түс белгілері өшірілді",
        mapCleared: "Карта және барлық артефактілер тазаланды",
        confirmClear: "Картаны толығымен тазалағыңыз келетініне сенімдісіз бе? Барлық артефактілер жойылады.",
        bluetoothConnected: "Bluetooth құрылғысына қосылу...",
        deviceFound: "Құрылғы табылды",
        photoReceived: "Фотосурет алынды",
        photoSaved: "Фотосурет Bluetooth арқылы сақталды!",
        artifactUpdated: "Артефакті жаңартылды",
        artifactDeleted: "Артефакті жойылды",
        editButton: "Өңдеу",
        deleteButton: "Жою"
    },
    
    en: {
        // Общие
        siteTitle: "Digital Passport of Archaeological Artifacts",
        siteSubtitle: "System for documenting finds discovered by a robot archaeologist",
        footerTitle: "Digital Passport of Archaeological Artifacts",
        footerDescription: "System for documenting finds discovered by a robot on an excavation mockup",
        footerNote: "For demonstration purposes",
        
        // Навигация
        navHome: "Home",
        navMap: "Excavation Map",
        navAdd: "Add Artifact",
        navCatalog: "Artifacts Catalog",
        
        // Карта
        mapTitle: "Excavation Map (6x6)",
        mapDescription: "Click on a cell to link the artifact to coordinates. Artifacts can be added without coordinates.",
        resetHighlights: "Reset Highlights",
        clearMap: "Clear Map",
        foundArtifacts: "Found artifacts:",
        withCoordinates: "with coordinates:",
        emptyCell: "Empty cell",
        newArtifact: "New artifact",
        artifactFound: "Artifact found",
        selected: "Selected",
        
        // Форма добавления
        addArtifactTitle: "Add New Artifact",
        addArtifactDescription: "Fill out the form to create a digital artifact passport. Coordinates are optional.",
        artifactPhoto: "Artifact Photo",
        uploadPhoto: "Drag & drop or select photo",
        bluetoothHint: "Bluetooth support (simulation)",
        simulateBluetooth: "Simulate Bluetooth",
        clearPhoto: "Delete Photo",
        fileHint: "Maximum size: 5MB. Supported formats: JPG, PNG, WebP",
        artifactName: "Artifact Name",
        artifactNamePlaceholder: "For example: Akbaur Cave, Bronze arrowhead",
        artifactType: "Artifact Type",
        artifactTypePlaceholder: "Select type",
        artifactEpoch: "Epoch / Culture",
        artifactEpochPlaceholder: "Select epoch",
        artifactRegion: "Region",
        artifactRegionPlaceholder: "Select region",
        artifactCoordinates: "Coordinates (optional)",
        notSelected: "Not selected",
        coordinatesHint: "Go to map page to select coordinates",
        artifactMaterial: "Material",
        artifactMaterialPlaceholder: "Select material",
        artifactSize: "Dimensions",
        artifactSizePlaceholder: "For example: 5x2 cm, 15x10 cm, Cave: 6–7 m",
        artifactNote: "Note / Interesting fact",
        artifactNotePlaceholder: "Additional information about the artifact, interesting facts, discovery history",
        saveArtifact: "Save Artifact",
        simulateRobot: "Simulate Robot Data",
        clearForm: "Clear Form",
        testFunction: "Test addArtifact() function",
        
        // Каталог
        catalogTitle: "Artifacts Catalog",
        catalogDescription: "All found artifacts with complete information",
        searchPlaceholder: "Search by name, epoch, region, notes...",
        filterType: "Artifact Type",
        allTypes: "All types",
        filterEpoch: "Epoch / Culture",
        allEpochs: "All epochs",
        filterRegion: "Region",
        allRegions: "All regions",
        filterMaterial: "Material",
        allMaterials: "All materials",
        noArtifactsTitle: "No artifacts found",
        noArtifactsDescription: "Add the first artifact using the form above",
        
        // Модальные окна
        viewArtifactTitle: "View Artifact",
        photoModalTitle: "Artifact Photo",
        
        // Футер
        totalArtifacts: "Total artifacts:",
        withCoordinatesFooter: "With coordinates:",
        filledCells: "Filled cells:",
        totalSaved: "Total saved:",
        artifacts: "artifacts",
        photosSaved: "Photos saved in:",
        exportData: "Export Data",
        importData: "Import Data",
        
        // Системные сообщения
        artifactSaved: "Artifact successfully added! ID:",
        artifactWithoutCoords: " (without coordinates)",
        robotDiscovered: "Robot discovered a possible artifact!",
        coordinatesAssigned: "Coordinates:",
        robotNoCoords: "Artifact without coordinates (only photo and description).",
        robotMessage: "Data filled automatically. Check and save the artifact.",
        cellOccupied: "Cell already contains artifact",
        fillAllFields: "Please fill in all required fields (except coordinates).",
        fileTooLarge: "File is too large. Maximum size - 5MB.",
        invalidFileType: "Please upload an image in JPG, PNG or WebP format.",
        noDataExport: "No data to export. Add at least one artifact.",
        importSuccess: "Successfully imported artifacts!",
        importSkipped: "Artifacts with already occupied coordinates were skipped.",
        invalidFileStructure: "Error: file must contain an array of artifacts",
        fileReadError: "Error reading file:",
        highlightsReset: "All highlights reset",
        mapCleared: "Map and all artifacts cleared",
        confirmClear: "Are you sure you want to clear the entire map? All artifacts will be deleted.",
        bluetoothConnected: "Connecting to Bluetooth device...",
        deviceFound: "Device found",
        photoReceived: "Photo received",
        photoSaved: "Photo saved via Bluetooth!",
        artifactUpdated: "Artifact updated",
        artifactDeleted: "Artifact deleted",
        editButton: "Edit",
        deleteButton: "Delete"
    }
};

// Функция перевода
function t(key) {
    return translations[currentLang][key] || key;
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Загрузка данных из localStorage
    loadFromLocalStorage();
    
    // Инициализация карты раскопок
    initializeMap();
    
    // Инициализация формы
    initializeForm();
    
    // Инициализация фильтров и поиска
    initializeFilters();
    
    // Инициализация навигации
    initializeNavigation();
    
    // Инициализация перевода
    initializeTranslation();
    
    // Инициализация загрузки фото
    initializePhotoUpload();
    
    // Обновление статистики
    updateStatistics();
    
    // Назначение обработчиков событий
    setupEventListeners();
});

// Инициализация перевода
function initializeTranslation() {
    // Загружаем сохраненный язык
    const savedLang = localStorage.getItem('preferredLanguage') || 'ru';
    switchLanguage(savedLang);
    
    // Обработчики для кнопок смены языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            switchLanguage(lang);
        });
    });
}

// Переключение языка
function switchLanguage(lang) {
    currentLang = lang;
    
    // Сохраняем выбор языка
    localStorage.setItem('preferredLanguage', lang);
    
    // Обновляем активную кнопку языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // Обновляем все тексты с data-key
    updateAllTexts();
    
    // Обновляем заголовки
    document.getElementById('site-title').textContent = t('siteTitle');
    document.getElementById('site-subtitle').textContent = t('siteSubtitle');
    document.getElementById('footer-title').textContent = t('footerTitle');
}

// Обновление всех текстов на странице
function updateAllTexts() {
    // Обновляем все элементы с data-key
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.dataset.key;
        const translation = t(key);
        
        if (!translation || translation === key) return;
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            if (element.hasAttribute('placeholder')) {
                element.placeholder = translation;
            }
        } else if (element.classList.contains('lang-text')) {
            element.textContent = translation;
        } else {
            element.textContent = translation;
        }
    });
}

// Инициализация навигации
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const pages = document.querySelectorAll('.page-content');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pageId = this.dataset.page + '-page';
            
            // Удаляем активный класс у всех кнопок и страниц
            navButtons.forEach(btn => btn.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Добавляем активный класс текущей кнопке и странице
            this.classList.add('active');
            document.getElementById(pageId).classList.add('active');
        });
    });
}

// Инициализация карты раскопок
function initializeMap() {
    const mapGrid = document.getElementById('map-grid');
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    
    // Очищаем карту
    mapGrid.innerHTML = '';
    
    // Создание карты 6x6
    rows.forEach(row => {
        // Добавление метки строки
        const rowLabel = document.createElement('div');
        rowLabel.className = 'map-row-label';
        rowLabel.textContent = row;
        mapGrid.appendChild(rowLabel);
        
        // Добавление клеток для этой строки
        for (let col = 1; col <= 6; col++) {
            const cell = document.createElement('div');
            cell.className = 'map-cell empty';
            cell.dataset.coordinate = `${row}${col}`;
            cell.id = `cell-${row}${col}`;
            
            const coordinate = document.createElement('div');
            coordinate.className = 'coordinate';
            coordinate.textContent = `${row}${col}`;
            cell.appendChild(coordinate);
            
            // Обработчик клика по клетке
            cell.addEventListener('click', function() {
                selectCoordinates(`${row}${col}`);
            });
            
            mapGrid.appendChild(cell);
        }
    });
    
    // Обновляем карту с сохраненными артефактами
    artifacts.forEach(artifact => {
        if (artifact.coordinates) {
            updateMapCell(artifact.coordinates);
        }
    });
}

// Выбор координат на карте
function selectCoordinates(coordinates) {
    // Проверяем, не заняты ли уже координаты
    const existingArtifact = artifacts.find(a => a.coordinates === coordinates);
    if (existingArtifact) {
        showNotification(t('cellOccupied') + ` "${existingArtifact.name}".`, 'error');
        return;
    }
    
    // Снимаем выделение с предыдущей клетки
    if (selectedCoordinates) {
        const prevCell = document.getElementById(`cell-${selectedCoordinates}`);
        if (prevCell) {
            const hasArtifact = artifacts.find(a => a.coordinates === selectedCoordinates);
            prevCell.className = hasArtifact ? 'map-cell artifact' : 'map-cell empty';
        }
    }
    
    // Устанавливаем новые координаты
    selectedCoordinates = coordinates;
    
    // Выделяем выбранную клетку
    const cell = document.getElementById(`cell-${coordinates}`);
    if (cell) {
        cell.classList.remove('empty', 'artifact', 'highlighted');
        cell.classList.add('selected');
    }
    
    // Обновляем отображение в форме
    updateCoordinatesDisplay(coordinates);
}

// Обновление отображения выбранных координат
function updateCoordinatesDisplay(coordinates) {
    const coordinatesDisplay = document.getElementById('selected-coordinates');
    const coordinatesInput = document.getElementById('artifact-coordinates');
    
    if (coordinates) {
        coordinatesDisplay.innerHTML = `
            <div class="coordinate-badge">
                <i class="fas fa-map-marker-alt"></i> ${coordinates}
            </div>
        `;
        coordinatesInput.value = coordinates;
    } else {
        coordinatesDisplay.innerHTML = `<span class="no-coordinates">${t('notSelected')}</span>`;
        coordinatesInput.value = '';
    }
}

// Подсветка клетки при добавлении артефакта
function highlightCell(coordinate) {
    const cell = document.getElementById(`cell-${coordinate}`);
    if (!cell) return;
    
    // Добавляем анимацию подсветки
    cell.classList.remove('empty', 'selected', 'artifact');
    cell.classList.add('new-artifact');
    
    // Добавляем в множество подсвеченных клеток
    highlightedCells.add(coordinate);
    
    // Через 2 секунды убираем анимацию, но оставляем как артефакт
    setTimeout(() => {
        cell.classList.remove('new-artifact');
        cell.classList.add('artifact');
    }, 2000);
}

// Сброс подсветки всех клеток
function resetHighlights() {
    highlightedCells.forEach(coord => {
        const cell = document.getElementById(`cell-${coord}`);
        if (cell && cell.classList.contains('highlighted')) {
            cell.classList.remove('highlighted');
            if (!cell.classList.contains('artifact') && !cell.classList.contains('selected')) {
                cell.classList.add('empty');
            }
        }
    });
    highlightedCells.clear();
    showNotification(t('highlightsReset'), 'info');
}

// Очистка всей карты
function clearMap() {
    if (artifacts.length === 0) {
        showNotification(t('mapCleared'), 'info');
        return;
    }
    
    const confirmMessage = currentLang === 'ru' ? 'Вы уверены, что хотите очистить всю карту? Все артефакты будут удалены.' :
                          currentLang === 'en' ? 'Are you sure you want to clear the entire map? All artifacts will be deleted.' :
                          'Картаны толығымен тазалағыңыз келетініне сенімдісіз бе? Барлық артефактілер жойылады.';
    
    if (!confirm(confirmMessage)) {
        return;
    }
    
    // Очищаем массив артефактов
    artifacts = [];
    artifactCounter = 1;
    selectedCoordinates = null;
    highlightedCells.clear();
    
    // Сбрасываем все клетки карты
    document.querySelectorAll('.map-cell').forEach(cell => {
        cell.className = 'map-cell empty';
    });
    
    // Очищаем каталог
    const artifactsList = document.getElementById('artifacts-list');
    const emptyState = document.getElementById('empty-state');
    
    artifactsList.innerHTML = '';
    if (emptyState) {
        emptyState.style.display = 'block';
        artifactsList.appendChild(emptyState);
    }
    
    // Очищаем фильтры
    document.getElementById('filter-type').innerHTML = `<option value="">${t('allTypes')}</option>`;
    document.getElementById('filter-epoch').innerHTML = `<option value="">${t('allEpochs')}</option>`;
    document.getElementById('filter-region').innerHTML = `<option value="">${t('allRegions')}</option>`;
    document.getElementById('filter-material').innerHTML = `<option value="">${t('allMaterials')}</option>`;
    
    // Очищаем localStorage
    localStorage.removeItem('archaeologicalArtifacts');
    localStorage.removeItem('artifactCounter');
    
    // Обновляем статистику
    updateStatistics();
    
    showNotification(t('mapCleared'), 'success');
}

// Загрузка данных из localStorage
function loadFromLocalStorage() {
    const savedArtifacts = localStorage.getItem('archaeologicalArtifacts');
    const savedCounter = localStorage.getItem('artifactCounter');
    
    if (savedArtifacts) {
        try {
            artifacts = JSON.parse(savedArtifacts);
            artifactCounter = savedCounter ? parseInt(savedCounter) : artifacts.length + 1;
            
            // Обновляем опции фильтров
            artifacts.forEach(artifact => {
                updateFilterOptions(artifact);
            });
            
            // Отображаем артефакты
            renderArtifacts();
        } catch (error) {
            console.error('Ошибка при загрузке данных из localStorage:', error);
            artifacts = [];
            artifactCounter = 1;
        }
    }
}

// Сохранение данных в localStorage
function saveToLocalStorage() {
    localStorage.setItem('archaeologicalArtifacts', JSON.stringify(artifacts));
    localStorage.setItem('artifactCounter', artifactCounter.toString());
}

// Инициализация формы
function initializeForm() {
    const form = document.getElementById('artifact-form');
    
    // Обработчик отправки формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addArtifact();
    });
}

// Инициализация загрузки фото
function initializePhotoUpload() {
    const photoArea = document.getElementById('photo-upload-area');
    const fileInput = document.getElementById('artifact-photo');
    
    // Drag & Drop для фото
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        photoArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
        photoArea.addEventListener(eventName, () => {
            photoArea.classList.add('dragover');
        }, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        photoArea.addEventListener(eventName, () => {
            photoArea.classList.remove('dragover');
        }, false);
    });
    
    // Обработка загрузки файла
    photoArea.addEventListener('drop', handleDrop, false);
    fileInput.addEventListener('change', handleFileSelect, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }
    
    function handleFileSelect(e) {
        const files = e.target.files;
        handleFiles(files);
    }
    
    function handleFiles(files) {
        if (files.length === 0) return;
        
        const file = files[0];
        if (!file.type.match('image.*')) {
            showNotification(t('invalidFileType'), 'error');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            showNotification(t('fileTooLarge'), 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            displayPhotoPreview(e.target.result);
            simulateBluetoothUpload(file.name);
        };
        reader.readAsDataURL(file);
    }
    
    // Кнопка имитации Bluetooth
    document.getElementById('bluetooth-simulate').addEventListener('click', function() {
        // Тестовое фото для Bluetooth
        const testPhoto = 'https://images.unsplash.com/photo-1574323347402-f3c8d5d44d54?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
        displayPhotoPreview(testPhoto);
        simulateBluetoothUpload('robot_photo.jpg');
    });
    
    // Кнопка очистки фото
    document.getElementById('clear-photo').addEventListener('click', clearPhotoPreview);
}

// Отображение превью фото
function displayPhotoPreview(dataUrl) {
    const preview = document.getElementById('photo-preview');
    const uploadArea = document.getElementById('photo-upload-area');
    
    preview.innerHTML = `<img src="${dataUrl}" alt="${t('artifactPhoto')}">`;
    preview.style.display = 'block';
    uploadArea.querySelector('.upload-prompt').style.display = 'none';
}

// Очистка превью фото
function clearPhotoPreview() {
    const preview = document.getElementById('photo-preview');
    const uploadArea = document.getElementById('photo-upload-area');
    const fileInput = document.getElementById('artifact-photo');
    
    preview.innerHTML = '';
    preview.style.display = 'none';
    uploadArea.querySelector('.upload-prompt').style.display = 'flex';
    fileInput.value = '';
}

// Имитация Bluetooth загрузки
function simulateBluetoothUpload(filename) {
    const messages = [
        t('bluetoothConnected'),
        `${t('deviceFound')}: 'ArchaeoCamera_v2.0'`,
        `${t('photoReceived')}: "${filename}"...`,
        t('photoSaved')
    ];
    
    let index = 0;
    const interval = setInterval(() => {
        if (index < messages.length) {
            showNotification(messages[index], 'info');
            index++;
        } else {
            clearInterval(interval);
        }
    }, 1000);
}

// Добавление нового артефакта
function addArtifact() {
    const form = document.getElementById('artifact-form');
    const photoInput = document.getElementById('artifact-photo');
    
    // Получаем значения из формы
    const coordinates = selectedCoordinates || '';
    const name = document.getElementById('artifact-name').value.trim();
    const type = document.getElementById('artifact-type').value;
    const epoch = document.getElementById('artifact-epoch').value;
    const region = document.getElementById('artifact-region').value;
    const material = document.getElementById('artifact-material').value;
    const size = document.getElementById('artifact-size').value.trim();
    const note = document.getElementById('artifact-note').value.trim();
    
    // Проверка обязательных полей (кроме координат)
    if (!name || !type || !epoch || !region || !material || !size || !note) {
        showNotification(t('fillAllFields'), 'error');
        return;
    }
    
    // Создаем объект артефакта
    const artifact = {
        id: `KZ-${String(artifactCounter).padStart(3, '0')}`,
        name: name,
        type: type,
        epoch: epoch,
        region: region,
        coordinates: coordinates,
        material: material,
        size: size,
        note: note,
        photo: '',
        dateAdded: new Date().toISOString()
    };
    
    // Обработка фото
    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            // Сохраняем фото как Data URL
            artifact.photo = e.target.result;
            finishAddingArtifact(artifact);
        };
        
        reader.readAsDataURL(photoInput.files[0]);
    } else {
        // Если фото не загружено, используем заглушку
        artifact.photo = 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80';
        finishAddingArtifact(artifact);
    }
}

// Завершение добавления артефакта
function finishAddingArtifact(artifact) {
    // Увеличиваем счетчик
    artifactCounter++;
    
    // Добавляем артефакт в массив
    artifacts.push(artifact);
    
    // Если есть координаты, обновляем карту с анимацией
    if (artifact.coordinates) {
        highlightCell(artifact.coordinates);
    }
    
    // Сбрасываем выбранные координаты
    clearSelectedCoordinates();
    
    // Обновляем опции фильтров
    updateFilterOptions(artifact);
    
    // Отображаем артефакты
    renderArtifacts();
    
    // Сбрасываем форму
    document.getElementById('artifact-form').reset();
    
    // Сбрасываем превью фото
    clearPhotoPreview();
    
    // Сохраняем в localStorage
    saveToLocalStorage();
    
    // Обновляем статистику
    updateStatistics();
    
    // Показываем сообщение об успехе
    let message = `${t('artifactSaved')} ${artifact.id}`;
    if (artifact.coordinates) {
        message += ` ${t('coordinatesAssigned')} ${artifact.coordinates}`;
    } else {
        message += ` ${t('artifactWithoutCoords')}`;
    }
    showNotification(message, 'success');
    
    // Переключаемся на вкладку с каталогом
    document.querySelector('.nav-btn[data-page="artifacts-container"]').click();
}

// Очистка выбранных координат
function clearSelectedCoordinates() {
    if (selectedCoordinates) {
        const cell = document.getElementById(`cell-${selectedCoordinates}`);
        if (cell) {
            const hasArtifact = artifacts.find(a => a.coordinates === selectedCoordinates);
            cell.className = hasArtifact ? 'map-cell artifact' : 'map-cell empty';
        }
    }
    
    selectedCoordinates = null;
    updateCoordinatesDisplay(null);
}

// Обновление клетки на карте
function updateMapCell(coordinates) {
    const cell = document.getElementById(`cell-${coordinates}`);
    if (cell) {
        cell.classList.remove('empty', 'selected');
        cell.classList.add('artifact');
    }
}

// Обновление опций фильтров
function updateFilterOptions(artifact) {
    const filterType = document.getElementById('filter-type');
    const filterEpoch = document.getElementById('filter-epoch');
    const filterRegion = document.getElementById('filter-region');
    const filterMaterial = document.getElementById('filter-material');
    
    // Добавляем тип, если его еще нет
    if (artifact.type && !Array.from(filterType.options).some(option => option.value === artifact.type)) {
        const option = document.createElement('option');
        option.value = artifact.type;
        option.textContent = artifact.type;
        filterType.appendChild(option);
    }
    
    // Добавляем эпоху, если её еще нет
    if (artifact.epoch && !Array.from(filterEpoch.options).some(option => option.value === artifact.epoch)) {
        const option = document.createElement('option');
        option.value = artifact.epoch;
        option.textContent = artifact.epoch;
        filterEpoch.appendChild(option);
    }
    
    // Добавляем регион, если его еще нет
    if (artifact.region && !Array.from(filterRegion.options).some(option => option.value === artifact.region)) {
        const option = document.createElement('option');
        option.value = artifact.region;
        option.textContent = artifact.region;
        filterRegion.appendChild(option);
    }
    
    // Добавляем материал, если его еще нет
    if (artifact.material && !Array.from(filterMaterial.options).some(option => option.value === artifact.material)) {
        const option = document.createElement('option');
        option.value = artifact.material;
        option.textContent = artifact.material;
        filterMaterial.appendChild(option);
    }
}

// Отображение карточек артефактов
function renderArtifacts(filteredArtifacts = null) {
    const artifactsList = document.getElementById('artifacts-list');
    const artifactsToRender = filteredArtifacts || artifacts;
    
    // Очищаем контейнер
    artifactsList.innerHTML = '';
    
    if (artifactsToRender.length === 0) {
        // Показываем сообщение, если артефактов нет
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.id = 'empty-state';
        emptyState.innerHTML = `
            <i class="fas fa-box-open fa-3x"></i>
            <h3>${t('noArtifactsTitle')}</h3>
            <p>${t('noArtifactsDescription')}</p>
        `;
        artifactsList.appendChild(emptyState);
        return;
    }
    
    // Создаем карточки для каждого артефакта
    artifactsToRender.forEach(artifact => {
        const card = createArtifactCard(artifact);
        artifactsList.appendChild(card);
    });
}

// Создание карточки артефакта
function createArtifactCard(artifact) {
    const card = document.createElement('div');
    card.className = 'artifact-card';
    card.dataset.id = artifact.id;
    card.dataset.type = artifact.type;
    card.dataset.epoch = artifact.epoch;
    card.dataset.region = artifact.region;
    card.dataset.material = artifact.material;
    
    // Определяем иконку в зависимости от типа артефакта
    let iconClass = 'fas fa-question';
    if (artifact.type.toLowerCase().includes('оружие') || artifact.type.toLowerCase().includes('weapon') || artifact.type.toLowerCase().includes('қару')) iconClass = 'fas fa-shield-alt';
    else if (artifact.type.toLowerCase().includes('керамик') || artifact.type.toLowerCase().includes('ceramic')) iconClass = 'fas fa-mug-hot';
    else if (artifact.type.toLowerCase().includes('украшен') || artifact.type.toLowerCase().includes('jewelry') || artifact.type.toLowerCase().includes('әшекей')) iconClass = 'fas fa-gem';
    else if (artifact.type.toLowerCase().includes('орудие') || artifact.type.toLowerCase().includes('tool') || artifact.type.toLowerCase().includes('құрал')) iconClass = 'fas fa-tools';
    else if (artifact.type.toLowerCase().includes('металл') || artifact.type.toLowerCase().includes('metal')) iconClass = 'fas fa-gem';
    else if (artifact.type.toLowerCase().includes('пещер') || artifact.type.toLowerCase().includes('cave') || artifact.type.toLowerCase().includes('үңгір')) iconClass = 'fas fa-mountain';
    else if (artifact.type.toLowerCase().includes('рисунок') || artifact.type.toLowerCase().includes('drawing') || artifact.type.toLowerCase().includes('сурет')) iconClass = 'fas fa-paint-brush';
    else if (artifact.type.toLowerCase().includes('бытовой') || artifact.type.toLowerCase().includes('household') || artifact.type.toLowerCase().includes('тұрмыстық')) iconClass = 'fas fa-home';
    else iconClass = 'fas fa-archway';
    
    // Определяем отображение координат
    const coordinatesDisplay = artifact.coordinates ? artifact.coordinates : `<span style="color: #95a5a6; font-style: italic;">${t('notSelected')}</span>`;
    
    // Создаем карточку
    card.innerHTML = `
        <div class="artifact-image">
            <img src="${artifact.photo}" alt="${artifact.name}" 
                 onerror="this.src='https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'"
                 title="${t('viewArtifactTitle')}">
        </div>
        <div class="artifact-info">
            <div class="artifact-id">${artifact.id}</div>
            <h3 class="artifact-name">${artifact.name}</h3>
            <div class="artifact-details">
                <div class="detail-row">
                    <div class="detail-label"><i class="${iconClass}"></i> ${t('artifactType')}</div>
                    <div class="detail-value">${artifact.type}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label"><i class="fas fa-history"></i> ${t('artifactEpoch')}</div>
                    <div class="detail-value">${artifact.epoch}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label"><i class="fas fa-globe"></i> ${t('artifactRegion')}</div>
                    <div class="detail-value">${artifact.region}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label"><i class="fas fa-map-marker-alt"></i> ${t('artifactCoordinates')}</div>
                    <div class="detail-value">${coordinatesDisplay}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label"><i class="fas fa-gem"></i> ${t('artifactMaterial')}</div>
                    <div class="detail-value">${artifact.material}</div>
                </div>
            </div>
            <div class="artifact-actions">
                <button class="btn btn-pink-outline edit-artifact" data-id="${artifact.id}">
                    <i class="fas fa-edit"></i> ${t('editButton')}
                </button>
                <button class="btn btn-pink-outline delete-artifact" data-id="${artifact.id}">
                    <i class="fas fa-trash"></i> ${t('deleteButton')}
                </button>
            </div>
        </div>
    `;
    
    // Обработчик клика на изображение артефакта
    const artifactImage = card.querySelector('.artifact-image img');
    artifactImage.addEventListener('click', function() {
        openPhotoModal(artifact.photo, artifact.name);
    });
    
    // Обработчик клика на кнопку редактирования
    card.querySelector('.edit-artifact').addEventListener('click', function() {
        const artifactId = this.dataset.id;
        const artifact = artifacts.find(a => a.id === artifactId);
        if (artifact) {
            editArtifact(artifact);
        }
    });
    
    // Обработчик клика на кнопку удаления
    card.querySelector('.delete-artifact').addEventListener('click', function() {
        const artifactId = this.dataset.id;
        const artifact = artifacts.find(a => a.id === artifactId);
        if (artifact) {
            deleteArtifact(artifactId);
        }
    });
    
    return card;
}

// Инициализация фильтров
function initializeFilters() {
    const searchInput = document.getElementById('search-input');
    const filterType = document.getElementById('filter-type');
    const filterEpoch = document.getElementById('filter-epoch');
    const filterRegion = document.getElementById('filter-region');
    const filterMaterial = document.getElementById('filter-material');
    
    // Обновляем placeholder поиска
    searchInput.placeholder = t('searchPlaceholder');
    
    // Обработчики событий для фильтров и поиска
    const filterInputs = [searchInput, filterType, filterEpoch, filterRegion, filterMaterial];
    filterInputs.forEach(input => {
        input.addEventListener('input', filterArtifacts);
        input.addEventListener('change', filterArtifacts);
    });
}

// Фильтрация артефактов
function filterArtifacts() {
    const searchText = document.getElementById('search-input').value.toLowerCase();
    const filterType = document.getElementById('filter-type').value;
    const filterEpoch = document.getElementById('filter-epoch').value;
    const filterRegion = document.getElementById('filter-region').value;
    const filterMaterial = document.getElementById('filter-material').value;
    
    // Фильтруем артефакты
    const filteredArtifacts = artifacts.filter(artifact => {
        // Поиск по тексту
        if (searchText) {
            const searchFields = [
                artifact.name,
                artifact.type,
                artifact.epoch,
                artifact.region,
                artifact.material,
                artifact.note,
                artifact.coordinates || ''
            ];
            if (!searchFields.some(field => field.toLowerCase().includes(searchText))) {
                return false;
            }
        }
        
        // Фильтр по типу
        if (filterType && artifact.type !== filterType) {
            return false;
        }
        
        // Фильтр по эпохе
        if (filterEpoch && artifact.epoch !== filterEpoch) {
            return false;
        }
        
        // Фильтр по региону
        if (filterRegion && artifact.region !== filterRegion) {
            return false;
        }
        
        // Фильтр по материалу
        if (filterMaterial && artifact.material !== filterMaterial) {
            return false;
        }
        
        return true;
    });
    
    // Отображаем отфильтрованные артефакты
    renderArtifacts(filteredArtifacts);
}

// Обновление статистики
function updateStatistics() {
    const totalArtifacts = artifacts.length;
    const artifactsWithCoords = artifacts.filter(a => a.coordinates).length;
    
    document.getElementById('artifact-count').textContent = totalArtifacts;
    document.getElementById('artifacts-with-coords').textContent = artifactsWithCoords;
    document.getElementById('total-artifacts').textContent = totalArtifacts;
    document.getElementById('artifacts-with-coordinates').textContent = artifactsWithCoords;
    document.getElementById('filled-cells').textContent = artifactsWithCoords;
}

// Симуляция данных с робота
function simulateRobotData() {
    // Случайные координаты (может быть пустым)
    const useCoordinates = Math.random() > 0.3; // 70% с координатами, 30% без
    let coordinates = '';
    
    if (useCoordinates) {
        const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
        const row = rows[Math.floor(Math.random() * rows.length)];
        const col = Math.floor(Math.random() * 6) + 1;
        coordinates = `${row}${col}`;
        
        // Проверяем, не заняты ли уже координаты
        const existingArtifact = artifacts.find(a => a.coordinates === coordinates);
        if (existingArtifact) {
            showNotification(`${t('cellOccupied')} "${existingArtifact.name}".`, 'error');
            return;
        }
        
        // Автоматически выбираем координаты
        selectCoordinates(coordinates);
    } else {
        clearSelectedCoordinates();
    }
    
    // Случайные данные для артефакта
    const types = ['Бытовой предмет', 'Оружие', 'Керамика', 'Украшение', 'Орудие', 'Металл'];
    const epochs = ['Неолит – бронзовый век', 'Сакская культура', 'Сарматская культура', 'Золотая Орда', 'Неолит', 'Бронзовый век'];
    const regions = ['Восточно-Казахстанская область', 'Жамбылская область', 'Западно-Казахстанская область', 'Туркестанская область', 'Алматинская область'];
    const materials = ['Камень', 'Бронза', 'Глина', 'Золото', 'Кремень', 'Железо'];
    const sizes = ['5x2 см', '10x5 см', '15x10 см', '8x4 см', '12x12 см', '3x2 см', 'Пещера: 6–7 м'];
    
    const type = types[Math.floor(Math.random() * types.length)];
    const epoch = epochs[Math.floor(Math.random() * epochs.length)];
    const region = regions[Math.floor(Math.random() * regions.length)];
    const material = materials[Math.floor(Math.random() * materials.length)];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    
    // Генерируем название в зависимости от типа
    let name = '';
    if (type === 'Бытовой предмет') name = t('artifactName') + ' - Каменное орудие быта';
    else if (type === 'Оружие') name = t('artifactName') + ' - Бронзовый наконечник стрелы';
    else if (type === 'Керамика') name = t('artifactName') + ' - Керамический сосуд';
    else if (type === 'Украшение') name = t('artifactName') + ' - Золотая подвеска';
    else if (type === 'Орудие') name = t('artifactName') + ' - Каменное орудие';
    else name = t('artifactName') + ' - Металлический предмет';
    
    // Заполняем форму данными
    document.getElementById('artifact-name').value = name;
    document.getElementById('artifact-type').value = type;
    document.getElementById('artifact-epoch').value = epoch;
    document.getElementById('artifact-region').value = region;
    document.getElementById('artifact-material').value = material;
    document.getElementById('artifact-size').value = size;
    document.getElementById('artifact-note').value = t('robotMessage');
    
    // Загружаем случайное фото в превью
    const photos = [
        'https://images.unsplash.com/photo-1547433063-7665e5137659?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1574323347402-f3c8d5d44d54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1535448033526-c0e85c9e6968?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
    ];
    
    const photoPreview = document.getElementById('photo-preview');
    photoPreview.innerHTML = '';
    const img = document.createElement('img');
    img.src = photos[Math.floor(Math.random() * photos.length)];
    img.alt = t('artifactPhoto');
    img.title = t('viewArtifactTitle');
    img.addEventListener('click', function() {
        openPhotoModal(img.src, name);
    });
    photoPreview.appendChild(img);
    photoPreview.style.display = 'block';
    document.getElementById('photo-upload-area').querySelector('.upload-prompt').style.display = 'none';
    
    // Показываем сообщение
    let message = `${t('robotDiscovered')}`;
    if (coordinates) {
        message += ` ${t('coordinatesAssigned')} ${coordinates}.`;
    } else {
        message += ` ${t('robotNoCoords')}`;
    }
    message += ` ${t('robotMessage')}`;
    showNotification(message, 'info');
}

// Открытие модального окна с фото
function openPhotoModal(photoUrl, caption) {
    const container = document.getElementById('full-photo-container');
    container.innerHTML = `
        <img src="${photoUrl}" alt="${caption}">
        <div class="photo-caption">
            <h3>${caption}</h3>
            <p>${t('photoModalTitle')}</p>
        </div>
    `;
    document.getElementById('photo-modal').style.display = 'flex';
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Кнопка сброса подсветки
    document.getElementById('reset-highlights').addEventListener('click', resetHighlights);
    
    // Кнопка очистки карты
    document.getElementById('clear-map').addEventListener('click', clearMap);
    
    // Кнопка симуляции робота
    document.getElementById('simulate-robot').addEventListener('click', simulateRobotData);
    
    // Кнопка тестирования функции
    document.getElementById('test-add-btn').addEventListener('click', function() {
        // Пример использования функции addArtifactFromRobot
        const testCoords = ['A1', 'B3', 'C5', 'D2', 'E4', 'F6'][Math.floor(Math.random() * 6)];
        const testPhoto = 'https://images.unsplash.com/photo-1547433063-7665e5137659?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
        const testInfo = {
            name: `${t('testFunction')} ${artifactCounter}`,
            type: ['Бытовой предмет', 'Оружие', 'Керамика'][Math.floor(Math.random() * 3)],
            epoch: ['Неолит', 'Бронзовый век', 'Железный век'][Math.floor(Math.random() * 3)],
            region: 'Восточно-Казахстанская область',
            material: 'Камень',
            size: '10x5 см',
            notes: t('testFunction')
        };
        
        // Функция для интеграции с роботом
        addArtifactFromRobot(testCoords, testPhoto, testInfo);
        showNotification(t('testFunction'), 'success');
    });
    
    // Кнопка очистки формы
    document.getElementById('reset-form').addEventListener('click', function() {
        clearSelectedCoordinates();
        clearPhotoPreview();
    });
    
    // Закрытие модальных окон
    document.getElementById('close-modal').addEventListener('click', () => closeModal('artifact-modal'));
    document.getElementById('close-photo-modal').addEventListener('click', () => closeModal('photo-modal'));
    
    // Экспорт данных
    document.getElementById('export-btn').addEventListener('click', exportData);
    
    // Импорт данных
    document.getElementById('import-input').addEventListener('change', importData);
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(event) {
        const artifactModal = document.getElementById('artifact-modal');
        const photoModal = document.getElementById('photo-modal');
        
        if (event.target === artifactModal) {
            closeModal('artifact-modal');
        }
        if (event.target === photoModal) {
            closeModal('photo-modal');
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal('artifact-modal');
            closeModal('photo-modal');
        }
    });
}

// Функция для интеграции с роботом
function addArtifactFromRobot(coordinate, photoUrl, info) {
    // Подсвечиваем клетку с анимацией
    if (coordinate) {
        highlightCell(coordinate);
    }
    
    // Создаем объект артефакта
    const artifact = {
        id: `ROBOT-${String(artifactCounter).padStart(3, '0')}`,
        name: info.name || t('robotDiscovered'),
        coordinates: coordinate || '',
        type: info.type || t('artifactType'),
        epoch: info.epoch || t('artifactEpoch'),
        region: info.region || t('artifactRegion'),
        material: info.material || t('artifactMaterial'),
        size: info.size || t('artifactSize'),
        note: info.notes || t('robotMessage'),
        photo: photoUrl || '',
        dateAdded: new Date().toISOString()
    };
    
    // Увеличиваем счетчик
    artifactCounter++;
    
    // Добавляем артефакт в массив
    artifacts.push(artifact);
    
    // Обновляем фильтры
    updateFilterOptions(artifact);
    
    // Сохраняем в localStorage
    saveToLocalStorage();
    
    // Обновляем статистику
    updateStatistics();
    
    // Отображаем артефакты
    renderArtifacts();
    
    // Показываем уведомление
    showNotification(t('robotDiscovered'), 'info');
    
    return artifact;
}

// Вспомогательная функция для уведомлений
function showNotification(message, type = 'info') {
    // Удаляем старые уведомления
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Добавляем уведомление на страницу
    document.body.appendChild(notification);
    
    // Кнопка закрытия
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.4s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    });
    
    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.4s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 400);
        }
    }, 5000);
}

// Закрытие модального окна
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Экспорт данных в JSON
function exportData() {
    if (artifacts.length === 0) {
        showNotification(t('noDataExport'), 'error');
        return;
    }
    
    const dataStr = JSON.stringify(artifacts, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `артефакты_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification(`${t('exportData')}: ${artifacts.length} ${t('artifacts')}`, 'success');
}

// Импорт данных из JSON
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedArtifacts = JSON.parse(e.target.result);
            
            if (!Array.isArray(importedArtifacts)) {
                showNotification(t('invalidFileStructure'), 'error');
                return;
            }
            
            let importedCount = 0;
            let skippedCount = 0;
            
            importedArtifacts.forEach(importedArtifact => {
                // Проверяем, не заняты ли координаты
                if (importedArtifact.coordinates) {
                    const existingArtifact = artifacts.find(a => a.coordinates === importedArtifact.coordinates);
                    if (existingArtifact) {
                        skippedCount++;
                        return;
                    }
                }
                
                // Генерируем новый ID для импортированного артефакта
                importedArtifact.id = `IMP-${String(artifactCounter).padStart(3, '0')}`;
                artifactCounter++;
                
                artifacts.push(importedArtifact);
                importedCount++;
                
                // Обновляем карту если есть координаты
                if (importedArtifact.coordinates) {
                    updateMapCell(importedArtifact.coordinates);
                }
                
                // Обновляем фильтры
                updateFilterOptions(importedArtifact);
            });
            
            // Отображаем артефакты
            renderArtifacts();
            
            // Сохраняем в localStorage
            saveToLocalStorage();
            
            // Обновляем статистику
            updateStatistics();
            
            // Показываем сообщение
            let message = `${t('importSuccess')} ${importedCount}`;
            if (skippedCount > 0) {
                message += `, ${t('importSkipped')} ${skippedCount}`;
            }
            showNotification(message, 'success');
            
        } catch (error) {
            console.error(t('fileReadError'), error);
            showNotification(`${t('fileReadError')} ${error.message}`, 'error');
        }
        
        // Сбрасываем input файла
        event.target.value = '';
    };
    
    reader.readAsText(file);
}

// Экспорт функций для глобального использования
window.addArtifact = addArtifactFromRobot;
window.resetMapHighlights = resetHighlights;
window.clearExcavationMap = clearMap; 
window.switchLanguage = switchLanguage;
window.simulateRobotData = simulateRobotData;