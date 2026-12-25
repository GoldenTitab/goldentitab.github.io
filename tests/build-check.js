'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = process.cwd();
const requiredFiles = [
    'index.html',
    'experience.html',
    'world.html',
    '404.html',
    'style.css',
    'fun.css',
    'content.js',
    'data.js',
    'pages.js',
    'app.js',
    'fun.js',
    'extra.js',
    'manifest.webmanifest',
    'robots.txt',
    'sitemap.xml',
    'audio/theme.mp3',
    'fonts/vazir.woff2',
    'images/hero-poster.webp',
    'images/psst-poster.webp',
    'koi/index.html',
    'koi/pond.js',
    'koi/data.json',
    'koi/sprite.json',
    'auroralist/reset.html',
    'auroralist/verify.html'
];

let missing = 0;
for (const file of requiredFiles) {
    if (!fs.existsSync(path.join(root, file))) {
        console.error('MISSING required static file:', file);
        missing++;
    }
}
if (missing > 0) {
    process.exit(1);
}

JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(root, 'koi/data.json'), 'utf8'));
JSON.parse(fs.readFileSync(path.join(root, 'koi/sprite.json'), 'utf8'));

execSync('npm run lint:js && npm run lint:css && npm run lint:html && npm run test:i18n && node tests/links.js', {
    stdio: 'inherit'
});

console.log('Static GitHub Pages production check passed.');
