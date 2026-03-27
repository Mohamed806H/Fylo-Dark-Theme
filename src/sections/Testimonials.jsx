import { testimonialsData } from "../data";
import TestimonialCard from "../components/TestimonialCard";
function Testimonials() {
  return (
    <section className="testimonials relative bg-navy-900 pt-38.5  xl:px-25 ">
      <div className="testimonials-container md:grid md:grid-cols-3">
        {testimonialsData.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
