import os
import sys
import subprocess
import re

def check_ffmpeg():
    try:
        subprocess.run(["ffmpeg", "-version"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return True
    except FileNotFoundError:
        return False

def count_expected_labels(md_path):
    if not os.path.exists(md_path):
        return None
    try:
        with open(md_path, 'r', encoding='utf-8') as f:
            content = f.read().strip()
    except Exception as e:
        print(f"[Warning] Failed to read markdown file: {e}")
        return None
    
    # Normalize line endings
    clean_text = content.replace('\r\n', '\n').strip()
    blocks = [b.strip() for b in clean_text.split('\n\n') if b.strip()]
    if not blocks:
        return 0
        
    shloka_num_regex = re.compile(r'\|\|\s*\d+\s*\|\|\s*$')
    has_preface = not shloka_num_regex.search(blocks[0])
    
    shloka_count = 0
    for block in blocks:
        if shloka_num_regex.search(block):
            shloka_count += 1
            
    expected = shloka_count
    if has_preface:
        expected += 1
    return expected

def run_silence_detect(audio_path, noise="-30dB", duration=0.8):
    cmd = [
        "ffmpeg", "-y", "-i", audio_path,
        "-filter_complex", f"silencedetect=noise={noise}:d={duration}",
        "-f", "null", "-"
    ]
    
    print(f"\nRunning silence detection with noise={noise}, duration={duration}s...")
    result = subprocess.run(cmd, stderr=subprocess.PIPE, text=True, encoding="utf-8", errors="replace")
    
    lines = result.stderr.splitlines()
    silences = []
    
    current_start = None
    
    for line in lines:
        if "silence_start" in line:
            parts = line.split("silence_start:")
            if len(parts) > 1:
                try:
                    current_start = float(parts[1].split()[0].strip())
                except ValueError:
                    pass
        elif "silence_end" in line:
            parts = line.split("silence_end:")
            if len(parts) > 1:
                try:
                    end_time = float(parts[1].split("|")[0].strip())
                    duration_val = float(parts[1].split("silence_duration:")[1].strip())
                    start_time = current_start if current_start is not None else (end_time - duration_val)
                    silences.append({
                        "start": start_time,
                        "end": end_time,
                        "duration": duration_val
                    })
                    current_start = None
                except (ValueError, IndexError):
                    pass
                    
    return silences

def generate_labels(silences, offset=-0.3):
    """
    Generate Audacity-compatible labels from the detected silences.
    Each silence end marks the beginning of the next vocal segment (verse).
    """
    labels = []
    for idx, silence in enumerate(silences):
        # We place the label at silence_end + offset.
        # Ensure it doesn't go below 0.
        timestamp = max(0.0, silence["end"] + offset)
        labels.append({
            "start": timestamp,
            "end": timestamp,
            "index": idx
        })
    return labels

def write_tsv(labels, output_path):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        for lbl in labels:
            f.write(f"{lbl['start']:.6f}\t{lbl['end']:.6f}\t{lbl['index']}\n")

def find_project_root():
    # Move up from labeler.py inside "Audio Labeling" to project root
    current = os.path.dirname(os.path.abspath(__file__))
    # Check if package.json exists in parent directory
    parent = os.path.dirname(current)
    if os.path.exists(os.path.join(parent, "package.json")):
        return parent
    return parent

def main():
    print("=" * 60)
    print("            e-HKS Automatic Audio Labeler            ")
    print("=" * 60)
    
    if not check_ffmpeg():
        print("[ERROR] FFmpeg not found on your system!")
        print("Please ensure FFmpeg is installed and added to your system PATH.")
        input("\nPress Enter to exit...")
        return
        
    project_root = find_project_root()
    
    # 1. Select audio file
    print("\nPlease enter the path to the audio file (.m4a, .mp3, .wav, etc.)")
    print("Tip: You can drag and drop the audio file here.")
    audio_input = input("Audio Path: ").strip().strip('"').strip("'")
    
    if not audio_input:
        print("[ERROR] No file path provided.")
        input("\nPress Enter to exit...")
        return
        
    if not os.path.exists(audio_input):
        print(f"[ERROR] File not found: {audio_input}")
        input("\nPress Enter to exit...")
        return
        
    # 2. Get Sandhi info for verification
    sandhi_num = input("\nEnter Sandhi/Chapter number for validation (e.g. 1) [Leave blank to skip]: ").strip()
    expected_count = None
    md_path = None
    
    if sandhi_num:
        # Look for markdown file in public/data/te/ or check other languages
        te_md = os.path.join(project_root, "public", "data", "te", f"{sandhi_num}.md")
        kn_md = os.path.join(project_root, "public", "data", "kn", f"{sandhi_num}.md")
        
        if os.path.exists(te_md):
            md_path = te_md
        elif os.path.exists(kn_md):
            md_path = kn_md
            
        if md_path:
            expected_count = count_expected_labels(md_path)
            if expected_count is not None:
                print(f"[INFO] Found markdown file: {os.path.basename(md_path)}")
                print(f"[INFO] Expected verses (including preface): {expected_count}")
            else:
                print("[Warning] Could not parse the expected number of verses from markdown.")
        else:
            print(f"[Warning] Could not find markdown file for Sandhi {sandhi_num} in public/data/te/ or kn/")

    # 3. Detection Loop (allows tweaking parameters)
    noise = "-30dB"
    duration = 0.8
    offset = -0.3
    
    while True:
        silences = run_silence_detect(audio_input, noise, duration)
        detected_count = len(silences)
        
        print("-" * 60)
        print(f"Detection Results:")
        print(f"- Detected Silences: {detected_count}")
        if expected_count is not None:
            print(f"- Expected Labels:   {expected_count}")
            
        print("\nDetected Gaps (Silence regions):")
        for i, s in enumerate(silences):
            print(f"  Gap {i:02d}: Start={s['start']:6.2f}s, End={s['end']:6.2f}s, Duration={s['duration']:4.2f}s")
            
        # Check validation
        if expected_count is not None:
            if detected_count == expected_count:
                print("\n[SUCCESS] Detected count MATCHES expected count perfectly!")
            elif detected_count > expected_count:
                print(f"\n[WARNING] Detected {detected_count} silences, but expected {expected_count} (Too many silences).")
                print("Suggestions:")
                print("  - Raise the silence duration threshold (e.g. increase to 1.0 or 1.2s) to ignore short pauses.")
                print("  - Lower the noise threshold (e.g. change to -35dB or -40dB) if background noise is low.")
            else:
                print(f"\n[WARNING] Detected {detected_count} silences, but expected {expected_count} (Too few silences).")
                print("Suggestions:")
                print("  - Lower the silence duration threshold (e.g. decrease to 0.6s or 0.5s).")
                print("  - Raise the noise threshold (e.g. change to -25dB) if silence parts have breathing or noise.")
                
        print("\nChoose an action:")
        print("1. Save labels to file and exit")
        if expected_count is not None and detected_count > expected_count:
            print(f"2. Auto-filter: Keep only the {expected_count} longest silences (removes internal verse pauses)")
        else:
            print("2. [Auto-filter disabled - count not higher than expected]")
        print("3. Tweak parameters (noise threshold, duration threshold, offset)")
        print("4. Exit without saving")
        
        choice = input("\nEnter choice (1, 2, 3 or 4): ").strip()
        
        if choice == "1":
            break
        elif choice == "2" and expected_count is not None and detected_count > expected_count:
            # Sort by duration descending and take the top N expected_count, then sort them by start time
            print(f"\nFiltering the top {expected_count} longest silences...")
            sorted_by_duration = sorted(silences, key=lambda x: x["duration"], reverse=True)
            kept_silences = sorted_by_duration[:expected_count]
            # Re-sort by start time
            silences = sorted(kept_silences, key=lambda x: x["start"])
            detected_count = len(silences)
            print(f"Kept {detected_count} silences.")
            break
        elif choice == "3":
            print("\nEnter new values (press Enter to keep current):")
            new_noise = input(f"Noise threshold (current={noise}): ").strip()
            if new_noise:
                noise = new_noise
            new_duration = input(f"Silence duration (seconds, current={duration}): ").strip()
            if new_duration:
                try:
                    duration = float(new_duration)
                except ValueError:
                    print("[ERROR] Invalid duration, keeping previous.")
            new_offset = input(f"Pre-roll offset (seconds, current={offset}): ").strip()
            if new_offset:
                try:
                    offset = float(new_offset)
                except ValueError:
                    print("[ERROR] Invalid offset, keeping previous.")
        elif choice == "4":
            print("Exiting...")
            return
        else:
            print("[ERROR] Invalid choice. Please select from the menu.")
            
    # 4. Generate & Save TSV labels
    labels = generate_labels(silences, offset)
    
    # Save target path setup
    base_name = os.path.splitext(os.path.basename(audio_input))[0]
    default_out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "output")
    default_out_path = os.path.join(default_out_dir, f"{base_name}.txt")
    
    print(f"\nDefault output file path: \n{default_out_path}")
    custom_path = input("Enter output file path (press Enter to use default): ").strip().strip('"').strip("'")
    
    output_path = custom_path if custom_path else default_out_path
    
    try:
        write_tsv(labels, output_path)
        print("-" * 60)
        print(f"[SUCCESS] Label file successfully written to: \n{output_path}")
        print("-" * 60)
        print("\nHow to deploy:")
        if sandhi_num:
            print(f"1. Create directory: public/audio/{sandhi_num}/ (if not exists)")
            print(f"2. Copy the generated file there and rename it to: {sandhi_num}.txt")
        else:
            print("1. Locate your target Sandhi folder in public/audio/ (e.g. public/audio/1/)")
            print("2. Copy the generated file there and name it to match the Sandhi number (e.g. 1.txt)")
    except Exception as e:
        print(f"[ERROR] Failed to write labels file: {e}")
        
    input("\nPress Enter to close...")

if __name__ == "__main__":
    main()
