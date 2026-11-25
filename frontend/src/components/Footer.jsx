import RandomSeasonal from "../components/RandomSeasonal";

function Footer() {
  return (
    <footer className="bg-[#2d0f3f] text-white text-center py-4 block bottom-0 left-0 w-full relative">
      <RandomSeasonal />
      <div className="w-[90%] max-w-[1200px] mx-auto">
        <p className="text-sm">&copy; 2026 Campire Cooking. All rights reserve. Holloween Special!</p>
      </div>
    </footer>
  );
}
export default Footer;
