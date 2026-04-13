'use client';
import React, { useState } from 'react';
import { Users, Mail, Phone } from 'lucide-react';

interface ContactFormProps {
  title: string;
  subtitle?: string;
}

const ContactForm = (props: ContactFormProps) => {
  const title = props.title || 'Get in Touch';
  const subtitle = props.subtitle || 'We are here to help you on your fitness journey!';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 md:py-16">
      <h2 className="text-4xl font-bold text-gray-900">{title}</h2>
      <p className="text-lg text-gray-600 mb-8">{subtitle}</p>
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="name">Name</label>
          <div className="flex items-center border rounded-md p-2">
            <Users className="w-6 h-6 text-primary mr-2" />
            <input 
              type="text" 
              id="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="flex-1 outline-none" 
              required 
              placeholder="Enter your name"
              aria-label="Name"
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
          <div className="flex items-center border rounded-md p-2">
            <Mail className="w-6 h-6 text-primary mr-2" />
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="flex-1 outline-none" 
              required 
              placeholder="Enter your email"
              aria-label="Email"
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="message">Message</label>
          <textarea 
            id="message" 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            className="border rounded-md p-2 w-full" 
            required 
            placeholder="Your message here..."
            aria-label="Message"
          ></textarea>
        </div>
        <button type="submit" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">Submit</button>
      </form>
    </div>
  );
};

export default ContactForm;