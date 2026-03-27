import { footerFirstSectionData } from "../../data";
function ContactSection() {
  const { contactItems } = footerFirstSectionData;
  return (
    <div className="footer-firstsection-secondrow flex flex-col gap-6">
      {contactItems.map((contactItem) => (
        <div key={contactItem.id}>
          <div className="footer__contact flex  md:flex-row  pt-6 ">
            <div className="footer__contact__icon shrink-0 ml-6.25 mt-1.5 ">
              <img src={contactItem.icon} alt="" />
            </div>
            <p
              className={[
                "footer__contact__content ml-6 text-base font-bold hover:text-teal-200 hover:cursor-pointer",
                contactItem.customStyles,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {contactItem.content}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
export default ContactSection;
