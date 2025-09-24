// src/pages/Common/Companies.jsx
import React, { useState } from "react";
import { Card, Row, Col } from "antd";
import { ChevronDown, ChevronUp } from "lucide-react";

const companies = [
  {
    id: 1,
    name: "Infosys",
    industry: "IT Services",
    location: "Pune, India",
    website: "https://www.infosys.com",
    description:
      "Infosys is a global leader in consulting, technology, and outsourcing solutions.",
    logo: "/comp_logo/infi.png",
  },
  {
    id: 2,
    name: "Wipro",
    industry: "IT Consulting",
    location: "Bangalore, India",
    website: "https://www.wipro.com",
    description:
      "Wipro is a leading global information technology, consulting, and business process services company.",
    logo: "/comp_logo/wipro.png",
  },
  {
    id: 3,
    name: "Persistent",
    industry: "Software",
    location: "Nagpur, India",
    website: "https://www.persistent.com",
    description: "Persistent builds software solutions for enterprises globally.",
    logo: "/comp_logo/persistent.png",
  },
  {
    id: 4,
    name: "Capgemeinii",
    industry: "Software",
    location: "Nagpur, India",
    website: "https://www.persistent.com",
    description: "Persistent builds software solutions for enterprises globally.",
    logo: "/comp_logo/capg.png",
  },
    {
    id: 5,
    name: "TCS",
    industry: "Software",
    location: "Nagpur, India",
    website: "https://www.persistent.com",
    description: "Persistent builds software solutions for enterprises globally.",
    logo: "/comp_logo/tcs.png",
  },
    {
    id: 6,
    name: "Persistent",
    industry: "Software",
    location: "Nagpur, India",
    website: "https://www.persistent.com",
    description: "Persistent builds software solutions for enterprises globally.",
    logo: "/comp_logo/persistent.png",
  },
    {
    id: 7,
    name: "Persistent",
    industry: "Software",
    location: "Nagpur, India",
    website: "https://www.persistent.com",
    description: "Persistent builds software solutions for enterprises globally.",
    logo: "/comp_logo/persistent.png",
  },
];

const Companies = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <Row gutter={[16, 16]} className="p-6">
      {companies.map((company) => (
        <Col key={company.id} xs={24} sm={12} md={8} lg={6}>
          <Card
            hoverable
            className="shadow-md rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative"
            cover={
              <div className="flex justify-center items-center bg-gray-50 p-6">
                <img
                  alt={company.name}
                  src={company.logo}
                  className="h-20 w-20 object-contain rounded-full border bg-white p-2"
                />
              </div>
            }
          >
            {/* Header with Arrow */}
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleExpand(company.id)}
            >
              <h3 className="text-lg font-semibold">{company.name}</h3>
              {expandedCard === company.id ? (
                <ChevronUp className="text-blue-500" />
              ) : (
                <ChevronDown className="text-gray-500" />
              )}
            </div>

            {/* Expanded Details */}
            {expandedCard === company.id && (
              <div className="mt-3 text-sm text-gray-600 space-y-1 animate-fadeIn">
                <p>
                  <strong>Industry:</strong> {company.industry}
                </p>
                <p>
                  <strong>Location:</strong> {company.location}
                </p>
                <p>
                  <strong>Website:</strong>{" "}
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 underline"
                  >
                    {company.website}
                  </a>
                </p>
                <p>
                  <strong>Description:</strong> {company.description}
                </p>
              </div>
            )}
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default Companies;
