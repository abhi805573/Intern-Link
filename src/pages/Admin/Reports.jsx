import React from "react";
import { Card, Table } from "antd";

export default function Reports() {
  const data = [
    { key: 1, type: "Monthly Internships", value: 12 },
    { key: 2, type: "New Companies", value: 3 },
  ];

  const columns = [
    { title: "Report Type", dataIndex: "type", key: "type" },
    { title: "Count", dataIndex: "value", key: "value" },
  ];

  return (
    <div className="p-6">
      <Card title="Reports" className="shadow-lg">
        <Table columns={columns} dataSource={data} pagination={false} />
      </Card>
    </div>
  );
}
