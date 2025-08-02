import React from 'react';
// spindle のスタイルを使う場合は、spindle の CSS を import してください
// import '@openameba/spindle-ui/css/spindle.css';


export type ButtonProps = {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};


const Button: React.FC<ButtonProps> = ({ children, onClick }) => {
  return (
    <button className="spindle-button" onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
