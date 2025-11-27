import { useState } from "react";
import If from "./If";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

interface PerguntaProps {
  indice: number;
  texto: string;
  resposta: string;
  aberta: boolean;
  alternarVisibilidade: (indice: number) => void;
}

export default function Pergunta(props: PerguntaProps) {
  const [aberta, setAberta] = useState<boolean>(false);

  return (
    <div
      className={`
        flex flex-col border border-zinc-600 rounded-md overflow-hidden
    `}
    >
      <div
        className="bg-zinc-700 p-5 cursor-pointer select-none flex justify-between"
        onClick={() => {
          console.log(aberta);
          props.alternarVisibilidade(props.indice);
        }}
      >
        <span>{props.texto}</span>
        {aberta ? <IconChevronDown /> : <IconChevronUp />}
      </div>

      <If teste={props.aberta}>
        <div className="p-5">{props.resposta}</div>
      </If>
    </div>
  );
}
