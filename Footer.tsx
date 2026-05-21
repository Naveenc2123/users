// components/Footer.tsx
// No changes needed — Footer has no router-specific code

export default function Footer() {
  return (
    <footer className="bg-gray-300 rounded-base shadow-xs fixed w-full bottom-0">
      <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
        <span className="text-sm text-body sm:text-center">
          © 2023 <a href="#" className="hover:underline">Royal Taberna ™</a>. All Rights Reserved.
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
          <li><a href="#" className="hover:underline me-4 md:me-6">About</a></li>
          <li><a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a></li>
          <li><a href="#" className="hover:underline">Contact</a></li>
        </ul>
      </div>
    </footer>
  );
}
