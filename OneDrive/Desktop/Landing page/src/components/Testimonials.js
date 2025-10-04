import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ntalia",
      location: "Agra, India",
      score: "8.5",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=80",
      text: "Elite IELTS Institute transformed my preparation completely. The AI-powered speaking practice helped me overcome my fear of speaking, and I achieved my target score of 8.5 in just 3 months!",
      course: "Complete IELTS Preparation",
      beforeScore: "6.5",
      afterScore: "8.5"
    },
    {
      name: "Rahul Singh",
      location: "Allahabad, India",
      score: "8.0",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=80",
      text: "The mock tests were incredibly realistic and helped me manage my time effectively during the actual exam. The personalized feedback from instructors was invaluable for improving my writing skills.",
      course: "Writing & Speaking Intensive",
      beforeScore: "6.0",
      afterScore: "8.0"
    },
    {
      name: "Gulnar Khan",
      location: "Delhi, India",
      score: "9.0",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=80",
      text: "I was skeptical about online IELTS preparation, but Elite IELTS proved me wrong. The live classes felt personal, and the AI band score predictor was surprisingly accurate. Highly recommended!",
      course: "Premium Online Course",
      beforeScore: "7.0",
      afterScore: "9.0"
    }
  ];

  return (
    <section className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories from Our Students
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how our students achieved their dream IELTS scores and transformed their futures.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card group">
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <svg className="w-8 h-8 text-primary-200 group-hover:text-primary-300 transition-colors duration-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12z" clipRule="evenodd" />
                </svg>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">
                    {testimonial.score}
                  </div>
                  <div className="text-xs text-gray-500">IELTS Band</div>
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Score Improvement */}
              <div className="mb-6 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Score Improvement:</span>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-medium">
                      {testimonial.beforeScore}
                    </span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    <span className="px-2 py-1 bg-green-100 text-green-600 rounded text-xs font-medium">
                      {testimonial.afterScore}
                    </span>
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-xs text-primary-600 font-medium">{testimonial.course}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-4 flex justify-between items-center">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-gray-500">Verified Review</span>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Join Our Community of Success
            </h3>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto">
              These numbers speak for themselves - see why students worldwide trust Elite IELTS Institute.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">15,000+</div>
              <div className="text-primary-200 text-sm">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">95%</div>
              <div className="text-primary-200 text-sm">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">8.2</div>
              <div className="text-primary-200 text-sm">Average Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-200 text-sm">Countries</div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg">
              Read More Success Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;