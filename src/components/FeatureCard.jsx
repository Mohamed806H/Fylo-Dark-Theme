function FeatureCard({ image, title, description }) {
  return (
    <div className="features__section flex flex-col items-center">
      <div className="img-future max-w-16.25 h-auto max-h-[88px]">
        <img src={image} alt={title} className="mx-auto  mb-6.75" />
      </div>
      <div className="feature-content">
        <h2 className="mb-2 font-raleway text-normal font-bold tracking-[0.2em]">
          {title}
        </h2>
        <p className="max-w-73 text-[13px] text-center leading-4.75 -tracking-[0.01em]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;
