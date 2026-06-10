import { FilterContainer, Button } from "../styles/components/Tarefa.styles";

export default function Filtros({ setFiltro }) {
  return (
    <FilterContainer>
      <Button onClick={()=>setFiltro("todas")}>Todas</Button>
      <Button onClick={()=>setFiltro("ativas")}>Ativas</Button>
      <Button onClick={()=>setFiltro("concluidas")}>Concluídas</Button>
    </FilterContainer>
  );
}
