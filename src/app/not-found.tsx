import Link from "next/link";
import { Seta } from "@/components/ui/Seta";

export default function NaoEncontrada() {
  return (
    <div className="ix caixa">
      <h1 className="cd__nome">Página não encontrada</h1>
      <p style={{ margin: "24px 0 40px" }}>O endereço pode ter mudado com o novo site.</p>
      <Link className="elo" href="/">
        Voltar ao início <Seta />
      </Link>
    </div>
  );
}
