import './App.css'
import '@mantine/core/styles.css';

import { MantineProvider } from '@mantine/core';
import {ListaProductos} from './components/ListaProductos.tsx';

export default function App() {
  return (<MantineProvider>
    

      <ListaProductos />
    
    </MantineProvider>);
}