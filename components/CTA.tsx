import React from 'react';
import { Users, Star, Coffee } from 'lucide-react';

interface CTAProps {
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton?: string;
}

const CTA = (props: CTAProps) => {
  const title = props.title || 'Join Us Today!';
  const description = props.description || 'Start your journey towards a healthier lifestyle with our expert guidance and supportive community.';
  const primaryButton = props.primaryButton || 'Get Started';
  const secondaryButton = props.secondaryButton || 'Learn More';

  return (
    <section className="py-12 px-4 md:py-16 bg-gradient-to-br from-green-500 to-green-700 text-white text-center">
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      <p className="text-lg mb-8">{description}</p>
      <div className="flex justify-center gap-4">
        <a href="#" className="px-6 py-3 bg-white text-green-700 rounded-lg hover:bg-gray-200 transition-colors">{primaryButton}</a>
        <a href="#" className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white/20 transition-colors">{secondaryButton}</a>
      </div>
    </section>
  );
};

export default CTA;