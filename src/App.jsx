import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ShlokaCard from './components/ShlokaCard';
import SearchModal from './components/SearchModal';
import BookmarksView from './components/BookmarksView';
import SettingsModal from './components/SettingsModal';
import PrivacyModal from './components/PrivacyModal';
import HomeScreen from './components/HomeScreen';
import { isTitleHeaderLine } from './utils/headerHelper';

const parseUnicodeInt = (str) => {
  const digitMap = {
    // Kannada
    '೦': '0', '೧': '1', '೨': '2', '೩': '3', '೪': '4', '೫': '5', '೬': '6', '೭': '7', '೮': '8', '೯': '9',
    // Devanagari
    '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',
    // Telugu
    '౦': '0', '౧': '1', '౨': '2', '౩': '3', '౪': '4', '౫': '5', '౬': '6', '౭': '7', '౮': '8', '౯': '9',
    // Malayalam
    '൦': '0', '൧': '1', '൨': '2', '൩': '3', '൪': '4', '൫': '5', '൬': '6', '൭': '7', '൮': '8', '൯': '9',
    // Tamil
    '௦': '0', '௧': '1', '௨': '2', '௩': '3', '௪': '4', '௫': '5', '௬': '6', '௭': '7', '௮': '8', '௯': '9'
  };
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (digitMap[char] !== undefined) {
      result += digitMap[char];
    } else if (char >= '0' && char <= '9') {
      result += char;
    }
  }
  return parseInt(result, 10);
};

const parseMarkdown = (markdownText) => {
  if (!markdownText) return { preface: [], shlokas: [] };
  
  // Normalize line endings and non-breaking spaces
  const cleanText = markdownText.replace(/\u00a0/g, ' ').replace(/\r\n/g, '\n').trim();
  
  // Split by double newlines or whitespace-only lines to separate preface and shlokas
  const blocks = cleanText.split(/\n\s*\n+/);
  
  if (blocks.length === 0) return { preface: [], shlokas: [] };
  
  const preface = [];
  const shlokas = [];
  
  // Regex to detect if a block is a shloka (ends with ||number|| or ||1-1||) supporting standard and regional digits
  const shlokaNumRegex = /\|\|\s*([\d\u0CE6-\u0CEF\u0966-\u096F\u0C66-\u0C6F\u0D66-\u0D6F\u0BE6-\u0BEF\s\-\–]+)\s*\|*\s*$/;
  
  let startIndex = 0;
  // If the first block is not a numbered shloka, treat it as a preface
  if (!shlokaNumRegex.test(blocks[0])) {
    preface.push(...blocks[0].split('\n').map(line => line.trim()));
    startIndex = 1;
  }
  
  let pendingHeadings = [];
  for (let i = startIndex; i < blocks.length; i++) {
    const block = blocks[i].trim();
    if (!block) continue;

    const lines = block.split('\n').map(line => line.trim()).filter(line => line.length > 0);

    // Standalone section headings (e.g. Sandhi 34) belong to the next
    // padhya; do not count them as padhyas themselves.
    if (lines.length > 0 && lines.every(line => isTitleHeaderLine(line))) {
      pendingHeadings.push(...lines);
      continue;
    }

    shlokas.push({
      id: shlokas.length + 1,
      lines: [...pendingHeadings, ...lines]
    });
    pendingHeadings = [];
  }
  if (pendingHeadings.length > 0 && shlokas.length > 0) {
    shlokas[shlokas.length - 1].lines.push(...pendingHeadings);
  }
  
  return { preface, shlokas };
};

const uiTranslations = {
  kn: {
    appTitle: import.meta.env.VITE_APP_TITLE_KN || 'ಹರಿಕಥಾಮೃತಸಾರ',
    sandhisList: import.meta.env.VITE_APP_CHAPTERS_LABEL_KN || 'ಸಂಧಿಗಳು',
    menu: 'ಮೆನು',
    search: 'ಹುಡುಕು',
    bookmarks: 'ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳು',
    settings: 'ಸಂಯೋಜನೆಗಳು',
    preface: 'ಪೀಠಿಕೆ / PREFACE',
    comingSoon: 'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ',
    comingSoonDesc: `"{title}" ${import.meta.env.VITE_APP_VERSE_PLURAL_KN || 'ಪದ್ಯಗಳು'} ಸದ್ಯದಲ್ಲೇ ಲಭ್ಯವಾಗಲಿವೆ. ಧನ್ಯವಾದಗಳು!`,
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    scrollView: 'ಸ್ಕ್ರೋಲ್ ವ್ಯೂ',
    focusMode: 'ಫೋಕಸ್ ಮೋಡ್',
    sandhi: import.meta.env.VITE_APP_CHAPTER_SINGLE_KN || 'ಸಂಧಿ',
    shloka: import.meta.env.VITE_APP_VERSE_SINGLE_KN || 'ಪದ್ಯ',
    toastCopied: `${import.meta.env.VITE_APP_VERSE_SINGLE_KN || 'ಪದ್ಯ'} ನಕಲಿಸಲಾಗಿದೆ!`,
    toastCopyUnsupported: 'ನಕಲಿಸಲಾಗಿದೆ (ಹಂಚಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ)',
    toastBookmarkAdded: 'ಬುಕ್‌ಮಾರ್ಕ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ!',
    toastBookmarkRemoved: 'ಬುಕ್‌ಮಾರ್ಕ್‌ನಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
    bookmarksTitle: 'ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳು',
    bookmarksSub: `ನಿಮ್ಮ ಮೆಚ್ಚಿನ ${import.meta.env.VITE_APP_VERSE_PLURAL_KN || 'ಪದ್ಯಗಳನ್ನು'} ಇಲ್ಲಿ ವೀಕ್ಷಿಸಿ.`,
    noBookmarksTitle: 'ಯಾವುದೇ ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳಿಲ್ಲ',
    noBookmarksDesc: `${import.meta.env.VITE_APP_VERSE_SINGLE_KN || 'ಪದ್ಯ'}ದ ಮೇಲಿರುವ ಹೃದಯ (❤️) ಗುರುತನ್ನು ಒತ್ತುವ ಮೂಲಕ ಇಲ್ಲಿಗೆ ಉಳಿಸಿ.`,
    install: 'ಇನ್‌ಸ್ಟಾಲ್',
    refresh: 'ರಿಫ್ರೆಶ್',
    selectSandhi: `${import.meta.env.VITE_APP_CHAPTER_SINGLE_KN || 'ಸಂಧಿ'}ಯನ್ನು ಆಯ್ಕೆಮಾಡಿ`,
    downloadAudio: 'ಆಡಿಯೋ ಡೌನ್‌ಲೋಡ್',
    deleteAudio: 'ಡೌನ್‌ಲೋಡ್ ತೆಗೆದುಹಾಕಿ',
    downloading: 'ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ',
    home: 'ಹೋಮ್'
  },
  te: {
    appTitle: import.meta.env.VITE_APP_TITLE_TE || 'హరి కథామృతసార',
    sandhisList: import.meta.env.VITE_APP_CHAPTERS_LABEL_TE || 'సంధులు',
    menu: 'మెనూ',
    search: 'వెతుకు',
    bookmarks: 'బుక్‌మార్క్స్',
    settings: 'సెట్టింగ్స్',
    preface: 'పీఠిక / PREFACE',
    comingSoon: 'త్వరలో అందుబాటులోకి వస్తుంది',
    comingSoonDesc: `"{title}" ${import.meta.env.VITE_APP_VERSE_PLURAL_TE || 'పద్యాలు'} ప్రస్తుతం టైపింగ్ లో ఉన్నాయి. త్వరలో అప్‌డేట్ చేయబడుతుంది!`,
    loading: 'లోడ్ అవుతోంది...',
    scrollView: 'స్క్రోల్ వ్యూ',
    focusMode: 'focus మోడ్',
    sandhi: import.meta.env.VITE_APP_CHAPTER_SINGLE_TE || 'సంధి',
    shloka: import.meta.env.VITE_APP_VERSE_SINGLE_TE || 'పద్యం',
    toastCopied: `${import.meta.env.VITE_APP_VERSE_SINGLE_TE || 'పద్యం'} కాపీ చేయబడింది!`,
    toastCopyUnsupported: 'కాపీ చేయబడింది (షేర్ సపోర్ట్ లేదు)',
    toastBookmarkAdded: 'బుక్‌మార్క్‌లకు జోడించబడింది!',
    toastBookmarkRemoved: 'బుక్‌మార్క్ తీసివేయబడింది',
    bookmarksTitle: 'బుక్‌మార్క్స్',
    bookmarksSub: `మీరు కంఠస్థం చేయడానికి దాచుకున్న ${import.meta.env.VITE_APP_VERSE_PLURAL_TE || 'పద్యాలు'} ఇక్కడ ఉంటాయి.`,
    noBookmarksTitle: 'బుక్‌మార్క్‌లు ఏవీ లేవు',
    noBookmarksDesc: `${import.meta.env.VITE_APP_VERSE_SINGLE_TE || 'పద్యం'} పైన ఉన్న గుండె (❤️) గుర్తును నొక్కడం ద్వారా ఇక్కడ సేవ్ చేసుకోండి.`,
    install: 'ఇన్‌స్టాల్',
    refresh: 'రిఫ్రెష్',
    selectSandhi: `${import.meta.env.VITE_APP_CHAPTER_SINGLE_TE || 'సంధి'} ఎంచుకోండి`,
    downloadAudio: 'ఆడియో డౌన్‌లోడ్',
    deleteAudio: 'డౌన్‌లోడ్ తీసివేయి',
    downloading: 'డౌన్‌లోడ్ అవుతోంది',
    home: 'హోమ్'
  },
  en: {
    appTitle: import.meta.env.VITE_APP_TITLE_EN || 'Hari Kathaamruta Saara',
    sandhisList: import.meta.env.VITE_APP_CHAPTERS_LABEL_EN || 'Sandhis',
    menu: 'Menu',
    search: 'Search',
    bookmarks: 'Bookmarks',
    settings: 'Settings',
    preface: 'Preface',
    comingSoon: 'Coming Soon',
    comingSoonDesc: '"{title}" is currently being populated. Check back soon!',
    loading: 'Loading...',
    scrollView: 'Scroll View',
    focusMode: 'Focus Mode',
    sandhi: import.meta.env.VITE_APP_CHAPTER_SINGLE_EN || 'Sandhi',
    shloka: import.meta.env.VITE_APP_VERSE_SINGLE_EN || 'Padhya',
    toastCopied: `${import.meta.env.VITE_APP_VERSE_SINGLE_EN || 'Padhya'} copied!`,
    toastCopyUnsupported: 'Copied to clipboard (Share unsupported)',
    toastBookmarkAdded: 'Added to Bookmarks!',
    toastBookmarkRemoved: 'Removed from Bookmarks',
    bookmarksTitle: 'Bookmarks',
    bookmarksSub: `Access your favorite ${import.meta.env.VITE_APP_VERSE_PLURAL_EN || 'padhyas'} here.`,
    noBookmarksTitle: 'No Bookmarks Yet',
    noBookmarksDesc: `Tap the heart (❤️) icon on any ${import.meta.env.VITE_APP_VERSE_SINGLE_EN || 'padhya'} to save it here for quick access.`,
    install: 'Install',
    refresh: 'Refresh',
    selectSandhi: `Select ${import.meta.env.VITE_APP_CHAPTER_SINGLE_EN || 'Sandhi'}`,
    downloadAudio: 'Download Audio',
    deleteAudio: 'Remove Download',
    downloading: 'Downloading',
    home: 'Home',
    noAudio: 'Audio is not available for this sandhi.'
  },
  ta: {
    appTitle: import.meta.env.VITE_APP_TITLE_TA || 'ஹரிகதாம்ருதசார',
    sandhisList: import.meta.env.VITE_APP_CHAPTERS_LABEL_TA || 'சந்திகள்',
    menu: 'மெனு',
    search: 'தேடு',
    bookmarks: 'புத்தகக்குறிகள்',
    settings: 'அமைப்புகள்',
    preface: 'முகவுரை / PREFACE',
    comingSoon: 'விரைவில் வருகிறது',
    comingSoonDesc: `"{title}" விரைவில் கிடைக்கும். நன்றி!`,
    loading: 'ஏற்றப்படுகிறது...',
    scrollView: 'ஸ்க்ரோல் வியூ',
    focusMode: 'ஃபோகஸ் மோட்',
    sandhi: import.meta.env.VITE_APP_CHAPTER_SINGLE_TA || 'சந்தி',
    shloka: import.meta.env.VITE_APP_VERSE_SINGLE_TA || 'பாடல்',
    toastCopied: `${import.meta.env.VITE_APP_VERSE_SINGLE_TA || 'பாடல்'} நகலெடுக்கப்பட்டது!`,
    toastCopyUnsupported: 'நகலெடுக்கப்பட்டது (பகிர்வு ஆதரிக்கப்படவில்லை)',
    toastBookmarkAdded: 'புத்தகக்குறியில் சேர்க்கப்பட்டது!',
    toastBookmarkRemoved: 'புத்தகக்குறியில் இருந்து நீக்கப்பட்டது',
    bookmarksTitle: 'புத்தகக்குறிகள்',
    bookmarksSub: `உங்களுக்கு பிடித்த பாடல்களை இங்கே காண்க.`,
    noBookmarksTitle: 'புத்தகக்குறிகள் எதுவும் இல்லை',
    noBookmarksDesc: `பாடலின் மேல் உள்ள இதய (❤️) குறியை அழுத்தி இங்கே சேமிக்கவும்.`,
    install: 'நிறுவு',
    refresh: 'புதுப்பி',
    selectSandhi: `சந்தியைத் தேர்ந்தெடுக்கவும்`,
    downloadAudio: 'ஆடியோ பதிவிறக்கம்',
    deleteAudio: 'பதிவிறக்கத்தை நீக்கு',
    downloading: 'பதிவிறக்கம் செய்யப்படுகிறது',
    home: 'ஹோம்'
  },
  ml: {
    appTitle: import.meta.env.VITE_APP_TITLE_ML || 'ഹരി കഥാമൃതസാര',
    sandhisList: import.meta.env.VITE_APP_CHAPTERS_LABEL_ML || 'സന്ധികൾ',
    menu: 'മെനു',
    search: 'തിരയുക',
    bookmarks: 'ബുക്ക്മാർക്കുകൾ',
    settings: 'ക്രമീകരണങ്ങൾ',
    preface: 'അവതാരിക / PREFACE',
    comingSoon: 'ഉടൻ വരുന്നു',
    comingSoonDesc: `"{title}" ഉടൻ ലഭ്യമാകും. നന്ദി!`,
    loading: 'ലോഡ് ചെയ്യുന്നു...',
    scrollView: 'സ്ക്രോൾ വ്യൂ',
    focusMode: 'ഫോക്കസ് മോഡ്',
    sandhi: import.meta.env.VITE_APP_CHAPTER_SINGLE_ML || 'സന്ധി',
    shloka: import.meta.env.VITE_APP_VERSE_SINGLE_ML || 'പദ്യം',
    toastCopied: `പദ്യം പകർത്തി!`,
    toastCopyUnsupported: 'പകർത്തി (പങ്കിടൽ പിന്തുണയ്ക്കുന്നില്ല)',
    toastBookmarkAdded: 'ബുക്ക്മാർക്കുകളിലേക്ക് ചേർത്തു!',
    toastBookmarkRemoved: 'ബുക്ക്മാർക്കിൽ നിന്ന് നീക്കംചെയ്തു',
    bookmarksTitle: 'ബുക്ക്മാർക്കുകൾ',
    bookmarksSub: `നിങ്ങൾക്ക് പ്രിയപ്പെട്ട പദ്യങ്ങൾ ഇവിടെ കാണാം.`,
    noBookmarksTitle: 'ബുക്ക്മാർക്കുകൾ ഒന്നും ഇല്ല',
    noBookmarksDesc: 'പദ്യത്തിന് മുകളിലുള്ള ഹൃദയ (❤️) ചിഹ്നം അമർത്തി ഇവിടെ സംരക്ഷിക്കുക.',
    install: 'ഇൻസ്റ്റാൾ',
    refresh: 'പുതുക്കുക',
    selectSandhi: `സന്ധി തിരഞ്ഞെടുക്കുക`,
    downloadAudio: 'ഓഡിയോ ഡൗൺലോഡ്',
    deleteAudio: 'ഡൗൺലോഡ് നീക്കംചെയ്യുക',
    downloading: 'ഡൗൺലോഡ് ചെയ്യുന്നു',
    home: 'ഹോം'
  }
};

const SCALE_LEVELS = {
  1: 1.0,
  2: 1.15,
  3: 1.3,
  4: 1.45,
  5: 1.6
};

// URL navigation: ?sandhi=1&verse=5 (verse opens Focus mode),
// ?view=sandhis for the grid, ?view=bookmarks, no params for Home.
const readUrlState = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const sandhi = parseInt(params.get('sandhi'), 10);
    const verse = parseInt(params.get('verse'), 10);
    return {
      sandhiId: Number.isInteger(sandhi) && sandhi >= 1 && sandhi <= 34 ? sandhi : null,
      verse: Number.isInteger(verse) && verse >= 1 ? verse : null,
      view: params.get('view')
    };
  } catch (e) {
    return { sandhiId: null, verse: null, view: null };
  }
};

export default function App() {
  const prefix = import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== undefined ? import.meta.env.VITE_APP_SHORT_TITLE_PREFIX : 'e';
  const shortTitle = import.meta.env.VITE_APP_SHORT_TITLE || 'HKS';

  // Theme and Language State
  const [theme, setTheme] = useState(() => localStorage.getItem('has_theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('has_lang') || 'kn');
  
  // Translation Helper
  const t = uiTranslations['en'];
  
  // Data States
  const [sandhis, setSandhis] = useState([]);
  const [selectedSandhiId, setSelectedSandhiId] = useState(() => readUrlState().sandhiId || 1);
  const [currentSandhiData, setCurrentSandhiData] = useState({ preface: [], shlokas: [] });
  const [loading, setLoading] = useState(true);
  const [errorLoadingSandhi, setErrorLoadingSandhi] = useState(false);
  
  // UI States
  const [viewMode, setViewMode] = useState(() => (readUrlState().verse ? 'focus' : 'scroll')); // 'scroll' or 'focus'
  const [focusShlokaIndex, setFocusShlokaIndex] = useState(() => Math.max(0, (readUrlState().verse || 1) - 1));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(() => readUrlState().view === 'bookmarks');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showHome, setShowHome] = useState(() => { const u = readUrlState(); return !u.sandhiId && u.view !== 'sandhis' && u.view !== 'bookmarks'; });
  const [showHKS, setShowHKS] = useState(() => readUrlState().view === 'sandhis');
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(
    () => window.matchMedia('(display-mode: standalone)').matches
  );
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [appVersion, setAppVersion] = useState('v3.1');

  
  const triggerAndroidInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
      });
    }
  };

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  
  const [fontSizeLevel, setFontSizeLevel] = useState(() => {
    const saved = localStorage.getItem('has_font_size_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--shloka-font-scale', SCALE_LEVELS[fontSizeLevel]);
    localStorage.setItem('has_font_size_level', fontSizeLevel);
  }, [fontSizeLevel]);

  const increaseFontSize = () => {
    setFontSizeLevel(prev => Math.min(5, prev + 1));
  };

  const decreaseFontSize = () => {
    setFontSizeLevel(prev => Math.max(1, prev - 1));
  };

  // Splash Screen States
  const [showSplash, setShowSplash] = useState(() => { try { return !sessionStorage.getItem('has_splash_seen'); } catch (e) { return true; } });
  const [fadeSplash, setFadeSplash] = useState(false);
  
  // Bookmarks state (saved shlokas)
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('has_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Search Index
  const [allShlokasIndexed, setAllShlokasIndexed] = useState([]);
  
  // Toast Feedback State
  const [toastMessage, setToastMessage] = useState('');

  // Audio Player States
  const pendingAutoPlayRef = useRef(false); // carries user gesture intent across async audio setup
  const initializeAudioRef = useRef(null);
  const isAudioPlayingRef = useRef(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioSpeed, setAudioSpeed] = useState(1.0);
  const [hasAudio, setHasAudio] = useState(false);
  const [audioTimestamps, setAudioTimestamps] = useState([]);
  const [activeShlokaLabel, setActiveShlokaLabel] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [availableTracks, setAvailableTracks] = useState([]);
  isAudioPlayingRef.current = isAudioPlaying;

  const youtubePlayerRef = useRef(null);
  const youtubePollerRef = useRef(null);
  const focusShlokaIndexRef = useRef(focusShlokaIndex);
  focusShlokaIndexRef.current = focusShlokaIndex;
  const lastLoadedSandhiRef = useRef(null);
  const urlRouteRef = useRef(null);
  const popstateRef = useRef(false);
  const desiredFocusIndexRef = useRef(readUrlState().verse ? readUrlState().verse - 1 : null);

  // Load YouTube IFrame Player API dynamically
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
  }, []);

  const getYoutubeId = (urlOrId) => {
    if (!urlOrId) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId)) {
      return urlOrId;
    }
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = urlOrId.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const ensureYoutubePlayer = (videoId, autoPlay = false, targetTime = 0) => {
    if (!window.YT || !window.YT.Player) {
      setTimeout(() => ensureYoutubePlayer(videoId, autoPlay, targetTime), 100);
      return;
    }

    if (youtubePlayerRef.current && typeof youtubePlayerRef.current.loadVideoById === 'function') {
      try {
        if (autoPlay) {
          youtubePlayerRef.current.loadVideoById({
            videoId: videoId,
            startSeconds: targetTime
          });
          setIsAudioPlaying(true);
        } else {
          youtubePlayerRef.current.cueVideoById({
            videoId: videoId,
            startSeconds: targetTime
          });
        }
        youtubePlayerRef.current.setPlaybackRate(audioSpeed);
      } catch (err) {
        console.error("Error setting video in existing YouTube player:", err);
      }
    } else {
      const el = document.getElementById('youtube-player-element');
      if (!el) {
        setTimeout(() => ensureYoutubePlayer(videoId, autoPlay, targetTime), 100);
        return;
      }

      try {
        youtubePlayerRef.current = new window.YT.Player('youtube-player-element', {
          height: '1',
          width: '1',
          videoId: videoId,
          playerVars: {
            playsinline: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            showinfo: 0,
            iv_load_policy: 3,
            modestbranding: 1
          },
          events: {
            onReady: (event) => {
              event.target.setPlaybackRate(audioSpeed);
              if (targetTime > 0) {
                event.target.seekTo(targetTime, true);
              }
              if (autoPlay) {
                event.target.playVideo();
                setIsAudioPlaying(true);
              }
              setAudioDuration(event.target.getDuration() || 0);
            },
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsAudioPlaying(true);
                setAudioDuration(event.target.getDuration() || 0);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setIsAudioPlaying(false);
              } else if (event.data === window.YT.PlayerState.ENDED) {
                setIsAudioPlaying(false);
                setActiveShlokaLabel(null);
              }
            }
          }
        });
      } catch (err) {
        console.error("Error initializing YouTube Player:", err);
      }
    }
  };

  // Poll YouTube player time when playing
  useEffect(() => {
    const isYoutube = selectedTrack && (selectedTrack.youtubeId || selectedTrack.youtubeUrl);
    if (isYoutube && isAudioPlaying) {
      youtubePollerRef.current = setInterval(() => {
        if (youtubePlayerRef.current && typeof youtubePlayerRef.current.getCurrentTime === 'function') {
          try {
            const currentTime = youtubePlayerRef.current.getCurrentTime();
            if (currentTime !== undefined && !isNaN(currentTime)) {
              setAudioTime(currentTime);
            }
            const duration = youtubePlayerRef.current.getDuration();
            if (duration && !isNaN(duration) && duration > 0) {
              setAudioDuration(duration);
            }
          } catch (e) {
            console.error("Error polling YouTube current time:", e);
          }
        }
      }, 250);
    } else {
      if (youtubePollerRef.current) {
        clearInterval(youtubePollerRef.current);
        youtubePollerRef.current = null;
      }
    }

    return () => {
      if (youtubePollerRef.current) {
        clearInterval(youtubePollerRef.current);
        youtubePollerRef.current = null;
      }
    };
  }, [isAudioPlaying, selectedTrack]);

  // Parse labels from TSV (Audacity) or JSON format with auto-detection
  const parseLabels = (text) => {
    const timestamps = [];
    const trimmedText = text.trim();
    
    if (trimmedText.startsWith('{') || trimmedText.startsWith('[')) {
      try {
        const data = JSON.parse(text);
        if (data && Array.isArray(data.slokam_timestamps)) {
          // Add preface (label 0) if first shloka starts after 0.5s
          const firstStart = data.slokam_timestamps[0] ? parseFloat(data.slokam_timestamps[0].start_time_seconds) : 0;
          if (firstStart > 0.5) {
            timestamps.push({
              start: 0.0,
              end: firstStart - 0.01,
              label: 0
            });
          }
          
          for (let item of data.slokam_timestamps) {
            const start = parseFloat(item.start_time_seconds);
            const end = parseFloat(item.end_time_seconds);
            const label = parseInt(item.slokam_number, 10);
            if (!isNaN(start) && !isNaN(end) && !isNaN(label)) {
              timestamps.push({ start, end, label });
            }
          }
          return timestamps.sort((a, b) => a.start - b.start);
        }
      } catch (e) {
        console.error("Failed to parse JSON timestamps, falling back to TSV:", e);
      }
    }

    // TSV format fallback
    try {
      const lines = text.split('\n');
      const tempPoints = [];
      for (let line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const parts = trimmed.split(/\s+/);
        if (parts.length >= 3) {
          const start = parseFloat(parts[0]);
          const label = parseInt(parts[2], 10);
          if (!isNaN(start) && !isNaN(label)) {
            tempPoints.push({ start, label });
          }
        }
      }
      
      tempPoints.sort((a, b) => a.start - b.start);
      
      for (let i = 0; i < tempPoints.length; i++) {
        const start = tempPoints[i].start;
        const label = tempPoints[i].label;
        const nextStart = i + 1 < tempPoints.length ? tempPoints[i + 1].start : Infinity;
        timestamps.push({
          start,
          end: nextStart,
          label
        });
      }
    } catch (e) {
      console.error("Failed to parse TSV timestamps:", e);
    }
    return timestamps.sort((a, b) => a.start - b.start);
  };



  // No local audio files or offline caching support (YouTube-only streaming).
  
  const initializeAudio = (track, targetTime = 0, autoPlay = true) => {
    const isYoutube = track && (track.youtubeId || track.youtubeUrl);
    if (isYoutube) {
      const videoId = getYoutubeId(track.youtubeId || track.youtubeUrl);
      if (videoId) {
        setAudioTime(targetTime);
        ensureYoutubePlayer(videoId, autoPlay, targetTime);
      }
    }
  };
  initializeAudioRef.current = initializeAudio;

  const handlePlayPause = () => {
    if (!selectedTrack) return;

    const isYoutube = selectedTrack && (selectedTrack.youtubeId || selectedTrack.youtubeUrl);
    if (isYoutube) {
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.getPlayerState === 'function') {
        const state = youtubePlayerRef.current.getPlayerState();
        if (state === 1) { // playing
          youtubePlayerRef.current.pauseVideo();
          setIsAudioPlaying(false);
        } else {
          youtubePlayerRef.current.playVideo();
          setIsAudioPlaying(true);
        }
      } else {
        const videoId = getYoutubeId(selectedTrack.youtubeId || selectedTrack.youtubeUrl);
        ensureYoutubePlayer(videoId, true, audioTime);
      }
    }
  };

  const handleSeek = (e) => {
    const targetTime = parseFloat(e.target.value);
    setAudioTime(targetTime);
    if (!selectedTrack) return;

    const isYoutube = selectedTrack && (selectedTrack.youtubeId || selectedTrack.youtubeUrl);
    if (isYoutube) {
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.seekTo === 'function') {
        youtubePlayerRef.current.seekTo(targetTime, true);
      } else {
        const videoId = getYoutubeId(selectedTrack.youtubeId || selectedTrack.youtubeUrl);
        ensureYoutubePlayer(videoId, isAudioPlaying, targetTime);
      }
    }
  };

  const handleSpeedIncrease = () => {
    const nextSpeed = Math.min(2.0, parseFloat((audioSpeed + 0.1).toFixed(1)));
    setAudioSpeed(nextSpeed);

    const isYoutube = selectedTrack && (selectedTrack.youtubeId || selectedTrack.youtubeUrl);
    if (isYoutube) {
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.setPlaybackRate === 'function') {
        youtubePlayerRef.current.setPlaybackRate(nextSpeed);
      }
    }
  };

  const handleSpeedDecrease = () => {
    const nextSpeed = Math.max(0.5, parseFloat((audioSpeed - 0.1).toFixed(1)));
    setAudioSpeed(nextSpeed);

    const isYoutube = selectedTrack && (selectedTrack.youtubeId || selectedTrack.youtubeUrl);
    if (isYoutube) {
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.setPlaybackRate === 'function') {
        youtubePlayerRef.current.setPlaybackRate(nextSpeed);
      }
    }
  };

  const handleShlokaClick = (label) => {
    if (!hasAudio || audioTimestamps.length === 0 || !selectedTrack) return;

    const stamp = audioTimestamps.find(t => t.label === label);
    if (!stamp) return;

    const targetTime = stamp.start;
    const isYoutube = selectedTrack && (selectedTrack.youtubeId || selectedTrack.youtubeUrl);

    if (isYoutube) {
      if (isAudioPlaying && activeShlokaLabel === label) {
        if (youtubePlayerRef.current && typeof youtubePlayerRef.current.pauseVideo === 'function') {
          youtubePlayerRef.current.pauseVideo();
        }
        setIsAudioPlaying(false);
        return;
      }

      setAudioTime(targetTime);
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.seekTo === 'function') {
        youtubePlayerRef.current.seekTo(targetTime, true);
        youtubePlayerRef.current.playVideo();
        setIsAudioPlaying(true);
      } else {
        const videoId = getYoutubeId(selectedTrack.youtubeId || selectedTrack.youtubeUrl);
        ensureYoutubePlayer(videoId, true, targetTime);
      }
    }
  };

  const handleTrackChange = (trackId) => {
    const track = availableTracks.find(t => t.id === trackId);
    if (!track) return;

    const wasPlaying = isAudioPlaying;
    const currentPosition = audioTime;

    const isYoutube = track && (track.youtubeId || track.youtubeUrl);
    setSelectedTrack(track);

    fetch(`./data/${track.labelsFile}`)
      .then(res => {
        if (!res.ok) throw new Error('No labels');
        return res.text();
      })
      .then(text => {
        const parsed = parseLabels(text);
        setAudioTimestamps(parsed);
        setHasAudio(true);

        if (isYoutube) {
          const videoId = getYoutubeId(track.youtubeId || track.youtubeUrl);
          ensureYoutubePlayer(videoId, wasPlaying, currentPosition);
        }
      })
      .catch((err) => {
        console.error('Failed to change audio track:', err);
        setHasAudio(false);
        setAudioTimestamps([]);
      });
  };

  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const stopAndResetAudio = () => {
    if (youtubePlayerRef.current && typeof youtubePlayerRef.current.stopVideo === 'function') {
      try {
        youtubePlayerRef.current.stopVideo();
      } catch (e) {}
    }
    if (youtubePollerRef.current) {
      clearInterval(youtubePollerRef.current);
      youtubePollerRef.current = null;
    }
    setIsAudioPlaying(false);
    setAudioTime(0);
    setAudioDuration(0);
    setActiveShlokaLabel(null);
    setHasAudio(false);
    setAudioTimestamps([]);
    setSelectedTrack(null);
    setAvailableTracks([]);
  };

  // Sync active shloka highlight based on playback currentTime
  useEffect(() => {
    if (audioTimestamps.length === 0) {
      setActiveShlokaLabel(null);
      return;
    }
    let active = null;
    for (let i = 0; i < audioTimestamps.length; i++) {
      if (audioTime >= audioTimestamps[i].start && audioTime <= audioTimestamps[i].end) {
        active = audioTimestamps[i].label;
        break;
      }
    }
    setActiveShlokaLabel(active);
  }, [audioTime, audioTimestamps]);

  // Auto-pause in Focus Mode when the current shloka finishes playing
  useEffect(() => {
    if (viewMode === 'focus' && isAudioPlaying && audioTimestamps.length > 0) {
      const currentShloka = currentSandhiData.shlokas[focusShlokaIndex];
      if (currentShloka) {
        const stamp = audioTimestamps.find(t => t.label === currentShloka.id);
        if (stamp && audioTime >= stamp.end) {
          if (youtubePlayerRef.current && typeof youtubePlayerRef.current.pauseVideo === 'function') {
            try {
              youtubePlayerRef.current.pauseVideo();
            } catch (e) {}
          }
          setIsAudioPlaying(false);
        }
      }
    }
  }, [audioTime, viewMode, focusShlokaIndex, audioTimestamps, isAudioPlaying, currentSandhiData]);

  // Reset/pause audio on navigating verses or leaving Focus Mode
  useEffect(() => {
    if (viewMode === 'focus' && isAudioPlayingRef.current) {
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.pauseVideo === 'function') {
        try {
          youtubePlayerRef.current.pauseVideo();
        } catch (e) {}
      }
      setIsAudioPlaying(false);
    }
  }, [focusShlokaIndex, viewMode]);

  // Smooth scroll active shloka into view when highlight transitions
  useEffect(() => {
    if (activeShlokaLabel !== null) {
      const activeEl = document.querySelector(`.shloka-active-block[data-label="${activeShlokaLabel}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }
  }, [activeShlokaLabel]);

  // Reset audio playback on view changes (only when navigating away from Sandhi content to Home, HKS or Bookmarks)
  useEffect(() => {
    if (showHome || showBookmarks || showHKS) {
      stopAndResetAudio();
    }
  }, [showHome, showBookmarks, showHKS]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (youtubePlayerRef.current && typeof youtubePlayerRef.current.stopVideo === 'function') {
        try {
          youtubePlayerRef.current.stopVideo();
        } catch (e) {}
      }
      if (youtubePollerRef.current) {
        clearInterval(youtubePollerRef.current);
      }
    };
  }, []);

  // Apply Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('has_theme', theme);
  }, [theme]);

  // Apply Language
  useEffect(() => {
    localStorage.setItem('has_lang', language);
  }, [language]);

  // Handle Splash Screen Transition
  useEffect(() => {
    try { sessionStorage.setItem('has_splash_seen', '1'); } catch (e) {}
    const fadeTimer = setTimeout(() => {
      setFadeSplash(true);
    }, 1000); // Brief splash, first load of the session only

    const removeTimer = setTimeout(() => {
      setShowSplash(false);
    }, 1400); // Wait for the CSS fade-out transition to complete
    
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Handle PWA Installation & SW Update Detection
  useEffect(() => {
    const handlePrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handlePrompt);
    
    const handleInstalled = () => {
      setIsInstalled(true);
    };
    window.addEventListener('appinstalled', handleInstalled);

    let updateInterval;
    let focusListener;

    if ('serviceWorker' in navigator) {
      const checkUpdate = (reg) => {
        if (reg) {
          reg.update().catch(err => console.log('SW update check failed:', err));
        }
      };

      navigator.serviceWorker.getRegistration().then(reg => {
        if (!reg) return;
        
        if (reg.waiting) {
          setUpdateAvailable(true);
        }
        
        reg.onupdatefound = () => {
          const newSW = reg.installing;
          if (newSW) {
            newSW.onstatechange = () => {
              if (newSW.state === 'installed' && navigator.serviceWorker.controller) {
                setUpdateAvailable(true);
              }
            };
          }
        };

        // Check for updates every 10 minutes automatically
        updateInterval = setInterval(() => checkUpdate(reg), 10 * 60 * 1000);

        // Check for updates when user returns/focuses the app
        focusListener = () => checkUpdate(reg);
        window.addEventListener('focus', focusListener);
      });

      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    }
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handlePrompt);
      window.removeEventListener('appinstalled', handleInstalled);
      if (updateInterval) clearInterval(updateInterval);
      if (focusListener) window.removeEventListener('focus', focusListener);
    };
  }, []);

  const handleRefresh = () => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then(reg => {
        if (reg && reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } else {
          window.location.reload();
        }
      });
    } else {
      window.location.reload();
    }
  };

  const handleToggleBookmarks = (val) => {
    setShowBookmarks(val);
    if (val) {
      setShowHome(false);
      setShowHKS(false);
    }
  };

  // Keep the URL in sync so Back, Refresh and shared links work.
  useEffect(() => {
    const params = new URLSearchParams();
    let routeKey;
    if (showHome) {
      routeKey = 'home';
    } else if (showHKS) {
      params.set('view', 'sandhis');
      routeKey = 'sandhis';
    } else if (showBookmarks) {
      params.set('view', 'bookmarks');
      routeKey = 'bookmarks';
    } else {
      params.set('sandhi', String(selectedSandhiId));
      if (viewMode === 'focus') params.set('verse', String(focusShlokaIndex + 1));
      routeKey = `sandhi-${selectedSandhiId}`;
    }
    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}`;
    const current = `${window.location.pathname}${window.location.search}`;
    if (urlRouteRef.current === null) {
      // First render: normalize the URL without adding a history entry.
      urlRouteRef.current = routeKey;
      if (url !== current) window.history.replaceState(null, '', url);
      return;
    }
    if (popstateRef.current) {
      popstateRef.current = false;
      urlRouteRef.current = routeKey;
      return;
    }
    if (url === current) {
      urlRouteRef.current = routeKey;
      return;
    }
    if (routeKey !== urlRouteRef.current) {
      window.history.pushState(null, '', url);
    } else {
      // Verse / view-mode change within the same sandhi: replace.
      window.history.replaceState(null, '', url);
    }
    urlRouteRef.current = routeKey;
  }, [showHome, showHKS, showBookmarks, selectedSandhiId, viewMode, focusShlokaIndex]);

  useEffect(() => {
    const onPopState = () => {
      const u = readUrlState();
      popstateRef.current = true;
      if (u.sandhiId) {
        setSelectedSandhiId(u.sandhiId);
        setShowHome(false);
        setShowHKS(false);
        setShowBookmarks(false);
        if (u.verse) {
          desiredFocusIndexRef.current = Math.max(0, u.verse - 1);
          setFocusShlokaIndex(Math.max(0, u.verse - 1));
          setViewMode('focus');
        } else {
          setViewMode('scroll');
        }
      } else if (u.view === 'sandhis') {
        setShowHKS(true);
        setShowHome(false);
        setShowBookmarks(false);
      } else if (u.view === 'bookmarks') {
        setShowBookmarks(true);
        setShowHome(false);
        setShowHKS(false);
      } else {
        setShowHome(true);
        setShowHKS(false);
        setShowBookmarks(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Fetch Sandhi List on Mount
  useEffect(() => {
    fetch('./data/sandhis.json')
      .then(res => res.json())
      .then(data => {
        setSandhis(data);
      })
      .catch(err => {
        console.error('Failed to load sandhis metadata:', err);
      });
  }, []);

  // Load version number from sw.js on mount
  useEffect(() => {
    fetch('./sw.js')
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.text();
      })
      .then(text => {
        const match = text.match(/const CACHE_NAME = '([^']+)'/);
        if (match) {
          const cacheName = match[1];
          const versionPart = cacheName.replace('hks-cache-', '');
          if (versionPart.startsWith('v')) {
            setAppVersion(versionPart);
          } else {
            setAppVersion(`v3.1.${versionPart}`);
          }
        }
      })
      .catch(err => {
        console.log('Failed to fetch sw.js for version info:', err);
      });
  }, []);

  // Re-index all shlokas when language changes
  useEffect(() => {
    if (sandhis.length > 0) {
      loadAndIndexAllShlokas(sandhis, language);
    }
  }, [language, sandhis]);

  // Fetch current Sandhi Markdown Content & Audio config
  useEffect(() => {
    if (sandhis.length === 0) return;
    if (showHome || showBookmarks || showHKS) return;
    
    const activeSandhi = sandhis.find(s => s.id === selectedSandhiId);
    if (!activeSandhi) return;

    // Changing only the script/language for the same sandhi must not
    // reset the verse or the audio position.
    const languageOnlyChange =
      lastLoadedSandhiRef.current !== null &&
      lastLoadedSandhiRef.current.sandhiId === selectedSandhiId &&
      lastLoadedSandhiRef.current.language !== language;
    const preservedFocusIndex = focusShlokaIndexRef.current;

    if (!languageOnlyChange) {
      // Reset audio state immediately to prevent layout flashes
      stopAndResetAudio();
    }
    
    setLoading(true);
    setErrorLoadingSandhi(false);
    
    // Fetch Sandhi Markdown
    fetch(`./data/${language}/${activeSandhi.file}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Sandhi file not found');
        }
        return res.text();
      })
      .then(text => {
        const parsed = parseMarkdown(text);
        setCurrentSandhiData(parsed);
        const desiredIndex = desiredFocusIndexRef.current;
        desiredFocusIndexRef.current = null;
        setFocusShlokaIndex(
          Math.min(
            desiredIndex !== null ? desiredIndex : (languageOnlyChange ? preservedFocusIndex : 0),
            Math.max(0, parsed.shlokas.length - 1)
          )
        );
        lastLoadedSandhiRef.current = { sandhiId: selectedSandhiId, language };
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch Sandhi content:', err);
        setCurrentSandhiData({ preface: [], shlokas: [] });
        setErrorLoadingSandhi(true);
        setLoading(false);
      });

    if (languageOnlyChange) return; // audio track/timestamps are language-independent

    // Check JSON configuration for audio availability
    const defaultTrack = activeSandhi.audioTracks && activeSandhi.audioTracks[0];
    const hasTrackUrl = defaultTrack && (defaultTrack.youtubeId || defaultTrack.youtubeUrl);

    if (activeSandhi.audioTracks && activeSandhi.audioTracks.length > 0 && hasTrackUrl) {
      setAvailableTracks(activeSandhi.audioTracks);
      setSelectedTrack(defaultTrack);

      fetch(`./data/${defaultTrack.labelsFile}`)
        .then(res => {
          if (!res.ok) throw new Error('No audio');
          return res.text();
        })
        .then(async text => {
          const parsed = parseLabels(text);
          setAudioTimestamps(parsed);
          setHasAudio(true);

          // Auto-play immediately if the user selected this sandhi by clicking
          // (pendingAutoPlayRef carries the user gesture intent from the click handler)
          if (pendingAutoPlayRef.current) {
            pendingAutoPlayRef.current = false;
            initializeAudioRef.current?.(defaultTrack, 0, true);
          }
        })
        .catch((err) => {
          console.error('Failed to load audio labels:', err);
          setHasAudio(false);
          setAudioTimestamps([]);
        });
    } else {
      setHasAudio(false);
      setAudioTimestamps([]);
      setSelectedTrack(null);
      setAvailableTracks([]);
    }
  }, [selectedSandhiId, language, sandhis, showHome, showBookmarks, showHKS]);

  // Helper to load and index all shlokas for Search function
  const loadAndIndexAllShlokas = async (sandhiList, lang) => {
    const indexed = [];
    for (const s of sandhiList) {
      try {
        const response = await fetch(`./data/${lang}/${s.file}`);
        if (response.ok) {
          const text = await response.text();
          const { shlokas } = parseMarkdown(text);
          shlokas.forEach(shloka => {
            indexed.push({
              sandhiId: s.id,
              sandhiTitle: `${s.id}. ${s.titles[lang] || s.titles['kn']}`,
              shlokaId: shloka.id,
              lines: shloka.lines
            });
          });
        }
      } catch (e) {
        console.log(`Could not index Sandhi ${s.id} for lang ${lang}:`, e);
      }
    }
    setAllShlokasIndexed(indexed);
  };

  // Toast notifier
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 2300);
  };

  // Copy Shloka Text
  const handleCopyShloka = (shloka, customSandhiId) => {
    const targetSandhiId = customSandhiId || shloka.sandhiId || selectedSandhiId;
    const currentSandhi = sandhis.find(s => s.id === targetSandhiId);
    const sandhiTitle = currentSandhi ? `${currentSandhi.id}. ${currentSandhi.titles[language]}` : '';
    const textToCopy = `=== ${sandhiTitle} — ${t.shloka} ${shloka.id} ===\n${shloka.lines.join('\n')}\n====================`;
    
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        showToast(t.toastCopied);
      })
      .catch(() => {
        showToast('Copy failed');
      });
  };

  // Share Shloka
  const handleShareShloka = (shloka, customSandhiId) => {
    const targetSandhiId = customSandhiId || shloka.sandhiId || selectedSandhiId;
    const currentSandhi = sandhis.find(s => s.id === targetSandhiId);
    const sandhiTitle = currentSandhi ? `${currentSandhi.id}. ${currentSandhi.titles[language]}` : '';
    const shareText = `=== ${sandhiTitle} — ${t.shloka} ${shloka.id} ===\n${shloka.lines.join('\n')}\n====================`;
    
    if (navigator.share) {
      navigator.share({
        title: `${sandhiTitle} - Shloka ${shloka.id}`,
        text: shareText,
        url: `${window.location.origin}${window.location.pathname}?sandhi=${targetSandhiId}&verse=${shloka.id}`
      })
      .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText)
        .then(() => {
          showToast(t.toastCopyUnsupported);
        });
    }
  };

  // Bookmark Toggle
  const handleBookmarkToggle = (shloka, customSandhiId) => {
    const targetSandhiId = customSandhiId || shloka.sandhiId || selectedSandhiId;
    const currentSandhi = sandhis.find(s => s.id === targetSandhiId);
    const sandhiTitle = currentSandhi ? `${currentSandhi.id}. ${currentSandhi.titles[language]}` : '';
    
    // Support both raw shloka object (which has id) and bookmark object (which has shlokaId)
    const shlokaId = shloka.id !== undefined ? shloka.id : shloka.shlokaId;
    
    const isAlreadyBookmarked = bookmarks.some(
      b => b.sandhiId === targetSandhiId && b.shlokaId === shlokaId
    );
    
    let updatedBookmarks;
    if (isAlreadyBookmarked) {
      updatedBookmarks = bookmarks.filter(
        b => !(b.sandhiId === targetSandhiId && b.shlokaId === shlokaId)
      );
      showToast(t.toastBookmarkRemoved);
    } else {
      const newBookmark = {
        sandhiId: targetSandhiId,
        sandhiTitle: sandhiTitle,
        shlokaId: shlokaId,
        lines: shloka.lines
      };
      updatedBookmarks = [...bookmarks, newBookmark];
      showToast(t.toastBookmarkAdded);
    }
    
    setBookmarks(updatedBookmarks);
    localStorage.setItem('has_bookmarks', JSON.stringify(updatedBookmarks));
  };

  // Navigation from Search/Bookmarks to a specific shloka
  const handleNavigateToShloka = (sandhiId, shlokaId) => {
    setSelectedSandhiId(sandhiId);
    setShowBookmarks(false);
    setShowHome(false);
    setShowHKS(false);
    setSearchOpen(false);
    
    // Find index of the shloka in Sandhi data to support Focus Mode navigation
    setTimeout(() => {
      // Need a timeout to wait for the sandhi data fetch to trigger
      fetch(`./data/${language}/${sandhis.find(s => s.id === sandhiId).file}`)
        .then(res => res.text())
        .then(text => {
          const parsed = parseMarkdown(text);
          const idx = parsed.shlokas.findIndex(s => s.id === shlokaId);
          if (idx !== -1) {
            setFocusShlokaIndex(idx);
            setViewMode('focus');
            // If scroll mode was selected, we scroll to it
            setTimeout(() => {
              const elements = document.getElementsByClassName('shloka-card');
              if (elements.length > idx) {
                elements[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 100);
          }
        });
    }, 150);
  };

  // Get active sandhi titles
  const activeSandhi = sandhis.find(s => s.id === selectedSandhiId);
  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar
        sandhis={sandhis}
        selectedSandhiId={selectedSandhiId}
        setSelectedSandhiId={(id) => {
          pendingAutoPlayRef.current = true;
          setSelectedSandhiId(id);
          setShowHome(false);
          setShowHKS(false);
        }}
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        setShowBookmarks={handleToggleBookmarks}
        language={language}
        t={t}
      />
      
      {/* Sidebar Backdrop Overlay for Mobile click-outside */}
      <div 
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Main View Area */}
      <div className={`main-content ${hasAudio && !showHome && !showBookmarks && !showHKS ? 'has-audio-player' : ''}`}>
        <Header
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          openSearch={() => setSearchOpen(true)}
          showBookmarks={showBookmarks}
          setShowBookmarks={handleToggleBookmarks}
          openSettings={() => setSettingsOpen(true)}
          fontSizeLevel={fontSizeLevel}
          increaseFontSize={increaseFontSize}
          decreaseFontSize={decreaseFontSize}
          viewMode={viewMode}
          setViewMode={setViewMode}
          t={t}
          showHome={showHome}
          setShowHome={setShowHome}
          showHKS={showHKS}
          setShowHKS={setShowHKS}
          isInstalled={isInstalled}
          updateAvailable={updateAvailable}
          onInstallClick={() => setShowInstallModal(true)}
          handleRefresh={handleRefresh}
        />
        
        <main className="content-body">
          {showHome ? (
            <HomeScreen
              language={language}
              setLanguage={setLanguage}
              version={appVersion}
              gitBuild={typeof __GIT_BUILD__ !== 'undefined' ? __GIT_BUILD__ : 'local'}
              openPrivacyModal={() => setPrivacyOpen(true)}
              onStartClick={() => {
                setShowHKS(true);
                setShowHome(false);
                setShowBookmarks(false);
              }}
            />
          ) : showHKS ? (
            <div className="hks-sandhi-grid-container" style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
              <h2 className="home-section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>{t.selectSandhi}</h2>
              <div className="home-sandhis-grid">
                {sandhis.map((s) => (
                  <div
                    key={s.id}
                    className="home-sandhi-card hks-sandhi-card"
                    onClick={() => {
                      pendingAutoPlayRef.current = true;
                      setSelectedSandhiId(s.id);
                      setShowHKS(false);
                    }}
                  >
                    <div className="home-sandhi-num">{s.id}</div>
                    <div className="home-sandhi-title hks-sandhi-title">
                      {s.titles[language] || s.titles.kn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : showBookmarks ? (
            /* Bookmarks Section */
            <BookmarksView
              bookmarks={bookmarks}
              onBookmarkToggle={(b) => handleBookmarkToggle(b, b.sandhiId)}
              onCopy={(s) => handleCopyShloka(s, s.sandhiId)}
              onShare={(s) => handleShareShloka(s, s.sandhiId)}
              onNavigateToShloka={handleNavigateToShloka}
              language={language}
              t={t}
            />
          ) : errorLoadingSandhi ? (
            /* Sandhi missing / "Coming Soon" panel */
            <div className="coming-soon-container">
              <div className="coming-soon-icon">🕉️</div>
              <h2 className="coming-soon-title">{t.comingSoon}</h2>
              <p className="coming-soon-desc">
                {t.comingSoonDesc.replace('{title}', activeSandhi ? `${activeSandhi.id}. ${activeSandhi.titles[language] || activeSandhi.titles['kn']}` : '')}
              </p>
            </div>
          ) : loading ? (
            /* Loading Spinner */
            <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0', color: 'var(--gold)', fontSize: '1.5rem' }}>
              {t.loading}
            </div>
          ) : (
            /* Main Sandhi Shlokas View */
            <div className={`sandhi-viewer lang-${language}`}>
              {/* Header & Preface */}
              <div className="sandhi-header-block" style={{ borderBottom: 'none', marginBottom: '1rem', paddingBottom: '0' }}>
                <h2 className="sandhi-main-title">
                  {activeSandhi ? `${activeSandhi.id}. ${activeSandhi.titles[language] || activeSandhi.titles['kn']}` : ''}
                </h2>
              </div>

              {activeSandhi && !(activeSandhi.audioTracks && activeSandhi.audioTracks.length > 0) && (
                <div className="no-audio-notice" role="note" style={{ textAlign: 'center', padding: '0.75rem 1rem', marginBottom: '1rem', opacity: 0.85 }}>
                  🔊 {t.noAudio || 'Audio is not available for this sandhi.'}
                </div>
              )}

              {currentSandhiData.preface.length > 0 && (viewMode !== 'focus' || focusShlokaIndex === 0) && (
                <div className={`preface-no-card shloka-active-block ${activeShlokaLabel === 0 ? 'active-highlight' : ''}`} data-label="0">
                  <div className="preface-label-badge">{t.preface}</div>
                  <div className="shloka-lines clickable-audio-shloka" onClick={() => handleShlokaClick(0)}>
                    {currentSandhiData.preface.map((line, idx) => {
                      const isHeader = isTitleHeaderLine(line);
                      return (
                        <div key={idx} className={`shloka-line ${isHeader ? 'shloka-section-header' : ''}`}>{line}</div>
                      );
                    })}
                  </div>
                </div>
              )}
              
              {/* View switcher buttons moved to header bar */}
              
              {/* Shlokas Area */}
              {viewMode === 'scroll' ? (
                /* Continuous Scroll Mode directly on the page, no cards */
                <div className="shlokas-no-card-container">
                  <div className="combined-shlokas-list">
                    {currentSandhiData.shlokas.map((shloka) => {
                      const isBookmarked = bookmarks.some(
                        b => b.sandhiId === selectedSandhiId && b.shlokaId === shloka.id
                      );
                      return (
                        <div 
                          key={shloka.id} 
                          className={`shloka-block no-card-block shloka-active-block ${activeShlokaLabel === shloka.id ? 'active-highlight' : ''}`}
                          data-label={shloka.id}
                        >
                          {/* Shloka Text Lines with Inline Bookmark */}
                          <div className="shloka-lines clickable-audio-shloka" onClick={() => handleShlokaClick(shloka.id)}>
                            {shloka.lines.map((line, lIdx) => {
                              const isLastLine = lIdx === shloka.lines.length - 1;
                              const isHeader = isTitleHeaderLine(line);
                              return (
                                <div key={lIdx} className={`shloka-line ${isHeader ? 'shloka-section-header' : ''}`}>
                                  {line}
                                  {isLastLine && !isHeader && (
                                    <button 
                                      className={`shloka-inline-favorite-btn ${isBookmarked ? 'bookmarked' : ''}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleBookmarkToggle(shloka);
                                      }}
                                      title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
                                    >
                                      {isBookmarked ? '♥' : '♡'}
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* One-by-One Focus Mode */
                currentSandhiData.shlokas.length > 0 && (
                  <div className="focus-mode-container">
                    <div className="focus-card">
                      <ShlokaCard
                        shloka={currentSandhiData.shlokas[focusShlokaIndex]}
                        isBookmarked={bookmarks.some(b => b.sandhiId === selectedSandhiId && b.shlokaId === currentSandhiData.shlokas[focusShlokaIndex].id)}
                        onBookmarkToggle={handleBookmarkToggle}
                        onCopy={handleCopyShloka}
                        onShare={handleShareShloka}
                        language={language}
                        t={t}
                        onPlay={hasAudio ? handleShlokaClick : undefined}
                        isActive={activeShlokaLabel === currentSandhiData.shlokas[focusShlokaIndex].id}
                        isAudioPlaying={isAudioPlaying}
                      />
                    </div>
                    
                    {/* Navigation controllers */}
                    <div className="focus-controls">
                      <button 
                        className="btn-nav"
                        onClick={() => setFocusShlokaIndex(p => Math.max(0, p - 1))}
                        disabled={focusShlokaIndex === 0}
                      >
                        &larr;
                      </button>
                      <span className="focus-index-indicator">
                        {focusShlokaIndex + 1} / {currentSandhiData.shlokas.length}
                      </span>
                      <button 
                        className="btn-nav"
                        onClick={() => setFocusShlokaIndex(p => Math.min(currentSandhiData.shlokas.length - 1, p + 1))}
                        disabled={focusShlokaIndex === currentSandhiData.shlokas.length - 1}
                      >
                        &rarr;
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </main>
      </div>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        allShlokasIndexed={allShlokasIndexed}
        sandhis={sandhis}
        onResultClick={handleNavigateToShloka}
        language={language}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
        viewMode={viewMode}
        setViewMode={setViewMode}
        showToast={showToast}
        openPrivacyModal={() => setPrivacyOpen(true)}
      />

      {/* Privacy & Audio Content Disclaimer Modal */}
      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        language={language}
      />

      {/* PWA Install Instructions Modal */}
      {showInstallModal && (
        <div className="modal-overlay" onClick={() => setShowInstallModal(false)}>
          <div className="modal-content install-instructions-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Install {prefix && <span style={{ fontStyle: 'italic' }}>{prefix}</span>}{prefix ? `-${shortTitle}` : shortTitle}</h3>
              <button className="btn-close" onClick={() => setShowInstallModal(false)}>&times;</button>
            </div>

            <div className="install-modal-body">
              <p className="install-intro-text">
                Install <strong>{prefix && <em>{prefix}</em>}{prefix ? `-${shortTitle}` : shortTitle}</strong> on your device to enjoy full screen offline access, fast chanting speeds, and a complete app experience.
              </p>

              {/* Android / Desktop Install Prompt */}
              {!isIOS ? (
                <div className="install-platform-box">
                  <div className="platform-title">🤖 Android &amp; Desktop Install</div>
                  <p className="platform-desc">
                    Tap the button below to install the application instantly onto your device's home screen.
                  </p>
                  <button
                    className="btn-control install-now-btn"
                    onClick={triggerAndroidInstall}
                    disabled={!deferredPrompt}
                  >
                    {deferredPrompt ? '📲 Install Now' : 'App already installed or prompt unavailable'}
                  </button>
                </div>
              ) : null}

              {/* iOS Instructions */}
              <div className="install-platform-box ios-install-box">
                <div className="platform-title">🍏 iOS Safari Install (iPhone / iPad)</div>
                <p className="platform-desc">
                  Apple does not support one-click web app installation. Please follow these simple steps:
                </p>
                <ol className="ios-steps-list">
                  <li>Open this app in the <strong>Safari browser</strong>.</li>
                  <li>Tap the <strong>Share</strong> button <span className="inline-icon">📤</span> in Safari's bottom toolbar.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong> <span className="inline-icon">➕</span>.</li>
                  <li>Tap <strong>Add</strong> in the top-right corner. The app icon will appear on your home screen!</li>
                </ol>
              </div>
            </div>

            <div className="install-modal-footer">
              <button className="btn-control close-modal-btn" onClick={() => setShowInstallModal(false)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <div className="mobile-bottom-nav">
        <button 
          className={`mobile-nav-btn ${showHome ? 'active' : ''}`}
          onClick={() => { setShowHome(true); setShowBookmarks(false); setShowHKS(false); }}
        >
          <span>🏠</span>
          <label>Home</label>
        </button>
        <button 
          className={`mobile-nav-btn ${showHKS && !showHome && !showBookmarks ? 'active' : ''}`}
          onClick={() => { setShowHKS(true); setShowHome(false); setShowBookmarks(false); }}
        >
          <span>🪷</span>
          <label>{shortTitle}</label>
        </button>
        <button 
          className="mobile-nav-btn" 
          onClick={() => setSearchOpen(true)}
        >
          <span>🔍</span>
          <label>{t.search}</label>
        </button>
        <button 
          className={`mobile-nav-btn ${showBookmarks ? 'active' : ''}`} 
          onClick={() => handleToggleBookmarks(!showBookmarks)}
        >
          <span>❤️</span>
          <label>Bookmarks</label>
        </button>
        <button 
          className="mobile-nav-btn" 
          onClick={() => setSettingsOpen(true)}
        >
          <span>⚙️</span>
          <label>Settings</label>
        </button>
      </div>

      {/* Floating Audio Player Bar */}
      {hasAudio && !showHome && !showBookmarks && !showHKS && (
        <div className="floating-audio-player">
          <div className="audio-player-controls">
            {/* Time progress bar row */}
            <div className="audio-time-container">
              <span className="audio-time-text">
                {formatTime(audioTime)}
              </span>
              <input 
                type="range"
                className="audio-seek-slider"
                min="0"
                max={audioDuration || 100}
                value={audioTime}
                onChange={handleSeek}
              />
              <span className="audio-time-text">{formatTime(audioDuration)}</span>
            </div>
            
            {/* Buttons control row */}
            <div className="audio-actions-container">
              <button 
                className="audio-control-btn play-pause-btn"
                onClick={handlePlayPause}
                title={isAudioPlaying ? 'Pause' : 'Play'}
              >
                {isAudioPlaying ? '⏸️' : '▶️'}
              </button>
              

              
              {availableTracks.length > 1 && (
                <div className="audio-track-select-container">
                  <select 
                    className="audio-track-select"
                    value={selectedTrack?.id || ''}
                    onChange={(e) => handleTrackChange(e.target.value)}
                    title="Choose Vocalist"
                  >
                    {availableTracks.map((track) => (
                      <option key={track.id} value={track.id}>
                        {track.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              <div className="audio-speed-btn-container">
                <div className="speed-control-group">
                  <button 
                    className="speed-step-btn" 
                    onClick={handleSpeedDecrease}
                    disabled={audioSpeed <= 0.5}
                    title="Decrease Speed"
                  >
                    -
                  </button>
                  <span className="speed-display-text">{audioSpeed.toFixed(1)}x</span>
                  <button 
                    className="speed-step-btn" 
                    onClick={handleSpeedIncrease}
                    disabled={audioSpeed >= 2.0}
                    title="Increase Speed"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
          {selectedTrack && (selectedTrack.channelName || selectedTrack.singerName) && (
            <div className="audio-attribution-text" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '0.65rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '6px', opacity: 0.8, fontStyle: 'italic' }}>
              {selectedTrack.channelName && (
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <svg viewBox="0 0 24 24" style={{ width: '12px', height: '12px', fill: '#FF0000', marginRight: '4px', verticalAlign: 'middle' }}>
                    <path d="M23.498 6.163c-.272-.98-1.09-1.755-2.127-2.026C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.37.537c-1.037.27-1.855 1.047-2.128 2.026C0 8.002 0 12 0 12s0 3.998.502 5.837c.272.98 1.09 1.755 2.127 2.026C4.5 20.4 12 20.4 12 20.4s7.5 0 9.37-.537c1.037-.27 1.855-1.047 2.128-2.026C24 15.998 24 12 24 12s0-3.998-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  YouTube Channel: {selectedTrack.channelName}
                </span>
              )}
              {selectedTrack.singerName && ` | 🎤 Singer: ${selectedTrack.singerName}`}
            </div>
          )}
        </div>
      )}

      {/* Hidden YouTube Player container (sends iframe to off-screen DOM, keeps audio functioning) */}
      <div 
        style={{ 
          position: 'absolute', 
          left: '-9999px', 
          top: '-9999px', 
          width: '1px', 
          height: '1px', 
          opacity: 0, 
          overflow: 'hidden', 
          pointerEvents: 'none' 
        }}
      >
        <div id="youtube-player-element"></div>
      </div>

      {/* Toast popup */}
      {toastMessage && (
        <div className="toast-notification">
          {toastMessage}
        </div>
      )}

      {/* Animated Splash Screen */}
      {showSplash && (
        <div className={`splash-overlay ${fadeSplash ? 'fade-out' : ''}`}>
          <div className="splash-logo-container">
            <img src="./icons/icon.svg" alt="HKS Logo" className="splash-logo" width="140" height="140" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = './icons/splash-icon-512.png'; }} />
          </div>
          <div className="splash-title">
            HARI KATHAAMRUTHA SAARA
          </div>
          <div className="splash-footer">
            vaiswanara@gmail.com
          </div>
        </div>
      )}
    </div>
  );
}
