import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Load logo as Base64 with a safe fast timeout to prevent any blocking
 */
const getLogoBase64Safe = () => {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      const timeout = setTimeout(() => resolve(null), 350);

      img.onload = () => {
        clearTimeout(timeout);
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || img.width || 120;
          canvas.height = img.naturalHeight || img.height || 120;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch (e) {
          resolve(null);
        }
      };

      img.onerror = () => {
        clearTimeout(timeout);
        resolve(null);
      };

      img.src = '/logo.png';
    } catch (e) {
      resolve(null);
    }
  });
};

/**
 * Robust, high-speed A4 Times New Roman Invoice PDF Generator & Downloader for 5star Crackers
 * @param {Object} order - Order details
 */
export async function generateInvoicePDF(order) {
  try {
    if (!order) {
      console.error('No order data provided for invoice generation');
      return false;
    }

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    // Set Times New Roman font
    doc.setFont('times', 'normal');

    const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
    const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
    const margin = 14;

    const logoData = await getLogoBase64Safe();

    const items = Array.isArray(order.items) ? order.items : [];
    const itemsPerPage = 10;
    const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));

    for (let page = 0; page < totalPages; page++) {
      if (page > 0) {
        doc.addPage();
        doc.setFont('times', 'normal');
      }

      let y = margin;

      // 1. Header Box
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, pageWidth - (margin * 2), 34, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.rect(margin, y, pageWidth - (margin * 2), 34, 'S');

      // Logo or Badge
      if (logoData) {
        try {
          doc.addImage(logoData, 'PNG', margin + 4, y + 3, 28, 28);
        } catch (err) {
          doc.setFillColor(225, 29, 72);
          doc.circle(margin + 18, y + 17, 12, 'F');
        }
      } else {
        doc.setFillColor(225, 29, 72);
        doc.circle(margin + 18, y + 17, 12, 'F');
        doc.setFont('times', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(255, 255, 255);
        doc.text('5★', margin + 18, y + 21, { align: 'center' });
      }

      // Brand Info
      doc.setFont('times', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(225, 29, 72); // Brand Crimson
      doc.text('5STAR CRACKERS', margin + 36, y + 10);

      doc.setFont('times', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('Govt. Approved Sivakasi Green Fireworks Depot', margin + 36, y + 16);
      doc.text('124, Fireworks Hub, Sivakasi, Tamil Nadu - 626123', margin + 36, y + 21);
      doc.text('Phone: +91 98765 43210 | Email: sales@5starcrackers.com', margin + 36, y + 26);
      doc.text('GSTIN: 33AAACF5544R1Z8', margin + 36, y + 31);

      // Invoice Title
      doc.setFont('times', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(30, 41, 59);
      const isSpot = order.orderType === 'offline_spot';
      const invoiceTitle = isSpot ? 'COUNTER / SPOT TAX INVOICE' : 'OFFICIAL TAX INVOICE';
      doc.text(invoiceTitle, pageWidth - margin - 5, y + 10, { align: 'right' });

      doc.setFont('times', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(`Page ${page + 1} of ${totalPages}`, pageWidth - margin - 5, y + 16, { align: 'right' });

      y += 40;

      // 2. Customer & Order Info Section
      doc.setDrawColor(226, 232, 240);
      doc.setFillColor(255, 255, 255);
      doc.rect(margin, y, pageWidth - (margin * 2), 32, 'FD');

      // Left Column: Customer details
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text('BILLED TO (CUSTOMER):', margin + 4, y + 6);

      doc.setFont('times', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      const custName = order.customer?.name || 'Walk-in Customer';
      const custMobile = order.customer?.mobile || 'N/A';
      doc.text(`Name: ${custName}`, margin + 4, y + 12);
      doc.text(`Contact: ${custMobile}`, margin + 4, y + 17);

      if (!isSpot) {
        const addressLine = `${order.customer?.address || ''}${order.customer?.pincode ? `, PIN: ${order.customer.pincode}` : ''}`;
        const splitAddress = doc.splitTextToSize(`Delivery: ${addressLine}`, 85);
        doc.text(splitAddress, margin + 4, y + 22);
      } else {
        doc.text(`Counter Sale: Walk-in Shopping (Sivakasi Outlet)`, margin + 4, y + 22);
        doc.text(`Billed By: ${order.billingStaff || 'POS Desk 1'}`, margin + 4, y + 27);
      }

      // Right Column: Order Reference & Payment
      const rightColX = pageWidth / 2 + 5;
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text('INVOICE DETAILS:', rightColX, y + 6);

      doc.setFont('times', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(`Invoice No: ${order.orderNumber || '5STAR-INV'}`, rightColX, y + 12);
      const orderDate = order.createdAt
        ? new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })
        : new Date().toLocaleDateString('en-IN');
      doc.text(`Date & Time: ${orderDate}`, rightColX, y + 17);
      doc.text(`Channel: ${isSpot ? 'Offline Spot Counter POS' : 'Online E-Commerce Order'}`, rightColX, y + 22);
      // Payment method only shown for spot billing counter invoices, not online orders
      if (isSpot) {
        doc.text(`Payment: ${order.paymentMethod || 'Cash'} (${order.paymentStatus || 'Paid'})`, rightColX, y + 27);
      }

      y += 38;

      // 3. Table of 10 Items per page
      const pageItems = items.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
      const tableRows = pageItems.map((item, idx) => {
        const globalIdx = page * itemsPerPage + idx + 1;
        const itemPrice = Number(item.price || 0);
        const itemQty = Number(item.quantity || 1);
        const itemTotal = Number(item.total || itemPrice * itemQty);

        return [
          globalIdx.toString(),
          item.name || 'Cracker Item',
          item.category || 'Standard',
          itemQty.toString(),
          `Rs. ${itemPrice.toFixed(2)}`,
          `Rs. ${itemTotal.toFixed(2)}`,
        ];
      });

      autoTable(doc, {
        startY: y,
        margin: { left: margin, right: margin },
        head: [['#', 'Crackers Description', 'Category', 'Qty', 'Unit Price', 'Total Amount']],
        body: tableRows.length > 0 ? tableRows : [['1', 'Cracker Item', 'General', '1', 'Rs. 0.00', 'Rs. 0.00']],
        theme: 'grid',
        styles: {
          font: 'times',
          fontSize: 9,
          cellPadding: 3.5,
          textColor: [30, 41, 59],
          lineColor: [226, 232, 240],
          lineWidth: 0.2,
        },
        headStyles: {
          fillColor: [225, 29, 72],
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          halign: 'center',
        },
        columnStyles: {
          0: { halign: 'center', cellWidth: 10 },
          1: { halign: 'left', cellWidth: 70 },
          2: { halign: 'left', cellWidth: 40 },
          3: { halign: 'center', cellWidth: 15 },
          4: { halign: 'right', cellWidth: 23 },
          5: { halign: 'right', cellWidth: 24 },
        },
      });

      y = (doc.lastAutoTable ? doc.lastAutoTable.finalY : y + 60) + 6;

      // 4. Financial Totals (On Last Page)
      if (page === totalPages - 1) {
        if (y > pageHeight - 55) {
          doc.addPage();
          doc.setFont('times', 'normal');
          y = margin + 10;
        }

        const summaryBoxX = pageWidth - margin - 75;
        const summaryBoxWidth = 75;

        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(203, 213, 225);
        doc.rect(summaryBoxX, y, summaryBoxWidth, 32, 'FD');

        doc.setFont('times', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);

        // Subtotal
        doc.text('Subtotal Amount:', summaryBoxX + 4, y + 6);
        doc.text(`Rs. ${Number(order.subtotal || 0).toFixed(2)}`, pageWidth - margin - 4, y + 6, { align: 'right' });

        // Delivery Charge
        doc.text('Delivery & Handling:', summaryBoxX + 4, y + 12);
        const delCharge = Number(order.deliveryCharge || 0);
        const deliveryText = delCharge > 0 ? `Rs. ${delCharge.toFixed(2)}` : 'Rs. 0.00 (FREE)';
        doc.text(deliveryText, pageWidth - margin - 4, y + 12, { align: 'right' });

        // Discount
        if (order.discount && Number(order.discount) > 0) {
          doc.setTextColor(22, 163, 74);
          doc.text('Discount Applied:', summaryBoxX + 4, y + 18);
          doc.text(`- Rs. ${Number(order.discount).toFixed(2)}`, pageWidth - margin - 4, y + 18, { align: 'right' });
        }

        // Grand Total Line
        doc.setDrawColor(225, 29, 72);
        doc.setLineWidth(0.4);
        doc.line(summaryBoxX, y + 22, pageWidth - margin, y + 22);

        doc.setFont('times', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(225, 29, 72);
        doc.text('GRAND TOTAL:', summaryBoxX + 4, y + 28);
        doc.text(`Rs. ${Number(order.grandTotal || 0).toFixed(2)}`, pageWidth - margin - 4, y + 28, { align: 'right' });

        // Left note box
        doc.setFont('times', 'italic');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 116, 139);
        doc.text('• Handle fireworks under adult supervision in open grounds.', margin + 4, y + 8);
        doc.text('• Certified safe & eco-friendly green formulation crackers.', margin + 4, y + 14);
        doc.text('• Goods once sold cannot be returned due to safety norms.', margin + 4, y + 20);
      }

      // 5. Footer (Exact required strings)
      const footerY = pageHeight - margin;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.line(margin, footerY - 8, pageWidth - margin, footerY - 8);

      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(225, 29, 72);
      doc.text('Thanks for shopping with 5star crackers', pageWidth / 2, footerY - 3, { align: 'center' });

      doc.setFont('times', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text('5starcrackers.vercel.app', pageWidth / 2, footerY + 2, { align: 'center' });
    }

    // Trigger direct download with fallback
    const fileName = `5star_Crackers_Invoice_${order.orderNumber || 'Order'}.pdf`;

    try {
      doc.save(fileName);
    } catch (saveError) {
      // Fallback to blob url click
      const blob = doc.output('blob');
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    }

    return true;
  } catch (error) {
    console.error('Invoice PDF generation error:', error);
    return false;
  }
}
