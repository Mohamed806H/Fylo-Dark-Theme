import { footerSecondSectionData } from "../../data";

function SeconedSectionFooter() {
  return (
    <div className="footer__SecondSection pt-19 pl-6">
      {footerSecondSectionData.map((secondsection) => (
        <ul key={secondsection.id} className="flex flex-col ">
          <li className="pb-3.75">
            <p className="text-[14px] font-bold hover:text-teal-200 hover:cursor-pointer">
              {secondsection.text}
            </p>
          </li>
        </ul>
      ))}
    </div>
  );
}

export default SeconedSectionFooter;
