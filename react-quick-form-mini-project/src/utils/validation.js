const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name) {
  if (!name.trim()) {
    return "โปรดใส่ชื่อของคุณ";
  }

  return "";
}

export function validateEmail(email) {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return "โปรดใส่อีเมลของคุณ";
  }

  if (!emailPattern.test(trimmedEmail)) {
    return "รูปแบบอีเมลไม่ถูกต้อง";
  }

  return "";
}

export function validateSelectedMovie(selectedMovie) {
  if (!selectedMovie) {
    return "กรุณาเลือกหนังที่คุณชอบ";
  }

  return "";
}

export function collectFieldErrors(fieldErrorMap) {
  return Object.fromEntries(
    Object.entries(fieldErrorMap).filter(([, message]) => message),
  );
}

export function validateSurvey(formData) {
  return collectFieldErrors({
    name: validateName(formData.name),
    email: validateEmail(formData.email),
    selectedMovie: validateSelectedMovie(formData.selectedMovie),
  });
}

export function hasFieldErrors(fieldErrors) {
  return Object.keys(fieldErrors).length > 0;
}
