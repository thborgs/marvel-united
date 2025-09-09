import React from "react";
import "./styles.css";

export default function SortMenu({ options, onSelectSort }) {
  return (
    <div className="sort-menu">
      {options.map((option, index) => (
        <button key={index} onClick={() => onSelectSort(option.value)}>
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
