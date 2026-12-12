const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send order notification to admin
const sendOrderNotification = async (order, car) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: 'New Car Order Received - Deller Autos',
    html: `
      <h2>New Order Received</h2>
      <p><strong>Order Details:</strong></p>
      <ul>
        <li><strong>Car:</strong> ${car.brand} ${car.model} (${car.year})</li>
        <li><strong>Color:</strong> ${order.selectedColor}</li>
        <li><strong>Price:</strong> ₦${order.totalPrice.toLocaleString()}</li>
      </ul>
      <p><strong>Customer Information:</strong></p>
      <ul>
        <li><strong>Name:</strong> ${order.customerName}</li>
        <li><strong>Email:</strong> ${order.email}</li>
        <li><strong>Phone:</strong> ${order.phone}</li>
      </ul>
      ${order.notes ? `<p><strong>Notes:</strong> ${order.notes}</p>` : ''}
      <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
      <p>Please check your admin dashboard for more details.</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Order notification sent to admin');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// Send order confirmation to customer
const sendOrderConfirmation = async (order, car) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: order.email,
    subject: 'Order Confirmation - Deller Autos',
    html: `
      <h2>Thank You for Your Order!</h2>
      <p>Dear ${order.customerName},</p>
      <p>We have received your order for:</p>
      <ul>
        <li><strong>Car:</strong> ${car.brand} ${car.model} (${car.year})</li>
        <li><strong>Color:</strong> ${order.selectedColor}</li>
        <li><strong>Price:</strong> ₦${order.totalPrice.toLocaleString()}</li>
      </ul>
      <p>Our team will contact you shortly at ${order.phone} to confirm your order and arrange the next steps.</p>
      <p><strong>Order Reference:</strong> ${order._id}</p>
      <p>Thank you for choosing Deller Autos!</p>
      <br>
      <p>Best regards,<br>Deller Autos Team</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Order confirmation sent to customer');
  } catch (error) {
    console.error('Error sending customer confirmation:', error);
  }
};

module.exports = {
  sendOrderNotification,
  sendOrderConfirmation
};
