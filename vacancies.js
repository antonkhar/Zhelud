// Обработка кнопки связи на странице вакансий
document.addEventListener('DOMContentLoaded', () => {
    const vacanciesContactBtn = document.getElementById('vacanciesContactBtn');
    const contactModal = document.getElementById('contactModal');
    const contactModalClose = document.querySelector('.contact-modal-close');
    const contactModalOverlay = document.querySelector('.contact-modal-overlay');

    // Открытие модального окна при клике на кнопку "Связаться с нами" на странице вакансий
    if (vacanciesContactBtn) {
        vacanciesContactBtn.addEventListener('click', () => {
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Закрытие модального окна
    if (contactModalClose) {
        contactModalClose.addEventListener('click', () => {
            if (contactModal) {
                contactModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Закрытие модального окна при клике на overlay
    if (contactModalOverlay) {
        contactModalOverlay.addEventListener('click', () => {
            if (contactModal) {
                contactModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Закрытие модального окна при нажатии Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
            contactModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

