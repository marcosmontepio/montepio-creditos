// ESC: escopo inicial conservador para a sede indicada no site (DF).
// Amplie somente após confirmar a sede registrada e municípios limítrofes.
export const ESC_PROFILES = ['MEI', 'Microempresa', 'Empresa de pequeno porte'];
export const ESC_AREAS = ['Distrito Federal'];
export function normalizeCnpj(value) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9.\-/\s]+$/.test(value)) return '';
  return value.toUpperCase().replace(/[.\-/\s]/g, '');
}
export function validCnpj(document) {
  if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(document) || /^([0-9])\1+$/.test(document)) return false;
  const nums = [...document].map(c => c.charCodeAt(0) - 48);
  const check = (weights, index) => {
    const r = weights.reduce((sum, weight, i) => sum + weight * nums[i], 0) % 11;
    return (r < 2 ? 0 : 11 - r) === nums[index];
  };
  return check([5,4,3,2,9,8,7,6,5,4,3,2],12) && check([6,5,4,3,2,9,8,7,6,5,4,3,2],13);
}
