import { footerFirstSectionData } from "../../data";
function FirstSectionFooter() {
  const { logo, locationIcon, locationContent, locCustomStyles } =
    footerFirstSectionData;

  return (
    <div className="footer-firstsection  lg:flex lg:flex-row lg:justify-center lg:flex-1 lg:max-w-[20%] lg:items-center ">
      <div className="footer-firstsection-firstrow lg:w-full ">
        <div className="footer__logo pt-16 pl-8.75 pb-8.25">
          <img src={logo} alt="logo" />
        </div>

        <div className="footer__contact flex  md:flex-row  pt-6 lg:pt-3 lg:pb-5">
          <div className="footer__contact__icon shrink-0 ml-6.25 mt-1.5 ">
            <img src={locationIcon} alt="" />
          </div>
          <p
            className={[
              "footer__contact__content ml-6 text-base font-bold hover:text-teal-200 hover:cursor-pointer  ",
              locCustomStyles,
            ]}
          >
            {locationContent}
          </p>
        </div>
      </div>
    </div>
  );
}
export default FirstSectionFooter;
