import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

function LeaveStatusChart({ approved, pending, rejected }) {
  const data = [
    {
      name: "Approved",
      value: approved,
    },
    {
      name: "Pending",
      value: pending,
    },
    {
      name: "Rejected",
      value: rejected,
    },
  ];

  const COLORS = ["#22C55E", "#F59E0B", "#EF4444"];

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        padding: "24px",
        border: "1px solid #E2E8F0",
        height: "88%",
      }}
    >
      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: "'DM Serif Display', serif",
            fontSize: "23px",
            fontWeight: "400",
            color: "#0F172A",
          }}
        >
          Leave Status Overview
        </h2>

        <p
          style={{
            marginTop: "6px",
            color: "#64748B",
            fontSize: "14px",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Distribution of leave requests
        </p>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          marginTop: "10px",
          flexWrap: "wrap",
          fontFamily: "Inter, sans-serif",
          fontSize: "14px",
        }}
      >
        <span
          style={{
            color: "#22C55E",
            fontWeight: "600",
          }}
        >
          ● Approved ({approved})
        </span>

        <span
          style={{
            color: "#F59E0B",
            fontWeight: "600",
          }}
        >
          ● Pending ({pending})
        </span>

        <span
          style={{
            color: "#EF4444",
            fontWeight: "600",
          }}
        >
          ● Rejected ({rejected})
        </span>
      </div>
    </div>
  );
}

export default LeaveStatusChart;
