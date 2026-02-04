// Данные шоу-программ
const showsData = [
    {
        id: 1,
        name: 'Шоу мыльных пузырей',
        emoji: '🎨',
        color: 'pink',
        age: 'от 1 года',
        duration: '35-40 минут',
        participants: 'до 30',
        description: 'Захватывающее зрелище для детей, где разноцветные пузыри создают атмосферу сказки. Аниматор будет создавать мыльные пузыри с помощью специальных ракеток, создающие длинные шлейфы разной формы и размера: от самых маленьких до огромных! Деток ждет погружение внутрь гигантского мыльного пузыря! Шоу мыльных пузырей может провести любой персонаж!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/мыльное шоу 1.png',
            'Материалы для сайта/Картинки для шоу программ/мыльное шоу 1.png',
            'Материалы для сайта/Картинки для шоу программ/мыльное шоу 1.png',
            'Материалы для сайта/Картинки для шоу программ/мыльное шоу 1.png',
            'Материалы для сайта/Картинки для шоу программ/мыльное шоу 1.png'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/мыльное шоу 1.png'
    },
    {
        id: 2,
        name: 'Бумажное шоу',
        emoji: '📄',
        color: 'white',
        age: 'от 2 лет',
        duration: '35-40 минут',
        participants: 'до 50',
        animatorsCount: 'два аниматора в любом образе',
        description: 'Захватывающее представление для детей, в котором задействована пушка-воздуходуйка и много бумаги, нарезанной лентами. Мощный поток воздуха из специальной пушки разносит нарезанную бумагу, создавая эффект воздушных облаков и красочных вихрей, а при падении бумага напоминает белоснежные сугробы! В центре программы сами дети, которые весело и задорно ныряют и прыгают в сугробы, бросают их вверх и по сторонам. Всё шоу сопровождается энергичной и современной музыкой!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/бумажное шоу 4.jpg',
            'Материалы для сайта/Картинки для шоу программ/бумажное шоу 4.jpg',
            'Материалы для сайта/Картинки для шоу программ/бумажное шоу 4.jpg',
            'Материалы для сайта/Картинки для шоу программ/бумажное шоу 4.jpg',
            'Материалы для сайта/Картинки для шоу программ/бумажное шоу 4.jpg'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/бумажное шоу 4.jpg'
    },
    {
        id: 3,
        name: 'Серебряное шоу',
        emoji: '✨',
        color: 'silver',
        age: 'от 2 лет',
        duration: '35-40 минут',
        participants: 'до 50',
        animatorsCount: 'два аниматора в любом образе',
        description: 'Захватывающее представление для детей, в котором задействована пушка-воздуходуйка и много серебристой бумаги, нарезанной лентами. Мощный поток воздуха из специальной пушки разносит нарезанную бумагу, создавая эффект переливающегося серебристого дождя и красочных вихрей, а при падении бумага напоминает блестящие серебристые сугробы. В центре программы сами дети, которые весело и задорно ныряют и прыгают в сугробы, бросают их вверх и по сторонам. Всё шоу сопровождается энергичной и современной музыкой!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/серебряное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/серебряное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/серебряное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/серебряное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/серебряное шоу.jpg'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/серебряное шоу.jpg'
    },
    {
        id: 4,
        name: 'Разноцветное шоу',
        emoji: '🌈',
        color: 'rainbow',
        age: 'от 2 лет',
        duration: '35-40 минут',
        participants: 'до 50',
        animatorsCount: 'два аниматора в любом образе',
        description: 'Захватывающее представление для детей, в котором задействована пушка-воздуходуйка и много разноцветной бумаги, нарезанной лентами. Мощный поток воздуха из специальной пушки разносит нарезанную бумагу, создавая эффект праздничного салюта и красочных вихрей, а при падении бумага напоминает огромные сугробы из конфетти. В центре программы сами дети, которые весело и задорно ныряют и прыгают в сугробы, бросают их вверх и по сторонам. Всё шоу сопровождается энергичной и современной музыкой!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/разноцветное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/разноцветное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/разноцветное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/разноцветное шоу.jpg',
            'Материалы для сайта/Картинки для шоу программ/разноцветное шоу.jpg'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/разноцветное шоу.jpg'
    },
    {
        id: 5,
        name: 'Квест Форт Боярд',
        emoji: '🏰',
        color: 'orange',
        age: 'от 8 лет',
        duration: 'от 1 часа',
        participants: 'до 40',
        animatorsCount: 'два аниматора',
        description: 'Программа Форт Боярд – это приключенческий квест, где детки проходят разнообразные испытания, проявляют смекалку, ловкость и командный дух. За каждое пройденное испытание команда получает ключи, которые нужны им, чтобы открыть сундук с сокровищами!',
        program1h: [
            'поздравление от ведущих',
            'тематические квесты, испытания и конкурсы',
            'тир',
            'ящик с опарышами/червями',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'Программа на 1.5 часов включает большее количество испытаний',
        program2h: 'В программу на 2 часа добавляется аквагрим или блестящие татуировки',
        images: [
            'Материалы для сайта/Картинки для шоу программ/форт боярд 7.jpg',
            'Материалы для сайта/Картинки для шоу программ/форт боярд 7.jpg',
            'Материалы для сайта/Картинки для шоу программ/форт боярд 7.jpg',
            'Материалы для сайта/Картинки для шоу программ/форт боярд 7.jpg',
            'Материалы для сайта/Картинки для шоу программ/форт боярд 7.jpg'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/форт боярд 7.jpg'
    },
    {
        id: 6,
        name: 'Научное химическое шоу',
        emoji: '⚗️',
        color: 'purple',
        age: 'от 5 лет',
        duration: '35-40 минут',
        participants: 'от 5',
        description: 'Захватывающие эксперименты и волшебные превращения! Профессор химико-праздничных наук проведет безопасные и красочные химические опыты, вызывающие восторг и любопытство у детей, а также расскажет интересные факты о науке. Шоу-программа включает разные эксперименты, где из простых веществ создаются эффектные фокусы: вспышки, дым, цветные реакции и необычные превращения. Дети сами смогут принять участие в безопасных экспериментах под руководством опытного аниматора химико-праздничных наук!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/Химик шоу 2.jpg',
            'Материалы для сайта/Картинки для шоу программ/Химик шоу 2.jpg',
            'Материалы для сайта/Картинки для шоу программ/Химик шоу 2.jpg',
            'Материалы для сайта/Картинки для шоу программ/Химик шоу 2.jpg',
            'Материалы для сайта/Картинки для шоу программ/Химик шоу 2.jpg'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/Химик шоу 2.jpg'
    },
    {
        id: 7,
        name: 'Аквагример',
        emoji: '🎨',
        color: 'blue',
        age: 'от 3 лет',
        duration: '35-40 минут',
        participants: '5-10',
        description: 'Аквагрим – это невероятное превращение лица в сказочного персонажа, образа какой-то зверушки, фантастического узора или тематического образа! В ходе программы дети смогут выбрать понравившийся рисунок, а аниматор-аквагример быстро и аккуратно нанесет его с помощью безопасных красок на водной основе. Шоу сопровождается энергичной и современной музыкой!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/Аквагример 3.png',
            'Материалы для сайта/Картинки для шоу программ/Аквагример 3.png',
            'Материалы для сайта/Картинки для шоу программ/Аквагример 3.png',
            'Материалы для сайта/Картинки для шоу программ/Аквагример 3.png',
            'Материалы для сайта/Картинки для шоу программ/Аквагример 3.png'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/Аквагример 3.png'
    },
    {
        id: 8,
        name: 'Блестящие татуировки',
        emoji: '✨',
        color: 'pink',
        age: 'от 2 лет',
        duration: '35-40 минут',
        participants: '10-15',
        description: 'Блеск-тату – это уникальное эстетическое украшение, которое наносится на руки. Аниматор предлагает деткам большой выбор татуировок с любимыми героями из популярных мультиков – супергерои, феи, лабубу, куроми и многие другие. Используя специальные материалы и техники, мы создаем яркие, декоративные рисунки, которые светятся и блестят при любом освещении. Шоу сопровождается энергичной и современной музыкой!',
        hideProgram: true,
        images: [
            'Материалы для сайта/Картинки для шоу программ/блестящие тату 8.png',
            'Материалы для сайта/Картинки для шоу программ/блестящие тату 8.png',
            'Материалы для сайта/Картинки для шоу программ/блестящие тату 8.png',
            'Материалы для сайта/Картинки для шоу программ/блестящие тату 8.png',
            'Материалы для сайта/Картинки для шоу программ/блестящие тату 8.png'
        ],
        mainImage: 'Материалы для сайта/Картинки для шоу программ/блестящие тату 8.png'
    },
];

// Данные аниматоров
const animatorsData = [
    {
        id: 1,
        name: 'Один аниматор',
        price: 'от 4000 Р',
        description: 'любой персонаж до 10 детей',
        program: [
            'Работа 1 час',
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри',
            'подарки всем деткам',
            'фото на полароид с именинником'
        ],
        image: 'materials/pricesAnimator/1 аниматор.jpg'
    },
    {
        id: 2,
        name: 'Два аниматора',
        price: 'от 7500 Р',
        description: 'любые персонажи до 30 детей',
        program: [
            'Работа 1 час',
            'поздравление от любимых героев',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри',
            'подарки всем деткам',
            'фото на полароид с именинником'
        ],
        image: 'materials/pricesAnimator/2 аниматора.jpg'
    },
    {
        id: 3,
        name: 'Команда аниматоров',
        price: 'от 11000 Р',
        description: 'любые персонажи для масштабного праздника',
        program: [
            'Работа 1 час',
            'поздравление от любимых героев',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри',
            'подарки всем деткам',
            'фото на полароид с именинником'
        ],
        image: 'materials/pricesAnimator/команда.jpg'
    }
];

// Данные пакетов
const packagesData = [
    {
        id: 1,
        name: 'Пакет "Базовый"',
        price: 'от 15000 Р',
        description: 'Идеальный вариант для небольшого праздника',
        program: [
            'Один аниматор на 1 час',
            'Тематическое оформление',
            'Фотосессия'
        ],
        image: 'materials/packs/лайт.png'
    },
    {
        id: 2,
        name: 'Пакет "Стандарт"',
        price: 'от 25000 Р',
        description: 'Комплексное решение для праздника',
        program: [
            'Два аниматора на 1 час',
            'Шоу-программа на выбор',
            'Оформление и фотозона',
            'Фото и видео'
        ],
        image: 'materials/packs/х2.png'
    },
    {
        id: 3,
        name: 'Пакет "Премиум"',
        price: 'от 40000 Р',
        description: 'Максимальный набор услуг для незабываемого праздника',
        program: [
            'Команда аниматоров',
            'Несколько шоу-программ',
            'Полное оформление',
            'Профессиональная фото и видеосъемка',
            'Диджей и музыкальное сопровождение'
        ],
        image: 'materials/packs/голд.png'
    },
    {
        id: 4,
        name: 'Пакет "VIP"',
        price: 'расчет индивидуальный',
        description: 'Эксклюзивный пакет с индивидуальным подходом',
        program: [
            'Персональный менеджер',
            'Полный спектр услуг',
            'Индивидуальный дизайн',
            'Все дополнительные услуги'
        ],
        image: 'materials/packs/платинум.png'
    }
];

// Инициализация страницы
document.addEventListener('DOMContentLoaded', () => {
    setupShowCards();
    setupAnimatorCards();
    setupPackageCards();
    setupModal();
    setupServiceModal();
    setupPackageModal();
    setupAnimatorModal();
});

// Настройка карточек шоу-программ
function setupShowCards() {
    const showCards = document.querySelectorAll('.shows-section .show-card');
    
    showCards.forEach((card) => {
        const showId = parseInt(card.dataset.showId);
        if (!showId) return;
        
        const showData = showsData.find(show => show.id === showId);
        if (!showData) return;
        
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', () => {
            openShowModal(showData);
        });
    });
}

// Настройка карточек аниматоров
function setupAnimatorCards() {
    const animatorCards = document.querySelectorAll('.animators-section .show-card');
    
    animatorCards.forEach((card) => {
        const animatorId = parseInt(card.dataset.animatorId);
        if (!animatorId) return;
        
        const animatorData = animatorsData.find(animator => animator.id === animatorId);
        if (!animatorData) return;
        
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', () => {
            openAnimatorModal(animatorData);
        });
    });
}

// Настройка карточек пакетов
function setupPackageCards() {
    const packageCards = document.querySelectorAll('.packages-section .show-card');
    
    packageCards.forEach((card, index) => {
        const packageData = packagesData[index];
        if (!packageData) return;
        
        card.style.cursor = 'pointer';
        card.dataset.packageId = packageData.id;
        
        card.addEventListener('click', () => {
            openPackageModal(packageData);
        });
    });
}

// Настройка модального окна
function setupModal() {
    const modal = document.getElementById('showModal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.show-modal-close');
    const overlay = modal.querySelector('.show-modal-overlay');
    const orderBtn = document.getElementById('modalShowButton');
    const contactModal = document.getElementById('contactModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeShowModal());
    }

    if (overlay) {
        overlay.addEventListener('click', () => closeShowModal());
    }

    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            closeShowModal();
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeShowModal();
        }
    });
}

// Открытие модального окна шоу-программы
function openShowModal(show) {
    const modal = document.getElementById('showModal');
    if (!modal) return;

    // Заполняем данные
    document.getElementById('modalShowName').textContent = show.name;
    document.getElementById('modalShowAge').textContent = show.age;
    document.getElementById('modalShowDuration').textContent = show.duration;
    document.getElementById('modalShowParticipants').textContent = show.participants;
    document.getElementById('modalShowDescription').textContent = show.description;
    
    // Заполняем количество аниматоров (если есть)
    const animatorsDetail = document.getElementById('modalShowAnimators');
    const animatorsCount = document.getElementById('modalShowAnimatorsCount');
    if (show.animatorsCount) {
        animatorsDetail.style.display = 'block';
        animatorsCount.textContent = show.animatorsCount;
    } else {
        animatorsDetail.style.display = 'none';
    }
    
    // Заполняем программу на 1 час (если есть) или обычную программу
    const programList = document.getElementById('modalShowProgram');
    const programContainer = document.getElementById('showModalProgramContainer');
    const programTitle = programContainer.querySelector('h3');
    programList.innerHTML = '';
    
    if (show.hideProgram) {
        // Скрываем блок "Что входит в программу"
        programContainer.style.display = 'none';
    } else {
        programContainer.style.display = 'block';
        
        // Показываем заголовок только если есть программа
        if (show.program1h && show.program1h.length > 0) {
            if (programTitle) programTitle.style.display = 'block';
            show.program1h.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                programList.appendChild(li);
            });
        } else if (show.program && show.program.length > 0) {
            // Для обратной совместимости
            if (programTitle) programTitle.style.display = 'block';
            show.program.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                programList.appendChild(li);
            });
        } else {
            if (programTitle) programTitle.style.display = 'none';
        }
    }
    
    // Заполняем дополнения для 1.5 и 2 часов (если есть)
    const program15 = document.getElementById('modalShowProgram15');
    const program2 = document.getElementById('modalShowProgram2');
    
    if (program15 && show.program15h) {
        program15.innerHTML = `<p class="program-additional-text"><strong>${show.program15h}</strong></p>`;
    } else {
        program15.innerHTML = '';
    }
    
    if (program2 && show.program2h) {
        program2.innerHTML = `<p class="program-additional-text"><strong>${show.program2h}</strong></p>`;
    } else {
        program2.innerHTML = '';
    }

    // Заполняем галерею
    const mainImage = document.getElementById('modalShowGalleryMain');
    const thumbsContainer = document.getElementById('modalShowGalleryThumbs');
    
    if (show.images && show.images.length > 0) {
        mainImage.src = show.images[0];
        mainImage.alt = show.name;
        
        thumbsContainer.innerHTML = '';
        show.images.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img;
            thumb.alt = `${show.name} - фото ${index + 1}`;
            thumb.className = index === 0 ? 'active' : '';
            thumb.addEventListener('click', () => {
                mainImage.src = img;
                thumbsContainer.querySelectorAll('img').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
            thumbsContainer.appendChild(thumb);
        });
    }

    // Показываем модальное окно
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Скроллим к началу модального окна
    const modalContent = modal.querySelector('.show-modal-content');
    if (modalContent) {
        modalContent.scrollTop = 0;
    }
}

// Закрытие модального окна
function closeShowModal() {
    const modal = document.getElementById('showModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Слайдер услуг
const servicesData = [
    {
        id: 1,
        name: 'Торты',
        price: 'от 2000 Р',
        subtitle: 'сладкое украшение на ваш праздник',
        features: [
            'цена указана за 1 кг.',
            'торты на День Рождения для девочек и мальчиков',
            'свадебные торты',
            'торт на юбилей',
            'торт на годовщину',
            'индивидуальный дизайн',
            'доставка'
        ]
    },
    {
        id: 2,
        name: 'Шары',
        price: 'от 2000 Р',
        subtitle: 'яркое оформление для любого события',
        features: [
            'количество шариков от 10 шт.',
            'любой цвет',
            'фотозона из воздушных шариков',
            'гелеевые шары',
            'формированные фигуры из шаров (структуры, арки, буквы, цифры)',
            'индивидуальный дизайн',
            'доставка'
        ]
    },
    {
        id: 3,
        name: 'Видеограф',
        price: 'от 2000 Р',
        subtitle: 'самые яркие моменты в эффектном видеоролике',
        features: [
            'длительность от 60 мин.',
            'профессиональная съемка',
            'монтаж и постпродакшн',
            'дополнительные услуги: съемка дрона, создание видеоклипа, слайд-шоу и презентации'
        ]
    },
    {
        id: 4,
        name: 'Фотографы',
        price: 'от 2000 Р',
        subtitle: 'памятные волшебные мгновения праздника',
        features: [
            'длительность от 60 мин.',
            'профессиональная съемка',
            'обработка и постпродакшн',
            'дополнительные услуги: печать фото, фотоальбом, слайд-шоу и презентации'
        ]
    },
    {
        id: 5,
        name: 'Фотозоны',
        price: 'расчет индивидуальный',
        subtitle: 'яркие и запоминающиеся уголки для фотосессий',
        features: [
            'разработка и дизайн',
            'изготовление и монтаж',
            'декорации и световые решения',
            'демонтаж'
        ]
    },
    {
        id: 6,
        name: 'Диджеи',
        price: 'от 2000 Р',
        subtitle: 'идеальная музыкальная атмосфера вашего мероприятия',
        features: [
            'длительность от 60 мин.',
            'подбор музыкальной программы',
            'ведения мероприятия',
            'использование профессионального оборудования',
            'координация с ведущими/аниматорами',
            'помощь в оформлении музыкальной части'
        ]
    },
    {
        id: 7,
        name: 'Декор и оформление',
        price: 'расчет индивидуальный',
        subtitle: 'подбор декора под любую тематику и стиль',
        features: [
            'консультация и дизайн-проект',
            'подбор материалов и элементов декора',
            'монтаж и оформление',
            'доставка и подготовка',
            'демонтаж и вынос'
        ]
    },
    {
        id: 8,
        name: 'Кейтеринг',
        price: 'расчет индивидуальный',
        subtitle: 'изысканное меню для любого мероприятия',
        features: [
            'разработка меню',
            'подготовка и сервировка',
            'доставка и оформление',
            'дополнительные услуги: обслуживание гостей (работа официантов, барменов)'
        ]
    }
];

// Получение иконки для услуги
function getServiceIcon(serviceId) {
    const icons = {
        1: '🎂',
        2: '🎈',
        3: '🎥',
        4: '📸',
        5: '📷',
        6: '🎵',
        7: '🎨',
        8: '🍽️'
    };
    return icons[serviceId] || '⭐';
}

// Получение изображения желудя для услуги
function getServiceImage(serviceId) {
    const images = {
        1: 'Материалы для сайта/Желуди для услуг/3 торт.png',
        2: 'Материалы для сайта/Желуди для услуг/4 шарики.png',
        3: 'Материалы для сайта/Желуди для услуг/5 видеограф.png',
        4: 'Материалы для сайта/Желуди для услуг/6 фотограф.png',
        5: 'Материалы для сайта/Желуди для услуг/7 фотозона.png',
        6: 'Материалы для сайта/Желуди для услуг/8 диджей.png',
        7: 'Материалы для сайта/Желуди для услуг/9 декоратор.png',
        8: 'Материалы для сайта/Желуди для услуг/10 повар.png'
    };
    return images[serviceId] || 'materials/shows/banner.jpg';
}

// Инициализация слайдера услуг
document.addEventListener('DOMContentLoaded', function() {
    const servicesSliderTrack = document.getElementById('servicesSliderTrack');
    const servicesSliderDots = document.getElementById('servicesSliderDots');
    const prevBtn = document.querySelector('.services-slider-prev');
    const nextBtn = document.querySelector('.services-slider-next');
    
    if (!servicesSliderTrack || !servicesSliderDots) return;
    
    let currentSlide = 0;
    const totalSlides = servicesData.length;
    
    // Получение количества слайдов для отображения
    function getSlidesToShow() {
        if (window.innerWidth <= 640) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }
    
    let slidesToShow = getSlidesToShow();
    
    // Создание карточек услуг
    function createServices() {
        servicesSliderTrack.innerHTML = '';
        servicesData.forEach((service) => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'show-card';
            serviceCard.dataset.serviceId = service.id;
            serviceCard.style.cursor = 'pointer';
            serviceCard.innerHTML = `
                <div class="show-image" style="background-image: url('${getServiceImage(service.id)}')"></div>
                <div class="show-content">
                    <h3>${service.name}</h3>
                    <p>${service.price}</p>
                    <div class="show-details">
                        <div class="show-detail">
                            <strong>Описание:</strong> ${service.subtitle}
                        </div>
                        ${service.features.slice(0, 3).map(feature => `
                            <div class="show-detail">
                                <strong>•</strong> ${feature}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            serviceCard.addEventListener('click', () => {
                openServiceModal(service);
            });
            servicesSliderTrack.appendChild(serviceCard);
        });
    }
    
    // Создание точек навигации
    function createDots() {
        servicesSliderDots.innerHTML = '';
        const dotsCount = Math.ceil(totalSlides / slidesToShow);
        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'services-dot';
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Перейти к слайду ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            servicesSliderDots.appendChild(dot);
        }
    }
    
    // Переход к слайду
    function goToSlide(slideIndex) {
        slidesToShow = getSlidesToShow();
        const dotsCount = Math.ceil(totalSlides / slidesToShow);
        if (slideIndex < 0) slideIndex = dotsCount - 1;
        if (slideIndex >= dotsCount) slideIndex = 0;
        
        currentSlide = slideIndex;
        
        const containerWidth = servicesSliderTrack.parentElement.offsetWidth;
        const gap = 30;
        const cardWidth = (containerWidth - gap * (slidesToShow - 1)) / slidesToShow;
        const offset = -currentSlide * (cardWidth + gap) * slidesToShow;
        servicesSliderTrack.style.transform = `translateX(${offset}px)`;
        
        // Обновление класса для карточек в слайдере
        document.querySelectorAll('.services-slider-track .show-card').forEach((card, index) => {
            card.style.flex = `0 0 calc(${100 / slidesToShow}% - ${gap * (slidesToShow - 1) / slidesToShow}px)`;
        });
        
        // Обновление активной точки
        document.querySelectorAll('.services-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Обновление при изменении размера окна
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            slidesToShow = getSlidesToShow();
            createDots();
            goToSlide(0);
        }, 250);
    });
    
    // Инициализация
    createServices();
    createDots();
    
    // Установка начальной позиции
    setTimeout(() => {
        goToSlide(0);
    }, 100);
    
    // Обработчики кнопок
    if (prevBtn) {
        prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    }
});

// Настройка модального окна аниматора
function setupAnimatorModal() {
    const modal = document.getElementById('animatorModal');
    const closeBtn = modal?.querySelector('.show-modal-close');
    const overlay = modal?.querySelector('.show-modal-overlay');
    const orderBtn = document.getElementById('modalAnimatorButton');
    const contactModal = document.getElementById('contactModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeAnimatorModal());
    }

    if (overlay) {
        overlay.addEventListener('click', () => closeAnimatorModal());
    }

    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            closeAnimatorModal();
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeAnimatorModal();
        }
    });
}

// Открытие модального окна аниматора
function openAnimatorModal(animator) {
    const modal = document.getElementById('animatorModal');
    if (!modal) return;

    document.getElementById('modalAnimatorName').textContent = animator.name;
    document.getElementById('modalAnimatorPrice').textContent = animator.price;
    document.getElementById('modalAnimatorDescription').textContent = animator.description;
    
    const programList = document.getElementById('modalAnimatorProgram');
    programList.innerHTML = '';
    animator.program.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        programList.appendChild(li);
    });

    const mainImage = document.getElementById('modalAnimatorGalleryMain');
    if (mainImage && animator.image) {
        mainImage.src = animator.image;
        mainImage.alt = animator.name;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна аниматора
function closeAnimatorModal() {
    const modal = document.getElementById('animatorModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Настройка модального окна услуги
function setupServiceModal() {
    const modal = document.getElementById('serviceModal');
    const closeBtn = modal?.querySelector('.show-modal-close');
    const overlay = modal?.querySelector('.show-modal-overlay');
    const orderBtn = document.getElementById('modalServiceButton');
    const contactModal = document.getElementById('contactModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeServiceModal());
    }

    if (overlay) {
        overlay.addEventListener('click', () => closeServiceModal());
    }

    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            closeServiceModal();
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeServiceModal();
        }
    });
}

// Открытие модального окна услуги
function openServiceModal(service) {
    const modal = document.getElementById('serviceModal');
    if (!modal) return;

    document.getElementById('modalServiceName').textContent = service.name;
    document.getElementById('modalServicePrice').textContent = service.price;
    document.getElementById('modalServiceDescription').textContent = service.subtitle;
    
    const programList = document.getElementById('modalServiceProgram');
    programList.innerHTML = '';
    service.features.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        programList.appendChild(li);
    });

    const mainImage = document.getElementById('modalServiceGalleryMain');
    if (mainImage) {
        mainImage.src = getServiceImage(service.id);
        mainImage.alt = service.name;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна услуги
function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Настройка модального окна пакета
function setupPackageModal() {
    const modal = document.getElementById('packageModal');
    const closeBtn = modal?.querySelector('.show-modal-close');
    const overlay = modal?.querySelector('.show-modal-overlay');
    const orderBtn = document.getElementById('modalPackageButton');
    const contactModal = document.getElementById('contactModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => closePackageModal());
    }

    if (overlay) {
        overlay.addEventListener('click', () => closePackageModal());
    }

    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            closePackageModal();
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closePackageModal();
        }
    });
}

// Открытие модального окна пакета
function openPackageModal(packageData) {
    const modal = document.getElementById('packageModal');
    if (!modal) return;

    document.getElementById('modalPackageName').textContent = packageData.name;
    document.getElementById('modalPackagePrice').textContent = packageData.price;
    document.getElementById('modalPackageDescription').textContent = packageData.description;
    
    const programList = document.getElementById('modalPackageProgram');
    programList.innerHTML = '';
    packageData.program.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        programList.appendChild(li);
    });

    const mainImage = document.getElementById('modalPackageGalleryMain');
    if (mainImage && packageData.image) {
        mainImage.src = packageData.image;
        mainImage.alt = packageData.name;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Закрытие модального окна пакета
function closePackageModal() {
    const modal = document.getElementById('packageModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

