import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 15000 },
    { month: "Mar", revenue: 11500 },
    { month: "Apr", revenue: 19000 },
    { month: "May", revenue: 21000 },
    { month: "Jun", revenue: 20000 },
    { month: "Jul", revenue: 25000 },
    { month: "Aug", revenue: 20000 },
    { month: "Sep", revenue: 19000 },
    { month: "Oct", revenue: 24000 },
    { month: "Nov", revenue: 26000 },
    { month: "Dec", revenue: 32000 },
];

export default function RevenueChart() {
    return (
        <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient
                            id="revenueGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor="#F95C4B"
                                stopOpacity={0.25}
                            />
                            <stop
                                offset="100%"
                                stopColor="#F95C4B"
                                stopOpacity={0.02}
                            />
                        </linearGradient>
                    </defs>

                    <CartesianGrid
                        stroke="transparent"
                        vertical={false}
                    />

                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />

                    <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#F95C4B"
                        strokeWidth={3}
                        fill="url(#revenueGradient)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}