import React from "react";
import { Button, Card } from "antd";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Building2,
  ShieldCheck,
  UserPlus,
  LogIn,
  Briefcase,
  Quote,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[70vh] bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to InternLink</h1>
        <p className="max-w-2xl mb-6 text-lg">
          Find your perfect internship or hire the best talent. Connecting
          students, companies, and admins in one platform.
        </p>
        <div className="space-x-4">
          <Link to="/register">
            <Button type="primary" size="large">
              Get Started
            </Button>
          </Link>
          <Link to="/about">
            <Button size="large">Learn More</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Why InternLink?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card hoverable>
            <GraduationCap size={40} className="mx-auto text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold">For Students</h3>
            <p>Find internships easily and build your career.</p>
          </Card>
          <Card hoverable>
            <Building2 size={40} className="mx-auto text-green-500 mb-4" />
            <h3 className="text-xl font-semibold">For Companies</h3>
            <p>Hire the best student talent quickly and efficiently.</p>
          </Card>
          <Card hoverable>
            <ShieldCheck size={40} className="mx-auto text-purple-500 mb-4" />
            <h3 className="text-xl font-semibold">For Admins</h3>
            <p>Manage the platform and verify student/company profiles.</p>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 bg-white text-center">
        <h2 className="text-3xl font-bold mb-10">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card>
            <UserPlus size={40} className="mx-auto text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold">Step 1: Register</h3>
            <p>Create your free account in minutes.</p>
          </Card>
          <Card>
            <LogIn size={40} className="mx-auto text-green-500 mb-4" />
            <h3 className="text-lg font-semibold">Step 2: Login</h3>
            <p>Sign in to your dashboard as student/company.</p>
          </Card>
          <Card>
            <Briefcase size={40} className="mx-auto text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold">Step 3: Get Started</h3>
            <p>Apply for internships or hire top talent.</p>
          </Card>
        </div>
      </section>

      {/* Popular Companies */}
      <section className="py-16 px-6 text-center bg-gray-white-50">
        <h2 className="text-3xl font-bold mb-10">Trusted By Companies</h2>
        <div className="flex flex-wrap justify-center gap-9">
          <img src="/comp_logo/gogle.png" alt="Capgemini" className="h-12" />
          <img src="/comp_logo/tcs.png" alt="TCS" className="h-12" />
          <img src="/comp_logo/infi.png" alt="Infosys" className=" h-15" />
          <img src="/comp_logo/wipro.png" alt="Wipro" className="h-18" />
          <img src="/comp_logo/persistent.png" alt="Persistent" className="h-14" />
        </div>
      </section>

      {/* Testimonials */}
      {/* <section className="py-16 px-6 bg-white text-center">
        <h2 className="text-3xl font-bold mb-10">What People Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <Card>
            <Quote className="mx-auto text-blue-500 mb-4" size={32} />
            <p className="italic">
              “Thanks to InternLink, I got my dream internship at Infosys!”
            </p>
            <h4 className="mt-4 font-semibold">– Student, Abhi</h4>
          </Card>
          <Card>
            <Quote className="mx-auto text-green-500 mb-4" size={32} />
            <p className="italic">
              “InternLink helped us connect with amazing student talent.”
            </p>
            <h4 className="mt-4 font-semibold">– HR, TCS</h4>
          </Card>
        </div>
      </section> */}

      {/* Final CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to kickstart your career?
        </h2>
        <p className="mb-6">Join InternLink today and find your opportunity.</p>
        <Link to="/register">
          <Button type="primary" size="large">
            Register Now
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-6 text-center">
        <div className="mb-4 space-x-6 " >
          <Link to="/about" className="hover:underline">
            About
          </Link>
          <Link to="/faq" className="hover:underline">
            FAQ
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
          <Link to="/terms" className="hover:underline">
            Terms
          </Link>
          <Link to="/privacy" className="hover:underline">
            Privacy
          </Link>
        </div>
        <p className="text-gray-400">
          © {new Date().getFullYear()} 
        </p>
      </footer>
    </div>
  );
}
