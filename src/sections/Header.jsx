import { logo } from "../assets/Images";
function Header() {
  const navItems = ["Features", "Team", "Sign In"];
  return (
    <header className=" text-white">
      <div className="container mx-auto px-4 py-6 sm:mt-8 md:mt-12">
        <div className="flex justify-between items-center">
          <div className="logo w-[21%] sm:w-[25%] md:w-[20%] lg:w-[15%]">
            <img src={logo} alt="Fylo Logo" />
          </div>
          <nav>
            <ul className="flex space-x-6 md:space-x-10 xl:space-x-14 text-[11px] sm:text-[12px] md:text-[14px] lg:text-[16px] ">
              {navItems.map((navitem) => (
                <li
                  key={navitem}
                  className="hover:underline hover:underline-offset-4 hover:text-teal-200     hover:cursor-pointer hover:animate-bounce duration-300 ease-in-out"
                >
                  {navitem}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
