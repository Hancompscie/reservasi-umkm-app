const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER;

let client = null;

if (accountSid && authToken && accountSid !== 'your_twilio_sid') {
    client = twilio(accountSid, authToken);
}

function getStatusMessage(status) {
    const messages = {
        pending: 'menunggu konfirmasi dari kami',
        confirmed: 'telah KONFIRMASI. Kami tunggu kedatangan Anda',
        cancelled: 'DIBATALKAN. Jika ini kesalahan, silakan hubungi kami',
        completed: 'telah SELESAI. Terima kasih sudah menggunakan layanan kami'
    };
    return messages[status] || status;
}

function formatPhoneNumber(phone) {
    let formatted = phone.toString().trim();
    if (formatted.startsWith('0')) {
        formatted = '62' + formatted.substring(1);
    }
    if (!formatted.startsWith('62') && !formatted.startsWith('+')) {
        formatted = '62' + formatted;
    }
    if (!formatted.startsWith('+')) {
        formatted = '+' + formatted;
    }
    return formatted;
}

async function sendWhatsAppNotification({ to, name, date, time, service, status }) {
    try {
        if (!client) {
            console.log('WhatsApp client not configured. Skipping notification.');
            return false;
        }
        
        if (!to || to.length < 10) {
            console.log('Invalid phone number:', to);
            return false;
        }
        
        const formattedPhone = formatPhoneNumber(to);
        const statusMessage = getStatusMessage(status);
        
        const messageBody = `Halo ${name}!\n\nReservasi Anda untuk layanan "${service}" pada tanggal ${date} jam ${time} berstatus: ${statusMessage}\n\nTerima kasih telah menggunakan layanan kami.\n\n- Tim Reservasi`;
        
        const message = await client.messages.create({
            body: messageBody,
            from: `whatsapp:${whatsappNumber}`,
            to: `whatsapp:${formattedPhone}`
        });
        
        console.log(`WhatsApp message sent: ${message.sid}`);
        return true;
        
    } catch (error) {
        console.error('WhatsApp notification failed:', error.message);
        return false;
    }
}

async function sendBulkWhatsApp(recipients, customMessage) {
    const results = [];
    for (const recipient of recipients) {
        try {
            if (!client) {
                results.push({ recipient: recipient.phone, success: false, error: 'WhatsApp not configured' });
                continue;
            }
            
            const formattedPhone = formatPhoneNumber(recipient.phone);
            const message = await client.messages.create({
                body: customMessage,
                from: `whatsapp:${whatsappNumber}`,
                to: `whatsapp:${formattedPhone}`
            });
            results.push({ recipient: recipient.phone, success: true, sid: message.sid });
        } catch (error) {
            results.push({ recipient: recipient.phone, success: false, error: error.message });
        }
    }
    return results;
}

module.exports = { sendWhatsAppNotification, sendBulkWhatsApp, formatPhoneNumber };