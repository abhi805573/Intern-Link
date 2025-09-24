import React, { useState } from "react";
import { Button, Input, Form, Card, Select, Checkbox, Divider } from "antd";
import { Link } from "react-router-dom";

export default function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = (values) => {
    setLoading(true);
    console.log("Register Data:", values);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card title="Register" className="w-full max-w-sm shadow-lg">
        <Form layout="vertical" onFinish={handleRegister}>
          {/* Name */}
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input placeholder="Enter name" />
          </Form.Item>

          {/* Email */}
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
            <Input placeholder="Enter email" />
          </Form.Item>

          {/* Password */}
          <Form.Item name="password" label="Password" rules={[{ required: true }]}>
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          {/* Confirm Password */}
          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match!"));
                },
              }),
            ]}
          >
            <Input.Password placeholder="Confirm password" />
          </Form.Item>

          {/* Phone */}
          <Form.Item name="phone" label="Phone Number">
            <Input placeholder="Enter phone number" />
          </Form.Item>

          {/* Role */}
          <Form.Item name="role" label="Role" rules={[{ required: true }]}>
            <Select placeholder="Select role">
              <Select.Option value="student">Student</Select.Option>
              <Select.Option value="company">Company</Select.Option>
            </Select>
          </Form.Item>

          {/* Terms */}
          <Form.Item
            name="terms"
            valuePropName="checked"
            rules={[{ validator: (_, value) => (value ? Promise.resolve() : Promise.reject("You must accept Terms & Conditions")) }]}
          >
            <Checkbox>I agree to the Terms & Conditions</Checkbox>
          </Form.Item>

          {/* Submit Button */}
          <Button type="primary" htmlType="submit" block loading={loading}>
            Register
          </Button>
        </Form>

        {/* Divider */}
        <Divider>Or</Divider>

        {/* Extra Options */}
        <div className="flex flex-col gap-2">
          <Button block >Continue with Google</Button>
          <Button block>Continue with GitHub</Button>
        </div>

        {/* Links */}
        <div className="text-center mt-4">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </Card>
    </div>
  );
}
