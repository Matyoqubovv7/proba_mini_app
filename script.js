// ========== script.js ==========
(function() {
    // ----------------------------------------------
    // 1. REAL TIME NI YANGILASH (soat:daqiqa)
    // ----------------------------------------------
    function updateClock() {
        const timeElement = document.getElementById('liveTime');
        if (!timeElement) return;
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        // 9:42 format (leading zero faqat minutes)
        hours = hours % 12 || 12; // 12 soatlik format
        minutes = minutes < 10 ? '0' + minutes : minutes;
        timeElement.textContent = hours + ':' + minutes;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // ----------------------------------------------
    // 2. BADGE (YANGI IMKONIYATLAR) O‘ZGARTIRISH
    // ----------------------------------------------
    const badge = document.getElementById('newFeaturesBadge');
    if (badge) {
        // 3 soniyada bir o‘zgarib turadigan demo-effekt
        const featureTexts = ['3 ta yangi', '4 ta yangi', '🔥 5 ta', '2 ta yangi'];
        let index = 0;
        setInterval(() => {
            index = (index + 1) % featureTexts.length;
            badge.textContent = featureTexts[index];
        }, 4000);
    }

    // ----------------------------------------------
    // 3. STATISTIKA CARD INTERAKSIYASI (CLICK)
    // ----------------------------------------------
    const statChats = document.getElementById('statChats');
    const statUsers = document.getElementById('statUsers');
    const statOnline = document.getElementById('statOnline');

    function handleStatClick(element, message) {
        if (!element) return;
        element.addEventListener('click', function(e) {
            console.log('📊 Stat bosildi:', message);
            // qisqa fon o'zgarishi
            this.style.transition = 'background 0.1s';
            this.style.background = '#d4e6ff';
            setTimeout(() => {
                this.style.background = ''; // qaytib eski holatiga
            }, 150);
        });
    }
    handleStatClick(statChats, 'chatlar statistikasi');
    handleStatClick(statUsers, 'foydalanuvchilar statistikasi');
    handleStatClick(statOnline, 'onlayn rejim');

    // ----------------------------------------------
    // 4. FEATURE ROW BOSILGANDA CONSOLE.XABAR
    // ----------------------------------------------
    const featurePayment = document.getElementById('featurePayment');
    const featureNotify = document.getElementById('featureNotify');
    const featureLocation = document.getElementById('featureLocation');

    function handleFeatureClick(element, featureName) {
        if (!element) return;
        element.addEventListener('click', () => {
            console.log(`✨ Feature [${featureName}] tanlandi`);
            // qisqa highlight
            element.style.background = '#ffffff';
            setTimeout(() => {
                element.style.background = ''; // restore
            }, 120);
        });
    }
    handleFeatureClick(featurePayment, 'To‘lov va buyurtma');
    handleFeatureClick(featureNotify, 'Bildirishnomalar');
    handleFeatureClick(featureLocation, 'Filial lokatsiyasi');

    // ----------------------------------------------
    // 5. INLINE TUGMALAR (BUTTONLAR) BOSILGANDA
    // ----------------------------------------------
    const btnCatalog = document.getElementById('btnCatalog');
    const btnPayment = document.getElementById('btnPayment');
    const btnHelp = document.getElementById('btnHelp');
    const btnPremium = document.getElementById('btnPremium');
    const btnLang = document.getElementById('btnLang');

    function handleButtonClick(btn, name) {
        if (!btn) return;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log(`🤖 Inline tugma bosildi: ${name}`);
            // vizual "bosilgan" effekt
            btn.style.background = '#c9e2fb';
            btn.style.transform = 'scale(0.97)';
            setTimeout(() => {
                btn.style.background = '';
                btn.style.transform = '';
            }, 130);
        });
    }
    handleButtonClick(btnCatalog, 'Katalog');
    handleButtonClick(btnPayment, 'To‘lov');
    handleButtonClick(btnHelp, 'Yordam');
    handleButtonClick(btnPremium, 'Premium');
    handleButtonClick(btnLang, 'Til');

    // ----------------------------------------------
    // 6. CHAT XABARLARIGA BOSILGANDA (demo)
    // ----------------------------------------------
    const botMsg1 = document.getElementById('botMsg1');
    const userMsg1 = document.getElementById('userMsg1');
    const botMsg2 = document.getElementById('botMsg2');

    function handleChatClick(element, sender) {
        if (!element) return;
        element.addEventListener('click', () => {
            console.log(`💬 Chat xabari (${sender}) bosildi`);
        });
    }
    handleChatClick(botMsg1, 'Bot');
    handleChatClick(userMsg1, 'Foydalanuvchi');
    handleChatClick(botMsg2, 'Bot (2-xabar)');

    // ----------------------------------------------
    // 7. TELEGRAM CTA (asosiy tugma) BOSILGANDA
    // ----------------------------------------------
    const cta = document.getElementById('telegramCta');
    if (cta) {
        cta.addEventListener('click', () => {
            console.log('🚀 Telegram botga o‘tish (simulyatsiya)');
            // aloqani ko'rsatish
            cta.style.background = '#1E4F73';
            setTimeout(() => {
                cta.style.background = 'linear-gradient(105deg, #229ED9 0%, #2A6F9F 100%)';
            }, 150);
            // Bu yerda haqiqiy link bo‘lishi mumkin: window.open('https://t.me/OfficialShopBot', '_blank');
            alert('@OfficialShopBot → Telegram bot ochiladi (demo)');
        });
    }

    // ----------------------------------------------
    // 8. dynamicTime ni hozirgi daqiqaga moslash
    // ----------------------------------------------
    const dynamicTimeSpan = document.getElementById('dynamicTime');
    if (dynamicTimeSpan) {
        const d = new Date();
        let min = d.getMinutes();
        min = min < 10 ? '0' + min : min;
        dynamicTimeSpan.textContent = d.getHours() % 12 + ':' + min;
    }

    // ----------------------------------------------
    // 9. EXTRA: stat-card value o‘zgartirish (mikro interaktiv)
    //    masalan, chatlar sonini vaqti-vaqti bilan o‘zgartirish
    // ----------------------------------------------
    const statValueChat = document.querySelector('#statChats .stat-value');
    if (statValueChat) {
        let base = 24.5;
        setInterval(() => {
            // random 24.2 - 24.9 oralig‘ida
            let newVal = (24 + (Math.random() * 0.8)).toFixed(1);
            statValueChat.textContent = newVal + 'k';
        }, 7000);
    }

    // foydalanuvchilar soni ham
    const statValueUser = document.querySelector('#statUsers .stat-value');
    if (statValueUser) {
        setInterval(() => {
            let newUser = 17 + Math.floor(Math.random() * 4); // 17-20
            statValueUser.textContent = newUser + 'k+';
        }, 9000);
    }
})();