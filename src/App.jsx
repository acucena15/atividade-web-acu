import './materialize.min.css';
import Cabecalho from './Cabecalho';
import CartaoPerfil from './CartaoPerfil';
import Rodape from './Rodape';

function App() {
  return (
    <div>
      <Cabecalho />
      <main>
        <CartaoPerfil />
      </main>
      <Rodape />
    </div>
  );
}

export default App;