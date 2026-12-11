import { test } from 'node:test';
import assert from 'node:assert/strict';
import { datos } from '../js/datos.js';

test('un pago guarda el mes al que pertenece la ganancia', async () => {
  const d = datos;
  if (typeof d.borrarTodo === 'function') await d.borrarTodo();
  const c = await d.agregarCliente({ nombre: 'Cliente prueba mes' });
  const p = await d.crearPrestamo({ clienteId: c.id, fecha: '2026-06-02', capital: 1000000, tasa: 20, modalidad: 'interes_mensual', medio: 'efectivo' });
  const g = await d.registrarPago({ prestamoId: p.id, fecha: '2026-12-02', monto: 200000, interes: 200000, capital: 0, medio: 'efectivo', mesGanancia: '2026-11' });
  assert.equal(g.mesGanancia, '2026-11');
  assert.equal(g.fecha, '2026-12-02');
  const malo = await d.registrarPago({ prestamoId: p.id, fecha: '2026-12-03', monto: 1000, interes: 1000, capital: 0, medio: 'efectivo', mesGanancia: '2026-13' });
  assert.equal(malo.mesGanancia, undefined);
});
