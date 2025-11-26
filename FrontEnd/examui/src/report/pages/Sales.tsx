import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface SaleItem {
  id: number;
  customerName: string;
  sellingDate: string;
  grandTotal: number;
}

export default function Sales() {
  const [selectedDate, setSelectedDate] = useState("");
  const navigate = useNavigate();
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = "https://localhost:7073";
  const handleSearch = async () => {
    if (!selectedDate) {
      setError("Please select a date to search.");
      setSales([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    setSales([]);

    try {
      const url = `${API_BASE_URL}/api/customermedicinepurchase/filter?date=${selectedDate}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data: SaleItem[] = await response.json();
      setSales(data);
    } catch (err) {
      console.error("Error fetching sales data:", err);
      setError(
        "Failed to fetch sales data. " +
          (err instanceof Error
            ? err.message
            : "Please check the API connection.")
      );
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const dateOnly = dateString.split("T")[0];
    return new Date(dateOnly).toLocaleDateString("en-US");
  };

  const formatCurrency = (amount: number) => {
    return amount.toFixed(2);
  };

  return (
    <div className="sales-container">
      <h2>Sales Search by Date 📅</h2>
      <div className="search-form-controls">
        <label htmlFor="selectedDate">Select Date:</label>
        <input
          id="selectedDate"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
        <button type="button" onClick={handleSearch} disabled={isLoading}>
          {isLoading ? "Searching..." : "Search Sales"}
        </button>
      </div>

      <hr />

      {error && <p style={{ color: "red" }}>🚨 {error}</p>}
      {isLoading && <p>Loading sales data...</p>}
      {!isLoading && !error && sales.length === 0 && selectedDate && (
        <p>
          No sales found for the selected date: **{formatDate(selectedDate)}**.
        </p>
      )}
      {!isLoading && sales.length > 0 && (
        <>
          <h3>
            Found {sales.length} Sales on {formatDate(selectedDate)}
          </h3>
          <table
            className="sales-table"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2" }}>
                <th style={{ padding: "8px", border: "1px solid #ddd" }}>ID</th>
                <th style={{ padding: "8px", border: "1px solid #ddd" }}>
                  Selling Date
                </th>
                <th style={{ padding: "8px", border: "1px solid #ddd" }}>
                  Customer Name
                </th>
                <th style={{ padding: "8px", border: "1px solid #ddd" }}>
                  Grand Total
                </th>
                <th style={{ padding: "8px", border: "1px solid #ddd" }}>
                  Details
                </th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id}>
                  <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                    {sale.id}
                  </td>
                  <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                    {formatDate(sale.sellingDate)}
                  </td>
                  <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                    {sale.customerName}
                  </td>
                  <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                    ${formatCurrency(sale.grandTotal)}
                  </td>
                  <td
                    style={{
                      padding: "8px",
                      border: "1px solid #ddd",
                      textAlign: "center",
                    }}
                  >
                    <button
                      onClick={() => navigate(`/report/receipt/${sale.id}`)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#4CAF50",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                      }}
                      title="View Receipt"
                    >
                      <FaEye style={{ marginRight: "5px" }} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
