import { Form, Input, Button } from "../styles/components/Tarefa.styles";

export default function FormularioTarefa({ novaTarefa, setNovaTarefa, adicionarTarefa }) {
  return (
    <Form onSubmit={adicionarTarefa}>
      <Input value={novaTarefa} onChange={(e)=>setNovaTarefa(e.target.value)} placeholder="Digite uma tarefa"/>
      <Button type="submit">Adicionar</Button>
    </Form>
  );
}
