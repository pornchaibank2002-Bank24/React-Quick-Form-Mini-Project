export function removeFieldError(fieldErrors, fieldName) {
  if (!fieldErrors[fieldName]) {
    return fieldErrors;
  }

  const nextFieldErrors = { ...fieldErrors };
  delete nextFieldErrors[fieldName];
  return nextFieldErrors;
}
