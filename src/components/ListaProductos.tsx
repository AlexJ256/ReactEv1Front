
import { Card, Image, Text, Badge, Button, Group, Box, TextInput, Title , SimpleGrid } from '@mantine/core';
import productosData from "../data/productos.json";
import { useState } from 'react';

interface Producto{
    id:number,
    nombre: string,
    precio: number,
    stock:number,
    proveedor: string,
    tipo: string,
    imagen: string
}

export function ListaProductos(){

    const productosInicial: Producto[] = productosData as Producto[];



    function XCardX ({id,nombre,precio,proveedor,stock,tipo,imagen}:Producto) {
        const [cantidad, setCantidad] = useState(0);
        return (
            <Card key={id} shadow="sm" padding="lg" radius="xl" withBorder>
                <Card.Section>
                    <Image
                    src = {imagen}
                    height={300}
                    alt={nombre}
                    />
                </Card.Section>

                <Group justify="space-between" mt="md" mb="xs">
                    <Text>{nombre}</Text>
                </Group>


                <Group justify='space-between' mt="md" mb="xs">
                    <Badge color='grape'>
                        Precio: {precio}
                    </Badge>

                    <Badge color='grape'>
                        Stock: {stock}
                    </Badge>
                    
                </Group>

            
                <Text size="sm" c="dimmed">
                    Proveedor: {proveedor}
                </Text>

                <Text size='sm' c="dimmed">
                    Tipo: {tipo}
                </Text>

                <TextInput
                label="Cantidad a modificar"
                placeholder="0"
                type="number"
                value={cantidad === 0 ? '' : cantidad} 
                onChange={(event) => setCantidad(parseInt(event.currentTarget.value) || 0)}
                mt="md"
                />
            
                <Button onClick={() => CambioStock2(id, cantidad)} color="blue" fullWidth mt="md" radius="md" >
                    Agregar Stock
                </Button>

                <Button onClick={() => CambioStock2(id, -cantidad)} color="blue" fullWidth mt="md" radius="md" >
                    Quitar Stock
                </Button>

                <Button onClick={() => EliminarProducto(id)} color="red" fullWidth mt="md" radius="md">
                    Eliminar Producto
                </Button>
                
            </Card>

    );
    }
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
        
        const temp = productos.map((productos) => {
            if(productos.id == idmodificar) {
                if((cambio<0) && (-cambio > productos.stock)) {productos.stock=0}
                else {productos.stock+=cambio}
                return productos
             } 
            else {return productos;}})
        setProductos(temp)

    }
    const EliminarProducto = (ideliminar: number) => {

        setProductos((actual) => actual.filter(productos => productos.id != ideliminar))
        
    }

    return(
        <Box style={{ padding: 20 }}>
            <Title order={2} mb="md">Administración de Productos</Title>
                    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="lg" >
                        <TextInput
                            label="Nombre"
                            placeholder="Nombre del Producto"
                            value={nuevoProducto.nombre}
                            onChange={(event) => setNuevoProducto({ ...nuevoProducto, nombre: event.currentTarget.value })}
                            required
                        />
                        <TextInput
                            label="Precio"
                            placeholder="0.00"
                            inputMode="numeric"
                            value={nuevoProducto.precio === 0 ? '' : nuevoProducto.precio.toString()}
                            onChange={(event) => {
                                const value = event.currentTarget.value;
                                const numericValue = parseFloat(value);
                                setNuevoProducto({ ...nuevoProducto, precio: isNaN(numericValue) ? 0: numericValue})}}
                            required
                        />
                        <TextInput
                            label="Stock"
                            placeholder="0.00"
                            inputMode="numeric"
                            value={nuevoProducto.stock === 0 ? '' : nuevoProducto.stock.toString()}
                            onChange={(event) => {
                                const value = event.currentTarget.value;
                                const numericValue = parseFloat(value);

                                setNuevoProducto({ ...nuevoProducto, stock: isNaN(numericValue) ? 0: numericValue})}}
                            
                        />
                        <TextInput
                            label="Proveedor"
                            placeholder="Proveedor"
                            value={nuevoProducto.proveedor}
                            onChange={(event) => setNuevoProducto({ ...nuevoProducto, proveedor: event.currentTarget.value })}
                            
                        />
                        <TextInput
                            label="Tipo"
                            placeholder="Tipo"
                            value={nuevoProducto.tipo}
                            onChange={(event) => setNuevoProducto({ ...nuevoProducto, tipo: event.currentTarget.value })}
                            
                        />
                        <TextInput
                            label="URL Imagen"
                            placeholder="http://..."
                            value={nuevoProducto.imagen}
                            onChange={(event) => setNuevoProducto({ ...nuevoProducto, imagen: event.currentTarget.value })}
                            
                        />
                    </SimpleGrid>
                    
                    <Button onClick={AñadirProducto} mt="xl">
                        Añadir al Catálogo
                    </Button>

            <Title order={3} mb="md">Productos ({productos.length})</Title>
            <Group justify='center' gap="xl">
                {productos.map((producto) => (
                    <XCardX 
                        key={producto.id} 
                        {...producto} 
                    />
                ))}
            </Group>
        </Box>
    );
}

export default ListaProductos;