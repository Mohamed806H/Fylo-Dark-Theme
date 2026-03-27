import { useState } from "react";
import Button from "../components/Button";
import { getEarlyAccessData } from "../data";

function GetEarlyAccess() {
  const { title, description, MainBox, buttonText } = getEarlyAccessData;
  const [email, setEmail] = useState("");
  const [error, setErorr] = useState("");
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const formSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setErorr("please enter your email address");
    } else if (!validateEmail(email)) {
      setErorr("please enter a valid email address");
    } else {
      setEmail("");
      setErorr("");
      console.log("submitted successfully", email);
    }
  };

  return (
    <section className="GetEarlyAccess__section  bg-linear-to-b from-navy-900 from-60% to-navy-950 to-40% pt-35">
      <div className="get__early__access w-[85%] md:w-[75%] lg:w-[45%] mx-auto text-center rounded-lg py-10 card shadow-2xl  bg-navy-850">
        <h2 className="text-base font-bold mb-3">{title}</h2>
        <p className="text-[13px]/[19px] font-bold -tracking-[2%] font-raleway w-[87%] mx-auto">
          {description}
        </p>
        <div />
        <form
          onSubmit={formSubmit}
          noValidate
          className="get__early__access__form md:flex md:items-center md:justify-center md:mt-7"
        >
          <div className="input relative  md:w-[70%] md:px-5">
            <input
              type="email"
              placeholder={MainBox}
              className={`get-early-access-input mb-[10px] md:mb-0 text-[13px]  bg-white  text-black rounded-full  py-3 pl-6.75 md:w-full w-[88%]  mt-7 md:mt-0 ${error ? "input__error" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && (
              <p className="error text-red-500 text-sm mb-2  md:absolute md:left-[10%] ">
                {error}
              </p>
            )}
          </div>

          <Button
            className="GetEarlyAccess__btn  text-[13px]   bg-teal-200  text-white rounded-full w-[88%] md:w-[40%] py-3 md:mr-3  font-bold  font-raleway tracking-[3%]"
            onClick={formSubmit}
            type="submit"
          >
            {buttonText}
          </Button>
        </form>
      </div>
    </section>
  );
}

export default GetEarlyAccess;
