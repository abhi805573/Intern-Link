import React, { useState } from "react";
import { Card, Form, Input, Button, DatePicker, Select, InputNumber } from "antd";

const { TextArea } = Input;
const { Option } = Select;

export default function PostInternship() {
  const [loading, setLoading] = useState(false);

  const handlePost = async (values) => {
    setLoading(true);
    console.log("📌 New Internship Posted:", values);

    // 🔹 Later replace with real backend call
    // await api.post("/internships", values);

    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="p-6">
      <Card title="Post a New Internship" variant="borderless" className="shadow-lg">
        <Form
          layout="vertical"
          onFinish={handlePost}
          autoComplete="off"
          initialValues={{ mode: "remote", duration: 1 }}
        >
          {/* Internship Title */}
          <Form.Item
            name="title"
            label="Internship Title"
            rules={[{ required: true, message: "Please enter internship title" }]}
          >
            <Input placeholder="e.g., Frontend Developer Intern" />
          </Form.Item>

          {/* Description */}
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "Please enter internship description" }]}
          >
            <TextArea rows={4} placeholder="Describe responsibilities, requirements, etc." />
          </Form.Item>

          {/* Location + Mode */}
          <Form.Item name="location" label="Location">
            <Input placeholder="e.g., Bangalore, India" />
          </Form.Item>

          <Form.Item name="mode" label="Internship Mode">
            <Select>
              <Option value="remote">Remote</Option>
              <Option value="onsite">Onsite</Option>
              <Option value="hybrid">Hybrid</Option>
            </Select>
          </Form.Item>

          {/* Duration */}
          <Form.Item
            name="duration"
            label="Duration (in months)"
            rules={[{ required: true, message: "Please specify duration" }]}
          >
            <InputNumber min={1} max={12} className="w-full" />
          </Form.Item>

          {/* Stipend */}
          <Form.Item name="stipend" label="Stipend (₹)">
            <InputNumber min={0} step={1000} className="w-full" />
          </Form.Item>

          {/* Deadline */}
          <Form.Item
            name="deadline"
            label="Application Deadline"
            rules={[{ required: true, message: "Please select deadline" }]}
          >
            <DatePicker className="w-full" />
          </Form.Item>

          {/* Submit */}
          <Button type="primary" htmlType="submit" loading={loading} block>
            Post Internship
          </Button>
        </Form>
      </Card>
    </div>
  );
}
