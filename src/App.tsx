import { useState, useEffect, useRef } from "react";
import { Chart, Settings, BarSeries } from "@elastic/charts";
import "@elastic/charts/dist/theme_light.css";
import { DATASET_1 } from "./data/dataset1";
import { DATASET_2 } from "./data/dataset2";

function App() {
  const [includeNullRows, setIncludeNullRows] = useState(false);
  const [renderTime, setRenderTime] = useState<number | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const startTimeRef = useRef<number>(0);

  const currentData = includeNullRows ? DATASET_1 : DATASET_2;

  useEffect(() => {
    if (isRendering) {
      startTimeRef.current = performance.now();
    }
  }, [isRendering]);

  useEffect(() => {
    if (isRendering) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const endTime = performance.now();
          const elapsed = endTime - startTimeRef.current;
          setRenderTime(elapsed);
          setIsRendering(false);
        });
      });
    }
  }, [currentData, isRendering]);

  const handleToggle = () => {
    setIsRendering(true);
    setIncludeNullRows((prev) => !prev);
  };

  return (
    <div style={{ width: "100%", height: "100vh", padding: "20px" }}>
      <h1>Elastic Charts Performance Test</h1>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <span style={{ fontSize: "16px", fontWeight: "500" }}>
            Include null rows
          </span>
          <div
            onClick={handleToggle}
            style={{
              width: "50px",
              height: "26px",
              backgroundColor: includeNullRows ? "#0077CC" : "#ccc",
              borderRadius: "13px",
              position: "relative",
              transition: "background-color 0.2s",
              cursor: isRendering ? "wait" : "pointer",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                backgroundColor: "white",
                borderRadius: "50%",
                position: "absolute",
                top: "2px",
                left: includeNullRows ? "26px" : "2px",
                transition: "left 0.2s",
              }}
            />
          </div>
        </label>

        <div style={{ display: "flex", gap: "20px" }}>
          <div>
            <strong>Data Points:</strong> {currentData.length}
          </div>
          {renderTime !== null && (
            <div style={{ color: isRendering ? "#999" : "#000" }}>
              <strong>Last Render Time:</strong> {renderTime.toFixed(2)} ms
            </div>
          )}
          {isRendering && (
            <div style={{ color: "#0077CC" }}>
              <strong>Rendering...</strong>
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          height: "500px",
          border: "1px solid #ddd",
          borderRadius: "4px",
          padding: "10px",
        }}
      >
        <Chart>
          <Settings />
          <BarSeries
            id="bars"
            name={includeNullRows ? "With Null Rows" : "Without Null Rows"}
            data={currentData}
            xAccessor="time"
            yAccessors={["value"]}
            splitSeriesAccessors={["category"]}
            stackAccessors={["time"]}
          />
        </Chart>
      </div>
    </div>
  );
}

export default App;
