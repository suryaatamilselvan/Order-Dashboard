import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import type { RootState, AppDispatch } from "../../../app/store";
import { updateOrderStatus, fetchOrderDetails } from "../ordersThunks";
import type { Order } from "../../../types/orders.types";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();

  const order = useSelector((s: RootState) =>
    s.orders.list.find(o => o.id === id)
  ) as Order | undefined;

  useEffect(() => {
    if (id && !order) {
      dispatch(fetchOrderDetails(id));
    }
  }, [id, order, dispatch]);

  if (!id) return <p>Invalid order ID</p>;
  if (!order) return <p>Loading order details...</p>;

  const total = order.amount + order.tax - order.discount;

  return (
    <div style={{
      maxWidth: 800,
      margin: "40px auto",
      padding: 20,
      borderRadius: 10,
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      backgroundColor: "#fff"
    }}>
      <Link to="/" style={{ 
        textDecoration: "none", 
        color: "#2563eb", 
        display: "inline-block", 
        marginBottom: 20 
      }}>
        ← Back to Orders
      </Link>

      <h2 style={{ 
        borderBottom: "2px solid #e5e7eb", 
        paddingBottom: 10, 
        marginBottom: 20 
      }}>
        Order Details - #{order.id}
      </h2>

      {/* Order Summary */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
        gap: 20, 
        marginBottom: 30 
      }}>
        <div>
          <p style={{ margin: "5px 0" }}><b>Customer:</b> {order.customerName}</p>
          <p style={{ margin: "5px 0" }}><b>Status:</b> 
            <span style={{ 
              padding: "4px 8px", 
              borderRadius: 4, 
              backgroundColor: order.status === "Paid" ? "#dcfce7" : 
                              order.status === "Pending" ? "#fef3c7" : "#fee2e2",
              color: order.status === "Paid" ? "#166534" : 
                     order.status === "Pending" ? "#92400e" : "#991b1b"
            }}>
              {order.status}
            </span>
          </p>
        </div>
        <div>
          <p style={{ margin: "5px 0" }}><b>Subtotal:</b> ₹{order.amount.toFixed(2)}</p>
          <p style={{ margin: "5px 0" }}><b>Tax:</b> ₹{order.tax.toFixed(2)}</p>
          <p style={{ margin: "5px 0" }}><b>Discount:</b> ₹{order.discount.toFixed(2)}</p>
          <p style={{ margin: "5px 0", borderTop: "1px solid #e5e7eb", paddingTop: 5 }}>
            <b>Total:</b> <span style={{ fontSize: "1.2em", fontWeight: "bold" }}>₹{total.toFixed(2)}</span>
          </p>
        </div>
      </div>

      {/* Items Section */}
      <div>
        <h3 style={{ marginBottom: 15, color: "#374151" }}>Order Items</h3>
        
        {order.items && order.items.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table style={{ 
              width: "100%", 
              borderCollapse: "collapse", 
              backgroundColor: "#fff" 
            }}>
              <thead>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <th style={{ 
                    padding: "12px", 
                    textAlign: "left", 
                    borderBottom: "2px solid #e5e7eb",
                    fontWeight: "600" 
                  }}>
                    Item
                  </th>
                  <th style={{ 
                    padding: "12px", 
                    textAlign: "right", 
                    borderBottom: "2px solid #e5e7eb",
                    fontWeight: "600" 
                  }}>
                    Quantity
                  </th>
                  <th style={{ 
                    padding: "12px", 
                    textAlign: "right", 
                    borderBottom: "2px solid #e5e7eb",
                    fontWeight: "600" 
                  }}>
                    Price
                  </th>
                  <th style={{ 
                    padding: "12px", 
                    textAlign: "right", 
                    borderBottom: "2px solid #e5e7eb",
                    fontWeight: "600" 
                  }}>
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, index) => (
                  <tr key={index} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "12px" }}>{item.name}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>{item.quantity}</td>
                    <td style={{ padding: "12px", textAlign: "right" }}>₹{item.price.toFixed(2)}</td>
                    <td style={{ padding: "12px", textAlign: "right", fontWeight: "500" }}>
                      ₹{(item.quantity * item.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ 
            textAlign: "center", 
            padding: "40px", 
            color: "#6b7280", 
            fontStyle: "italic" 
          }}>
            No items found for this order
          </p>
        )}
      </div>

      {/* Status Update */}
      <div style={{ marginTop: 30 }}>
        <label style={{ display: "block", marginBottom: 8, fontWeight: "500" }}>
          Update Order Status:
        </label>
        <select
          value={order.status}
          onChange={(e) =>
            dispatch(updateOrderStatus({ id: order.id, status: e.target.value }))
          }
          style={{ 
            width: "100%", 
            padding: "10px", 
            borderRadius: "6px", 
            border: "1px solid #d1d5db",
            fontSize: "14px" 
          }}
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
}
