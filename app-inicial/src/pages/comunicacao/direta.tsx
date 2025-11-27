import Avo from "@/components/comunicacao/direta/Avo";

export default function PaginaDireta() {
    return(
        <div className="flex flex-col gap-5 justify-center items-center h-screen">
            <h1 className="text-5xl font-black mb-10">Comunicação direta</h1>
            <Avo nome="Mariano" sobrenome="Silva"/>
            <Avo nome="Antonio" sobrenome="Miranda"/>
        </div>
    )
};
