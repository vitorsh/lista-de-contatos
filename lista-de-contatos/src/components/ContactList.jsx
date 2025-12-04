import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import ContactItem from "./ContactItem";
import ContactForm from "./ContactForm";
import { removeContact } from "../redux/contactsSlice";

export default function ContactList() {
  const contacts = useSelector(state => state.contacts);
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(null);

  const handleEdit = (contact) => setEditing(contact);
  const finishEdit = () => setEditing(null);

  const handleRemove = (id) => dispatch(removeContact(id));

  return (
    <div>
      {editing && <ContactForm editData={editing} onFinishEdit={finishEdit} />}
      {contacts.map(c => (
        <ContactItem
          key={c.id}
          contact={c}
          onEdit={handleEdit}
          onRemove={handleRemove}
        />
      ))}
    </div>
  );
}