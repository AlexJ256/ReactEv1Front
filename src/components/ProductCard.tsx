 
import { Card, Image, Text, Badge, Button, Group, TextInput,} from '@mantine/core';
import { useState } from 'react';
import type { Producto } from '../types/Product';

interface ProductCardProps extends Producto {
  onCambiarStock: (id: number, cambio: number) => void;
  onEliminar: (id: number) => void;
}


 function ProductCard ({id,nombre,precio,proveedor,stock,tipo,imagen, onCambiarStock, onEliminar}:ProductCardProps) {

        const [cantidad, setCantidad] = useState(0);


        return (
            <Card key={id} shadow="sm" padding="lg" radius="xl" withBorder style={{backgroundColor: "blank" }}>
                <Card.Section>
                    <Image
                    src = {imagen}
                    height={300}
                    w={300}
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
            
                <Button onClick={() => onCambiarStock(id, cantidad)} color="blue" fullWidth mt="md" radius="md" >
                    Agregar Stock
                </Button>

                <Button onClick={() => onCambiarStock(id, -cantidad)} color="blue" fullWidth mt="md" radius="md" >
                    Quitar Stock
                </Button>

                <Button onClick={() => onEliminar(id)} color="red" fullWidth mt="md" radius="md">
                    Eliminar Producto
                </Button>
                
            </Card>

    );
    }

    export default ProductCard;