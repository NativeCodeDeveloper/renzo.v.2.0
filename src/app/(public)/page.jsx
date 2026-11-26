import Portada from "@/app/(public)/portada/page";
import Seccion1 from "@/app/(public)/seccion1/page";
import Seccion2 from "@/app/(public)/seccion2/page";
import Seccion3 from "@/app/(public)/seccion3/page";
import PublicacionesRenzo from "@/Componentes/PublicacionesRenzo";
import ResenasRenzo from "@/Componentes/ResenasRenzo";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Portada />
      <Seccion1 />
      {/* Servicios: "Tratamientos Destacados" del dashboard */}
      <Seccion2 />
      {/* Publicaciones: "Publicaciones Web" del dashboard */}
      <PublicacionesRenzo />
      <ResenasRenzo />
      <Seccion3 />
    </main>
  );
}
