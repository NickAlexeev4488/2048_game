export function createDivEl (className, text = '') {
  const element = document.createElement("div");
  element.textContent = text;
  if (Array.isArray(className)){
    className.forEach(classEl => {
      element.classList.add(classEl);
    })
  }
  else{
    element.className = className;
  }
  return element;
}