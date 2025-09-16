function updateDimensions() {
  const box = document.getElementById('box');
  const dims = document.getElementById('dimensions');
  const width = box.offsetWidth;
  const height = box.offsetHeight;
  dims.textContent = `${width} x ${height} px`;
}

window.addEventListener('resize', updateDimensions);
document.addEventListener('DOMContentLoaded', updateDimensions);
