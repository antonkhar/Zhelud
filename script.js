// Меню-бургер
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Плавный скролл по ссылкам
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Закрываем меню на мобильных
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за карточками услуг
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Наблюдаем за карточками событий
document.querySelectorAll('.event-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Наблюдаем за секцией "О нас"
const aboutSection = document.querySelector('.about-content');
if (aboutSection) {
    aboutSection.style.opacity = '0';
    aboutSection.style.transform = 'translateY(30px)';
    aboutSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(aboutSection);
}

// Анимация счетчиков статистики
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const target = parseInt(entry.target.dataset.target);
            animateCounter(entry.target, target);
            entry.target.dataset.animated = 'true';
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    statObserver.observe(stat);
});

// Эффект параллакса для шариков при скролле
let lastScrollTop = 0;
const floatingBalls = document.querySelector('.floating-balls');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (floatingBalls) {
        const balls = floatingBalls.querySelectorAll('.ball');
        balls.forEach((ball, index) => {
            const speed = (index + 1) * 0.5;
            const yPos = -(scrollTop * speed);
            ball.style.transform = `translateY(${yPos}px) rotate(${scrollTop * 0.1}deg)`;
        });
    }
    
    lastScrollTop = scrollTop;
});

// Изменение шапки при скролле
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Обработка формы контактов в модальном окне
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('contactName').value;
            const phone = document.getElementById('contactPhone').value;
            
            // Здесь можно добавить отправку данных на сервер
            console.log('Форма отправлена:', { name, phone });
            
            // Закрываем модальное окно
            const contactModal = document.getElementById('contactModal');
            if (contactModal) {
                contactModal.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // Очищаем форму
            contactForm.reset();
            
            // Можно показать сообщение об успешной отправке
            alert('Спасибо! Мы свяжемся с Вами в ближайшее время.');
        });
    }
});

// Обработка формы контактов (старая, если есть)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Здесь можно добавить отправку формы на сервер
        alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
        contactForm.reset();
    });
}

// Анимация плашек с листьями дуба при скролле
const plaqueObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        } else {
            entry.target.style.animationPlayState = 'paused';
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.oak-leaf-plaque').forEach(plaque => {
    plaqueObserver.observe(plaque);
});

// Интерактивные эффекты для цветных шариков в услугах
document.querySelectorAll('.ball-icon').forEach(ball => {
    ball.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2) rotate(360deg)';
        this.style.transition = 'transform 0.5s ease';
    });
    
    ball.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Плавное появление секций при загрузке страницы
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Добавление случайных позиций для плавающих шариков на мобильных
if (window.innerWidth < 768) {
    const balls = document.querySelectorAll('.floating-balls .ball');
    balls.forEach(ball => {
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        ball.style.left = randomX + '%';
        ball.style.top = randomY + '%';
    });
}

// Изменение текста кнопки для диапазона 969-1080px
const orderButton = document.querySelector('.hero-text .btn-primary span');
if (orderButton) {
    const originalText = orderButton.textContent;
    
    function updateButtonText() {
        const width = window.innerWidth;
        if (width >= 969 && width <= 1080) {
            orderButton.textContent = 'Заказать';
        } else {
            orderButton.textContent = originalText;
        }
    }
    
    window.addEventListener('resize', updateButtonText);
    updateButtonText();
}

// Данные для модального окна услуг
const serviceData = {
    '1': {
        title: 'Аниматор',
        description: 'Ищете профессиональных аниматоров для организации веселых и увлекательных мероприятий? Наши аниматоры сделают любой праздник особенным — будь то День Рождения, детский выпускной, корпоративное мероприятие, семейный праздник или особый сюрприз для близких.\n\nНас можно пригласить с выездом на дом, в детский садик, ресторан, детский центр, лофт или любую другую локацию по вашему выбору.\n\nМы предлагаем множество персонажей и программ, адаптированные под возраст участников и тематику события.',
        image: 'Материалы для сайта/Желуди для услуг/1 аниматор.png',
        price: '',
        buttonText: 'Выбрать персонажа',
        buttonAction: 'link',
        buttonLink: 'characters.html'
    },
    '2': {
        title: 'Шоу программа',
        description: 'Шоу-программы — это идеальное решение для незабываемого праздника: Дня Рождения, корпоратива, свадьбы или семейного торжества. Шоу мыльных пузырей, бумажная дискотека, серебряное и разноцветное шоу, научное химическое шоу и многие другие программы удивят и порадуют не только маленьких гостей, но и взрослых!\n\nШоу-программы могут быть как отдельными самостоятельными, так и дополнением к основной анимационной программе. Каждая программа разрабатывается индивидуально с учетом темы и пожеланий клиента.',
        image: 'Материалы для сайта/Желуди для услуг/2 шоу программа.png',
        price: '',
        buttonText: 'Подобрать шоу-программу',
        buttonAction: 'link',
        buttonLink: 'prices.html#shows-section'
    },
    '3': {
        title: 'Торт',
        description: 'Ищете красивый и вкусный торт? Мы предлагаем торты на любое мероприятие — День Рождения, свадьба, гендер-пати, годовщина, юбилей, крещение, корпоратив. У нас Вы подберете торт на любой вкус для девочки и мальчика, для мамы и папы! Мы следим за трендами, поэтому торт с короной и блёстками, а также торты с любым дизайном на гендер пати, для нас привычное дело! Все тортики изготовлены из свежих и натуральных ингредиентов по вашим пожеланиям, а цена зависит от размера, дизайна и сложности.\n\nОзнакомиться с каталогом или сделать торт на заказ с индивидуальным дизайном:',
        image: 'Материалы для сайта/Желуди для услуг/3 торт.png',
        price: '',
        buttonText: 'Заказать торт',
        buttonAction: 'contact'
    },
    '4': {
        title: 'Шарики',
        description: 'Наши услуги по оформлению шарами помогут создать незабываемую атмосферу на любом мероприятии — будь то День Рождения, девичник, свадьба, выписка, гендер пати, юбилей, корпоратив или любой другой торжественный момент. Шариками можно приятно удивить и порадовать не только детей, но взрослых — девушку, маму, папу, коллегу.\n\nМы предлагаем разнообразные декоративные решения с использованием воздушных шаров: от классических композиций до сложных арок, фигур, фотозон и тематических украшений. Наши профессиональные декораторы обеспечат высокое качество исполнения и индивидуальный подход к каждому проекту.',
        image: 'Материалы для сайта/Желуди для услуг/4 шарики.png',
        price: '',
        buttonText: 'Заказать шары',
        buttonAction: 'contact'
    },
    '5': {
        title: 'Видеограф',
        description: 'Самые яркие моменты вашего праздника в эффектном видеоролике! Снимем видео, которое Вы будете пересматривать вечно!',
        image: 'Материалы для сайта/Желуди для услуг/5 видеограф.png',
        price: 'от 2000 руб./час',
        buttonText: 'Выбрать видеографа',
        buttonAction: 'link',
        buttonLink: 'videographers.html'
    },
    '6': {
        title: 'Фотограф',
        description: 'Запечатлите волшебные мгновения торжества навсегда! Качественные и эмоциональные фото на любом мероприятии — свадьба, семейный праздник, День Рождения или корпоратив!',
        image: 'Материалы для сайта/Желуди для услуг/6 фотограф.png',
        price: 'от 2000 руб./час',
        buttonText: 'Выбрать фотографа',
        buttonAction: 'link',
        buttonLink: 'photographers.html'
    },
    '7': {
        title: 'Фотозона',
        description: 'Наше агентство предлагает оригинальные и тематические фотозоны, которые станут центральным элементом вашего мероприятия. Вы можете заказать у нас оформление фотозоны для любого торжества: День Рождения, свадьба, гендер пати, юбилей, открытие магазина, выписка из роддома, корпоратив и многое другое.\n\nМы разрабатываем уникальные фотозоны под любую тематику — от сказочных и романтичных до стильных и креативных. Создание фотозоны станет отличным решение для фотосессий, развлечения гостей и создания незабываемых моментов, которые навсегда останутся в памяти.',
        image: 'Материалы для сайта/Желуди для услуг/7 фотозона.png',
        price: '',
        buttonText: 'Заказать фотозону',
        buttonAction: 'contact'
    },
    '8': {
        title: 'Диджей',
        description: 'Идеальная музыкальная атмосфера вашего мероприятия!',
        image: 'Материалы для сайта/Желуди для услуг/8 диджей.png',
        price: 'от 2000 руб./час',
        buttonText: 'Выбрать диджея',
        buttonAction: 'link',
        buttonLink: 'djs.html'
    },
    '9': {
        title: 'Декор и оформление',
        description: 'Наши специалисты создадут атмосферу, которая подчеркнет тематику и стиль вашего мероприятия. Оформляем декор для любого праздника: свадьба, День Рождения, юбилей, гендер пати, крещение, корпоратив. Создаем декор для всех — для девочек и мальчиков разных возрастов!\n\nМы предлагаем широкий спектр решений: от элегантных и классических до ярких и креативных дизайн-композиций. Используем качественные материалы, декорационные элементы и современные техники, чтобы ваше событие выглядело зрелищным и гармоничным.',
        image: 'Материалы для сайта/Желуди для услуг/9 декоратор.png',
        price: '',
        buttonText: 'Заказать декор',
        buttonAction: 'contact'
    },
    '10': {
        title: 'Кейтеринг',
        description: 'Мы предлагаем разнообразные меню, включающие горячие и холодные блюда, закуски, десерты и напитки, разработанные профессиональными поварами с учетом ваших предпочтений, темы и масштаба мероприятия. Заказать кейтеринг можно на любой праздник — будь то банкет, корпоратив, свадьба, частные вечеринки, детские праздники, Дни Рождения, презентации. Вся еда подается с эстетичным оформлением и вниманием к деталям — чтобы не только радовать вкусом, но и создавать красивую атмосферу.',
        image: 'Материалы для сайта/Желуди для услуг/10 повар.png',
        price: '',
        buttonText: 'Заказать кейтеринг',
        buttonAction: 'contact'
    }
};

// Функция проверки существования изображения
function checkImageExists(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

// Открытие модального окна услуги
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    const modal = document.getElementById('serviceModal');
    const modalImage = document.getElementById('modalServiceImage');
    const modalTitle = document.getElementById('modalServiceTitle');
    const modalDescription = document.getElementById('modalServiceDescription');
    const modalPrice = document.getElementById('modalServicePrice');
    let modalButton = document.getElementById('modalServiceButton');
    const modalClose = document.querySelector('.service-modal-close');
    const modalOverlay = document.querySelector('.service-modal-overlay');
    
    if (!modal || !modalImage || !modalTitle || !modalDescription || serviceCards.length === 0) {
        return;
    }
    
    serviceCards.forEach(card => {
        card.addEventListener('click', async function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const serviceId = this.getAttribute('data-service');
            const service = serviceData[serviceId];
            
            if (service) {
                modalTitle.textContent = service.title;
                modalDescription.textContent = service.description;
                
                // Устанавливаем цену
                if (modalPrice && service.price) {
                    modalPrice.textContent = service.price;
                    modalPrice.style.display = 'block';
                } else if (modalPrice) {
                    modalPrice.style.display = 'none';
                }
                
                // Устанавливаем кнопку
                if (service.buttonText) {
                    // Получаем актуальную ссылку на кнопку
                    modalButton = document.getElementById('modalServiceButton');
                    if (modalButton) {
                        modalButton.textContent = service.buttonText;
                        modalButton.style.display = 'block';
                        
                        // Удаляем все предыдущие обработчики
                        const newButton = modalButton.cloneNode(true);
                        modalButton.parentNode.replaceChild(newButton, modalButton);
                        modalButton = newButton;
                        
                        // Добавляем обработчик в зависимости от типа действия
                        if (service.buttonAction === 'link') {
                            modalButton.addEventListener('click', () => {
                                window.location.href = service.buttonLink;
                            });
                        } else if (service.buttonAction === 'contact') {
                            modalButton.addEventListener('click', () => {
                                modal.classList.remove('active');
                                document.body.style.overflow = '';
                                const contactModal = document.getElementById('contactModal');
                                if (contactModal) {
                                    contactModal.classList.add('active');
                                }
                            });
                        }
                    }
                } else {
                    modalButton = document.getElementById('modalServiceButton');
                    if (modalButton) {
                        modalButton.style.display = 'none';
                    }
                }
                
                // Проверяем существование изображения, если нет - используем плейсхолдер
                const imageExists = await checkImageExists(service.image);
                if (imageExists) {
                    modalImage.src = service.image;
                    modalImage.alt = service.title;
                } else {
                    // Используем плейсхолдер
                    modalImage.src = `https://via.placeholder.com/600x400/9B51E0/FFFFFF?text=${encodeURIComponent(service.title)}`;
                    modalImage.alt = service.title;
                }
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Закрытие модального окна
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
});

// Модальное окно обратной связи
document.addEventListener('DOMContentLoaded', function() {
    const contactBtn = document.getElementById('contactBtn');
    const heroContactBtn = document.getElementById('heroContactBtn');
    const contactModal = document.getElementById('contactModal');
    const contactModalClose = document.querySelector('.contact-modal-close');
    const contactModalOverlay = document.querySelector('.contact-modal-overlay');
    
    if (!contactModal) {
        return;
    }
    
    // Функция открытия модального окна
    function openContactModal(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Функция закрытия модального окна
    function closeContactModal() {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Открытие модального окна по кнопке в шапке
    if (contactBtn) {
        contactBtn.addEventListener('click', openContactModal);
    }
    
    // Открытие модального окна по кнопке в hero секции
    if (heroContactBtn) {
        heroContactBtn.addEventListener('click', openContactModal);
    }
    
    // Обработка всех ссылок на #contacts и index.html#contacts
    const contactLinks = document.querySelectorAll('a[href="#contacts"], a[href*="#contacts"]');
    contactLinks.forEach(link => {
        link.addEventListener('click', openContactModal);
    });
    
    // Закрытие модального окна
    if (contactModalClose) {
        contactModalClose.addEventListener('click', closeContactModal);
    }
    
    if (contactModalOverlay) {
        contactModalOverlay.addEventListener('click', closeContactModal);
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    });
});

// Слайдер отзывов
const reviewsData = [
    {
        name: 'Виктория',
        text: 'Оставляю отзыв, после проведенного дня рождения доченьки. У нас была леди баг. Ну, что сказать -это просто ракета, бомба, петарда💥. Настолько леди баг выложилась, было видно, что для нее -это не просто работа, а призвание, а это не всем дано. Настолько было все душевно, празднично, с любовью к детям. Я в восторге. Было весело для детей разного возраста. В том году мы заказывали человека паука и думала, что его никто не переплюнет 😁, а в этот раз мне понравилось больше. Я желаю вам только процветания в вашем деле и больше клиентов, заказов. Вы крутые ребята 👍 спасибо вам, что разделили с нами наш праздник ! Это был лучший день из лучших!'
    },
    {
        name: 'Дарья',
        text: 'Спасибо большое праздничному агентству «Желудь» за радость, веселье и настоящий праздник для детей!!!☺️🎉 ребята оправдали доверие, Фиксики были супер! Дети получили удовольствие, а взрослые радовались вместе с ними! Костюмы красивые, опрятные, весь инвентарь для игр чистый, свежий, что тоже важно. Отдельное спасибо за видео! Процветания Вам и всего самого доброго!'
    },
    {
        name: 'Елена',
        text: 'Заказывали персонажа Скай и Гонщика ребёнку на др в садик. Договорились быстро, на сообщения отвечают вежливо, развёрнуто, быстро. Приехали в назначенный день вовремя, костюмы чистенькие, соответствуют фото. Игры и активные, и мыльные пузыри, и в конце шарики каждому ребёнку. Детишки, да и воспитатели, остались довольны. Через 3ч уже аниматоры скинули видео с праздника. Благодарю за работу и ответственный подход!'
    },
    {
        name: 'Ирина',
        text: 'Ребята большие молодцы 👏 Рассматривала многие варианты, но остановилась на этом и не пожалела. Цены на услуги немного ниже других предложений. Дети были вовлечены все несмотря на возрастной разброс от 6 до 15 лет, было интересно даже взрослым. Если ещё будет необходимость обращаться к аниматорам, то однозначно Праздничное агентство Жёлудь 🌰!'
    },
    {
        name: 'Кристина',
        text: 'Отличные ребята ! Провели день рождения в детском саду. Весело , задорно, дети были в восторге. Плюс бонусом получили милое фото и видео . Очень приятно . Спасибо за праздник!'
    },
    {
        name: 'Елена',
        text: 'Очень хороший праздник для детей был устроен ребятами из агентства "Жёлудь" спасибо Вам веселой настроение )))) были дети разных возрастов но всем было весело!!!'
    },
    {
        name: 'София',
        text: 'Ребята огромное спасибо за проведённый праздник. Все соответствовал договорённости, учли все пожелания. Аниматор очень внимательный и умеет ладится детьми, ни кого не оставлял без внимания.'
    },
    {
        name: 'Ольга',
        text: 'Замечательная единорожка приходила к нам на праздник! Красивый костюм, веселые интересные конкурсы, детки остались очень довольны. Спасибо большое!'
    },
    {
        name: 'Роза',
        text: 'Вызывала Щенячий Патруль, приехали ребята в Новочеркасск. Во время, без опозданий. Очень приятные ребята, праздник ребенка провели просто на ура!!!спасибо огромное вам! Рекомендую агентство всем!'
    },
    {
        name: 'Ксения',
        text: 'Ребята большие молодцы, ответственные и любящие свою работу ) Волшебной красоты Эльза впечатлила, детки в восторге) взрослые тоже) Все прошло очень душевно, рекомендую. Желаю вам творческих успехов, процветания. До новых встреч❤️'
    },
    {
        name: 'Наталья',
        text: 'Спасибо огромное праздник прошел супер, аниматоры замечательные. Понравилось не только детям , но и взрослым 🫶. Рекомендую. Будем обращаться и не раз 🤝🥳🥳🥳. От ребят был приятный бонус по окончанию ( мини видео праздника ) что приятно удивило 🫶 без доп. Расходов . Благодарю 🙏 оценка 10 из 5 😘'
    },
    {
        name: 'Татьяна',
        text: 'Отличные ребята, заинтересовали всех малышей разного возраста. Все было очень здорово)'
    },
    {
        name: 'Анастасия',
        text: 'Квинтэссенция аниматорского искусства! Быстро реагировали на сообщения, провели анкетирование перед праздником, уточнили все детали, сразу обозначили стоимость и пошли на встречу по редакции конкурсов. Сделали бесплатно классные видео и фото самых значимых этапов праздника. Ростислав - чудесный организатор! Человек паук- настоящий актёр, легко влился в коллектив из 15 детей в возрасте от 5 до 7 лет! Идеально провел 2-х часовую программу. Фея с шоу мыльных пузырей -всеобщий восторг! Всем уделила внимание, красиво провела шоу и очень душевно вынесла торт! Самая лучшая команда аниматоров с которой приходилось сотрудничать! На других детских праздниках аниматоры были гораздо "слабее". А тут все, от заботливого отношения, до безопасных игр и улаживание лёгких перепалок наших спиногрызов🤣🤣 Умнички, спасибо большое за ваш труд и наш незабываемый праздник!'
    },
    {
        name: 'Вилена',
        text: 'Замечательный ребята. Общение уважительное, уточняют все нюансы , особенности мероприятия. Прибыли вовремя , дети в восторге! Спасибо большое ! Обратимся ещё )'
    },
    {
        name: 'Алена',
        text: 'Спасибо большое ребятам! Это наш первый опыт, и мы остались очень довольны, сами окунулись в детство и праздничную атмосферу! Ведущий имеет явный талант общения с детками! Рекомендую и буду обращаться еще 🌟🫶😇'
    },
    {
        name: 'Наталья',
        text: 'Огромное спасибо за счастливые лица детей, на детском дне рождении 💗ребенок остался в восторге 😛 рекомендую!'
    },
    {
        name: 'Сергей',
        text: 'Огромное спасибо ребята, вам, за праздник! Ребенок счастлив, атмосферу праздника чувствовал весь детский сад!очень всем рекомендую! Вы молодцы! Спасибо!'
    },
    {
        name: 'Надежда',
        text: 'Всё супер, деткам очень понравилось, спасибо вам за ваш труд🤗'
    },
    {
        name: 'Марина',
        text: 'Спасибо аниматорами за праздник! Дети были в восторге! Куроми была супер, активная, энергичная, заводная!!!! Игры и развлечения с детьми! Мыльные пузыри, блеск тату. Все супер! Рекомендую!!!!!'
    },
    {
        name: 'Анастасия',
        text: 'Всем большое ребятам за такой великолепный праздник. Всем очень понравилось. Ребёнок счастлив. Соседи в восторге и взяли на заметку такой хороший сервис.'
    },
    {
        name: 'Вероника',
        text: 'В детский сад к нам на праздник приходили леди баг и супер кот, всё прошло хорошо и весело, приятно было получить фото с подписью Супер Кота в подарок 🩷'
    },
    {
        name: 'Лилия',
        text: 'Все прошло отлично! С самого начала общения - подробные развёрнутые ответы и сообщения, что очень комфортно. Аниматор создал прекрасное настроение и детям и родителям. Были услышаны маленькие пожелания. В паре работал ассистент, который помогал технически, что позволяло аниматору оставаться в образе и не отвлекаться.'
    },
    {
        name: 'Елена',
        text: 'Праздновали день Рождения в стиле футбол. Аниматор футболист очень-очень понравился, легко организовал детей, программа увлекательная, с улыбками и настоящим весельем. Дети и родители остались в восторге. По итогу мероприятия смонтировали и прислали видео, что крайне приятно удивило. Уверена, что будем обращаться еще)'
    },
    {
        name: 'Кристина',
        text: 'Спасибо большое за праздник ребёнку, все очень понравилось! Подход отличный, праздник удался, было весело, много разных конкурсов, красивые тату, самое главное именинник доволен👍'
    },
    {
        name: 'Анна',
        text: 'Спасибо большое за прекрасное проведения мероприятия, заказала Маршала и Гонщика. Очень интересная, занимательная программа. Красивые костюмы. Дети были в восторге и взрослые тоже!'
    },
    {
        name: 'Анастасия',
        text: 'Все прошло замечательно, весело, задорно и очень интересно для детей и даже родителей! Очень благодарны аниматорам! Профессионалы! Всем несомненно рекомендую! Успехов Вам!!!!!'
    },
    {
        name: 'Регина',
        text: 'Спасибо большое за праздник 🤗 дети были восторге. Все было круто и весело 😊'
    },
    {
        name: 'Оксана',
        text: 'Спасибо большое аниматору Единорожка! Дочка была в восторге! Все понравилось! Обязательно в следующем году обратимся к Вам снова!'
    },
    {
        name: 'Юлия',
        text: 'Очень замечательные ребята! Замечательная ведущая, яркая и позитивная! Благодаря им праздник получился очень весёлым! Именинница и ее гости остались довольны! Спасибо за замечательный праздник! Будем обращаться ещё!'
    },
    {
        name: 'Карина',
        text: 'Спасибо большое за праздник ребёнку, очень понравился подход! Ребята молодцы очень весело, много разных игр, музыка и конечно самое главное что именинник доволен👍'
    },
    {
        name: 'Дарья',
        text: 'Больше всего понравилось — это подход и пунктуальность! Сам праздник прошел отлично, ребенок очень хотел увидеть человека паука и остался довольным🥰'
    },
    {
        name: 'Валерия',
        text: 'Очень довольны праздником, который нам организовали! Конкурсы были интересные, детки в восторге!)Спасибо!'
    },
    {
        name: 'Андрей',
        text: 'Все было отлично, быстро и качественно, все что обговаривалось. Все прошло замечательно'
    }
];

// Инициализация слайдера отзывов
document.addEventListener('DOMContentLoaded', function() {
    const reviewsSliderTrack = document.getElementById('reviewsSliderTrack');
    const reviewsSliderDots = document.getElementById('reviewsSliderDots');
    const prevBtn = document.querySelector('.reviews-slider-prev');
    const nextBtn = document.querySelector('.reviews-slider-next');
    
    if (!reviewsSliderTrack || !reviewsSliderDots) return;
    
    let currentSlide = 0;
    const totalSlides = reviewsData.length;
    
    // Получение количества слайдов для отображения в зависимости от размера экрана
    function getSlidesToShow() {
        if (window.innerWidth <= 640) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }
    
    let slidesToShow = getSlidesToShow();
    
    // Создание отзывов
    function createReviews() {
        reviewsSliderTrack.innerHTML = '';
        reviewsData.forEach((review, index) => {
            const reviewCard = document.createElement('div');
            reviewCard.className = 'review-card';
            reviewCard.innerHTML = `
                <div class="review-stars">
                    <span class="star">★</span>
                    <span class="star">★</span>
                    <span class="star">★</span>
                    <span class="star">★</span>
                    <span class="star">★</span>
                </div>
                <p class="review-text">${review.text}</p>
                <div class="review-author">${review.name}</div>
            `;
            reviewsSliderTrack.appendChild(reviewCard);
        });
    }
    
    // Создание точек навигации
    function createDots() {
        reviewsSliderDots.innerHTML = '';
        const dotsCount = Math.ceil(totalSlides / slidesToShow);
        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'reviews-dot';
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Перейти к слайду ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            reviewsSliderDots.appendChild(dot);
        }
    }
    
    // Переход к слайду
    function goToSlide(slideIndex) {
        slidesToShow = getSlidesToShow();
        const dotsCount = Math.ceil(totalSlides / slidesToShow);
        if (slideIndex < 0) slideIndex = dotsCount - 1;
        if (slideIndex >= dotsCount) slideIndex = 0;
        
        currentSlide = slideIndex;
        
        // Расчет смещения: сдвигаем на количество слайдов, умноженное на ширину одного слайда
        // Ширина одного слайда = 100% / количество слайдов + gap
        const containerWidth = reviewsSliderTrack.parentElement.offsetWidth;
        const gap = 30; // gap в пикселях
        const cardWidth = (containerWidth - gap * (slidesToShow - 1)) / slidesToShow;
        const offset = -currentSlide * (cardWidth + gap);
        reviewsSliderTrack.style.transform = `translateX(${offset}px)`;
        
        // Обновление активной точки
        document.querySelectorAll('.reviews-dot').forEach((dot, index) => {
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
    createReviews();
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
    
    // Автопрокрутка (опционально)
    let autoSlideInterval;
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }
    
    // Запуск автопрокрутки
    startAutoSlide();
    
    // Остановка при наведении
    const reviewsSlider = document.querySelector('.reviews-slider');
    if (reviewsSlider) {
        reviewsSlider.addEventListener('mouseenter', stopAutoSlide);
        reviewsSlider.addEventListener('mouseleave', startAutoSlide);
    }
});

// Анимация смены изображений в hero секции
document.addEventListener('DOMContentLoaded', function() {
    const heroImages = document.querySelectorAll('.hero-characters');
    if (heroImages.length === 0) return;
    
    let currentImageIndex = 0;
    const totalImages = heroImages.length;
    
    function switchImage() {
        // Убираем класс active с текущего изображения
        heroImages[currentImageIndex].classList.remove('active');
        
        // Переходим к следующему изображению
        currentImageIndex = (currentImageIndex + 1) % totalImages;
        
        // Добавляем класс active к новому изображению
        heroImages[currentImageIndex].classList.add('active');
    }
    
    // Переключаем изображения каждые 4 секунды
    setInterval(switchImage, 4000);
});

// Слайдер услуг на главной странице
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('indexServicesSliderTrack');
    const dots = document.getElementById('indexServicesSliderDots');
    const prevBtn = document.querySelector('.index-services-slider-prev');
    const nextBtn = document.querySelector('.index-services-slider-next');

    if (!track || !dots) return;

    let currentSlide = 0;
    let slidesToShow = 0;
    const gap = 30;

    function getSlidesToShow() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 0;
    }

    function createDots() {
        dots.innerHTML = '';
        if (slidesToShow === 0) return;

        const totalSlides = track.querySelectorAll('.service-card').length;
        const dotsCount = Math.ceil(totalSlides / slidesToShow);

        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'services-dot';
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Перейти к слайду ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dots.appendChild(dot);
        }
    }

    function updateCardHeights() {
        const cards = Array.from(track.querySelectorAll('.service-card'));
        if (cards.length === 0) return;

        cards.forEach((card) => {
            card.style.height = 'auto';
        });

        const maxHeight = Math.max(...cards.map((card) => card.offsetHeight));
        cards.forEach((card) => {
            card.style.height = `${maxHeight}px`;
        });
    }

    function goToSlide(slideIndex) {
        if (slidesToShow === 0) {
            track.style.transform = '';
            return;
        }

        const totalSlides = track.querySelectorAll('.service-card').length;
        const dotsCount = Math.ceil(totalSlides / slidesToShow);
        if (slideIndex < 0) slideIndex = dotsCount - 1;
        if (slideIndex >= dotsCount) slideIndex = 0;

        currentSlide = slideIndex;

        const containerWidth = track.parentElement.offsetWidth;
        const cardWidth = (containerWidth - gap * (slidesToShow - 1)) / slidesToShow;
        const offset = -currentSlide * (cardWidth + gap) * slidesToShow;
        track.style.transform = `translateX(${offset}px)`;

        track.querySelectorAll('.service-card').forEach((card) => {
            card.style.flex = `0 0 calc(${100 / slidesToShow}% - ${gap * (slidesToShow - 1) / slidesToShow}px)`;
        });

        updateCardHeights();

        dots.querySelectorAll('.services-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function updateSlider() {
        slidesToShow = getSlidesToShow();
        if (slidesToShow === 0) {
            track.style.transform = '';
            track.querySelectorAll('.service-card').forEach((card) => {
                card.style.flex = '';
                card.style.height = '';
            });
            dots.innerHTML = '';
            return;
        }

        createDots();
        goToSlide(currentSlide);
        requestAnimationFrame(updateCardHeights);
    }

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateSlider, 200);
    });

    updateSlider();

    if (prevBtn) {
        prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    }
});
