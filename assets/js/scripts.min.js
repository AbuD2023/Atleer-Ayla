/**
 * أتيلير إيلا - Atelier Ella
 * البرمجة التفاعلية والتنقل السلس وحجز المواعيد الذكي عبر واتساب
 */

(function () {
    'use strict';

    // 1. إدارة الثيم (الوضع الداكن والفاتح)
    const themeToggleBtn = document.getElementById('themeToggle');
    const root = document.documentElement;

    function getPreferredTheme() {
        const storedTheme = localStorage.getItem('atelier_ella_theme');
        if (storedTheme) return storedTheme;
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
            localStorage.setItem('atelier_ella_theme', 'dark');
            if (themeToggleBtn) {
                themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
                themeToggleBtn.setAttribute('title', 'تفعيل الوضع النهاري الفاتح');
            }
        } else {
            root.removeAttribute('data-theme');
            localStorage.setItem('atelier_ella_theme', 'light');
            if (themeToggleBtn) {
                themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
                themeToggleBtn.setAttribute('title', 'تفعيل الوضع الليلي الفاخر');
            }
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // تطبيق الثيم المفضل عند البدء
    applyTheme(getPreferredTheme());

    // 2. شريط التنقل وتأثير التمرير (Sticky Navbar & Scrollspy)
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('navMenu');
    const mobileToggle = document.getElementById('mobileToggle');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // تحديث الرابط النشط بحسب القسم الحالي (Scrollspy)
        const scrollPosition = window.scrollY + 120;
        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, { passive: true });

    // فتح وإغلاق قائمة الموبايل
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            const isOpen = navMenu.classList.contains('open');
            mobileToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });

        // إغلاق القائمة عند النقر على أي رابط
        navItems.forEach(item => {
            item.addEventListener('click', function () {
                navMenu.classList.remove('open');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // إغلاق القائمة عند النقر في الخارج
        document.addEventListener('click', function (e) {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }

    // 3. فلترة معرض الفساتين (Collections Lookbook Filter)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const dressCards = document.querySelectorAll('.dress-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filterValue = this.getAttribute('data-filter');

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            dressCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || cardCategory.includes(filterValue)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 4. نافذة تفاصيل الفستان (Dress Lightbox Modal)
    const dressModal = document.getElementById('dressModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImg = document.getElementById('modalImg');
    const modalOrigin = document.getElementById('modalOrigin');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');

    // بيانات تفصيلية لكل فستان وقطعة مجوهرات
    const dressesData = {
        '1': {
            title: 'فستان برنسيس جليتر الإمبراطوري (Imperial Princess)',
            origin: 'كولكشن إيلا الملكي الحصري - إصدار 2026',
            desc: 'فستان زفاف ملكي منفوش بقصة الأميرات الساحرة، مصنوع من طبقات التول الجليتر الإيطالي اللامع مع كورسيه مقوّى ينحت القوام ويمنح خفة ورشاقة، مع طرحة كاتيدرال منثورة بالكريستال البراق تعكس أضواء القاعة ببريق استثنائي.',
            img: 'assets/images/model_imperial_glitter.jpg',
            fabric: 'تول بليسيه إيطالي نخب أول وتول جليتر فضي',
            embroidery: 'شغل يدوي دقيق مع حبيبات كريستال لامعة',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن فستان برنسيس جليتر الإمبراطوري (Imperial Princess) وحجز موعد بروفة VIP خاصة.'
        },
        '2': {
            title: 'فستان لوميير الزهري الملكي (Lumière Royal Flora)',
            origin: 'كولكشن زفاف الهوت كوتور الفاخر',
            desc: 'تصميم ملكي رومانسي يجمع بين الفخامة والأنوثة الآسرة، بياقة سويت هارت راقية وتطريزات أزهار ثلاثية الأبعاد 3D تنسدل بتدرج ساحر من الصدر إلى محيط التنورة التول المنفوشة، لتتألقي كأميرة من الأساطير.',
            img: 'assets/images/model_lumiere_flora.jpg',
            fabric: 'دانتيل فرنسي مجسم وتول حريري متعدد الطبقات',
            embroidery: 'ورود بارزة ثلاثية الأبعاد 3D وخيوط حريرية مضيئة',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن فستان لوميير الزهري الملكي (Lumière Royal Flora) وحجز موعد بروفة VIP.'
        },
        '3': {
            title: 'فستان درابيه الكريستال العاجي (Ivory Crystal Cascade)',
            origin: 'كولكشن الفخامة الأرستقراطية الملكية',
            desc: 'تحفة فنية كوتور نادرة صُممت لعاشقات الهيبة الملكية من الساتان الحريري الفاخر بلون العاج والشمبانيا، تتألق بأقواس متدلية من سلاسل الكريستال السواروفسكي واللؤلؤ العاجي التي تتحرك بانسيابية مع كل خطوة.',
            img: 'assets/images/model_ivory_swags.jpg',
            fabric: 'ساتان ميكادو ملكي بلون العاج والشمبانيا الأرستقراطي',
            embroidery: 'سلاسل كريستال سواروفسكي متدلية ولؤلؤ باروك نقي',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن فستان درابيه الكريستال العاجي (Ivory Crystal Cascade) وحجز موعد بروفة VIP.'
        },
        '4': {
            title: 'فستان سيلفر بلوسوم (Silver Blossom Ballgown)',
            origin: 'كولكشن إيلا العصري - كوتور فاخر',
            desc: 'فستان عصري فخم بفتحة ياقة مربعة ناعمة (Square Neckline) تبرز جمال الرقبة والكتفين، مشغول بالكامل بتطريزات براقة وبتلات زهور مجسمة تنثر بريقاً فضياً ساحراً يحبس الأنفاس.',
            img: 'assets/images/model_silver_blossom.jpg',
            fabric: 'تول شيمر فضي مستورد وأورجانزا زهرية فاخرة',
            embroidery: 'خرز زجاجي براق وبتلات لؤلؤية ثلاثية الأبعاد 3D',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن فستان سيلفر بلوسوم (Silver Blossom Ballgown) وحجز موعد بروفة VIP.'
        },
        '5': {
            title: 'فستان كوتور بالاس هيريتيج (Couture Palace Heritage)',
            origin: 'معروضات صالة أتيلير إيلا الحصرية',
            desc: 'إطلالة القصور الملكية التاريخية، يتميز بأكمام دانتيل قصيرة وياقة ملوكية وتطريزات نباتية ممتدة على كامل القوام، مع مروحة العروس الكوتور المكسوة بريش النعام واللؤلؤ الطبيعي لزفة أسطورية لا تُنسى.',
            img: 'assets/images/model_palace_couture.jpg',
            fabric: 'دانتيل جيبير كوتور وتول ملكي منفوش مدعم بالجبونة',
            embroidery: 'تطريز يدوي نباتي ومروحة كوتور ملكية بالريش واللؤلؤ',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن فستان كوتور بالاس هيريتيج ومروحة العروس وحجز موعد بروفة.'
        },
        '6': {
            title: 'كورسيه وفستان أوركيد كوتور الملكي (Orchid Haute Couture)',
            origin: 'حرفية وتفصيل أتيلير إيلا اليدوي',
            desc: 'قطعة حصرية متوفرة داخل صالة الأتيلير، تمتاز بكورسيه منحوت بدقة متناهية يبرز تناسق القوام ومطرز بمئات بتلات الزهور البارزة وحبيبات اللؤلؤ البراقة. يمكنكِ تجربته وتعديل المقاس بما يلائم مقاساتكِ بالمليمتر.',
            img: 'assets/images/model_orchid_couture.jpg',
            fabric: 'تول دانتيل إيطالي وحرير ناصع البياض عالي النقاء',
            embroidery: 'تطريز بارز 3D ولؤلؤ نقي وكريستال مجهري يدوي',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن كورسيه وفستان أوركيد كوتور الملكي (Orchid Haute Couture) وحجز بروفة وتعديل مقاس.'
        },
        '7': {
            title: 'عقد شلال الألماس الملكي (Royal Diamond Waterfall Choker)',
            origin: 'مجوهرات وإكسسوارات زفاف VIP الحصرية',
            desc: 'عقد زفاف استثنائي مرصع بأحجار الزركون السويسري الماسي عالي البريق، مصمم بنظام الشلال المتدلي الماسي (Waterfall Fringes) ليعانق العنق بهيبة وفخامة ملكية تضاهي أندر مجوهرات الألماس العالمية.',
            img: 'assets/images/model_diamond_necklace.jpg',
            gallery: [
                'assets/images/model_diamond_necklace.jpg',
                'assets/images/model_diamond_necklace_angle2.jpg'
            ],
            fabric: 'فضة استرلينية مطلية بالروديوم والذهب الأبيض المقاوم للبهتان',
            embroidery: 'أحجار زركون سويسري بقصات ماركيز وبيرل بريليانت',
            whatsappText: 'مرحباً أتيلير إيلا، أود الاستفسار عن طقم عقد شلال الألماس الملكي للعروس وتنسيقه مع فستان الزفاف.'
        }
    };

    function openDressModal(dressId) {
        const dress = dressesData[dressId];
        if (!dress) return;

        modalImg.src = dress.img;
        modalImg.alt = dress.title;
        modalOrigin.textContent = dress.origin;
        modalTitle.textContent = dress.title;
        modalDesc.textContent = dress.desc;

        const fabricEl = document.getElementById('modalFabric');
        const embroideryEl = document.getElementById('modalEmbroidery');
        if (fabricEl) fabricEl.textContent = dress.fabric;
        if (embroideryEl) embroideryEl.textContent = dress.embroidery;

        // إدارة مصغرات المعرض في حال وجود أكثر من صورة/زاوية
        const thumbsContainer = document.getElementById('modalGalleryThumbs');
        if (thumbsContainer) {
            thumbsContainer.innerHTML = '';
            if (dress.gallery && dress.gallery.length > 1) {
                dress.gallery.forEach((imgSrc, index) => {
                    const thumb = document.createElement('button');
                    thumb.type = 'button';
                    thumb.className = `modal-thumb-btn ${index === 0 ? 'active' : ''}`;
                    thumb.setAttribute('aria-label', `عرض زاوية ${index + 1}`);
                    thumb.innerHTML = `<img src="${imgSrc}" alt="زاوية ${index + 1}">`;
                    thumb.addEventListener('click', function () {
                        modalImg.src = imgSrc;
                        thumbsContainer.querySelectorAll('.modal-thumb-btn').forEach(btn => btn.classList.remove('active'));
                        this.classList.add('active');
                    });
                    thumbsContainer.appendChild(thumb);
                });
                thumbsContainer.style.display = 'flex';
            } else {
                thumbsContainer.style.display = 'none';
            }
        }

        const whatsappUrl = `https://wa.me/967784888995?text=${encodeURIComponent(dress.whatsappText)}`;
        modalWhatsAppBtn.setAttribute('href', whatsappUrl);

        dressModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDressModal() {
        dressModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const dressId = this.getAttribute('data-dress');
            openDressModal(dressId);
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDressModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeDressModal);

    window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && dressModal.classList.contains('active')) {
            closeDressModal();
        }
    });

    // 5. نموذج حجز بروفة VIP الذكي عبر واتساب
    const bookingForm = document.getElementById('vipBookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('brideName').value.trim();
            const phone = document.getElementById('bridePhone').value.trim();
            const date = document.getElementById('weddingDate').value;
            const dressPreference = document.getElementById('dressPreference').value;
            const visitTime = document.getElementById('visitTime').value;
            const specialRequests = document.getElementById('specialRequests').value.trim();

            const formattedMessage = 
`✨ *طلب حجز موعد بروفة VIP لدى أتيلير إيلا* ✨

👰 *اسم العروس:* ${name}
📱 *رقم الجوال:* ${phone}
📅 *تاريخ الزفاف التقريبي:* ${date}
👗 *الفستان المفضل:* ${dressPreference}
⏰ *الفترة المفضلة للزيارة:* ${visitTime}
${specialRequests ? `📝 *ملاحظات خاصة:* ${specialRequests}\n` : ''}
أرجو التكرم بتأكيد الموعد والتفاصيل، شكراً لكم!`;

            const whatsappUrl = `https://wa.me/967784888995?text=${encodeURIComponent(formattedMessage)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // 6. زر مشاركة الموقع
    const shareBtn = document.getElementById('shareWebsiteBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function () {
            if (navigator.share) {
                navigator.share({
                    title: 'أتيلير إيلا - Atelier Ella | فساتين زفاف ملكية فاخرة',
                    text: 'اكتشفي أفخم فساتين الزفاف التركية والسعودية الحصرية لدى أتيلير إيلا!',
                    url: window.location.href
                }).catch(() => {});
            } else {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    const originalText = shareBtn.innerHTML;
                    shareBtn.innerHTML = '<i class="fas fa-check"></i> تم نسخ الرابط!';
                    shareBtn.style.background = '#25D366';
                    shareBtn.style.color = '#FFFFFF';
                    setTimeout(() => {
                        shareBtn.innerHTML = originalText;
                        shareBtn.style.background = '';
                        shareBtn.style.color = '';
                    }, 2500);
                });
            }
        });
    }

})();
