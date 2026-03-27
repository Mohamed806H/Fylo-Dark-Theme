import { socialIconsData } from "../../data";
function SocialIcons() {
  return (
    <div className="social__icons flex justify-center items-center gap-4 pt-18.75 pb-16">
      {socialIconsData.map((socialicon) => (
        <div key={socialicon.id} className="img">
          <a href={socialicon.link}>
            <img
              src={socialicon.image}
              alt=""
              className="border border-white rounded-full"
            />
          </a>
        </div>
      ))}
    </div>
  );
}
export default SocialIcons;
