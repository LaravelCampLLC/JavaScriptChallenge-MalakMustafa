export function getUserInput(inputId) {
  const inputElement = document.getElementById(inputId);
  return inputElement ? inputElement.value : null;
}
