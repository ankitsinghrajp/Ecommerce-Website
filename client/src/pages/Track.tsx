import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Package, Truck, MapPin, CheckCircle, Clock } from 'lucide-react';

interface TrackingEvent {
  date: string;
  time: string;
  status: string;
  location: string;
  description: string;
}

const Track = () => {
  const [searchParams] = useSearchParams();
  const [trackingNumber, setTrackingNumber] = useState(searchParams.get('order') || '');
  const [isTracking, setIsTracking] = useState(false);
  const [trackingData, setTrackingData] = useState<{
    orderNumber: string;
    status: string;
    estimatedDelivery: string;
    events: TrackingEvent[];
  } | null>(null);

  // Sample tracking data
  const sampleTrackingData = {
    'ORD-2024-001': {
      orderNumber: 'ORD-2024-001',
      status: 'delivered',
      estimatedDelivery: '2024-01-18',
      events: [
        {
          date: '2024-01-18',
          time: '2:30 PM',
          status: 'delivered',
          location: 'New York, NY 10001',
          description: 'Package delivered successfully. Signed by recipient.'
        },
        {
          date: '2024-01-18',
          time: '9:15 AM',
          status: 'out-for-delivery',
          location: 'New York, NY',
          description: 'Out for delivery. Your package will be delivered today.'
        },
        {
          date: '2024-01-17',
          time: '6:45 PM',
          status: 'in-transit',
          location: 'Newark, NJ',
          description: 'Package arrived at local delivery facility.'
        },
        {
          date: '2024-01-16',
          time: '11:20 AM',
          status: 'in-transit',
          location: 'Philadelphia, PA',
          description: 'Package in transit to next facility.'
        },
        {
          date: '2024-01-15',
          time: '3:00 PM',
          status: 'shipped',
          location: 'ModernShop Warehouse',
          description: 'Package has been shipped from our warehouse.'
        },
        {
          date: '2024-01-15',
          time: '10:30 AM',
          status: 'processing',
          location: 'ModernShop Warehouse',
          description: 'Order confirmed and being prepared for shipment.'
        }
      ]
    },
    'ORD-2024-002': {
      orderNumber: 'ORD-2024-002',
      status: 'in-transit',
      estimatedDelivery: '2024-01-24',
      events: [
        {
          date: '2024-01-22',
          time: '8:30 AM',
          status: 'in-transit',
          location: 'Chicago, IL',
          description: 'Package in transit to next facility.'
        },
        {
          date: '2024-01-21',
          time: '5:15 PM',
          status: 'shipped',
          location: 'ModernShop Warehouse',
          description: 'Package has been shipped from our warehouse.'
        },
        {
          date: '2024-01-20',
          time: '2:45 PM',
          status: 'processing',
          location: 'ModernShop Warehouse',
          description: 'Order confirmed and being prepared for shipment.'
        }
      ]
    }
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setIsTracking(true);
    
    // Simulate API call
    setTimeout(() => {
      const data = sampleTrackingData[trackingNumber as keyof typeof sampleTrackingData];
      setTrackingData(data || null);
      setIsTracking(false);
    }, 1500);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 text-warning" />;
      case 'shipped':
      case 'in-transit':
        return <Truck className="w-5 h-5 text-primary" />;
      case 'out-for-delivery':
        return <MapPin className="w-5 h-5 text-accent" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-success" />;
      default:
        return <Package className="w-5 h-5 text-text-muted" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'text-warning bg-warning/10';
      case 'shipped':
      case 'in-transit':
        return 'text-primary bg-primary/10';
      case 'out-for-delivery':
        return 'text-accent bg-accent/10';
      case 'delivered':
        return 'text-success bg-success/10';
      default:
        return 'text-text-muted bg-surface';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  useEffect(() => {
    if (searchParams.get('order')) {
      handleTrack({ preventDefault: () => {} } as React.FormEvent);
    }
  }, []);

  return (
    <div className="container-custom py-8">
      <h1 className="text-4xl font-bold text-heading mb-8">Track Your Order</h1>

      {/* Tracking Form */}
      <div className="card-elevated p-6 mb-8">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="tracking" className="block text-heading font-medium mb-2">
              Order Number or Tracking Number
            </label>
            <input
              id="tracking"
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="Enter order number (e.g., ORD-2024-001)"
              className="input-field w-full"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isTracking}
            className="btn-primary sm:mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isTracking ? 'Tracking...' : 'Track Order'}
          </button>
        </form>
      </div>

      {/* Loading State */}
      {isTracking && (
        <div className="card-elevated p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-secondary">Looking up your order...</p>
        </div>
      )}

      {/* Tracking Results */}
      {!isTracking && trackingData && (
        <div className="space-y-6">
          {/* Order Status Overview */}
          <div className="card-elevated p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-heading">Order {trackingData.orderNumber}</h2>
                <p className="text-secondary">
                  Estimated delivery: {formatDate(trackingData.estimatedDelivery)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(trackingData.status)}
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(trackingData.status)}`}>
                  {trackingData.status === 'in-transit' ? 'In Transit' :
                   trackingData.status === 'out-for-delivery' ? 'Out for Delivery' :
                   trackingData.status.charAt(0).toUpperCase() + trackingData.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-secondary">Order Progress</span>
                <span className="text-sm font-medium text-primary">
                  {trackingData.status === 'delivered' ? '100%' :
                   trackingData.status === 'out-for-delivery' ? '80%' :
                   trackingData.status === 'in-transit' ? '60%' :
                   trackingData.status === 'shipped' ? '40%' : '20%'}
                </span>
              </div>
              <div className="w-full bg-border-light rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{
                    width: trackingData.status === 'delivered' ? '100%' :
                           trackingData.status === 'out-for-delivery' ? '80%' :
                           trackingData.status === 'in-transit' ? '60%' :
                           trackingData.status === 'shipped' ? '40%' : '20%'
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="card-elevated p-6">
            <h3 className="text-xl font-bold text-heading mb-6">Tracking History</h3>
            
            <div className="space-y-6">
              {trackingData.events.map((event, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      index === 0 ? 'bg-primary' : 'bg-surface'
                    }`}>
                      {getStatusIcon(event.status)}
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-heading font-medium">
                        {event.status === 'in-transit' ? 'In Transit' :
                         event.status === 'out-for-delivery' ? 'Out for Delivery' :
                         event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </h4>
                      <div className="text-right">
                        <p className="text-heading font-medium text-sm">{event.time}</p>
                        <p className="text-secondary text-sm">{formatDate(event.date)}</p>
                      </div>
                    </div>
                    
                    <p className="text-secondary text-sm mb-1">{event.location}</p>
                    <p className="text-body">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="card-elevated p-6 bg-surface">
            <h3 className="text-lg font-semibold text-heading mb-2">Need Help?</h3>
            <p className="text-secondary mb-4">
              If you have any questions about your order, our customer support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="mailto:support@modernshop.com" className="btn-outline">
                Email Support
              </a>
              <a href="tel:+15551234567" className="btn-outline">
                Call Support
              </a>
            </div>
          </div>
        </div>
      )}

      {/* No Results */}
      {!isTracking && trackingNumber && !trackingData && trackingNumber.trim() && (
        <div className="card-elevated p-8 text-center">
          <Package className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-heading mb-2">Order Not Found</h3>
          <p className="text-secondary mb-6">
            We couldn't find any information for the provided order number. 
            Please check the number and try again.
          </p>
          <div className="space-y-2 text-sm text-secondary">
            <p>• Make sure you entered the complete order number</p>
            <p>• Order numbers start with "ORD-" followed by the year and order number</p>
            <p>• If you continue to have issues, please contact our support team</p>
          </div>
        </div>
      )}

      {/* Sample Orders for Testing */}
      {!trackingNumber && !trackingData && (
        <div className="card-elevated p-6">
          <h3 className="text-lg font-semibold text-heading mb-4">Sample Orders for Testing</h3>
          <p className="text-secondary mb-4">
            You can try tracking these sample orders:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setTrackingNumber('ORD-2024-001')}
              className="text-left p-4 border border-border-light rounded-lg hover:bg-surface transition-colors"
            >
              <p className="font-medium text-primary">ORD-2024-001</p>
              <p className="text-sm text-secondary">Status: Delivered</p>
            </button>
            <button
              onClick={() => setTrackingNumber('ORD-2024-002')}
              className="text-left p-4 border border-border-light rounded-lg hover:bg-surface transition-colors"
            >
              <p className="font-medium text-primary">ORD-2024-002</p>
              <p className="text-sm text-secondary">Status: In Transit</p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Track;