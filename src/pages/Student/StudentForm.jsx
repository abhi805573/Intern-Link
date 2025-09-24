import React, { useState } from "react";
import { Form, Input, Button, Select, DatePicker, message } from "antd";
import studentService from "../../services/studentService"; // ✅ API call

const { Option } = Select;

const StudentForm = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      setLoading(true);
      // format date
      const payload = {
        ...values,
        dob: values.dob.format("YYYY-MM-DD"),
      };

      await studentService.createStudent(payload);
      message.success("Student profile created successfully!");
      form.resetFields();
    } catch (error) {
      console.error(error);
      message.error("Failed to submit student form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Student Profile Form</h2>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ gender: "Male" }}
      >
        {/* Full Name */}
        <Form.Item
          label="Full Name"
          name="fullName"
          rules={[{ required: true, message: "Please enter your full name" }]}
        >
          <Input placeholder="Enter full name" />
        </Form.Item>

        {/* Email */}
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Enter a valid email" },
          ]}
        >
          <Input placeholder="Enter email address" />
        </Form.Item>

        {/* Phone */}
        <Form.Item
          label="Phone Number"
          name="phone"
          rules={[
            { required: true, message: "Please enter phone number" },
            { pattern: /^[0-9]{10}$/, message: "Enter valid 10-digit phone number" },
          ]}
        >
          <Input placeholder="Enter phone number" />
        </Form.Item>

        {/* Gender */}
        <Form.Item
          label="Gender"
          name="gender"
          rules={[{ required: true, message: "Please select gender" }]}
        >
          <Select>
            <Option value="Male">Male</Option>
            <Option value="Female">Female</Option>
            <Option value="Other">Other</Option>
          </Select>
        </Form.Item>

        {/* Date of Birth */}
        <Form.Item
          label="Date of Birth"
          name="dob"
          rules={[{ required: true, message: "Please select date of birth" }]}
        >
          <DatePicker className="w-full" />
        </Form.Item>

        {/* College */}
        <Form.Item
          label="College Name"
          name="college"
          rules={[{ required: true, message: "Please enter college name" }]}
        >
          <Input placeholder="Enter college/university name" />
        </Form.Item>

        {/* Skills */}
        <Form.Item
          label="Skills"
          name="skills"
          rules={[{ required: true, message: "Please enter skills" }]}
        >
          <Input placeholder="e.g. React, Java, SQL" />
        </Form.Item>

        {/* Submit */}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="w-full"
            loading={loading}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default StudentForm;
