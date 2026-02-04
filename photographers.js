// Данные фотографов
const photographersData = [
    {
        id: 1,
        name: 'Анна',
        level: 'Фотограф',
        price: '6000/час',
        experience: '6 лет',
        equipment: 'Камера — Canon R6 Mark II. Объективы: RF 24–105mm f/4, RF 50mm f/1.8. Свет: накамерная вспышка Godox V1C + синхронизатор для удаленной установки; — софтбокс 60 см; — профессиональный постоянный свет (регулировка яркости и цветовой температуры) с октобоксом и сотами 120 см; — 2 источника постоянного RGB-света с регулировкой яркости и цветовой температуры: YongNuo YN-360 III Pro, Ulanzi VIJIIM VL110. Различные штативы, стойки, держатели, отражатели и т.д.',
        timeline: '5-7 дней',
        about: 'Меня зовут Анна и я снимаю с душой, чтобы у вас остались не просто фотографии, а настоящие воспоминания. Моя цель — создать кадры, в которых остаются эмоции Вашего праздника. Во время съемки помогаю с позированием и создаю комфортную атмосферу, в которой легко быть собой. Это позволяет ловить живые кадры без наигранных поз: детские улыбки, смех, объятия и искреннюю радость. Доверьте мне Ваше мероприятие и мои фото оставят Вам яркие воспоминания на долгие годы!',
        photo: 'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/Фото личное.jpg',
        works: [
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/1.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/2.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/3.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/4.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/5.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/6.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/7.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/8.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/9.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/10.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/11.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/12.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/13.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/14.jpg',
            'materials/staff/photo/1. Анна/Фотоматериалы (15 фото + лицевая)/15.jpg'
        ]
    },
    {
        id: 2,
        name: 'Диана',
        level: 'Фотограф',
        price: '6500/час',
        experience: '6 лет',
        equipment: 'Камера – Sony a7 iii. Объективы: Tamron 35 mm f/2.8, 7Artisans 50 mm 1.8, Sony FE 1.8 50 mm, Viltrox 28 mm f/4.5 Sony FE. Вспышка Godox TT520 II. Постоянный свет Godox SL60W. Различные штативы стойки, рефлекторы, октобоксы, соты, отражатели.',
        timeline: '1-2 дня',
        about: 'Меня зовут Диана и я уже 6 лет смотрю на мир сквозь объектив. Камера — мое окно в мир, мой способ передать красоту и эмоции, которые я вижу. Я верю, что лучшие кадры рождаются на стыке профессионализма и доверия. Я не работаю «по шаблону». Моя цель — поймать ту самую подлинную улыбку, нежный взгляд или бурный восторг. Мой творческий бэкграунд, который берет начало в раннем детстве, помогает мне выстраивать кадр как картину, где главные герои — Вы и Ваши искренние эмоции!',
        photo: 'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/Фото_личная.JPG',
        works: [
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/1.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/2.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/3.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/4.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/5.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/6.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/7.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/8.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/9.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/10.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/11.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/12.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/13.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/14.jpg',
            'materials/staff/photo/2. Диана/Фотоматериалы (15 фото + лицевая)/15.jpg'
        ]
    },
    {
        id: 3,
        name: 'Александр',
        level: 'Фотограф',
        price: 'от 7000/час',
        experience: '14 лет',
        equipment: 'Камера – Sony a7 iii. Объективы: Sigma 18-35 mm f1.8 Art, Sigma 35 mm f1.4 Art, Sigma 50 mm f1.4 Art, Sigma 85 mm f1.4 Art, Tampon 15-30 mm f2.8. Вспышки: Canon 560EX II, Godox V860 III S, синхронизатор – Godox X2T S, Yongnuo YN-622C. Беспроводные микрофоны петлички DJI Mic 2. Постоянные источники студийного света: Godox SL 100D (2 шт), Godox SL 60D. Студийная вспышка: Godox MS200V, фотофонари постоянного света. Софтбоксы и другие различные модификаторы для световых приборов. Различные стабилизаторы, стойки, кронштейны, держатели, отражатели и монопод т.д.',
        timeline: '3-7 дней',
        about: 'Меня зовут Александр и я профессиональный фотограф, специализирующийся на коммерческой, имиджевой и репортажной съемке для компаний и агентств. Я создаю фотографии, которые сразу готовы к использованию в маркетинговой сфере: сайты, презентации, социальные сети, PR-кампании и другие. Я работаю над тем, чтобы каждый кадр отражал уникальность вашего мероприятия. Доверьте мне заботу о визуальной составляющей вашего мероприятия — и получите яркие, профессиональные фото, которые останутся в памяти на долгие годы!',
        photo: 'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/Фото личное.jpg',
        works: [
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/01.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/02.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/03.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/04.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/05.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/06.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/07.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/08.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/09.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/10.JPG',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/11.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/12.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/13.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/14.jpg',
            'materials/staff/photo/3. Александр/Фотоматериалы (15 фото + лицевая)/15.jpg'
        ]
    }
];

// Инициализация страницы
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('photographersGrid');
    if (!grid) return;

    // Создаем карточки фотографов
    photographersData.forEach(photographer => {
        const card = document.createElement('div');
        card.className = 'specialist-card';
        card.setAttribute('data-specialist-id', photographer.id);
        
        card.innerHTML = `
            <div class="specialist-card-image">
                <img src="${photographer.photo}" alt="${photographer.name}">
            </div>
            <div class="specialist-card-content">
                <h3 class="specialist-card-name">${photographer.name}</h3>
                <p class="specialist-card-level">${photographer.level}</p>
                <div class="specialist-card-price">${photographer.price}</div>
            </div>
        `;
        
        card.addEventListener('click', () => openSpecialistModal(photographer));
        grid.appendChild(card);
    });
    
    // Добавляем класс после загрузки контента
    document.body.classList.add('content-loaded');
});

// Открытие модального окна
function openSpecialistModal(specialist) {
    const modal = document.getElementById('specialistModal');
    const mainImage = document.getElementById('modalGalleryMain');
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
    if (specialist.works && specialist.works.length > 0) {
        mainImage.src = specialist.works[0];
        mainImage.alt = `Работа ${specialist.name}`;
    }

    // Создаем миниатюры
    thumbsContainer.innerHTML = '';
    if (specialist.works && specialist.works.length > 0) {
        specialist.works.forEach((work, index) => {
            const thumb = document.createElement('img');
            thumb.src = work;
            thumb.alt = `Работа ${index + 1}`;
            thumb.className = 'gallery-thumb';
            if (index === 0) thumb.classList.add('active');
            thumb.addEventListener('click', () => {
                mainImage.src = work;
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

