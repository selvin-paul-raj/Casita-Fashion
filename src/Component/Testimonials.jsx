import React from 'react';
import '../Css/Testimonials.css';


const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "Amazing quality products! The lipstick stays on all day and the face cream has transformed my skin. Highly recommend!",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 4,
      comment: "Great customer service and fast delivery. The perfume smells absolutely divine. Will definitely shop here again!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      rating: 5,
      comment: "Love the variety of products available. The prices are reasonable and the quality is outstanding. My go-to beauty store!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 4,
      name: "David Thompson",
      rating: 4,
      comment: "Bought the face cream for my wife and she loves it! The packaging is beautiful and the product works wonders.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 5,
      name: "Lisa Wang",
      rating: 5,
      comment: "The customer service is exceptional! They helped me choose the perfect products for my skin type. Absolutely love this store!",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face&auto=format"
    },
    {
      id: 6,
      name: "Robert Davis",
      rating: 4,
      comment: "Fast shipping and excellent packaging. The products arrived in perfect condition. Will be a returning customer!",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format"
    }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        ★
      </span>
    ));
  };

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2>What Our Customers Say</h2>
          <p>Real reviews from satisfied customers</p>
        </div>
        
        <div className="testimonials-scroll">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-avatar">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="avatar-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="avatar-fallback" style={{display: 'none'}}>
                  {testimonial.name.charAt(0)}
                </div>
              </div>
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              <p className="testimonial-comment">"{testimonial.comment}"</p>
              <h4 className="testimonial-name">{testimonial.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 