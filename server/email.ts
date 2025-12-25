import nodemailer from 'nodemailer';

const gmailUser = process.env.GMAIL_USER || '';
const gmailPassword = process.env.GMAIL_PASSWORD || '';

if (!gmailUser || !gmailPassword) {
  console.warn('[Email] Gmail credentials not found in environment variables');
}

// Create transporter for Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: gmailUser,
    pass: gmailPassword,
  },
});

/**
 * Email templates for different languages
 */
const emailTemplates = {
  ar: {
    subject: 'شكراً لشرائك من IT Elura 34a Akademy! 🎉',
    body: (customerName: string, downloadUrl: string, productName: string) => `
      <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: #ffffff; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #22D3EE; font-size: 32px; margin: 0;">IT Elura 34a Akademy</h1>
          <p style="color: #4ADE80; font-size: 18px; margin-top: 10px;">شكراً لثقتك بنا! 🎉</p>
        </div>
        
        <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #22D3EE; font-size: 24px; margin-top: 0;">مرحباً ${customerName}،</h2>
          <p style="font-size: 16px; line-height: 1.6; color: #e0e0e0;">
            تم استلام طلبك بنجاح! نشكرك على شراء <strong style="color: #4ADE80;">${productName}</strong> من أكاديميتنا.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #e0e0e0;">
            يمكنك الآن تحميل الكتاب والبدء في رحلة التعلم والنجاح في امتحان Sachkunde §34a.
          </p>
        </div>

        <div style="text-align: center; margin: 30px 0;">
          <a href="${downloadUrl}" style="display: inline-block; background: linear-gradient(135deg, #22D3EE 0%, #4ADE80 100%); color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: bold; box-shadow: 0 4px 15px rgba(34, 211, 238, 0.3);">
            تحميل الكتاب الآن 📥
          </a>
        </div>

        <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin-top: 20px;">
          <h3 style="color: #22D3EE; font-size: 18px; margin-top: 0;">معلومات مهمة:</h3>
          <ul style="font-size: 14px; line-height: 1.8; color: #e0e0e0;">
            <li>رابط التحميل صالح لمدة 30 يوماً</li>
            <li>يمكنك تحميل الملف عدة مرات خلال هذه الفترة</li>
            <li>احتفظ بهذا الإيميل للرجوع إليه لاحقاً</li>
          </ul>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
          <p style="font-size: 14px; color: #888888;">
            إذا كان لديك أي استفسار، تواصل معنا:
          </p>
          <p style="font-size: 14px; color: #22D3EE;">
            📧 elura.sicherheit@gmail.com<br>
            📱 +4917682129469
          </p>
        </div>

        <div style="text-align: center; margin-top: 20px;">
          <p style="font-size: 12px; color: #666666;">
            © 2024 IT Elura 34a Akademy - جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    `,
  },
  de: {
    subject: 'Vielen Dank für Ihren Kauf bei IT Elura 34a Akademy! 🎉',
    body: (customerName: string, downloadUrl: string, productName: string) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: #ffffff; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #22D3EE; font-size: 32px; margin: 0;">IT Elura 34a Akademy</h1>
          <p style="color: #4ADE80; font-size: 18px; margin-top: 10px;">Vielen Dank für Ihr Vertrauen! 🎉</p>
        </div>
        
        <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #22D3EE; font-size: 24px; margin-top: 0;">Hallo ${customerName},</h2>
          <p style="font-size: 16px; line-height: 1.6; color: #e0e0e0;">
            Ihre Bestellung wurde erfolgreich empfangen! Vielen Dank für den Kauf von <strong style="color: #4ADE80;">${productName}</strong> bei unserer Akademie.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #e0e0e0;">
            Sie können das Buch jetzt herunterladen und mit Ihrer Lernreise für die Sachkunde §34a Prüfung beginnen.
          </p>
        </div>

        <div style="text-align: center; margin: 30px 0;">
          <a href="${downloadUrl}" style="display: inline-block; background: linear-gradient(135deg, #22D3EE 0%, #4ADE80 100%); color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: bold; box-shadow: 0 4px 15px rgba(34, 211, 238, 0.3);">
            Buch jetzt herunterladen 📥
          </a>
        </div>

        <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin-top: 20px;">
          <h3 style="color: #22D3EE; font-size: 18px; margin-top: 0;">Wichtige Informationen:</h3>
          <ul style="font-size: 14px; line-height: 1.8; color: #e0e0e0;">
            <li>Der Download-Link ist 30 Tage gültig</li>
            <li>Sie können die Datei während dieser Zeit mehrmals herunterladen</li>
            <li>Bewahren Sie diese E-Mail für zukünftige Referenz auf</li>
          </ul>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
          <p style="font-size: 14px; color: #888888;">
            Bei Fragen kontaktieren Sie uns:
          </p>
          <p style="font-size: 14px; color: #22D3EE;">
            📧 elura.sicherheit@gmail.com<br>
            📱 +4917682129469
          </p>
        </div>

        <div style="text-align: center; margin-top: 20px;">
          <p style="font-size: 12px; color: #666666;">
            © 2024 IT Elura 34a Akademy - Alle Rechte vorbehalten
          </p>
        </div>
      </div>
    `,
  },
  en: {
    subject: 'Thank you for your purchase from IT Elura 34a Akademy! 🎉',
    body: (customerName: string, downloadUrl: string, productName: string) => `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: #ffffff; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #22D3EE; font-size: 32px; margin: 0;">IT Elura 34a Akademy</h1>
          <p style="color: #4ADE80; font-size: 18px; margin-top: 10px;">Thank you for your trust! 🎉</p>
        </div>
        
        <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #22D3EE; font-size: 24px; margin-top: 0;">Hello ${customerName},</h2>
          <p style="font-size: 16px; line-height: 1.6; color: #e0e0e0;">
            Your order has been received successfully! Thank you for purchasing <strong style="color: #4ADE80;">${productName}</strong> from our academy.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #e0e0e0;">
            You can now download the book and start your learning journey for the Sachkunde §34a exam.
          </p>
        </div>

        <div style="text-align: center; margin: 30px 0;">
          <a href="${downloadUrl}" style="display: inline-block; background: linear-gradient(135deg, #22D3EE 0%, #4ADE80 100%); color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: bold; box-shadow: 0 4px 15px rgba(34, 211, 238, 0.3);">
            Download Book Now 📥
          </a>
        </div>

        <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 8px; margin-top: 20px;">
          <h3 style="color: #22D3EE; font-size: 18px; margin-top: 0;">Important Information:</h3>
          <ul style="font-size: 14px; line-height: 1.8; color: #e0e0e0;">
            <li>Download link is valid for 30 days</li>
            <li>You can download the file multiple times during this period</li>
            <li>Keep this email for future reference</li>
          </ul>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
          <p style="font-size: 14px; color: #888888;">
            If you have any questions, contact us:
          </p>
          <p style="font-size: 14px; color: #22D3EE;">
            📧 elura.sicherheit@gmail.com<br>
            📱 +4917682129469
          </p>
        </div>

        <div style="text-align: center; margin-top: 20px;">
          <p style="font-size: 12px; color: #666666;">
            © 2024 IT Elura 34a Akademy - All rights reserved
          </p>
        </div>
      </div>
    `,
  },
};

/**
 * Send order confirmation email with download link
 */
export async function sendOrderConfirmationEmail({
  customerEmail,
  customerName,
  productName,
  downloadUrl,
  language = 'en',
}: {
  customerEmail: string;
  customerName: string;
  productName: string;
  downloadUrl: string;
  language?: 'ar' | 'de' | 'en';
}) {
  try {
    const template = emailTemplates[language] || emailTemplates.en;
    
    const mailOptions = {
      from: `"IT Elura 34a Akademy" <${gmailUser}>`,
      to: customerEmail,
      subject: template.subject,
      html: template.body(customerName, downloadUrl, productName),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('[Email] Order confirmation sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('[Email] Error sending order confirmation:', error);
    throw error;
  }
}

/**
 * Test email connection
 */
export async function testEmailConnection() {
  try {
    await transporter.verify();
    console.log('[Email] Connection verified successfully');
    return true;
  } catch (error) {
    console.error('[Email] Connection verification failed:', error);
    return false;
  }
}
