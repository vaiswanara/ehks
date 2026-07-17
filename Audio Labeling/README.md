# e-HKS Automatic Audio Labeler

This script automates the creation of Audacity-compatible labels for shloka audio files using FFmpeg's `silencedetect` filter. Since the audio files are vocal-only recordings with silence gaps between each verse, the script detects these pauses to calculate timestamps.

## Prerequisites
- **Python 3.x**
- **FFmpeg** installed and added to the system PATH.

## How to Run

1. **Double-click `run.bat`** (on Windows) or run the following command in your terminal:
   ```bash
   python labeler.py
   ```
2. **Provide Audio Path**: Drag and drop your audio file (e.g. `.m4a`, `.mp3`) or type its path and press Enter.
3. **Provide Sandhi Number**: Type the Sandhi/chapter number (e.g. `1`) to automatically cross-verify the detected timestamps with the verse count from the project markdown files (looks inside `public/data/te/` and `public/data/kn/`).
4. **Choose Action**:
   - Save the default labels.
   - Use **Auto-filter** to drop short, internal verse silences if more silences are detected than expected.
   - **Tweak parameters** (noise/duration/offset) to retry detection.

## Detection Parameters

If the default detection count does not match the expected count, you can change the parameters in the script's interactive mode:

- **Noise Threshold** (Default: `-30dB`):
  - Any audio quieter than this threshold is treated as silence.
  - If breathing/hum is being picked up, try lowering it to `-35dB` or `-40dB`.
  - If a silence isn't detected because the audio didn't fall low enough, try raising it to `-25dB`.
- **Silence Duration** (Default: `0.8` seconds):
  - The minimum length of time the audio must remain quiet to count as a silence.
  - If you're getting extra labels for short pauses inside a verse, try increasing it (e.g., `1.0` or `1.2` seconds).
- **Pre-roll Offset** (Default: `-0.3` seconds):
  - Subtracted from the end of the detected silence.
  - This ensures the label is placed slightly *before* the vocals actually start, giving a smooth highlight experience in the application.

## How to Deploy the Labels
The generated text file will be saved in `Audio Labeling/output/`.
To deploy it:
1. Go to `public/audio/` in the project.
2. If it doesn't exist, create a folder for the Sandhi (e.g., `public/audio/1/`).
3. Move the generated `.txt` file into that folder, renaming it to match the Sandhi number (e.g., `1.txt`).
