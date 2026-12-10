import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PUNTUABLES } from "@/test/logistica";
import { PreguntaCard } from "./PreguntaCard";

afterEach(cleanup);

const texto = PUNTUABLES.find((q) => q.m === "t" && !q.obs)!;
const imagen = PUNTUABLES.find((q) => q.m === "i")!;

describe("PreguntaCard", () => {
  it("muestra el enunciado y cuatro alternativas, y avisa la elegida", () => {
    const onElegir = vi.fn();
    render(<PreguntaCard q={texto} elegida={null} onElegir={onElegir} revelar />);
    const opciones = screen.getAllByRole("radio");
    expect(opciones).toHaveLength(4);
    fireEvent.click(opciones[2]!);
    expect(onElegir).toHaveBeenCalledWith(2);
  });

  it("en práctica corrige al instante y marca la correcta", () => {
    const equivocada = (texto.c + 1) % 4;
    render(<PreguntaCard q={texto} elegida={equivocada} onElegir={() => {}} revelar />);
    expect(screen.getByText(/Incorrecto\. La respuesta es la/)).toBeTruthy();
    expect(screen.getAllByRole("radio").every((r) => (r as HTMLButtonElement).disabled)).toBe(true);
  });

  it("felicita al acertar", () => {
    render(<PreguntaCard q={texto} elegida={texto.c} onElegir={() => {}} revelar xp={10} />);
    expect(screen.getByText("¡Correcto!")).toBeTruthy();
    expect(screen.getByText("+10 XP")).toBeTruthy();
  });

  it("en ensayo no revela nada aunque ya haya respuesta", () => {
    render(<PreguntaCard q={texto} elegida={texto.c} onElegir={() => {}} revelar={false} />);
    expect(screen.queryByText("¡Correcto!")).toBeNull();
    expect(screen.queryByText(/Incorrecto/)).toBeNull();
    expect(screen.getAllByRole("radio").some((r) => !(r as HTMLButtonElement).disabled)).toBe(true);
  });

  it("distingue una pregunta sin responder en la revisión", () => {
    render(<PreguntaCard q={texto} elegida={-1} onElegir={() => {}} revelar />);
    expect(screen.getByText(/Sin responder\. La respuesta es la/)).toBeTruthy();
  });

  it("las preguntas de imagen muestran la imagen y solo letras", () => {
    render(<PreguntaCard q={imagen} elegida={null} onElegir={() => {}} revelar />);
    expect(screen.getAllByRole("img").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("radio").map((r) => r.textContent)).toEqual(["A", "B", "C", "D"]);
  });

  it("una pregunta de texto no ofrece la imagen original con las alternativas", () => {
    render(<PreguntaCard q={texto} elegida={null} onElegir={() => {}} revelar />);
    expect(screen.queryByText("Ver imagen original")).toBeNull();
    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });

  it("en las preguntas con figura el texto va aparte y la imagen solo trae la figura", () => {
    const conFigura = PUNTUABLES.find((q) => q.m === "h" && q.pre)!;
    render(<PreguntaCard q={conFigura} elegida={null} onElegir={() => {}} revelar />);
    expect(screen.getByText(conFigura.pre!)).toBeTruthy();
    expect(screen.getAllByRole("img")).toHaveLength(conFigura.ie!.length);
    expect(screen.queryByText("Ver imagen original")).toBeNull();
  });
});
