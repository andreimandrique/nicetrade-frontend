import {
  BarChart,
  Tooltip,
  ErrorBar,
  Rectangle,
  XAxis,
  YAxis,
  Bar,
  DefaultZIndexes,
} from "recharts";

import rawData from "../assets/btc.json";

const formatUtcTime24 = (timestamp) =>
  new Date(Number(timestamp)).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });

const data = rawData.map((item) => {
  const open = parseFloat(item.open);
  const close = parseFloat(item.close);
  const high = parseFloat(item.high);
  const low = parseFloat(item.low);
  return {
    ...item,
    open,
    close,
    high,
    low,
    time: formatUtcTime24(item.openTime),
  };
});

const Candlestick = (props) => {
  const color =
    props.payload.open < props.payload.close ? "#22c55e" : "#ef4444";
  return <Rectangle {...props} fill={color} stroke="none" />;
};

const barDataKey = (entry) => [
  Math.min(entry.close, entry.open),
  Math.max(entry.close, entry.open),
];

const whiskerDataKey = (entry) => {
  const highEnd = Math.max(entry.close, entry.open);
  return [highEnd - entry.low, entry.high - highEnd];
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div
        style={{
          background: "#ffffff",
          color: "#0f172a",
          padding: "12px 14px",
          borderRadius: "8px",
          fontSize: "12px",
          fontFamily: "monospace",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          minWidth: "140px",
        }}
      >
        <p style={{ margin: "0 0 5px 0" }}>
          <strong>Time: {item.time}</strong>
        </p>
        <p style={{ margin: 0 }}>Open: ${item.open.toFixed(2)}</p>
        <p style={{ margin: 0 }}>High: ${item.high.toFixed(2)}</p>
        <p style={{ margin: 0 }}>Low: ${item.low.toFixed(2)}</p>
        <p style={{ margin: 0 }}>Close: ${item.close.toFixed(2)}</p>
      </div>
    );
  }
};

function FinancialChart() {
  return (
    <>
      <BarChart
        style={{ width: "100%", aspectRatio: 1.618, maxWidth: 600 }}
        data={data}
        responsive
      >
        <XAxis dataKey="time" />
        <YAxis domain={["dataMin - 1", "dataMax + 1"]} orientation="left" />
        <Bar dataKey={barDataKey} shape={Candlestick}>
          <ErrorBar
            dataKey={whiskerDataKey}
            width={0}
            zIndex={DefaultZIndexes.bar - 1}
          />
        </Bar>
        <Tooltip content={<CustomTooltip />} />
      </BarChart>
    </>
  );
}

export default FinancialChart;
