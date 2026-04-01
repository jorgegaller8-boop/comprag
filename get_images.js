const https = require('https');
https.get('https://comprag.ru/', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const matches = data.match(/<img[^>]+src=["']([^"']+)["']/g);
    if (matches) {
      console.log(matches.map(m => m.match(/src=["']([^"']+)["']/)[1]));
    } else {
      console.log('No images found');
    }
  });
});
