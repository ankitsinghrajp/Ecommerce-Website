import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Eye, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

// Sample order data
const sampleOrders = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    status: 'delivered',
    total: 299.99,
    items: [
      { name: 'Premium Wireless Headphones', quantity: 1, price: 299.99 }
    ],
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-20',
    status: 'shipped',
    total: 274.97,
    items: [
      { name: 'Smart Fitness Watch', quantity: 1, price: 199.99 },
      { name: 'Organic Cotton T-Shirt', quantity: 1, price: 49.99 },
      { name: 'Artisan Coffee Beans', quantity: 1, price: 24.99 }
    ],
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    trackingNumber: 'TRK987654321'
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-22',
    status: 'processing',
    total: 89.99,
    items: [
      { name: 'Minimalist Desk Lamp', quantity: 1, price: 89.99 }
    ],
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    }
  }
];

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 text-warning" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return <Package className="w-5 h-5 text-text-muted" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'text-warning bg-warning/10';
      case 'shipped':
        return 'text-primary bg-primary/10';
      case 'delivered':
        return 'text-success bg-success/10';
      case 'cancelled':
        return 'text-destructive bg-destructive/10';
      default:
        return 'text-text-muted bg-surface';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const selectedOrderData = sampleOrders.find(order => order.id === selectedOrder);

  if (sampleOrders.length === 0) {
    return (
      <div className="container-custom py-16">
        <div className="text-center max-w-md mx-auto">
          <Package className="w-24 h-24 text-text-muted mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-heading mb-4">No Orders Yet</h1>
          <p className="text-secondary mb-8">
            You haven't placed any orders yet. Start shopping to see your orders here.
          </p>
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <h1 className="text-4xl font-bold text-heading mb-8">My Orders</h1>

      {selectedOrder ? (
        // Order Detail View
        <div>
          <button
            onClick={() => setSelectedOrder(null)}
            className="btn-outline mb-6"
          >
            ← Back to Orders
          </button>

          <div className="card-elevated p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-heading">Order {selectedOrderData?.id}</h2>
                <p className="text-secondary">Placed on {formatDate(selectedOrderData?.date || '')}</p>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(selectedOrderData?.status || '')}
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrderData?.status || '')}`}>
                  {selectedOrderData?.status.charAt(0).toUpperCase() + selectedOrderData?.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-heading mb-4">Items Ordered</h3>
              <div className="space-y-4">
                {selectedOrderData?.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-4 border-b border-border-light last:border-b-0">
                    <div>
                      <h4 className="text-heading font-medium">{item.name}</h4>
                      <p className="text-secondary text-sm">Quantity: {item.quantity}</p>
                    </div>
                    <p className="text-primary font-bold">${item.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-heading mb-4">Shipping Address</h3>
                <div className="text-secondary">
                  <p>{selectedOrderData?.shippingAddress.street}</p>
                  <p>{selectedOrderData?.shippingAddress.city}, {selectedOrderData?.shippingAddress.state} {selectedOrderData?.shippingAddress.zipCode}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-heading mb-4">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-secondary">Subtotal</span>
                    <span className="text-heading">${selectedOrderData?.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Shipping</span>
                    <span className="text-heading">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Tax</span>
                    <span className="text-heading">${((selectedOrderData?.total || 0) * 0.08).toFixed(2)}</span>
                  </div>
                  <hr className="border-border-light" />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-heading">Total</span>
                    <span className="text-primary">${((selectedOrderData?.total || 0) * 1.08).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Info */}
            {selectedOrderData?.trackingNumber && (
              <div className="mt-8 p-4 bg-surface rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-heading">Tracking Information</h3>
                    <p className="text-secondary">Tracking Number: {selectedOrderData.trackingNumber}</p>
                  </div>
                  <Link
                    to={`/track?order=${selectedOrderData.id}`}
                    className="btn-primary"
                  >
                    Track Package
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        // Orders List View
        <div className="space-y-6">
          {sampleOrders.map((order) => (
            <div key={order.id} className="card-elevated p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-heading">Order {order.id}</h3>
                  <p className="text-secondary">Placed on {formatDate(order.date)}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(order.status)}
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm mb-1">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-primary font-bold text-lg">${order.total.toFixed(2)}</p>
                </div>

                <div className="flex items-center space-x-3">
        
                  <button
                    onClick={() => setSelectedOrder(order.id)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>

              {/* Order Items Preview */}
              <div className="mt-4 pt-4 border-t border-border-light">
                <div className="space-y-2">
                  {order.items.slice(0, 2).map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-secondary">{item.name} (x{item.quantity})</span>
                      <span className="text-heading">${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                  {order.items.length > 2 && (
                    <p className="text-secondary text-sm">
                      +{order.items.length - 2} more item{order.items.length - 2 !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;