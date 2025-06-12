// Button.jsx
import React from "react";
import { COLORS } from "../constants/colors";
const Button = ({ label, onClick, fontSize = '1.rem',fontWeight = "500", backgroundColor = "buttonColor", textColor = "primary" }) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: COLORS[backgroundColor],
        color: COLORS[textColor],
        padding: "0.8rem 2rem",
        border: "none",
        borderRadius: "4px",
        fontWeight: fontWeight,
        fontSize: fontSize,
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
};

export default Button;
