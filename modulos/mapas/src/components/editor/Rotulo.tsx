/**
 * Texto de botão com uma versão curta para o celular: a barra de ações do editor fica no pé da tela e
 * tem pouca largura. O CSS mostra uma ou outra (editor.css: .rotulo-cheio / .rotulo-curto).
 */
export default function Rotulo({ cheio, curto }: { cheio: string; curto: string }) {
  return (
    <>
      <span className="rotulo-cheio">{cheio}</span>
      <span className="rotulo-curto">{curto}</span>
    </>
  );
}
