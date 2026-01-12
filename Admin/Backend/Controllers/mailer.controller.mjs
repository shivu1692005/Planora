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
                     EvenueFy Event Ecommerce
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
      subject: "🎉 Welcome to EvenueFy Event Ecommerce!",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: auto; border-radius: 16px; padding: 25px; background: linear-gradient(135deg, #faf7ff, #f3eaff); border: 1px solid #e0d4f7; box-shadow: 0 6px 18px rgba(106, 27, 154, 0.15);">
          
          <!-- Header -->
          <h1 style="text-align: center; font-size: 30px; font-weight: 800; color: #6a1b9a; margin-bottom: 10px; letter-spacing: 1px;">
            Welcome to <span style="color: #9c27b0;">EvenueFy</span>
          </h1>
          <p style="text-align: center; font-size: 16px; color: #555; margin-bottom: 30px;">
            Where every event becomes unforgettable ✨
          </p>

          <!-- Body -->
          <div style="background: #fff; border-radius: 12px; padding: 25px; border: 1px solid #eee; text-align: center;">
            <p style="font-size: 16px; color: #444; line-height: 1.6;">
              Hi there 👋,<br/>
              We're thrilled to have you with us! Your <b>EvenueFy account</b> is ready, and you're about to step into a world where event management is <b>simple, smart, and stylish</b>.  
            </p>

            <div style="margin: 30px 0;">
              <a href="${process.env.CLIENT_URL}/login" style="display: inline-block; background: linear-gradient(135deg, #6a1b9a, #9c27b0); color: #fff; text-decoration: none; font-weight: bold; padding: 14px 32px; border-radius: 50px; font-size: 16px; box-shadow: 0 4px 12px rgba(106,27,154,0.4); transition: 0.3s;">
                🚀 Get Started
              </a>
            </div>

            <p style="font-size: 14px; color: #666; margin-top: 20px;">
              We're here to make your event journey <b>smooth, vibrant, and unforgettable</b>.  
            </p>
          </div>

          <!-- Footer -->
          <p style="text-align: center; color: #888; font-size: 12px; margin-top: 30px;">
            Cheers,<br/> <b>EvenueFy Support Team</b>
          </p>
          <hr style="margin: 25px 0; border: none; border-top: 1px solid #ddd;"/>
          <p style="font-size: 11px; color: #aaa; text-align: center;">
            This is an automated email. Please do not reply.
          </p>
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
      subject: "🌟 Officially Welcome – EvenueFy Organizer Program",
      html: `
        <div style="font-family: 'Poppins', 'Segoe UI', sans-serif; max-width: 720px; margin: auto; border-radius: 18px; overflow: hidden; background: #f4f2fa; border: 1px solid #e5ddf7; box-shadow: 0 10px 28px rgba(106, 27, 154, 0.2);">
          
          <!-- Banner -->
          <div style="background: linear-gradient(135deg, #6a1b9a, #9c27b0); color: white; text-align: center; padding: 40px 25px;">
            <h1 style="font-size: 30px; font-weight: 800; margin: 0; letter-spacing: 1px;">
              Welcome to the <span style="color: #ffd54f;">Organizer Circle</span>
            </h1>
            <p style="font-size: 15px; margin-top: 10px; color: #f8e9ff;">
              You're now an official <b>EvenueFy Organizer Partner</b>
            </p>
          </div>

          <!-- Body -->
          <div style="background: #fff; padding: 35px; text-align: left;">
            <p style="font-size: 16px; color: #333; line-height: 1.7;">
              Dear Organizer 👋,<br/><br/>
              Congratulations on joining our <b>exclusive community of event creators</b>.  
              This isn’t just an account upgrade — it’s your gateway to building <b>extraordinary experiences</b> with EvenueFy.  
            </p>

            <!-- Highlight Box -->
            <div style="margin: 25px 0; background: #faf7ff; border-left: 5px solid #6a1b9a; padding: 18px; border-radius: 8px;">
              <p style="font-size: 15px; color: #444; margin: 0;">
                ✅ Create professional-grade events effortlessly<br/>
                ✅ Manage bookings & attendees with powerful tools<br/>
                ✅ Boost your brand’s visibility & grow your audience
              </p>
            </div>

            <!-- CTA -->
            <div style="text-align: center; margin: 35px 0;">
              <a href="${process.env.CLIENT_URL}/organizer/dashboard" style="display: inline-block; background: #ffd54f; color: #6a1b9a; text-decoration: none; font-weight: 700; padding: 14px 36px; border-radius: 50px; font-size: 16px; box-shadow: 0 6px 16px rgba(255,213,79,0.4); transition: all 0.3s;">
                🚀 Launch Organizer Dashboard
              </a>
            </div>

            <p style="font-size: 15px; color: #555; line-height: 1.7; text-align: center;">
              Together, let’s make events more <b>memorable, impactful, and successful</b>.
            </p>
          </div>

          <!-- Footer -->
          <div style="background: #fafafa; padding: 20px; text-align: center; border-top: 1px solid #eee;">
            <p style="font-size: 13px; color: #777; margin: 0;">
              With appreciation,<br/> <b>The EvenueFy Team</b>
            </p>
            <p style="font-size: 11px; color: #aaa; margin-top: 12px;">
              This is an automated email. Please do not reply.
            </p>
          </div>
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
