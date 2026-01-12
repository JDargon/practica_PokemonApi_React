import axios from 'axios';
import React, { useEffect, useState } from 'react'

interface ObjetoRespuestaLista {
  count: number;
  next: string;
  previous: string;
  results: Result[];
}

interface Result {
  name: string;
  url: string;
}

/////////////////////////////////////////

interface PokemonData {
  abilities: Ability2[];
  base_experience: number;
  cries: Cries;
  forms: Ability[];
  game_indices: Gameindex[];
  height: number;
  held_items: Helditem[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: Move[];
  name: string;
  order: number;
  past_abilities: Pastability[];
  past_types: any[];
  species: Ability;
  sprites: Sprites;
  stats: Stat[];
  types: Type[];
  weight: number;
}

interface Type {
  slot: number;
  type: Ability;
}

interface Stat {
  base_stat: number;
  effort: number;
  stat: Ability;
}

interface Sprites {
  back_default: string;
  back_female: null;
  back_shiny: string;
  back_shiny_female: null;
  front_default: string;
  front_female: null;
  front_shiny: string;
  front_shiny_female: null;
  other: Other;
  versions: Versions;
}

interface Versions {
  'generation-i': Generationi;
  'generation-ii': Generationii;
  'generation-iii': Generationiii;
  'generation-iv': Generationiv;
  'generation-ix': Generationix;
  'generation-v': Generationv;
  'generation-vi': Generationvi;
  'generation-vii': Generationvii;
  'generation-viii': Generationviii;
}

interface Generationviii {
  'brilliant-diamond-shining-pearl': Dreamworld;
  icons: Dreamworld;
}

interface Generationvii {
  icons: Dreamworld;
  'ultra-sun-ultra-moon': Home;
}

interface Generationvi {
  'omegaruby-alphasapphire': Home;
  'x-y': Home;
}

interface Generationv {
  'black-white': Blackwhite;
}

interface Blackwhite {
  animated: Showdown;
  back_default: string;
  back_female: null;
  back_shiny: string;
  back_shiny_female: null;
  front_default: string;
  front_female: null;
  front_shiny: string;
  front_shiny_female: null;
}

interface Generationix {
  'scarlet-violet': Scarletviolet;
}

interface Scarletviolet {
  front_default: null;
  front_female: null;
}

interface Generationiv {
  'diamond-pearl': Showdown;
  'heartgold-soulsilver': Showdown;
  platinum: Showdown;
}

interface Generationiii {
  emerald: Officialartwork;
  'firered-leafgreen': Fireredleafgreen;
  'ruby-sapphire': Fireredleafgreen;
}

interface Fireredleafgreen {
  back_default: string;
  back_shiny: string;
  front_default: string;
  front_shiny: string;
}

interface Generationii {
  crystal: Crystal;
  gold: Gold;
  silver: Gold;
}

interface Gold {
  back_default: string;
  back_shiny: string;
  front_default: string;
  front_shiny: string;
  front_transparent: string;
}

interface Crystal {
  back_default: string;
  back_shiny: string;
  back_shiny_transparent: string;
  back_transparent: string;
  front_default: string;
  front_shiny: string;
  front_shiny_transparent: string;
  front_transparent: string;
}

interface Generationi {
  'red-blue': Redblue;
  yellow: Redblue;
}

interface Redblue {
  back_default: string;
  back_gray: string;
  back_transparent: string;
  front_default: string;
  front_gray: string;
  front_transparent: string;
}

interface Other {
  dream_world: Dreamworld;
  home: Home;
  'official-artwork': Officialartwork;
  showdown: Showdown;
}

interface Showdown {
  back_default: string;
  back_female: null;
  back_shiny: string;
  back_shiny_female: null;
  front_default: string;
  front_female: null;
  front_shiny: string;
  front_shiny_female: null;
}

interface Officialartwork {
  front_default: string;
  front_shiny: string;
}

interface Home {
  front_default: string;
  front_female: null;
  front_shiny: string;
  front_shiny_female: null;
}

interface Dreamworld {
  front_default: string;
  front_female: null;
}

interface Pastability {
  abilities: Ability3[];
  generation: Ability;
}

interface Ability3 {
  ability: null;
  is_hidden: boolean;
  slot: number;
}

interface Move {
  move: Ability;
  version_group_details: Versiongroupdetail[];
}

interface Versiongroupdetail {
  level_learned_at: number;
  move_learn_method: Ability;
  order: null | null | number | number;
  version_group: Ability;
}

interface Helditem {
  item: Ability;
  version_details: Versiondetail[];
}

interface Versiondetail {
  rarity: number;
  version: Ability;
}

interface Gameindex {
  game_index: number;
  version: Ability;
}

interface Cries {
  latest: string;
  legacy: string;
}

interface Ability2 {
  ability: Ability;
  is_hidden: boolean;
  slot: number;
}

interface Ability {
  name: string;
  url: string;
}

/////////////////////////////////////////

type Props = {}

const ListaPokemon = (props: Props) => {

  //let offset = 0
  const [offset, setoffset] = useState(20);
  const urlBase = "https://pokeapi.co/api/v2/pokemon?limit=20&offset=";
  const [listadoPoke, setlistadoPoke] = useState<Result[]>([]);


  async function getListaPokemon(uri: string) {
    const respuesta = await axios.get(uri);
    const objetoRespuesta: ObjetoRespuestaLista = respuesta.data;
    let arrayResults: Result[] = objetoRespuesta.results as Result[];
    setlistadoPoke(arrayResults);
  }

  useEffect(() => {
    getListaPokemon(urlBase+offset);
  }, [])

  function avanzar (){
    let newOffset = offset+20;
    setoffset(newOffset)
    getListaPokemon(urlBase+newOffset)
  }

  function retroceder (){
    let newOffset = offset-20;
    if(offset<0)
      return;
    setoffset(newOffset)
    getListaPokemon(urlBase+newOffset)
  }

  return (
    <div>
      
      <button onClick={avanzar}>Next</button>
      <button onClick={retroceder}>Previous</button>
    
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr" }}>
        {
          listadoPoke.map(result =>
            <PokemonComponent url={result.url} />)
        }
      </div>
    </div>
  )
}

export default ListaPokemon

/////////////////////////////////////////

type PropsPokemonComponent = {
  url: string;
}

function PokemonComponent(props: PropsPokemonComponent) {

  const [pokemonData, setPokemonData] = useState<PokemonData>({} as PokemonData);

  async function getPokemonData(uri: string) {
    const respuesta = await axios.get(uri);
    let dataRecibidaPokemon = respuesta.data as PokemonData;
    setPokemonData(dataRecibidaPokemon);
  }

  useEffect(() => {
    getPokemonData(props.url)
  }, [props.url])

  return (
    <div style={{ border: "2px solid gray", width: "200px", height: "200px" }}>
      {JSON.stringify(pokemonData.name)}
      <img src={pokemonData.sprites?.front_default} style={{ width: "100px" }} />
    </div>
  )
}

