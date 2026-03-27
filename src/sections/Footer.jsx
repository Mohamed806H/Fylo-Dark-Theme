import {
  FirstSectionFooter,
  SeconedSectionFooter,
  ThirdSectionFooter,
  SocialIcons,
  ContactSection,
} from "../components/Footer";
function Footer() {
  return (
    <footer className="footer bg-navy-950  lg:flex lg:flex-row lg:justify-evenly lg:items-center">
      <FirstSectionFooter className="lg:flex-1 lg:max-w-[20%]" />
      <ContactSection className="lg:flex-1 lg:max-w-[20%]" />
      <SeconedSectionFooter className="lg:flex-1 lg:max-w-[20%]" />
      <ThirdSectionFooter className="lg:flex-1 lg:max-w-[20%]" />
      <SocialIcons className="lg:flex-1 lg:max-w-[20%]" />
    </footer>
  );
}

export default Footer;
