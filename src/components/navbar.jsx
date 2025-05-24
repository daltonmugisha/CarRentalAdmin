import LogoName from "./LogoName";
import MenuBars from "./MenuBars";
import QuickButtons from "./QuickButtons";

const Navbar = () => {
  return (
    <nav className="w-full h-16 flex items-center justify-between px-4 md:px-8 shadow-sm bg-white">
      <LogoName />
      <MenuBars />
      <QuickButtons />
    </nav>
  );
};

export default Navbar;