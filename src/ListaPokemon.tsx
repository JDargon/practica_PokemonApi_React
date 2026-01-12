import { useEffect, useState } from "react";
import axios from "axios";

interface RootObject {
  count: number;
  next: string;
  previous: string;
  results: Result[];
}

interface Result {
  name: string;
  url: string;
}

type Props = {};

export default function ListaPokemon(props: Props) {

  const [offset, setOffset] = useState<number>(40);
  const [listaRespuesta, setListaRespuesta] = useState<Result[]>([]);

  useEffect(() => {
    async function pedirLista() {
      const respuesta = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=20&offset=40");
      setListaRespuesta(respuesta.data.results)
    }

    pedirLista();
  }, [])


  return (
    <div data-testid="pokemon-page">
      <h1 data-testid="pokemon-title">Lista Pokemon</h1>

      <div data-testid="pokemon-controls">
        <button data-testid="pokemon-prev-button">prev</button>
        <button data-testid="pokemon-next-button">next</button>
      </div>

      <div data-testid="pokemon-offsetcontainer">
        <span data-testid="pokemon-offsetvalue">{offset}</span>
      </div>

      <div data-testid="pokemon-list">
        <ul>
          {listaRespuesta.map((value, index) => <li key={index}>{value.name}</li>)}
        </ul>
      </div>
    </div>
  );
}


