import { HeaderContainer, ToggleButton } from "../styles/components/Header.styles";

export default function Header({ toggleTheme, darkMode }) {
  return (
    <HeaderContainer>
      <h1>Lista de Tarefas</h1>
      <ToggleButton onClick={toggleTheme}>
        {darkMode ? "☀️ Claro" : "🌙 Escuro"}
      </ToggleButton>
    </HeaderContainer>
  );
}
