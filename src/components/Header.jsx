function Header() {
  return(
    <>
      <header className="flex justify-between items-center mb-4">
        <div className="flex flex-col">
          <p className="text-black font-bold text-[24px]">My Tasks</p>
          <span className="text-gray-500 text-[10px]">
            Orgnise your daily worktime with precision
          </span>
        </div>

        <div className="text-[6px] bg-background p-1 rounded-lg font-bold text-gray-700">LIVE UPDATES</div>
      </header>
    </>
  );
}

export default Header;
