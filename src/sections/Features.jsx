import { featuresData } from "../data";
import FeatureCard from "../components/FeatureCard";

function Features() {
  return (
    <section>
      <article className="features grid grid-cols-1 md:grid-cols-2 gap-8 bg-navy-900 text-center p-8 rounded-lg sm:rounded-none">
        {featuresData.map((feature) => (
          <FeatureCard key={feature.id} {...feature} />
        ))}
      </article>
    </section>
  );
}

export default Features;
