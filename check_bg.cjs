const https = require('https'); https.get('https://www.comprag.ru/img/contbgtop.jpg', (res) => { console.log(res.headers['content-length']); });
