import { Link } from "react-router-dom";

function getSeason() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  // Valentine: Feb 13 – Feb 14
  if (month === 2 && (day === 13 || day === 14)) {
    return "valentine";
  }

  if ((month === 10 && day >= 26) || (month === 11 && day <= 2)) {
    return "halloween";
  }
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

function Logo() {
  const season = getSeason();

  return (
    <Link
      to="/"
      className="group flex items-center text-2xl no-underline font-AlegreyaSC font-bold md:text-[3em] md:mb-0"
    >
      {season === "valentine" ? (
        <svg
          className="transition-all duration-300 scale-0 opacity-0 group-hover:scale-125 group-hover:opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width="50"
          height="50"
        >
          <path
            d="M50 85 C20 65 10 45 10 30 C10 15 25 10 35 10 C42 10 48 15 50 20 C52 15 58 10 65 10 C75 10 90 15 90 30 C90 45 80 65 50 85 Z"
            fill="#e11d48"
          />
          <path
            d="M50 55 C50 65 48 72 45 78"
            stroke="#16a34a"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M48 65 C42 62 38 58 36 54 C42 55 46 58 48 62 Z"
            fill="#22c55e"
          />
          <circle cx="45" cy="52" r="4" fill="#fbbf24" />
          <circle cx="41" cy="48" r="3.5" fill="#f59e0b" />
          <circle cx="49" cy="48" r="3.5" fill="#f59e0b" />
          <circle cx="43" cy="44" r="3.5" fill="#fbbf24" />
          <circle cx="47" cy="44" r="3.5" fill="#f59e0b" />
          <circle cx="45" cy="48" r="2.5" fill="#fef3c7" />
        </svg>
      ) : season === "halloween" ? (
        <svg
          className="transition-all duration-300 scale-0 opacity-0 group-hover:scale-125 group-hover:opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width="50"
          height="50"
        >
          <path
            d="M47 25 C47 18 49 12 55 10 C53 14 55 19 58 24 Z"
            fill="#4a7c59"
          />
          <ellipse cx="50" cy="58" rx="14" ry="28" fill="#d97706" />
          <ellipse cx="40" cy="58" rx="13" ry="26" fill="#f59e0b" />
          <ellipse cx="60" cy="58" rx="13" ry="26" fill="#f59e0b" />
          <ellipse cx="30" cy="60" rx="10" ry="22" fill="#d97706" />
          <ellipse cx="70" cy="60" rx="10" ry="22" fill="#d97706" />
        </svg>
      ) : season === "christmas" ? (
        <svg
          className="transition-all duration-300 scale-0 opacity-0 group-hover:scale-125 group-hover:opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width="50"
          height="50"
        >
          <path
            d="M30 35 C30 15 70 15 70 35 L75 30 C80 10 20 10 25 30 Z"
            fill="#dc2626"
          />
          <ellipse cx="50" cy="35" rx="25" ry="6" fill="#fef2f2" />
          <circle cx="75" cy="28" r="6" fill="#fef2f2" />
          <ellipse cx="50" cy="50" rx="18" ry="16" fill="#fde68a" />
          <circle cx="43" cy="47" r="2.5" fill="#1e293b" />
          <circle cx="57" cy="47" r="2.5" fill="#1e293b" />
          <circle cx="50" cy="53" r="3" fill="#fca5a5" />
          <path
            d="M32 55 C30 75 70 75 68 55 C65 70 35 70 32 55 Z"
            fill="#fef2f2"
          />
          <ellipse cx="50" cy="68" rx="16" ry="12" fill="#fef2f2" />
          <path
            d="M40 57 C45 62 55 62 60 57 C55 60 45 60 40 57 Z"
            fill="#f9fafb"
          />
        </svg>
      ) : (
        <svg
          className="transition-all duration-300 scale-0 opacity-0 group-hover:scale-125 group-hover:opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width="50"
          height="50"
        >
          {/* default logo */}
        </svg>
      )}
      Campire Cooking
    </Link>
  );
}

export default Logo;
