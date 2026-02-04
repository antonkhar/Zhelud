// Данные персонажей
const charactersData = [
    // Персонажи для мальчиков
    {
        id: 1,
        name: 'Человек Паук',
        emoji: '🕷️',
        color: 'red',
        age: 'от 3 лет',
        filter: 'boys',
        shortDescription: 'Супергерой, обучающий суперспособностям',
        description: 'Аниматор в костюме Человека Паука даст возможность детям почувствовать себя настоящими супергероями, поучаствовать в интересных конкурсах и пройти увлекательные миссии! Супергерой поделится своей силой, проверит скорость, мощь, ловкость и интеллект, а также покажет и обучит детей всем суперспособностям',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/spiderman/1.jpg',
            'materials/characters/spiderman/2.jpg',
            'materials/characters/spiderman/3.jpg',
            'materials/characters/spiderman/4.jpg'
        ]
    },
    {
        id: 2,
        name: 'Трансформер Бамблби',
        emoji: '🤖',
        color: 'yellow',
        age: 'от 3 лет',
        filter: 'boys',
        shortDescription: 'Робот со сверхсилой и мощью. Друг Оптимус Прайма',
        description: 'Аниматор в образе популярного трансформера Бамблби создаст атмосферу приключений, захватывающих игр и командных заданий. Дети смогут проявить себя в разных увлекательных испытаниях и проверить свою силу, ловкость, скорость и интеллект. Дополнительно к Бамблби можно пригласить второго Трансформера Оптимус Прайм',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/bumblebee/1.jpg',
            'materials/characters/bumblebee/2.jpg',
            'materials/characters/bumblebee/3.jpg',
            'materials/characters/bumblebee/4.jpg'
        ]
    },
    {
        id: 3,
        name: 'Оптимус Прайм',
        emoji: '🤖',
        color: 'blue',
        age: 'от 3 лет',
        filter: 'boys',
        shortDescription: 'Робот со сверхсилой и мощью. Друг Бамблби',
        description: 'Аниматор в образе популярного трансформера Оптимус Прайм создаст атмосферу приключений, захватывающих игр и командных заданий. Дети смогут проявить себя в разных увлекательных испытаниях и продемонстрировать свою суперсилу: ловкость, скорость и интеллект. В пару к Оптимус Прайму можно пригласить второго Трансформера Бамблби!',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/optimus/1.jpg',
            'materials/characters/optimus/2.jpg',
            'materials/characters/optimus/3.jpg',
            'materials/characters/optimus/4.jpg'
        ]
    },
    {
        id: 4,
        name: 'Гонщик',
        emoji: '🐕',
        color: 'blue',
        age: 'от 2 лет',
        filter: 'boys',
        shortDescription: 'Щенок-полицейский из Щенячьего патруля',
        description: 'Аниматор в образе Гонщика из Щенячьего патруля создаст реалистичную атмосферу тематических приключений из мультика: ребята отправятся по следам Щенячьего патруля чтобы выполнить разные задания от Райдера – найти рюкзачок, который потеряла Скай, помочь Маршалу потушить пожар и, конечно же, поиграть и повеселиться! Дополнительно к этому персонажу можно пригласить Скай и Маршала',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/chase/1.jpg',
            'materials/characters/chase/2.jpg',
            'materials/characters/chase/3.jpg',
            'materials/characters/chase/4.jpg'
        ]
    },
    {
        id: 5,
        name: 'Маршал',
        emoji: '🐕',
        color: 'red',
        age: 'от 2 лет',
        filter: 'boys',
        shortDescription: 'Щенок-пожарный из Щенячьего патруля',
        description: 'Аниматор в образе Маршала из Щенячьего патруля создаст реалистичную атмосферу тематических приключений из мультика: ребята отправятся по следам Щенячьего патруля чтобы выполнить разные задания от Райдера – найти рюкзачок, который потеряла Скай, помочь Маршалу потушить пожар и, конечно же, поиграть и повеселиться! Дополнительно к этому персонажу можно пригласить Скай и Гонщика',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/marshall/1.jpg',
            'materials/characters/marshall/2.jpg',
            'materials/characters/marshall/3.jpg',
            'materials/characters/marshall/4.jpg'
        ]
    },
    {
        id: 6,
        name: 'Супер Кот',
        emoji: '🐱',
        color: 'black',
        age: 'от 3 лет',
        filter: 'boys',
        shortDescription: 'Смелый супергерой из Парижа. Друг Леди Баг',
        description: 'Детский аниматор воплотит образ супергероя, защищающего свой родной город Париж, создаст атмосферу приключений, героических игр и командных заданий, чтобы одолеть главного злодея – Бражника! Дополнительно к этому персонажу можно пригласить Леди Баг',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/supercat/1.jpg',
            'materials/characters/supercat/2.jpg',
            'materials/characters/supercat/3.jpg',
            'materials/characters/supercat/4.jpg'
        ]
    },
    {
        id: 7,
        name: 'Блогер-ведущий',
        emoji: '📱',
        color: 'purple',
        age: 'от 7 лет',
        filter: 'boys',
        shortDescription: 'Блогерская вечеринка для самых современных',
        description: 'Блогер-пати – стильная и яркая праздничная программа 2026 года! Аниматор вместе с ребятами споют современные песни в микрофон, станцуют самые крутые танцы, найдут пароль от Wi-Fi и выполнят классные челленджи! Дополнительно можно пригласить второго блоггера (девушку)',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'крутые челленджи',
            'караоке-баттл',
            'гонорар за тусовку',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/blogger-boy/1.jpg',
            'materials/characters/blogger-boy/2.jpg',
            'materials/characters/blogger-boy/3.jpg',
            'materials/characters/blogger-boy/4.jpg'
        ]
    },
    {
        id: 8,
        name: 'Футболист',
        emoji: '⚽',
        color: 'green',
        age: 'от 7 лет',
        filter: 'boys',
        shortDescription: 'Футбольная вечеринка для самых спортивных',
        description: 'Аниматор футболист превратит детский праздник в захватывающее спортивное приключение. Юных спортсменов ждут спортивные эстафеты, викторины, настоящий футбольный матч и серия пенальти',
        program1h: [
            'поздравление от любимого героя',
            'футбольная разминка',
            'викторины и эстафеты',
            'футбольный матч',
            'серия пенальти',
            'награждение',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/footballer/1.jpg',
            'materials/characters/footballer/2.jpg',
            'materials/characters/footballer/3.jpg',
            'materials/characters/footballer/4.jpg'
        ]
    },
    {
        id: 9,
        name: 'Граф Дракула',
        emoji: '🧛',
        color: 'purple',
        age: 'от 5 лет',
        filter: 'boys',
        shortDescription: 'Загадочный вампир на Хэллоуин',
        description: 'Самый загадочный и харизматичный герой на Хэллоуин! Аниматор в образе графа Дракулы создаст тёмную, мистическую атмосферу с весёлыми развлечениями на вашем празднике! Программа насыщена множеством мистических и таинственных конкурсов, игр и танцев. Дополнительно к этому персонажу можно пригласить Ведьму, Малефисенту и Уэнздей',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фотографирование'
        ],
        program15h: 'блестящие татуировки',
        program2h: 'блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/dracula/1.jpg',
            'materials/characters/dracula/2.jpg',
            'materials/characters/dracula/3.jpg',
            'materials/characters/dracula/4.jpg'
        ]
    },
    // Персонажи для девочек
    {
        id: 10,
        name: 'Единорожка розовая',
        emoji: '🦄',
        color: 'pink',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Волшебная розовая Единорожка с магией',
        description: 'Аниматор в образе Единорожки даст деткам почувствовать себя настоящими героями сказки, где сначала нужно будет пройти сквозь волшебный лес, подружиться с драконами, найти разбитое волшебное сердце, которое исполняет все заветные желания и соединить его воедино! Дополнительно к этому персонажу можно пригласить жёлто-голубую или фиолетовую Единорожку',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/unicorn-pink/1.jpg',
            'materials/characters/unicorn-pink/2.jpg',
            'materials/characters/unicorn-pink/3.jpg',
            'materials/characters/unicorn-pink/4.jpg'
        ]
    },
    {
        id: 11,
        name: 'Единорожка жёлто-голубая',
        emoji: '🦄',
        color: 'blue',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Волшебная жёлто-голубая Единорожка с магией',
        description: 'Аниматор в образе Единорожки даст деткам почувствовать себя настоящими героями сказки, где сначала нужно будет пройти сквозь волшебный лес, подружиться с драконами, найти разбитое волшебное сердце, которое исполняет все заветные желания и соединить его воедино! Дополнительно к этому персонажу можно пригласить розовую или фиолетовую Единорожку',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/unicorn-yellow-blue/1.jpg',
            'materials/characters/unicorn-yellow-blue/2.jpg',
            'materials/characters/unicorn-yellow-blue/3.jpg',
            'materials/characters/unicorn-yellow-blue/4.jpg'
        ]
    },
    {
        id: 12,
        name: 'Единорожка фиолетовая',
        emoji: '🦄',
        color: 'purple',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Волшебная фиолетовая Единорожка с магией',
        description: 'Аниматор в образе Единорожки даст деткам почувствовать себя настоящими героями сказки, где сначала нужно будет пройти сквозь волшебный лес, подружиться с драконами, найти разбитое волшебное сердце, которое исполняет все заветные желания и соединить его воедино! Дополнительно к этому персонажу можно пригласить розовую или жёлто-голубую Единорожку',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/unicorn-purple/1.jpg',
            'materials/characters/unicorn-purple/2.jpg',
            'materials/characters/unicorn-purple/3.jpg',
            'materials/characters/unicorn-purple/4.jpg'
        ]
    },
    {
        id: 13,
        name: 'Фея розовая',
        emoji: '🧚',
        color: 'pink',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Волшебная розовая Фея с магическими способностями',
        description: 'Аниматор в образе Феи создаст атмосферу магии, радости и незабываемых приключений. Дети смогут почувствовать себя настоящими героями сказки, отправится в волшебный лес, чтобы найти и собрать чудесных бабочек, найти магическое зеркало, которое исполняет все заветные желания! Дополнительно к этому персонажу можно пригласить голубую Фею',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/fairy-pink/1.jpg',
            'materials/characters/fairy-pink/2.jpg',
            'materials/characters/fairy-pink/3.jpg',
            'materials/characters/fairy-pink/4.jpg'
        ]
    },
    {
        id: 14,
        name: 'Фея голубая',
        emoji: '🧚',
        color: 'blue',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Волшебная голубая Фея с магическими способностями',
        description: 'Аниматор в образе Феи создаст атмосферу магии, радости и незабываемых приключений. Дети смогут почувствовать себя настоящими героями сказки, отправится в волшебный лес, чтобы найти и собрать чудесных бабочек, найти магическое зеркало, которое исполняет все заветные желания! Дополнительно к этому персонажу можно пригласить розовую Фею',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/fairy-blue/1.jpg',
            'materials/characters/fairy-blue/2.jpg',
            'materials/characters/fairy-blue/3.jpg',
            'materials/characters/fairy-blue/4.jpg'
        ]
    },
    {
        id: 15,
        name: 'Скай',
        emoji: '🐕',
        color: 'pink',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Щенок-лётчица из Щенячьего патруля',
        description: 'Аниматор в образе Скай соберет команду отважных щенков! Скай из Щенячьего патруля создаст реалистичную атмосферу тематических приключений из мультика: ребята отправятся по следам Щенячьего патруля чтобы выполнить разные задания от Райдера – найти рюкзачок Скай, помочь Маршалу потушить пожар и, конечно же, поиграть и повеселиться! Дополнительно к этому персонажу можно пригласить Гонщика и Маршала',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/skye/1.jpg',
            'materials/characters/skye/2.jpg',
            'materials/characters/skye/3.jpg',
            'materials/characters/skye/4.jpg'
        ]
    },
    {
        id: 16,
        name: 'Леди Баг',
        emoji: '🐞',
        color: 'red',
        age: 'от 3 лет',
        filter: 'girls',
        shortDescription: 'Смелая супергероиня из Парижа. Подруга Супер Кота',
        description: 'Аниматор в образе Леди Баг отправится спасать свой родной город Париж, бороться с аккумами, которых выпустил главный злодей Бражник! Вместе с Леди Баг дети смогут почувствовать себя настоящими супергероями, пройти увлекательные миссии, поучаствовать в весёлых тематических играх и конкурсах. Дополнительно к этому персонажу можно пригласить Супер кота',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/ladybug/1.jpg',
            'materials/characters/ladybug/2.jpg',
            'materials/characters/ladybug/3.jpg',
            'materials/characters/ladybug/4.jpg'
        ]
    },
    {
        id: 17,
        name: 'Куроми',
        emoji: '🐰',
        color: 'blue',
        age: 'от 3 лет',
        filter: 'girls',
        shortDescription: 'Добрая и веселая подруга Мелоди и Хэллоу Китти',
        description: 'Аниматор в образе Куроми создаст атмосферу веселья, и незабываемых приключений. Анимационная программа насыщена тематическими играми и увлекательными конкурсами, которые погрузят ребенка в реалистичную атмосферу мультика. Дополнительно к этому персонажу можно пригласить Мелоди и Хэллоу Китти',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/kuromi/1.jpg',
            'materials/characters/kuromi/2.jpg',
            'materials/characters/kuromi/3.jpg',
            'materials/characters/kuromi/4.jpg'
        ]
    },
    {
        id: 18,
        name: 'Мелоди',
        emoji: '🐰',
        color: 'pink',
        age: 'от 3 лет',
        filter: 'girls',
        shortDescription: 'Добрая и милая зайка. Подруга Куроми и Хэллоу Китти',
        description: 'Детский аниматор в образе милой Мелоди оставит яркие впечатления в памяти ребенка надолго! Анимационная программа насыщена тематическими играми и увлекательными конкурсами, которые создадут реалистичную атмосферу мультика. Дополнительно к этому персонажу можно пригласить Куроми и Хэллоу Китти',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/melody/1.jpg',
            'materials/characters/melody/2.jpg',
            'materials/characters/melody/3.jpg',
            'materials/characters/melody/4.jpg'
        ]
    },
    {
        id: 19,
        name: 'Хэллоу Китти',
        emoji: '🐱',
        color: 'pink',
        age: 'от 3 лет',
        filter: 'girls',
        shortDescription: 'Милая и веселая кошечка. Подруга Куроми и Мелоди',
        description: 'Аниматор в образе милой кошечки Хэллоу Китти сделает детский праздник ярким и веселым! В ходе программы аниматор вместе с детками отправятся в путешествие, насыщенное веселыми играми, танцами и конкурсами! Дополнительно к этому персонажу можно пригласить Куроми и Мелоди',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/hellokitty/1.jpg',
            'materials/characters/hellokitty/2.jpg',
            'materials/characters/hellokitty/3.jpg',
            'materials/characters/hellokitty/4.jpg'
        ]
    },
    {
        id: 20,
        name: 'Русалочка Ариэль',
        emoji: '🧜',
        color: 'orange',
        age: 'от 2 лет',
        filter: 'girls',
        shortDescription: 'Прекрасная принцесса с прекрасным голосом',
        description: 'Аниматор в образе Русалочки создаст атмосферу подводного мира! Программа насыщена тематическими играми и конкурсами: детки помогут Ариэль собрать все сокровища со дна океана, подружатся и поиграют с большой акулой, и, конечно же, одолеют злую Урсулу, которая хотела заколдовать принцессу!',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/ariel/1.jpg',
            'materials/characters/ariel/2.jpg',
            'materials/characters/ariel/3.jpg',
            'materials/characters/ariel/4.jpg'
        ]
    },
    {
        id: 21,
        name: 'Эльза (Холодное сердце)',
        emoji: '👑',
        color: 'blue',
        age: 'от 3 лет',
        filter: 'girls',
        shortDescription: 'Королева льда и снега',
        description: 'Детский аниматор воплотит образ Эльзы – королевы льда! Программа насыщена тематическими играми и конкурсами, которые погрузят ребенка в реалистичную атмосферу мультика «Холодное сердце». Ребята вместе с Эльзой отправятся в самое сердце Ахтахаллан – река, хранящая память о прошлом, чтобы отгадать тайну зачарованного леса! Дополнительно к этому персонажу можно пригласить Анну – сестра Эльзы',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/elsa/1.jpg',
            'materials/characters/elsa/2.jpg',
            'materials/characters/elsa/3.jpg',
            'materials/characters/elsa/4.jpg'
        ]
    },
    {
        id: 22,
        name: 'Анна (Холодное сердце)',
        emoji: '🌺',
        color: 'orange',
        age: 'от 3 лет',
        filter: 'girls',
        shortDescription: 'Смелая принцесса с большим сердцем',
        description: 'Аниматор в образе Анны создаст реалистичную атмосферу мультика «Холодное сердце»! Ребята вместе с принцессой отправятся в самое сердце Ахтахаллан – река, хранящая память о прошлом, чтобы отгадать тайну зачарованного леса! Конечно же, на пути к разгадке детишки будут играть и веселиться вместе с добрым снеговиком Олафом, Эльзой и Кристофом. Дополнительно к этому персонажу можно пригласить Эльзу – сестра Анны',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/anna/1.jpg',
            'materials/characters/anna/2.jpg',
            'materials/characters/anna/3.jpg',
            'materials/characters/anna/4.jpg'
        ]
    },
    {
        id: 23,
        name: 'Блогер-ведущая',
        emoji: '📱',
        color: 'pink',
        age: 'от 7 лет',
        filter: 'girls',
        shortDescription: 'Блогерская вечеринка для самых современных',
        description: 'Блогер-пати – стильная и яркая праздничная программа 2026 года! Аниматор вместе с ребятами споют современные песни в микрофон, станцуют самые крутые танцы, найдут пароль от Wi-Fi и выполнят классные челленджи! Дополнительно можно пригласить второго блоггера (парень)',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'крутые челленджи',
            'караоке-баттл',
            'гонорар за тусовку',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/blogger-girl/1.jpg',
            'materials/characters/blogger-girl/2.jpg',
            'materials/characters/blogger-girl/3.jpg',
            'materials/characters/blogger-girl/4.jpg'
        ]
    },
    {
        id: 24,
        name: 'Тик-ток-ведущая',
        emoji: '📱',
        color: 'purple',
        age: 'от 7 лет',
        filter: 'girls',
        shortDescription: 'Тик-ток вечеринка для самых современных',
        description: 'Тик-Ток пати – стильная и яркая праздничная программа 2026 года! Аниматор вместе с ребятами споют современные песни в микрофон, станцуют самые крутые танцы, найдут пароль от Wi-Fi и выполнят классные челленджи! Альтернативой к тик-ток пати может стать блогерская вечеринка',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'крутые челленджи',
            'караоке-баттл',
            'гонорар за тусовку',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/tiktok-girl/1.jpg',
            'materials/characters/tiktok-girl/2.jpg',
            'materials/characters/tiktok-girl/3.jpg',
            'materials/characters/tiktok-girl/4.jpg'
        ]
    },
    {
        id: 25,
        name: 'Барби',
        emoji: '👸',
        color: 'pink',
        age: 'от 4 лет',
        filter: 'girls',
        shortDescription: 'Модная и стильная красотка',
        description: 'Аниматор в образе Барби создаст атмосферу красоты, моды и волшебства. Дети смогут почувствовать себя настоящими принцессами и моделями, обсудить прически, отгадать логотипы популярных брендов, познакомиться с Котофеечем – домашний питомец Барби и многое другое',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/barbie/1.jpg',
            'materials/characters/barbie/2.jpg',
            'materials/characters/barbie/3.jpg',
            'materials/characters/barbie/4.jpg'
        ]
    },
    {
        id: 26,
        name: 'Уэнздей',
        emoji: '👻',
        color: 'black',
        age: 'от 5 лет',
        filter: 'girls',
        shortDescription: 'Мрачная и неулыбчивая девочка и Академии Невермор',
        description: 'Аниматор в образе мрачной и неулыбчивой девочки Уэнздей создаст реалистичную атмосферу фильма! В ходе программы детки вместе с Уэнздей отравятся в путешествие, в котором им нужно будет найти «Вещь», пройти через зачарованный лес, найти и собрать всех разбежавшихся пауков и, конечно же, станцевать популярнейший танец Уэнздей',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/wednesday/1.jpg',
            'materials/characters/wednesday/2.jpg',
            'materials/characters/wednesday/3.jpg',
            'materials/characters/wednesday/4.jpg'
        ]
    },
    {
        id: 27,
        name: 'Малефисента',
        emoji: '🧙',
        color: 'purple',
        age: 'от 5 лет',
        filter: 'girls',
        shortDescription: 'Изящная и магическая королева тьмы',
        description: 'Аниматор в образе Малефисенты вместе с детками отправится в таинственный и волшебный лес, в котором их ждёт много игр, конкурсов и танцев! Дополнительно к этому персонажу можно пригласить Уэнздей, Ведьму или Графа Дракулу',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фигурка из шарика',
            'вынос торта (если он есть)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/maleficent/1.jpg',
            'materials/characters/maleficent/2.jpg',
            'materials/characters/maleficent/3.jpg',
            'materials/characters/maleficent/4.jpg'
        ]
    },
    {
        id: 28,
        name: 'Ведьма',
        emoji: '🧙',
        color: 'purple',
        age: 'от 5 лет',
        filter: 'girls',
        shortDescription: 'Загадочная вампирша на Хэллоуин',
        description: 'Детский аниматор в образе Ведьмы станет настоящим украшением праздника Хэллоуин! Анимационная программа насыщена множеством мистических и таинственных конкурсов, игр и танцев',
        program1h: [
            'поздравление от любимого героя',
            'активные танцы',
            'тематические игры и конкурсы',
            'мыльные пузыри (маленькие)',
            'фотографирование'
        ],
        program15h: 'аквагрим или блестящие татуировки',
        program2h: 'аквагрим/блестящие татуировки и мини-шоу мыльных пузырей',
        images: [
            'materials/characters/witch/1.jpg',
            'materials/characters/witch/2.jpg',
            'materials/characters/witch/3.jpg',
            'materials/characters/witch/4.jpg'
        ]
    }
];

// Маппинг имен персонажей к файлам кружочков
const characterIconMap = {
    'Человек Паук': 'паук.png',
    'Трансформер Бамблби': 'бамблби.png',
    'Оптимус Прайм': 'оптимус.png',
    'Гонщик': 'гонщик.png',
    'Маршал': 'маршал.png',
    'Супер Кот': 'кот.png',
    'Блогер-ведущий': 'блогер м.png',
    'Футболист': 'футбол.png',
    'Граф Дракула': 'дракула.png',
    'Единорожка розовая': 'единорог роз.png',
    'Единорожка жёлто-голубая': 'единорог желто-голуб.png',
    'Единорожка фиолетовая': 'единорог фиолет.png',
    'Фея розовая': 'фея роз.png',
    'Фея голубая': 'фея гол.png',
    'Скай': 'скай.png',
    'Леди Баг': 'баг.png',
    'Куроми': 'куроми.png',
    'Мелоди': 'мелоди.png',
    'Хэллоу Китти': 'хеллоу.png',
    'Русалочка Ариэль': 'русалка.png',
    'Эльза (Холодное сердце)': 'эльза.png',
    'Анна (Холодное сердце)': 'анна.png',
    'Блогер-ведущая': 'блогер ж.png',
    'Тик-ток-ведущая': 'тикток.png',
    'Барби': 'барби.png',
    'Уэнздей': 'уенздей.png',
    'Малефисента': 'малефис.png',
    'Ведьма': 'ведьма.png'
};

// Функция получения пути к кружочку персонажа
function getCharacterIconPath(characterName) {
    const iconFile = characterIconMap[characterName];
    if (iconFile) {
        return `Материалы для сайта/кружочки персонажи/${iconFile}`;
    }
    return null;
}

// Текущий активный фильтр (по умолчанию показываем всех)
let currentFilter = 'all';
let isMobileLayout = window.innerWidth <= 1024;

// Инициализация страницы
document.addEventListener('DOMContentLoaded', () => {
    renderCharacters();
    setupFilters();
    setupModal();
    setupCharacterSliders();
});

// Рендеринг персонажей
function renderCharacters() {
    const grid = document.getElementById('charactersGrid');
    const boysTrack = document.getElementById('boysCharactersTrack');
    const girlsTrack = document.getElementById('girlsCharactersTrack');
    if (!grid) return;

    if (isMobileLayout) {
        if (grid) {
            grid.innerHTML = '';
        }

        if (boysTrack) {
            boysTrack.innerHTML = '';
            charactersData.filter(character => character.filter === 'boys').forEach(character => {
                const card = createCharacterCard(character);
                boysTrack.appendChild(card);
            });
        }

        if (girlsTrack) {
            girlsTrack.innerHTML = '';
            charactersData.filter(character => character.filter === 'girls').forEach(character => {
                const card = createCharacterCard(character);
                girlsTrack.appendChild(card);
            });
        }
    } else {
        grid.innerHTML = '';

        const filteredCharacters = charactersData.filter(character => {
            if (currentFilter === 'all') return true;
            return character.filter === currentFilter;
        });

        filteredCharacters.forEach(character => {
            const card = createCharacterCard(character);
            grid.appendChild(card);
        });

        if (boysTrack) boysTrack.innerHTML = '';
        if (girlsTrack) girlsTrack.innerHTML = '';
    }
}

// Создание карточки персонажа
function createCharacterCard(character) {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.dataset.characterId = character.id;
    card.dataset.filter = character.filter;

    const iconPath = getCharacterIconPath(character.name);
    const avatarContent = iconPath 
        ? `<img src="${iconPath}" alt="${character.name}" class="character-icon-img">`
        : `<span>${character.emoji}</span>`;

    card.innerHTML = `
        <div class="character-avatar ball-${character.color}">
            ${avatarContent}
        </div>
        <h3>${character.name}</h3>
        <p>${character.shortDescription || (character.description ? character.description.split('.')[0] + '.' : '')}</p>
        <div class="character-age">${character.age}</div>
    `;

    card.addEventListener('click', () => openCharacterModal(character));

    return card;
}

// Настройка фильтров
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Убираем активный класс со всех кнопок
            filterButtons.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс к нажатой кнопке
            btn.classList.add('active');

            if (isMobileLayout) {
                const targetId = btn.dataset.filter === 'boys'
                    ? 'boysCharactersSection'
                    : btn.dataset.filter === 'girls'
                        ? 'girlsCharactersSection'
                        : null;

                if (targetId) {
                    const targetSection = document.getElementById(targetId);
                    if (targetSection) {
                        const headerOffset = 80;
                        const elementPosition = targetSection.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
                return;
            }

            // Устанавливаем новый фильтр
            currentFilter = btn.dataset.filter;
            // Перерисовываем персонажей
            renderCharacters();

            // Скролл к секции персонажей
            const charactersSection = document.querySelector('.characters-section');
            if (charactersSection) {
                const headerOffset = 80;
                const elementPosition = charactersSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function setupCharacterSliders() {
    const sliders = [
        {
            trackId: 'boysCharactersTrack',
            dotsId: 'boysCharactersDots',
            prevSelector: '#boysCharactersSection .characters-slider-prev',
            nextSelector: '#boysCharactersSection .characters-slider-next'
        },
        {
            trackId: 'girlsCharactersTrack',
            dotsId: 'girlsCharactersDots',
            prevSelector: '#girlsCharactersSection .characters-slider-prev',
            nextSelector: '#girlsCharactersSection .characters-slider-next'
        }
    ];

    sliders.forEach((slider) => {
        initCharacterSlider(
            slider.trackId,
            slider.dotsId,
            slider.prevSelector,
            slider.nextSelector
        );
    });

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const nextIsMobile = window.innerWidth <= 1024;
            if (nextIsMobile !== isMobileLayout) {
                isMobileLayout = nextIsMobile;
                renderCharacters();
            }
            sliders.forEach((slider) => {
                refreshCharacterSlider(slider.trackId, slider.dotsId);
            });
        }, 200);
    });
}

const characterSliderState = {};

function initCharacterSlider(trackId, dotsId, prevSelector, nextSelector) {
    const track = document.getElementById(trackId);
    const dots = document.getElementById(dotsId);
    const prevBtn = document.querySelector(prevSelector);
    const nextBtn = document.querySelector(nextSelector);

    if (!track || !dots) return;

    characterSliderState[trackId] = {
        currentSlide: 0,
        track,
        dots,
        prevBtn,
        nextBtn
    };

    refreshCharacterSlider(trackId, dotsId);

    if (prevBtn) {
        prevBtn.addEventListener('click', () => moveCharacterSlider(trackId, -1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => moveCharacterSlider(trackId, 1));
    }
}

function getCharacterSlidesToShow() {
    if (window.innerWidth <= 640) return 1;
    return 2;
}

function refreshCharacterSlider(trackId, dotsId) {
    const state = characterSliderState[trackId];
    if (!state) return;

    const { track, dots } = state;
    const slidesToShow = getCharacterSlidesToShow();
    const cards = track.querySelectorAll('.character-card');
    const totalSlides = cards.length;

    if (!isMobileLayout || totalSlides === 0) {
        track.style.transform = '';
        cards.forEach((card) => {
            card.style.flex = '';
        });
        dots.innerHTML = '';
        return;
    }

    dots.innerHTML = '';
    const dotsCount = Math.ceil(totalSlides / slidesToShow);
    for (let i = 0; i < dotsCount; i++) {
        const dot = document.createElement('button');
        dot.className = 'characters-dot';
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Перейти к слайду ${i + 1}`);
        dot.addEventListener('click', () => goToCharacterSlide(trackId, i));
        dots.appendChild(dot);
    }

    goToCharacterSlide(trackId, Math.min(state.currentSlide, dotsCount - 1));
    requestAnimationFrame(() => updateCharacterCardHeights(trackId));
}

function moveCharacterSlider(trackId, direction) {
    const state = characterSliderState[trackId];
    if (!state) return;
    goToCharacterSlide(trackId, state.currentSlide + direction);
}

function goToCharacterSlide(trackId, slideIndex) {
    const state = characterSliderState[trackId];
    if (!state) return;

    const { track, dots } = state;
    const slidesToShow = getCharacterSlidesToShow();
    const cards = track.querySelectorAll('.character-card');
    const totalSlides = cards.length;
    const dotsCount = Math.ceil(totalSlides / slidesToShow);

    if (dotsCount <= 0) return;
    if (slideIndex < 0) slideIndex = dotsCount - 1;
    if (slideIndex >= dotsCount) slideIndex = 0;

    state.currentSlide = slideIndex;

    const containerWidth = track.parentElement.offsetWidth;
    const gap = 30;
    const cardWidth = (containerWidth - gap * (slidesToShow - 1)) / slidesToShow;
    const offset = -state.currentSlide * (cardWidth + gap) * slidesToShow;
    track.style.transform = `translateX(${offset}px)`;

    cards.forEach((card) => {
        card.style.flex = `0 0 calc(${100 / slidesToShow}% - ${gap * (slidesToShow - 1) / slidesToShow}px)`;
    });

    updateCharacterCardHeights(trackId);

    dots.querySelectorAll('.characters-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === state.currentSlide);
    });
}

function updateCharacterCardHeights(trackId) {
    const state = characterSliderState[trackId];
    if (!state) return;

    const cards = Array.from(state.track.querySelectorAll('.character-card'));
    if (cards.length === 0) return;

    cards.forEach((card) => {
        card.style.height = 'auto';
    });

    const maxHeight = Math.max(...cards.map((card) => card.offsetHeight));
    cards.forEach((card) => {
        card.style.height = `${maxHeight}px`;
    });
}

// Настройка модального окна
function setupModal() {
    const modal = document.getElementById('characterModal');
    const closeBtn = document.querySelector('.character-modal-close');
    const overlay = document.querySelector('.character-modal-overlay');
    const orderBtn = document.getElementById('modalCharacterButton');
    const contactModal = document.getElementById('contactModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeCharacterModal());
    }

    if (overlay) {
        overlay.addEventListener('click', () => closeCharacterModal());
    }

    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            closeCharacterModal();
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeCharacterModal();
        }
    });
}

// Открытие модального окна персонажа
function openCharacterModal(character) {
    const modal = document.getElementById('characterModal');
    if (!modal) return;

    // Заполняем данные
    document.getElementById('modalCharacterName').textContent = character.name;
    document.getElementById('modalCharacterAge').textContent = character.age;
    document.getElementById('modalCharacterDescription').textContent = character.description;
    
    // Заполняем программу на 1 час
    const programList = document.getElementById('modalCharacterProgram');
    programList.innerHTML = '';
    if (character.program1h && character.program1h.length > 0) {
        character.program1h.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            programList.appendChild(li);
        });
    } else if (character.program && character.program.length > 0) {
        // Для обратной совместимости
        character.program.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            programList.appendChild(li);
        });
    }
    
    // Заполняем дополнения для 1.5 и 2 часов
    const program15 = document.getElementById('modalCharacterProgram15');
    const program2 = document.getElementById('modalCharacterProgram2');
    
    if (program15 && character.program15h) {
        program15.innerHTML = `<p class="program-additional-text"><strong>В программу на 1.5 часов добавляются ${character.program15h}</strong></p>`;
    } else {
        program15.innerHTML = '';
    }
    
    if (program2 && character.program2h) {
        program2.innerHTML = `<p class="program-additional-text"><strong>В программу на 2 часа добавляется ${character.program2h}</strong></p>`;
    } else {
        program2.innerHTML = '';
    }

    // Заполняем галерею
    const mainImage = document.getElementById('modalGalleryMain');
    const thumbsContainer = document.getElementById('modalGalleryThumbs');
    
    // Используем кружочки персонажей для галереи
    const iconPath = getCharacterIconPath(character.name);
    if (iconPath) {
        mainImage.src = iconPath;
        mainImage.alt = character.name;
        
        thumbsContainer.innerHTML = '';
        // Используем один и тот же кружочек для всех миниатюр
        const thumb = document.createElement('img');
        thumb.src = iconPath;
        thumb.alt = `${character.name}`;
        thumb.className = 'active';
        thumbsContainer.appendChild(thumb);
    } else if (character.images && character.images.length > 0) {
        // Fallback на старые изображения, если кружочек не найден
        mainImage.src = character.images[0];
        mainImage.alt = character.name;
        
        thumbsContainer.innerHTML = '';
        character.images.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img;
            thumb.alt = `${character.name} - фото ${index + 1}`;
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
    const modalContent = modal.querySelector('.character-modal-content');
    if (modalContent) {
        modalContent.scrollTop = 0;
    }
}

// Закрытие модального окна
function closeCharacterModal() {
    const modal = document.getElementById('characterModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}
