import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { addContact, editContact } from "../redux/contactsSlice";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`;

const Input = styled.input`
  margin-bottom: 10px;
  padding: 8px;
`;

const Button = styled.button`
  padding: 8px;
  background-color: #0077cc;
  color: white;
  border: none;
  cursor: pointer;
`;

export default function ContactForm({ editData, onFinishEdit }) {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setEmail(editData.email);
      setPhone(editData.phone);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && phone) {
      if (editData) {
        dispatch(editContact({ id: editData.id, name, email, phone }));
        onFinishEdit();
      } else {
        dispatch(addContact({ name, email, phone }));
      }
      setName(""); setEmail(""); setPhone("");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
      <Input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <Input placeholder="Telefone" value={phone} onChange={e => setPhone(e.target.value)} />
      <Button type="submit">{editData ? "Salvar" : "Adicionar Contato"}</Button>
    </Form>
  );
}