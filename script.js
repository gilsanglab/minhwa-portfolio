const translations = {
    ko: {
        nav: {
            about: "소개",
            works: "작품",
            contact: "연락처"
        },
        hero: {
            title: "전통의 숨결, 현대의 감각",
            subtitle: "민화, 그 따뜻한 이야기"
        },
        about: {
            title: "작가 소개",
            desc: "안녕하세요. 저는 민화 작가 [이름]입니다.<br>우리의 전통 그림인 민화 속에 담긴 소망과 이야기를 현대적으로 풀어내고 있습니다.<br>자연과 삶의 모습을 따뜻한 시선으로 담아냅니다."
        },
        works: {
            title: "작품 갤러리"
        },
        contact: {
            title: "연락하기",
            desc: "작품 문의 및 협업 제안은 언제든 환영합니다."
        }
    },
    en: {
        nav: {
            about: "About",
            works: "Works",
            contact: "Contact"
        },
        hero: {
            title: "Traditional Soul, Modern Touch",
            subtitle: "Minhwa, The Story of Warmth"
        },
        about: {
            title: "About Artist",
            desc: "Hello, I am [Name], a Minhwa artist.<br>I reinterpret the wishes and stories contained in our traditional Korean paintings with a modern perspective.<br>I capture nature and life with a warm gaze."
        },
        works: {
            title: "Gallery"
        },
        contact: {
            title: "Contact",
            desc: "Feel free to contact me for inquiries and collaborations."
        }
    }
};

const worksData = [
    {
        id: 1,
        title: "작품 제목 1",
        title_en: "Artwork Title 1",
        src: "assets/images/work1.jpg", // Placeholder
        desc: "작품 설명입니다.",
        desc_en: "Description of the artwork."
    },
    {
        id: 2,
        title: "작품 제목 2",
        title_en: "Artwork Title 2",
        src: "assets/images/work2.jpg", // Placeholder
        desc: "작품 설명입니다.",
        desc_en: "Description of the artwork."
    },
    {
        id: 3,
        title: "작품 제목 3",
        title_en: "Artwork Title 3",
        src: "assets/images/work3.jpg", // Placeholder
        desc: "작품 설명입니다.",
        desc_en: "Description of the artwork."
    }
];

let currentLang = 'ko';

// Init
document.addEventListener('DOMContentLoaded', () => {
    // Check if lang is preferred
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang) {
        setLanguage(savedLang);
    }

    // Render Gallery (initial render with default titles)
    renderGallery();
});

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('preferredLang', lang);

    // Hide overlay
    const overlay = document.getElementById('lang-overlay');
    const mainApp = document.getElementById('main-app');

    if (overlay && mainApp) {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.classList.add('hidden');
            mainApp.classList.remove('hidden');
            // Trigger reflow
            void mainApp.offsetWidth;
            mainApp.style.opacity = '1';
        }, 500);
    }

    updateContent();
    updateButtonLabels();
    renderGallery(); // Re-render gallery to update titles if they are part of the grid
}

function updateContent() {
    const elements = document.querySelectorAll('[data-key]');

    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        const keys = key.split('.');

        let value = translations[currentLang];
        keys.forEach(k => {
            if (value) value = value[k];
        });

        if (value) {
            el.innerHTML = value;
        }
    });

    // Update specific attributes if needed (e.g., placeholders)
    document.documentElement.lang = currentLang;
}

function updateButtonLabels() {
    const btn = document.getElementById('curr-lang-btn');
    if (btn) {
        btn.textContent = currentLang === 'ko' ? 'EN' : 'KR';
    }
}

function toggleLanguage() {
    const newLang = currentLang === 'ko' ? 'en' : 'ko';
    setLanguage(newLang);
}

function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = '';

    worksData.forEach(work => {
        const title = currentLang === 'ko' ? work.title : work.title_en;
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.onclick = () => openModal(work);

        // Use a placeholder if image fails to load
        const img = document.createElement('img');
        img.className = 'gallery-img';
        img.src = work.src;
        img.alt = title;
        img.onerror = function () {
            this.src = 'https://via.placeholder.com/300x250?text=Minhwa+Art';
        };

        const caption = document.createElement('div');
        caption.className = 'gallery-caption';
        caption.innerText = title;

        item.appendChild(img);
        item.appendChild(caption);
        grid.appendChild(item);
    });
}

// Modal Logic
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('modal-caption');

function openModal(work) {
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.style.display = "flex"; // Ensure flex display for centering

    modalImg.src = work.src;
    modalImg.onerror = function () {
        this.src = 'https://via.placeholder.com/800x600?text=Minhwa+Art+Full';
    };

    captionText.innerHTML = `<strong>${currentLang === 'ko' ? work.title : work.title_en}</strong><br>${currentLang === 'ko' ? work.desc : work.desc_en}`;
}

function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.style.display = "none";
}

// Close modal when clicking outside
window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}
