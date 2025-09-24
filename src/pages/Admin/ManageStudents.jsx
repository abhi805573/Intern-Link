import React from "react";
import { Card, Table, Button } from "antd";

export default function ManageStudents() {
  const data = [
    { key: 1, name: "John Doe", email: "john@example.com" },
    { key: 2, name: "Jane Smith", email: "jane@example.com" },
  ];

  const columns = [
    { title: "Student Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Button type="primary" size="small">
          View Profile
        </Button>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Card title="Manage Students" className="shadow-lg">
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
}
