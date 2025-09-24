import React from "react";
import { Form, Input, Button, Card } from "antd";

export default function Contact() {
  const handleSubmit = (values) => {
    console.log("Contact form submitted:", values);
  };

  return (
    <div className="p-6 flex justify-center">
      <Card title="Contact Us" className="w-full max-w-lg shadow-lg">
        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input placeholder="Your name" />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input type="email" placeholder="Your email" />
          </Form.Item>
          <Form.Item name="message" label="Message" rules={[{ required: true }]}>
            <Input.TextArea rows={4} placeholder="Your message" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Send Message
          </Button>
        </Form>
      </Card>
    </div>
  );
}
    