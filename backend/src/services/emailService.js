import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER || 'zeeshandivanextechnologies@gmail.com',
    pass: process.env.SMTP_PASS || 'gisptjrhzlmgueug',
  },
});

export const sendOtpEmail = async (toEmail, otpCode, userName = 'Valued Customer') => {
  try {
    const mailOptions = {
      from: `"ShopKart Support" <${process.env.SMTP_USER || 'zeeshandivanextechnologies@gmail.com'}>`,
      to: toEmail,
      subject: `Your One-Time Verification Code for ShopKart: ${otpCode}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Your One-Time Verification Code</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
          <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f6f8; padding: 30px 12px;">
            <tr>
              <td align="center">
                <!-- Main Card (American Express Banking Style) -->
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; background: #ffffff; border-radius: 6px; overflow: hidden; box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08); border: 1px solid #e2e8f0;">
                  
                  <!-- Top Brand Header Bar with App Logo -->
                  <tr>
                    <td style="background-color: #ffffff; padding: 20px 28px; border-bottom: 1px solid #f1f5f9;">
                      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                        <tr>
                          <td align="left" valign="middle">
                            <!-- ShopKart App Logo Badge -->
                            <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                              <tr>
                                <td style="background: linear-gradient(135deg, #2874F0 0%, #1754c0 100%); width: 44px; height: 44px; border-radius: 12px; text-align: center; vertical-align: middle; box-shadow: 0 4px 10px rgba(40, 116, 240, 0.25);">
                                  <span style="font-size: 22px; line-height: 44px;">🛍️</span>
                                </td>
                                <td style="padding-left: 12px; vertical-align: middle;">
                                  <span style="font-size: 22px; font-weight: 800; color: #1e293b; letter-spacing: -0.5px; display: block; line-height: 22px;">Shop<span style="color: #2874F0;">Kart</span></span>
                                  <span style="font-size: 11px; font-weight: 600; color: #64748b; letter-spacing: 0.5px; text-transform: uppercase;">Official E-Commerce</span>
                                </td>
                              </tr>
                            </table>
                          </td>
                          <td align="right" valign="middle">
                            <span style="display: inline-block; background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px;">
                              Verified Request
                            </span>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Top Blue Textured / Gradient Banner -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #006fcf 0%, #00469b 100%); padding: 24px 28px; text-align: left;">
                      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                        <tr>
                          <!-- Information Circle Icon -->
                          <td width="44" valign="middle" style="vertical-align: middle;">
                            <div style="width: 38px; height: 38px; border-radius: 50%; border: 2.5px solid #ffffff; text-align: center; line-height: 36px; color: #ffffff; font-size: 22px; font-weight: bold; font-family: serif, Georgia, 'Times New Roman';">
                              i
                            </div>
                          </td>
                          <!-- Title Text -->
                          <td style="padding-left: 14px; vertical-align: middle;">
                            <h2 style="margin: 0; color: #ffffff; font-size: 18.5px; font-weight: 600; line-height: 24px; letter-spacing: -0.2px;">
                              Your One-Time Verification Code for Online Servicing
                            </h2>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Body Content Area -->
                  <tr>
                    <td style="padding: 34px 34px 15px 34px; background-color: #ffffff;">
                      <h3 style="margin: 0 0 16px 0; color: #006fcf; font-size: 18px; font-weight: 700; line-height: 24px;">
                        Here is your one-time verification code.
                      </h3>
                      
                      <p style="margin: 0 0 14px 0; color: #333333; font-size: 14.5px; line-height: 22px;">
                        We will never call to ask for this code. Do not share it with anyone calling you directly.
                      </p>

                      <p style="margin: 0 0 28px 0; color: #333333; font-size: 14.5px; line-height: 22px;">
                        Use this code to continue with your online registration and servicing request:
                      </p>

                      <!-- Center Verification Code Section -->
                      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 10px 0 35px 0;">
                        <tr>
                          <td align="center" style="text-align: center;">
                            <div style="font-size: 15px; color: #333333; font-weight: 500; margin-bottom: 8px;">
                              One-Time Verification Code:
                            </div>
                            <div style="font-size: 42px; font-weight: 800; color: #006fcf; letter-spacing: 6px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
                              ${otpCode}
                            </div>
                          </td>
                        </tr>
                      </table>

                      <!-- Disclaimer & Notice -->
                      <p style="margin: 0 0 14px 0; color: #333333; font-size: 13.5px; line-height: 20px;">
                        If you did not make this request, please <a href="mailto:support@shopkart.com" style="color: #006fcf; text-decoration: underline; font-weight: 500;">contact us</a>.
                      </p>

                      <p style="margin: 0 0 24px 0; color: #333333; font-size: 13.5px; line-height: 20px;">
                        Please know this will not change the current password you use to log into your ShopKart online Account.
                      </p>
                    </td>
                  </tr>

                  <!-- Bottom Blue Brand Banner (American Express "Don't Live Life Without It" Signature Style) -->
                  <tr>
                    <td style="background: #00175a; padding: 18px 24px; text-align: center;">
                      <div style="color: #ffffff; font-size: 13.5px; font-weight: 400; letter-spacing: 0.5px;">
                        <span style="font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; font-size: 12px; color: #94a3b8;">DON'T</span> 
                        <span style="font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-size: 16px; font-weight: 600; color: #ffffff; margin: 0 2px;">shop</span> 
                        <span style="font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; font-size: 12px; color: #94a3b8;">WITHOUT IT</span>
                        <span style="color: #64748b; font-size: 10px; margin-left: 3px;">™</span>
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email Service] OTP successfully sent to ${toEmail}: MessageID=${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`[Email Service] Failed to send OTP email to ${toEmail}:`, error.message);
    return { success: false, error: error.message };
  }
};

export default { sendOtpEmail };
