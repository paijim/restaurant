import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-black bg-opacity-90 text-white">
      {/* Fond image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/img/footer-bg.jpeg')" }}
      ></div>

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Adresse */}
          <div className="flex-1 text-center md:text-left md:ml-12">
            <h3 className="text-2xl font-bold mb-4 tracking-wide text-white drop-shadow-md">ADRESSE</h3>
            <p className="text-lg font-medium mb-4 tracking-wide text-white drop-shadow-md">
              BERARY <br />
              AMBOVOMBE-ANDROY
            </p>
          </div>

          {/* Réservation */}
          <div className="flex-1 text-center md:text-left md:ml-12">
  <h3 className="text-2xl font-bold mb-4 tracking-wide text-white drop-shadow-md">
    RÉSERVATION
  </h3>
  <p className="text-lg font-medium mb-4 tracking-wide text-white drop-shadow-md">
    +261 34 11 923 10 <br />
    +261 33 48 100 13 <br />
    lazanandroy@gmail.com
  </p>
</div>

          {/* Réseaux sociaux */}
          <div className="flex-1 text-center md:pl-12">
            <h3 className="text-2xl font-bold mb-4 tracking-wide text-white drop-shadow-md">SUIVEZ-NOUS</h3>
            <div className="flex justify-center gap-6 mt-2">
              <a  href="https://www.facebook.com/tsymandohavola?locale=fr_FR" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-white/10 p-3 rounded-full hover:bg-blue-500 transition-all">
                <FaFacebookF size={28} className="text-blue-500 hover:text-white transition-colors transform hover:scale-125" />
              </a>
              {/* <a href="https://www.instagram.com/tonProfilOuPage" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white/10 p-3 rounded-full hover:bg-pink-500 transition-all">
                <FaInstagram size={28} className="text-pink-400 hover:text-white transition-colors transform hover:scale-125" />
              </a> */}
              <a href="https://wa.me/26134341192310" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-green-500 transition-all">
                <FaWhatsapp size={28} className="text-green-400 hover:text-white transition-colors transform hover:scale-125" />
              </a>
            </div>
          </div>

        </div>

        {/* Bas de page */}
        <div className="mt-16 text-center border-t border-gray-700 pt-6 text-gray-200 text-sm drop-shadow-sm">
          © {new Date().getFullYear()} Thaliako Lazan'androy. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
