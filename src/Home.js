import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FilterMenu from "./FilterMenu";
import SortMenu from "./SortMenu";
import "./styles.css";

// Lista de heróis
export const heroes = [
  {
    name: "Ant-Man",
    portugueseName: ["Homem-Formiga", "Homem Formiga"],
    image: "/assets/Ant-Man.jpg",
    abilities: ["imunidade", "enredo", "extra"],
    stats: { movimento: 3, soco: 2, heroismo: 7, coringa: 4 },
    equipment: true,
  },
  {
    name: "Beast",
    portugueseName: ["Fera"],
    image: "/assets/Beast.jpg",
    abilities: ["regenera"],
    stats: { movimento: 6, soco: 4, heroismo: 7, coringa: 3 },
    equipment: false,
  },
  {
    name: "Black Panther",
    portugueseName: ["Pantera Negra"],
    image: "/assets/Black_Panther.png",
    abilities: ["extra"],
    stats: { movimento: 7, soco: 4, heroismo: 4, coringa: 3 },
    equipment: true,
  },
  {
    name: "Black Panther (Shuri)",
    portugueseName: ["Pantera Negra", "Shuri"],
    image: "/assets/Black_Panther_(Shuri)_JPG.jpg",
    abilities: ["tokens", "revela"],
    stats: { movimento: 7, soco: 3, heroismo: 5, coringa: 3 },
    equipment: true,
  },
  {
    name: "Black Widow",
    portugueseName: ["Viúva Negra", "Viuva Negra", "Natasha", "Romanoff"],
    image: "/assets/Black_Widow.jpg",
    abilities: ["revela", "extra", "bam"],
    stats: { movimento: 4, soco: 7, heroismo: 4, coringa: 3 },
    equipment: true,
  },
  {
    name: "Bob, Agent of Hydra",
    portugueseName: ["Bob", "Hidra"],
    image: "/assets/Bob.jpg",
    abilities: ["velocidade", "tokens", "extra"],
    stats: { movimento: 3, soco: 2, heroismo: 3, coringa: 5 },
  },
  {
    name: "Captain America",
    portugueseName: ["Capitão América", "Steve", "Capitao America"],
    image: "/assets/Captain_America.jpg",
    abilities: ["tokens", "extra", "distancia"],
    stats: { movimento: 4, soco: 5, heroismo: 7, coringa: 3 },
    equipment: true,
  },
  {
    name: "Captain America (Classic)",
    portugueseName: ["Capitão América (Clássico)"],
    image: "/assets/Captain_America_(Classic).jpg",
    abilities: ["tokens", "extra"],
    stats: { movimento: 5, soco: 5, heroismo: 4, coringa: 4 },
    equipment: true,
  },
  {
    name: "Captain Carter",
    portugueseName: ["Capitã Carter", "Capita Carter"],
    image: "/assets/Captain_Carter.jpg",
    abilities: ["tokens", "extra", "distancia", "regenera"],
    stats: { movimento: 4, soco: 5, heroismo: 5, coringa: 3 },
    equipment: true,
  },
  {
    name: "Captain Marvel",
    portugueseName: ["Capitã Marvel", "Capita Marvel"],
    image: "/assets/Captain_Marvel.jpg",
    abilities: ["extra", "distancia"],
    stats: { movimento: 4, soco: 7, heroismo: 3, coringa: 3 },
    equipment: false,
  },
  {
    name: "Cosmic Ghost Rider",
    portugueseName: ["Motoqueiro Fantasma Cósmico", "Cosmico"],
    image: "/assets/Cosmic_Ghost_Rider.jpg",
    abilities: ["extra", "distancia"],
    stats: { movimento: 5, soco: 5, heroismo: 2, coringa: 3 },
    equipment: true,
  },
  {
    name: "Cyclops",
    portugueseName: ["Ciclope", "Scott"],
    image: "/assets/Cyclops.jpg",
    abilities: ["tokens", "extra", "distancia"],
    stats: { movimento: 5, soco: 3, heroismo: 6, coringa: 3 },
    equipment: true,
  },
  {
    name: "Deadpool",
    portugueseName: ["Deadpool"],
    image: "/assets/Deadpool.jpg",
    abilities: ["imunidade", "tokens", "extra", "regenera"],
    stats: { movimento: 3, soco: 4, heroismo: 1, coringa: 5 },
  },
  {
    name: "Doctor Strange",
    portugueseName: ["Doutor Estranho"],
    image: "/assets/Doctor_Strange.jpg",
    abilities: ["enredo", "revela", "distancia", "extra", "teleporte"],
    stats: { movimento: 3, soco: 1, heroismo: 6, coringa: 6 },
  },
  {
    name: "Emma Frost",
    portugueseName: ["Emma Frost", "Rainha Branca"],
    image: "/assets/Emma_Frost.jpg",
    abilities: ["imunidade", "regenera"],
    stats: { movimento: 4, soco: 4, heroismo: 5, coringa: 4 },
  },
  {
    name: "Gambit",
    portugueseName: ["Gambit"],
    image: "/assets/Gambit.jpg",
    abilities: ["tokens", "distancia"],
    stats: { movimento: 8, soco: 4, heroismo: 3, coringa: 3 },
    equipment: true,
  },
  {
    name: "Ghost-Spider",
    portugueseName: ["Gwen", "Spider-Woman", "Mulher Aranha", "Spider-Gwen"],
    image: "/assets/Ghost_Spider.jpg",
    abilities: ["imunidade"],
    stats: { movimento: 5, soco: 3, heroismo: 6, coringa: 3 },
    equipment: true,
  },
  {
    name: "Goliath",
    portugueseName: ["Golias Negro"],
    image: "/assets/Goliath.jpg",
    abilities: ["bam", "extra"],
    stats: { movimento: 5, soco: 5, heroismo: 3, coringa: 4 },
    equipment: false,
  },
  {
    name: "Groot",
    portugueseName: ["Groot"],
    image: "/assets/Groot.jpg",
    abilities: ["regenera", "teleporte", "extra"],
    stats: { movimento: 3, soco: 4, heroismo: 3, coringa: 3 },
    equipment: false,
  },
  {
    name: "Hulk",
    portugueseName: ["Groot"],
    image: "/assets/Hulk.jpg",
    abilities: [],
    stats: { movimento: 5, soco: 7, heroismo: 2, coringa: 3 },
    equipment: false,
  },
  {
    name: "Iron Man",
    portugueseName: ["Homem de ferro", "Tony Stark"],
    image: "/assets/IronMan.jpg",
    abilities: ["regenera", "tokens", "distancia"],
    stats: { movimento: 4, soco: 6, heroismo: 5, coringa: 3 },
    equipment: true,
  },
  {
    name: "Iron Man (Civil War)",
    portugueseName: ["Homem de ferro (Guerra Civil)", "Tony Stark"],
    image: "/assets/Iron_Man_(Civil_War).jpg",
    abilities: ["regenera", "extra"],
    stats: { movimento: 5, soco: 6, heroismo: 2, coringa: 4 },
    equipment: true,
  },
  {
    name: "Ironheart",
    portugueseName: ["Coração de Ferro", "Coraçao"],
    image: "/assets/Ironheart.jpg",
    abilities: ["tokens", "extra", "distancia"],
    stats: { movimento: 4, soco: 4, heroismo: 6, coringa: 3 },
    equipment: false,
  },
  {
    name: "Jean Grey",
    portugueseName: ["Jean Grey", "Phoenix", "Fenix", "Fênix"],
    image: "/assets/Jean_Grey.jpg",
    abilities: ["enredo", "extra", "distancia"],
    stats: { movimento: 5, soco: 3, heroismo: 5, coringa: 5 },
    equipment: false,
  },
  {
    name: "Jubilee",
    portugueseName: ["Jubileu"],
    image: "/assets/Jubilee.jpg",
    abilities: ["imunidade", "extra"],
    stats: { movimento: 6, soco: 2, heroismo: 6, coringa: 4 },
    equipment: false,
  },
  {
    name: "Kate Bishop",
    portugueseName: ["Kate Bishop", "Gavião Arqueiro", "Gaviao", "Hawkeye"],
    image: "/assets/Kate_Bishop.jpg",
    abilities: ["imunidade", "bam", "teleporte", "extra"],
    stats: { movimento: 6, soco: 2, heroismo: 3, coringa: 3 },
    equipment: true,
  },
  {
    name: "Loki",
    portugueseName: ["Loki"],
    image: "/assets/Loki.jpg",
    abilities: ["redireciona", "distancia"],
    stats: { movimento: 2, soco: 3, heroismo: 4, coringa: 7 },
    equipment: true,
  },
  {
    name: "Magneto",
    portugueseName: ["Jean Grey", "Phoenix", "Fenix", "Fênix"],
    image: "/assets/Magneto.jpg",
    abilities: ["extra", "distancia"],
    stats: { movimento: 3, soco: 6, heroismo: 1, coringa: 4 },
    equipment: true,
  },
  {
    name: "Mighty Thor",
    portugueseName: ["Thor", "Jane Foster"],
    image: "/assets/Mighty_Thor.jpg",
    abilities: ["regenera", "teleporte", "extra"],
    stats: { movimento: 6, soco: 3, heroismo: 4, coringa: 4 },
    equipment: true,
  },
  {
    name: "Miles Morales",
    portugueseName: ["Miles Morales"],
    image: "/assets/Miles_Morales.jpg",
    abilities: ["imunidade", "velocidade", "extra"],
    stats: { movimento: 2, soco: 6, heroismo: 4, coringa: 4 },
    equipment: true,
  },
  {
    name: "Mirage",
    portugueseName: ["Miragem"],
    image: "/assets/Mirage.jpg",
    abilities: ["imunidade", "distancia", "extra"],
    stats: { movimento: 2, soco: 4, heroismo: 5, coringa: 3 },
    equipment: false,
  },
  {
    name: "Mystique",
    portugueseName: ["Mistica", "Mística"],
    image: "/assets/Mystique.jpg",
    abilities: ["redireciona"],
    stats: { movimento: 5, soco: 7, heroismo: 2, coringa: 3 },
    equipment: false,
  },
  {
    name: "Nightcrawler",
    portugueseName: ["Noturno", "Kurt Wagner"],
    image: "/assets/Nightcrawler.jpg",
    abilities: ["teleporte"],
    stats: { movimento: 0, soco: 6, heroismo: 6, coringa: 3 },
    equipment: false,
  },
  {
    name: "Pixie",
    portugueseName: ["Mistica", "Mística"],
    image: "/assets/Pixie.jpg",
    abilities: ["bam", "teleporte"],
    stats: { movimento: 6, soco: 2, heroismo: 6, coringa: 3 },
    equipment: false,
  },
  {
    name: "Professor X",
    portugueseName: ["Professor Xavier"],
    image: "/assets/Professor_X.jpg",
    abilities: ["enredo", "tokens"],
    stats: { movimento: 4, soco: 4, heroismo: 5, coringa: 4 },
    equipment: false,
  },
  {
    name: "Psylocke",
    portugueseName: ["Psylocke"],
    image: "/assets/Psylocke.jpg",
    abilities: ["enredo", "bam"],
    stats: { movimento: 6, soco: 5, heroismo: 3, coringa: 3 },
    equipment: false,
  },
  {
    name: "Rocket",
    portugueseName: ["Rocket", "Guaxinim"],
    image: "/assets/Rocket.jpg",
    abilities: ["tokens"],
    stats: { movimento: 4, soco: 7, heroismo: 2, coringa: 3 },
    equipment: false,
  },
  {
    name: "Rogue",
    portugueseName: ["Rogue"],
    image: "/assets/Rogue.jpg",
    abilities: [],
    stats: { movimento: 3, soco: 4, heroismo: 4, coringa: 4 },
    equipment: false,
  },
  {
    name: "She-Hulk",
    portugueseName: ["Mulher-Hulk", "Mulher Hulk"],
    image: "/assets/She-Hulk.jpg",
    abilities: ["extra"],
    stats: { movimento: 5, soco: 6, heroismo: 3, coringa: 3 },
    equipment: false,
  },
  {
    name: "Shuri",
    portugueseName: ["Shuri"],
    image: "/assets/Shuri.jpg",
    abilities: ["tokens", "regenera"],
    stats: { movimento: 2, soco: 2, heroismo: 6, coringa: 6 },
    equipment: false,
  },
  {
    name: "Spectrum",
    portugueseName: ["Espectro"],
    image: "/assets/Spectrum.jpg",
    abilities: ["imunidade", "extra"],
    stats: { movimento: 6, soco: 3, heroismo: 5, coringa: 3 },
    equipment: false,
  },
  {
    name: "Spider-Man",
    portugueseName: ["Homem-Aranha", "Homem Aranha", "Peter Parker"],
    image: "/assets/Spider-Man.jpg",
    abilities: ["tokens", "extra"],
    stats: { movimento: 7, soco: 4, heroismo: 4, coringa: 3 },
    equipment: true,
  },
  {
    name: "Spider-Man 2099",
    portugueseName: ["Homem-Aranha", "Homem Aranha"],
    image: "/assets/Spider-Man_2099.jpg",
    abilities: ["revela", "bam", "extra"],
    stats: { movimento: 5, soco: 5, heroismo: 4, coringa: 4 },
    equipment: false,
  },
  {
    name: "Star-Lord",
    portugueseName: ["Senhor das Estrelas", "Peter Quill"],
    image: "/assets/Star-Lord.jpg",
    abilities: ["tokens"],
    stats: { movimento: 5, soco: 2, heroismo: 5, coringa: 6 },
    equipment: true,
  },
  {
    name: "Storm",
    portugueseName: ["Tempestade", "Ororo"],
    image: "/assets/Storm.jpg",
    abilities: ["teleporte", "distancia", "extra"],
    stats: { movimento: 7, soco: 4, heroismo: 3, coringa: 3 },
    equipment: false,
  },
  {
    name: "Tigra",
    portugueseName: ["Tigresa"],
    image: "/assets/Tigra.jpg",
    abilities: ["imunidade", "extra"],
    stats: { movimento: 7, soco: 5, heroismo: 3, coringa: 3 },
    equipment: false,
  },
  {
    name: "Venom",
    portugueseName: ["Venom"],
    image: "/assets/Venom.jpg",
    abilities: ["regenera"],
    stats: { movimento: 5, soco: 8, heroismo: 2, coringa: 3 },
    equipment: false,
  },
  {
    name: "Wasp",
    portugueseName: ["Vespa"],
    image: "/assets/Wasp.jpg",
    abilities: ["imunidade", "extra", "teleporte"],
    stats: { movimento: 5, soco: 5, heroismo: 3, coringa: 4 },
    equipment: true,
  },
  {
    name: "Winter Soldier",
    portugueseName: ["Bucky", "Soldado Invernal"],
    image: "/assets/Winter_Soldier.jpg",
    abilities: ["extra"],
    stats: { movimento: 3, soco: 9, heroismo: 1, coringa: 3 },
    equipment: false,
  },
  {
    name: "Wolverine",
    portugueseName: ["Logan"],
    image: "/assets/Wolverine.jpg",
    abilities: ["regenera", "extra"],
    stats: { movimento: 4, soco: 5, heroismo: 4, coringa: 4 },
    equipment: false,
  },
  {
    name: "Wonder Man",
    portugueseName: ["Magnum"],
    image: "/assets/Wonder_Man.jpg",
    abilities: ["regenera", "extra", "imunidade"],
    stats: { movimento: 4, soco: 4, heroismo: 1, coringa: 6 },
    equipment: false,
  },
  {
    name: "Yellowjacket",
    portugueseName: ["Jaqueta Amarela"],
    image: "/assets/Yellowjacket.jpg",
    abilities: ["imunidade", "extra"],
    stats: { movimento: 4, soco: 3, heroismo: 4, coringa: 5 },
    equipment: true,
  },
];

// LISTA DE HABILIDADES 
const allAbilities = [
  {
    name: "Todas as Habilidades",
    icon: "/assets/icons/all.png",
    filterName: "all",
  },
  {
    name: "Revela a carta do Grande Plano Mestre",
    icon: "/assets/icons/revela.svg",
    filterName: "revela",
  },
  {
    name: "Cancela o BAM! de um vilão ou capanga",
    icon: "/assets/icons/bam.svg",
    filterName: "bam",
  },
  {
    name: "Acelera ou Desacelera o vilão",
    icon: "/assets/icons/velocidade.svg",
    filterName: "velocidade",
  },
  {
    name: "Regenera vida",
    icon: "/assets/icons/regenera.svg",
    filterName: "regenera",
  },
  {
    name: "Redireciona dano",
    icon: "/assets/icons/redireciona.svg",
    filterName: "redireciona",
  },
  {
    name: "Altera o enredo",
    icon: "/assets/icons/enredo.svg",
    filterName: "enredo",
  },
  {
    name: "Imune a dano",
    icon: "/assets/icons/imune.svg",
    filterName: "imunidade",
  },
  {
    name: "Distribui ou recebe tokens",
    icon: "/assets/icons/tokens.svg",
    filterName: "tokens",
  },
  {
    name: "Ações extras",
    icon: "/assets/icons/extra.svg",
    filterName: "extra",
  },
  {
    name: "Teleporte",
    icon: "/assets/icons/teleporte.svg",
    filterName: "teleporte",
  },
  {
    name: "Ataque à distância",
    icon: "/assets/icons/distancia.svg",
    filterName: "distancia",
  },
  {
    name: "Possui Equipamento",
    icon: "/assets/icons/equipamento.svg",
    filterName: "equipamento",
  },
];

// Opções de ordenação para o menu
const sortOptions = [
  { label: "Nome (A-Z)", value: "name-asc" },
  { label: "Nome (Z-A)", value: "name-desc" },
  { label: "Soco (maior)", value: "soco-desc" },
  { label: "Movimento (maior)", value: "movimento-desc" },
  { label: "Heroísmo (maior)", value: "heroismo-desc" },
  { label: "Coringa (maior)", value: "coringa-desc" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [filterAbility, setFilterAbility] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const navigate = useNavigate();

  const handleSelectAbility = (abilityFilterName) => {
    setFilterAbility(abilityFilterName);
    setShowFilterMenu(false);
  };

  const handleSelectSort = (sortValue) => {
    setSortBy(sortValue);
    setShowSortMenu(false);
  };

  const filteredAndSortedHeroes = heroes
    .filter((hero) => {
      const searchTerm = search.toLowerCase();
      const nameInEnglish = hero.name.toLowerCase();
      const portugueseNameMatches = (hero.portugueseName || []).some((pName) =>
        pName.toLowerCase().includes(searchTerm)
      );
      return nameInEnglish.includes(searchTerm) || portugueseNameMatches;
    })
    .filter((hero) => {
      if (filterAbility === "all") {
        return true;
      }

      if (filterAbility === "equipamento") {
        return hero.equipment;
      }

      const selectedAbility = (filterAbility || "").toLowerCase();
      return hero.abilities.some(
        (ability) => ability.toLowerCase() === selectedAbility
      );
    })
    .sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "name-desc") {
        return b.name.localeCompare(a.name);
      }
      const [attribute, order] = sortBy.split("-");
      if (order === "asc") {
        return a.stats[attribute] - b.stats[attribute];
      }
      if (order === "desc") {
        return b.stats[attribute] - a.stats[attribute];
      }
      return 0;
    });

  return (
    <div className="app">
      <nav className="navbar">
        <h1>HERÓIS</h1>
        <input
          type="text"
          placeholder="Pesquisar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="filter"
          onClick={() => setShowFilterMenu(!showFilterMenu)}
        >
          #
        </button>

        <button
          className="sort-btn"
          onClick={() => setShowSortMenu(!showSortMenu)}
        >
          ↑↓
        </button>

        {showFilterMenu && (
          <FilterMenu
            abilities={allAbilities}
            onSelectAbility={handleSelectAbility}
          />
        )}

        {showSortMenu && (
          <SortMenu options={sortOptions} onSelectSort={handleSelectSort} />
        )}
      </nav>

      <div className="grid">
        {filteredAndSortedHeroes.map((hero, index) => (
          <div
            key={index}
            className="card"
            onClick={() => navigate(`/hero/${hero.name}`)}
          >
            <img src={hero.image} alt={hero.name} />
            <p>{hero.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
