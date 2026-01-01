const Footer = () => (
  <footer className="bg-background-light pt-12 pb-8 border-t border-gray-200 ">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center justify-center size-8 rounded-full bg-primary/20 text-primary">
              <span className="material-symbols-outlined text-[20px]">
                bakery_dining
              </span>
            </div>
            <span className="text-lg font-bold text-text-main ">
              Toko Klepon
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Bringing the authentic sweetness of Malang to your
            doorstep since 2010.
          </p>
          <div className="flex gap-4">
            <a
              className="text-gray-400 hover:text-primary transition-colors"
              href="#">
              <span className="material-symbols-outlined">
                thumb_up
              </span>
            </a>
            <a
              className="text-gray-400 hover:text-primary transition-colors"
              href="#">
              <span className="material-symbols-outlined">
                photo_camera
              </span>
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-text-main dark:text-white mb-4">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-500 ">
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#">
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#">
                Catalog
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#">
                About Us
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-text-main  mb-4">Contact</h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-500 ">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[18px] mt-0.5">
                location_on
              </span>
              <span>
                Jl. Kawi No. 24, Malang,
                <br />
                East Java, Indonesia
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                call
              </span>
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                mail
              </span>
              <span>hello@tokoklepon.id</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-text-main  mb-4">
            Opening Hours
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-500 ">
            <li className="flex justify-between">
              <span>Mon - Fri</span>
              <span className="font-medium text-text-main ">
                08:00 - 20:00
              </span>
            </li>
            <li className="flex justify-between">
              <span>Sat - Sun</span>
              <span className="font-medium text-text-main ">
                07:00 - 21:00
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200  pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-400 text-center md:text-left">
          © 2023 Toko Klepon Malang. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-gray-400">
          <a className="hover:text-primary" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-primary" href="#">
            Terms of Service
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
