import { useEffect, useState } from "react";

import WelcomeBanner from "../components/WelcomeBannner";
import SummaryCards from "../components/SummaryCards";
import LeaveTrendChart from "../components/LeaveTrendChart";
import LeaveStatusChart from "../components/LeaveStatusChart";
import RecentRequests from "../components/RecentRequests";
import { getHrDashboard } from "../services/dashboardService";

function HrDashboard() {
  console.log("HR DASHBOARD RENDERED");
  const [data, setData] = useState({});

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await getHrDashboard();

      console.log("HR Dashboard Response:", res.data);

      setData(res.data);
    } catch (error) {
      console.log("HR Dashboard Error:", error);
    }
  };

  return (
    <>
      <WelcomeBanner name="HR" pendingLeaves={data.pendingLeaves} isHr={true} />

      <SummaryCards
        cards={[
          {
            title: "Employees",
            value: data.totalEmployees,
            subtitle: "active employees",
          },
          {
            title: "Pending",
            value: data.pendingLeaves,
            subtitle: "requests",
          },
          {
            title: "Approved",
            value: data.approvedLeaves,
            subtitle: "requests",
          },
          {
            title: "Rejected",
            value: data.rejectedLeaves,
            subtitle: "requests",
          },
        ]}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          padding: "20px",
        }}
      >
        <LeaveTrendChart
          title="Monthly Leave Requests"
          data={data.monthlyLeaveTrend}
          dataKey="requests"
        />

        <LeaveStatusChart
          approved={data.approvedLeaves}
          pending={data.pendingLeaves}
          rejected={data.rejectedLeaves}
        />
      </div>

      <RecentRequests requests={data.recentRequests} isHr={true} />
    </>
  );
}

export default HrDashboard;
