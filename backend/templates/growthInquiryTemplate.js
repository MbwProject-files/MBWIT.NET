module.exports = function growthInquiryTemplate({ name, email, phone, message }) {
  return `
    <h2>New Digital Marketing Inquiry</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message || "No message provided."}</p>
  `;
};





module.exports = function businessInquiryTemplate({ name, phone, email, businessName, message }) {
  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:30px 0;font-family:Arial, sans-serif;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="background:#283079;padding:18px;text-align:center;color:#ffffff;font-size:20px;font-weight:bold;">
            New Digital Marketing Inquiry
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:24px;font-size:15px;color:#333;">
              <p style="margin:0 0 15px 0;">Hello Team,</p>
              <p style="margin:0 0 20px 0;">You have received a new hosting request:</p>

              <table width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;color:#333;">
                <tr>
                  <td style="padding:8px 0;width:120px;font-weight:bold;">Name:</td>
                  <td>${name}</td>
                </tr>
                 <tr>
                  <td style="padding:8px 0;width:120px;font-weight:bold;">Phone:</td>
                  <td>${phone}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;width:120px;font-weight:bold;">Email:</td>
                  <td>${email}</td>
                </tr>
              
                <tr>
                  <td style="padding:8px 0;width:120px;font-weight:bold;vertical-align:top;">Message:</td>
                  <td>${message}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f0f0f0;padding:16px;text-align:center;font-size:13px;color:#666;">
              This email was generated from your Digital Marketing Inquiry form.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
  `;
};

