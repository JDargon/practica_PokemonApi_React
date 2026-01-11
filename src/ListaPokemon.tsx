
type Props = {};

export default function ListaPokemon (props: Props) {
  return (
    <div data-testid="pokemon-page">
      <h1 data-testid="pokemon-title">Lista Pokemon</h1>

      <div data-testid="pokemon-controls">
        <button data-testid="pokemon-prev-button">prev</button>
        <button data-testid="pokemon-next-button">next</button>
      </div>

      <div data-testid="pokemon-offsetcontainer">
        <span data-testid="pokemon-offsetvalue">40</span>
      </div>

      <div data-testid="pokemon-list">
        {/* aquí irá la lista de tarjetas */}
      </div>
    </div>
  );
}

