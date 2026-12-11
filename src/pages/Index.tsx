import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { trackPageView, handleTrackedClick } from "@/lib/tracking";
import SocialIcons from "@/components/SocialIcons";
import Footer from "@/components/Footer";
import profileImg from "@/assets/profile.jpg";

const MM_WHATSAPP = "https://wa.me/5512997289339?text=Ol%C3%A1!%20Tenho%20interesse%20na%20assessoria%20de%20marketing%20da%20Minimal.%20Pode%20me%20ajudar%3F";
const ACADEMY_URL = "https://minimalacademy.com.br/";

const Index = () => {
  useEffect(() => { trackPageView(); }, []);

  return (
    <main className="min-h-screen">
      <div className="hub-wrap">
        <img src={profileImg} alt="Léo Negrão" className="hub-photo" />
        <h1 className="hub-name">Léo Negrão</h1>
        <p className="hub-bio">Estrategista de tráfego pago e fundador do ecossistema Minimal.</p>

        <div className="hub-socials"><SocialIcons /></div>

        <div className="hub-links">
          <button
            type="button"
            onClick={() => handleTrackedClick(MM_WHATSAPP, "minimal_marketing", "primary")}
            className="hub-link hub-link--primary"
          >
            <span className="t">
              <b>Minimal Marketing</b>
              <span>Marketing e tráfego pra encher sua agenda</span>
            </span>
            <ArrowRight size={20} className="arr" />
          </button>

          <button
            type="button"
            onClick={() => handleTrackedClick(ACADEMY_URL, "minimal_academy", "primary")}
            className="hub-link hub-link--ghost"
          >
            <span className="t">
              <b>Minimal Academy</b>
              <span>Comunidade de gestão de tráfego pago</span>
            </span>
            <ArrowRight size={20} className="arr" />
          </button>
        </div>

        <div className="hub-foot"><Footer /></div>
      </div>
    </main>
  );
};

export default Index;
