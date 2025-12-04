import React from "react";
import styled from "styled-components";

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  padding: 6px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  margin-left: 5px;
  padding: 4px 8px;
  border: none;
  cursor: pointer;
  color: white;
`;

export default function ContactItem({ contact, onEdit, onRemove }) {
  return (
    <Item>
      <span>{contact.name} - {contact.email} - {contact.phone}</span>
      <div>
        <Button style={{backgroundColor: "orange"}} onClick={() => onEdit(contact)}>Editar</Button>
        <Button style={{backgroundColor: "red"}} onClick={() => onRemove(contact.id)}>Remover</Button>
      </div>
    </Item>
  );
}