import { testimonialsData } from "../data";
function TestimonialCard({ testimonial, index }) {
  const { description, name, title, profileImage } = testimonial;
  const { bgQoute } = testimonialsData[0];
  return (
    <div className="testimonial-card relative   card shadow-md bg-navy-850 pl-4.75 pr-6.75 pb-6   mt-6 rounded-lg w-[80%] sm:w-[70%] md:w-[60%] mx-auto">
      {index === 0 && (
        <div className="quote-icon absolute -top-8 left-0 z-0">
          <img src={bgQoute} alt="Quote icon" className="w-8 md:w-10" />
        </div>
      )}
      <p className="main-content font-bold text-[9px]/[16px] tracking-[3%] pt-5.75 ">
        {description}
      </p>
      <div className="testimonial-info flex items-center justify-items-center mt-3.5">
        <div className="testimonial-profileimg w-5.75 h-5.75  mr-2">
          <img src={profileImage} alt={name} className="rounded-full" />
        </div>
        <div className="text-info">
          <h4 className="name font-bold text-[10px] -tracking-[1%] mb-1">
            {name}
          </h4>
          <p className="title font-bold text-[7px] -tracking-[1%]">{title}</p>
        </div>
      </div>
    </div>
  );
}
export default TestimonialCard;
