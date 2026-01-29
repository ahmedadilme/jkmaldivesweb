import jsPDF from 'jspdf';
import { Product } from '../types';

async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

export async function generateCataloguePDF(products: Product[]) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;

  // Load the logo image (path relative to /public in your React app)
  const logoUrl = '/jkmaldives.png'; // adjust path as needed
  try {
    const logoImg = await loadImage(logoUrl);
    const logoWidth = 30;
    const logoHeight = 30;
    const logoX = (pageWidth - logoWidth) / 2; // center horizontally
    const logoY = 5;
    doc.addImage(logoImg, 'PNG', logoX, logoY, logoWidth, logoHeight, undefined, 'FAST');
  } catch (error) {
    console.warn('Logo failed to load:', error);
  }

  // Top header bar
  doc.setFillColor(10, 28, 70);
  doc.rect(0, 0, pageWidth, 40, 'F');

  // Header text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('JK MALDIVES', pageWidth / 2, 20, { align: 'center' });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Product Catalogue', pageWidth / 2, 25, { align: 'center' });

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Products we supply are not limited to those listed in this catalogue. We offer a wider selection across nuts, beverages, confectionery, and premium tea.', pageWidth / 2, 30, { align: 'center' });
  yPosition = 50;
  

  const nutsProducts = products.filter(p => p.category === 'nuts');
  const confectioneryProducts = products.filter(p => p.category === 'confectionery');
  const beveragesProducts = products.filter(p => p.category === 'beverages');
  const teaProducts = products.filter(p => p.category === 'tea');

  const margin = 5;
  const columnWidth = (pageWidth - (margin * 5)) / 4;
  const cardHeight = 60;

  const renderProductSection = async (categoryProducts: Product[], categoryName: string) => {
    if (categoryProducts.length === 0) return;

    doc.setFontSize(14);
    doc.setTextColor(240, 67, 35);
    doc.setFont('helvetica', 'bold');
    doc.text(categoryName, margin, yPosition);
    yPosition += 8;

    let columnIndex = 0;
    let maxYInRow = yPosition;

    for (let i = 0; i < categoryProducts.length; i++) {
      const product = categoryProducts[i];

      if (yPosition + cardHeight > pageHeight - 35) {
        doc.addPage();
        yPosition = 20;
        columnIndex = 0;
        maxYInRow = yPosition;
      }

      const xPosition = margin + (columnIndex * (columnWidth + margin));
      const cardStartY = yPosition;

      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.5);
      doc.roundedRect(xPosition, cardStartY, columnWidth, cardHeight, 2, 2);

      try {
        const img = await loadImage(product.image);
        const imageSize = 25;
        const imageX = xPosition + (columnWidth - imageSize) / 2;
        const imageY = cardStartY + 5;
        doc.addImage(img, 'JPEG', imageX, imageY, imageSize, imageSize, undefined, 'FAST');
      } catch (error) {
        const imageSize = 25;
        const imageX = xPosition + (columnWidth - imageSize) / 2;
        const imageY = cardStartY + 5;
        doc.setFillColor(240, 240, 240);
        doc.rect(imageX, imageY, imageSize, imageSize, 'F');
      }

      let textY = cardStartY + 35;
      doc.setFontSize(10);
      doc.setTextColor(10, 28, 70);
      doc.setFont('helvetica', 'bold');
      const nameLines = doc.splitTextToSize(product.name, columnWidth - 4);
      doc.text(nameLines, xPosition + columnWidth / 2, textY, { align: 'center' });
      textY += nameLines.length * 4;

      if (product.variants && product.variants.length > 0) {
        textY += 2;
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.setFont('helvetica', 'normal');
        const variantsText = product.variants.join(', ');
        const variantLines = doc.splitTextToSize(variantsText, columnWidth - 4);
        const displayLines = variantLines.slice(0, 2);
        doc.text(displayLines, xPosition + columnWidth / 2, textY, { align: 'center' });
      }

      columnIndex++;
      const cardEndY = cardStartY + cardHeight;
      if (cardEndY > maxYInRow) {
        maxYInRow = cardEndY;
      }

      if (columnIndex >= 4) {
        columnIndex = 0;
        yPosition = maxYInRow + 5;
        maxYInRow = yPosition;
      }
    }

    if (columnIndex !== 0) {
      yPosition = maxYInRow + 5;
    }

    yPosition += 5;
  };

  await renderProductSection(nutsProducts, 'Nuts & Seeds');
  await renderProductSection(confectioneryProducts, 'Confectionery');
  await renderProductSection(beveragesProducts, 'Beverages');
  await renderProductSection(teaProducts, 'Premium Tea');

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    const footerY = pageHeight - 25;

    doc.setFillColor(250, 54, 10);
    doc.rect(0, footerY - 5, pageWidth, 30, 'F');

    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text('Contact Us', pageWidth / 2, footerY + 5, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('JK Maldives - Premium Resort Supply Company', pageWidth / 2, footerY + 11, { align: 'center' });
    doc.text('A: M. Zamzam, Ameenee Magu, Male` City, Maldives M: +960 979-6609 E: info@jkmaldives.com | W: www.jkmaldives.com', pageWidth / 2, footerY + 16, { align: 'center' });

    doc.setFontSize(8);
    doc.setTextColor(200, 200, 200);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - 20, footerY + 20, { align: 'right' });
  }

  doc.save('JK-Maldives-Catalogue.pdf');
}
