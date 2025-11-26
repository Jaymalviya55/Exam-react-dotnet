import "./DataGrid.css";
import { FaRegPenToSquare } from "react-icons/fa6"; // Or 'react-icons/fa' depending on version
// Assuming you are using a modern version of React Icons for the "pen-to-square" icon

interface ColumnType<T> {
  field?: keyof T;
  header?: string;
  buttonCaption?: string;
  onClick?: (i: T) => void;
}

interface DataGridProps<T> {
  data: T[];
  columns: ColumnType<T>[];
}

export default function DataGrid<T>(props: DataGridProps<T>) {
  let sequence = 0;
  let columnSequence = 0;

  return (
    <table className="data-grid">
      <thead>
        <tr>
          {props.columns
            .filter((x) => x.field || x.buttonCaption)
            .map((c) => {
              return <th key={++columnSequence}> {c.header ?? ""}</th>;
            })}
        </tr>
      </thead>
      <tbody>
        {props.data.map((item) => {
          return (
            <tr key={++sequence}>
              {props.columns.map((col) => {
                if (col.field) {
                  return (
                    <td key={++columnSequence}> {item[col.field] as string}</td>
                  );
                } else if (col.buttonCaption) {
                  return (
                    <td key={++columnSequence}>
                      <button
                        className="gridbtn"
                        onClick={() => {
                          col.onClick?.(item);
                        }}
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
                      >
                        <FaRegPenToSquare style={{ marginRight: "5px" }} />
                        {col.buttonCaption}
                      </button>
                    </td>
                  );
                }
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
