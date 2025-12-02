import { useState } from "react";
import { CustomJumbotron } from "./CustomJumbotron";

/**
 * Calcula el número n de la secuencia de Fibonacci.
 */
const getFibonacci = (n: number): number => {
  if (n === 0 || n === 1) {
    return n;
  }
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return a;
};

export const FibonacciCounter = () => {
  // TODO: Crea un estado llamado `index` para llevar la cuenta de la posición en la secuencia.
   let [index, setIndex] = useState(0); // Temporal

  const handlePrev = () => {
    setIndex(index -= 1);
    
    if (index < 0) {
      setIndex(index = 0);
    }
    // TODO: Implementa la lógica para decrementar el `index`.
    // El valor del índice no puede ser menor que 0.
  };

  const handleNext = () => {
    setIndex(index += 1);
    // TODO: Implementa la lógica para incrementar el `index`.
  };

  const fibonacciNumber = getFibonacci(index);

  return (
    <div className="main-container">
      <CustomJumbotron title="Contador de Serie Fibonacci"/>
      <div className="container">
        <h2 className="title">Contador Fibonacci</h2>
        <p className="number-display">{fibonacciNumber}</p>
        <div className="button-group">
          <button onClick={handlePrev} disabled={index === 0} className="button">
            Anterior
          </button>
          <button onClick={handleNext} className="button">
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};
