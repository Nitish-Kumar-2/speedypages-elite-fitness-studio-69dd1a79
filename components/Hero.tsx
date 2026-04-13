import React from 'react';
import { Users, Star, Coffee } from 'lucide-react';

interface HeroProps {
  title: string;
  tagline: string;
  primaryCta?: string;
  secondaryCta?: string;
}

const Hero = (props: HeroProps) => {
  const title = props.title || 'Welcome to Elite Fitness Studio';
  const tagline = props.tagline || 'Transform Your Fitness Journey with Us';
  const primaryCta = props.primaryCta || 'Join Now';
  const secondaryCta = props.secondaryCta || 'Learn More';

  return (
    <section className="bg-gradient-to-br from-green-400 to-green-600 py-12 px-4 md:py-16">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-white mb-4" aria-label="Hero Title">{title}</h1>
        <p className="text-lg text-white mb-8" aria-label="Hero Tagline">{tagline}</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-200 transition-colors" aria-label="Primary Call to Action">{primaryCta}</a>
          <a href="#" className="px-6 py-3 bg-transparent border border-white text-white rounded-lg hover:bg-white hover:text-green-600 transition-colors" aria-label="Secondary Call to Action">{secondaryCta}</a>
        </div>
        <div className="mt-8 flex justify-center gap-10">
          <div className="flex flex-col items-center text-white">
            <Users className="w-8 h-8 mb-2" />
            <span className="text-xl">Join our community</span>
          </div>
          <div className="flex flex-col items-center text-white">
            <Star className="w-8 h-8 mb-2" />
            <span className="text-xl">Rated 5 stars</span>
          </div>
          <div className="flex flex-col items-center text-white">
            <Coffee className="w-8 h-8 mb-2" />
            <span className="text-xl">Enjoy our facilities</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;