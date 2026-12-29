export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2 bg-white px-5 py-4 text-sm lg:flex-row lg:justify-between lg:px-[100px] lg:py-2.5">
      <p>©Sportsee&nbsp;&nbsp;Tous droits réservés</p>
      <div className="flex items-center gap-4">
        <span>Conditions générales</span>
        <span>Contact</span>
        <img src="/icon-logo.svg" alt="" />
      </div>
    </footer>
  );
}
