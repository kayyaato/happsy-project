document.addEventListener('DOMContentLoaded', () => {

    let events = [
        { id: 1, isAlways: true, title: "Рок-концерт", category: "Музыка", date: "20:00", rating: 4.8, img: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&fit=crop", desc: "Живой звук, энергия драйва и любимые хиты в исполнении лучшей местной группы." },
        { id: 2, isAlways: true, title: "Магическое шоу", category: "Цирк", date: "18:00", rating: 4.5, img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&fit=crop", desc: "Удивительные иллюзии, фокусы и магия, которые поразят ваше воображение." },
        { id: 3, isAlways: true, title: "Stand UP Вечер", category: "Юмор", date: "19:30", rating: 4.9, img: "https://images.unsplash.com/photo-1580188928585-0ef5c1a5c4dd?w=600&fit=crop", desc: "Только свежие шутки, импровизация и лучшие комики нашего города." },
        { id: 4, isAlways: true, title: "Теннисный турнир", category: "Спорт", date: "10:00", rating: 4.7, img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&fit=crop", desc: "Открытый городской чемпионат. Приходи поболеть за своих или участвуй сам!" },
        { id: 5, isAlways: true, title: "Выставка Искусств", category: "Культура", date: "12:00", rating: 4.6, img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&fit=crop", desc: "Погрузитесь в мир современного искусства и классической живописи." },
        { id: 6, isAlways: true, title: "Мастер-класс по IT", category: "Образование", date: "15:00", rating: 4.9, img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&fit=crop", desc: "Основы программирования для начинающих. Попробуй написать свой первый код." },
        { id: 7, isAlways: true, title: "Гастрофестиваль", category: "Еда", date: "14:00", rating: 4.8, img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&fit=crop", desc: "Вкуснейшие блюда стрит-фуда и напитки от лучших шеф-поваров региона." },
        { id: 8, isAlways: true, title: "Кино под звездами", category: "Кино", date: "21:00", rating: 5.0, img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&fit=crop", desc: "Романтический вечер на свежем воздухе с классикой кинематографа." },
        { id: 9, isAlways: true, title: "Джазовый концерт", category: "Музыка", date: "19:00", rating: 4.7, img: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&fit=crop", desc: "Уютная атмосфера, саксофон и расслабляющие ритмы джаза." },
        { id: 10, isAlways: true, title: "Квиз-викторина", category: "Игры", date: "19:30", rating: 4.8, img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&fit=crop", desc: "Собирай команду, проверь свои знания и выигрывай крутые призы!" }
    ];

    const reviews = [
        { name: "Алексей С.", text: "Отличный сервис! Нашел крутой рок-концерт на выходные, билеты купил без проблем. Буду пользоваться дальше.", rating: 5 },
        { name: "Мария В.", text: "Очень удобно искать мероприятия. Жаль только, что не все организаторы выкладывают афиши заранее.", rating: 4 },
        { name: "Игорь Т.", text: "Happsy — топ! Сводил девушку на кино под звездами, атмосфера просто космос. Спасибо разработчикам.", rating: 5 },
        { name: "Елена Д.", text: "Постоянно пользуюсь для поиска мастер-классов. Дизайн приложения очень стильный и современный.", rating: 5 },
        { name: "Дмитрий К.", text: "Квизы здесь находить одно удовольствие. Удобный интерфейс и быстрая работа платформы.", rating: 5 },
        { name: "Анна М.", text: "Нашла классную выставку искусств, о которой даже не слышала. Функционал полностью устраивает.", rating: 4 },
        { name: "Виктор П.", text: "Premium-подписка реально стоит своих денег. Выделение объявлений работает на ура, охват растет.", rating: 5 },
        { name: "Ольга Н.", text: "Было бы здорово добавить фильтры по цене, но в остальном сервис идеален и помогает на выходных.", rating: 4 },
        { name: "Станислав", text: "Спортивные турниры всегда актуальные. Рекомендую всем любителям активного отдыха в нашем городе.", rating: 5 },
        { name: "Екатерина", text: "Гастрофестиваль был супер! Узнала о нем именно через этот сайт. Жду новых событий.", rating: 5 },
        { name: "Максим Р.", text: "Удобная авторизация и личный кабинет. Все просто и интуитивно понятно с первых минут.", rating: 5 },
        { name: "Светлана", text: "Лучшая афиша. Надеюсь, проект будет только развиваться, успехов команде создателей!", rating: 5 }
    ];

    const vipIndices = [];
    while (vipIndices.length < 2) {
        const r = Math.floor(Math.random() * events.length);
        if (vipIndices.indexOf(r) === -1) vipIndices.push(r);
    }
    events[vipIndices[0]].isVip = true;
    events[vipIndices[1]].isVip = true;

    const grid = document.getElementById('eventGrid');
    const dateSlider = document.getElementById('dateSlider');
    const searchInput = document.getElementById('searchInput');
    const reviewsSlider = document.getElementById('reviewsSlider');
    let activeDateStr = '';

    // Инициализация локальных хранилищ, если они пусты
    if (!localStorage.getItem('happsy_plans')) localStorage.setItem('happsy_plans', JSON.stringify([]));
    if (!localStorage.getItem('happsy_event_count')) localStorage.setItem('happsy_event_count', '0');

    let myPlansIds = JSON.parse(localStorage.getItem('happsy_plans'));

    const guestContainer = document.getElementById('guestContainer');
    const userContainer = document.getElementById('userContainer');
    const addEventBtn = document.getElementById('addEventBtn');

    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const profileModal = document.getElementById('profileModal');
    const premiumModal = document.getElementById('premiumModal');
    const plansModal = document.getElementById('plansModal');

    const userBtn = document.getElementById('userProfileBtn');
    const userDropdown = document.getElementById('userDropdown');

    userBtn.onclick = (e) => {
        e.stopPropagation();
        userDropdown.style.display = userDropdown.style.display === 'flex' ? 'none' : 'flex';
    };
    document.onclick = () => userDropdown.style.display = 'none';

    function checkAuth() {
        const isAuth = localStorage.getItem('happsy_auth') === 'true';
        const isPremium = localStorage.getItem('happsy_premium') === 'true';
        let userEventsCount = parseInt(localStorage.getItem('happsy_event_count')) || 0;

        if (isAuth) {
            guestContainer.style.display = 'none';
            userContainer.style.display = 'flex';
            addEventBtn.style.display = 'block';

            // Если имени нет, не задаем "Андрей", а берем сохраненное
            const savedName = localStorage.getItem('happsy_name');
            if (savedName) {
                document.getElementById('headerUserName').innerText = savedName;
                document.getElementById('profileDisplayName').innerText = savedName;
                document.getElementById('profileNameInput').value = savedName;
            }

            // Ставим дефолт аватар со знаком вопроса, если нет сохраненного
            const savedAvatar = localStorage.getItem('happsy_avatar') || "https://ui-avatars.com/api/?name=?&background=random&color=fff";
            document.getElementById('headerAvatarImg').src = savedAvatar;
            document.getElementById('profileAvatarPreview').src = savedAvatar;


            document.getElementById('profileEventCount').innerText = userEventsCount;

            if (isPremium) {
                userContainer.classList.add('is-premium');
                profileModal.classList.add('is-premium');
                document.getElementById('profileRoleBadge').innerText = 'Premium-пользователь';
                document.getElementById('profilePremiumBtn').style.display = 'none';
                document.getElementById('premiumMenuBtn').style.display = 'none';
            } else {
                userContainer.classList.remove('is-premium');
                profileModal.classList.remove('is-premium');
                document.getElementById('profileRoleBadge').innerText = 'Пользователь';
                document.getElementById('profilePremiumBtn').style.display = 'flex';
                document.getElementById('premiumMenuBtn').style.display = 'flex';
            }

        } else {
            guestContainer.style.display = 'block';
            userContainer.style.display = 'none';
            addEventBtn.style.display = 'none';
        }
    }

    document.getElementById('loginBtn').addEventListener('click', () => loginModal.style.display = 'flex');
    window.closeLoginModal = () => loginModal.style.display = 'none';

    window.submitLogin = () => {
        const user = document.getElementById('loginUsername').value;
        const pass = document.getElementById('loginPassword').value;

        if (user === 'admin' && pass === '1234') {
            localStorage.setItem('happsy_auth', 'true');
            localStorage.setItem('happsy_name', 'Андрей'); // Для админа
            localStorage.setItem('happsy_event_count', '0');
            closeLoginModal();
            checkAuth();
            showToast("Вы успешно вошли!");
        } else {
            showToast("Неверный логин или пароль!", true);
        }
    };

    window.openRegisterModal = () => {
        closeLoginModal();
        registerModal.style.display = 'flex';
    };
    window.closeRegisterModal = () => registerModal.style.display = 'none';

    window.backToLogin = () => {
        closeRegisterModal();
        loginModal.style.display = 'flex';
    };

    window.submitRegister = () => {
        const name = document.getElementById('regName').value.trim();
        if (!name) { showToast("Введите имя!", true); return; }

        localStorage.setItem('happsy_auth', 'true');
        localStorage.setItem('happsy_name', name);
        localStorage.setItem('happsy_event_count', '0');
        // Очищаем аватарку, чтобы при регистрации ставился знак вопроса
        localStorage.removeItem('happsy_avatar');

        closeRegisterModal();
        checkAuth();
        showToast("Аккаунт успешно создан!");
    };

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('happsy_auth');
        localStorage.removeItem('happsy_premium');
        localStorage.removeItem('happsy_event_count');
        localStorage.removeItem('happsy_name');
        localStorage.removeItem('happsy_avatar');
        userDropdown.style.display = 'none';
        checkAuth();
        showToast("Вы вышли из аккаунта");
    });

    document.getElementById('profileMenuBtn').addEventListener('click', () => {
        profileModal.style.display = 'flex';
    });
    window.closeProfileModal = () => profileModal.style.display = 'none';

    window.updateAvatarPreview = (input) => {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = function (e) {
                document.getElementById('profileAvatarPreview').src = e.target.result;
            };
            reader.readAsDataURL(input.files[0]);
        }
    };

    window.saveProfile = () => {
        const newName = document.getElementById('profileNameInput').value;
        const currentAvatarSrc = document.getElementById('profileAvatarPreview').src;

        localStorage.setItem('happsy_name', newName);
        localStorage.setItem('happsy_avatar', currentAvatarSrc);

        document.getElementById('headerUserName').innerText = newName;
        document.getElementById('profileDisplayName').innerText = newName;
        document.getElementById('headerAvatarImg').src = currentAvatarSrc;

        showToast("Данные профиля обновлены");
        closeProfileModal();
    };

    window.openPremiumModal = () => {
        closeProfileModal();
        premiumModal.style.display = 'flex';
    };
    window.closePremiumModal = () => premiumModal.style.display = 'none';

    document.getElementById('premiumMenuBtn').addEventListener('click', openPremiumModal);

    window.buyPremium = () => {
        localStorage.setItem('happsy_premium', 'true');
        closePremiumModal();
        checkAuth();
        showToast("👑 Premium успешно активирован!");
    };

    document.getElementById('myPlansMenuBtn').addEventListener('click', () => {
        renderPlans();
        plansModal.style.display = 'flex';
    });
    window.closePlansModal = () => plansModal.style.display = 'none';

    function renderPlans() {
        const grid = document.getElementById('plansGrid');
        const plannedEvents = events.filter(e => myPlansIds.includes(e.id));

        if (plannedEvents.length === 0) {
            grid.innerHTML = '<p style="text-align:center; color: var(--text-muted); padding: 30px 0;">Вы пока никуда не записались.</p>';
            return;
        }

        grid.innerHTML = plannedEvents.map(ev => `
            <div class="plan-card">
                <img src="${ev.img}" class="plan-img">
                <div class="plan-info">
                    <h4>${ev.title}</h4>
                    <p>${ev.date}</p>
                    <button class="btn-remove-plan" onclick="removePlan(${ev.id})">Отменить запись</button>
                </div>
            </div>
        `).join('');
    }

    window.removePlan = (id) => {
        myPlansIds = myPlansIds.filter(pid => pid !== id);
        localStorage.setItem('happsy_plans', JSON.stringify(myPlansIds));
        renderPlans();
        showToast("Мероприятие удалено из планов");
    };

    function getLocalISODate(dateObj) {
        const z = n => ('0' + n).slice(-2);
        return `${dateObj.getFullYear()}-${z(dateObj.getMonth() + 1)}-${z(dateObj.getDate())}`;
    }

    function renderEvents(eventsData) {
        if (eventsData.length === 0) {
            grid.innerHTML = '<h3 style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 60px 0; font-weight: 500;">На этот день мероприятий пока нет</h3>';
            return;
        }

        grid.innerHTML = eventsData.map(ev => `
            <div class="event-card ${ev.isVip ? 'vip-card' : ''}" onclick="openEvent(${ev.id})">
                <img src="${ev.img}" alt="${ev.title}" class="event-img">
                <div class="event-info">
                    <div class="event-meta">
                        <small>${ev.category}</small>
                        <div class="event-rating">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            ${ev.rating} ${ev.isVip ? '<span style="margin-left:4px; font-size:14px; filter: drop-shadow(0 0 5px rgba(251,191,36,0.5));">👑</span>' : ''}
                        </div>
                    </div>
                    <h3>${ev.title}</h3>
                    <p>${ev.date}</p>
                </div>
            </div>
        `).join('');
    }

    let reviewAutoScroll;
    function renderReviews() {
        reviewsSlider.innerHTML = reviews.map(r => `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-avatar">${r.name.charAt(0)}</div>
                    <div>
                        <div class="review-name">${r.name}</div>
                        <div class="review-stars">${'★'.repeat(r.rating)}</div>
                    </div>
                </div>
                <div class="review-text">${r.text}</div>
            </div>
        `).join('');

        startReviewScroll();
    }

    function autoScroll() {
        if (!reviewsSlider) return;
        const maxScroll = reviewsSlider.scrollWidth - reviewsSlider.clientWidth;
        let scrollDir = reviewsSlider.scrollLeft >= maxScroll - 10 ? -1 : 1;
        reviewsSlider.scrollBy({ left: 380 * scrollDir, behavior: 'smooth' });
    }

    function startReviewScroll() {
        clearInterval(reviewAutoScroll);
        reviewAutoScroll = setInterval(autoScroll, 4000);
    }

    window.scrollReviews = (dir) => {
        clearInterval(reviewAutoScroll);
        reviewsSlider.scrollBy({ left: 380 * dir, behavior: 'smooth' });
        startReviewScroll();
    };

    function updateView() {
        const query = searchInput.value.toLowerCase().trim();
        let filtered = events;

        if (query) {
            filtered = filtered.filter(ev =>
                ev.title.toLowerCase().includes(query) ||
                ev.category.toLowerCase().includes(query) ||
                ev.desc.toLowerCase().includes(query)
            );
        } else {
            filtered = filtered.filter(ev => ev.isAlways || ev.targetDate === activeDateStr);
        }

        filtered = filtered.sort(() => Math.random() - 0.5);

        filtered = filtered.sort((a, b) => {
            if (a.isVip && !b.isVip) return -1;
            if (!a.isVip && b.isVip) return 1;
            return 0;
        });

        grid.style.opacity = '0';
        setTimeout(() => {
            renderEvents(filtered);
            grid.style.opacity = '1';
        }, 200);
    }

    searchInput.addEventListener('input', updateView);

    function initCalendar() {
        const days = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
        const today = new Date();

        for (let i = 0; i < 12; i++) {
            const date = new Date();
            date.setDate(today.getDate() + i);
            const dateStr = getLocalISODate(date);

            const item = document.createElement('div');
            item.className = `date-item ${i === 0 ? 'active' : ''}`;
            if (date.getDay() === 0 || date.getDay() === 6) item.classList.add('weekend');

            item.innerHTML = `<strong>${date.getDate()}</strong><span>${days[date.getDay()]}</span>`;

            if (i === 0) activeDateStr = dateStr;

            item.onclick = () => {
                document.querySelectorAll('.date-item').forEach(d => d.classList.remove('active'));
                item.classList.add('active');
                activeDateStr = dateStr;
                updateView();
            };
            dateSlider.appendChild(item);
        }
    }

    window.openEvent = (id) => {
        const ev = events.find(e => e.id === id);

        let actionBtn = '';
        if (myPlansIds.includes(ev.id)) {
            actionBtn = `<button class="btn-primary" style="background: rgba(255,255,255,0.1); color: var(--text-muted); box-shadow: none;" disabled>Уже в планах ✓</button>`;
        } else {
            actionBtn = `<button class="btn-primary" onclick="confirmGo(${ev.id})" style="margin-top: 25px;">Я пойду!</button>`;
        }

        document.getElementById('modalDetails').innerHTML = `
            <h2 style="margin-top: 0; font-size: 26px;">${ev.title} ${ev.isVip ? '👑' : ''}</h2>
            <p style="color: var(--primary); font-weight: bold; margin-bottom: 20px; font-size: 15px;">${ev.category} • ${ev.date}</p>
            <img src="${ev.img}" style="width: 100%; border-radius: 20px; margin-bottom: 20px; object-fit: cover; max-height: 280px; box-shadow: 0 10px 20px rgba(0,0,0,0.3);">
            <p style="line-height: 1.6; color: var(--text-main); font-size: 15px;">${ev.desc}</p>
            ${actionBtn}
        `;
        document.getElementById('eventModal').style.display = 'flex';
    };

    window.closeModal = () => document.getElementById('eventModal').style.display = 'none';

    window.confirmGo = (id) => {
        if (!myPlansIds.includes(id)) {
            myPlansIds.push(id);
            localStorage.setItem('happsy_plans', JSON.stringify(myPlansIds));
        }
        closeModal();
        showToast("Супер! Мероприятие добавлено в 'Мои планы' 🎉");
    };

    const createModal = document.getElementById('createEventModal');

    addEventBtn.addEventListener('click', () => {
        const isPremium = localStorage.getItem('happsy_premium') === 'true';
        let userEventsCount = parseInt(localStorage.getItem('happsy_event_count')) || 0;

        if (!isPremium && userEventsCount >= 3) {
            openPremiumModal();
            showToast("Лимит исчерпан. Оформите Premium для безлимита!", true);
            return;
        }

        createModal.style.display = 'flex';
    });

    // Функция очистки формы создания ивента
    function resetCreateForm() {
        document.getElementById('newEventTitle').value = '';
        document.getElementById('newEventDesc').value = '';
        document.getElementById('newEventDate').value = '';
        document.getElementById('newEventAlways').checked = false;
        document.getElementById('newEventDate').disabled = false;
        document.getElementById('newEventImg').value = '';

        document.getElementById('eventUploadArea').style.backgroundImage = 'none';
        document.getElementById('uploadPlaceholder').style.display = 'flex';
    }

    window.closeCreateModal = () => {
        createModal.style.display = 'none';
        resetCreateForm();
    };

    const alwaysCheckbox = document.getElementById('newEventAlways');
    const dateInput = document.getElementById('newEventDate');
    alwaysCheckbox.addEventListener('change', (e) => {
        dateInput.disabled = e.target.checked;
        if (e.target.checked) dateInput.value = '';
    });

    window.updateEventImagePreview = (input) => {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = function (e) {
                const area = document.getElementById('eventUploadArea');
                area.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${e.target.result})`;
                document.getElementById('uploadPlaceholder').style.display = 'none';
            };
            reader.readAsDataURL(input.files[0]);
        }
    };

    window.submitNewEvent = () => {
        const title = document.getElementById('newEventTitle').value.trim();
        const desc = document.getElementById('newEventDesc').value.trim();
        const dateVal = dateInput.value;
        const isAlways = alwaysCheckbox.checked;
        const imgInput = document.getElementById('newEventImg');

        if (!title || !desc) { showToast('Заполните название и описание.', true); return; }

        let eventTargetDate = null;
        let timeString = "Время уточняется";

        if (isAlways) {
            timeString = "Ежедневно";
        } else if (dateVal) {
            eventTargetDate = dateVal.split('T')[0];
            timeString = dateVal.replace("T", " ");
        }

        let imgSrc = "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&fit=crop";
        if (imgInput.files && imgInput.files[0]) {
            imgSrc = URL.createObjectURL(imgInput.files[0]);
        }

        const isPremium = localStorage.getItem('happsy_premium') === 'true';

        const newEvent = {
            id: Date.now(),
            title: title,
            category: "Новое",
            date: timeString,
            rating: (Math.random() * (5.0 - 4.2) + 4.2).toFixed(1),
            img: imgSrc,
            desc: desc,
            isAlways: isAlways,
            targetDate: eventTargetDate,
            isVip: isPremium
        };

        events.unshift(newEvent);

        let count = parseInt(localStorage.getItem('happsy_event_count')) || 0;
        localStorage.setItem('happsy_event_count', count + 1);

        document.getElementById('profileEventCount').innerText = count + 1;

        updateView();

        createModal.style.display = 'none';
        resetCreateForm();

        showToast("Твое мероприятие успешно опубликовано!");
    };

    function showToast(msg, isError = false) {
        const t = document.getElementById('toast');
        t.innerText = msg;
        if (isError) {
            t.classList.add('error');
        } else {
            t.classList.remove('error');
        }
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 3500);
    }

    checkAuth();
    initCalendar();
    renderReviews();
    updateView();
});