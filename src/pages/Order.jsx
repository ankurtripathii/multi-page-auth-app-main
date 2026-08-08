import { useParams } from "react-router-dom";

const Order = () => {
  const { orderId } = useParams();

  return (
    <div>
      <h1>Order Details</h1>
      <p>Order ID: <strong>{orderId}</strong></p>
      <p>Status: Shipped</p>
      <p>Total: $99.99</p>
    </div>
  );
};

export default Order;