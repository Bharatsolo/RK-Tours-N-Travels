import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();

        // Build the WhatsApp message
        const message = `� *New Quote Request!*
━━━━━━━━━━━━━━━━━
👤 *Name:* ${data.name}
📱 *Phone:* ${data.phone}
📧 *Email:* ${data.email || 'Not provided'}
🏖️ *Destination:* ${data.destination || 'Not decided yet'}
📅 *Travel:* ${data.travelDate || 'Flexible'} → ${data.returnDate || 'Flexible'}
👥 *Travellers:* ${data.adults} Adults, ${data.children} Children
💰 *Budget:* ${data.budget || 'Flexible'}
🏨 *Stay:* ${data.accommodation || 'Any'}
💬 *Message:* ${data.message || 'Please share the best quote'}
━━━━━━━━━━━━━━━━━
_Sent from rktours.vercel.app_`;

        // Send via Green API
        const instanceId = process.env.GREEN_API_INSTANCE;
        const apiToken = process.env.GREEN_API_TOKEN;
        const ownerPhone = process.env.OWNER_WHATSAPP;

        if (instanceId && apiToken && ownerPhone) {
            const url = `https://api.green-api.com/waInstance${instanceId}/sendMessage/${apiToken}`;

            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chatId: `${ownerPhone}@c.us`,
                    message: message
                })
            });

            const result = await response.json();
            console.log('WhatsApp sent:', result);
        } else {
            console.log('Green API not configured, logging quote:');
            console.log(message);
        }

        return NextResponse.json({ success: true, message: 'Quote request received!' });
    } catch (error) {
        console.error('Quote API error:', error);
        return NextResponse.json({ success: false, message: 'Something went wrong' }, { status: 500 });
    }
}
