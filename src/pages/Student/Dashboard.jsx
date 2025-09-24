import React, { useEffect, useState } from "react";
import { Card, Row, Col, Typography, List, Avatar, Empty, Spin } from "antd";

const { Title, Text } = Typography;

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [recommendedInternships, setRecommendedInternships] = useState([]);

  // 🔹 Simulating API Call (replace with real backend later)
  useEffect(() => {
    setTimeout(() => {
      // Example: Replace this with axios/fetch
      setStats({
        applications: 0,
        activeInternships: 0,
        profileCompletion: 0,
        upcomingInterviews: 0,
      });
      setNotifications([]); // No notifications yet
      setRecommendedInternships([]); // No internships yet
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <Title level={3} className="mb-4">
        Welcome Student 👋
      </Title>

      {/* Top Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card title="Total Applications" variant="borderless">
            <Text strong>{stats?.applications || 0}</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card title="Active Internships" variant="borderless">
            <Text strong>{stats?.activeInternships || 0}</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card title="Profile Completion" variant="borderless">
            <Text strong>{stats?.profileCompletion || 0}%</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card title="Upcoming Interviews" variant="borderless">
            <Text strong>{stats?.upcomingInterviews || 0}</Text>
          </Card>
        </Col>
      </Row>

      {/* Notifications & Recommended Internships */}
      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} md={12}>
          <Card title="Notifications" variant="borderless">
            {notifications.length > 0 ? (
              <List
                dataSource={notifications}
                renderItem={(item) => (
                  <List.Item>
                    <Text>{item.text}</Text>
                  </List.Item>
                )}
              />
            ) : (
              <Empty description="No Notifications" />
            )}
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Recommended Internships" variant="borderless">
            {recommendedInternships.length > 0 ? (
              <List
                itemLayout="horizontal"
                dataSource={recommendedInternships}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar>{item.company[0]}</Avatar>}
                      title={<Text strong>{item.role}</Text>}
                      description={`${item.company} • ${item.location}`}
                    />
                  </List.Item>
                )}
              />
            ) : (
              <Empty description="No Recommendations" />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
