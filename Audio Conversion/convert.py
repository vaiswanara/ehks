import os
import subprocess

def check_ffmpeg():
    try:
        subprocess.run(["ffmpeg", "-version"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return True
    except FileNotFoundError:
        return False

def format_size(bytes_size):
    for unit in ['B', 'KB', 'MB', 'GB']:
        if bytes_size < 1024:
            return f"{bytes_size:.2f} {unit}"
        bytes_size /= 1024
    return f"{bytes_size:.2f} TB"

def main():
    print("=" * 60)
    print("           e-HKS Audio Converter & Optimizer           ")
    print("=" * 60)

    if not check_ffmpeg():
        print("[ERROR] FFmpeg not found on your system!")
        print("Please ensure FFmpeg is installed and added to your system PATH.")
        input("\nPress Enter to exit...")
        return

    # Directories
    base_dir = os.path.dirname(os.path.abspath(__file__))
    input_dir = os.path.join(base_dir, "input")
    output_dir = os.path.join(base_dir, "output")

    os.makedirs(input_dir, exist_ok=True)
    os.makedirs(output_dir, exist_ok=True)

    # Scan for audio files
    valid_extensions = ('.m4a', '.mp3', '.wav', '.wma', '.ogg')
    files = [f for f in os.listdir(input_dir) if f.lower().endswith(valid_extensions)]

    if not files:
        print(f"\n[INFO] 'input' folder is empty!")
        print(f"Please place the audio files you want to convert in: \n{input_dir}")
        print("\nSupported formats: .m4a, .mp3, .wav, .wma, .ogg")
        input("\nAfter placing files, press Enter to exit (then run the script again)...")
        return

    print(f"\nFound {len(files)} file(s) in 'input' folder.")
    
    # Selection of bitrate
    print("\nSelect target bitrate for compression:")
    print("1. 48 kbps (Recommended - Excellent quality, ~50% size reduction)")
    print("2. 32 kbps (Maximum Compression - Good quality, ~67% size reduction)")
    choice = input("Enter choice (1 or 2, default is 1): ").strip()
    
    bitrate = "48k"
    if choice == "2":
        bitrate = "32k"

    print(f"\nStarting conversion (Target: {bitrate} Mono, 32kHz, Faststart)...")
    print("-" * 60)

    for i, filename in enumerate(files, 1):
        input_path = os.path.join(input_dir, filename)
        
        # Keep .m4a extension for the output
        base_name, _ = os.path.splitext(filename)
        output_filename = f"{base_name}.m4a"
        output_path = os.path.join(output_dir, output_filename)

        print(f"[{i}/{len(files)}] Processing: {filename}...")

        # FFmpeg command
        cmd = [
            "ffmpeg", "-y", "-i", input_path,
            "-c:a", "aac",
            "-b:a", bitrate,
            "-ac", "1",
            "-ar", "32000",
            "-movflags", "+faststart",
            output_path
        ]

        try:
            # Run conversion
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
            
            # Show stats
            orig_size = os.path.getsize(input_path)
            new_size = os.path.getsize(output_path)
            saving = ((orig_size - new_size) / orig_size) * 100

            print(f"  -> Done! {format_size(orig_size)} -> {format_size(new_size)} (Saved: {saving:.1f}%)")
        except subprocess.CalledProcessError as e:
            print(f"  -> [ERROR] Failed to convert {filename}!")
            print(f"  Details: {e}")

    print("-" * 60)
    print("Conversion completed successfully!")
    print(f"Optimized files are saved in: \n{output_dir}")
    print("\nYou can now copy these files to your 'public/audio/' subfolders.")
    input("\nPress Enter to close...")

if __name__ == "__main__":
    main()
