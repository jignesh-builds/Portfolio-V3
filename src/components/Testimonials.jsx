import React from 'react';
import './Testimonials.css';

const Testimonials = ({ isDark, testimonials }) => {
  return (
    <section className="py-20" id="testimonials">
      <div className="container mx-auto px-6 flex">
        <div className="w-1/3 pr-4">
          <h2 className="text-3xl font-bold mb-8 text-left">Nice Things People Have Said</h2>
        </div>
        <div className="w-2/3 testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-lg border-2 overflow-hidden flex flex-col justify-between ${isDark ? 'border-white' : 'border-black'}`}
              style={{
                height: 'auto',
                width: '100%',
              }}
            >
              <div
                className={`absolute top-0 left-0 w-full h-8 flex items-center px-3 rounded-t-lg ${isDark ? 'border-b border-white' : 'border-b border-black'}`}
              >
                <span className={`w-3 h-3 ${isDark ? 'bg-white' : 'bg-black'} rounded-full mr-2`}></span>
                <span className={`w-3 h-3 ${isDark ? 'bg-white' : 'bg-black'} rounded-full mr-2`}></span>
                <span className={`w-3 h-3 ${isDark ? 'bg-white' : 'bg-black'} rounded-full`}></span>
              </div>
              <div className="mt-8 flex-grow">
                <p className="italic mb-4">{testimonial.quote}</p>
              </div>
              <div>
                <p className="font-bold">{testimonial.author}</p>
                <p className="text-sm">{testimonial.rating}</p>
                <p className="text-sm">{testimonial.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;