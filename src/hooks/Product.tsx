import productosData from "../data/productos.json";
import { useState } from 'react';
import type { Producto } from "../types/Product";

export function Product(){
    const productosInicial: Producto[] = productosData as Producto[];

    const [productos, setProductos] = useState<Producto[]>(productosInicial);

    const [nuevoProducto, setNuevoProducto] = useState({
        nombre: '',
        precio: 0,
        stock: 0,
        proveedor: '',
        tipo: '',
        imagen: ''
    });

    const AñadirProducto = () => {
        if (!nuevoProducto.nombre || nuevoProducto.precio <=0){
            alert("Nombre y precio requerido");
            return;
        }

        const nuevoID = Math.max(...productos.map(p => p.id),0)+1;

        const productoAñadido: Producto ={
            id: nuevoID,
            ...nuevoProducto
        };

        setProductos([...productos, productoAñadido]);

        setNuevoProducto({ 
            nombre: '',
            precio: 0,
            stock: 0,
            proveedor: '',
            tipo: '',
            imagen: ''
        })
    }

    
    function CambioStock2(idmodificar: number , cambio: number){
        
        const temp = productos.map((producto) => {
            if(producto.id == idmodificar) {
                if((cambio<0) && (-cambio > producto.stock)) {producto.stock=0}
                else {producto.stock+=cambio}
                return producto
             } 
            else {return producto;}})
        setProductos(temp)

    }
    const EliminarProducto = (ideliminar: number) => {

        setProductos((actual) => actual.filter(productos => productos.id != ideliminar))
        
    }

    return{
        productos,
        nuevoProducto,
        setNuevoProducto,
        AñadirProducto,
        CambioStock2,
        EliminarProducto,
    };
}