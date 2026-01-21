import { useState } from "react";
import { useDispatch } from "react-redux";
import { createOrder } from "../ordersThunks";
import { saveOfflineOrder } from "../services/offlineQueue";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../../app/store";
import type { FormErrors } from "../../../types/create.types";

export default function CreateOrderPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    amount: "",
    tax: "",
    discount: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});


  const validate = () => {
    const newErrors: FormErrors = {};

    if (!form.customerName.trim()) {
      newErrors.customerName = "Customer name is required";
    }

    if (!form.amount || Number(form.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (form.tax === "" || Number(form.tax) < 0) {
      newErrors.tax = "Tax cannot be negative";
    }

    if (form.discount === "" || Number(form.discount) < 0) {
      newErrors.discount = "Discount cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const submit = async () => {
    if (!validate()) return;

    const newOrder = {
      customerName: form.customerName.trim(),
      amount: Number(form.amount),
      tax: Number(form.tax),
      discount: Number(form.discount),
      status: "Pending" as const,
    };

    if (navigator.onLine) {
      try {
        await dispatch(createOrder(newOrder)).unwrap();
        navigate("/");
      } catch (error) {
        console.error('Failed to create order:', error);
        // Save offline if online request fails
        saveOfflineOrder({ ...newOrder, isOffline: true });
        alert("Order saved offline. Will sync when online.");
        navigate("/");
      }
    } else {
      saveOfflineOrder({ ...newOrder, isOffline: true });
      alert("Order saved offline. Will sync when online.");
      navigate("/");
    }
  };


  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.topBar}>
          <button style={styles.backButton} onClick={() => navigate(-1)}>
            ← Back
          </button>
          <h2 style={styles.title}>Create Order</h2>
        </div>

        {/* Customer Name */}
        <div style={styles.field}>
          <label style={styles.label}>Customer Name</label>
          <input
            style={styles.input}
            value={form.customerName}
            onChange={(e) =>
              setForm({ ...form, customerName: e.target.value })
            }
          />
          {errors.customerName && (
            <span style={styles.error}>{errors.customerName}</span>
          )}
        </div>

        {/* Amount */}
        <div style={styles.field}>
          <label style={styles.label}>Amount</label>
          <input
            type="number"
            style={styles.input}
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />
          {errors.amount && (
            <span style={styles.error}>{errors.amount}</span>
          )}
        </div>

        {/* Tax */}
        <div style={styles.field}>
          <label style={styles.label}>Tax</label>
          <input
            type="number"
            style={styles.input}
            value={form.tax}
            onChange={(e) =>
              setForm({ ...form, tax: e.target.value })
            }
          />
          {errors.tax && (
            <span style={styles.error}>{errors.tax}</span>
          )}
        </div>

        {/* Discount */}
        <div style={styles.field}>
          <label style={styles.label}>Discount</label>
          <input
            type="number"
            style={styles.input}
            value={form.discount}
            onChange={(e) =>
              setForm({ ...form, discount: e.target.value })
            }
          />
          {errors.discount && (
            <span style={styles.error}>{errors.discount}</span>
          )}
        </div>

        <button style={styles.button} onClick={submit}>
          Create Order
        </button>
      </div>
    </div>
  );
}


const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    minHeight: "100vh",
    padding: "16px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f9fafb",
    color: "#000",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#fff",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    position: "relative",
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  title: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    margin: 0,
    color: "#000",
  },
  backButton: {
    padding: "8px 12px",
    background: "#f3f4f6",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#000",
  },
  field: {
    marginBottom: "14px",
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "14px",
    marginBottom: "6px",
    fontWeight: 500,
    color: "#000",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    color: "#000",
  },
  error: {
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "4px",
  },
  button: {
    marginTop: "12px",
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
  },
};
