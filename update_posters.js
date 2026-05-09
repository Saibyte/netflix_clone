const fs = require('fs');
const path = require('path');

const filePath = 'c:\\Users\\rahul\\OneDrive\\Desktop\\Netflix clone\\home.html';
let content = fs.readFileSync(filePath, 'utf8');

// Regex to find the poster cards and replace them
// Matches: <div class="poster-card" ... data-img="..." data-preview="..."> ... <img> ... <div class="ph-img" ...> ... <video class="ph-video" ...>
const posterRegex = /<div class="poster-card"([^>]+)data-img="[^"]+"([^>]+)data-preview="([^"]+)"[^>]*>\s*<img[^>]*>\s*<div class="poster-hover">\s*<div class="ph-img"[^>]*><\/div>\s*<video class="ph-video"([^>]*)><\/video>/g;

content = content.replace(posterRegex, (match, p1, p2, p3, p4) => {
    const videoUrl = p3;
    return `<div class="poster-card"${p1}${p2}data-preview="${videoUrl}">
                    <video class="poster-video-thumb" muted preload="metadata" playsinline src="${videoUrl}"></video>
                    <div class="poster-hover">
                        <video class="ph-video" muted loop playsinline src="${videoUrl}"></video>`;
});

fs.writeFileSync(filePath, content);
console.log('Successfully updated home.html posters');
