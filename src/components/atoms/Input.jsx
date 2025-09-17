import React from 'react';

export default function Input(props) {
  return (
    <input
     id={props.id} 
      type={props.type || 'text'}
      value={props.value}
      onChange={props.onChange}
      placeholder={props.placeholder}
    />
  );
}