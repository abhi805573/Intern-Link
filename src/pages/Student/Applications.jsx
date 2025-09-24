import React, { useState } from "react";
import { Card, List, Tag, Button, Empty } from "antd";

export default function Applications() {
  // 🔹 Initially empty (later you’ll fetch from backend)
  const [applications, setApplications] = useState([]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "gold";
      case "Accepted":
        return "green";
      case "Rejected":
        return "red";
      default:
        return "blue";
    }
  };

  return (
    <div className="p-6">
      <Card title="My Applications" variant="borderless" className="shadow-lg">
        {applications.length > 0 ? (
          <List
            itemLayout="horizontal"
            dataSource={applications}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <Button type="link" size="small" key="view">
                    View
                  </Button>,
                ]}
              >
                <List.Item.Meta
                  title={item.title}
                  description={`Company: ${item.company} | Applied On: ${item.appliedOn}`}
                />
                <Tag color={getStatusColor(item.status)}>{item.status}</Tag>
              </List.Item>
            )}
          />
        ) : (
          <Empty description="No applications found. Apply to internships to see them here." />
        )}
      </Card>
    </div>
  );
}
