import { useState } from "react";
import { ThemeProvider } from "styled-components";
import Header from "./components/Header";
import FormularioTarefa from "./components/FormularioTarefa";
import Filtros from "./components/Filtros";
import TarefaItem from "./components/TarefaItem";
import GlobalStyle from "./styles/GlobalStyle";
import { lightTheme, darkTheme } from "./styles/themes";
import { Container } from "./styles/components/Tarefa.styles";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (!novaTarefa.trim()) return;
    setTarefas([...tarefas,{id:Date.now(),texto:novaTarefa,concluida:false}]);
    setNovaTarefa("");
  };

  const alternarStatus = (id) => setTarefas(tarefas.map(t=>t.id===id?{...t,concluida:!t.concluida}:t));
  const removerTarefa = (id) => setTarefas(tarefas.filter(t=>t.id!==id));

  const tarefasFiltradas = tarefas.filter(t=>filtro==="ativas"?!t.concluida:filtro==="concluidas"?t.concluida:true);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Container>
        <Header darkMode={darkMode} toggleTheme={()=>setDarkMode(!darkMode)} />
        <FormularioTarefa novaTarefa={novaTarefa} setNovaTarefa={setNovaTarefa} adicionarTarefa={adicionarTarefa} />
        <Filtros setFiltro={setFiltro} />
        <ul>
          {tarefasFiltradas.map(t=><TarefaItem key={t.id} tarefa={t} alternarStatus={alternarStatus} removerTarefa={removerTarefa} />)}
        </ul>
      </Container>
    </ThemeProvider>
  );
}
