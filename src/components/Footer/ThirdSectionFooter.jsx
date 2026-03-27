import { footerThirdSectionData } from "../../data";
function ThirdSectionFooter() {
  return (
    <div className="footer__ThirdSection pt-11.75 pl-6">
      {footerThirdSectionData.map((thirdsection) => (
        <ul key={thirdsection.id} className="flex flex-col ">
          <li className="text-[14px] font-bold pb-3.75 hover:text-teal-200 hover:cursor-pointer">
            <p>{thirdsection.text}</p>
          </li>
        </ul>
      ))}
    </div>
  );
}
export default ThirdSectionFooter;
