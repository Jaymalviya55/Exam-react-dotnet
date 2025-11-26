import { useState, useEffect } from "react";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// Define the shape of a Sales item for clarity (assuming a DTO like structure)
interface SaleItem {
  id: number;
  customerName: string;
  sellingDate: string;
  grandTotal: number;
}

// // Helper function to calculate aggregation metrics
// interface ReportMetrics {
//   totalRevenue: number;
//   totalSalesCount: number;
//   averageSaleValue: number;
// }

// const calculateMetrics = (sales: SaleItem[]): ReportMetrics => {
//   const totalRevenue = sales.reduce((sum, sale) => sum + sale.grandTotal, 0);
//   const totalSalesCount = sales.length;
//   const averageSaleValue =
//     totalSalesCount > 0 ? totalRevenue / totalSalesCount : 0;

//   return { totalRevenue, totalSalesCount, averageSaleValue };
// };

export default function MonthlyReport() {
  // State for the month input (format: 'YYYY-MM')
  const [selectedMonth, setSelectedMonth] = useState(() => {
    // Initialize with the current month (YYYY-MM)
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}`;
  });

  const navigate = useNavigate();

  // State for the results, loading status, and errors
  const [sales, setSales] = useState<SaleItem[]>([]);
  // const [metrics, setMetrics] = useState<ReportMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = "https://localhost:7073"; // Ensure this is correct

  // Automatically fetch sales when the component mounts (for the current month)
  useEffect(() => {
    handleSearch(true);
  }, []); // Empty array runs only once on mount

  /**
   * Handles the search button click: fetches sales data from the API
   */
  const handleSearch = async (initialLoad = false) => {
    // Skip validation if this is the initial load (since selectedMonth is already set)
    if (!initialLoad && !selectedMonth) {
      setError("Please select a month to search.");
      setSales([]);
      // setMetrics(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setSales([]);

    try {
      // 1. Extract Month and Year from the 'YYYY-MM' format
      const [year, month] = selectedMonth.split("-").map(Number);

      // 2. Construct the URL to use your API's month/year parameters
      const url = `${API_BASE_URL}/api/customermedicinepurchase/filter?month=${month}&year=${year}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data: SaleItem[] = await response.json();
      setSales(data);

      // 3. Calculate and set the aggregated metrics
      //   setMetrics(calculateMetrics(data));
      // } catch (err) {
      //   console.error("Error fetching Monthly sales data:", err);
      //   setError(
      //     "Failed to fetch sales data. " +
      //       (err instanceof Error
      //         ? err.message
      //         : "Please check the API connection.")
      //   );
      //   setMetrics(null);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Helper functions
   */
  const formatDate = (dateString: string) => {
    const dateOnly = dateString.split("T")[0];
    return new Date(dateOnly).toLocaleDateString("en-US");
  };

  // const formatCurrency = (amount: number) => {
  //   return amount.toLocaleString("en-US", {
  //     style: "currency",
  //     currency: "USD",
  //   });
  // };

  // Convert YYYY-MM to readable month/year (e.g., November 2025)
  const formatMonthYear = (monthYear: string) => {
    const [year, month] = monthYear.split("-").map(Number);
    const date = new Date(year, month - 1);
    return date.toLocaleString("en-US", { month: "long", year: "numeric" });
  };

  return (
    <div className="sales-container">
      <h2>Monthly Sales Report 📊</h2>
      <div className="search-form-controls">
        <label htmlFor="selectedMonth">Select Month:</label>
        <input
          id="selectedMonth"
          type="month" // Changed to type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />

        <button
          type="button"
          onClick={() => handleSearch()}
          disabled={isLoading}
        >
          {isLoading ? "Searching..." : "Generate Report"}
        </button>
      </div>

      <hr />

      {error && <p style={{ color: "red" }}>🚨 {error}</p>}
      {isLoading && <p>Loading sales data...</p>}

      {/* --- Aggregation Metrics --- */}
      {/*       
      {!isLoading && metrics && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            margin: "20px 0",
            border: "1px solid #ccc",
            padding: "10px",
          }}
        >
          <div>
            <h4>Total Revenue</h4>
            <p
              style={{
                fontSize: "1.5em",
                fontWeight: "bold",
                color: "#007bff",
              }}
            >
              {formatCurrency(metrics.totalRevenue)}
            </p>
          </div>
          <div>
            <h4>Total Sales Count</h4>
            <p style={{ fontSize: "1.5em", fontWeight: "bold" }}>
              {metrics.totalSalesCount}
            </p>
          </div>
          <div>
            <h4>Average Sale Value</h4>
            <p
              style={{
                fontSize: "1.5em",
                fontWeight: "bold",
                color: "#28a745",
              }}
            >
              {formatCurrency(metrics.averageSaleValue)}
            </p>
          </div>
        </div>
      )}
      {/* --- Visualization Placeholder --- */}
      {/* You would put your charting component here, e.g., <MonthlySalesChart data={sales} /> */}
      {/* {metrics && metrics.totalSalesCount > 0 && (
        <div style={{ padding: "20px", border: "1px solid #ccc" }}>
          {/* Placeholder for a chart showing daily revenue */}
      {/* [Image of a bar chart showing daily sales revenue over a month]
          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            Daily Revenue Visualization for {formatMonthYear(selectedMonth)}
          </p>
        </div>
      )} */}

      <hr />

      {/* --- Sales List --- */}
      {!isLoading && !error && sales.length === 0 && (
        <p>
          No sales found for the selected month: **
          {formatMonthYear(selectedMonth)}**.
        </p>
      )}

      {!isLoading && sales.length > 0 && (
        <>
          <h3>Detailed Sales List for {formatMonthYear(selectedMonth)}</h3>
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
                    $ {sale.grandTotal}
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
