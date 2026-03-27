import Button from "../components/Button";
import { stayproductiveData } from "../data";
function StayProductive() {
  const {
    image,
    title,
    descriptionOne,
    descriptionTwo,
    buttonText,
    buttonIcon,
  } = stayproductiveData;
  return (
    <section className="stayproductive__section bg-navy-900">
      <div className="stayproductive__section--container md:flex md:flex-row md:items-center md:justify-center">
        <div className="stayproductive__section--image-container w-[81.25%] md:w-[50%] mx-auto md:mx-0 pt-43.25 md:pt-27.5 md:ml-5 xl:ml-26 ">
          <img src={image} alt={title} />
        </div>
        <div className="stayproductive__section--content mt-10.75 md:mt-30 ml-7 md:w-[50%]">
          <h2 className="font-raleway font-bold text-base md:text-lg xl-text-[1.5rem]  xxl:text-[2.5rem] md:w-[80%] lg:w-[70%] xl:w-[53%] tracking-[0.02em]">
            {title}
          </h2>
          <p className="mt-3.75 text-[13px]/[19px] sm:text-[16px]/[22px] md:w-[80%] lg:w-[50%] font-opensans tracking-[-0.01em] w-[94%]">
            {descriptionOne}
          </p>
          <p className="mt-3.75 text-[13px]/[19px] sm:text-[16px]/[22px] md:w-[80%] lg:w-[50%] font-opensans tracking-[-0.01em] w-[94%]">
            {descriptionTwo}
          </p>
          <Button className=" text-teal-200 border-transparent border-b-2  border-b-teal-200  pt-3 pb-1 flex items-center ">
            {buttonText}
            <span className="ml-2">
              <img src={buttonIcon} alt="Arrow icon" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default StayProductive;
