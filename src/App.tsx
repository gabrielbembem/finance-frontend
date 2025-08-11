import Card from './components/ui/Card';
import Button from './components/ui/Button';

function App() {
  return (
    <>
      <div className="bg-gray-50 p-4 h-screen">
        <h1 className="text-xl font-semibold">Hello World!</h1>
        <div className="bg-gray-500 grid grid-cols-4 gap-4 p-4">
          <Card
            title={'Receitas'}
            content={'Descrição das receitas'}
            className="row-start-1"
          ></Card>
          <Card
            title={'Despesas'}
            content={'Descrição das despesas'}
            className="row-start-1"
          ></Card>
          <Card
            title={'Lucro'}
            content={'Descrição do lucro'}
            className="row-start-2"
          ></Card>
        </div>
        <Button className="mt-4 px-8" variant="green">
          Adicionar
        </Button>
        <Button className="mt-4 px-8 ml-4" variant="red">
          Remover
        </Button>
      </div>
    </>
  );
}

export default App;
