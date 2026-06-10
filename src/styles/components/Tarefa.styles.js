import styled from "styled-components";

export const Container = styled.div`
  max-width:700px;
  margin:40px auto;
  padding:20px;
`;

export const Form = styled.form`
  display:flex;
  gap:10px;
  margin-bottom:20px;
`;

export const Input = styled.input`
  flex:1;
  padding:10px;
`;

export const Button = styled.button`
  padding:10px;
`;

export const Item = styled.li`
  display:flex;
  justify-content:space-between;
  margin:10px 0;
`;

export const Texto = styled.span`
  text-decoration:${props => props.concluida ? "line-through" : "none"};
`;

export const FilterContainer = styled.div`
  display:flex;
  gap:10px;
  margin-bottom:20px;
`;
