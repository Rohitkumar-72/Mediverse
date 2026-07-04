function StockCheck() {
  return (
    <div className="container">
      <h1>Stock Dashboard</h1>

      <table>
        <tr>
          <th>Medicine</th>
          <th>Quantity</th>
        </tr>

        <tr>
          <td>Paracetamol</td>
          <td>150</td>
        </tr>

        <tr>
          <td>Vitamin C</td>
          <td>80</td>
        </tr>

        <tr>
          <td>Vitamin D</td>
          <td>90</td>
        </tr>

        <tr>
          <td>Vitamin B12</td>
          <td>100</td>
        </tr>

      </table>
    </div>
  );
}

export default StockCheck;