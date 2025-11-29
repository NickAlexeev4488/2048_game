export function createLogoEl (text, className = '') {
  const element = document.createElement("span");
  element.textContent = text;
  element.className = className;
  return element;
}