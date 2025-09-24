import React from "react";
import { Card, Table, Tag } from "antd";

export default function Applicants() {
  const data = [
    { key: 1, name: " Abhi kmbale", status: "Pending" },
    { key: 2, name: "Prathmesh Jadhav", status: "Interview Scheduled" },
  ];

  const columns = [
    { title: "Applicant Name", dataIndex: "name", key: "name" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = status === "Pending" ? "orange" : "green";
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  return (
    <div className="p-6">
      <Card title="Applicants List" className="shadow-lg">
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
}
