// ==================================================
// SCHEMESAATHI 
// ==================================================

let currentUser = null;
let transactions = [];
let applications = [];
let favorites = [];
let notifications = [];
let budgetLimit = 0;
let voiceEnabled = true;
let currentLanguage = 'en';
let userDocuments = {};
let feedbackList = [];

function updateTTSButton() {
    const ttsBtn = document.getElementById("ttsToggle");
    if (ttsBtn) {
        const langText = {
            en: { voiceOn: 'Voice ON', voiceOff: 'Voice OFF' },
            hi: { voiceOn: 'वॉयस ऑन', voiceOff: 'वॉयस ऑफ' }
        };
        const text = langText[currentLanguage];
        ttsBtn.classList.toggle('active', voiceEnabled);
        ttsBtn.innerHTML = voiceEnabled 
            ? '<i class="fas fa-volume-up"></i> ' + text.voiceOn 
            : '<i class="fas fa-volume-mute"></i> ' + text.voiceOff;
    }
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('currentLanguage', lang);
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.id === ('lang' + lang.toUpperCase()));
    });
    
    updateChatbotLanguage();
    updateWebsiteText();
    updateTTSButton();
    showToast(lang === 'hi' ? 'भाषा हिंदी में बदल दी गई!' : 'Language changed to English!', 'success');
}

function updateChatbotLanguage() {
    const welcomeMsg = currentLanguage === 'hi' 
        ? '👋 नमस्ते! मैं SchemeSaathi हूं। मुझसे किसी भी सरकारी योजना जैसे PM किसान, आयुष्मान भारत, स्टार्टअप इंडिया, स्कॉलरशिप, महिला योजनाओं और अधिक के बारे में पूछें! मैं आपको विस्तृत जानकारी दूंगा।'
        : '👋 Hello! I\'m SchemeSaathi. Ask me about any government scheme like PM Kisan, Ayushman Bharat, Startup India, scholarships, women schemes, and more! I\'ll provide you with detailed information.';
        
    const messages = document.getElementById('chatMessages');
    if (messages && messages.children.length > 0) {
        messages.children[0].querySelector('.message-content p').textContent = welcomeMsg;
    }
}

function updateWebsiteText() {
    const langText = {
        en: {
            navHome: 'Home',
            navSchemes: 'Schemes',
            navDashboard: 'Dashboard',
            navFinance: 'Finance',
            navChat: 'AI Chat',
            navContact: 'Contact',
            authBtn: 'Login',
            heroBadge: 'Government Scheme Portal',
            heroTitle: 'Discover <span class="gradient-text">Government Schemes</span>',
            heroDesc: 'Find and apply for government schemes easily. Get detailed information, check eligibility, and apply directly.',
            heroBtn1: 'Explore Schemes',
            heroBtn2: 'Chat with AI',
            stat1: 'Happy Users',
            stat2: 'Schemes',
            stat3: 'Applications',
            scrollLabel: 'Scroll to Explore',
            featuresBadge: 'Why Choose Us',
            featuresTitle: 'Powerful <span class="gradient-text">Features</span>',
            featuresDesc: 'Everything you need to find, understand, and apply for government schemes.',
            feature1Title: 'Smart AI Assistant',
            feature1Desc: 'Get instant answers to all your scheme-related questions.',
            feature2Title: 'Eligibility Check',
            feature2Desc: 'Find out which schemes you qualify for in seconds.',
            feature3Title: 'Direct Apply',
            feature3Desc: 'Apply directly to government portals with one click.',
            feature4Title: 'Scheme Comparison',
            feature4Desc: 'Compare multiple schemes side by side easily.',
            schemesBadge: 'Government Schemes',
            schemesTitle: 'Popular <span class="gradient-text">Schemes</span>',
            schemesDesc: 'Browse through the most beneficial government schemes.',
            searchPlaceholder: 'Search schemes...',
            schemeDetailsBtn: 'View Details',
            schemeApplyBtn: 'Apply Now',
            schemeAddFav: 'Add to Favorites',
            dashboardBadge: 'Dashboard',
            dashboardTitle: 'Your <span class="gradient-text">Dashboard</span>',
            dashboardDesc: 'Manage your profile, applications, and favorite schemes.',
            dashboardSidebarProfile: 'Profile',
            dashboardSidebarSchemes: 'My Schemes',
            dashboardSidebarFinance: 'Finance',
            dashboardSidebarSettings: 'Settings',
            chatbotBadge: 'AI Assistant',
            chatbotTitle: 'Chat with <span class="gradient-text">SchemeSaathi</span>',
            chatbotDesc: 'Get instant answers about any government scheme.',
            voiceOn: 'Voice ON',
            voiceOff: 'Voice OFF',
            typeMessage: 'Type your message...',
            send: 'Send',
            suggestionsPmKisan: 'PM Kisan',
            suggestionsAyushman: 'Ayushman',
            suggestionsStartup: 'Startup',
            suggestionsScholarships: 'Scholarships'
        },
        hi: {
            navHome: 'होम',
            navSchemes: 'योजनाएँ',
            navDashboard: 'डैशबोर्ड',
            navFinance: 'वित्त',
            navChat: 'AI चैट',
            navContact: 'संपर्क',
            authBtn: 'लॉगिन',
            heroBadge: 'सरकारी योजना पोर्टल',
            heroTitle: '<span class="gradient-text">सरकारी योजनाएँ</span> खोजें',
            heroDesc: 'सरकारी योजनाओं को आसानी से खोजें और आवेदन करें। विस्तृत जानकारी प्राप्त करें, पात्रता जांचें और सीधे आवेदन करें।',
            heroBtn1: 'योजनाएँ खोजें',
            heroBtn2: 'AI से बात करें',
            stat1: 'खुश उपयोगकर्ता',
            stat2: 'योजनाएँ',
            stat3: 'आवेदन',
            scrollLabel: 'अन्वेषण करने के लिए स्क्रॉल करें',
            featuresBadge: 'हमें क्यों चुनें',
            featuresTitle: 'शक्तिशाली <span class="gradient-text">विशेषताएँ</span>',
            featuresDesc: 'सरकारी योजनाओं को खोजने, समझने और आवेदन करने के लिए आपको जो कुछ भी चाहिए।',
            feature1Title: 'स्मार्ट AI सहायक',
            feature1Desc: 'आपके सभी योजना संबंधी प्रश्नों के तत्काल उत्तर प्राप्त करें।',
            feature2Title: 'पात्रता जांच',
            feature2Desc: 'कुछ ही सेकंड में पता करें कि आप किन योजनाओं के योग्य हैं।',
            feature3Title: 'सीधा आवेदन',
            feature3Desc: 'एक क्लिक से सीधे सरकारी पोर्टल पर आवेदन करें।',
            feature4Title: 'योजना तुलना',
            feature4Desc: 'एक साथ कई योजनाओं की तुलना आसानी से करें।',
            schemesBadge: 'सरकारी योजनाएँ',
            schemesTitle: 'लोकप्रिय <span class="gradient-text">योजनाएँ</span>',
            schemesDesc: 'सबसे लाभदायक सरकारी योजनाओं को ब्राउज़ करें।',
            searchPlaceholder: 'योजनाएँ खोजें...',
            schemeDetailsBtn: 'विवरण देखें',
            schemeApplyBtn: 'अब आवेदन करें',
            schemeAddFav: 'पसंदीदा में जोड़ें',
            dashboardBadge: 'डैशबोर्ड',
            dashboardTitle: 'आपका <span class="gradient-text">डैशबोर्ड</span>',
            dashboardDesc: 'अपनी प्रोफाइल, आवेदन और पसंदीदा योजनाएँ प्रबंधित करें।',
            dashboardSidebarProfile: 'प्रोफाइल',
            dashboardSidebarSchemes: 'मेरी योजनाएँ',
            dashboardSidebarFinance: 'वित्त',
            dashboardSidebarSettings: 'सेटिंग्स',
            chatbotBadge: 'AI सहायक',
            chatbotTitle: '<span class="gradient-text">SchemeSaathi</span> से बात करें',
            chatbotDesc: 'किसी भी सरकारी योजना के बारे में तत्काल उत्तर प्राप्त करें।',
            voiceOn: 'वॉयस ऑन',
            voiceOff: 'वॉयस ऑफ',
            typeMessage: 'अपना संदेश टाइप करें...',
            send: 'भेजें',
            suggestionsPmKisan: 'PM किसान',
            suggestionsAyushman: 'आयुष्मान',
            suggestionsStartup: 'स्टार्टअप',
            suggestionsScholarships: 'स्कॉलरशिप'
        }
    };
    
    const text = langText[currentLanguage];
    
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks[0]) navLinks[0].innerHTML = '<i class="fas fa-home"></i> ' + text.navHome;
    if (navLinks[1]) navLinks[1].innerHTML = '<i class="fas fa-file-contract"></i> ' + text.navSchemes;
    if (navLinks[2]) navLinks[2].innerHTML = '<i class="fas fa-tachometer-alt"></i> ' + text.navDashboard;
    if (navLinks[3]) navLinks[3].innerHTML = '<i class="fas fa-wallet"></i> ' + text.navFinance;
    if (navLinks[4]) navLinks[4].innerHTML = '<i class="fas fa-robot"></i> ' + text.navChat;
    if (navLinks[5]) navLinks[5].innerHTML = '<i class="fas fa-phone"></i> ' + text.navContact;
    
    const authBtnText = document.getElementById('authBtnText');
    if (authBtnText) authBtnText.textContent = text.authBtn;
    
    const heroBadge = document.querySelector('.hero-badge span');
    if (heroBadge) heroBadge.textContent = text.heroBadge;
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.innerHTML = text.heroTitle;
    
    const heroDesc = document.querySelector('.hero-description');
    if (heroDesc) heroDesc.textContent = text.heroDesc;
    
    const heroBtns = document.querySelectorAll('.hero-actions .btn');
    if (heroBtns[0]) heroBtns[0].textContent = text.heroBtn1;
    if (heroBtns[1]) heroBtns[1].textContent = text.heroBtn2;
    
    const statLabels = document.querySelectorAll('.stat-label');
    if (statLabels[0]) statLabels[0].textContent = text.stat1;
    if (statLabels[1]) statLabels[1].textContent = text.stat2;
    if (statLabels[2]) statLabels[2].textContent = text.stat3;
    
    const scrollLabel = document.querySelector('.scroll-indicator span');
    if (scrollLabel) scrollLabel.textContent = text.scrollLabel;
    
    const featuresBadge = document.querySelectorAll('.section-badge');
    if (featuresBadge[0]) featuresBadge[0].innerHTML = '<i class="fas fa-star"></i> ' + text.featuresBadge;
    if (featuresBadge[1]) featuresBadge[1].innerHTML = '<i class="fas fa-file-contract"></i> ' + text.schemesBadge;
    if (featuresBadge[2]) featuresBadge[2].innerHTML = '<i class="fas fa-tachometer-alt"></i> ' + text.dashboardBadge;
    if (featuresBadge[3]) featuresBadge[3].innerHTML = '<i class="fas fa-robot"></i> ' + text.chatbotBadge;
    
    const featuresTitle = document.querySelectorAll('.section-title');
    if (featuresTitle[0]) featuresTitle[0].innerHTML = text.featuresTitle;
    if (featuresTitle[1]) featuresTitle[1].innerHTML = text.schemesTitle;
    if (featuresTitle[2]) featuresTitle[2].innerHTML = text.dashboardTitle;
    if (featuresTitle[3]) featuresTitle[3].innerHTML = text.chatbotTitle;
    
    const featuresDesc = document.querySelectorAll('.section-description');
    if (featuresDesc[0]) featuresDesc[0].textContent = text.featuresDesc;
    if (featuresDesc[1]) featuresDesc[1].textContent = text.schemesDesc;
    if (featuresDesc[2]) featuresDesc[2].textContent = text.dashboardDesc;
    if (featuresDesc[3]) featuresDesc[3].textContent = text.chatbotDesc;
    
    const searchInput = document.getElementById('schemeSearch');
    if (searchInput) searchInput.placeholder = text.searchPlaceholder;
    
    const chatInput = document.getElementById('chatInput');
    if (chatInput) chatInput.placeholder = text.typeMessage;
    
    const ttsBtn = document.getElementById('ttsToggle');
    if (ttsBtn) {
        ttsBtn.innerHTML = voiceEnabled 
            ? '<i class="fas fa-volume-up"></i> ' + text.voiceOn 
            : '<i class="fas fa-volume-mute"></i> ' + text.voiceOff;
    }
    
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');
    if (suggestionBtns[0]) suggestionBtns[0].innerHTML = '<i class="fas fa-seedling"></i> ' + text.suggestionsPmKisan;
    if (suggestionBtns[1]) suggestionBtns[1].innerHTML = '<i class="fas fa-heartbeat"></i> ' + text.suggestionsAyushman;
    if (suggestionBtns[2]) suggestionBtns[2].innerHTML = '<i class="fas fa-rocket"></i> ' + text.suggestionsStartup;
    if (suggestionBtns[3]) suggestionBtns[3].innerHTML = '<i class="fas fa-graduation-cap"></i> ' + text.suggestionsScholarships;
    
    const featureCards = document.querySelectorAll('.feature-card');
    if (featureCards[0]) {
        featureCards[0].querySelector('h3').textContent = text.feature1Title;
        featureCards[0].querySelector('p').textContent = text.feature1Desc;
    }
    if (featureCards[1]) {
        featureCards[1].querySelector('h3').textContent = text.feature2Title;
        featureCards[1].querySelector('p').textContent = text.feature2Desc;
    }
    if (featureCards[2]) {
        featureCards[2].querySelector('h3').textContent = text.feature3Title;
        featureCards[2].querySelector('p').textContent = text.feature3Desc;
    }
    if (featureCards[3]) {
        featureCards[3].querySelector('h3').textContent = text.feature4Title;
        featureCards[3].querySelector('p').textContent = text.feature4Desc;
    }
}

const schemeData = [
    {
        id: "pm-kisan",
        name: "PM Kisan Yojana",
        category: "agriculture",
        description: "Financial support for farmers across India.",
        details: "PM Kisan Samman Nidhi Yojana is a Central Sector Scheme with 100% funding from Government of India. It provides income support of ₹6,000 per year to all land holding farmer families across the country.",
        eligibility: ["Must be a farmer family", "Own cultivable land", "Indian citizen"],
        benefits: ["₹6000 annual income support", "Direct bank transfer (DBT)", "3 installments of ₹2000 each"],
        applyLink: "https://pmkisan.gov.in",
        documents: ["Aadhaar Card", "Land ownership documents", "Bank account details"],
        lastDate: "Open throughout the year"
    },
    {
        id: "ayushman",
        name: "Ayushman Bharat Yojana",
        category: "health",
        description: "Free healthcare insurance up to ₹5 lakh per family.",
        details: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB-PMJAY) provides free health insurance coverage of up to ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
        eligibility: ["Families listed in SECC 2011 database", "Low-income families", "Rural and urban poor"],
        benefits: ["Free healthcare up to ₹5 lakh", "Covers pre and post hospitalization", "Cashless treatment", "1400+ procedures covered"],
        applyLink: "https://pmjay.gov.in",
        documents: ["Aadhaar Card", "Ration card", "Income certificate"],
        lastDate: "Open throughout the year"
    },
    {
        id: "startup",
        name: "Startup India",
        category: "startup",
        description: "Funding, tax benefits, and mentorship for startups.",
        details: "Startup India is a flagship initiative of the Government of India intended to build a strong ecosystem for nurturing innovation and startups in the country.",
        eligibility: ["Must be a registered startup", "Less than 10 years old", "Annual turnover less than ₹100 crore"],
        benefits: ["Tax holiday for 3 years", "Self-certification compliance", "Fast-track patent examination", "Funding support"],
        applyLink: "https://startupindia.gov.in",
        documents: ["Certificate of incorporation", "PAN card", "GST registration"],
        lastDate: "Open throughout the year"
    },
    {
        id: "skill",
        name: "Skill India Mission",
        category: "skill",
        description: "Free skill development and training programs.",
        details: "Skill India Mission aims to train over 40 crore people in different skills by 2022 through various schemes and initiatives.",
        eligibility: ["Indian citizen", "Age 15-45 years", "Looking for skill development"],
        benefits: ["Free skill training", "Industry-recognized certification", "Placement assistance", "Stipend during training"],
        applyLink: "https://skillindia.gov.in",
        documents: ["Aadhaar Card", "Educational certificates", "Address proof"],
        lastDate: "Open throughout the year"
    },
    {
        id: "mudra",
        name: "Mudra Loan Yojana",
        category: "startup",
        description: "Collateral-free loans up to ₹10 lakh for small businesses.",
        details: "Pradhan Mantri MUDRA Yojana provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises.",
        eligibility: ["Small business owner", "Indian resident", "Manufacturing, trading, or service sector"],
        benefits: ["Loans up to ₹10 lakh", "No collateral required", "Low interest rates", "Three loan categories: Shishu, Kishore, Tarun"],
        applyLink: "https://mudra.org.in",
        documents: ["Business plan", "Identity proof", "Address proof", "Bank statements"],
        lastDate: "Open throughout the year"
    },
    {
        id: "beti",
        name: "Beti Bachao Beti Padhao",
        category: "women",
        description: "Women empowerment and girl child education scheme.",
        details: "Beti Bachao Beti Padhao aims to address the issue of declining child sex ratio and promote education of girl children.",
        eligibility: ["Families with girl child", "Girl child aged 0-18 years"],
        benefits: ["Education support", "Financial assistance", "Awareness programs", "Protection for girl child"],
        applyLink: "https://wcd.nic.in",
        documents: ["Birth certificate", "Aadhaar card", "Address proof"],
        lastDate: "Open throughout the year"
    },
    {
        id: "nsp",
        name: "National Scholarship Portal",
        category: "education",
        description: "Scholarships for students across all levels.",
        details: "National Scholarship Portal is a one-stop platform for various scholarships offered by Central Government, State Governments, and other organizations.",
        eligibility: ["Students pursuing education", "Meet income criteria", "Good academic record"],
        benefits: ["Tuition fee reimbursement", "Maintenance allowance", "Book grant", "Hostel fee"],
        applyLink: "https://scholarships.gov.in",
        documents: ["Mark sheets", "Income certificate", "Caste certificate", "Bank details"],
        lastDate: "Varies by scholarship"
    },
    {
        id: "pmvy",
        name: "Pradhan Mantri Vaya Vandana Yojana",
        category: "health",
        description: "Pension scheme for senior citizens aged 60+.",
        details: "PMVVY is a pension scheme exclusively for senior citizens aged 60 years and above, providing assured return of 8% per annum.",
        eligibility: ["Senior citizen (60+ years)", "Indian resident"],
        benefits: ["Guaranteed pension", "Life insurance cover", "Loan facility after 3 years", "Tenure of 10 years"],
        applyLink: "https://LICIndia.in",
        documents: ["Age proof", "Identity proof", "Address proof", "Bank details"],
        lastDate: "31st March 2025"
    },
    {
        id: "pm-awas",
        name: "PM Awas Yojana",
        category: "agriculture",
        description: "Affordable housing for all by 2024.",
        details: "Pradhan Mantri Awas Yojana aims to provide affordable housing to the urban and rural poor with financial assistance for construction or purchase of houses.",
        eligibility: ["Low-income families", "Economically Weaker Sections (EWS)", "Lower Income Groups (LIG)"],
        benefits: ["Financial assistance up to ₹2.67 lakh", "Subsidized home loan interest", "PMAY-U for urban, PMAY-G for rural"],
        applyLink: "https://pmaymis.gov.in",
        documents: ["Aadhaar Card", "Income certificate", "Address proof", "Bank details"],
        lastDate: "Open throughout the year"
    },
    {
        id: "ujjwala",
        name: "PM Ujjwala Yojana",
        category: "health",
        description: "Free LPG connections for BPL families.",
        details: "Pradhan Mantri Ujjwala Yojana provides free LPG connections to women from BPL families to promote clean cooking fuel and reduce health hazards.",
        eligibility: ["BPL family", "Woman applicant", "No existing LPG connection"],
        benefits: ["Free LPG connection", "Financial assistance for stove & first refill", "Clean cooking fuel"],
        applyLink: "https://pmuy.gov.in",
        documents: ["Aadhaar Card", "BPL card", "Ration card", "Bank details"],
        lastDate: "Open throughout the year"
    },
    {
        id: "atal-pension",
        name: "Atal Pension Yojana",
        category: "health",
        description: "Pension scheme for unorganized sector workers.",
        details: "Atal Pension Yojana provides guaranteed pension to workers in the unorganized sector with contributions starting from as low as ₹42 per month.",
        eligibility: ["Age 18-40 years", "Savings bank account", "Unorganized sector worker"],
        benefits: ["Guaranteed pension from ₹1000 to ₹5000", "Government co-contribution", "Nominee facility"],
        applyLink: "https://npscra.nsdl.co.in",
        documents: ["Aadhaar Card", "Bank account details", "Age proof"],
        lastDate: "Open throughout the year"
    },
    {
        id: "digital-india",
        name: "Digital India",
        category: "skill",
        description: "Transform India into a digitally empowered society.",
        details: "Digital India aims to ensure government services are available to citizens electronically through improved online infrastructure and internet connectivity.",
        eligibility: ["All Indian citizens", "Looking for digital services", "Entrepreneurs & businesses"],
        benefits: ["Digital literacy", "E-governance services", "Digital payment systems", "Broadband connectivity"],
        applyLink: "https://digitalindia.gov.in",
        documents: ["Aadhaar Card", "Identity proof"],
        lastDate: "Open throughout the year"
    },
    {
        id: "make-in-india",
        name: "Make in India",
        category: "startup",
        description: "Encourage manufacturing and investments in India.",
        details: "Make in India is an initiative to encourage companies to manufacture their products in India and increase investment in manufacturing sector.",
        eligibility: ["Manufacturing companies", "Startups", "Investors", "MSMEs"],
        benefits: ["Tax incentives", "Simplified regulations", "Investment facilitation", "Infrastructure support"],
        applyLink: "https://makeinindia.gov.in",
        documents: ["Company registration", "PAN card", "GST details"],
        lastDate: "Open throughout the year"
    },
    {
        id: "swachh-bharat",
        name: "Swachh Bharat Mission",
        category: "health",
        description: "Clean India campaign for sanitation and hygiene.",
        details: "Swachh Bharat Mission aims to clean India's streets, roads, and infrastructure, and eliminate open defecation through construction of toilets.",
        eligibility: ["Rural households", "Urban households", "Schools", "Community institutions"],
        benefits: ["Free toilet construction", "Financial incentives", "Awareness programs", "Clean environment"],
        applyLink: "https://swachhbharatmission.gov.in",
        documents: ["Aadhaar Card", "Address proof"],
        lastDate: "Open throughout the year"
    },
    {
        id: "mnrega",
        name: "MNREGA",
        category: "agriculture",
        description: "Guaranteed 100 days wage employment in rural areas.",
        details: "Mahatma Gandhi National Rural Employment Guarantee Act guarantees 100 days of wage employment per year to every rural household whose adult members volunteer to do unskilled manual work.",
        eligibility: ["Rural household", "Adult members willing to work", "Indian citizen"],
        benefits: ["100 days guaranteed employment", "Minimum wage", "Work within 5 km", "Women empowerment"],
        applyLink: "https://nrega.nic.in",
        documents: ["Job card", "Aadhaar Card", "Bank details"],
        lastDate: "Open throughout the year"
    }
];

const categoryColors = {
    agriculture: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    health: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    education: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    startup: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    women: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    skill: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)"
};

const categoryIcons = {
    agriculture: "fas fa-seedling",
    health: "fas fa-heartbeat",
    education: "fas fa-graduation-cap",
    startup: "fas fa-rocket",
    women: "fas fa-female",
    skill: "fas fa-tools"
};

// ===== GLOBAL INITIALIZATION =====
document.addEventListener("DOMContentLoaded", function() {
    createParticles();
    setTimeout(() => {
        const preloader = document.getElementById("preloader");
        if (preloader) preloader.style.display = "none";
        showToast("Welcome to SchemeSaathi 🚀", "success");
    }, 2500);
    initApp();
    updateDashboardVisibility();
});

function updateDashboardVisibility() {
    const prompt = document.getElementById("dashboardLoginPrompt");
    const content = document.getElementById("dashboardContent");
    if (currentUser) {
        if (prompt) prompt.style.display = "none";
        if (content) content.style.display = "block";
    } else {
        if (prompt) prompt.style.display = "block";
        if (content) content.style.display = "none";
    }
}

function initApp() {
    loadFromStorage();
    const savedLang = localStorage.getItem('currentLanguage');
    if (savedLang) {
        currentLanguage = savedLang;
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.id === ('lang' + savedLang.toUpperCase()));
        });
        updateChatbotLanguage();
        updateWebsiteText();
    }
    registerAllEventListeners();
    setupStarRating();
    setupFeedbackForm();
    renderSchemes();
    populateAllSelectors();
    renderTransactions();
    renderApplications();
    renderFavorites();
    loadProfile();
    updateDashboard();
    updateProfileDisplay();
    updateTTSButton();
    loadDocuments();
    animateCounters();
    updateClock();
    setInterval(updateClock, 1000);
    checkBudget();
}

// ===== REGISTER ALL EVENT LISTENERS =====
function registerAllEventListeners() {
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", function() {
            document.body.classList.toggle("dark");
            const icon = this.querySelector("i");
            if (document.body.classList.contains("dark")) {
                localStorage.setItem("theme", "dark");
                icon.className = "fas fa-sun";
            } else {
                localStorage.setItem("theme", "light");
                icon.className = "fas fa-moon";
            }
        });
    }

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        const themeIcon = document.querySelector("#themeBtn i");
        if (themeIcon) themeIcon.className = "fas fa-sun";
    }

    const notifBtn = document.getElementById("notifBtn");
    if (notifBtn) {
        notifBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            const panel = document.getElementById("notificationsPanel");
            if (panel) {
                panel.classList.toggle("active");
                renderNotificationsList();
            }
        });
    }

    const clearNotifs = document.getElementById("clearNotifs");
    if (clearNotifs) {
        clearNotifs.addEventListener("click", function() {
            notifications = [];
            saveToStorage();
            renderNotificationsList();
            showToast("Notifications cleared!", "success");
        });
    }

    document.addEventListener("click", function() {
        const panel = document.getElementById("notificationsPanel");
        if (panel) panel.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(function(link) {
        link.addEventListener("click", function() {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    document.querySelectorAll(".sidebar-btn").forEach(function(btn) {
        btn.addEventListener("click", function() {
            document.querySelectorAll(".sidebar-btn").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
            this.classList.add("active");
            const tab = this.getAttribute("data-tab");
            const content = document.getElementById(tab);
            if (content) content.classList.add("active");
        });
    });

    document.querySelectorAll(".faq-question").forEach(function(q) {
        q.addEventListener("click", function() {
            const item = this.parentElement;
            if (item) item.classList.toggle("active");
        });
    });

    document.querySelectorAll(".auth-tab").forEach(function(tab) {
        tab.addEventListener("click", function() {
            document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
            document.querySelectorAll(".auth-form").forEach(f => f.classList.remove("active"));
            this.classList.add("active");
            const auth = this.getAttribute("data-auth");
            const form = document.getElementById(auth + "Form");
            if (form) form.classList.add("active");
        });
    });

    const checkBtn = document.getElementById("checkEligibilityBtn");
    if (checkBtn) checkBtn.addEventListener("click", checkEligibility);
    
    const compareBtn = document.getElementById("showComparisonBtn");
    if (compareBtn) compareBtn.addEventListener("click", showComparison);
    
    const transBtn = document.getElementById("addTransBtn");
    if (transBtn) transBtn.addEventListener("click", addTransaction);
    
    const budgetBtn = document.getElementById("setBudgetBtn");
    if (budgetBtn) budgetBtn.addEventListener("click", setBudget);
    
    const chatBtn = document.getElementById("sendChatBtn");
    if (chatBtn) chatBtn.addEventListener("click", sendChatMessage);

    const voiceBtn = document.getElementById("voiceInputBtn");
    if (voiceBtn) voiceBtn.addEventListener("click", startVoiceInput);

    const ttsBtn = document.getElementById("ttsToggle");
    if (ttsBtn) {
        ttsBtn.addEventListener("click", function() {
            voiceEnabled = !voiceEnabled;
            localStorage.setItem('voiceEnabled', voiceEnabled);
            this.classList.toggle("active");
            updateTTSButton();
            if (!voiceEnabled) {
                window.speechSynthesis.cancel();
            }
        });
    }

    const profileForm = document.getElementById("profileForm");
    if (profileForm) {
        profileForm.addEventListener("submit", function(e) {
            e.preventDefault();
            saveProfile();
        });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            showToast("Message sent successfully! ✅", "success");
            this.reset();
        });
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function(e) {
            e.preventDefault();
            handleRegister();
        });
    }

    const chatInput = document.getElementById("chatInput");
    if (chatInput) {
        chatInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") sendChatMessage();
        });
    }

    const schemeSearch = document.getElementById("schemeSearch");
    if (schemeSearch) {
        schemeSearch.addEventListener("keyup", filterSchemes);
    }

    const categoryFilter = document.getElementById("categoryFilter");
    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterSchemes);
    }

    const fab = document.getElementById("fab");
    if (fab) {
        fab.addEventListener("click", function() {
            scrollToSection("chatbot");
        });
    }

    const detailModalClose = document.querySelector("#detailModal .modal-close");
    const detailModalOverlay = document.querySelector("#detailModal .modal-overlay");
    if (detailModalClose) detailModalClose.addEventListener("click", closeDetailModal);
    if (detailModalOverlay) detailModalOverlay.addEventListener("click", closeDetailModal);

    const authModalClose = document.querySelector("#authModal .modal-close");
    const authModalOverlay = document.querySelector("#authModal .modal-overlay");
    if (authModalClose) authModalClose.addEventListener("click", closeAuthModal);
    if (authModalOverlay) authModalOverlay.addEventListener("click", closeAuthModal);

    const compareModalClose = document.querySelector("#compareModal .modal-close");
    const compareModalOverlay = document.querySelector("#compareModal .modal-overlay");
    if (compareModalClose) compareModalClose.addEventListener("click", closeCompareModal);
    if (compareModalOverlay) compareModalOverlay.addEventListener("click", closeCompareModal);

    const logo = document.querySelector(".logo");
    if (logo) {
        logo.addEventListener("click", function() {
            scrollToSection("home");
        });
    }

    const transDate = document.getElementById("transDate");
    if (transDate) {
        transDate.valueAsDate = new Date();
    }

    const tips = [
        "Tip: Save at least 20% of your monthly income!",
        "Tip: Farmers can apply for PM Kisan scheme!",
        "Tip: Check out scholarships for students!",
        "Tip: Ayushman Bharat provides free healthcare!"
    ];
    setInterval(function() {
        const tip = tips[Math.floor(Math.random() * tips.length)];
        addNotification(tip);
    }, 120000);

    window.addEventListener("offline", function() {
        showToast("You are Offline ❌", "info");
    });

    window.addEventListener("online", function() {
        showToast("Internet Connected ✅", "success");
    });
}

// ===== BASIC UTILITY =====
function scrollToSection(id) {
    if (id === 'dashboard' && !currentUser) {
        showToast("Please login first to access dashboard! 🔒", "info");
        openAuthModal();
        return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 15 + "s";
        particle.style.animationDuration = (10 + Math.random() * 10) + "s";
        particle.style.width = (5 + Math.random() * 10) + "px";
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

// ===== STORAGE =====
function loadFromStorage() {
    currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
    transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    applications = JSON.parse(localStorage.getItem("applications")) || [];
    favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    notifications = JSON.parse(localStorage.getItem("notifications")) || [];
    budgetLimit = parseInt(localStorage.getItem("budgetLimit")) || 0;
    userDocuments = JSON.parse(localStorage.getItem("userDocuments")) || {};
    feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
    const savedVoice = localStorage.getItem('voiceEnabled');
    if (savedVoice !== null) {
        voiceEnabled = savedVoice === 'true';
    }
}

function saveToStorage() {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.setItem("applications", JSON.stringify(applications));
    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("notifications", JSON.stringify(notifications));
    localStorage.setItem("budgetLimit", budgetLimit);
    localStorage.setItem("userDocuments", JSON.stringify(userDocuments));
    localStorage.setItem("feedbackList", JSON.stringify(feedbackList));
}

function setupStarRating() {
    const stars = document.querySelectorAll('#starRating i');
    const ratingInput = document.getElementById('ratingValue');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            ratingInput.value = rating;
            updateStars(rating);
        });
        
        star.addEventListener('mouseover', function() {
            updateStars(parseInt(this.dataset.rating));
        });
        
        star.addEventListener('mouseleave', function() {
            updateStars(parseInt(ratingInput.value));
        });
    });
}

function updateStars(count) {
    const stars = document.querySelectorAll('#starRating i');
    stars.forEach((star, index) => {
        star.classList.toggle('fas', index < count);
        star.classList.toggle('far', index >= count);
    });
}

function setupFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('feedbackName').value;
            const rating = parseInt(document.getElementById('ratingValue').value);
            const text = document.getElementById('feedbackText').value;
            
            if (rating === 0) {
                showToast("Please select a rating!", "info");
                return;
            }
            
            const newFeedback = {
                name,
                rating,
                text,
                date: new Date().toLocaleDateString()
            };
            
            feedbackList.unshift(newFeedback);
            saveToStorage();
            renderFeedback();
            form.reset();
            updateStars(0);
            document.getElementById('ratingValue').value = 0;
            showToast("Thank you for your feedback! ✨", "success");
        });
    }
}

function renderFeedback() {
    const list = document.getElementById('feedbackList');
    if (!list) return;
    
    if (feedbackList.length === 0) {
        list.innerHTML = '<p style="color:var(--text-light);text-align:center;padding:20px;">No feedback yet! Be the first to share your experience.</p>';
        return;
    }
    
    list.innerHTML = feedbackList.map(fb => {
        const starsHtml = Array.from({length:5}, (_,i) => 
            `<i class="${i < fb.rating ? 'fas' : 'far'} fa-star"></i>`
        ).join('');
        
        return `
            <div class="feedback-item">
                <div class="feedback-item-header">
                    <div class="feedback-item-name">${fb.name}</div>
                    <div class="feedback-item-rating">${starsHtml}</div>
                </div>
                <p class="feedback-item-text">${fb.text}</p>
            </div>
        `;
    }).join('');
}

function handleDocUpload(docType, input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            userDocuments[docType] = {
                name: file.name,
                type: file.type,
                size: file.size,
                data: e.target.result,
                uploadedAt: new Date().toISOString()
            };
            saveToStorage();
            updateDocumentCard(docType);
            showToast(`${docType.charAt(0).toUpperCase() + docType.slice(1)} document uploaded successfully! ✨`, "success");
        };
        reader.readAsDataURL(file);
    }
}

function updateDocumentCard(docType) {
    const docCards = document.querySelectorAll('.document-card');
    const docNames = {
        aadhaar: 0,
        pan: 1,
        passport: 2,
        address: 3,
        education: 4,
        income: 5
    };
    
    const idx = docNames[docType];
    if (docCards[idx] && userDocuments[docType]) {
        const btn = docCards[idx].querySelector('.btn');
        if (btn) {
            btn.textContent = '✓ Uploaded';
            btn.classList.add('uploaded');
        }
        const docInfo = docCards[idx].querySelector('.doc-info');
        if (docInfo) {
            const p = docInfo.querySelector('p');
            if (p) {
                p.textContent = `Uploaded: ${new Date(userDocuments[docType].uploadedAt).toLocaleDateString()}`;
            }
        }
    }
}

function loadDocuments() {
    Object.keys(userDocuments).forEach(docType => {
        updateDocumentCard(docType);
    });
}

// ===== TOAST =====
function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.style.cssText = `
        position:fixed;top:100px;right:30px;background:${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};color:white;padding:16px 24px;border-radius:12px;
        box-shadow:0 10px 30px rgba(0,0,0,0.2);z-index:99999;animation:slideIn 0.3s ease;font-weight:600;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        if (document.body.contains(toast)) {
            toast.remove();
        }
    }, 4000);
}

const toastStyle = document.createElement("style");
toastStyle.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(toastStyle);

// ===== NOTIFICATIONS =====
function renderNotificationsList() {
    const list = document.getElementById("notificationsList");
    if (!list) return;
    if (notifications.length === 0) {
        list.innerHTML = "<p style='padding:20px;color:var(--text-light);text-align:center;'>No notifications yet</p>";
        return;
    }
    list.innerHTML = notifications.map(n => `
        <div class="notif-item" style="padding:15px;border-bottom:1px solid rgba(0,0,0,0.05);">
            <p style="margin-bottom:5px;">${n.msg}</p>
            <small style="color:var(--text-light);">${n.time}</small>
        </div>
    `).join("");
}

function addNotification(msg) {
    notifications.unshift({ msg, time: new Date().toLocaleTimeString() });
    if (notifications.length > 10) notifications.pop();
    saveToStorage();
    const badge = document.querySelector(".notif-badge");
    if (badge) badge.textContent = notifications.length;
}

// ===== COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll(".stat-number");
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute("data-target"));
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + "+";
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 25);
    });
}

// ===== CLOCK =====
function updateClock() {
    const el = document.getElementById("currentTime");
    if (el) el.textContent = new Date().toLocaleTimeString();
}

// ===== SCHEMES =====
function renderSchemes() {
    const grid = document.getElementById("schemesGrid");
    if (!grid) return;
    grid.innerHTML = schemeData.map(scheme => `
        <div class="scheme-card" data-category="${scheme.category}" data-name="${scheme.name.toLowerCase()}">
            <div class="scheme-icon" style="background:${categoryColors[scheme.category]}">
                <i class="${categoryIcons[scheme.category]}"></i>
            </div>
            <h3>${scheme.name}</h3>
            <p>${scheme.description}</p>
            <span>${scheme.category}</span>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button onclick="openSchemeDetail('${scheme.id}')" class="btn btn-primary" style="flex:1;">
                    <i class="fas fa-eye"></i> View Details
                </button>
                <button onclick="toggleFavorite('${scheme.id}')" class="btn btn-secondary">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `).join("");
}

function filterByCategory(cat) {
    document.querySelectorAll(".quick-category-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-cat") === cat);
    });
    const filterEl = document.getElementById("categoryFilter");
    if (filterEl) filterEl.value = cat;
    filterSchemes();
}

function filterSchemes() {
    const searchEl = document.getElementById("schemeSearch");
    const filterEl = document.getElementById("categoryFilter");
    const search = searchEl ? searchEl.value.toLowerCase() : "";
    const category = filterEl ? filterEl.value : "";

    document.querySelectorAll(".scheme-card").forEach(card => {
        const name = card.getAttribute("data-name");
        const cat = card.getAttribute("data-category");
        const matchesSearch = name.includes(search);
        const matchesCat = !category || category === cat;
        card.style.display = matchesSearch && matchesCat ? "block" : "none";
    });
}

// ===== SCHEME DETAILS =====
function openSchemeDetail(id) {
    const scheme = schemeData.find(s => s.id === id);
    if (!scheme) return;

    const detail = document.getElementById("schemeDetail");
    if (!detail) return;

    detail.innerHTML = `
        <div style="text-align:left;">
            <div class="scheme-icon" style="width:100px;height:100px;background:${categoryColors[scheme.category]};margin-bottom:28px;">
                <i class="${categoryIcons[scheme.category]}"></i>
            </div>
            <h2 style="font-family:'Poppins',sans-serif;font-size:36px;font-weight:800;margin-bottom:16px;">${scheme.name}</h2>
            <p style="color:var(--text-light);margin-bottom:32px;font-size:16px;line-height:1.8;">${scheme.details}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:32px;">
                <div>
                    <h4 style="font-weight:700;margin-bottom:16px;font-size:18px;"><i class="fas fa-check-circle" style="color:var(--accent);"></i> Eligibility</h4>
                    <ul style="list-style:none;padding:0;">
                        ${scheme.eligibility.map(e => `<li style="padding:10px 0;border-bottom:1px solid rgba(0,0,0,0.05);display:flex;align-items:center;gap:10px;"><i class="fas fa-arrow-right" style="color:var(--primary);"></i>${e}</li>`).join("")}
                    </ul>
                </div>
                <div>
                    <h4 style="font-weight:700;margin-bottom:16px;font-size:18px;"><i class="fas fa-gift" style="color:var(--secondary);"></i> Benefits</h4>
                    <ul style="list-style:none;padding:0;">
                        ${scheme.benefits.map(b => `<li style="padding:10px 0;border-bottom:1px solid rgba(0,0,0,0.05);display:flex;align-items:center;gap:10px;"><i class="fas fa-star" style="color:#fbbf24;"></i>${b}</li>`).join("")}
                    </ul>
                </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:32px;">
                <div style="background:var(--bg-light);padding:24px;border-radius:16px;">
                    <h4 style="font-weight:700;margin-bottom:12px;"><i class="fas fa-file-alt"></i> Required Documents</h4>
                    <ul style="list-style:none;padding:0;">
                        ${scheme.documents.map(d => `<li style="padding:8px 0;display:flex;align-items:center;gap:8px;"><i class="fas fa-file" style="color:var(--primary);"></i>${d}</li>`).join("")}
                    </ul>
                </div>
                <div style="background:var(--bg-light);padding:24px;border-radius:16px;">
                    <h4 style="font-weight:700;margin-bottom:12px;"><i class="fas fa-calendar"></i> Timeline</h4>
                    <p style="padding:8px 0;display:flex;align-items:center;gap:8px;"><i class="fas fa-clock" style="color:var(--accent);"></i><strong>Last Date:</strong> ${scheme.lastDate}</p>
                </div>
            </div>
            <div style="display:flex;gap:16px;flex-wrap:wrap;">
                <button onclick="window.open('${scheme.applyLink}','_blank')" class="btn btn-primary btn-lg" style="flex:1;">
                    <i class="fas fa-external-link-alt"></i> Apply Online (Official)
                </button>
                <button onclick="applyForScheme('${id}')" class="btn btn-secondary btn-lg">
                    <i class="fas fa-bookmark"></i> Add to Applications
                </button>
            </div>
        </div>
    `;
    const modal = document.getElementById("detailModal");
    if (modal) modal.style.display = "flex";
}

function closeDetailModal() {
    const modal = document.getElementById("detailModal");
    if (modal) modal.style.display = "none";
}

// ===== FAVORITES =====
function toggleFavorite(id) {
    const idx = favorites.indexOf(id);
    if (idx > -1) {
        favorites.splice(idx, 1);
        showToast("Removed from favorites", "info");
    } else {
        favorites.push(id);
        showToast("Added to favorites ❤️", "success");
    }
    saveToStorage();
    renderFavorites();
    updateDashboard();
}

function renderFavorites() {
    const container = document.getElementById("favoritesContainer");
    if (!container) return;
    if (favorites.length === 0) {
        container.innerHTML = "<p style='text-align:center;color:var(--text-light);padding:40px;'><i class='fas fa-heart' style='font-size:48px;opacity:0.3;margin-bottom:16px;display:block;'></i>No favorite schemes yet</p>";
        return;
    }
    container.innerHTML = favorites.map(id => {
        const s = schemeData.find(sc => sc.id === id);
        if (!s) return "";
        return `
            <div style="background:var(--bg-light);padding:28px;border-radius:16px;margin-bottom:16px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;">
                    <div>
                        <h4 style="font-weight:700;margin-bottom:8px;font-size:18px;">${s.name}</h4>
                        <p style="color:var(--text-light);margin-bottom:16px;">${s.description}</p>
                        <div style="display:flex;gap:10px;">
                            <button onclick="openSchemeDetail('${id}')" class="btn btn-primary">
                                <i class="fas fa-eye"></i> View Details
                            </button>
                            <button onclick="toggleFavorite('${id}')" class="btn btn-secondary">
                                <i class="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                    <div style="width:60px;height:60px;border-radius:14px;background:${categoryColors[s.category]};display:flex;align-items:center;justify-content:center;color:white;font-size:28px;flex-shrink:0;">
                        <i class="${categoryIcons[s.category]}"></i>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// ===== APPLICATIONS =====
function applyForScheme(id) {
    const scheme = schemeData.find(s => s.id === id);
    if (!scheme) return;

    const app = {
        id: Date.now(),
        schemeId: id,
        schemeName: scheme.name,
        date: new Date().toLocaleDateString(),
        status: "pending",
        statusHistory: [
            { status: "submitted", date: new Date().toLocaleDateString(), time: new Date().toLocaleTimeString(), message: "Application submitted successfully" }
        ],
        trackingId: "SCH-" + Date.now().toString().slice(-8)
    };

    applications.push(app);
    saveToStorage();
    renderApplications();
    updateDashboard();
    showToast("Application submitted for " + scheme.name + "! Tracking ID: " + app.trackingId, "success");
    addNotification("Application submitted: " + scheme.name);
    
    setTimeout(() => {
        updateApplicationStatus(app.id, "reviewing", "Application under review");
    }, 10000);
    
    setTimeout(() => {
        updateApplicationStatus(app.id, "verified", "Documents verified");
    }, 25000);
    
    setTimeout(() => {
        updateApplicationStatus(app.id, Math.random() > 0.3 ? "approved" : "rejected", 
            Math.random() > 0.3 ? "Application approved! 🎉" : "Application rejected - please check eligibility");
    }, 40000);
    
    closeDetailModal();
}

function updateApplicationStatus(appId, newStatus, message) {
    const app = applications.find(a => a.id === appId);
    if (!app) return;
    
    app.status = newStatus;
    if (!app.statusHistory) app.statusHistory = [];
    app.statusHistory.push({
        status: newStatus,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        message: message
    });
    
    saveToStorage();
    renderApplications();
    updateDashboard();
    addNotification("Application update: " + app.schemeName + " - " + message);
}

function renderApplications() {
    const container = document.getElementById("applicationsContainer");
    if (!container) return;
    if (applications.length === 0) {
        container.innerHTML = "<p style='text-align:center;color:var(--text-light);padding:40px;'><i class='fas fa-file-alt' style='font-size:48px;opacity:0.3;margin-bottom:16px;display:block;'></i>No applications yet</p>";
        return;
    }
    container.innerHTML = applications.map(app => `
        <div style="background:var(--bg-light);padding:28px;border-radius:16px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap;">
                <div style="flex:1;min-width:250px;">
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                        <h4 style="font-weight:800;margin:0;font-size:20px;">${app.schemeName}</h4>
                        <span style="background:var(--gradient-primary);color:white;padding:4px 12px;border-radius:50px;font-size:12px;font-weight:700;">ID: ${app.trackingId}</span>
                    </div>
                    <p style="color:var(--text-light);font-size:14px;margin-bottom:16px;"><i class="fas fa-calendar" style="margin-right:8px;"></i>Applied on: ${app.date}</p>
                    <div style="display:flex;gap:10px;flex-wrap:wrap;">
                        <button onclick="openSchemeDetail('${app.schemeId}')" class="btn btn-primary" style="padding:10px 20px;">
                            <i class="fas fa-eye"></i> View Scheme
                        </button>
                        <button onclick="toggleAppHistory(${app.id})" class="btn btn-secondary" style="padding:10px 20px;">
                            <i class="fas fa-history"></i> Track Status
                        </button>
                    </div>
                </div>
                <span style="padding:10px 24px;border-radius:50px;font-size:13px;font-weight:800;background:${getStatusColor(app.status, 'bg')};color:${getStatusColor(app.status, 'text')};white-space:nowrap;">
                    ${getStatusIcon(app.status)} ${app.status.toUpperCase()}
                </span>
            </div>
            <div id="appHistory${app.id}" style="display:none;margin-top:24px;padding-top:24px;border-top:1px solid rgba(0,0,0,0.1);">
                <h5 style="font-weight:700;margin-bottom:16px;"><i class="fas fa-clock"></i> Tracking History</h5>
                <div style="display:flex;flex-direction:column;gap:12px;">
                    ${app.statusHistory ? app.statusHistory.map(h => `
                        <div style="display:flex;gap:12px;padding:16px;background:var(--bg-white);border-radius:12px;align-items:flex-start;">
                            <div style="width:12px;height:12px;border-radius:50%;background:${getStatusColor(h.status, 'bg')};margin-top:6px;flex-shrink:0;"></div>
                            <div style="flex:1;">
                                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                                    <strong style="font-weight:700;">${h.status.toUpperCase()}</strong>
                                    <span style="color:var(--text-light);font-size:13px;"><i class="fas fa-calendar" style="margin-right:6px;"></i>${h.date} ${h.time}</span>
                                </div>
                                <p style="color:var(--text-light);font-size:14px;margin:0;">${h.message}</p>
                            </div>
                        </div>
                    `).join('') : ''}
                </div>
            </div>
        </div>
    `).join("");
}

function toggleAppHistory(appId) {
    const el = document.getElementById("appHistory" + appId);
    if (el) {
        el.style.display = el.style.display === "none" ? "block" : "none";
    }
}

function getStatusColor(status, type) {
    const colors = {
        submitted: { bg: "#dbeafe", text: "#1e40af" },
        pending: { bg: "#fef3c7", text: "#92400e" },
        reviewing: { bg: "#e0e7ff", text: "#3730a3" },
        verified: { bg: "#d1fae5", text: "#065f46" },
        approved: { bg: "#d1fae5", text: "#065f46" },
        rejected: { bg: "#fee2e2", text: "#991b1b" }
    };
    return colors[status] ? colors[status][type] : (type === "bg" ? "#f3f4f6" : "#4b5563");
}

function getStatusIcon(status) {
    const icons = {
        submitted: "📝",
        pending: "⏳",
        reviewing: "🔍",
        verified: "✅",
        approved: "🎉",
        rejected: "❌"
    };
    return icons[status] || "📋";
}

// ===== DASHBOARD =====
function updateDashboard() {
    const appCount = document.getElementById("appCount");
    const favCount = document.getElementById("favCount");
    if (appCount) appCount.textContent = applications.length;
    if (favCount) favCount.textContent = favorites.length;
}

// ===== PROFILE =====
function saveProfile() {
    const profile = {
        name: document.getElementById("profileName")?.value || "",
        email: document.getElementById("profileEmail")?.value || "",
        age: document.getElementById("profileAge")?.value || "",
        gender: document.getElementById("profileGender")?.value || "",
        occupation: document.getElementById("profileOccupation")?.value || "",
        income: document.getElementById("profileIncome")?.value || "",
        state: document.getElementById("profileState")?.value || ""
    };
    localStorage.setItem("userProfile", JSON.stringify(profile));
    
    const nameDisplay = document.getElementById("profileNameDisplay");
    const emailDisplay = document.getElementById("profileEmailDisplay");
    if (nameDisplay) nameDisplay.textContent = profile.name || "Guest User";
    if (emailDisplay) emailDisplay.textContent = profile.email || "Complete your profile";
    
    showToast("Profile saved successfully! ✨", "success");
}

function loadProfile() {
    const p = JSON.parse(localStorage.getItem("userProfile")) || {};
    const nameEl = document.getElementById("profileName");
    const emailEl = document.getElementById("profileEmail");
    const ageEl = document.getElementById("profileAge");
    const genderEl = document.getElementById("profileGender");
    const occEl = document.getElementById("profileOccupation");
    const incomeEl = document.getElementById("profileIncome");
    const stateEl = document.getElementById("profileState");
    
    if (nameEl) nameEl.value = p.name || "";
    if (emailEl) emailEl.value = p.email || "";
    if (ageEl) ageEl.value = p.age || "";
    if (genderEl) genderEl.value = p.gender || "";
    if (occEl) occEl.value = p.occupation || "";
    if (incomeEl) incomeEl.value = p.income || "";
    if (stateEl) stateEl.value = p.state || "";
    
    const nameDisplay = document.getElementById("profileNameDisplay");
    const emailDisplay = document.getElementById("profileEmailDisplay");
    if (nameDisplay && p.name) nameDisplay.textContent = p.name;
    if (emailDisplay && p.email) emailDisplay.textContent = p.email;
}

// ===== ELIGIBILITY =====
function checkEligibility() {
    const id = document.getElementById("schemeSelect")?.value;
    if (!id) {
        showToast("Please select a scheme", "info");
        return;
    }
    const scheme = schemeData.find(sc => sc.id === id);
    const profile = JSON.parse(localStorage.getItem("userProfile")) || {};
    
    let eligible = true;
    let reasons = [];
    let score = 100;

    if (!profile.age) {
        score -= 20;
    } else if (scheme.category === 'health' && parseInt(profile.age) < 18) {
        eligible = false;
        reasons.push("Age too young for this scheme");
    }

    if (!profile.income) {
        score -= 20;
    } else if (scheme.category === 'education' && profile.income === '10L+') {
        eligible = false;
        reasons.push("Income exceeds limit for this scholarship");
    }

    if (!profile.state) {
        score -= 20;
    }

    const result = document.getElementById("eligibilityResult");
    if (result) {
        result.innerHTML = `
            <div style="margin-top:24px;padding:32px;border-radius:20px;background:${eligible ? '#d1fae5' : '#fee2e2'};color:${eligible ? '#065f46' : '#991b1b'};">
                <div style="display:flex;align-items:center;gap:20px;margin-bottom:20px;">
                    <div style="font-size:64px;">${eligible ? '🎉' : '❌'}</div>
                    <div>
                        <h3 style="font-size:28px;font-weight:800;margin-bottom:8px;">${eligible ? 'You are Eligible!' : 'Not Eligible'}</h3>
                        <p style="font-size:18px;opacity:0.9;">Match Score: <strong>${score}%</strong></p>
                    </div>
                </div>
                ${reasons.length > 0 ? `
                    <div style="margin-top:20px;padding-top:20px;border-top:1px solid rgba(0,0,0,0.1);">
                        <h4 style="font-weight:700;margin-bottom:12px;">Analysis:</h4>
                        <ul style="list-style-position:inside;">
                            ${reasons.map(r => `<li>• ${r}</li>`).join("")}
                        </ul>
                    </div>
                ` : ''}
                <p style="margin-top:20px;font-size:15px;">${eligible ? `Excellent! Based on your profile, you qualify for ${scheme.name}. Complete your profile for 100% match!` : `You may not qualify for ${scheme.name} at this time. Consider other schemes!`}</p>
                ${eligible ? `<button onclick="openSchemeDetail('${id}')" class="btn btn-primary btn-lg" style="margin-top:20px;"><i class="fas fa-arrow-right"></i> Apply Now</button>` : ''}
            </div>
        `;
    }
}

// ===== COMPARE =====
function openCompareModal() {
    const modal = document.getElementById("compareModal");
    if (modal) modal.style.display = "flex";
}

function closeCompareModal() {
    const modal = document.getElementById("compareModal");
    if (modal) modal.style.display = "none";
}

function showComparison() {
    const id1 = document.getElementById("compare1")?.value;
    const id2 = document.getElementById("compare2")?.value;
    if (!id1 || !id2) {
        showToast("Please select both schemes", "info");
        return;
    }
    const s1 = schemeData.find(s => s.id === id1);
    const s2 = schemeData.find(s => s.id === id2);
    const result = document.getElementById("comparisonResult");
    if (result) {
        result.innerHTML = `
            <table style="width:100%;border-collapse:collapse;margin-top:24px;">
                <tr style="background:var(--gradient-primary);color:white;"><th style="padding:18px;text-align:left;border-radius:12px 0 0 0;">Feature</th><th style="padding:18px;text-align:left;">${s1.name}</th><th style="padding:18px;text-align:left;border-radius:0 12px 0 0;">${s2.name}</th></tr>
                <tr style="border-bottom:1px solid rgba(0,0,0,0.05);"><td style="padding:16px;font-weight:700;background:var(--bg-light);">Category</td><td style="padding:16px;">${s1.category}</td><td style="padding:16px;">${s2.category}</td></tr>
                <tr style="border-bottom:1px solid rgba(0,0,0,0.05);"><td style="padding:16px;font-weight:700;background:var(--bg-light);">Description</td><td style="padding:16px;">${s1.description}</td><td style="padding:16px;">${s2.description}</td></tr>
                <tr style="border-bottom:1px solid rgba(0,0,0,0.05);"><td style="padding:16px;font-weight:700;background:var(--bg-light);">Eligibility</td><td style="padding:16px;">${s1.eligibility.length} criteria</td><td style="padding:16px;">${s2.eligibility.length} criteria</td></tr>
                <tr style="border-bottom:1px solid rgba(0,0,0,0.05);"><td style="padding:16px;font-weight:700;background:var(--bg-light);">Benefits</td><td style="padding:16px;">${s1.benefits.length} benefits</td><td style="padding:16px;">${s2.benefits.length} benefits</td></tr>
            </table>
        `;
    }
}

function showAdvancedComparison() {
    const id1 = document.getElementById("compareSelect1")?.value;
    const id2 = document.getElementById("compareSelect2")?.value;
    if (!id1 || !id2) {
        showToast("Please select both schemes", "info");
        return;
    }
    const s1 = schemeData.find(s => s.id === id1);
    const s2 = schemeData.find(s => s.id === id2);
    const result = document.getElementById("advancedComparison");
    if (result) {
        result.innerHTML = `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px;">
                <div style="background:var(--bg-light);padding:24px;border-radius:16px;">
                    <div style="width:70px;height:70px;background:${categoryColors[s1.category]};border-radius:16px;display:flex;align-items:center;justify-content:center;color:white;font-size:32px;margin-bottom:16px;">
                        <i class="${categoryIcons[s1.category]}"></i>
                    </div>
                    <h3 style="font-weight:800;margin-bottom:12px;">${s1.name}</h3>
                    <p style="color:var(--text-light);margin-bottom:16px;">${s1.description}</p>
                    <h4 style="font-weight:700;margin-bottom:8px;">Benefits:</h4>
                    <ul style="list-style-position:inside;color:var(--text-light);font-size:14px;">
                        ${s1.benefits.map(b => `<li style="padding:4px 0;">${b}</li>`).join("")}
                    </ul>
                </div>
                <div style="background:var(--bg-light);padding:24px;border-radius:16px;">
                    <div style="width:70px;height:70px;background:${categoryColors[s2.category]};border-radius:16px;display:flex;align-items:center;justify-content:center;color:white;font-size:32px;margin-bottom:16px;">
                        <i class="${categoryIcons[s2.category]}"></i>
                    </div>
                    <h3 style="font-weight:800;margin-bottom:12px;">${s2.name}</h3>
                    <p style="color:var(--text-light);margin-bottom:16px;">${s2.description}</p>
                    <h4 style="font-weight:700;margin-bottom:8px;">Benefits:</h4>
                    <ul style="list-style-position:inside;color:var(--text-light);font-size:14px;">
                        ${s2.benefits.map(b => `<li style="padding:4px 0;">${b}</li>`).join("")}
                    </ul>
                </div>
            </div>
        `;
    }
}

// ===== POPULATE SELECTORS =====
function populateAllSelectors() {
    const selectors = ['schemeSelect', 'compare1', 'compare2', 'compareSelect1', 'compareSelect2'];
    selectors.forEach(selId => {
        const el = document.getElementById(selId);
        if (el) {
            const currentHtml = el.innerHTML;
            const options = schemeData.map(s => `<option value="${s.id}">${s.name}</option>`).join("");
            if (!currentHtml.includes(schemeData[0].name)) {
                el.innerHTML += options;
            }
        }
    });
}

// ===== FINANCE =====
function addTransaction() {
    const type = document.getElementById("transType")?.value || "income";
    const desc = document.getElementById("transDesc")?.value || "";
    const amountVal = document.getElementById("transAmount")?.value || 0;
    const amount = parseFloat(amountVal);
    const date = document.getElementById("transDate")?.value || new Date().toISOString().split('T')[0];
    const category = document.getElementById("transCategory")?.value || "other";

    if (!desc || !amount) {
        showToast("Please fill description and amount", "info");
        return;
    }

    transactions.push({ id: Date.now(), type, desc, amount, date, category });
    saveToStorage();
    renderTransactions();
    showToast("Transaction added! ✨", "success");
    
    const descEl = document.getElementById("transDesc");
    const amountEl = document.getElementById("transAmount");
    if (descEl) descEl.value = "";
    if (amountEl) amountEl.value = "";
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveToStorage();
    renderTransactions();
    showToast("Transaction deleted", "info");
}

function renderTransactions() {
    const tbody = document.getElementById("transTableBody");
    if (!tbody) return;
    tbody.innerHTML = transactions.map(t => `
        <tr>
            <td>${t.date}</td>
            <td><strong>${t.desc}</strong></td>
            <td>${t.category}</td>
            <td style="font-weight:800;color:${t.type === 'income' ? '#10b981' : '#ef4444'};font-size:15px;">${t.type.toUpperCase()}</td>
            <td style="font-weight:800;font-size:16px;">₹${t.amount.toLocaleString()}</td>
            <td><button onclick="deleteTransaction(${t.id})" class="btn btn-secondary" style="padding:8px 16px;"><i class="fas fa-trash"></i></button></td>
        </tr>
    `).join("");
    updateFinanceSummary();
}

function updateFinanceSummary() {
    const income = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
    const savings = income - expense;
    
    const sumIncome = document.getElementById("sumIncome");
    const sumExpense = document.getElementById("sumExpense");
    const sumSavings = document.getElementById("sumSavings");
    
    if (sumIncome) sumIncome.textContent = "₹" + income.toLocaleString();
    if (sumExpense) sumExpense.textContent = "₹" + expense.toLocaleString();
    if (sumSavings) sumSavings.textContent = "₹" + savings.toLocaleString();
    
    checkBudget();
    renderFinanceChart();
}

function renderFinanceChart() {
    const chartContainer = document.getElementById("financeChart");
    if (!chartContainer) return;
    
    const expenseCategories = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
        if (!expenseCategories[t.category]) expenseCategories[t.category] = 0;
        expenseCategories[t.category] += t.amount;
    });
    
    const categories = Object.keys(expenseCategories);
    if (categories.length === 0) {
        chartContainer.innerHTML = '<p style="color:var(--text-light);text-align:center;width:100%;padding:20px;">No expenses yet. Add transactions to see the chart!</p>';
        return;
    }
    
    const maxVal = Math.max(...Object.values(expenseCategories));
    const colors = ['linear-gradient(180deg,#6366f1 0%,#8b5cf6 100%)', 
                    'linear-gradient(180deg,#ec4899 0%,#f5576c 100%)',
                    'linear-gradient(180deg,#10b981 0%,#38f9d7 100%)',
                    'linear-gradient(180deg,#f59e0b 0%,#fbbf24 100%)',
                    'linear-gradient(180deg,#3b82f6 0%,#06b6d4 100%)'];
    
    chartContainer.innerHTML = categories.slice(0,5).map((cat, i) => {
        const val = expenseCategories[cat];
        const heightPct = (val / maxVal) * 100;
        return `
            <div class="chart-bar-group">
                <div class="chart-label">${cat}</div>
                <div class="chart-bar-container">
                    <div class="chart-bar" style="height:${heightPct}%;background:${colors[i % colors.length]};"></div>
                </div>
                <div class="chart-value">₹${val.toLocaleString()}</div>
            </div>
        `;
    }).join('');
}

function setBudget() {
    const budgetVal = document.getElementById("budgetLimit")?.value || 0;
    budgetLimit = parseInt(budgetVal) || 0;
    saveToStorage();
    checkBudget();
    showToast("Budget set to ₹" + budgetLimit.toLocaleString(), "success");
}

function checkBudget() {
    if (!budgetLimit) return;
    const expense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
    const progress = Math.min((expense / budgetLimit) * 100, 100);
    const progressEl = document.getElementById("budgetProgress");
    const msgEl = document.getElementById("budgetMessage");
    
    if (progressEl) progressEl.style.width = progress + "%";
    if (msgEl) {
        if (progress >= 100) {
            if (progressEl) progressEl.style.background = "#ef4444";
            msgEl.textContent = "⚠️ Budget exceeded!";
            msgEl.style.color = "#ef4444";
            msgEl.style.fontWeight = "700";
        } else if (progress >= 80) {
            if (progressEl) progressEl.style.background = "#f59e0b";
            msgEl.textContent = "⚠️ Approaching budget limit";
            msgEl.style.color = "#f59e0b";
            msgEl.style.fontWeight = "700";
        } else {
            if (progressEl) progressEl.style.background = "var(--gradient-primary)";
            msgEl.textContent = "✅ Within budget";
            msgEl.style.color = "#10b981";
            msgEl.style.fontWeight = "700";
        }
    }
}

// ===== CHATBOT =====
let currentMessageId = 0;

function sendChatMessage() {
    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatMessages");
    if (!input || !messages) return;
    
    const text = input.value.trim();
    if (!text) return;

    const userMsg = document.createElement("div");
    userMsg.className = "message user-message";
    userMsg.innerHTML = `<div class="message-avatar"><i class="fas fa-user"></i></div><div class="message-content"><p>${text}</p></div>`;
    messages.appendChild(userMsg);
    messages.scrollTop = messages.scrollHeight;
    input.value = "";

    setTimeout(() => {
        currentMessageId++;
        const msgId = "msg" + currentMessageId;
        const botMsg = document.createElement("div");
        botMsg.className = "message bot-message";
        const reply = getIntelligentBotReply(text.toLowerCase());
        const cleanText = reply.replace(/<[^>]*>/g, '');
        botMsg.innerHTML = `<div class="message-avatar"><i class="fas fa-robot"></i></div><div class="message-content">${reply}<div class="message-speaker" onclick="speakMessage('${msgId}')"><i class="fas fa-volume-up"></i> Listen</div></div>`;
        botMsg.setAttribute("data-text", cleanText);
        botMsg.id = msgId;
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;
        if (voiceEnabled) {
            speak(cleanText);
        }
    }, 1200);
}

function speakMessage(msgId) {
    const el = document.getElementById(msgId);
    if (el) {
        const text = el.getAttribute("data-text");
        if (text) {
            window.speechSynthesis.cancel();
            speak(text);
        }
    }
}

function startVoiceInput() {
    const btn = document.getElementById("voiceInputBtn");
    if (!btn) return;
    
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.start();
    btn.classList.add("listening");
    showToast(currentLanguage === 'hi' ? 'सुन रहा हूं... 🎤' : 'Listening... 🎤', "info");
    
    recognition.onresult = function(e) {
        const chatInput = document.getElementById("chatInput");
        if (chatInput) {
            chatInput.value = e.results[0][0].transcript;
            sendChatMessage();
        }
        btn.classList.remove("listening");
    };
    
    recognition.onerror = function() {
        btn.classList.remove("listening");
        showToast("Could not recognize speech", "info");
    };
    
    recognition.onend = function() {
        btn.classList.remove("listening");
    };
}

function sendSuggestion(text) {
    const input = document.getElementById("chatInput");
    if (input) {
        input.value = text;
        sendChatMessage();
    }
}

function getIntelligentBotReply(text) {
    const isHindi = currentLanguage === 'hi';
    const lowerText = text.toLowerCase();

    for (const scheme of schemeData) {
        if (lowerText.includes(scheme.name.toLowerCase().replace(/\s+/g, '')) || 
            lowerText.includes(scheme.id) ||
            lowerText.includes(scheme.name.split(' ')[0].toLowerCase())) {
            return generateSchemeResponse(scheme, isHindi);
        }
    }

    if (lowerText.includes("farmer") || lowerText.includes("kisan") || lowerText.includes("किसान")) {
        return generateSchemeResponse(schemeData.find(s => s.id === 'pm-kisan'), isHindi);
    }
    if (lowerText.includes("health") || lowerText.includes("hospital") || lowerText.includes("ayushman") || lowerText.includes("स्वास्थ्य") || lowerText.includes("आयुष्मान")) {
        return generateSchemeResponse(schemeData.find(s => s.id === 'ayushman'), isHindi);
    }
    if (lowerText.includes("student") || lowerText.includes("scholarship") || lowerText.includes("education") || lowerText.includes("छात्र") || lowerText.includes("शिक्षा") || lowerText.includes("छात्रवृत्ति")) {
        return generateSchemeResponse(schemeData.find(s => s.id === 'nsp'), isHindi);
    }
    if (lowerText.includes("startup") || lowerText.includes("business") || lowerText.includes("mudra") || lowerText.includes("स्टार्टअप") || lowerText.includes("व्यापार")) {
        const mudra = schemeData.find(s => s.id === 'mudra');
        const startup = schemeData.find(s => s.id === 'startup');
        if (isHindi) {
            return `<p>बढ़िया सवाल! मैं इन योजनाओं की जांच करने की सलाह देता हूं:</p>
                    <p><strong>1. ${startup.name}:</strong> ${startup.description}</p>
                    <p><strong>2. ${mudra.name}:</strong> ${mudra.description}</p>
                    <p>क्या आप इनमें से किसी के बारे में विस्तृत जानकारी चाहते हैं?</p>`;
        } else {
            return `<p>Great question! I recommend checking out these schemes:</p>
                    <p><strong>1. ${startup.name}:</strong> ${startup.description}</p>
                    <p><strong>2. ${mudra.name}:</strong> ${mudra.description}</p>
                    <p>Would you like detailed information about any of these?</p>`;
        }
    }
    if (lowerText.includes("women") || lowerText.includes("girl") || lowerText.includes("beti") || lowerText.includes("महिला") || lowerText.includes("बेटी")) {
        return generateSchemeResponse(schemeData.find(s => s.id === 'beti'), isHindi);
    }
    if (lowerText.includes("skill") || lowerText.includes("training") || lowerText.includes("कौशल") || lowerText.includes("प्रशिक्षण")) {
        return generateSchemeResponse(schemeData.find(s => s.id === 'skill'), isHindi);
    }
    if (lowerText.includes("senior") || lowerText.includes("pension") || lowerText.includes("old") || lowerText.includes("वरिष्ठ") || lowerText.includes("पेंशन")) {
        return generateSchemeResponse(schemeData.find(s => s.id === 'pmvy'), isHindi);
    }
    if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey") || lowerText.includes("नमस्ते")) {
        if (isHindi) {
            return `<p>👋 नमस्ते और SchemeSaathi में आपका स्वागत है!</p>
                    <p>मैं सरकारी योजनाओं के लिए आपका बुद्धिमान सहायक हूं। मुझसे पूछें:</p>
                    <ul style="list-style-position:inside;margin-top:12px;">
                        <li><strong>PM Kisan</strong> - किसानों के लिए</li>
                        <li><strong>Ayushman Bharat</strong> - स्वास्थ्य सेवा के लिए</li>
                        <li><strong>Startup India</strong> - उद्यमियों के लिए</li>
                        <li><strong>Scholarships</strong> - छात्रों के लिए</li>
                        <li>और कई अन्य योजनाएं!</li>
                    </ul>`;
        } else {
            return `<p>👋 Hello and welcome to SchemeSaathi!</p>
                    <p>I'm your intelligent assistant for government schemes. Ask me about:</p>
                    <ul style="list-style-position:inside;margin-top:12px;">
                        <li><strong>PM Kisan</strong> - For farmers</li>
                        <li><strong>Ayushman Bharat</strong> - For healthcare</li>
                        <li><strong>Startup India</strong> - For entrepreneurs</li>
                        <li><strong>Scholarships</strong> - For students</li>
                        <li>And many more schemes!</li>
                    </ul>`;
        }
    }
    if (lowerText.includes("thank") || lowerText.includes("धन्यवाद")) {
        if (isHindi) {
            return `<p>आपका बहुत धन्यवाद! 😊</p><p>क्या आज मैं आपकी किसी और मदद कर सकता हूं?</p>`;
        } else {
            return `<p>You're most welcome! 😊</p><p>Is there anything else I can help you with today?</p>`;
        }
    }
    if (lowerText.includes("list") || lowerText.includes("all schemes") || lowerText.includes("what schemes") || lowerText.includes("सूची") || lowerText.includes("सभी योजनाएं")) {
        if (isHindi) {
            return `<p>यहां सभी उपलब्ध योजनाएं हैं:</p>
                    <ul style="list-style-position:inside;">
                        ${schemeData.map(s => `<li><strong>${s.name}</strong> - ${s.description}</li>`).join('')}
                    </ul>
                    <p>आप किस के बारे में अधिक जानना चाहते हैं?</p>`;
        } else {
            return `<p>Here are all the schemes available:</p>
                    <ul style="list-style-position:inside;">
                        ${schemeData.map(s => `<li><strong>${s.name}</strong> - ${s.description}</li>`).join('')}
                    </ul>
                    <p>Which one would you like to know more about?</p>`;
        }
    }

    if (isHindi) {
        return `<p>मैं आपकी इनमें मदद कर सकता हूं:</p>
                <ul style="list-style-position:inside;margin-top:12px;">
                    <li>किसी भी सरकारी योजना के बारे में विस्तृत जानकारी</li>
                    <li>पात्रता मानदंड और लाभ</li>
                    <li>आवेदन प्रक्रिया और आवश्यक दस्तावेज</li>
                    <li>विभिन्न योजनाओं की तुलना</li>
                </ul>
                <p>PM Kisan, Ayushman Bharat, Startup India या किसी अन्य योजना के बारे में पूछने का प्रयास करें!</p>`;
    } else {
        return `<p>I can help you with:</p>
                <ul style="list-style-position:inside;margin-top:12px;">
                    <li>Detailed information about any government scheme</li>
                    <li>Eligibility criteria and benefits</li>
                    <li>Application process and documents required</li>
                    <li>Compare different schemes</li>
                </ul>
                <p>Try asking about PM Kisan, Ayushman Bharat, Startup India, or any other scheme!</p>`;
    }
}

function generateSchemeResponse(scheme, isHindi) {
    if (!scheme) return isHindi ? "योजना नहीं मिली।" : "Scheme not found.";
    
    if (isHindi) {
        return `<p><strong style="font-size:20px;">🎯 ${scheme.name}</strong></p>
                <p style="margin-top:12px;">${scheme.details}</p>
                <p style="margin-top:16px;"><strong>पात्रता:</strong></p>
                <ul style="list-style-position:inside;">
                    ${scheme.eligibility.map(e => `<li>• ${e}</li>`).join('')}
                </ul>
                <p style="margin-top:12px;"><strong>मुख्य लाभ:</strong></p>
                <ul style="list-style-position:inside;">
                    ${scheme.benefits.map(b => `<li>• ${b}</li>`).join('')}
                </ul>
                <p style="margin-top:16px;"><strong>आवश्यक दस्तावेज:</strong> ${scheme.documents.join(', ')}</p>
                <p style="margin-top:8px;"><strong>अंतिम तिथि:</strong> ${scheme.lastDate}</p>
                <p style="margin-top:16px;"><a href="${scheme.applyLink}" target="_blank" style="color:var(--primary);font-weight:700;">🔗 अभी आवेदन करें - आधिकारिक वेबसाइट</a></p>
                <p style="margin-top:12px;">क्या आप चाहते हैं कि मैं इस योजना के लिए आपकी पात्रता भी जांच लूं?</p>`;
    } else {
        return `<p><strong style="font-size:20px;">🎯 ${scheme.name}</strong></p>
                <p style="margin-top:12px;">${scheme.details}</p>
                <p style="margin-top:16px;"><strong>Eligibility:</strong></p>
                <ul style="list-style-position:inside;">
                    ${scheme.eligibility.map(e => `<li>• ${e}</li>`).join('')}
                </ul>
                <p style="margin-top:12px;"><strong>Key Benefits:</strong></p>
                <ul style="list-style-position:inside;">
                    ${scheme.benefits.map(b => `<li>• ${b}</li>`).join('')}
                </ul>
                <p style="margin-top:16px;"><strong>Documents Required:</strong> ${scheme.documents.join(', ')}</p>
                <p style="margin-top:8px;"><strong>Last Date:</strong> ${scheme.lastDate}</p>
                <p style="margin-top:16px;"><a href="${scheme.applyLink}" target="_blank" style="color:var(--primary);font-weight:700;">🔗 Apply Now - Official Website</a></p>
                <p style="margin-top:12px;">Would you like me to also check your eligibility for this scheme?</p>`;
    }
}

function speak(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';
        speech.rate = 1;
        speech.pitch = 1;
        window.speechSynthesis.speak(speech);
    }
}

function startVoiceRecognition() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-IN";
    recognition.start();
    showToast("Listening... 🎤", "info");
    recognition.onresult = function(e) {
        const chatInput = document.getElementById("chatInput");
        if (chatInput) {
            chatInput.value = e.results[0][0].transcript;
            sendChatMessage();
        }
    };
    recognition.onerror = function() {
        showToast("Could not recognize speech", "info");
    };
}

// ===== AUTH =====
function openAuthModal() {
    if (currentUser) {
        logout();
    } else {
        const modal = document.getElementById("authModal");
        if (modal) modal.style.display = "flex";
    }
}

function closeAuthModal() {
    const modal = document.getElementById("authModal");
    if (modal) modal.style.display = "none";
}

function handleLogin() {
    const email = document.getElementById("loginEmail")?.value || "";
    const password = document.getElementById("loginPassword")?.value || "";
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        showToast("Invalid credentials!", "info");
        return;
    }
    currentUser = user;
    saveToStorage();
    updateAuthButton();
    updateDashboardVisibility();
    updateProfileDisplay();
    closeAuthModal();
    showToast("Welcome back, " + user.name + "! 👋", "success");
}

function handleRegister() {
    const name = document.getElementById("regName")?.value || "";
    const email = document.getElementById("regEmail")?.value || "";
    const password = document.getElementById("regPassword")?.value || "";
    const confirm = document.getElementById("regConfirmPass")?.value || "";
    
    if (password !== confirm) {
        showToast("Passwords don't match!", "info");
        return;
    }
    if (!name || !email || !password) {
        showToast("Please fill all fields!", "info");
        return;
    }
    
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) {
        showToast("Email already registered!", "info");
        return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    closeAuthModal();
    showToast("Account created! Please login, " + newUser.name + "! 🎉", "success");
}

function updateProfileDisplay() {
    const nameDisplay = document.getElementById("profileNameDisplay");
    const emailDisplay = document.getElementById("profileEmailDisplay");
    
    if (currentUser) {
        if (nameDisplay) nameDisplay.textContent = currentUser.name || "User";
        if (emailDisplay) emailDisplay.textContent = currentUser.email || "";
        
        const savedProfile = JSON.parse(localStorage.getItem("userProfile")) || {};
        if (savedProfile.name && savedProfile.email) {
            if (nameDisplay) nameDisplay.textContent = savedProfile.name;
            if (emailDisplay) emailDisplay.textContent = savedProfile.email;
        }
    }
}

function logout() {
    currentUser = null;
    saveToStorage();
    updateAuthButton();
    updateDashboardVisibility();
    showToast("Logged out successfully!", "info");
}

function updateAuthButton() {
    const btnText = document.getElementById("authBtnText");
    if (btnText) btnText.textContent = currentUser ? "Logout (" + currentUser.name + ")" : "Login";
}

updateAuthButton();
