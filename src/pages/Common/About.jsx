import React from "react";
import { Card, Row, Col } from "antd";

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">About InternLink</h1>
        <p className="text-lg text-gray-600">
          InternLink is your one-stop platform that connects students, companies,
          and administrators in a seamless internship & placement ecosystem.
        </p>
      </div>

      {/* Mission Section */}
      <Row gutter={[24, 24]} className="mb-12">
        <Col xs={24} md={12}>
          <Card className="h-full shadow-lg hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-semibold mb-3">🎯 Our Mission</h2>
            <p className="text-gray-600">
              To simplify the internship and placement process by bridging the gap
              between students and recruiters. We empower students to showcase
              their skills and companies to find the right talent quickly.
            </p>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card className="h-full shadow-lg hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-semibold mb-3">🌟 Why InternLink?</h2>
            <ul className="list-disc ml-5 text-gray-600 space-y-2">
              <li>Centralized dashboard for students, companies & admins</li>
              <li>Real-time application tracking & notifications</li>
              <li>Verified profiles & secure environment</li>
              <li>Seamless user experience with modern design</li>
            </ul>
          </Card>
        </Col>
      </Row>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto">
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8}>
            <Card className="h-full text-center shadow-lg hover:shadow-2xl transition-all">
              <h2 className="text-xl font-bold mb-3">🚀 For Students</h2>
              <p className="text-gray-600">
                Explore internships, build professional profiles, apply with
                confidence, and track your journey in real time.
              </p>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full text-center shadow-lg hover:shadow-2xl transition-all">
              <h2 className="text-xl font-bold mb-3">🏢 For Companies</h2>
              <p className="text-gray-600">
                Post openings, filter applications, shortlist candidates, and hire
                the best talent through one platform.
              </p>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className="h-full text-center shadow-lg hover:shadow-2xl transition-all">
              <h2 className="text-xl font-bold mb-3">🔑 For Admins</h2>
              <p className="text-gray-600">
                Oversee activity, verify profiles, monitor postings, and ensure a
                safe & trustworthy ecosystem for all.
              </p>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Footer Section */}
      <div className="text-center mt-16">
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Building Careers. Connecting Talent.
        </h3>
        <p className="text-gray-500">
          InternLink is more than a platform — it’s your career companion.
        </p>
      </div>
    </div>
  );
}
