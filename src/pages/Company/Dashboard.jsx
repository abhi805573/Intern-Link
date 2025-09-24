import React, { useState, useEffect } from "react";
import { Card, Statistic, Row, Col, Spin } from "antd";

export default function CompanyDashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  // Placeholder for future backend fetch
  useEffect(() => {
    // Example: fetch from API later
    // fetch("/api/company/dashboard")
    //   .then(res => res.json())
    //   .then(data => setDashboardData(data));

    // For now, we just leave it empty for structure
    setDashboardData({}); // empty object, no hardcoded values
  }, []);

  if (!dashboardData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" tip="Loading Dashboard..." />
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Company Dashboard</h1>
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic
              title="Posted Internships"
              value={dashboardData.postedInternships ?? "-"} // placeholder
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic
              title="Total Applicants"
              value={dashboardData.totalApplicants ?? "-"} // placeholder
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic
              title="Interviews Scheduled"
              value={dashboardData.interviewsScheduled ?? "-"} // placeholder
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
