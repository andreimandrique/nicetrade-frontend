import {
  Tooltip,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ReferenceLine,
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
  const volume = parseFloat(item.volume);
  const rsi = item.rsi == null ? null : parseFloat(item.rsi);

  return {
    ...item,
    open,
    close,
    high,
    low,
    volume,
    time: formatUtcTime24(item.openTime),
    rsi,
  };
});

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;

    const rsiText =
      item.rsi == null || Number.isNaN(Number(item.rsi))
        ? "N/A"
        : Number(item.rsi).toFixed(2);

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
        <p style={{ margin: 0 }}>Close: ${item.close.toFixed(2)}</p>
        <p style={{ margin: 0 }}>RSI: {rsiText}</p>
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
        <XAxis dataKey="openTime" tickFormatter={formatUtcTime24} />
        <YAxis domain={[0, 100]} ticks={[30, 50, 70, 100]} orientation="left" />
        <ReferenceLine y={70} stroke="#3b82f6" strokeDasharray="4 4" />
        <ReferenceLine y={30} stroke="#3b82f6" strokeDasharray="4 4" />
        <Line dataKey="rsi" strokeWidth={2} dot={false} connectNulls />
        <Tooltip filterNull={false} content={<CustomTooltip />} />
      </LineChart>
    </>
  );
}

export default RSIChart;
