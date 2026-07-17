import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ShlokaCard from './components/ShlokaCard';
import SearchModal from './components/SearchModal';
import BookmarksView from './components/BookmarksView';
import SettingsModal from './components/SettingsModal';
import HomeScreen from './components/HomeScreen';

const parseMarkdown = (markdownText) => {
  if (!markdownText) return { preface: [], shlokas: [] };
  
  // Normalize line endings
  const cleanText = markdownText.replace(/\r\n/g, '\n').trim();
  
  // Split by double newlines to separate preface and shlokas
  const blocks = cleanText.split(/\n\n+/);
  
  if (blocks.length === 0) return { preface: [], shlokas: [] };
  
  const preface = [];
  const shlokas = [];
  
  // Regex to detect if a block is a shloka (ends with ||number||)
  const shlokaNumRegex = /\|\|\d+\|\|\s*$/;
  
  let startIndex = 0;
  // If the first block is not a numbered shloka, treat it as a preface
  if (!shlokaNumRegex.test(blocks[0])) {
    preface.push(...blocks[0].split('\n').map(line => line.trim()));
    startIndex = 1;
  }
  
  for (let i = startIndex; i < blocks.length; i++) {
    const block = blocks[i].trim();
    if (!block) continue;
    
    const lines = block.split('\n').map(line => line.trim());
    
    // Extract shloka number from the last line (e.g. ||1||)
    const lastLine = lines[lines.length - 1];
    const match = lastLine.match(/\|\|(\d+)\|\|\s*$/);
    
    let shlokaId = shlokas.length + 1;
    if (match) {
      shlokaId = parseInt(match[1], 10);
      // Remove the ||N|| suffix from the line text
      lines[lines.length - 1] = lastLine.replace(/\|\|\d+\|\|\s*$/, '').trim();
    }
    
    shlokas.push({
      id: shlokaId,
      lines: lines.filter(line => line.length > 0)
    });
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
    downloading: 'ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ'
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
    downloading: 'డౌన్‌లోడ్ అవుతోంది'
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
    downloading: 'Downloading'
  }
};

export default function App() {
  const prefix = import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== undefined ? import.meta.env.VITE_APP_SHORT_TITLE_PREFIX : 'e';
  const shortTitle = import.meta.env.VITE_APP_SHORT_TITLE || 'HKS';

  // Theme and Language State
  const [theme, setTheme] = useState(() => localStorage.getItem('has_theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('has_lang') || 'kn');
  
  // Translation Helper
  const t = uiTranslations[language] || uiTranslations['en'];
  
  // Data States
  const [sandhis, setSandhis] = useState([]);
  const [selectedSandhiId, setSelectedSandhiId] = useState(1);
  const [currentSandhiData, setCurrentSandhiData] = useState({ preface: [], shlokas: [] });
  const [loading, setLoading] = useState(true);
  const [errorLoadingSandhi, setErrorLoadingSandhi] = useState(false);
  
  // UI States
  const [viewMode, setViewMode] = useState('scroll'); // 'scroll' or 'focus'
  const [focusShlokaIndex, setFocusShlokaIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showHome, setShowHome] = useState(true);
  const [showHKS, setShowHKS] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(
    () => window.matchMedia('(display-mode: standalone)').matches
  );
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [appVersion, setAppVersion] = useState('v3.1');
  // Offline Audio Download states
  const [downloadedAudios, setDownloadedAudios] = useState(new Set()); // Set of sandhiIds
  const [downloadingProgress, setDownloadingProgress] = useState({}); // { sandhiId: 0-100 }
  const AUDIO_DOWNLOAD_CACHE = 'hks-audio-downloads-v1';
  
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

  const scaleLevels = {
    1: 1.0,
    2: 1.15,
    3: 1.3,
    4: 1.45,
    5: 1.6
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--shloka-font-scale', scaleLevels[fontSizeLevel]);
    localStorage.setItem('has_font_size_level', fontSizeLevel);
  }, [fontSizeLevel]);

  const increaseFontSize = () => {
    setFontSizeLevel(prev => Math.min(5, prev + 1));
  };

  const decreaseFontSize = () => {
    setFontSizeLevel(prev => Math.max(1, prev - 1));
  };

  // Splash Screen States
  const [showSplash, setShowSplash] = useState(true);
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
  const audioRef = useRef(null);
  const pendingAutoPlayRef = useRef(false); // carries user gesture intent across async audio setup
  const pendingSeekRef = useRef(null);
  const audioSourceRef = useRef('');
  const blobUrlsRef = useRef({}); // { sandhiId: blobUrl } — pre-created Blob URLs for downloaded audio
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioSpeed, setAudioSpeed] = useState(1.0);
  const [hasAudio, setHasAudio] = useState(false);
  const [audioTimestamps, setAudioTimestamps] = useState([]);
  const [activeShlokaLabel, setActiveShlokaLabel] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [availableTracks, setAvailableTracks] = useState([]);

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

  // Scan Cache API to find already-downloaded audio files, pre-populate blob URLs,
  // and update downloadedAudios state.
  useEffect(() => {
    if (sandhis.length === 0) return;
    const checkCachedAudios = async () => {
      try {
        const cache = await caches.open(AUDIO_DOWNLOAD_CACHE);
        const downloaded = new Set();
        for (const s of sandhis) {
          if (s.audioTracks && s.audioTracks.length > 0) {
            const track = s.audioTracks[0];
            const url = `./audio/${track.audioFile}`;
            const absoluteUrl = new URL(url, window.location.origin).toString();
            const cached = await cache.match(absoluteUrl);
            if (cached) {
              downloaded.add(s.id);
              const blob = await cached.blob();
              // Revoke old object URL if exists to avoid leaks
              if (blobUrlsRef.current[s.id]) {
                URL.revokeObjectURL(blobUrlsRef.current[s.id]);
              }
              blobUrlsRef.current[s.id] = URL.createObjectURL(blob);
            }
          }
        }
        setDownloadedAudios(downloaded);
      } catch (e) {
        console.error("Error loading cached audios:", e);
      }
    };
    checkCachedAudios();
  }, [sandhis]);

  const downloadAudio = async (sandhiId, track) => {
    if (downloadingProgress[sandhiId] !== undefined) return;
    setDownloadingProgress(prev => ({ ...prev, [sandhiId]: 0 }));

    try {
      const url = `./audio/${track.audioFile}`;
      const absoluteUrl = new URL(url, window.location.origin).toString();
      const response = await fetch(url);
      if (!response.ok) throw new Error("Network response was not OK");

      const contentLength = response.headers.get('content-length');
      const total = contentLength ? parseInt(contentLength, 10) : 0;

      if (!total) {
        // Fallback if content-length is missing
        const cache = await caches.open(AUDIO_DOWNLOAD_CACHE);
        await cache.put(absoluteUrl, response.clone());
        const blob = await response.blob();
        if (blobUrlsRef.current[sandhiId]) {
          URL.revokeObjectURL(blobUrlsRef.current[sandhiId]);
        }
        blobUrlsRef.current[sandhiId] = URL.createObjectURL(blob);
        switchToDownloadedAudioSource(sandhiId, track);
        setDownloadedAudios(prev => {
          const next = new Set(prev);
          next.add(sandhiId);
          return next;
        });
        showToast("Audio downloaded successfully!");
        return;
      }

      const reader = response.body.getReader();
      let loaded = 0;
      const chunks = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        const progress = Math.round((loaded / total) * 100);
        setDownloadingProgress(prev => ({ ...prev, [sandhiId]: progress }));
      }

      const blob = new Blob(chunks);
      const cache = await caches.open(AUDIO_DOWNLOAD_CACHE);
      const cacheResponse = new Response(blob, {
        headers: {
          'Content-Type': 'audio/mp4',
          'Content-Length': blob.size.toString(),
          'Accept-Ranges': 'bytes'
        }
      });
      await cache.put(absoluteUrl, cacheResponse);

      if (blobUrlsRef.current[sandhiId]) {
        URL.revokeObjectURL(blobUrlsRef.current[sandhiId]);
      }
      blobUrlsRef.current[sandhiId] = URL.createObjectURL(blob);
      switchToDownloadedAudioSource(sandhiId, track);

      setDownloadedAudios(prev => {
        const next = new Set(prev);
        next.add(sandhiId);
        return next;
      });
      showToast("Audio downloaded for offline play!");
    } catch (e) {
      console.error("Download failed:", e);
      showToast("Download failed. Please try again.");
    } finally {
      setDownloadingProgress(prev => {
        const next = { ...prev };
        delete next[sandhiId];
        return next;
      });
    }
  };

  const deleteDownloadedAudio = async (sandhiId, track) => {
    try {
      const url = `./audio/${track.audioFile}`;
      const absoluteUrl = new URL(url, window.location.origin).toString();
      const cache = await caches.open(AUDIO_DOWNLOAD_CACHE);
      const deleted = await cache.delete(absoluteUrl);
      if (deleted) {
        if (blobUrlsRef.current[sandhiId]) {
          URL.revokeObjectURL(blobUrlsRef.current[sandhiId]);
          delete blobUrlsRef.current[sandhiId];
        }
        setDownloadedAudios(prev => {
          const next = new Set(prev);
          next.delete(sandhiId);
          return next;
        });
        showToast("Audio deleted from device.");
        
        // Reset audio if playing this deleted track
        if (selectedSandhiId === sandhiId && audioRef.current) {
          stopAndResetAudio();
        }
      }
    } catch (e) {
      console.error("Failed to delete audio:", e);
    }
  };

  // Do not replace src for a seek: Android Chrome resets its media decoder to 0
  // when load() is called during playback. Keep the requested position until
  // metadata is available, then apply it to the existing media element.
  const applyPendingSeek = (audio) => {
    const request = pendingSeekRef.current;
    if (!request || audio.readyState < HTMLMediaElement.HAVE_METADATA) return;

    const duration = Number.isFinite(audio.duration) ? audio.duration : request.target;
    const target = Math.max(0, Math.min(request.target, duration));
    try {
      request.attempts += 1;
      audio.currentTime = target;
    } catch (err) {
      console.error('Seek failed:', err);
    }
  };

  const requestSeek = (audio, targetTime) => {
    if (Math.abs(audio.currentTime - targetTime) < 0.05) {
      pendingSeekRef.current = null;
      return;
    }
    pendingSeekRef.current = { target: targetTime, attempts: 0 };
    applyPendingSeek(audio);
  };

  // Helper to initialize HTML5 Audio cleanly and avoid race conditions (especially on Android)
  const initializeAudio = (track, targetTime = 0, autoPlay = true) => {
    if (!audioRef.current) return;

    const audio = audioRef.current;
    audio.pause();

    const blobUrl = blobUrlsRef.current[selectedSandhiId];
    const source = blobUrl || `./audio/${track.audioFile}`;
    audio.playbackRate = audioSpeed;
    setAudioTime(targetTime);

    // Reload only when selecting a different recording, never for a seek.
    if (audioSourceRef.current !== source) {
      audioSourceRef.current = source;
      audio.src = source;
      audio.load();
    }
    requestSeek(audio, targetTime);

    if (autoPlay) {
      audio.play()
        .then(() => {
          setIsAudioPlaying(true);
        })
        .catch(err => {
          console.error('Audio play failed:', err);
        });
    }
  };

  // A completed download previously updated only the cache and the Blob URL map.
  // The mounted player kept its old network src, so Android still had to seek the
  // stream. Replace that active source immediately with the local Blob instead.
  const switchToDownloadedAudioSource = (sandhiId, track) => {
    const audio = audioRef.current;
    if (
      selectedSandhiId !== sandhiId ||
      !audio ||
      !audio.getAttribute('src') ||
      !blobUrlsRef.current[sandhiId]
    ) return;

    const currentPosition = audio.currentTime;
    const wasPlaying = !audio.paused && !audio.ended;
    initializeAudio(track, currentPosition, wasPlaying);
  };

  const handlePlayPause = () => {
    if (!selectedTrack) return;

    if (!audioRef.current) {
      // No audio yet — initialize from current position with fragment URL
      initializeAudio(selectedTrack, audioTime, true);
    } else {
      if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      } else {
        const audio = audioRef.current;
        if (!audio.getAttribute('src')) {
          initializeAudio(selectedTrack, audioTime, true);
        } else {
          requestSeek(audio, audioTime);
          audio.play().then(() => setIsAudioPlaying(true)).catch(err => {
            console.error('Audio play failed:', err);
          });
        }
      }
    }
  };

  const handleSeek = (e) => {
    const targetTime = parseFloat(e.target.value);
    setAudioTime(targetTime);
    if (!selectedTrack) return;

    if (audioRef.current && audioRef.current.getAttribute('src')) {
      requestSeek(audioRef.current, targetTime);
    } else {
      initializeAudio(selectedTrack, targetTime, isAudioPlaying);
    }
  };

  const handleSpeedIncrease = () => {
    const nextSpeed = Math.min(2.0, parseFloat((audioSpeed + 0.1).toFixed(1)));
    setAudioSpeed(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const handleSpeedDecrease = () => {
    const nextSpeed = Math.max(0.5, parseFloat((audioSpeed - 0.1).toFixed(1)));
    setAudioSpeed(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  // Waits until targetTime is within audio.buffered ranges, then seeks.
  // Retries every 250ms for up to 5s. On Android, currentTime seek is
  // silently ignored when the position isn't buffered yet, so we poll first.
  const _seekWhenBuffered = (audio, targetTime) => {
    const MAX_RETRIES = 20; // 20 × 250ms = 5s max wait
    let retries = 0;

    const attempt = () => {
      // Check if targetTime is inside any buffered range
      let isBuffered = false;
      try {
        for (let i = 0; i < audio.buffered.length; i++) {
          if (audio.buffered.start(i) <= targetTime && targetTime <= audio.buffered.end(i) + 0.5) {
            isBuffered = true;
            break;
          }
        }
      } catch (_) { isBuffered = true; } // If buffered API unavailable, try anyway

      if (isBuffered || retries >= MAX_RETRIES) {
        audio.currentTime = targetTime;
        audio.muted = false;
        setIsAudioPlaying(true);
      } else {
        retries++;
        setTimeout(attempt, 250);
      }
    };

    attempt();
  };

  const handleShlokaClick = (label) => {
    if (!hasAudio || audioTimestamps.length === 0 || !selectedTrack) return;

    const stamp = audioTimestamps.find(t => t.label === label);
    if (!stamp) return;

    const targetTime = stamp.start;

    // Toggle pause if clicking the currently active shloka
    if (audioRef.current && isAudioPlaying && activeShlokaLabel === label) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
      return;
    }

    if (audioRef.current && audioRef.current.getAttribute('src')) {
      const audio = audioRef.current;
      audio.playbackRate = audioSpeed;
      setAudioTime(targetTime);
      requestSeek(audio, targetTime);

      audio.play()
        .then(() => {
          setIsAudioPlaying(true);
        })
        .catch(err => {
          console.error('Playback failed on shloka click:', err);
        });
    } else {
      // No audio yet — initialize with fragment URL (still within user gesture chain)
      initializeAudio(selectedTrack, targetTime, true);
    }
  };

  const handleTrackChange = (trackId) => {
    const track = availableTracks.find(t => t.id === trackId);
    if (!track) return;

    const wasPlaying = isAudioPlaying;
    const currentPosition = audioTime;

    if (audioRef.current) {
      audioRef.current.pause();
    }

    setSelectedTrack(track);

    fetch(`./audio/${track.labelsFile}`)
      .then(res => {
        if (!res.ok) throw new Error('No labels');
        return res.text();
      })
      .then(text => {
        const parsed = parseLabels(text);
        setAudioTimestamps(parsed);
        setHasAudio(true);

        initializeAudio(track, currentPosition, wasPlaying);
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
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }
    audioSourceRef.current = '';
    pendingSeekRef.current = null;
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
    if (viewMode === 'focus' && audioRef.current && isAudioPlaying && audioTimestamps.length > 0) {
      const currentShloka = currentSandhiData.shlokas[focusShlokaIndex];
      if (currentShloka) {
        const stamp = audioTimestamps.find(t => t.label === currentShloka.id);
        if (stamp && audioTime >= stamp.end) {
          audioRef.current.pause();
          setIsAudioPlaying(false);
        }
      }
    }
  }, [audioTime, viewMode, focusShlokaIndex, audioTimestamps, isAudioPlaying, currentSandhiData]);

  // Reset/pause audio on navigating verses or leaving Focus Mode
  useEffect(() => {
    if (viewMode === 'focus' && audioRef.current && isAudioPlaying) {
      audioRef.current.pause();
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
      if (audioRef.current) {
        audioRef.current.pause();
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
    const fadeTimer = setTimeout(() => {
      setFadeSplash(true);
    }, 3000); // Display splash screen for exactly 3 seconds
    
    const removeTimer = setTimeout(() => {
      setShowSplash(false);
    }, 3600); // Wait for the 600ms CSS fade-out transition to complete
    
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
    
    // Reset audio state immediately to prevent layout flashes
    stopAndResetAudio();
    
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
        setFocusShlokaIndex(0); // Reset index for focus mode
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch Sandhi content:', err);
        setCurrentSandhiData({ preface: [], shlokas: [] });
        setErrorLoadingSandhi(true);
        setLoading(false);
      });

    // Check JSON configuration for audio availability
    if (activeSandhi.audioTracks && activeSandhi.audioTracks.length > 0) {
      const defaultTrack = activeSandhi.audioTracks[0];
      setAvailableTracks(activeSandhi.audioTracks);
      setSelectedTrack(defaultTrack);

      fetch(`./audio/${defaultTrack.labelsFile}`)
        .then(res => {
          if (!res.ok) throw new Error('No audio');
          return res.text();
        })
        .then(async text => {
          const parsed = parseLabels(text);
          setAudioTimestamps(parsed);
          setHasAudio(true);
          // Pre-populate blob URL if audio is downloaded (makes seeking instant on Android)
          if (!blobUrlsRef.current[activeSandhi.id]) {
            try {
              const cache = await caches.open(AUDIO_DOWNLOAD_CACHE);
              const url = `./audio/${defaultTrack.audioFile}`;
              const absoluteUrl = new URL(url, window.location.origin).toString();
              const cached = await cache.match(absoluteUrl);
              if (cached) {
                const blob = await cached.blob();
                blobUrlsRef.current[activeSandhi.id] = URL.createObjectURL(blob);
              }
            } catch (_) {}
          }
          // Auto-play immediately if the user selected this sandhi by clicking
          // (pendingAutoPlayRef carries the user gesture intent from the click handler)
          if (pendingAutoPlayRef.current) {
            pendingAutoPlayRef.current = false;
            initializeAudio(defaultTrack, 0, true);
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
        url: window.location.origin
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
    
    const isAlreadyBookmarked = bookmarks.some(
      b => b.sandhiId === targetSandhiId && b.shlokaId === shloka.id
    );
    
    let updatedBookmarks;
    if (isAlreadyBookmarked) {
      updatedBookmarks = bookmarks.filter(
        b => !(b.sandhiId === targetSandhiId && b.shlokaId === shloka.id)
      );
      showToast(t.toastBookmarkRemoved);
    } else {
      const newBookmark = {
        sandhiId: targetSandhiId,
        sandhiTitle: sandhiTitle,
        shlokaId: shloka.id,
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
  const sandhiTitleSecondary = activeSandhi ? `${activeSandhi.id}. ${language === 'en' ? activeSandhi.titles.kn : activeSandhi.titles.en}` : '';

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

              {currentSandhiData.preface.length > 0 && (viewMode !== 'focus' || focusShlokaIndex === 0) && (
                <div className={`preface-no-card shloka-active-block ${activeShlokaLabel === 0 ? 'active-highlight' : ''}`} data-label="0">
                  <div className="preface-label-badge">{t.preface}</div>
                  <div className="shloka-lines clickable-audio-shloka" onClick={() => handleShlokaClick(0)}>
                    {currentSandhiData.preface.map((line, idx) => (
                      <div key={idx} className="shloka-line">{line}</div>
                    ))}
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
                              return (
                                <div key={lIdx} className="shloka-line">
                                  {line}
                                  {isLastLine && (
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
                {downloadedAudios.has(selectedSandhiId) && <span title="Offline playback active (cached)" style={{ marginRight: '4px', cursor: 'help' }}>💾</span>}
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
              
              {selectedTrack && (
                <div className="audio-download-container" style={{ display: 'inline-flex', alignItems: 'center', marginLeft: '8px' }}>
                  {downloadingProgress[selectedSandhiId] !== undefined ? (
                    <span className="audio-download-progress" style={{ fontSize: '0.85rem', color: 'var(--gold)' }} title="Downloading...">
                      ⏳ {downloadingProgress[selectedSandhiId]}%
                    </span>
                  ) : downloadedAudios.has(selectedSandhiId) ? (
                    <button 
                      className="audio-control-btn delete-download-btn"
                      onClick={() => deleteDownloadedAudio(selectedSandhiId, selectedTrack)}
                      title={t.deleteAudio}
                      style={{ color: 'var(--red)', background: 'none', border: 'none', fontSize: '1.2rem', padding: '4px' }}
                    >
                      🗑️
                    </button>
                  ) : (
                    <button 
                      className="audio-control-btn download-btn"
                      onClick={() => downloadAudio(selectedSandhiId, selectedTrack)}
                      title={t.downloadAudio}
                      style={{ color: 'var(--gold)', background: 'none', border: 'none', fontSize: '1.2rem', padding: '4px' }}
                    >
                      📥
                    </button>
                  )}
                </div>
              )}
              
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
        </div>
      )}

      {/* Hidden DOM Audio Element */}
      <audio 
        ref={audioRef}
        preload="auto"
        onTimeUpdate={(e) => setAudioTime(e.target.currentTime)}
        onLoadedMetadata={(e) => {
          setAudioDuration(e.target.duration);
          applyPendingSeek(e.target);
        }}
        onCanPlay={(e) => applyPendingSeek(e.target)}
        onSeeked={(e) => {
          const request = pendingSeekRef.current;
          if (!request) return;

          // A few Android devices acknowledge seeked before the hardware decoder
          // has landed on the requested sample. Retry a bounded number of times.
          if (Math.abs(e.target.currentTime - request.target) > 0.25 && request.attempts < 3) {
            window.setTimeout(() => applyPendingSeek(e.target), 50);
          } else {
            pendingSeekRef.current = null;
          }
        }}
        onEnded={() => {
          setIsAudioPlaying(false);
          setActiveShlokaLabel(null);
        }}
        style={{ display: 'none' }}
      />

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
            <img src="./icons/icon-512.png" alt="HKS Logo" className="splash-logo" />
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
