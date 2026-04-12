document.addEventListener('DOMContentLoaded', function() {
    
    // --- Логика фильтрации по городам ---
    const filterButtons = document.querySelectorAll('.city-btn');
    const eventCards = document.querySelectorAll('.event-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const city = this.getAttribute('data-city');
            
            // Обновление активного класса кнопок
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Фильтрация карточек
            eventCards.forEach(card => {
                const cardCity = card.getAttribute('data-city');
                
                if (city === 'all' || cardCity === city) {
                    card.style.display = 'flex'; // Возвращаем flex, так как это flex-элемент
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Предотвращение отправки формы подписки и показ уведомления ---
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value) {
                alert(`🚀 Спасибо! Письмо с подтверждением отправлено на ${emailInput.value}`);
                emailInput.value = ''; // Очистка поля
            } else {
                alert('Пожалуйста, введите email адрес');
            }
        });
    }

    // --- Обработка кликов по кнопкам "Купить билет" ---
    document.querySelectorAll('.event-card .btn, .btn-small').forEach(btn => {
        // Проверяем, что кнопка именно внутри карточки с артистом (исключаем кнопку "Показать еще" и форму подписки)
        const card = btn.closest('.event-card');
        if (card) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const artistElement = card.querySelector('.event-artist');
                const artistName = artistElement ? artistElement.textContent : 'выбранного артиста';
                alert(`✨ Переход к покупке билетов на концерт: ${artistName}`);
            });
        }
    });

    // --- Обработка кнопки "Показать еще" (просто демо-уведомление) ---
    const showMoreBtn = document.querySelector('.btn-outline[href="#"] i.fa-arrow-down')?.parentNode;
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('🪐 Загрузка новых концертов... (демо-режим)');
        });
    }
    
    // --- Алерт при клике на "Мои билеты" (демо) ---
    const myTicketsBtn = document.querySelector('header .btn-outline');
    if (myTicketsBtn) {
        myTicketsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('🎫 Вход в личный кабинет (демо)');
        });
    }

});
