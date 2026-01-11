import React from "react";
import { render, screen, fireEvent, within, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";


// ListaPokemon.test.tsx
jest.mock("axios", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));



// Importante: usar require para coger el mock sin depender del axios real
const axios = require("axios").default as { get: jest.Mock };



import ListaPokemon from "./ListaPokemon";


/** =========================
 *  Calificador (TU FORMATO)
 *  ========================= */
const puntuaciones = {
  entregar: 2.5,
  estructura: 2.5,
  cargaInicial: 2.5,
  paginacion: 1.5,
  tarjetaDetalle: 1.0,
};

let nota = 0;
function addScore(p: number, etq: string) {
  nota = Math.min(10, +(nota + p).toFixed(2));
  console.log(`[OK] ${etq} +${p} | Parcial: ${nota}`);
}

/** =========================
 *  Builders de datos mock
 *  ========================= */
type ListResponse = {
  count: number;
  next: string;
  previous: string | null;
  results: { name: string; url: string }[];
};

function buildList(offset: number): ListResponse {
  return {
    count: 1118,
    next: `https://pokeapi.co/api/v2/pokemon?offset=${offset + 20}&limit=20`,
    previous: offset === 0 ? null : `https://pokeapi.co/api/v2/pokemon?offset=${offset - 20}&limit=20`,
    results: Array.from({ length: 20 }).map((_, i) => ({
      name: `poke-${offset}-${i}`,
      url: `https://pokeapi.co/api/v2/pokemon/${offset}-${i}/`,
    })),
  };
}

function buildPokemonDetail(name: string) {
  return {
    id: 1,
    name,
    height: 7,
    weight: 69,
    sprites: { front_default: `https://img.test/${name}.png` },
  };
}

function mockListaYDetalles(offset: number) {
  axios.get.mockResolvedValueOnce({ data: buildList(offset) });
  for (let i = 0; i < 20; i++) {
    axios.get.mockResolvedValueOnce({ data: buildPokemonDetail(`poke-${offset}-${i}`) });
  }
}

describe("ListaPokemon (calificador)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    nota = 0;
  });

  test("1) Entregar +" + puntuaciones.entregar, () => {
    addScore(puntuaciones.entregar, "Entregar");
    expect(true).toBe(true);
  });

  test("2) Estructura HTML +" + puntuaciones.estructura, async () => {
    mockListaYDetalles(40);

    render(<ListaPokemon />);

    expect(screen.getByTestId("pokemon-page")).toBeInTheDocument();
    expect(screen.getByTestId("pokemon-title")).toBeInTheDocument();
    expect(screen.getByTestId("pokemon-controls")).toBeInTheDocument();
    expect(screen.getByTestId("pokemon-prev-button")).toBeInTheDocument();
    expect(screen.getByTestId("pokemon-next-button")).toBeInTheDocument();
    expect(screen.getByTestId("pokemon-list")).toBeInTheDocument();

    // useState -> valor en nodo propio
    expect(screen.getByTestId("pokemon-offset-value")).toHaveTextContent("40");

    addScore(puntuaciones.estructura, "Estructura HTML");
  });

  test("3) Carga inicial lista (offset=40) +" + puntuaciones.cargaInicial, async () => {
    mockListaYDetalles(40);

    render(<ListaPokemon />);

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/pokemon?limit=20&offset=40");
    });

    await screen.findByTestId("pokemon-card-19");

    const list = screen.getByTestId("pokemon-list");
    for (let i = 0; i < 20; i++) {
      expect(within(list).getByTestId(`pokemon-card-${i}`)).toBeInTheDocument();
    }

    addScore(puntuaciones.cargaInicial, "Carga inicial lista");
  });

  test("4) Paginación next/prev +" + puntuaciones.paginacion, async () => {
    mockListaYDetalles(40); // mount
    mockListaYDetalles(60); // next
    mockListaYDetalles(40); // prev

    render(<ListaPokemon />);

    await screen.findByTestId("pokemon-card-0");

    fireEvent.click(screen.getByTestId("pokemon-next-button"));
    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/pokemon?limit=20&offset=60");
    });
    await waitFor(() => {
      expect(screen.getByTestId("pokemon-offset-value")).toHaveTextContent("60");
    });

    fireEvent.click(screen.getByTestId("pokemon-prev-button"));
    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith("https://pokeapi.co/api/v2/pokemon?limit=20&offset=40");
    });
    await waitFor(() => {
      expect(screen.getByTestId("pokemon-offset-value")).toHaveTextContent("40");
    });

    addScore(puntuaciones.paginacion, "Paginación next/prev");
  });

test("5) Tarjeta: nombre/altura/peso/imagen +" + puntuaciones.tarjetaDetalle, async () => {
  mockListaYDetalles(40);

  render(<ListaPokemon />);

  // Esperar a que el detalle ya haya actualizado el estado de la tarjeta 0
  await waitFor(() => {
    expect(screen.getByTestId("pokemon-card-name-0")).toHaveTextContent("poke-40-0");
    expect(screen.getByTestId("pokemon-card-height-0")).toHaveTextContent("7");
    expect(screen.getByTestId("pokemon-card-weight-0")).toHaveTextContent("69");

    const img = screen.getByTestId("pokemon-card-image-0") as HTMLImageElement;
    expect(img.src).toBe("https://img.test/poke-40-0.png");
  });

  addScore(puntuaciones.tarjetaDetalle, "Tarjeta detalle");
});

});
