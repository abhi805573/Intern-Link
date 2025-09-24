// src/pages/Common/FAQ.jsx
import React from "react";
import { Collapse } from "antd";

const { Panel } = Collapse;

export default function FAQ() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h1>
      
      <Collapse accordion bordered={true}>
        <Panel header="What is InternLink?" key="1">
          <p>
            InternLink is an internship and placement portal where students can apply
            for internships and companies can hire interns easily.
          </p>
        </Panel>

        <Panel header="How can I apply for an internship?" key="2">
          <p>
            To apply, first register as a student, complete your profile, and then browse
            the available internships. Click "Apply Now" on the internship card.
          </p>
        </Panel>

        <Panel header="Is registration free?" key="3">
          <p>
            Yes! Registration for students as well as companies is completely free.
          </p>
        </Panel>

        <Panel header="How do companies post internships?" key="4">
          <p>
            Companies need to register an account, log in, and then use the "Post Internship"
            option from their dashboard.
          </p>
        </Panel>

        <Panel header="Who can use InternLink?" key="5">
          <p>
            Students, Companies, and Admins – each role has different features and dashboards.
          </p>
        </Panel>
      </Collapse>
    </div>
  );
}
