// ==================== مدیریت زبان ====================
let currentLanguage = 'fa';
const translations = {};

// بارگذاری ترجمه
async function loadTranslations(lang) {
    if (translations[lang]) return;
    
    try {
        const response = await fetch(`lang/${lang}.json`);
        translations[lang] = await response.json();
    } catch (error) {
        console.error('خطا در بارگذاری ترجمه:', error);
    }
}

// تغییر زبان
async function changeLanguage(lang) {
    if (lang === currentLanguage) return;
    
    await loadTranslations(lang);
    currentLanguage = lang;
    
    // تغییر direction
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    
    // اعمال ترجمه‌ها
    applyTranslations(lang);
    
    // به‌روزرسانی دکمه‌ها
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // ذخیره انتخاب
    localStorage.setItem('preferredLanguage', lang);
}

// اعمال ترجمه
function applyTranslations(lang) {
    const trans = translations[lang];
    if (!trans) return;
    
    // عناصر با data-key
    document.querySelectorAll('[data-key]').forEach(element => {
        const keys = element.dataset.key.split('.');
        let value = trans;
        
        for (const key of keys) {
            value = value ? value[key] : null;
        }
        
        if (value) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else if (element.tagName === 'SELECT') {
                if (element.id === 'subject') {
                    updateSelectOptions(element, lang);
                }
            } else {
                element.textContent = value;
            }
        }
    });
}

// به‌روزرسانی select
function updateSelectOptions(select, lang) {
    if (lang === 'fa') {
        select.innerHTML = `
            <option value="">انتخاب کنید</option>
            <option value="تعمیرات">نظارت بر تعمیرات</option>
            <option value="بازرسی">بازرسی فنی</option>
            <option value="مشاوره">مشاوره خرید/فروش</option>
            <option value="سایر">سایر</option>
        `;
    } else {
        select.innerHTML = `
            <option value="">Please select</option>
            <option value="repairs">Repairs Supervision</option>
            <option value="inspection">Technical Inspection</option>
            <option value="consultation">Purchase/Sale Consultation</option>
            <option value="other">Other</option>
        `;
    }
}

// مقداردهی اولیه زبان
async function initLanguage() {
    const savedLang = localStorage.getItem('preferredLanguage') || 'fa';
    await changeLanguage(savedLang);
    
    // کلیک روی دکمه‌های زبان
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            changeLanguage(btn.dataset.lang);
        });
    });
}

// ==================== منوی موبایل ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ==================== فرم تماس ====================
const contactForm = document.getElementById('messageForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // اعتبارسنجی
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !subject || !message) {
            alert(currentLanguage === 'fa' 
                ? 'لطفاً تمام فیلدهای ضروری را پر کنید.' 
                : 'Please fill all required fields.');
            return;
        }
        
        // پیام موفقیت
        const successMsg = currentLanguage === 'fa'
            ? 'پیام شما ارسال شد. به زودی با شما تماس می‌گیرم.'
            : 'Your message has been sent. I will contact you soon.';
        
        alert(successMsg);
        contactForm.reset();
    });
}

// ==================== سال کپی رایت ====================
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ==================== اسکرول نرم ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== نوار ناوبری هنگام اسکرول ====================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = 'var(--white)';
            navbar.style.backdropFilter = 'none';
        }
    }
});

// ==================== اجرا هنگام بارگذاری ====================
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
});