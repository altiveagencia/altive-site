import Clinica from "./Clinica";
import Restaurante from "./Restaurante";
import Imobiliaria from "./Imobiliaria";
import Beleza from "./Beleza";
import Automovel from "./Automovel";

export const DEMOS: Record<string, (props: { pagina: string }) => React.ReactElement> = {
  "clinica-dentaria": Clinica,
  restaurante: Restaurante,
  imobiliaria: Imobiliaria,
  beleza: Beleza,
  automovel: Automovel,
};
