import React from 'react';
import { OrdersView } from './OrdersView';

export const AllOrders = () => {
  return (
    <OrdersView
      filterStatus="ALL"
      pageTitle="All Marketplace Orders"
      pageSubtitle="Master registry of all customer orders placed across vendors."
    />
  );
};

export const NewOrders = () => {
  return (
    <OrdersView
      filterStatus="NEW"
      pageTitle="New Orders (Awaiting Pickup)"
      pageSubtitle="Freshly placed customer orders waiting for merchant confirmation."
    />
  );
};

export const ProcessingOrders = () => {
  return (
    <OrdersView
      filterStatus="PROCESSING"
      pageTitle="Processing & Packing Orders"
      pageSubtitle="Orders currently being verified and packaged in merchant warehouse."
    />
  );
};

export const ShippedOrders = () => {
  return (
    <OrdersView
      filterStatus="SHIPPED"
      pageTitle="Shipped & In-Transit Orders"
      pageSubtitle="Dispatched orders handed over to 3PL logistics with live GPS AWB tracking."
    />
  );
};

export const DeliveredOrders = () => {
  return (
    <OrdersView
      filterStatus="DELIVERED"
      pageTitle="Successfully Delivered Orders"
      pageSubtitle="Completed orders delivered to customer doorsteps with OTP confirmation."
    />
  );
};

export const CancelledOrders = () => {
  return (
    <OrdersView
      filterStatus="CANCELLED"
      pageTitle="Cancelled Orders"
      pageSubtitle="Orders aborted before dispatch with automated refund disbursement."
    />
  );
};

export const ReturnRequests = () => {
  return (
    <OrdersView
      filterStatus="RETURNED"
      pageTitle="Customer Return & Replacement Requests"
      pageSubtitle="7-day return window reverse pickups, inspection and seller claims."
    />
  );
};
