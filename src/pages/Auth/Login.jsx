import React, { useContext, useState } from "react";
import { Button, Input, Form, Card, Typography, Select } from "antd";
import { AuthContext } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const { Text } = Typography;
const { Option } = Select;

export default function Login() {
  const { login } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (values) => {
    setLoading(true);

    setTimeout(() => {
      // Save logged-in user (normalize role to lowercase)
      const userData = {
        name: values.email,
        role: values.role.toLowerCase(),
        token: "abcd1234",
      };
      login(userData);

      // Redirect dynamically
      navigate(`/${userData.role}/dashboard`);

      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card title="Login" className="w-full max-w-sm shadow-lg">
        <Form layout="vertical" onFinish={handleLogin}>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input placeholder="Enter email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          {/* Role selection */}
          <Form.Item name="role" label="Role" rules={[{ required: true }]}>
            <Select placeholder="Select your role">
              <Option value="student">Student</Option>
              <Option value="company">Company</Option>
              <Option value="admin">Admin</Option>
            </Select>
          </Form.Item>

          {/* Forgot password link */}
          <div className="flex justify-end mb-3">
            <Link to="/forgot-password">
              <Text type="secondary" className="cursor-pointer hover:underline">
                Forgot Password?
              </Text>
            </Link>
          </div>

          <Button type="primary" htmlType="submit" block loading={loading}>
            Login
          </Button>
        </Form>
      </Card>
    </div>
  );
}
