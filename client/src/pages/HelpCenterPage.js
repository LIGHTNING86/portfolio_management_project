import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const helpTopics = [
  { title: 'Getting Started', description: 'Learn how to set up your account and make your first trade.' },
  { title: 'Trading & Investing', description: 'Understand order types, market hours, and investment strategies.' },
  { title: 'Account Management', description: 'Manage your profile, password, and linked bank accounts.' },
  { title: 'Taxes & Reports', description: 'Find and download your financial statements and tax documents.' },
];

const HelpCenterPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">How can we help you?</h1>
      <p className="text-brand-text-light mb-8">Find answers to your questions and learn how to use our platform.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {helpTopics.map(topic => (
          <div key={topic.title} className="bg-brand-gray p-6 rounded-lg border border-brand-border">
            <h2 className="text-xl font-semibold text-white mb-2">{topic.title}</h2>
            <p className="text-brand-text-light mb-4">{topic.description}</p>
            <Link to="#" className="font-semibold text-brand-blue hover:underline flex items-center">
              Learn more <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpCenterPage;