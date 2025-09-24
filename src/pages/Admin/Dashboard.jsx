import React from "react";
import { Card, Statistic, Row, Col } from "antd";

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <Row gutter={16}>
        <Col xs={24} md={6}>
          <Card>
            <Statistic title="Total Companies" value={15} />
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card>
            <Statistic title="Total Students" value={120} />
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card>
            <Statistic title="Active Internships" value={25} />
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card>
            <Statistic title="Pending Approvals" value={4} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
