const fs = require('fs');

const filePath = 'c:\\Users\\rahul\\OneDrive\\Desktop\\Netflix clone\\home.html';
let content = fs.readFileSync(filePath, 'utf8');

// Broad regex to find each poster card block
// We want to capture the data-title, data-slug, data-preview, and the ph-info block.
const cardRegex = /<div class="poster-card"([^>]+)data-preview="([^"]+)"[^>]*>([\s\S]*?)<div class="ph-info">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g;

content = content.replace(cardRegex, (match, p1, p2, p3, p4) => {
    const attrs = p1;
    const previewUrl = p2;
    const infoContent = p4;
    
    // Clean up attributes (remove data-img if present)
    const cleanedAttrs = attrs.replace(/data-img="[^"]*"/, '').trim();

    return `<div class="poster-card" ${cleanedAttrs} data-preview="${previewUrl}">
                    <video class="poster-video-thumb" muted preload="metadata" playsinline src="${previewUrl}"></video>
                    <div class="poster-hover">
                        <video class="ph-video" muted loop playsinline src="${previewUrl}"></video>
                        <div class="ph-info">
                            ${infoContent}
                        </div>
                    </div>
                </div>`;
});

fs.writeFileSync(filePath, content);
console.log('Successfully overhauled home.html posters');
