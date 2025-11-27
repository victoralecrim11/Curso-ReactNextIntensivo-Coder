interface CirculoProps {
    texto: string;
    quasePerfeito?: boolean
}

export default function Circulo(props: any) {
  console.log(props);
  return (
    <div
      className={`
            flex justify-center items-center
            bg-cyan-500 rounded-full
            w-64 h-64 
            text-black text-3xl
            ${props.quasePerfeito? 'rounded-2xl' : 'rounded-full'}
        
        `}
        
    >
      {props.texto}
    </div>
  );
}
