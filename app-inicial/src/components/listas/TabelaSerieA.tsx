interface TabelaSerieAProps {
  times: string[];
}

export default function TabelaSerieA(props: TabelaSerieAProps) {
  console.log(props.times);

  // transformar uma string -> <li>
//   const itens: any[] = [];
//   for (let i = 0; i < props.times.length; i++) {
//     itens.push(
//       <li key={props.times[i]} className="text-xl list-decimal">
//         {props.times[i]}
//       </li>
//     );
//   }

  const items2 = props.times.map((time, i) => {
    return (
      <li
        key={time}
        className={`
        text-xl list-decimal 
      ${i % 2 === 0 ? "text-blue-500" : "text-yellow-500"}
      `}
      >
        {time}
      </li>
    );
  });


  return (
    <div>
      <ol>{items2}</ol>
    </div>
  );
}
