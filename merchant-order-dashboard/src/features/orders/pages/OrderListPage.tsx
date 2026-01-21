import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../ordersThunks";
import { setPage, setSearch } from "../ordersSlice";
import type { RootState, AppDispatch } from "../../../app/store";
import { Link } from "react-router-dom";
import "./OrderListPage.css";

export default function OrderListPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { list, page, limit, search, loading } = useSelector(
    (state: RootState) => state.orders
  );

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const filtered = list.filter(
    (o) =>
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.id.includes(search)
  );

  const paginated = filtered.slice((page - 1) * limit, page * limit);

  if (loading) return <p className="loading">Loading orders...</p>;

  return (
    <div className="order-container">
      <Link to="/create">
        <button className="order-create-button">+ Create Order</button>
      </Link>
      <br></br>

      {/* Search */}
      <input
        className="search-box"
        placeholder="Search order / customer"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      {/* Show message if no results */}
      {paginated.length > 0 ? (
        <>
          {/* Table */}
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((o) => (
                <tr key={o.id}>
                  <td data-label="Order ID">
                    <Link to={`/orders/${o.id}`}>{o.id}</Link>
                  </td>
                  <td data-label="Customer">{o.customerName}</td>
                  <td data-label="Amount">₹{o.amount}</td>
                  <td data-label="Status">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => dispatch(setPage(page - 1))}
            >
              Prev
            </button>

            <button
              disabled={page * limit >= filtered.length}
              onClick={() => dispatch(setPage(page + 1))}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <div className="no-results">
          <p>Not found matching "{search}"</p>
        </div>
      )}
    </div>
  );
}