import { Card, Image, Text, Badge, Button, Group } from '@mantine/core';
function XCardX(id: number,nombre: string,precio: number,proveedor: string, imagen: string) {
  return (
    <Group justify="center" gap="xl">
            
        <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Card.Section>
            <Image
            src = {imagen}
            height={160}
            alt={nombre}
            />
        </Card.Section>

        <Group justify="space-between" mt="md" mb="xs">
            <Text fw={500}>{nombre}</Text>
            <Badge color="pink">On Sale</Badge>
        </Group>


        <Group justify='space-between' mt="md" mb="xs">

            <Text size="sm" c="dimmed">
                precio: {precio}
            </Text>

            <Text size="sm" c="dimmed">
                proveedor: {proveedor}
            </Text>
            
        </Group>
    
        <Button color="blue" fullWidth mt="md" radius="md">
            Agregar
        </Button>
        <Button color="blue" fullWidth mt="md" radius="md">
            Quitar
        </Button>
        </Card>

    </Group>
  );
}