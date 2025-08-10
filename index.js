const { program } = require('commander');
const { addDays, format } = require('date-fns');

// se ejecuta con= node index.js -p 7.5 -d 75
program
  .requiredOption('-p, --peso <number>', 'Peso del paquete en libras', parseFloat)
  .requiredOption('-d, --distancia <number>', 'Distancia del envío en kilómetros', parseFloat)
  .parse(process.argv);

const { peso, distancia } = program.opts();

// cálculo-----
const COSTO_BASE = 50.00;
const LIMITE_PESO = 5; // LB----
const RECARGO_PESO = 20.00; // por LB excedente----
const LIMITE_DISTANCIA = 50; // km----
const RECARGO_DISTANCIA = 10.00; // por km adicional----
const DIAS_PROCESAMIENTO = 2;
const DIAS_POR_100KM = 1;

// Cálculos-------
function calcularCostoEnvio(peso, distancia) {
  let recargoPeso = 0;
  if (peso > LIMITE_PESO) {
    recargoPeso = (peso - LIMITE_PESO) * RECARGO_PESO;
  }

  let recargoDistancia = 0;
  if (distancia > LIMITE_DISTANCIA) {
    recargoDistancia = (distancia - LIMITE_DISTANCIA) * RECARGO_DISTANCIA;
  }

  const costoTotal = COSTO_BASE + recargoPeso + recargoDistancia;

  return {
    costoBase: COSTO_BASE,
    recargoPeso,
    recargoDistancia,
    costoTotal
  };
}

function calcularFechaEntrega(distancia) {
  const hoy = new Date();
  const diasTransporte = Math.ceil(distancia / 100) * DIAS_POR_100KM;
  const fechaEntrega = addDays(hoy, DIAS_PROCESAMIENTO + diasTransporte);
  return format(fechaEntrega, 'yyyy-MM-dd');
}

// Resultados-------
const costos = calcularCostoEnvio(peso, distancia);
const fechaEntrega = calcularFechaEntrega(distancia);

console.log(`Costo base: L${costos.costoBase.toFixed(2)}`);
console.log(`Recargo por peso: L${costos.recargoPeso.toFixed(2)}`);
console.log(`Recargo por distancia: L${costos.recargoDistancia.toFixed(2)}`);
console.log(`Costo total: L${costos.costoTotal.toFixed(2)}`);
console.log(`Fecha estimada de entrega: ${fechaEntrega}`);