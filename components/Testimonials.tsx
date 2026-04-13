import React from 'react';
import { Star, Trophy, Users } from 'lucide-react';

interface TestimonialsProps {
  title?: string;
  testimonials: Array<{ name: string; role: string; feedback: string; rating?: number; }>; 
}

const Testimonials = (props: TestimonialsProps) => {
  const title = props.title || 'What Our Clients Say';
  const testimonials = props.testimonials || [];

  if (testimonials.length === 0) return <div>No testimonials available.</div>;

  return (
    <section className='py-12 px-4 md:py-16'>
      <h2 className='text-4xl font-bold text-gray-900 text-center'>{title}</h2>
      <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8'>
        {testimonials.map((testimonial, index) => (
          <div key={index} className='bg-white rounded-lg shadow-md p-6'>
            <div className='flex items-center mb-4'>
              <Users className='w-6 h-6 text-primary' aria-label='User Icon' />
              <h3 className='text-lg font-semibold ml-2'>{testimonial.name}</h3>
            </div>
            <p className='text-gray-600 italic'>"{testimonial.feedback}"</p>
            <div className='flex items-center mt-4'>
              {Array.from({ length: testimonial.rating || 5 }, (_, i) => (
                <Star key={i} className='w-5 h-5 text-yellow-500' aria-label='Star Rating' />
              ))}
            </div>
            <p className='text-sm text-gray-500'>{testimonial.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;