import React, { useState } from "react";
import { Card, Form, Input, Button, DatePicker } from "antd";

export default function PostInternship() {
  const [loading, setLoading] = useState(false);

  const handlePost = (values) => {
    setLoading(true);
    console.log("New Internship Posted:", values);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="p-6">
      <Card title="Post a New Internship" className="shadow-lg">
        <Form layout="vertical" onFinish={handlePost}>
          <Form.Item name="title" label="Internship Title" rules={[{ required: true }]}>
            <Input placeholder="Enter internship title" />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input.TextArea rows={4} placeholder="Enter internship description" />
          </Form.Item>
          <Form.Item name="deadline" label="Application Deadline" rules={[{ required: true }]}>
            <DatePicker className="w-full" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Post Internship
          </Button>
        </Form>
      </Card>
    </div>
  );
}
