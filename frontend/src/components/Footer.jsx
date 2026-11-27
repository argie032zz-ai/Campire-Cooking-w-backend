import RandomSeasonal from "../components/RandomSeasonal";
import { useState } from "react";
import SnakeModal from "./SnakeGame";

function Footer() {
  const [showSnake, setShowSnake] = useState(false);

  return (
    <>
      <footer className="bg-[#2d0f3f] text-white text-center py-4 block bottom-0 left-0 w-full relative">
        <RandomSeasonal />
        <div className="w-[90%] max-w-[1200px] mx-auto flex items-center justify-center gap-4">
          <p className="text-sm">&copy; 2026 Campire Cooking. All rights reserve.</p>
          <button
            type="button"
            onClick={() => setShowSnake(true)}
            className="text-sm bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-3 py-1 rounded-md transition-colors"
          >
            🐍 Play
          </button>
        </div>
      </footer>

      {showSnake && <SnakeModal onClose={() => setShowSnake(false)} />}
    </>
  );
}
export default Footer;
