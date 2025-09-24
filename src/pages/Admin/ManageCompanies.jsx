import React from "react";
import { Card, Table, Tag, Button } from "antd";

export default function ManageCompanies() {
  const data = [
    { key: 1, name: "Tech Solutions", status: "Approved" },
    { key: 2, name: "Innovate Corp", status: "Pending" },
  ];

  const columns = [
    { title: "Company Name", dataIndex: "name", key: "name" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = status === "Approved" ? "green" : "orange";
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: "Action",
      key: "action",
      render: () => (
        <>
          <Button type="primary" size="small" className="mr-2">Approve</Button>
          <Button danger size="small">Reject</Button>
        </>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Card title="Manage Companies" className="shadow-lg">
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
}
