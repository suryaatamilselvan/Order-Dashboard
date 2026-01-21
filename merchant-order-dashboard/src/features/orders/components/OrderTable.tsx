import type { Order } from "../types";

export default function OrderTable({ orders }: { orders: Order[] }) {
    return (
        <table border={1} width="100%">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {orders.map(o => (
                    <tr key={o.id}>
                        <td>{o.id}</td>
                        <td>{o.customerName}</td>
                        <td>{o.amount}</td>
                        <td>{o.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
