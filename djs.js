// Данные диджеев
const djsData = [
    {
        id: 1,
        name: 'DJ FRANLIZ',
        level: 'Диджей',
        price: '4500/час',
        experience: '2 года',
        equipment: 'Контроллер DDJ flx 4, ноутбук MacBook',
        style: 'Любой, от классики до современных хитов',
        about: 'Меня зовут Лиза и многие меня знают по моим соц.сетям, которые я активно веду. Меня узнают по ярким сводкам, которые регулярно собирают миллионы просмотров. Моя энергия и стиль делают каждое выступление неповторимым, а моя музыка — запоминающейся. Я выступаю на крупнейших молодежных фестивалях в разных городах, собирая аудитории от 3500 человек. Со мной Ваше мероприятие станет громким, ярким и со вкусом!',
        photo: 'materials/staff/DJ/1.  DJ FRANLIZ/Фотоматериалы (15 фото + лицевая)/Личное_фото.JPG',
        works: [
            'materials/staff/DJ/1.  DJ FRANLIZ/Фотоматериалы (15 фото + лицевая)/1.jpg',
            'materials/staff/DJ/1.  DJ FRANLIZ/Фотоматериалы (15 фото + лицевая)/2.jpg',
            'materials/staff/DJ/1.  DJ FRANLIZ/Фотоматериалы (15 фото + лицевая)/3.jpg',
            'materials/staff/DJ/1.  DJ FRANLIZ/Фотоматериалы (15 фото + лицевая)/4.jpg',
            'materials/staff/DJ/1.  DJ FRANLIZ/Фотоматериалы (15 фото + лицевая)/5.jpg'
        ]
    },
    {
        id: 2,
        name: 'DJ VITALY ZEE',
        level: 'Диджей',
        price: '5000/час',
        experience: '13 лет',
        equipment: 'Контроллер DDJ REV 5, ноутбук, наушники',
        style: 'House, pop, R&B, disco, funk, afro и другие',
        about: 'Меня зовут Виталий и я профессиональный диджей с богатым опытом работы на различных мероприятиях и проектах. За эти годы я успел поработать как на камерных встречах, так и на крупных фестивалях известных брендов и компаний, как MANTERA GROUP, курорт Красная Поляна, Marriott Sochi, Novotel Resort, Сочи Парк Отель, 13 Beauty by Timati, стадион "ФИШТ", Всероссийское фестивальное движение «LT FEST» и многие другие. Я люблю создавать настроение и делаю каждое мероприятие особенным благодаря качественной музыке и профессиональному подходу!',
        photo: 'materials/staff/DJ/2. DJ VITALY ZEE/Фотоматериалы (15 фото + лицевая)/Фото_личное.jpg',
        works: [
            'materials/staff/DJ/2. DJ VITALY ZEE/Фотоматериалы (15 фото + лицевая)/1.jpg',
            'materials/staff/DJ/2. DJ VITALY ZEE/Фотоматериалы (15 фото + лицевая)/2.jpg',
            'materials/staff/DJ/2. DJ VITALY ZEE/Фотоматериалы (15 фото + лицевая)/3.jpg',
            'materials/staff/DJ/2. DJ VITALY ZEE/Фотоматериалы (15 фото + лицевая)/4.jpg',
            'materials/staff/DJ/2. DJ VITALY ZEE/Фотоматериалы (15 фото + лицевая)/5.jpg'
        ]
    },
    {
        id: 3,
        name: 'DJ DEKSTAR',
        level: 'Диджей',
        price: '6000/час',
        experience: '12 лет',
        equipment: 'Контроллер Pioneer, ноутбук',
        style: 'Любой, но предпочтительно deep hause, club hause, tech hause, progressive hause',
        about: 'Меня зовут Александр и я профессиональный диджей с 12-летним опытом работы. За годы своей карьеры я выступал в самых разных форматах: от ресторанов, баров и ночных клубов до закрытых и частных мероприятий. Мой опыт помогает создавать уникальную атмосферу и подбирать музыку, которая идеально подойдет любой аудитории. Несколько лет я работал за границей — в Чехии и Таиланде, что расширило мой взгляд на музыку и умение адаптироваться к разным культурным контекстам и требованиям клиентов. Моя главная задача — сделать ваше мероприятие ярким, зарядить настроение и создать атмосферу, которая останется в памяти надолго.',
        photo: 'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/Фото_личное.jpg',
        works: [
            'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/2.jpg',
            'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/3.jpg',
            'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/4.jpg',
            'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/5.jpg',
            'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/6.jpg',
            'materials/staff/DJ/3. DJ DEKSTAR/Фотоматериалы (15 фото + лицевая)/7.jpg'
        ]
    }
];

// Инициализация страницы
document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('djsGrid');
    if (!grid) return;

    // Создаем карточки диджеев
    djsData.forEach(dj => {
        const card = document.createElement('div');
        card.className = 'specialist-card';
        card.setAttribute('data-specialist-id', dj.id);
        
        card.innerHTML = `
            <div class="specialist-card-image">
                <img src="${dj.photo}" alt="${dj.name}">
            </div>
            <div class="specialist-card-content">
                <h3 class="specialist-card-name">${dj.name}</h3>
                <p class="specialist-card-level">${dj.level}</p>
                <div class="specialist-card-price">${dj.price}</div>
            </div>
        `;
        
        card.addEventListener('click', () => openSpecialistModal(dj));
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
    const style = document.getElementById('modalSpecialistStyle');
    const about = document.getElementById('modalSpecialistAbout');
    const button = document.getElementById('modalSpecialistButton');

    if (!modal) return;

    // Заполняем данные
    name.textContent = specialist.name;
    experience.textContent = specialist.experience;
    equipment.textContent = specialist.equipment;
    if (style) style.textContent = specialist.style;
    about.textContent = specialist.about;
    button.textContent = 'Пригласить';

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

    // Обработчик кнопки пригласить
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

