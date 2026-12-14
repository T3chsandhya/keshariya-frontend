'use client';

import DelhiveryShipping, { isDelhiveryShipment } from './DelhiveryShipping';
import { isShiprocketShipment } from '@/lib/orderDisplay';
import ShiprocketShipping from './ShiprocketShipping';

/** Table / modal: Shiprocket when active or primary; else Delhivery. */
export default function OrderShippingCell({ order, onShipmentChange, compact = false }) {
  const shipment = order?.shipment;
  if (isShiprocketShipment(shipment) || !isDelhiveryShipment(shipment)) {
    return (
      <ShiprocketShipping
        order={order}
        onShipmentChange={onShipmentChange}
        compact={compact}
      />
    );
  }
  return (
    <DelhiveryShipping order={order} onShipmentChange={onShipmentChange} compact={compact} />
  );
}