export function Button (text, className = '', onClick = null, active = true) {
  const button = document.createElement("button");
  button.textContent = text;
  button.className = `btn ${className}`;
  if (onClick) button.addEventListener("click", onClick);
  if (!active) button.disabled = true;
  return button;
}