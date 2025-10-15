
import {  Button, Group, Box, TextInput, Title , SimpleGrid, Modal, } from '@mantine/core';

import { useDisclosure } from '@mantine/hooks';
import ProductCard from './ProductCard';
import { Product } from '../hooks/Product';

export function ListaProductos(){

    
        const {
            productos,
            nuevoProducto,
            setNuevoProducto,
            AñadirProducto,
            CambioStock2,
            EliminarProducto,
        }= Product();

    const [opened, { open, close }] = useDisclosure(false);
    return(
        <>
        
        <Box style={{ padding: 20 }}>
            
                <Title order={2} mb="md">Administración de Productos</Title>

                    <Button variant="default" onClick={open}>
                        Agregar Productos
                    </Button>

            <Title order={3} mb="md">Productos</Title>
            
            <Group justify='center' gap="xl">
                {productos.map((producto) => (
                    <ProductCard 
                        key={producto.id} 
                        {...producto} 
                        onCambiarStock={CambioStock2}
                        onEliminar={EliminarProducto}
                    />
                ))}
            </Group>
        </Box>
        
        <Modal opened={opened} onClose={close} title="Agregar producto" centered>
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
        </Modal>
                </>
    );
}

export default ListaProductos;