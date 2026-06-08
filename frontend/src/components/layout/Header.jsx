import { Link } from 'react-router-dom';
import { Menu, X } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const [isRTL, setIsRTL] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setIsRTL(i18n.language === 'ar');
  }, [i18n.language]);

  return (
    <header className="relative bg-gray-700 shadow-md sticky top-0 z-50 rounded-b-lg">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <Link to="/" aria-label="Home" className="flex-shrink-0">
            <div className="h-16 w-16 sm:h-28 sm:w-28 rounded-full bg-white shadow-lg border-4 border-white flex items-center justify-center overflow-hidden transition-transform duration-300 hover:scale-105">
              <img src="/assets/images/logo.jpeg" alt="logo" className="h-full w-full object-top object-cover" loading="lazy" />
            </div>
          </Link>
          <h1 className="text-white text-xl sm:text-4xl font-extrabold leading-tight max-w-xs sm:max-w-none">
            {t('navbar.title')}
            <br />
            <span className="font-sans text-xs sm:text-xl whitespace-nowrap">{t('navbar.subtitle')}</span>
          </h1>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-3xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`hidden md:flex gap-3 items-center ${isRTL ? 'sm:flex-row-reverse' : 'sm:flex-row'} items-center justify-center sm:justify-end w-full sm:w-auto`}>
          <Link to="/" className="bg-white text-gray-700 font-semibold px-5 py-2 rounded-lg shadow hover:bg-green-100 hover:scale-105 transition-transform duration-300 text-center min-w-[120px]">
            {t('navbar.addStudent')}
          </Link>
          <Link
            to="/students"
            className="bg-white text-gray-700 font-semibold px-5 py-2 rounded-lg shadow hover:bg-green-100 hover:scale-105 transition-transform duration-300 text-center min-w-[120px]"
          >
            {t('navbar.viewStudents')}
          </Link>
          <Link
            to="/attendance"
            className="bg-white text-gray-700 font-semibold px-5 py-2 rounded-lg shadow hover:bg-green-100 hover:scale-105 transition-transform duration-300 text-center min-w-[120px]"
          >
            {t('navbar.attendance')}
          </Link>
          <Link
            to="/attendance-summary"
            className="bg-white text-gray-700 font-semibold px-5 py-2 rounded-lg shadow hover:bg-green-100 hover:scale-105 transition-transform duration-300 text-center min-w-[120px]"
          >
            {t('navbar.attendanceSummary')}
          </Link>
          <div className="ml-0 sm:ml-4 flex-shrink-0">

          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-gray-700 p-4 flex flex-col gap-3 shadow-lg">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-gray-700 px-5 py-2 rounded-lg text-center"
            >
              {t('navbar.addStudent')}
            </Link>

            <Link
              to="/students"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-gray-700 px-5 py-2 rounded-lg text-center"
            >
              {t('navbar.viewStudents')}
            </Link>

            <Link
              to="/attendance"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-gray-700 px-5 py-2 rounded-lg text-center"
            >
              {t('navbar.attendance')}
            </Link>

            <Link
              to="/attendance-summary"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-gray-700 px-5 py-2 rounded-lg text-center"
            >
              {t('navbar.attendanceSummary')}
            </Link>


          </div>
        )}
      </nav>
    </header>
  );
}
