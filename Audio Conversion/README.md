# Audio Conversion & Optimization / ఆడియో కన్వర్షన్ గైడ్

This folder contains the utility to compress and optimize audio files for the e-HKS application.
ఈ ఫోల్డర్‌లో e-HKS యాప్ కోసం ఆడియో ఫైళ్లను కంప్రెస్ మరియు ఆప్టిమైజ్ చేసే టూల్స్ ఉన్నాయి.

---

## How to use / ఎలా ఉపయోగించాలి:

### Step 1 / మొదటి అడుగు:
Create a folder named `input` inside this `Audio Conversion` directory, or run the script once for it to be created automatically.
ఈ `Audio Conversion` ఫోల్డర్ లోపల `input` అనే పేరుతో ఒక ఫోల్డర్ సృష్టించండి (లేదా స్క్రిప్ట్‌ను ఒకసారి రన్ చేస్తే అది ఆటోమేటిక్‌గా క్రియేట్ అవుతుంది).

### Step 2 / రెండవ అడుగు:
Place all your raw or large audio files (`.m4a`, `.mp3`, `.wav`) that you want to optimize inside the new `input` folder.
మీరు ఆప్టిమైజ్ చేయాలనుకుంటున్న పెద్ద సైజు ఆడియో ఫైళ్లను (`.m4a`, `.mp3`, `.wav` మొదలైనవి) ఆ `input` ఫోల్డర్ లోపల వేయండి.

### Step 3 / మూడవ అడుగు:
Double-click on the `convert.bat` file to run the script.
`convert.bat` ఫైల్‌పై డబుల్ క్లిక్ చేసి రన్ చేయండి.

### Step 4 / నాల్గవ అడుగు:
Select your preferred target bitrate:
* Press `1` for **48 kbps** (Recommended - great balance of quality and size).
* Press `2` for **32 kbps** (Maximum compression/smaller size).

మీకు కావలసిన బిట్‌రేట్‌ను ఎంచుకోండి:
* **48 kbps** కోసం `1` నొక్కండి (సలహా ఇస్తున్నది - మంచి క్వాలిటీ మరియు సగం సైజు తగ్గుతుంది).
* **32 kbps** కోసం `2` నొక్కండి (గరిష్టంగా సైజు తగ్గుతుంది).

### Step 5 / ఐదవ అడుగు:
Once the script completes, you will find the optimized, web-ready `.m4a` files inside the newly created `output` folder.
కన్వర్షన్ పూర్తయిన తర్వాత, ఆప్టిమైజ్ చేయబడిన మరియు వెబ్-రెడీగా ఉన్న `.m4a` ఆడియో ఫైళ్లు `output` ఫోల్డర్ లోపల లభిస్తాయి.

### Step 6 / ఆరవ అడుగు:
Copy these optimized files from the `output` folder and paste/replace them in your project's `public/audio/<chapter_number>/` directory (e.g., `public/audio/1/`).
ఈ `output` ఫోల్డర్ నుండి ఫైళ్లను కాపీ చేసి మీ ప్రాజెక్ట్ యొక్క `public/audio/<chapter_number>/` (ఉదాహరణకు: `public/audio/1/`) ఫోల్డర్‌లో వేసి రీప్లేస్ చేయండి.

---

## Technical Details / సాంకేతిక వివరాలు:
This script uses **FFmpeg** to:
1. Downmix the audio to **mono** (speech optimized).
2. Set sample rate to **32,000 Hz**.
3. Move the **`moov` atom** to the start of the file (`-movflags +faststart`) so that browsers can seek and play immediately without downloading the entire file first.

ఈ స్క్రిప్ట్ **FFmpeg** ఉపయోగించి:
1. ఆడియోను **మోనో (Mono)** ఛానెల్‌గా మారుస్తుంది.
2. శాంపిల్ రేట్‌ను **32,000 Hz** కి సెట్ చేస్తుంది.
3. ఆడియో **`moov` atom** ను ఫైల్ ప్రారంభానికి తరలిస్తుంది (`-movflags +faststart`). దీనివల్ల ఆడియో మొత్తం డౌన్‌లోడ్ కాకుండానే బ్రౌజర్‌లో వెంటనే ప్లే మరియు సీక్ అవుతుంది.


### 2. ఆడియో ఫైల్ సైజ్ (4.64 MB) సరిపోతుందా?

**6 నిమిషాల 23 సెకన్ల** నిడివి గల ఆడియో ఫైల్‌కు **4.64 MB** సైజ్ కొంచెం ఎక్కువే. మొబైల్ డేటా లేదా తక్కువ ఇంటర్నెట్ స్పీడ్ ఉన్న యూజర్లకు ఇది లోడ్ కావడానికి సమయం తీసుకుంటుంది.

- ప్రస్తుతం మీ ఆడియో ఫైల్ **101 kbps** బిట్‌రేట్ (Quality 98) తో ఉంది.
- ఇది కేవలం ఒకే వాయిస్ (mono chanting/speech) రికార్డింగ్ కాబట్టి, బిట్‌రేట్ తగ్గించినా ఆడియో క్వాలిటీలో ఏ మార్పూ తెలియదు. స్పష్టంగా వినిపిస్తుంది.

వివిధ బిట్‌రేట్లతో ఫైల్ సైజ్ ఎంత తగ్గుతుందో చూడండి:

|బిట్‌రేట్ (Mono)|అంచనా వేసిన సైజ్|సైజ్ ఎంత తగ్గుతుంది|ఆడియో క్వాలిటీ|
|---|---|---|---|
|**101 kbps** (ప్రస్తుతం)|**4.64 MB**|—|హై క్వాలిటీ (Standard)|
|**48 kbps**|**2.29 MB**|**~50% తగ్గుతుంది**|చాలా స్పష్టంగా, అద్భుతంగా ఉంటుంది|
|**32 kbps**|**1.53 MB**|**~67% తగ్గుతుంది**|స్పష్టంగా, వినడానికి బాగుంటుంది|

#### నా సలహా (Recommendation):

ఫైల్ సైజ్ సగానికి తగ్గి, త్వరగా లోడ్ అవ్వడానికి ఆడియో ఫైళ్లను **48 kbps** (లేదా మరింత తక్కువ సైజ్ కావాలంటే **32 kbps**) కి కంప్రెస్ చేయండి.

---

### 3. ఆడియో ఫైళ్లను ఎలా కంప్రెస్/ఆప్టిమైజ్ చేయాలి?

ఆడియోను కంప్రెస్ చేసేటప్పుడు రెండు పద్ధతులు పాటించాలి:

1. **బిట్‌రేట్ తగ్గించడం** (ఉదాహరణకు 48k లేదా 32k కి).
2. **`moov` atom ని ఫైల్ ప్రారంభంలో ఉంచడం (Faststart / Web-Optimization):** సాధారణంగా కన్వర్ట్ చేసినప్పుడు ఆడియో ఇండెక్స్ డేటా ఫైల్ చివరన ఉంటుంది. దీనివల్ల బ్రౌజర్ మొత్తం ఫైల్ డౌన్‌లోడ్ అయ్యే వరకు ప్లే లేదా సీక్ చేయలేదు. `faststart` ఆప్షన్ వాడితే ఆడియో వెంటనే ప్లే అవుతుంది, బఫరింగ్ సమస్య ఉండదు.

#### FFmpeg ఉపయోగించి కన్వర్ట్ చేసే కమాండ్స్:

మీరు మీ కంప్యూటర్ లో FFmpeg ని ఉపయోగించి కింది విధంగా కన్వర్ట్ చేసుకోవచ్చు:

- **48 kbps Mono కి (సలహా ఇస్తున్నది - Recommended):**
    
    bash
    
    ffmpeg -i 1_female.m4a -c:a aac -b:a 48k -ac 1 -ar 32000 -movflags +faststart 1_female_optimized.m4a
    
    ffmpeg -i 1_male.m4a -c:a aac -b:a 48k -ac 1 -ar 32000 -movflags +faststart 1_male_optimized.m4a
    
- **32 kbps Mono కి (ఎక్కువ కంప్రెషన్ కోసం):**
    
    bash
    
    ffmpeg -i 1_female.m4a -c:a aac -b:a 32k -ac 1 -ar 32000 -movflags +faststart 1_female_optimized.m4a
    
    ffmpeg -i 1_male.m4a -c:a aac -b:a 32k -ac 1 -ar 32000 -movflags +faststart 1_male_optimized.m4a
    

ఈ విధంగా కన్వర్ట్ చేసిన ఫైళ్లను `public/audio/1/` ఫోల్డర్‌లో రీప్లేస్ చేయండి. దీనివల్ల లోడింగ్ సమస్య తగ్గి, ఆడియో చాలా వేగంగా ప్లే అవుతుంది.
