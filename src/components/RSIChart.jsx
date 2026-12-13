import {
  CartesianGrid,
  Tooltip,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts";

import rawData from "../assets/btc.json";

const data = rawData.map((item) => {
  const open = parseFloat(item.open);
  const close = parseFloat(item.close);
  const high = parseFloat(item.high);
  const low = parseFloat(item.low);
  const volume = parseFloat(item.volume);
  const rsi = item.rsi == null ? null : parseFloat(item.rsi);

  return {
    ...item,
    open,
    close,
    high,
    low,
    volume,
    time: new Date(item.openTime).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    rsi,
  };
});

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

function RSIChart() {
  return (
    <>
      <LineChart
        style={{ width: "100%", aspectRatio: 1.618, maxWidth: 600 }}
        data={data}
        responsive
      >
        <XAxis dataKey="time" />
        <YAxis domain={[0, 100]} ticks={[30, 50, 70, 100]} orientation="left" />
        <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="4 4" />
        <ReferenceLine y={30} stroke="#22c55e" strokeDasharray="4 4" />
        <Line dataKey="rsi" strokeWidth={2} dot={false} connectNulls></Line>
        <Tooltip />
      </LineChart>
    </>
  );
}

export default RSIChart;
