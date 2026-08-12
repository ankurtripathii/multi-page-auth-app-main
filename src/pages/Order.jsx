import { Link, useParams } from "react-router-dom";

export default function Order() {
  const { orderId } = useParams();

  return (
    <section className="page-card">
      <h1>Order Details</h1>

      <div className="order-card">
        <p>
          <strong>Order ID:</strong>{" "}
          {orderId}
        </p>

        <p>
          <strong>Status:</strong> Shipped
        </p>

        <p>
          <strong>Total:</strong> $99.99
        </p>

        <p>
          <strong>Estimated Delivery:</strong>{" "}
          3–5 business days
        </p>
      </div>

      <Link to="/dashboard">
        ← Back to Dashboard
      </Link>
    </section>
  );
}