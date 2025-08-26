import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export default function Gauge({ value = 0 }) {
  const data = [{ name: "readiness", value }];

  return (
    <div style={{ width: 320, height: 220 }}>
      <RadialBarChart
        width={320}
        height={220}
        data={data}
        innerRadius={60}
        outerRadius={100}
        startAngle={180}
        endAngle={0}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          angleAxisId={0}
          tick={false}
        />
        {/* Ensure correct direction by removing clockWise */}
        <RadialBar
          dataKey="value"
          cornerRadius={10}
          fill="#4caf50"
        />
      </RadialBarChart>
      <div style={{ textAlign: "center", marginTop: -20, fontWeight: "700" }}>
        {value}% Placement Readiness
      </div>
    </div>
  );
}
