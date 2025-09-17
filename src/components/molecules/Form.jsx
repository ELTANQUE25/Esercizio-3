import React, { useState } from 'react';
import Input from '../atoms/Input';
import Button from '../atoms/Button';
import Label from '../atoms/Label';

export default function Form() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    messaggio: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dati del modulo:', formData);
    setFormData({ nome: '', email: '', messaggio: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <Label htmlFor="nome">Nome:</Label>
        <Input
          id="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder="Inserisci il tuo nome"
        />
      </div>
            <div>
        <Label htmlFor="cognome">Cognome:</Label>
        <Input
          id="cognome"
          value={formData.cognome}
          onChange={handleChange}
          placeholder="Inserisci il tuo cognome"
        />
      </div>
      <div>
        <Label htmlFor="email">Email:</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Inserisci la tua email"
        />
      </div>
      <div>
        <Label htmlFor="messaggio">Messaggio:</Label>
        <textarea
          id="messaggio"
          value={formData.messaggio}
          onChange={handleChange}
          placeholder="Scrivi qui il tuo messaggio"
        />
      </div>
      <Button className='add-button' type="submit">Invia</Button>
    </form>
  );
}