import RandomPumpkins from "./RandomPumpkins";
import RandomWinter from "./RandomWinter";
import RandomHearts from "./RandomHearts";

function getSeason() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  // Valentine: Feb 1 – Feb 14
  if (month === 2 && day <= 14) {
    return "valentine";
  }

  // Halloween: Oct 26 – Nov 2
  if ((month === 10 && day >= 26) || (month === 11 && day <= 2)) {
    return "halloween";
  }

  // Christmas: Sep 1 – Oct 25 OR Nov 3 – Jan 3
  if (
    month === 9 ||
    (month === 10 && day <= 25) ||
    (month === 11 && day >= 3) ||
    month === 12 ||
    (month === 1 && day <= 3)
  ) {
    return "christmas";
  }

  return null;
}

function RandomSeasonal() {
  const season = getSeason();

  if (season === "valentine") return <RandomHearts />;
  if (season === "halloween") return <RandomPumpkins />;
  if (season === "christmas") return <RandomWinter />;
  return null;
}

export default RandomSeasonal;
