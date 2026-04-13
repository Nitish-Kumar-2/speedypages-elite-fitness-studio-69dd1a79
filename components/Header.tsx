import React from 'react';
import { Users, Coffee, Star } from 'lucide-react';

interface HeaderProps {
  logo: string;
  navigation: Array<{ label: string; path: string }>
}

const Header = (props: HeaderProps) => {
  const logo = props.logo || 'Elite Fitness Studio';
  const navigation = props.navigation || [];

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-primary">{logo}</h1>
        </div>
        <nav className="flex space-x-4">
          {navigation.map((item, index) => (
            <a key={index} href={item.path} className="text-gray-700 hover:text-primary transition-colors" aria-label={item.label}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;