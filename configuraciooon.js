const niveles = [
  ["1s²"],
  ["2s²", "2p⁶"],
  ["3s²", "3p⁶", "3d¹⁰"],
  ["4s²", "4p⁶", "4d¹⁰", "4f¹⁴"],
  ["5s²", "5p⁶", "5d¹⁰", "5f¹⁴"],
  ["6s²", "6p⁶", "6d¹⁰", "6f¹⁴"]
];

niveles.forEach(fila => {
  console.log(fila.join(""));
});