commands ivvu(including force push)
7:18 PM
మిత్రమా, నేను నీ మార్పులను విజయవంతంగా origin/main కి పుష్ చేసాను.

భవిష్యత్తులో నువ్వు స్వయంగా మార్పులను కమిట్ చేసి పుష్ చేయడానికి ఉపయోగపడే కమాండ్స్ కింద ఇస్తున్నాను:

1. మార్పులను చెక్ చేయడానికి (Check changes)
నువ్వు ఏయే ఫైల్స్ మార్చావో చూసుకోవడానికి:

bash
git status
2. మార్పులను స్టేజ్ చేయడానికి (Stage changes)
నువ్వు పుష్ చేయాలనుకుంటున్న నిర్దిష్ట ఫైళ్లను యాడ్ చేయడానికి:

bash
git add src/App.jsx
లేదా మారిన ఫైళ్లన్నింటినీ ఒకేసారి యాడ్ చేయడానికి:

bash
git add .
3. కట్టుబాట్లను సేవ్ చేయడానికి (Commit changes)
నువ్వు చేసిన మార్పుల గురించి ఒక వివరణాత్మక సందేశంతో కమిట్ చేయడానికి:

bash
git commit -m "Fix shloka click audio timestamp resetting to 0"
4. సాధారణంగా పుష్ చేయడానికి (Normal Push)
మార్పులను రిమోట్ రిపోజిటరీకి పంపడానికి (ఇక్కడ main అనేది బ్రాంచ్ పేరు):

bash
git push origin main
5. బరిబలాత్కారంగా పుష్ చేయడానికి (Force Push ⚠️)
రిమోట్ సర్వర్‌లో ఉన్న మార్పులను పూర్తిగా ఓవర్‌రైట్ చేస్తూ బలవంతంగా పుష్ చేయడానికి (దీన్ని జాగ్రత్తగా వాడాలి):

bash
git push origin main --force
లేదా క్లుప్తంగా:

bash
git push origin main -f
(గమనిక: ఒకవేళ నువ్వు వేరే బ్రాంచ్‌లో ఉంటే main స్థానంలో ఆ బ్రాంచ్ పేరును వాడాలి, ఉదాహరణకు git push origin my-feature-branch)


VITE_APP_TITLE_EN="Bhagavad Gita"
VITE_APP_TITLE_TE="భగవద్గీత"
VITE_APP_SHORT_TITLE="BG"
VITE_APP_FULL_SHORT_TITLE="e-BG"

VITE_APP_CHAPTERS_LABEL_TE="అధ్యాయాలు"
VITE_APP_CHAPTER_SINGLE_TE="అధ్యాయం"
VITE_APP_VERSE_SINGLE_TE="శ్లోకం"
VITE_APP_VERSE_PLURAL_TE="శ్లోకాలు"
