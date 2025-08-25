const tools = [
    // Text Tools
    {
        name: "Word Counter",
        category: "text",
        icon: "fa-calculator",
        url: "tools/word-counter.html",
        description: "Count words, characters, sentences, and paragraphs in your text"
    },
    {
        name: "Character Counter",
        category: "text",
        icon: "fa-text-width",
        url: "tools/character-counter.html",
        description: "Count characters, words, and lines in your text"
    },
    {
        name: "Text to HTML",
        category: "text",
        icon: "fa-code",
        url: "tools/text-to-html.html",
        description: "Convert plain text to HTML format"
    },
    {
        name: "Case Converter",
        category: "text",
        icon: "fa-text-height",
        url: "tools/case-converter.html",
        description: "Convert text between different cases (UPPER, lower, Title)"
    },
    {
        name: "Text Reverser",
        category: "text",
        icon: "fa-exchange-alt",
        url: "tools/text-reverser.html",
        description: "Reverse text or string"
    },
    {
        name: "Text to Speech",
        category: "text",
        icon: "fa-volume-up",
        url: "tools/text-to-speech.html",
        description: "Convert text to speech"
    },
    {
        name: "Speech to Text",
        category: "text",
        icon: "fa-microphone",
        url: "tools/speech-to-text.html",
        description: "Convert speech to text"
    },
    {
        name: "Text to Binary",
        category: "text",
        icon: "fa-code",
        url: "tools/text-to-binary.html",
        description: "Convert text to binary code"
    },
    {
        name: "Binary to Text",
        category: "text",
        icon: "fa-code",
        url: "tools/binary-to-text.html",
        description: "Convert binary code to text"
    },
    {
        name: "Text to Morse",
        category: "text",
        icon: "fa-code",
        url: "tools/text-to-morse.html",
        description: "Convert text to Morse code"
    },

    // Image Tools
    {
        name: "Image Compressor",
        category: "image",
        icon: "fa-compress",
        url: "tools/image-compressor.html",
        description: "Compress images while maintaining quality"
    },
    {
        name: "Image Resizer",
        category: "image",
        icon: "fa-expand",
        url: "tools/image-resizer.html",
        description: "Resize images to any dimension"
    },
    {
        name: "Image to PDF",
        category: "image",
        icon: "fa-file-pdf",
        url: "tools/image-to-pdf.html",
        description: "Convert images to PDF format"
    },
    {
        name: "PDF to Image",
        category: "image",
        icon: "fa-file-image",
        url: "tools/pdf-to-image.html",
        description: "Convert PDF pages to images"
    },
    {
        name: "Image Converter",
        category: "image",
        icon: "fa-exchange-alt",
        url: "tools/image-converter.html",
        description: "Convert images between different formats"
    },
    {
        name: "Image Cropper",
        category: "image",
        icon: "fa-crop",
        url: "tools/image-cropper.html",
        description: "Crop images to desired size"
    },
    {
        name: "Image Rotator",
        category: "image",
        icon: "fa-sync",
        url: "tools/image-rotator.html",
        description: "Rotate images by any angle"
    },
    {
        name: "Image Watermark",
        category: "image",
        icon: "fa-stamp",
        url: "tools/image-watermark.html",
        description: "Add watermark to images"
    },
    {
        name: "Image Filters",
        category: "image",
        icon: "fa-sliders-h",
        url: "tools/image-filters.html",
        description: "Apply filters to images"
    },
    {
        name: "Image Collage",
        category: "image",
        icon: "fa-th",
        url: "tools/image-collage.html",
        description: "Create photo collages"
    },

    // PDF Tools
    {
        name: "PDF Compressor",
        category: "pdf",
        icon: "fa-compress",
        url: "tools/pdf-compressor.html",
        description: "Compress PDF files"
    },
    {
        name: "PDF Merger",
        category: "pdf",
        icon: "fa-object-group",
        url: "tools/pdf-merger.html",
        description: "Merge multiple PDF files"
    },
    {
        name: "PDF Splitter",
        category: "pdf",
        icon: "fa-cut",
        url: "tools/pdf-splitter.html",
        description: "Split PDF files into multiple files"
    },
    {
        name: "PDF to Word",
        category: "pdf",
        icon: "fa-file-word",
        url: "tools/pdf-to-word.html",
        description: "Convert PDF to Word document"
    },
    {
        name: "Word to PDF",
        category: "pdf",
        icon: "fa-file-pdf",
        url: "tools/word-to-pdf.html",
        description: "Convert Word document to PDF"
    },
    {
        name: "PDF to Excel",
        category: "pdf",
        icon: "fa-file-excel",
        url: "tools/pdf-to-excel.html",
        description: "Convert PDF to Excel spreadsheet"
    },
    {
        name: "Excel to PDF",
        category: "pdf",
        icon: "fa-file-pdf",
        url: "tools/excel-to-pdf.html",
        description: "Convert Excel spreadsheet to PDF"
    },
    {
        name: "PDF to PowerPoint",
        category: "pdf",
        icon: "fa-file-powerpoint",
        url: "tools/pdf-to-powerpoint.html",
        description: "Convert PDF to PowerPoint presentation"
    },
    {
        name: "PowerPoint to PDF",
        category: "pdf",
        icon: "fa-file-pdf",
        url: "tools/powerpoint-to-pdf.html",
        description: "Convert PowerPoint presentation to PDF"
    },
    {
        name: "PDF Password",
        category: "pdf",
        icon: "fa-lock",
        url: "tools/pdf-password.html",
        description: "Add or remove PDF password protection"
    },

    // Developer Tools
    {
        name: "JSON Formatter",
        category: "developer",
        icon: "fa-code",
        url: "tools/json-formatter.html",
        description: "Format and validate JSON data"
    },
    {
        name: "XML Formatter",
        category: "developer",
        icon: "fa-code",
        url: "tools/xml-formatter.html",
        description: "Format and validate XML data"
    },
    {
        name: "Base64 Encoder",
        category: "developer",
        icon: "fa-code",
        url: "tools/base64-encoder.html",
        description: "Encode text or files to Base64"
    },
    {
        name: "Base64 Decoder",
        category: "developer",
        icon: "fa-code",
        url: "tools/base64-decoder.html",
        description: "Decode Base64 to text or files"
    },
    {
        name: "URL Encoder",
        category: "developer",
        icon: "fa-link",
        url: "tools/url-encoder.html",
        description: "Encode URL strings"
    },
    {
        name: "URL Decoder",
        category: "developer",
        icon: "fa-link",
        url: "tools/url-decoder.html",
        description: "Decode URL strings"
    },
    {
        name: "HTML Formatter",
        category: "developer",
        icon: "fa-code",
        url: "tools/html-formatter.html",
        description: "Format and beautify HTML code"
    },
    {
        name: "CSS Formatter",
        category: "developer",
        icon: "fa-code",
        url: "tools/css-formatter.html",
        description: "Format and beautify CSS code"
    },
    {
        name: "JavaScript Formatter",
        category: "developer",
        icon: "fa-code",
        url: "tools/javascript-formatter.html",
        description: "Format and beautify JavaScript code"
    },
    {
        name: "SQL Formatter",
        category: "developer",
        icon: "fa-database",
        url: "tools/sql-formatter.html",
        description: "Format and beautify SQL queries"
    },

    // SEO Tools
    {
        name: "Meta Tag Generator",
        category: "seo",
        icon: "fa-tags",
        url: "tools/meta-tag-generator.html",
        description: "Generate meta tags for SEO"
    },
    {
        name: "Keyword Density",
        category: "seo",
        icon: "fa-chart-bar",
        url: "tools/keyword-density.html",
        description: "Analyze keyword density in text"
    },
    {
        name: "Sitemap Generator",
        category: "seo",
        icon: "fa-sitemap",
        url: "tools/sitemap-generator.html",
        description: "Generate XML sitemap for websites"
    },
    {
        name: "Robots.txt Generator",
        category: "seo",
        icon: "fa-robot",
        url: "tools/robots-txt-generator.html",
        description: "Generate robots.txt file"
    },
    {
        name: "Backlink Checker",
        category: "seo",
        icon: "fa-link",
        url: "tools/backlink-checker.html",
        description: "Check backlinks for a website"
    },
    {
        name: "Keyword Research",
        category: "seo",
        icon: "fa-search",
        url: "tools/keyword-research.html",
        description: "Research keywords for SEO"
    },
    {
        name: "Website Analyzer",
        category: "seo",
        icon: "fa-chart-line",
        url: "tools/website-analyzer.html",
        description: "Analyze website SEO performance"
    },
    {
        name: "Content Analyzer",
        category: "seo",
        icon: "fa-file-alt",
        url: "tools/content-analyzer.html",
        description: "Analyze content for SEO"
    },
    {
        name: "Title Tag Generator",
        category: "seo",
        icon: "fa-heading",
        url: "tools/title-tag-generator.html",
        description: "Generate optimized title tags for better SEO performance"
    },
    {
        name: "Description Generator",
        category: "seo",
        icon: "fa-file-alt",
        url: "tools/description-generator.html",
        description: "Generate optimized meta descriptions for better SEO performance"
    },

    // Calculator Tools
    {
        name: "Basic Calculator",
        category: "calculator",
        icon: "fa-calculator",
        url: "tools/basic-calculator.html",
        description: "Perform basic mathematical calculations"
    },
    {
        name: "Scientific Calculator",
        category: "calculator",
        icon: "fa-calculator",
        url: "tools/scientific-calculator.html",
        description: "Perform scientific calculations"
    },
    {
        name: "BMI Calculator",
        category: "calculator",
        icon: "fa-weight",
        url: "tools/bmi-calculator.html",
        description: "Calculate Body Mass Index"
    },
    {
        name: "Age Calculator",
        category: "calculator",
        icon: "fa-birthday-cake",
        url: "tools/age-calculator.html",
        description: "Calculate age from birth date"
    },
    {
        name: "Date Calculator",
        category: "calculator",
        icon: "fa-calendar",
        url: "tools/date-calculator.html",
        description: "Calculate date differences"
    },
    {
        name: "Time Calculator",
        category: "calculator",
        icon: "fa-clock",
        url: "tools/time-calculator.html",
        description: "Calculate time differences"
    },
    {
        name: "Currency Converter",
        category: "calculator",
        icon: "fa-money-bill-wave",
        url: "tools/currency-converter.html",
        description: "Convert between different currencies"
    },
    {
        name: "Unit Converter",
        category: "calculator",
        icon: "fa-balance-scale",
        url: "tools/unit-converter.html",
        description: "Convert between different units"
    },
    {
        name: "Percentage Calculator",
        category: "calculator",
        icon: "fa-percent",
        url: "tools/percentage-calculator.html",
        description: "Calculate percentages"
    },
    {
        name: "Loan Calculator",
        category: "calculator",
        icon: "fa-calculator",
        url: "tools/loan-calculator.html",
        description: "Calculate loan payments"
    },

    // Security Tools
    {
        name: "Password Generator",
        category: "security",
        icon: "fa-key",
        url: "tools/password-generator.html",
        description: "Generate secure passwords"
    },
    {
        name: "Password Strength",
        category: "security",
        icon: "fa-shield-alt",
        url: "tools/password-strength.html",
        description: "Check password strength"
    },
    {
        name: "MD5 Generator",
        category: "security",
        icon: "fa-hashtag",
        url: "tools/md5-generator.html",
        description: "Generate MD5 hash"
    },
    {
        name: "SHA Generator",
        category: "security",
        icon: "fa-hashtag",
        url: "tools/sha-generator.html",
        description: "Generate SHA hash"
    },
    {
        name: "IP Lookup",
        category: "security",
        icon: "fa-network-wired",
        url: "tools/ip-lookup.html",
        description: "Lookup IP address information"
    },
    {
        name: "SSL Checker",
        category: "security",
        icon: "fa-lock",
        url: "tools/ssl-checker.html",
        description: "Check SSL certificate"
    },
    {
        name: "Virus Scanner",
        category: "security",
        icon: "fa-shield-virus",
        url: "tools/virus-scanner.html",
        description: "Scan files for viruses"
    },
    {
        name: "File Encryption",
        category: "security",
        icon: "fa-lock",
        url: "tools/file-encryption.html",
        description: "Encrypt and decrypt files"
    },
    {
        name: "Text Encryption",
        category: "security",
        icon: "fa-lock",
        url: "tools/text-encryption.html",
        description: "Encrypt and decrypt text"
    },
    {
        name: "QR Code Generator",
        category: "security",
        icon: "fa-qrcode",
        url: "tools/qr-code-generator.html",
        description: "Generate QR codes"
    },

    // Social Media Tools
    {
        name: "Facebook Post",
        category: "social",
        icon: "fa-facebook",
        url: "tools/facebook-post.html",
        description: "Create Facebook posts"
    },
    {
        name: "Twitter Post",
        category: "social",
        icon: "fa-twitter",
        url: "tools/twitter-post.html",
        description: "Create Twitter posts"
    },
    {
        name: "Instagram Post",
        category: "social",
        icon: "fa-instagram",
        url: "tools/instagram-post.html",
        description: "Create Instagram posts"
    },
    {
        name: "LinkedIn Post",
        category: "social",
        icon: "fa-linkedin",
        url: "tools/linkedin-post.html",
        description: "Create LinkedIn posts"
    },
    {
        name: "YouTube Thumbnail",
        category: "social",
        icon: "fa-youtube",
        url: "tools/youtube-thumbnail.html",
        description: "Create YouTube thumbnails"
    },
    {
        name: "Social Media Calendar",
        category: "social",
        icon: "fa-calendar-alt",
        url: "tools/social-media-calendar.html",
        description: "Plan social media posts"
    },
    {
        name: "Hashtag Generator",
        category: "social",
        icon: "fa-hashtag",
        url: "tools/hashtag-generator.html",
        description: "Generate hashtags for social media"
    },
    {
        name: "Social Media Analytics",
        category: "social",
        icon: "fa-chart-line",
        url: "tools/social-media-analytics.html",
        description: "Analyze social media performance"
    },
    {
        name: "Social Media Scheduler",
        category: "social",
        icon: "fa-clock",
        url: "tools/social-media-scheduler.html",
        description: "Schedule social media posts"
    },
    {
        name: "Social Media Templates",
        category: "social",
        icon: "fa-file-image",
        url: "tools/social-media-templates.html",
        description: "Create social media templates"
    },

    // Miscellaneous Tools
    {
        name: "QR Code Scanner",
        category: "misc",
        icon: "fa-qrcode",
        url: "tools/qr-code-scanner.html",
        description: "Scan QR codes"
    },
    {
        name: "Barcode Generator",
        category: "misc",
        icon: "fa-barcode",
        url: "tools/barcode-generator.html",
        description: "Generate barcodes"
    },
    {
        name: "Color Picker",
        category: "misc",
        icon: "fa-palette",
        url: "tools/color-picker.html",
        description: "Pick and convert colors"
    },
    {
        name: "Font Generator",
        category: "misc",
        icon: "fa-font",
        url: "tools/font-generator.html",
        description: "Generate fancy text fonts"
    },
    {
        name: "Emoji Picker",
        category: "misc",
        icon: "fa-smile",
        url: "tools/emoji-picker.html",
        description: "Pick and copy emojis"
    },
    {
        name: "Random Number",
        category: "misc",
        icon: "fa-random",
        url: "tools/random-number.html",
        description: "Generate random numbers"
    },
    {
        name: "Random Password",
        category: "misc",
        icon: "fa-key",
        url: "tools/random-password.html",
        description: "Generate random passwords"
    },
    {
        name: "Random Name",
        category: "misc",
        icon: "fa-user",
        url: "tools/random-name.html",
        description: "Generate random names"
    },
    {
        name: "Random Color",
        category: "misc",
        icon: "fa-palette",
        url: "tools/random-color.html",
        description: "Generate random colors"
    },
    {
        name: "Random Quote",
        category: "misc",
        icon: "fa-quote-right",
        url: "tools/random-quote.html",
        description: "Generate random quotes"
    }
]; 