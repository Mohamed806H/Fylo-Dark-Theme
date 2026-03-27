import illustrationIntro from './assets/Images/illustration-intro.png';
import iconAccessAnywhere from './assets/Images/icon-access-anywhere.svg';
import iconSecurity from './assets/Images/icon-security.svg';
import iconCollaboration from './assets/Images/icon-collaboration.svg';
import iconAnyFile from './assets/Images/icon-any-file.svg';
import illustrationStayProductive from './assets/Images/illustration-stay-productive.png';
import iconArrow from './assets/Images/icon-arrow.svg';
import bgQuotes from './assets/Images/bg-quotes.png';
import profile1 from './assets/Images/profile-1.jpg';
import profile2 from './assets/Images/profile-2.jpg';
import profile3 from './assets/Images/profile-3.jpg';
import facebookLogo from './assets/Images/facebook-logo.svg';
import twitter from './assets/Images/twitter.svg';
import instagramLogo from './assets/Images/instagram-logo.svg';
import logo from './assets/Images/logo.svg';
import iconLocation from './assets/Images/icon-location.svg';
import iconPhone from './assets/Images/icon-phone.svg';
import iconEmail from './assets/Images/icon-email.svg';

export const heroData = {
  heroimage: illustrationIntro,
  title: "All your files in one secure location, accessible anywhere.",
  description:
    "Fylo stores all your most important files in one secure location. Access them wherever you need, share and collaborate with friends family, and co-workers.",
  buttonText: "Get Started",
};
export const featuresData = [
  {
    id: "access",
    image: iconAccessAnywhere,
    title: "Access your files, anywhere",
    description:
      "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
  },
  {
    id: "security",
    image: iconSecurity,
    title: "Security you can trust",
    description:
      "2-factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files.",
  },
  {
    id: "collaboration",
    image: iconCollaboration,
    title: "Real-time collaboration",
    description:
      "Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.",
  },
  {
    id: "file",
    image: iconAnyFile,
    title: "Store any type of file",
    description:
      "Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared.",
  },
];
export const stayproductiveData = {
  image: illustrationStayProductive,
  title: "Stay productive, wherever you are",
  descriptionOne:
    "Never let location be an issue when accessing your files. Fylo has you covered for all of your file storage needs.",
  descriptionTwo:
    "Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.",
  buttonText: "See how Fylo works",
  buttonIcon: iconArrow,
};
export const testimonialsData = [
  {
    id: "satish",
    bgQoute: bgQuotes,
    profileImage: profile1,
    name: "Satish Patel",
    title: "Founder & CEO, Huddle",
    description:
      "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
  },
  {
    id: "bruce",
    profileImage: profile2,
    name: "Bruce McKenzie",
    title: "Founder & CEO, Huddle",
    description:
      "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
  },
  {
    id: "iva",
    profileImage: profile3,
    name: "Iva Boyd",
    title: "Founder & CEO, Huddle",
    description:
      "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
  },
];
export const getEarlyAccessData = {
  title: "Get early access today",
  description:
    "It only takes a minute to sign up and our free starter tier is extremely generous. If you have any questions, our support team would be happy to help you.",
  MainBox: "email@example.com",
  buttonText: "Get Started For Free",
};
export const socialIconsData = [
  {
    id: "facebook",
    image: facebookLogo,
    link: "#",
  },
  {
    id: "twitter",
    image: twitter,
    link: "#",
  },
  {
    id: "instagram",
    image: instagramLogo,
    link: "#",
  },
];
export const footerFirstSectionData = {
  logo: logo,
  locationIcon: iconLocation,
  locationContent:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
  locCustomStyles: "w-[75%] md:w-[50%] lg:w-[80%] -tracking-[0.08em] mt-0",
  contactItems: [
    {
      id: "phone",
      icon: iconPhone,
      content: "+1-543-123-4567",
      customStyles: "text-[0.75rem] mt-1",
    },
    {
      id: "email",
      icon: iconEmail,
      content: "example@fylo.com",
      customStyles: "text-[0.75rem] mt-1",
    },
  ],
};

export const footerSecondSectionData = [
  {
    id: "about",
    text: "About Us",
  },
  {
    id: "jobs",
    text: "Jobs",
  },
  {
    id: "press",
    text: "Press",
  },
  {
    id: "blog",
    text: "Blog",
  },
];
export const footerThirdSectionData = [
  {
    id: "contact",
    text: "Contact Us",
  },
  {
    id: "terms",
    text: "Terms",
  },
  {
    id: "privacy",
    text: "Privacy",
  },
];
