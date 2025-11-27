import Image from "next/image";
import { useState } from "react";

export default function ImagemAleatoria() {
  const [pesquisa, alterarPesquisa] = useState<string>("abstract");
  const [tamanho, alterarTamanho] = useState<number>(300);

  const urlBase = "https://picsum.photos/seed/";

  function renderizarBotao(valor: string) {
    return (
      <button
        className={`
          bg-blue-500 px-4 py-2 rounded-md 
        `}
        onClick={() => alterarPesquisa(valor)}
      >
        {valor}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3 border border-zinc-500 p-7 rounded-md outline-none">
      <div className="flex justify-center gap-7 mb-5">
        <span>{pesquisa}</span>
        <span>
          {tamanho}x{tamanho}
        </span>
      </div>
      <Image
        key={`${pesquisa}-${tamanho}`}
        // --- ESTA É A MUDANÇA ---
        // Antes: ${urlBase}${pesquisa}/${tamanho}
        //
        // Agora, a "semente" é ${pesquisa}${tamanho}
        // Ex: .../seed/city300/300
        //     .../seed/city301/301
        //
        src={`${urlBase}${pesquisa}${tamanho}/${tamanho}`}
        // -------------------------

        width={tamanho}
        height={tamanho}
        alt="Imagem Aleatoria"
        priority
      />
      <div className="flex justify-between gap-5">
        {renderizarBotao("abstract")}
        {renderizarBotao("city")}
        {renderizarBotao("person")}
      </div>

      <div>
        <input
          type="number"
          value={tamanho}
          className="w-full p-2 border bg-zinc-800 border-zinc-400 text-white"
          onChange={(e) => {
            // Se o campo ficar vazio, define o tamanho como 0
            // para evitar erros (NaN - Not a Number)
            alterarTamanho(e.target.value ? Number(e.target.value) : 0);
          }}
        />
      </div>
    </div>
  );
}
