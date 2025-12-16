import { useState, useEffect } from "react";
import axiosIntance from "../api/axiosInstance";

const Impuesto = () => {
    const [impuestos, setImpuestos] = useState([]);

    useEffect(async ()=> {
        try{
            const response = await axiosIntance.get("impuesto/getImpuestos");
            setImpuestos(response.data);
        }catch(error){
            console.error(error);
        }
    }, []);

    const pagarImpuesto = async(id) => {
        try{
            await axiosIntance.put(`impuesto/pagar/${id}`);

            const response = await axiosIntance.get("impuesto/getImpuestos");
            setImpuestos(response.data);
        }catch(error){
            console.error(error);
        }
    }

    return(
        <div>
        {impuestos.map((impuesto) => (
            <div className="impuestos-container">
                <label>{impuesto.razon}</label>
                <label>{impuesto.cantidad}</label>
                <label>{impuesto.pagado ? "Pagado" : "Aun no lo a pagado" }</label>
                <button onClick={() => pagarImpuesto(impuesto.id)}></button>
            </div>
        ))}
        </div>
    );
};

export default Impuesto;