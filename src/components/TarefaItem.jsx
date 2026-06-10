import { Item, Texto, Button } from "../styles/components/Tarefa.styles";

export default function TarefaItem({ tarefa, alternarStatus, removerTarefa }) {
  return (
    <Item>
      <Texto concluida={tarefa.concluida}>{tarefa.texto}</Texto>
      <div>
        <Button onClick={()=>alternarStatus(tarefa.id)}>✓</Button>
        <Button onClick={()=>removerTarefa(tarefa.id)}>✕</Button>
      </div>
    </Item>
  );
}
