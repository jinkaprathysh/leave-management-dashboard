import { useEffect, useState } from "react";

import WelcomeBanner from "../components/WelcomeBannner";
import SummaryCards from "../components/SummaryCards";
import LeaveTrendChart from "../components/LeaveTrendChart";
import UpcomingHolidays from "../components/UpcomingHolidays";
import RecentRequests from "../components/RecentRequests";

function EmployeeDashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    const res = await getEmployeeDashboard();

    setData(res.data);
  };

  return (
    <>
      <WelcomeBanner name={data.firstName} pendingLeaves={data.pendingLeaves} />

      <SummaryCards
        cards={[
          {
            title: "Leave Balance",
            value: data.leaveBalance,
            subtitle: "days remaining",
          },
          {
            title: "Pending",
            value: data.pendingLeaves,
            subtitle: "awaiting approval",
          },
          {
            title: "Approved",
            value: data.approvedLeaves,
            subtitle: "this year",
          },
          {
            title: "Rejected",
            value: data.rejectedLeaves,
            subtitle: "this year",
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
          title="Leave Usage"
          data={data.leaveUsage}
          dataKey="days"
        />

        <UpcomingHolidays holidays={data.holidays} />
      </div>

      <RecentRequests requests={data.recentRequests} isHr={false} />
    </>
  );
}

export default EmployeeDashboard;
