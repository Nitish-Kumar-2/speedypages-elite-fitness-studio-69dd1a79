import React from 'react';
import { Coffee, Users, Star } from 'lucide-react';

interface FooterProps {
  companyName: string;
  copyright: string;
  links?: Array<{ label: string; path: string; }>; 
}

const Footer = (props: FooterProps) => {
  const links = props.links || [];
  return (
    <footer className="bg-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="text-lg font-bold text-gray-900">
            {props.companyName}
          </div>
          <div className="flex space-x-4">
            {links.map((link, index) => (
              <a key={index} href={link.path} className="text-primary hover:underline">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-600">
          &copy; {new Date().getFullYear()} {props.companyName}. {props.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;