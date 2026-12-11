import { useState } from "react";
import SurveyPage from "./components/SurveyPage";
import { initialFormData } from "./constants/initialFormData";
import { movies } from "./constants/movies";
import { removeFieldError } from "./utils/fieldErrors";
import { createSubmittedSurvey } from "./utils/survey";
import { hasFieldErrors, validateSurvey } from "./utils/validation";

export default function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submittedSurvey, setSubmittedSurvey] = useState(null);

  function replaceFormField(fieldName, value) {
    setFormData((currentFormData) => ({
      ...currentFormData,
      [fieldName]: value,
    }));
  }

  function dismissFieldError(fieldName) {
    setFieldErrors((currentErrors) => removeFieldError(currentErrors, fieldName));
  }

  function handleNameChange(event) {
    replaceFormField("name", event.target.value);
    dismissFieldError("name");
  }

  function handleEmailChange(event) {
    replaceFormField("email", event.target.value);
    dismissFieldError("email");
  }

  function handleCommentChange(event) {
    replaceFormField("comment", event.target.value);
    dismissFieldError("comment");
  }

  function handleMovieChange(event) {
    replaceFormField("selectedMovie", event.target.value);
    dismissFieldError("selectedMovie");
  }

  function showFieldErrors(nextFieldErrors) {
    setFieldErrors(nextFieldErrors);
  }

  function recordSubmittedSurvey(currentFormData) {
    setSubmittedSurvey(createSubmittedSurvey(currentFormData, movies));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextFieldErrors = validateSurvey(formData);
    showFieldErrors(nextFieldErrors);

    if (hasFieldErrors(nextFieldErrors)) {
      return;
    }

    recordSubmittedSurvey(formData);
  }

  function clearFormData() {
    setFormData(initialFormData);
  }

  function clearFieldErrors() {
    setFieldErrors({});
  }

  function clearSubmittedSurvey() {
    setSubmittedSurvey(null);
  }

  function handleResetSurvey() {
    clearFormData();
    clearFieldErrors();
    clearSubmittedSurvey();
  }

  return (
    <SurveyPage
      movies={movies}
      formData={formData}
      fieldErrors={fieldErrors}
      submittedSurvey={submittedSurvey}
      onNameChange={handleNameChange}
      onEmailChange={handleEmailChange}
      onCommentChange={handleCommentChange}
      onMovieChange={handleMovieChange}
      onSubmit={handleSubmit}
      onResetSurvey={handleResetSurvey}
    />
  );
}
