import React, { useEffect, useState } from "react";
import { Card, Typography, Row, Col, List, Empty, Spin, Button } from "antd";

const { Title, Text } = Typography;

export default function StudentProfile() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  // 🔹 Simulated API call (replace with real backend)
  useEffect(() => {
    setTimeout(() => {
      setProfile({
        name: "",
        email: "",
        phone: "",
        education: [],
        skills: [],
        resume: null,
      });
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
      <Title level={3} className="mb-4">
        My Profile 👤
      </Title>

      {/* Basic Info */}
      <Card title="Basic Information" variant="borderless" className="mb-4">
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Text strong>Name:</Text>{" "}
            {profile?.name ? profile.name : <Text type="secondary">Not Provided</Text>}
          </Col>
          <Col xs={24} sm={12}>
            <Text strong>Email:</Text>{" "}
            {profile?.email ? profile.email : <Text type="secondary">Not Provided</Text>}
          </Col>
          <Col xs={24} sm={12}>
            <Text strong>Phone:</Text>{" "}
            {profile?.phone ? profile.phone : <Text type="secondary">Not Provided</Text>}
          </Col>
        </Row>
      </Card>

      {/* Education */}
      <Card title="Education" variant="borderless" className="mb-4">
        {profile?.education?.length > 0 ? (
          <List
            dataSource={profile.education}
            renderItem={(item) => (
              <List.Item>
                <Text>{`${item.degree} at ${item.institution} (${item.year})`}</Text>
              </List.Item>
            )}
          />
        ) : (
          <Empty description="No Education Added" />
        )}
      </Card>

      {/* Skills */}
      <Card title="Skills" variant="borderless" className="mb-4">
        {profile?.skills?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <Empty description="No Skills Added" />
        )}
      </Card>

      {/* Resume */}
      <Card title="Resume" variant="borderless" className="mb-4">
        {profile?.resume ? (
          <Button type="primary" href={profile.resume} target="_blank">
            View Resume
          </Button>
        ) : (
          <Empty description="No Resume Uploaded" />
        )}
      </Card>
    </div>
  );
}
