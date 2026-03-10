import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

axios.get(`${import.meta.env.VITE_API_URL}/orders`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
})
.then((res)=>{
  setOrders(res.data);
});
  }, []);

  return (
    <div className="orders">

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders today</p>

          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      ) : (

        <div className="order-table">

          <h3 className="title">Orders</h3>

          <table>

            <thead>
              <tr>
                <th className="align-left">Stock</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Mode</th>
              </tr>
            </thead>

            <tbody>

              {orders.map((order, index) => (

                <tr key={index}>

                  <td className="align-left">{order.name}</td>

                  <td>{order.qty}</td>

                  <td>{order.price}</td>

                  <td>
                    <p>{order.mode}</p>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}