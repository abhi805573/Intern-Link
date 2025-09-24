// src/pages/Common/Internships.jsx
import React, { useState } from "react";
import { Card, Button, Row, Col, Select, Input, Slider } from "antd";
import { SearchOutlined, EnvironmentOutlined } from "@ant-design/icons";

const internships = [
  { id: 1, title: "Frontend Developer Intern", 
    company: "Google", 
    location: "Bangalore, India", 
    stipend: 20000 
  },

  { id: 2, 
    title: "Data Analyst Intern", 
    company: "TCS", 
    location: "Pune, India", 
    stipend: 15000 
  },

  { id: 3, 
    title: "Backend Developer Intern", 
    company: "Microsoft", 
    location: "Hyderabad, India", 
    stipend: 25000 
  },

  { id: 4, 
    title: "AI/ML Intern", 
    company: "Infosys", 
    location: "Chennai, India", 
    stipend: 18000 
  },
];

export default function Internships() {
  // State for filters
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState(null);
  const [minStipend, setMinStipend] = useState(0);

  // Unique locations for filter
  const locations = [...new Set(internships.map(i => i.location))];

  // Filtered internships
  const filtered = internships.filter(i =>
    i.title.toLowerCase().includes(search.toLowerCase()) &&(!location || i.location === location) &&i.stipend >= minStipend
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">🌟 Available Internships</h1>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-2xl shadow-md mb-8">
        <Row gutter={[16, 16]}>
          <Col xs={24} md={10}>
            <Input
              placeholder="Search Internship"
              prefix={<SearchOutlined />}
              value={search}
              onChange={e => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} md={7}>
            <Select
              placeholder="Filter by Location"
              allowClear
              value={location}
              onChange={setLocation}
              style={{ width: "100%" }}
              suffixIcon={<EnvironmentOutlined />}
            >
              {locations.map(l => (
                <Select.Option key={l}>{l}</Select.Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} md={7}>
            <p className="mb-1 text-sm">Min Stipend</p>
            <Slider
              min={0}
              max={30000}
              step={5000}
              value={minStipend}
              onChange={setMinStipend}
              tooltip={{ formatter: v => `₹${v}` }}
            />
          </Col>
        </Row>
      </div>

      {/* Internship Cards */}
      <Row gutter={[16, 16]}>
        {filtered.length ? (
          filtered.map(i => (
            <Col xs={24} md={12} lg={8} key={i.id}>
              <Card
                title={i.title}
                hoverable
                className="shadow-md rounded-xl transition transform hover:scale-105"
              >
                {/* 👇 Added company name below title */}
                <p className="text-blue-600 font-semibold mb-2">
                  {i.company} Internship
                </p>
                <p><b>Location:</b> {i.location}</p>
                <p><b>Stipend:</b> ₹{i.stipend.toLocaleString()}</p>
                <Button type="primary" block>Apply Now 🚀</Button>
              </Card>
            </Col>
          ))
        ) : (
          <Col span={24} className="text-center">
            <p className="text-lg font-semibold text-gray-500">
              No internships found 🚫
            </p>
          </Col>
        )}
      </Row>
    </div>
  );
}
