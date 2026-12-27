import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Fruits", value: 11 },
  { name: "Bakery", value: 6 },
  { name: "Kitchen", value: 7 },
  { name: "Snacks", value: 4 },
  { name: "Other", value: 9 },
];

const COLORS = [
  "#F95C4B",
  "#FA7D6F",
  "#FB9D93",
  "#FDBEB7",
  "#FCAEA5",
];

export default function CategoryChart() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#F95C4B"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}