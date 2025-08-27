import React from 'react';

export const Input = ({ type = 'text', ...props }) => {
  return (
    <input
      type={type}
      className="w-full p-2 border rounded"
      {...props}
    />
  );
};
export default Input;