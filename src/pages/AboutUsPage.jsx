// src/pages/AboutUsPage.jsx
import React from 'react';

function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col items-center themed-bg-page themed-text-primary p-6 pt-20"> {/* Added pt-20 for spacing from fixed navbar */}
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold mb-6">
          ABOUT NEXIS LEXIS AI BUSINESS AI NEXT GENERATION
        </h1>
        <p className="text-lg mb-8 themed-text-secondary">
          At NEXIS LEXIS AI BUSINESS, we're pioneering the next wave of artificial intelligence solutions designed specifically to propel your business forward. Our mission is to provide intuitive, powerful, and secure AI tools that integrate seamlessly into your operations, transforming challenges into opportunities.
        </p>

        <h2 className="text-3xl font-bold mb-4">Our Core Abilities & Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-8">
          <div className="themed-bg-surface p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2 themed-text-primary">Intelligent Data Analysis</h3>
            <p className="themed-text-secondary">Leverage our AI to sift through vast datasets, uncover hidden patterns, and provide actionable insights that drive strategic decisions. From market trends to customer behavior, understand it all at a glance.</p>
          </div>
          <div className="themed-bg-surface p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2 themed-text-primary">Automated Business Processes</h3>
            <p className="themed-text-secondary">Streamline repetitive tasks, automate workflows, and reduce manual errors. Our AI solutions adapt to your unique business logic, freeing up your team to focus on innovation and growth.</p>
          </div>
          <div className="themed-bg-surface p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2 themed-text-primary">Personalized Client Engagement</h3>
            <p className="themed-text-secondary">Utilize AI-powered tools to understand and predict client needs, enabling hyper-personalized communication and service. Build stronger relationships and enhance customer loyalty.</p>
          </div>
          <div className="themed-bg-surface p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2 themed-text-primary">Secure & Scalable Infrastructure</h3>
            <p className="themed-text-secondary">Built on robust, Google-backed infrastructure, our solutions ensure the highest levels of data security and privacy. Scale effortlessly as your business grows, knowing your data is protected.</p>
          </div>
        </div>

        <p className="text-lg mb-8 themed-text-secondary">
          NEXIS LEXIS AI BUSINESS AI NEXT GENERATION is more than just technology; it's your strategic partner in navigating the complexities of the modern business landscape. Join us to unlock unprecedented levels of efficiency, insight, and growth.
        </p>
      </div>
    </div>
  );
}

export default AboutUsPage;

