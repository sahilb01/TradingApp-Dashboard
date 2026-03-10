import { useState } from "react";
// import { positions } from "../data/data";
import { useEffect } from "react";
import axios from "axios";

export default function Positions() {
  const [allPositions,setAllPositions]=useState([]);

  useEffect(()=>{
    const token = localStorage.getItem("token");

axios.get(`${import.meta.env.VITE_API_URL}/allPositions`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
}).then((res)=>{
      console.log("positions updated")
      setAllPositions(res.data);
    })
  },[])

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tbody>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>
          {allPositions.map((stock, idx) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";
            return (
              <tr key={idx}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profClass}>{(curValue-stock.avg*stock.qty).toFixed(2)}</td>
                <td className={dayClass}>{stock.net}</td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>
    </>
  );
}
