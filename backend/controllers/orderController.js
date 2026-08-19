const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail');

const addOrderItems = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User not authenticated. Please log in again.' });
    }

    const { items, totalAmount, address, paymentId } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const formattedItems = items.map(item => ({
      productId: item.productId || item._id,
      qty: item.qty || 1,
      price: item.price || 0
    }));

    const order = new Order({
      userId: req.user._id,
      items: formattedItems,
      totalAmount,
      address,
      paymentId: paymentId || ('bypass_txn_' + Date.now())
    });

    const createdOrder = await order.save();

    // Safely send Order Confirmation Email
    try {
      const message = `
        <h2>Order Confirmation</h2>
        <p>Hello ${req.user.name || address.fullName},</p>
        <p>Your order has been successfully placed! Order ID: <strong>${createdOrder._id}</strong></p>
        <p>Total Amount Paid: ₹${totalAmount.toFixed(2)}</p>
        <p>It will be shipped to: ${address.street}, ${address.city}, ${address.postalCode}</p>
        <p>Thank you for shopping with ShopNest!</p>
      `;

      if (req.user.email) {
        await sendEmail({
          email: req.user.email,
          subject: 'ShopNest - Order Confirmation',
          message
        });
      }
    } catch (emailError) {
      console.error('Order confirmation email sending error:', emailError.message);
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error('Create Order Error:', error);
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate({
        path: 'items.productId',
        select: 'name imageUrl price'
      })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('userId', 'name email');
    if (order) {
      const previousStatus = order.status;
      const newStatus = req.body.status || order.status;
      
      order.status = newStatus;
      const updatedOrder = await order.save();

      // Trigger Email Notification on Status Change
      if (previousStatus !== newStatus) {
        const customerEmail = order.userId?.email || order.address?.email;
        const customerName = order.userId?.name || order.address?.fullName || 'Valued Customer';

        if (customerEmail) {
          const statusColors = {
            Pending: '#f59e0b',
            Shipped: '#3b82f6',
            Delivered: '#10b981'
          };
          const badgeColor = statusColors[newStatus] || '#f97316';

          const message = `
            <div style="font-family: Arial, sans-serif; padding: 25px; color: #111827; max-width: 600px; margin: 0 auto; border: 1px solid #E5E7EB; border-radius: 12px;">
              <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="color: #4F46E5; margin: 0;">ShopNest Order Update</h2>
                <p style="color: #6B7280; font-size: 14px;">Order ID: ${order._id}</p>
              </div>

              <p>Hello <strong>${customerName}</strong>,</p>
              <p>Great news! The status of your order has been updated:</p>
              
              <div style="background: #F9FAFB; border-left: 4px solid ${badgeColor}; padding: 18px; border-radius: 8px; margin: 20px 0;">
                <span style="font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 1px; font-weight: bold;">New Order Status</span>
                <div style="font-size: 24px; font-weight: bold; color: ${badgeColor}; margin-top: 4px;">
                  ${newStatus.toUpperCase()}
                </div>
              </div>

              <div style="background: #F3F4F6; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin: 0 0 8px 0; color: #374151;">Delivery Address</h4>
                <p style="margin: 0; color: #4B5563; font-size: 14px; line-height: 1.5;">
                  ${order.address?.street}, ${order.address?.city}, ${order.address?.postalCode}, ${order.address?.country}
                </p>
              </div>

              <p style="font-size: 14px; color: #4B5563;">You can track your order status in real-time by logging into your ShopNest account profile.</p>

              <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 25px 0;" />
              <p style="font-size: 12px; color: #9CA3AF; text-align: center; margin: 0;">
                © ShopNest E-Commerce Platform. Thank you for shopping with us!
              </p>
            </div>
          `;

          await sendEmail({
            email: customerEmail,
            subject: `ShopNest - Order Status Updated to [${newStatus}]`,
            message
          });
        }
      }

      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addOrderItems, getMyOrders, getOrders, updateOrderStatus };
