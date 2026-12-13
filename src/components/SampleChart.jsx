import {
  CartesianGrid,
  Tooltip,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { date: "2025-03-01", value: 100 },
  { date: "2025-03-02", value: 121 },
  { date: "2025-03-03", value: 115 },
  { date: "2025-03-04", value: 134 },
  { date: "2025-03-05", value: 142 },
  { date: "2025-03-06", value: 128 },
  { date: "2025-03-07", value: 155 },
  { date: "2025-03-08", value: 162 },
  { date: "2025-03-09", value: 148 },
  { date: "2025-03-10", value: 175 },
];

function SampleChart() {
  return (
    <>
      <LineChart
        style={{ width: "100%", aspectRatio: 1.618, maxWidth: 600 }}
        data={data}
        responsive
      >
        <CartesianGrid />
        <Line dataKey="value" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </>
  );
}

export default SampleChart;
