// PDF Processing Utilities
class PDFUtils {
    static async compressPDF(file, quality = 0.5) {
        try {
            const pdfDoc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
            const compressedBytes = await pdfDoc.save({ 
                useObjectStreams: true,
                addDefaultPage: false
            });
            return new Blob([compressedBytes], { type: 'application/pdf' });
        } catch (error) {
            console.error('PDF compression error:', error);
            throw new Error('Failed to compress PDF');
        }
    }

    static async convertExcelToPDF(file) {
        try {
            const excelData = await file.arrayBuffer();
            const workbook = XLSX.read(excelData, { type: 'array' });
            const pdfDoc = await PDFLib.PDFDocument.create();
            
            for (const sheetName of workbook.SheetNames) {
                const worksheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                
                const page = pdfDoc.addPage([595, 842]); // A4 size
                const { width, height } = page.getSize();
                
                // Draw table
                const cellWidth = width / jsonData[0].length;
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
            throw new Error('Failed to convert Excel to PDF');
        }
    }

    static async convertPDFToPowerPoint(pdfFile) {
        try {
            const pdfDoc = await PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
            const pages = pdfDoc.getPages();
            const pptx = new PptxGenJS();
            
            for (let i = 0; i < pages.length; i++) {
                const page = pages[i];
                const slide = pptx.addSlide();
                
                // Create canvas for PDF page
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                canvas.width = 800;
                canvas.height = 600;
                
                // Render PDF page to canvas
                const viewport = page.getViewport({ scale: 1.0 });
                const renderContext = {
                    canvasContext: context,
                    viewport: viewport
                };
                await page.render(renderContext).promise;
                
                // Convert canvas to image
                const imageData = canvas.toDataURL('image/png');
                const imageBlob = await fetch(imageData).then(res => res.blob());
                const imageUrl = URL.createObjectURL(imageBlob);
                
                // Add image to slide
                slide.addImage({
                    data: imageUrl,
                    x: 0,
                    y: 0,
                    w: '100%',
                    h: '100%'
                });
                
                URL.revokeObjectURL(imageUrl);
            }
            
            return await pptx.write('blob');
        } catch (error) {
            console.error('PDF to PowerPoint conversion error:', error);
            throw new Error('Failed to convert PDF to PowerPoint');
        }
    }

    static async convertPowerPointToPDF(pptxFile) {
        try {
            const pptx = new PptxGenJS();
            await pptx.load(await pptxFile.arrayBuffer());
            const pdfDoc = await PDFLib.PDFDocument.create();
            
            for (let i = 0; i < pptx.slides.length; i++) {
                const slide = pptx.slides[i];
                const page = pdfDoc.addPage([595, 842]); // A4 size
                
                // Create canvas for slide
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                canvas.width = 800;
                canvas.height = 600;
                
                // Render slide to canvas
                await slide.render(canvas);
                
                // Convert canvas to image
                const imageData = canvas.toDataURL('image/png');
                const imageBytes = await fetch(imageData).then(res => res.arrayBuffer());
                
                // Embed image in PDF
                const image = await pdfDoc.embedPng(imageBytes);
                const { width, height } = page.getSize();
                page.drawImage(image, {
                    x: 0,
                    y: 0,
                    width,
                    height
                });
            }
            
            const pdfBytes = await pdfDoc.save();
            return new Blob([pdfBytes], { type: 'application/pdf' });
        } catch (error) {
            console.error('PowerPoint to PDF conversion error:', error);
            throw new Error('Failed to convert PowerPoint to PDF');
        }
    }

    static async convertPDFToExcel(pdfFile) {
        try {
            const pdfDoc = await PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
            const pages = pdfDoc.getPages();
            const workbook = XLSX.utils.book_new();
            
            for (let i = 0; i < pages.length; i++) {
                const page = pages[i];
                const text = await page.getText();
                
                // Split text into rows and columns
                const rows = text.split('\n').map(row => {
                    // Split by tabs or multiple spaces
                    return row.split(/\t|\s{2,}/).map(cell => cell.trim());
                });
                
                // Remove empty rows
                const filteredRows = rows.filter(row => row.some(cell => cell));
                
                const worksheet = XLSX.utils.aoa_to_sheet(filteredRows);
                XLSX.utils.book_append_sheet(workbook, worksheet, `Page ${i + 1}`);
            }
            
            const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
            return new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        } catch (error) {
            console.error('PDF to Excel conversion error:', error);
            throw new Error('Failed to convert PDF to Excel');
        }
    }

    static async convertPDFToWord(pdfFile) {
        try {
            const pdfDoc = await PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
            const pages = pdfDoc.getPages();
            const doc = new docx.Document();
            
            for (let i = 0; i < pages.length; i++) {
                const page = pages[i];
                const text = await page.getText();
                
                // Split text into paragraphs
                const paragraphs = text.split('\n\n');
                
                for (const paragraphText of paragraphs) {
                    if (paragraphText.trim()) {
                        const paragraph = new docx.Paragraph({
                            children: [new docx.TextRun(paragraphText)],
                            spacing: {
                                after: 200,
                                line: 360
                            }
                        });
                        doc.addParagraph(paragraph);
                    }
                }
                
                // Add page break if not the last page
                if (i < pages.length - 1) {
                    doc.addParagraph(new docx.Paragraph({
                        children: [new docx.PageBreak()]
                    }));
                }
            }
            
            const buffer = await docx.Packer.toBlob(doc);
            return buffer;
        } catch (error) {
            console.error('PDF to Word conversion error:', error);
            throw new Error('Failed to convert PDF to Word');
        }
    }

    static async protectPDF(pdfFile, password) {
        try {
            const pdfDoc = await PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
            
            // Get user permissions from checkboxes
            const restrictPrinting = document.getElementById('restrictPrinting').checked;
            const restrictCopying = document.getElementById('restrictCopying').checked;
            const restrictEditing = document.getElementById('restrictEditing').checked;
            
            // Validate password
            if (!password || password.length < 6) {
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
            throw new Error('Failed to protect PDF');
        }
    }
} 