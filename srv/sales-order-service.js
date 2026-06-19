const cds = require('@sap/cds');
const { v4: uuid } = require('uuid');

class SalesOrderService extends cds.ApplicationService {
  async init() {
    // Handler for creating a new sales order
    this.on('CREATE', 'SalesOrders', async (req) => {
      const { data } = req;
      const id = uuid();
      const orderNumber = `SO-${Date.now()}`;

      // Calculate total amount from items
      let totalAmount = 0;
      if (data.items && data.items.length > 0) {
        data.items.forEach(item => {
          const lineTotal = (item.quantity * item.unitPrice) * (1 - (item.discount || 0) / 100);
          totalAmount += lineTotal;
        });
      }

      const newOrder = {
        ID: id,
        orderNumber,
        customerID: data.customerID,
        customerName: data.customerName,
        orderDate: new Date(),
        requiredDate: data.requiredDate,
        status: 'Pending',
        totalAmount,
        currency: data.currency || 'USD',
        shippingAddress: data.shippingAddress,
        billingAddress: data.billingAddress,
        items: data.items || [],
        createdAt: new Date(),
        createdBy: req.user.id
      };

      const db = cds.db;
      await db.run(INSERT.into('com.example.salesorders.SalesOrders').entries(newOrder));

      return { ID: id, orderNumber };
    });

    // Handler for updating order status
    this.on('action', 'updateOrderStatus', async (req) => {
      const { ID, status } = req.data;
      const db = cds.db;

      await db.run(
        UPDATE('com.example.salesorders.SalesOrders', ID).set({
          status,
          modifiedAt: new Date(),
          modifiedBy: req.user.id
        })
      );

      return { success: true, message: `Order status updated to ${status}` };
    });

    // Handler for getting order summary
    this.on('function', 'getOrderSummary', async (req) => {
      const db = cds.db;
      const orders = await db.run(SELECT.from('com.example.salesorders.SalesOrders'));

      const summary = {
        totalOrders: orders.length,
        totalRevenue: orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0),
        pendingOrders: orders.filter(o => o.status === 'Pending').length,
        shippedOrders: orders.filter(o => o.status === 'Shipped').length
      };

      return summary;
    });

    // Call parent init
    await super.init();
  }
}

module.exports = SalesOrderService;
