import React from "react";
import { Card, Descriptions, Button } from "antd";

export default function CompanyProfile() {
  return (
    <div className="p-6">
      <Card
        title="Company Profile"
        extra={<Button type="primary">Edit Profile</Button>}
        className="shadow-lg"
      >
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Company Name">Tech Solutions Pvt Ltd</Descriptions.Item>
          <Descriptions.Item label="Email">contact@techsolutions.com</Descriptions.Item>
          <Descriptions.Item label="Industry">Information Technology</Descriptions.Item>
          <Descriptions.Item label="Location">Mumbai, India</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
}
