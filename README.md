# SAP CAP Sales Orders Application

This is a basic SAP Cloud Application Programming Model (CAP) application for managing sales orders.

## Features

- **Sales Orders Management**: Create, read, and update sales orders
- **Order Items**: Manage line items within orders
- **Customers**: Store customer information
- **Products**: Maintain product catalog
- **Order Status Tracking**: Track order status from Pending to Delivered
- **Order Summary**: Get quick insights on total orders, revenue, and pending/shipped orders

## Project Structure

```
├── db/
│   └── schema.cds          # Data model definitions
├── srv/
│   ├── sales-order-service.cds   # Service definitions
│   └── sales-order-service.js    # Service implementation
├── package.json            # Project dependencies
└── README.md              # This file
```

## Prerequisites

- Node.js (v14 or higher)
- SAP CDS CLI
- SQLite (included with cds)

## Installation

```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```

This starts the CDS server in watch mode with automatic reload.

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

### OData Service Endpoints

#### Get All Sales Orders
```
GET /odata/v4/SalesOrderService/SalesOrders
```

#### Get Order by ID
```
GET /odata/v4/SalesOrderService/SalesOrders(ID)
```

#### Create New Sales Order
```
POST /odata/v4/SalesOrderService/SalesOrders
Content-Type: application/json

{
  "customerID": "CUST001",
  "customerName": "John Doe",
  "orderDate": "2024-06-19",
  "requiredDate": "2024-06-30",
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA"
  },
  "billingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA"
  },
  "items": [
    {
      "productID": "PROD001",
      "productName": "Product 1",
      "quantity": 5,
      "unitPrice": 100.00
    }
  ]
}
```

#### Update Order Status
```
POST /odata/v4/SalesOrderService/SalesOrders(ID)/updateOrderStatus
Content-Type: application/json

{
  "status": "Processing"
}
```

#### Get Order Summary
```
GET /odata/v4/SalesOrderService/getOrderSummary()
```

#### Get Customers
```
GET /odata/v4/SalesOrderService/Customers
```

#### Get Products
```
GET /odata/v4/SalesOrderService/Products
```

## Data Model

### SalesOrders
- ID (UUID): Primary key
- orderNumber (String): Unique order number
- customerID (String): Customer identifier
- customerName (String): Customer name
- orderDate (Date): Order creation date
- requiredDate (Date): Delivery required date
- shippedDate (Date): Actual shipment date
- status (String): Order status (Pending, Processing, Shipped, Delivered, Cancelled)
- totalAmount (Decimal): Total order amount
- currency (String): Currency code (default: USD)
- items (Array): Associated order items

### SalesOrderItems
- ID (UUID): Primary key
- salesOrder (Association): Reference to parent order
- lineItem (Integer): Line number
- productID (String): Product identifier
- productName (String): Product name
- quantity (Integer): Order quantity
- unitPrice (Decimal): Unit price
- discount (Decimal): Discount percentage
- taxRate (Decimal): Tax rate percentage
- lineTotal (Decimal): Calculated line total

### Customers
- ID (UUID): Primary key
- customerNumber (String): Unique customer code
- name (String): Customer name
- email (String): Email address
- phone (String): Phone number
- address (Address): Customer address
- isActive (Boolean): Active status

### Products
- ID (UUID): Primary key
- productCode (String): Unique product code
- name (String): Product name
- price (Decimal): Unit price
- stock (Integer): Available stock
- isActive (Boolean): Active status

## Testing

Use SAP CDS built-in testing framework:
```bash
npm test
```

## Database

By default, the application uses SQLite for local development. Data is stored in `db.sqlite`.

## License

UNLICENSED (Private project)

## Support

For issues or questions, please open an issue in the repository.
