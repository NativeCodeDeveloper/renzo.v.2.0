import NavbarRenzo from "@/Componentes/NavbarRenzo";
import FooterRenzo from "@/Componentes/FooterRenzo";
import ToasterClient from "@/Componentes/ToasterClient";
import CarritoProvider from "@/ContextosGlobales/CarritoContext";
import ObjetoPagarProvider from "@/ContextosGlobales/ObjetoPagarContext";

export default function PublicLayout({ children }) {
  return (
    <CarritoProvider>
      <ObjetoPagarProvider>
        <div className="sitio-renzo relative z-0 min-h-screen bg-[#f6f7fb] text-slate-900">
          <ToasterClient />
          <div className="fixed inset-x-0 top-0 z-50">
            <NavbarRenzo />
          </div>
          <main className="relative z-0 pt-[86px] md:pt-[94px]">{children}</main>
          <FooterRenzo />
        </div>
      </ObjetoPagarProvider>
    </CarritoProvider>
  );
}
