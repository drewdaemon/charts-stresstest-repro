import { useState, useRef } from "react";
import { Chart, Settings, BarSeries, Axis } from "@elastic/charts";
import "@elastic/charts/dist/theme_light.css";
import { DATASET_1 } from "./data/dataset1";
import { DATASET_2 } from "./data/dataset2";

function App() {
  const [includeNullRows, setIncludeNullRows] = useState(false);
  const [renderTime, setRenderTime] = useState<number | null>(null);
  const [isRendering, setIsRendering] = useState(true);
  const startTimeRef = useRef<number>(performance.now());

  const currentData = includeNullRows ? DATASET_1 : DATASET_2;

  const handleRenderChange = (isRendered: boolean) => {
    if (isRendered && isRendering) {
      const endTime = performance.now();
      const elapsed = endTime - startTimeRef.current;
      setRenderTime(elapsed);
      setIsRendering(false);
    }
  };

  const handleToggle = () => {
    startTimeRef.current = performance.now();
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
          <Settings
            onRenderChange={handleRenderChange}
            xDomain={{
              min: 1662548010237,
              max: 1662548109237,
              minInterval: 99,
            }}
          />
          <Axis
            id="x"
            position="bottom"
            title="@timestamp per 99 milliseconds"
            gridLine={{
              visible: true,
              strokeWidth: 1,
            }}
            hide={false}
            style={{
              tickLabel: {
                visible: true,
              },
              tickLine: {
                visible: true,
              },
              axisTitle: {
                visible: true,
              },
            }}
          />
          <Axis
            id="left"
            groupId="left"
            position="left"
            title="Count of records"
            gridLine={{
              visible: true,
            }}
            hide={false}
            style={{
              tickLabel: {
                visible: true,
                rotation: 0,
              },
              axisTitle: {
                visible: true,
              },
            }}
            domain={{
              fit: false,
              min: NaN,
              max: NaN,
              includeDataFromIds: [],
            }}
          />
          <BarSeries
            id="bars"
            name={includeNullRows ? "With Null Rows" : "Without Null Rows"}
            data={currentData}
            xAccessor="time"
            xScaleType="time"
            yScaleType="linear"
            timeZone="America/Denver"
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
