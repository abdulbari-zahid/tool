// PDF Processing Utilities
class PDFUtils {
    static async compressPDF(file, quality = 0.5) {
        try {
            if (!file) throw new Error('No file selected');
            const pdfDoc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
            const compressedBytes = await pdfDoc.save({ 
                useObjectStreams: true,
                addDefaultPage: false
            });
            return new Blob([compressedBytes], { type: 'application/pdf' });
        } catch (error) {
            console.error('PDF compression error:', error);
            throw new Error('Failed to compress PDF. Please make sure the file is not password protected and is a valid PDF file.');
        }
    }

    static async convertExcelToPDF(file) {
        try {
            if (!file) throw new Error('No file selected');
            const excelData = await file.arrayBuffer();
            const workbook = XLSX.read(excelData, { type: 'array' });
            const pdfDoc = await PDFLib.PDFDocument.create();
            
            for (const sheetName of workbook.SheetNames) {
                const worksheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                
                const page = pdfDoc.addPage([595, 842]); // A4 size
                const { width, height } = page.getSize();
                
                // Draw table
                const cellWidth = width / (jsonData[0]?.length || 1);
                const cellHeight = 20;
                let y = height - 50;
                
                for (const row of jsonData) {
                    let x = 50;
                    for (const cell of row) {
                        page.drawText(String(cell || ''), {
                            x,
                            y,
                            size: 10,
                            maxWidth: cellWidth - 10
                        });
                        x += cellWidth;
                    }
                    y -= cellHeight;
                }
            }
            
            const pdfBytes = await pdfDoc.save();
            return new Blob([pdfBytes], { type: 'application/pdf' });
        } catch (error) {
            console.error('Excel to PDF conversion error:', error);
            throw new Error('Failed to convert Excel to PDF. Please make sure the file is not password protected and is a valid Excel file.');
        }
    }

    static async convertPDFToPowerPoint(pdfFile) {
        try {
            if (!pdfFile) throw new Error('No file selected');
            
            // Load PDF using PDF.js
            const loadingTask = pdfjsLib.getDocument(await pdfFile.arrayBuffer());
            const pdf = await loadingTask.promise;
            const pptx = new PptxGenJS();
            
            // Set presentation properties
            pptx.author = 'PDF Tools';
            pptx.company = 'PDF Tools';
            pptx.title = 'Converted from PDF';
            
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const slide = pptx.addSlide();
                
                // Create canvas for PDF page
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                const viewport = page.getViewport({ scale: 1.5 });
                canvas.width = viewport.width;
                canvas.height = viewport.height;
                
                // Render PDF page to canvas
                await page.render({
                    canvasContext: context,
                    viewport: viewport
                }).promise;
                
                // Convert canvas to image
                const imageData = canvas.toDataURL('image/png');
                
                // Add image to slide
                slide.addImage({
                    data: imageData,
                    x: 0,
                    y: 0,
                    w: '100%',
                    h: '100%',
                    sizing: {
                        type: 'contain',
                        w: '100%',
                        h: '100%'
                    }
                });
            }
            
            // Generate and return the PowerPoint file
            return await pptx.write('blob');
        } catch (error) {
            console.error('PDF to PowerPoint conversion error:', error);
            throw new Error('Failed to convert PDF to PowerPoint. Please make sure the PDF file is not password protected and contains valid content.');
        }
    }

    static async convertPowerPointToPDF(pptxFile) {
        try {
            if (!pptxFile) throw new Error('No file selected');
            
            // Create a new presentation
            const pptx = new PptxGenJS();
            
            // Load the PowerPoint file
            const arrayBuffer = await pptxFile.arrayBuffer();
            const uint8Array = new Uint8Array(arrayBuffer);
            
            // Create a new PDF document
            const pdfDoc = await PDFLib.PDFDocument.create();
            
            // For each slide in the PowerPoint
            for (let i = 0; i < pptx.slides.length; i++) {
                const slide = pptx.slides[i];
                
                // Add a new page to the PDF
                const page = pdfDoc.addPage([595, 842]); // A4 size
                const { width, height } = page.getSize();
                
                // Create a canvas for the slide
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                
                // Set canvas dimensions based on slide size
                canvas.width = width;
                canvas.height = height;
                
                // Clear the canvas
                context.clearRect(0, 0, canvas.width, canvas.height);
                
                // Draw slide background
                context.fillStyle = '#FFFFFF';
                context.fillRect(0, 0, canvas.width, canvas.height);
                
                // Draw slide content
                for (const shape of slide.shapes) {
                    if (shape.type === 'text') {
                        // Draw text
                        context.fillStyle = shape.textColor || '#000000';
                        context.font = `${shape.fontSize || 12}px Arial`;
                        context.fillText(shape.text, shape.x, shape.y);
                    } else if (shape.type === 'image') {
                        // Draw image
                        const img = new Image();
                        img.src = shape.image;
                        context.drawImage(img, shape.x, shape.y, shape.width, shape.height);
                    }
                }
                
                // Convert canvas to image
                const imageData = canvas.toDataURL('image/png');
                const imageBytes = await fetch(imageData).then(res => res.arrayBuffer());
                
                // Embed image in PDF
                const image = await pdfDoc.embedPng(imageBytes);
                page.drawImage(image, {
                    x: 0,
                    y: 0,
                    width,
                    height
                });
            }
            
            // Save the PDF
            const pdfBytes = await pdfDoc.save();
            return new Blob([pdfBytes], { type: 'application/pdf' });
        } catch (error) {
            console.error('PowerPoint to PDF conversion error:', error);
            throw new Error('Failed to convert PowerPoint to PDF. Please make sure the PowerPoint file is not password protected and contains valid content.');
        }
    }

    static async convertPDFToExcel(pdfFile) {
        try {
            if (!pdfFile) throw new Error('No file selected');
            
            // Load PDF using PDF.js
            const loadingTask = pdfjsLib.getDocument(await pdfFile.arrayBuffer());
            const pdf = await loadingTask.promise;
            const workbook = XLSX.utils.book_new();
            
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                
                // Extract text and structure
                const rows = [];
                let currentRow = [];
                
                for (const item of textContent.items) {
                    if (item.str.trim()) {
                        currentRow.push(item.str);
                    } else if (currentRow.length > 0) {
                        rows.push(currentRow);
                        currentRow = [];
                    }
                }
                
                if (currentRow.length > 0) {
                    rows.push(currentRow);
                }
                
                // Create worksheet
                const worksheet = XLSX.utils.aoa_to_sheet(rows);
                XLSX.utils.book_append_sheet(workbook, worksheet, `Page ${i}`);
            }
            
            const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
            return new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        } catch (error) {
            console.error('PDF to Excel conversion error:', error);
            throw new Error('Failed to convert PDF to Excel. Please make sure the PDF file is not password protected and contains valid content.');
        }
    }

    static async convertPDFToWord(pdfFile) {
        try {
            if (!pdfFile) throw new Error('No file selected');
            
            // Load PDF using PDF.js
            const loadingTask = pdfjsLib.getDocument(await pdfFile.arrayBuffer());
            const pdf = await loadingTask.promise;
            const doc = new docx.Document();
            
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                
                // Process text content
                let currentParagraph = [];
                
                for (const item of textContent.items) {
                    if (item.str.trim()) {
                        currentParagraph.push(item.str);
                    } else if (currentParagraph.length > 0) {
                        // Create paragraph from collected text
                        const paragraph = new docx.Paragraph({
                            children: [new docx.TextRun(currentParagraph.join(' '))],
                            spacing: {
                                after: 200,
                                line: 360
                            }
                        });
                        doc.addParagraph(paragraph);
                        currentParagraph = [];
                    }
                }
                
                // Add remaining text
                if (currentParagraph.length > 0) {
                    const paragraph = new docx.Paragraph({
                        children: [new docx.TextRun(currentParagraph.join(' '))],
                        spacing: {
                            after: 200,
                            line: 360
                        }
                    });
                    doc.addParagraph(paragraph);
                }
                
                // Add page break if not the last page
                if (i < pdf.numPages) {
                    doc.addParagraph(new docx.Paragraph({
                        children: [new docx.PageBreak()]
                    }));
                }
            }
            
            const buffer = await docx.Packer.toBlob(doc);
            return buffer;
        } catch (error) {
            console.error('PDF to Word conversion error:', error);
            throw new Error('Failed to convert PDF to Word. Please make sure the PDF file is not password protected and contains valid content.');
        }
    }

    static async protectPDF(pdfFile, password) {
        try {
            if (!pdfFile) throw new Error('No file selected');
            if (!password) throw new Error('Password is required');
            
            const pdfDoc = await PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
            
            // Get user permissions from checkboxes
            const restrictPrinting = document.getElementById('restrictPrinting')?.checked || false;
            const restrictCopying = document.getElementById('restrictCopying')?.checked || false;
            const restrictEditing = document.getElementById('restrictEditing')?.checked || false;
            
            // Validate password
            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters long');
            }
            
            pdfDoc.encrypt({
                userPassword: password,
                ownerPassword: password,
                permissions: {
                    printing: restrictPrinting ? 'lowResolution' : 'highResolution',
                    modifying: !restrictEditing,
                    copying: !restrictCopying,
                    annotating: !restrictEditing,
                    fillingForms: !restrictEditing,
                    contentAccessibility: !restrictCopying,
                    documentAssembly: !restrictEditing
                }
            });
            
            const protectedBytes = await pdfDoc.save();
            return new Blob([protectedBytes], { type: 'application/pdf' });
        } catch (error) {
            console.error('PDF protection error:', error);
            throw new Error('Failed to protect PDF. Please make sure the file is not already password protected and is a valid PDF file.');
        }
    }
} 