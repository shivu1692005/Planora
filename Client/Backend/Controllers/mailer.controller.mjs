import otpModel from "../Models/otp.model.mjs";
import transporter from "../Config/mailer.config.mjs";

export const sendOtp = async (req, res) => {
  try {
    const email = req.params.email;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await otpModel.deleteMany({ email });
    await otpModel.create({ email, otp });

    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: "EvenueFy Password Reset - OTP Verification",
      html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 10px; padding: 20px; background-color: #f9f9f9;">
            <h2 style=" font-family: 'Trebuchet MS', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; color: #6a1b9a; font-size: 24px; font-family: Arial, sans-serif; position: relative; margin: 20px 0;">
                <span style="border-bottom: 3px solid #6a1b9a; padding-bottom: 5px;">
                     Evenuefy Event Ecommerce
                </span>
            </h2>

            <p>Hello,</p>
            <p>We received a request to reset your <b>EvenueFy</b> account password. Please use the One-Time Password (OTP) below to proceed:</p>
            <div style="text-align: center; margin: 30px 0;">
                <span style="font-size: 28px; font-weight: bold; color: #333; background: #eee; padding: 10px 20px; border-radius: 8px; letter-spacing: 2px;">
                ${otp}
                </span>
            </div>
            <p style="text-align: center; color: #555;">This OTP is valid for <b>5 minutes</b>.</p>
            <p>If you did not request a password reset, please ignore this email. Your account remains secure.</p>
            <br/>
            <p>Best regards,</p>
            <p><b>EvenueFy Support Team</b></p>
            <hr style="margin: 20px 0;"/>
            <p style="font-size: 12px; color: #888; text-align: center;">
                This is an automated message. Please do not reply to this email.
            </p>
            </div>
        `,
    });

    return res.status(201).json({
      success: true,
      messageId: info.messageId,
      message: "Otp Send SuccessFully To your Email",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error while Sending Otp",
      error: error.message,
    });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP required",
      });
    }

    const record = await otpModel.findOne({ email, otp });
    if (!record) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    await otpModel.deleteMany({ email });
    return res.status(200).json({
      success: true,
      message: "OTP verified",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Error while Verifing OTP",
      error: error.message,
    });
  }
};

export const sendWelcomeEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: "✨ Welcome to the Inner Circle - EvenueFy",
      html: `
        <div style="background-color: #050505; padding: 40px 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
          <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #0a0a0a; border-radius: 32px; overflow: hidden; border: 1px solid #1a1a1a; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
            
            <!-- Hero Header -->
            <tr>
              <td style="padding: 50px 40px 20px 40px; text-align: center;">
                <h1 style="margin: 0; font-size: 32px; font-weight: 900; letter-spacing: -1px; color: #ffffff;">
                  <span style="background: linear-gradient(to right, #f97316, #ec4899, #a855f7); -webkit-background-clip: text; color: #a855f7;">EvenueFy</span>
                </h1>
                <p style="margin: 10px 0 0 0; font-size: 14px; text-transform: uppercase; tracking: 3px; color: #555; font-weight: bold; letter-spacing: 3px;">
                  The Future of Experience
                </p>
              </td>
            </tr>

            <!-- Main Content -->
            <tr>
              <td style="padding: 20px 50px 40px 50px; text-align: center;">
                <h2 style="font-size: 24px; color: #ffffff; margin-bottom: 20px; font-weight: 700;">Welcome to the Stage, 👋</h2>
                <p style="font-size: 16px; line-height: 1.8; color: #888888; margin-bottom: 30px;">
                  We are thrilled to have you join our global community of event enthusiasts. Your account is officially active. Step inside to discover a world where every moment is a masterpiece.
                </p>

                <!-- Call to Action -->
                <div style="margin: 40px 0;">
                  <a href="${process.env.CLIENT_URL}/login" style="background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 800; padding: 18px 45px; border-radius: 16px; display: inline-block; box-shadow: 0 10px 25px rgba(168, 85, 247, 0.4);">
                    EXPLORE YOUR DASHBOARD
                  </a>
                </div>

                <p style="font-size: 14px; color: #555; margin-top: 30px; font-style: italic;">
                  "Planning is just the beginning. Celebrating is where the magic happens."
                </p>
              </td>
            </tr>

            <!-- Features Grid (Subtle) -->
            <tr>
              <td style="padding: 0 50px 40px 50px;">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-top: 1px solid #1a1a1a; pt: 30px;">
                  <tr>
                    <td style="padding-top: 30px;">
                      <div style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 5px;">⚡ Lightning Fast</div>
                      <div style="color: #555; font-size: 12px;">Secure booking in seconds.</div>
                    </td>
                    <td style="padding-top: 30px;">
                      <div style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 5px;">💎 Premium Access</div>
                      <div style="color: #555; font-size: 12px;">Curated events worldwide.</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color: #0f0f0f; padding: 40px; text-align: center; border-top: 1px solid #1a1a1a;">
                <p style="margin: 0; font-size: 12px; color: #444; line-height: 1.5;">
                  You are receiving this because you signed up for EvenueFy.<br>
                  © ${new Date().getFullYear()} EvenueFy Global Inc. Surat, India.
                </p>
                <div style="margin-top: 20px;">
                  <span style="color: #333; font-size: 11px; text-transform: uppercase; font-weight: 900;">Secure • Global • Exclusive</span>
                </div>
              </td>
            </tr>
          </table>
          
          <table align="center" width="600" style="margin-top: 20px;">
            <tr>
              <td style="text-align: center; font-size: 11px; color: #333;">
                This is an automated system message. Please do not reply directly to this email.
              </td>
            </tr>
          </table>
        </div>
      `,
    });

    return res.status(201).json({
      success: true,
      messageId: info.messageId,
      email,
      message: "Welcome Email Sent Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error while sending Welcome Email",
      error: error.message,
    });
  }
};
export const sendOrganizerWelcomeEmail = async (req, res) => {
  try {
    const { email } = req.user;

    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: "💎 The Stage is Yours – EvenueFy Organizer Partnership",
      html: `
        <div style="background-color: #050505; padding: 50px 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #ffffff;">
          <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 650px; background-color: #0a0a0a; border-radius: 40px; overflow: hidden; border: 1px solid #1a1a1a; box-shadow: 0 30px 60px rgba(0,0,0,0.8);">
            
            <!-- Premium Header -->
            <tr>
              <td style="padding: 60px 50px 30px 50px; text-align: center;">
                <div style="display: inline-block; padding: 8px 20px; border-radius: 100px; background: rgba(168, 85, 247, 0.1); border: 1px solid rgba(168, 85, 247, 0.2); margin-bottom: 25px;">
                  <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 3px; color: #a855f7; font-weight: 900;">Partner Network</span>
                </div>
                <h1 style="margin: 0; font-size: 36px; font-weight: 900; letter-spacing: -1.5px; line-height: 1.1;">
                  Welcome to the <br/>
                  <span style="background: linear-gradient(to right, #f97316, #ec4899, #a855f7); color: #ec4899;">Creator Circle</span>
                </h1>
              </td>
            </tr>

            <!-- Body Content -->
            <tr>
              <td style="padding: 0 60px 40px 60px; text-align: left;">
                <p style="font-size: 18px; color: #ffffff; font-weight: 600; margin-bottom: 15px;">Hello Creator,</p>
                <p style="font-size: 16px; line-height: 1.8; color: #888888; margin-bottom: 30px;">
                  Your application to the <strong>EvenueFy Organizer Program</strong> has been approved. You are no longer just a user; you are a partner in crafting unforgettable experiences.
                </p>

                <!-- Feature Highlights -->
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 40px;">
                  <tr>
                    <td style="padding: 20px; background: #0f0f0f; border-radius: 20px; border: 1px solid #1a1a1a;">
                      <div style="color: #f97316; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">Your New Capabilities:</div>
                      <div style="color: #cccccc; font-size: 15px; margin-bottom: 8px;">• Professional Event Architecture Tools</div>
                      <div style="color: #cccccc; font-size: 15px; margin-bottom: 8px;">• Real-time Analytics & Attendee Insights</div>
                      <div style="color: #cccccc; font-size: 15px;">• Global Visibility to EvenueFy Users</div>
                    </td>
                  </tr>
                </table>

                <!-- Primary CTA -->
                <div style="text-align: center; margin-bottom: 40px;">
                  <a href="${process.env.CLIENT_URL}/organizer/dashboard" style="background: #ffffff; color: #000000; text-decoration: none; font-size: 16px; font-weight: 900; padding: 20px 45px; border-radius: 20px; display: inline-block; box-shadow: 0 15px 35px rgba(255, 255, 255, 0.1); text-transform: uppercase; letter-spacing: 1px;">
                    Enter Organizer Suite
                  </a>
                </div>

                <p style="font-size: 14px; line-height: 1.6; color: #555555; text-align: center;">
                  Every grand celebration begins with a single plan. <br/>
                  <strong>We provide the tools. You provide the magic.</strong>
                </p>
              </td>
            </tr>

            <!-- Footer Meta -->
            <tr>
              <td style="background-color: #080808; padding: 40px 60px; text-align: center; border-top: 1px solid #1a1a1a;">
                <p style="margin: 0; font-size: 12px; color: #333333; line-height: 1.5; text-transform: uppercase; letter-spacing: 1px; font-weight: bold;">
                  EvenueFy Organizer Division • Surat, India
                </p>
                <p style="margin: 10px 0 0 0; font-size: 11px; color: #222;">
                  © ${new Date().getFullYear()} EvenueFy Global Inc. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
          
          <!-- System Note -->
          <table align="center" width="650" style="margin-top: 25px;">
            <tr>
              <td style="text-align: center; font-size: 10px; color: #222; text-transform: uppercase; letter-spacing: 1px;">
                Secure Communication • Encryption Active • Do Not Reply
              </td>
            </tr>
          </table>
        </div>
      `,
    });

    return res.status(201).json({
      success: true,
      messageId: info.messageId,
      email,
      message: "Organizer Welcome Email Sent Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error while sending Organizer Welcome Email",
      error: error.message,
    });
  }
};