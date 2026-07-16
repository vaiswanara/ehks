import * as jimpModule from 'jimp';

// Resolve Jimp reference dynamically
const Jimp = jimpModule.Jimp || jimpModule.default || jimpModule;

async function resize() {
  console.log('Reading logo.png...');
  const image = await Jimp.read('logo.png');
  
  const width = image.bitmap.width;
  const height = image.bitmap.height;
  const size = Math.min(width, height);
  const x = Math.floor((width - size) / 2);
  const y = Math.floor((height - size) / 2);
  
  console.log(`Original Dimensions: ${width}x${height}`);
  console.log(`Cropping square of ${size}x${size} from center (${x}, ${y})`);

  let cropped;
  try {
    // Try v0.x crop API
    cropped = image.clone().crop(x, y, size, size);
  } catch (e) {
    // Fallback to v1.x crop API
    cropped = image.clone().crop({ x, y, w: size, h: size });
  }

  const resizeImage = async (img, targetSize, path) => {
    let resized;
    try {
      // Try v0.x API
      resized = img.clone().resize(targetSize, targetSize);
    } catch (e) {
      // Fallback to v1.x API
      resized = img.clone().resize({ w: targetSize, h: targetSize });
    }
    
    try {
      // Try v0.x writeAsync API
      await resized.writeAsync(path);
    } catch (e) {
      // Fallback to v1.x write API
      await resized.write(path);
    }
  };

  console.log('Resizing to 192x192...');
  await resizeImage(cropped, 192, 'public/icons/icon-192.png');
  
  console.log('Resizing to 512x512...');
  await resizeImage(cropped, 512, 'public/icons/icon-512.png');
  
  console.log('Resizing to 96x96 for general icon...');
  await resizeImage(cropped, 96, 'public/icons/icon.png');
  
  console.log('All icons cropped and resized successfully!');
}

resize().catch(console.error);
