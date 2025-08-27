import React from 'react';

export const Textarea = ({ rows = 4, ...props }) => {
  return (
    <textarea
      rows={rows}
      className="w-full p-2 border rounded"
      {...props}
    />
  );
};
export default Textarea;