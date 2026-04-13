'use client';
import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

interface NewsletterProps {
  title: string;
  description: string;
  buttonText: string;
}

const Newsletter = (props: NewsletterProps) => {
  const [email, setEmail] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission logic here
    console.log(`Email submitted: ${email}`);
  };

  const title = props.title || 'Join Our Newsletter';
  const description = props.description || 'Stay updated with the latest fitness tips and offers.';
  const buttonText = props.buttonText || 'Subscribe';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto mt-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-700 mb-6">{description}</p>
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="flex-1 border border-gray-300 rounded-lg p-3 mr-0 md:mr-2 mb-4 md:mb-0"
        />
        <button type="submit" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
          <Mail className="w-6 h-6 inline-block mr-2" /> {buttonText}
        </button>
      </form>
      <div className="mt-4 text-green-600 hidden" id="success-message">
        <CheckCircle className="w-6 h-6 inline-block mr-2" /> Thank you for subscribing!
      </div>
    </div>
  );
};

export default Newsletter;