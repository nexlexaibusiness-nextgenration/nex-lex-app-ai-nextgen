// src/pages/PricingPage.jsx
import React from 'react';
import { CheckCircle2 } from 'lucide-react'; // For feature checkmarks
import { Link } from 'react-router-dom'; // For "Sign Up" links

const pricingPlans = [
  {
    name: "No-Cost",
    price: "$0",
    description: "Perfect for getting started and exploring basic features.",
    features: [
      "1 AI Assistant Instance",
      "Basic Reporting",
      "Community Support",
      "Limited Data Storage",
    ],
    buttonText: "Start for No-Cost",
    link: "/signup",
    highlight: false,
  },
  {
    name: "Basic",
    price: "$49/mo", // Increased
    description: "Essential tools for individuals and small projects.",
    features: [
      "3 AI Assistant Instances",
      "Advanced Reporting",
      "Email Support",
      "25 GB Data Storage", // Increased
      "Basic CRM Integration",
    ],
    buttonText: "Get Started",
    link: "/signup",
    highlight: false,
  },
  {
    name: "Solopreneur",
    price: "$129/mo", // UPDATED as requested
    description: "Tailored for individual entrepreneurs and consultants, maximizing personal productivity.",
    features: [
      "7 AI Assistant Instances", // Increased
      "Premium Reporting & Analytics",
      "Priority Email Support",
      "100 GB Data Storage", // Increased
      "Full CRM Integration",
      "Customizable AI Workflows",
      "Exclusive Templates Library", // Added
    ],
    buttonText: "Choose Plan",
    link: "/signup",
    highlight: true,
  },
  {
    name: "Entrepreneur",
    price: "$299/mo", // Increased
    description: "Robust solutions for growing businesses and startups ready to scale.",
    features: [
      "15 AI Assistant Instances", // Increased
      "Dedicated Account Manager",
      "24/7 Chat Support",
      "500 GB Data Storage", // Increased
      "Advanced CRM & Document Management",
      "Team Collaboration Features",
      "Access to Beta Features",
      "Priority Feature Requests", // Added
    ],
    buttonText: "Choose Plan",
    link: "/signup",
    highlight: false,
  },
  {
    name: "Small Business",
    price: "$799/mo", // Increased
    description: "Comprehensive suite for small to medium-sized enterprises seeking rapid expansion.",
    features: [
      "40 AI Assistant Instances", // Increased
      "On-Demand Training",
      "Dedicated Phone & Chat Support",
      "2 TB Data Storage", // Increased
      "Custom Integrations (API Access)",
      "Advanced Security Features",
      "Uptime SLA Guarantee",
      "Dedicated IP Addresses", // Added
    ],
    buttonText: "Choose Plan",
    link: "/signup",
    highlight: false,
  },
  {
    name: "Medium Business",
    price: "$1499/mo", // Increased
    description: "Scalable solutions for established and expanding companies with complex needs.",
    features: [
      "75 AI Assistant Instances", // Increased
      "On-site Consulting (Annual)",
      "Premium 24/7 Support",
      "10 TB Data Storage", // Increased
      "Custom Development Assistance",
      "Advanced Compliance Features",
      "Dedicated Server Options",
      "Advanced AI Model Fine-tuning", // Added
    ],
    buttonText: "Contact Sales",
    link: "/contact",
    highlight: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large organizations with unique, high-volume requirements.",
    features: [
      "Unlimited AI Assistant Instances",
      "Dedicated Technical Account Manager",
      "On-site Implementation & Training",
      "Unlimited Data Storage",
      "Full Customization & Development",
      "Advanced Enterprise Security & Compliance",
      "Guaranteed Uptime SLA & Performance",
      "Direct Access to AI Research Team", // Added
    ],
    buttonText: "Contact Sales",
    link: "/contact",
    highlight: false,
  },
];

function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center themed-bg-page themed-text-primary p-6 pt-20">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">Our Flexible Pricing Plans</h1>
        <p className="text-lg themed-text-secondary mb-8">
          Choose the plan that best fits your business needs. All paid plans come with a{' '}
          <span className="font-semibold text-blue-600">14-day no-credit-card trial!</span>
        </p>

        {/* Trial Call to Action */}
        <div className="bg-yellow-100 themed-bg-surface-accent p-6 rounded-lg shadow-md mb-10 border border-yellow-200 themed-border">
          <h2 className="text-2xl font-bold themed-text-primary mb-3">Start Your Free 14-Day Trial Today!</h2>
          <p className="themed-text-secondary mb-4">
            Experience the full power of NEXIS LEXIS AI BUSINESS with no commitment.
            No credit card required to sign up!
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300"
          >
            Claim Your Free Trial
          </Link>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`themed-bg-surface p-8 rounded-lg shadow-lg flex flex-col border-2 ${
                plan.highlight
                  ? 'border-blue-600 themed-border-primary'
                  : 'border-gray-200 themed-border-light'
              }`}
            >
              <h3 className="text-2xl font-bold mb-2 themed-text-primary">{plan.name}</h3>
              <p className="text-4xl font-extrabold themed-text-primary mb-4">
                {plan.price}
                {plan.price !== "Custom" && <span className="text-lg font-normal themed-text-secondary">/month</span>}
              </p>
              <p className="themed-text-secondary mb-6 flex-grow">{plan.description}</p>

              <ul className="mb-8 space-y-3 themed-text-primary">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-left">
                    <CheckCircle2 size={18} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.link}
                className={`inline-block w-full py-3 px-4 rounded-md text-lg font-semibold text-center transition duration-300 ${
                  plan.highlight
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'themed-button-secondary-bg themed-button-secondary-text hover:themed-button-secondary-hover-bg'
                }`}
              >
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-12 text-sm themed-text-secondary">
          *All prices are in USD. Custom plan features and pricing are determined after consultation.
        </p>
      </div>
    </div>
  );
}

export default PricingPage;

