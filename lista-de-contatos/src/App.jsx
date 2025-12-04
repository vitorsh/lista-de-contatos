import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

export default function App() {
  return (
    <Provider store={store}>
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
        <h1>Lista de Contatos</h1>
        <ContactForm />
        <ContactList />
      </div>
    </Provider>
  );
}