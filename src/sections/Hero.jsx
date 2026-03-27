import Button from "../components/Button";
import { heroData } from "../data";
function Hero() {
  const { title, description, heroimage, buttonText } = heroData;
  return (
    <section className="hero__section flex flex-col justify-center items-center pt-12 pb-10 text-center text-white bg-no-repeat w-full  bg-position-[50%_13rem] bg-curvy-mobile md:bg-curvy-tablet lg:bg-curvy-desktop bg-cover ">
      <div className="hero-img max-w-[275px] sm:max-w-[350px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[650px]  ">
        <img
          src={heroimage}
          alt="Hero Image"
          className="  mx-auto w-full mb-10 "
        />
      </div>
      <div className="hero-content mx-auto   max-w-77.5">
        <h1 className="text-[23px]/[32px] tracking-[-2%]  font-bold font-raleway w-full   max-w-77.5  md:max-w-100">
          {title}
        </h1>
        <p className="text-[12px]/[19px] tracking-[1%]  mt-4 max-w-66.5 w-full font-raleway mx-auto ">
          {description}
        </p>
        <Button className="btn rounded-full bg-teal-200   font-bold py-3 px-12 mt-6  text-[13px] tracking-[-0.01rem]">
          {buttonText}
        </Button>
      </div>
    </section>
  );
}

export default Hero;
