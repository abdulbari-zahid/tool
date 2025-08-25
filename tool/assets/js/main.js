// Tools data structure
const tools = [
    // Image Tools (1-10)
    { id: 1, name: 'Image to PNG Converter', category: 'image', icon: 'fa-image', link: 'tools/image-to-png.html' },
    { id: 2, name: 'Image to JPG Converter', category: 'image', icon: 'fa-image', link: 'tools/image-to-jpg.html' },
    { id: 3, name: 'Image Resizer', category: 'image', icon: 'fa-expand', link: 'tools/image-resizer.html' },
    { id: 4, name: 'Image Compressor', category: 'image', icon: 'fa-compress', link: 'tools/image-compressor.html' },
    { id: 5, name: 'Image Cropper', category: 'image', icon: 'fa-crop', link: 'tools/image-cropper.html' },
    { id: 6, name: 'Convert Image to Base64', category: 'image', icon: 'fa-code', link: 'tools/image-to-base64.html' },
    { id: 7, name: 'Convert WebP to PNG', category: 'image', icon: 'fa-exchange-alt', link: 'tools/webp-to-png.html' },
    { id: 8, name: 'GIF Maker', category: 'image', icon: 'fa-film', link: 'tools/gif-maker.html' },
    { id: 9, name: 'QR Code Generator', category: 'image', icon: 'fa-qrcode', link: 'tools/qr-generator.html' },
    { id: 10, name: 'Screenshot to PDF', category: 'image', icon: 'fa-file-pdf', link: 'tools/screenshot-to-pdf.html' },

    // SEO Tools (11-20)
    { id: 11, name: 'Meta Tag Generator', category: 'seo', icon: 'fa-tags', link: 'tools/meta-tag-generator.html' },
    { id: 12, name: 'Keyword Density Checker', category: 'seo', icon: 'fa-chart-bar', link: 'tools/keyword-density.html' },
    { id: 13, name: 'Sitemap Generator', category: 'seo', icon: 'fa-sitemap', link: 'tools/sitemap-generator.html' },
    { id: 14, name: 'Robots.txt Generator', category: 'seo', icon: 'fa-robot', link: 'tools/robots-generator.html' },
    { id: 15, name: 'Google Index Checker', category: 'seo', icon: 'fa-search', link: 'tools/google-index-checker.html' },
    { id: 16, name: 'Domain Authority Checker', category: 'seo', icon: 'fa-globe', link: 'tools/domain-authority.html' },
    { id: 17, name: 'Backlink Checker', category: 'seo', icon: 'fa-link', link: 'tools/backlink-checker.html' },
    { id: 18, name: 'Page Speed Checker', category: 'seo', icon: 'fa-tachometer-alt', link: 'tools/page-speed.html' },
    { id: 19, name: 'XML Sitemap Validator', category: 'seo', icon: 'fa-check-circle', link: 'tools/xml-validator.html' },
    { id: 20, name: 'Mobile-Friendly Test', category: 'seo', icon: 'fa-mobile-alt', link: 'tools/mobile-friendly.html' },

    // Text Tools (21-30)
    { id: 21, name: 'Word Counter', category: 'text', icon: 'fa-calculator', link: 'tools/word-counter.html' },
    { id: 22, name: 'Character Counter', category: 'text', icon: 'fa-text-width', link: 'tools/character-counter.html' },
    { id: 23, name: 'Case Converter', category: 'text', icon: 'fa-font', link: 'tools/case-converter.html' },
    { id: 24, name: 'Plagiarism Checker', category: 'text', icon: 'fa-copy', link: 'tools/plagiarism-checker.html' },
    { id: 25, name: 'Grammar Checker', category: 'text', icon: 'fa-spell-check', link: 'tools/grammar-checker.html' },
    { id: 26, name: 'Text-to-Speech', category: 'text', icon: 'fa-volume-up', link: 'tools/text-to-speech.html' },
    { id: 27, name: 'Speech-to-Text', category: 'text', icon: 'fa-microphone', link: 'tools/speech-to-text.html' },
    { id: 28, name: 'URL Encoder & Decoder', category: 'text', icon: 'fa-link', link: 'tools/url-encoder.html' },
    { id: 29, name: 'Fancy Text Generator', category: 'text', icon: 'fa-magic', link: 'tools/fancy-text.html' },
    { id: 30, name: 'Random Text Generator', category: 'text', icon: 'fa-random', link: 'tools/random-text.html' },

    // Developer Tools (31-40)
    { id: 31, name: 'JSON Formatter', category: 'developer', icon: 'fa-code', link: 'tools/json-formatter.html' },
    { id: 32, name: 'HTML to Markdown', category: 'developer', icon: 'fa-file-code', link: 'tools/html-to-markdown.html' },
    { id: 33, name: 'CSS Minifier', category: 'developer', icon: 'fa-css3', link: 'tools/css-minifier.html' },
    { id: 34, name: 'JavaScript Minifier', category: 'developer', icon: 'fa-js', link: 'tools/js-minifier.html' },
    { id: 35, name: 'SQL Formatter', category: 'developer', icon: 'fa-database', link: 'tools/sql-formatter.html' },
    { id: 36, name: 'HTACCESS Generator', category: 'developer', icon: 'fa-server', link: 'tools/htaccess-generator.html' },
    { id: 37, name: 'Markdown to HTML', category: 'developer', icon: 'fa-file-alt', link: 'tools/markdown-to-html.html' },
    { id: 38, name: 'Color Code Picker', category: 'developer', icon: 'fa-palette', link: 'tools/color-picker.html' },
    { id: 39, name: 'Base64 Encoder', category: 'developer', icon: 'fa-key', link: 'tools/base64-encoder.html' },
    { id: 40, name: 'IP Address Lookup', category: 'developer', icon: 'fa-network-wired', link: 'tools/ip-lookup.html' },

    // Math & Calculators (41-50)
    { id: 41, name: 'Percentage Calculator', category: 'calculator', icon: 'fa-percent', link: 'tools/percentage-calculator.html' },
    { id: 42, name: 'Age Calculator', category: 'calculator', icon: 'fa-birthday-cake', link: 'tools/age-calculator.html' },
    { id: 43, name: 'BMI Calculator', category: 'calculator', icon: 'fa-weight', link: 'tools/bmi-calculator.html' },
    { id: 44, name: 'Loan EMI Calculator', category: 'calculator', icon: 'fa-calculator', link: 'tools/loan-calculator.html' },
    { id: 45, name: 'Scientific Calculator', category: 'calculator', icon: 'fa-square-root-alt', link: 'tools/scientific-calculator.html' },
    { id: 46, name: 'Discount Calculator', category: 'calculator', icon: 'fa-tag', link: 'tools/discount-calculator.html' },
    { id: 47, name: 'Currency Converter', category: 'calculator', icon: 'fa-money-bill-wave', link: 'tools/currency-converter.html' },
    { id: 48, name: 'Time Zone Converter', category: 'calculator', icon: 'fa-clock', link: 'tools/timezone-converter.html' },
    { id: 49, name: 'Binary Converter', category: 'calculator', icon: 'fa-hashtag', link: 'tools/binary-converter.html' },
    { id: 50, name: 'Tip Calculator', category: 'calculator', icon: 'fa-coins', link: 'tools/tip-calculator.html' },

    // Unit Converters (51-60)
    { id: 51, name: 'Length Converter', category: 'converter', icon: 'fa-ruler', link: 'tools/length-converter.html' },
    { id: 52, name: 'Weight Converter', category: 'converter', icon: 'fa-balance-scale', link: 'tools/weight-converter.html' },
    { id: 53, name: 'Speed Converter', category: 'converter', icon: 'fa-tachometer-alt', link: 'tools/speed-converter.html' },
    { id: 54, name: 'Temperature Converter', category: 'converter', icon: 'fa-thermometer-half', link: 'tools/temperature-converter.html' },
    { id: 55, name: 'Volume Converter', category: 'converter', icon: 'fa-flask', link: 'tools/volume-converter.html' },
    { id: 56, name: 'Data Storage Converter', category: 'converter', icon: 'fa-hdd', link: 'tools/data-converter.html' },
    { id: 57, name: 'Energy Converter', category: 'converter', icon: 'fa-bolt', link: 'tools/energy-converter.html' },
    { id: 58, name: 'Pressure Converter', category: 'converter', icon: 'fa-compress-arrows-alt', link: 'tools/pressure-converter.html' },
    { id: 59, name: 'Fuel Efficiency Converter', category: 'converter', icon: 'fa-gas-pump', link: 'tools/fuel-converter.html' },
    { id: 60, name: 'Angle Converter', category: 'converter', icon: 'fa-drafting-compass', link: 'tools/angle-converter.html' },

    // Security & Encryption Tools (61-70)
    { id: 61, name: 'MD5 Hash Generator', category: 'security', icon: 'fa-shield-alt', link: 'tools/md5-generator.html' },
    { id: 62, name: 'SHA256 Hash Generator', category: 'security', icon: 'fa-lock', link: 'tools/sha256-generator.html' },
    { id: 63, name: 'Password Generator', category: 'security', icon: 'fa-key', link: 'tools/password-generator.html' },
    { id: 64, name: 'Random String Generator', category: 'security', icon: 'fa-random', link: 'tools/random-string.html' },
    { id: 65, name: 'URL Shortener', category: 'security', icon: 'fa-link', link: 'tools/url-shortener.html' },
    { id: 66, name: 'IP Geolocation Finder', category: 'security', icon: 'fa-map-marker-alt', link: 'tools/ip-geolocation.html' },
    { id: 67, name: 'SSL Certificate Checker', category: 'security', icon: 'fa-certificate', link: 'tools/ssl-checker.html' },
    { id: 68, name: 'Whois Lookup', category: 'security', icon: 'fa-search', link: 'tools/whois-lookup.html' },
    { id: 69, name: 'HTTP Headers Checker', category: 'security', icon: 'fa-server', link: 'tools/http-headers.html' },
    { id: 70, name: 'Privacy Policy Generator', category: 'security', icon: 'fa-user-shield', link: 'tools/privacy-policy.html' },

    // Social Media Tools (71-80)
    { id: 71, name: 'YouTube Thumbnail Downloader', category: 'social', icon: 'fa-youtube', link: 'tools/youtube-thumbnail.html' },
    { id: 72, name: 'Instagram Photo Downloader', category: 'social', icon: 'fa-instagram', link: 'tools/instagram-downloader.html' },
    { id: 73, name: 'Twitter Video Downloader', category: 'social', icon: 'fa-twitter', link: 'tools/twitter-downloader.html' },
    { id: 74, name: 'Facebook Video Downloader', category: 'social', icon: 'fa-facebook', link: 'tools/facebook-downloader.html' },
    { id: 75, name: 'TikTok Video Downloader', category: 'social', icon: 'fa-music', link: 'tools/tiktok-downloader.html' },
    { id: 76, name: 'YouTube Tags Extractor', category: 'social', icon: 'fa-tags', link: 'tools/youtube-tags.html' },
    { id: 77, name: 'Hashtag Generator', category: 'social', icon: 'fa-hashtag', link: 'tools/hashtag-generator.html' },
    { id: 78, name: 'Social Media Post Generator', category: 'social', icon: 'fa-share-alt', link: 'tools/social-post-generator.html' },
    { id: 79, name: 'Emoji Keyboard', category: 'social', icon: 'fa-smile', link: 'tools/emoji-keyboard.html' },
    { id: 80, name: 'Twitter Character Counter', category: 'social', icon: 'fa-twitter', link: 'tools/twitter-counter.html' },

    // Miscellaneous Tools (81-100)
    { id: 81, name: 'Barcode Generator', category: 'misc', icon: 'fa-barcode', link: 'tools/barcode-generator.html' },
    { id: 82, name: 'Meme Generator', category: 'misc', icon: 'fa-laugh', link: 'tools/meme-generator.html' },
    { id: 83, name: 'Resume Builder', category: 'misc', icon: 'fa-file-alt', link: 'tools/resume-builder.html' },
    { id: 84, name: 'Invoice Generator', category: 'misc', icon: 'fa-file-invoice', link: 'tools/invoice-generator.html' },
    { id: 85, name: 'Business Name Generator', category: 'misc', icon: 'fa-building', link: 'tools/business-name.html' },
    { id: 86, name: 'Lottery Number Generator', category: 'misc', icon: 'fa-ticket-alt', link: 'tools/lottery-generator.html' },
    { id: 87, name: 'Flip a Coin', category: 'misc', icon: 'fa-coins', link: 'tools/coin-flip.html' },
    { id: 88, name: 'Random Number Generator', category: 'misc', icon: 'fa-dice', link: 'tools/random-number.html' },
    { id: 89, name: 'Dice Roller', category: 'misc', icon: 'fa-dice-d20', link: 'tools/dice-roller.html' },
    { id: 90, name: 'Internet Speed Test', category: 'misc', icon: 'fa-tachometer-alt', link: 'tools/speed-test.html' },
    { id: 91, name: 'Daily Planner Creator', category: 'misc', icon: 'fa-calendar-alt', link: 'tools/daily-planner.html' },
    { id: 92, name: 'Wedding Invitation Generator', category: 'misc', icon: 'fa-ring', link: 'tools/wedding-invitation.html' },
    { id: 93, name: 'Story Plot Generator', category: 'misc', icon: 'fa-book', link: 'tools/story-plot.html' },
    { id: 94, name: 'E-book Creator', category: 'misc', icon: 'fa-book-open', link: 'tools/ebook-creator.html' },
    { id: 95, name: 'AI Chatbot Demo', category: 'misc', icon: 'fa-robot', link: 'tools/ai-chatbot.html' },
    { id: 96, name: 'IP Address Tracker', category: 'misc', icon: 'fa-map-marked-alt', link: 'tools/ip-tracker.html' },
    { id: 97, name: 'Fake Address Generator', category: 'misc', icon: 'fa-map-marker-alt', link: 'tools/fake-address.html' },
    { id: 98, name: 'Electric Bill Calculator', category: 'misc', icon: 'fa-bolt', link: 'tools/electric-bill.html' },
    { id: 99, name: 'Leap Year Checker', category: 'misc', icon: 'fa-calendar-check', link: 'tools/leap-year.html' },
    { id: 100, name: 'Numerology Calculator', category: 'misc', icon: 'fa-calculator', link: 'tools/numerology.html' }
];

// Function to create tool card
function createToolCard(tool) {
    return `
        <div class="col-md-4 col-lg-3 mb-4 tool-card" data-category="${tool.category}">
            <div class="card h-100">
                <div class="card-body text-center">
                    <i class="fas ${tool.icon} fa-3x mb-3 text-primary"></i>
                    <h5 class="card-title">${tool.name}</h5>
                    <a href="${tool.link}" class="btn btn-outline-primary">Use Tool</a>
                </div>
            </div>
        </div>
    `;
}

// Function to render tools
function renderTools(filteredTools = tools) {
    const toolsGrid = document.getElementById('tools-grid');
    if (toolsGrid) {
        toolsGrid.innerHTML = filteredTools.map(createToolCard).join('');
    }
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('toolSearch');
    const categoryButtons = document.querySelectorAll('.category-btn');

    // Initial render
    renderTools();

    // Search handler
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const filteredTools = tools.filter(tool => 
                tool.name.toLowerCase().includes(searchTerm)
            );
            renderTools(filteredTools);
        });
    }

    // Category filter handler
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            if (category === 'all') {
                renderTools();
            } else {
                const filteredTools = tools.filter(tool => tool.category === category);
                renderTools(filteredTools);
            }
        });
    });
}); 