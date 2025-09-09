import React from "react";

export default function FilterMenu({ abilities, onSelectAbility }) {
  return (
    <div className="filter-menu">
      {abilities.map((ability, index) => (
        <button
          key={index}
          // Passa o 'filterName' para a função de seleção
          onClick={() => onSelectAbility(ability.filterName)}
        >
          {/* Exibe o ícone e o nome completo */}
          <img src={ability.icon} alt={ability.name} className="ability-icon" />
          <span>{ability.name}</span>
        </button>
      ))}
    </div>
  );
}
