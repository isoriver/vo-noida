import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req) {
  const { name, email, phone, requirements } = await req.json()

  await Promise.all([
    // Lead notification to owner
    resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: 'blankalivestream@gmail.com',
      reply_to: email,
      subject: `New Lead | ${email} | Virtual Office Bangalore`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:24px;">
          <h2 style="color:#1d4ed8;margin:0 0 20px;">New Lead Received</h2>
          <table cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-size:14px;color:#6b7280;width:120px;">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111827;font-weight:600;">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-size:14px;color:#6b7280;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111827;font-weight:600;">${email}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-size:14px;color:#6b7280;">Phone</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111827;font-weight:600;">+91 ${phone}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:14px;color:#6b7280;vertical-align:top;">Requirements</td>
              <td style="padding:10px 0;font-size:14px;color:#111827;">${requirements || '—'}</td>
            </tr>
          </table>
          <a href="mailto:${email}" style="display:inline-block;margin-top:24px;background:#1d4ed8;color:#fff;text-decoration:none;padding:10px 20px;border-radius:6px;font-size:14px;font-weight:bold;">Reply to Lead</a>
        </div>
      `,
    }),

    // Welcome email to user
    resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: email,
      subject: 'We received your query — Virtual Office Bangalore',
      html: `
        <!DOCTYPE html>
        <html>
          <body style="margin:0;padding:0;background:#f9fafb;font-family:Arial,sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:32px 16px;">
              <tr>
                <td align="center">
                  <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);max-width:600px;width:100%;">

                    <!-- Header -->
                    <tr>
                      <td style="background:#1d4ed8;padding:28px 32px;">
                        <p style="margin:0;color:#ffffff;font-size:20px;font-weight:bold;">🏢 Virtual Office Bangalore</p>
                        <p style="margin:6px 0 0;color:#bfdbfe;font-size:13px;">India's #1 Virtual Office Platform</p>
                      </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                      <td style="padding:32px;">
                        <p style="margin:0 0 8px;font-size:22px;font-weight:bold;color:#111827;">Hi ${name},</p>
                        <p style="margin:0 0 24px;font-size:15px;color:#4b5563;line-height:1.6;">
                          Thank you for reaching out! We've received your query and are excited to connect with you. Our team will get back to you within <strong>24 hours</strong>.
                        </p>

                        <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;" />

                        <p style="margin:0 0 12px;font-size:16px;font-weight:bold;color:#111827;">What we offer</p>
                        <table cellpadding="0" cellspacing="0" width="100%">
                          <tr>
                            <td style="padding:8px 0;font-size:14px;color:#374151;">📬 &nbsp;Mail &amp; Courier Handling</td>
                            <td style="padding:8px 0;font-size:14px;color:#374151;">👥 &nbsp;Meeting Rooms on Demand</td>
                          </tr>
                          <tr>
                            <td style="padding:8px 0;font-size:14px;color:#374151;">📄 &nbsp;GST Registration Support</td>
                            <td style="padding:8px 0;font-size:14px;color:#374151;">🏢 &nbsp;Company Registration Address</td>
                          </tr>
                          <tr>
                            <td style="padding:8px 0;font-size:14px;color:#374151;">📍 &nbsp;Prime Bangalore Locations</td>
                            <td style="padding:8px 0;font-size:14px;color:#374151;">💰 &nbsp;Save up to 80% vs Physical Office</td>
                          </tr>
                        </table>

                        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;" />

                        <p style="margin:0 0 12px;font-size:16px;font-weight:bold;color:#111827;">Our top locations</p>
                        <p style="margin:0 0 20px;font-size:14px;color:#4b5563;line-height:1.8;">
                          MG Road &nbsp;·&nbsp; Indiranagar &nbsp;·&nbsp; Koramangala &nbsp;·&nbsp; Whitefield &nbsp;·&nbsp; HSR Layout &nbsp;·&nbsp; Bellandur
                        </p>

                        <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;" />

                        <p style="margin:0 0 12px;font-size:16px;font-weight:bold;color:#111827;">Reach us directly</p>
                        <p style="margin:0 0 20px;font-size:14px;color:#4b5563;">Can't wait? You can connect with us right now:</p>
                        <table cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="padding-right:12px;">
                              <a href="tel:8882735038" style="display:inline-block;background:#1d4ed8;color:#ffffff;text-decoration:none;padding:10px 20px;border-radius:6px;font-size:14px;font-weight:bold;">
                                📞 Call Us
                              </a>
                            </td>
                            <td>
                              <a href="https://wa.me/919559556968?text=Hi" style="display:inline-block;background:#25D366;color:#ffffff;text-decoration:none;padding:10px 20px;border-radius:6px;font-size:14px;font-weight:bold;">
                                💬 WhatsApp Us
                              </a>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background:#f3f4f6;padding:20px 32px;text-align:center;">
                        <p style="margin:0;font-size:12px;color:#9ca3af;">© 2026 Virtual Office Bangalore. All rights reserved.</p>
                        <p style="margin:4px 0 0;font-size:12px;color:#9ca3af;">contact@virtualofficebangalore.in &nbsp;·&nbsp; 8882735038</p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    }),
  ])

  return Response.json({ success: true })
}
