// Данные видеографов
const videographersData = [
    {
        id: 1,
        name: 'Анна',
        level: 'Видеограф',
        price: 'от 3500/час',
        experience: '3 года',
        equipment: 'iPhone 15 Pro Max, штатив, ручной свет',
        timeline: '7-30 дней',
        about: 'Меня зовут Анна и я видеограф, который работает с эмоциями. Я открыта к самым разным запросам и форматам съёмки. Мой профессиональный путь включает свадьбы, выписки из роддома, крещения, трогательные поздравления выпускников от родителей, дни рождения, отчётные концерты и многое другое! Я всегда работаю в диалоге с клиентом: мы вместе обсуждаем идею, формат и важные моменты. Если нужно — помогу с концепцией и сценарием, чтобы видео получилось по-настоящему вашим и его можно было пересматривать снова и снова!',
        photo: 'materials/staff/video/1. Аня/Видеоматериалы (3 видео + лицевая фотка)/1.mov',
        works: [
            'materials/staff/video/1. Аня/Видеоматериалы (3 видео + лицевая фотка)/1.mov',
            'materials/staff/video/1. Аня/Видеоматериалы (3 видео + лицевая фотка)/2.mov',
            'materials/staff/video/1. Аня/Видеоматериалы (3 видео + лицевая фотка)/3.mov'
        ]
    },
    {
        id: 2,
        name: 'Мария',
        level: 'Видеограф',
        price: 'от 5500/час',
        experience: '2 года',
        equipment: 'Камера Fujifilm X-H2, объектив 18-55 mm, стабилизатор, беспроводные петличные микрофоны, штативы',
        timeline: '1-2 дня',
        about: 'Меня зовут Мария и я видеограф, который создает эмоциональную историю в рамках одного видео. Работала с медийными личностями и крупными бизнес-сообществами. Мой профессиональный путь включает съемки подкастов, бизнес-форумов и мастер-классов. На съемочной площадке готова быть до тех пор, пока не удастся запечатлеть каждую деталь. Особенно люблю создавать яркие и динамичные монтажи, которые привлекают и удерживают внимание зрителя!',
        photo: 'materials/staff/video/2. Мария/Видеоматериалы (3 видео + лицевая фотка)/1.MOV',
        works: [
            'materials/staff/video/2. Мария/Видеоматериалы (3 видео + лицевая фотка)/1.MOV',
            'materials/staff/video/2. Мария/Видеоматериалы (3 видео + лицевая фотка)/2.MOV',
            'materials/staff/video/2. Мария/Видеоматериалы (3 видео + лицевая фотка)/3.MOV'
        ]
    },
    {
        id: 3,
        name: 'Александр',
        level: 'Видеограф',
        price: 'от 8000/час',
        experience: '6 лет',
        equipment: 'Камера Sony a7 iii, объективы (Sigma 18-35 mm f1.8 Art, Sigma 35 mm f1.4 Art, Sigma 50 mm f1.4 Art, Sigma 85 mm f1.4 Art, Tampon 15-30 mm f2.8), стабилизатор, профессиональный свет, беспроводные петличные микрофоны, штативы.',
        timeline: '3-7 дней',
        about: 'Меня зовут Александр и я профессиональный видеограф, создающий видео, которое помогает укреплять имидж, продвигать бренд и завоевывать доверие аудитории. Мои ролики работают на вашу репутацию — будь то промо, презентации, съёмки мероприятий или digital-контент для соцсетей и сайтов. Работаю строго по ТЗ, придерживаюсь оговорённых сроков и легко встраиваюсь в командный процесс. Мое главное — отобразить все ваши пожелания в видеоматериале, который можно будет пересматривать вечно. Позвольте мне помочь вам рассказывать свою историю ярко и профессионально!',
        photo: 'materials/staff/video/3. Александр/Видеоматериалы (3 видео + лицевая фотка)/1.mp4',
        works: [
            'materials/staff/video/3. Александр/Видеоматериалы (3 видео + лицевая фотка)/1.mp4',
            'materials/staff/video/3. Александр/Видеоматериалы (3 видео + лицевая фотка)/2.mp4',
            'materials/staff/video/3. Александр/Видеоматериалы (3 видео + лицевая фотка)/3.mov'
        ]
    }
];

function getVideoType(src) {
    const lowerSrc = src.toLowerCase();
    if (lowerSrc.endsWith('.mp4')) return 'video/mp4';
    if (lowerSrc.endsWith('.webm')) return 'video/webm';
    if (lowerSrc.endsWith('.mov')) return 'video/quicktime';
    return '';
}

function setVideoSource(videoEl, src) {
    if (!videoEl) return;
    const safeSrc = encodeURI(src);
    const absoluteSrc = new URL(safeSrc, window.location.href).href;
    videoEl.pause?.();
    videoEl.innerHTML = '';
    const source = document.createElement('source');
    source.src = absoluteSrc;
    videoEl.appendChild(source);
    videoEl.src = absoluteSrc;
    console.info('Video src set:', absoluteSrc);
    videoEl.load();
    videoEl.onerror = () => {
        console.error('Video failed to load or decode:', absoluteSrc, videoEl.error);
    };
}

function attachVideoDebug(videoEl, label) {
    if (!videoEl) return;
    videoEl.addEventListener('error', () => {
        console.error(`${label} error:`, videoEl.error);
    });
    videoEl.addEventListener('loadeddata', () => {
        console.info(`${label} loadeddata`);
    });
    videoEl.addEventListener('canplay', () => {
        console.info(`${label} canplay`);
    });
}

// Инициализация страницы
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('videographersGrid');
    if (!grid) return;

    // Создаем карточки видеографов
    videographersData.forEach(videographer => {
        const card = document.createElement('div');
        card.className = 'specialist-card';
        card.setAttribute('data-specialist-id', videographer.id);
        
        card.innerHTML = `
            <div class="specialist-card-image">
                <video muted playsinline loop preload="metadata"></video>
            </div>
            <div class="specialist-card-content">
                <h3 class="specialist-card-name">${videographer.name}</h3>
                <p class="specialist-card-level">${videographer.level}</p>
                <div class="specialist-card-price">${videographer.price}</div>
            </div>
        `;

        const cardVideo = card.querySelector('video');
        if (cardVideo) {
            cardVideo.autoplay = true;
            cardVideo.muted = true;
            cardVideo.playsInline = true;
            cardVideo.loop = true;
            cardVideo.preload = 'metadata';
        }
        setVideoSource(cardVideo, videographer.photo);
        attachVideoDebug(cardVideo, `Card video ${videographer.name}`);
        cardVideo?.play?.().catch(() => {});
        
        card.addEventListener('click', () => openSpecialistModal(videographer));
        grid.appendChild(card);
    });
    
    // Добавляем класс после загрузки контента
    document.body.classList.add('content-loaded');
});

// Открытие модального окна
function openSpecialistModal(specialist) {
    const modal = document.getElementById('specialistModal');
    const mainVideo = document.getElementById('modalGalleryMain');
    const thumbsContainer = document.getElementById('modalGalleryThumbs');
    const name = document.getElementById('modalSpecialistName');
    const experience = document.getElementById('modalSpecialistExperience');
    const equipment = document.getElementById('modalSpecialistEquipment');
    const timeline = document.getElementById('modalSpecialistTimeline');
    const about = document.getElementById('modalSpecialistAbout');
    const button = document.getElementById('modalSpecialistButton');

    if (!modal) return;

    // Заполняем данные
    name.textContent = specialist.name;
    experience.textContent = specialist.experience;
    equipment.textContent = specialist.equipment;
    timeline.textContent = specialist.timeline;
    about.textContent = specialist.about;
    button.textContent = 'Заказать';

    // Устанавливаем главное изображение
    if (mainVideo) {
        mainVideo.controls = true;
        mainVideo.playsInline = true;
        mainVideo.preload = 'metadata';
        mainVideo.muted = true;
    }

    if (specialist.works && specialist.works.length > 0) {
        setVideoSource(mainVideo, specialist.works[0]);
        attachVideoDebug(mainVideo, `Modal video ${specialist.name}`);
        mainVideo?.play?.().catch((err) => {
            console.error('Modal video play failed:', err);
        });
    }

    // Создаем миниатюры
    thumbsContainer.innerHTML = '';
    if (specialist.works && specialist.works.length > 0) {
        specialist.works.forEach((work, index) => {
            const thumb = document.createElement('video');
            thumb.className = 'gallery-thumb';
            thumb.muted = true;
            thumb.playsInline = true;
            thumb.loop = true;
            thumb.preload = 'metadata';
            setVideoSource(thumb, work);
            if (index === 0) thumb.classList.add('active');
            thumb.addEventListener('click', () => {
                setVideoSource(mainVideo, work);
                document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
            thumbsContainer.appendChild(thumb);
        });
    }

    // Обработчик кнопки заказа
    button.onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        const contactModal = document.getElementById('contactModal');
        if (contactModal) {
            contactModal.classList.add('active');
        }
    };

    // Открываем модальное окно
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('specialistModal');
    const closeBtn = document.querySelector('.specialist-modal-close');
    const overlay = document.querySelector('.specialist-modal-overlay');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

