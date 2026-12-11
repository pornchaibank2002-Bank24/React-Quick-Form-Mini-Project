export function findMovieByTitle(movies, title) {
  return movies.find((movie) => movie.title === title);
}

export function createSubmittedSurvey(formData, movies) {
  return {
    name: formData.name.trim(),
    email: formData.email.trim(),
    comment: formData.comment.trim(),
    movie: findMovieByTitle(movies, formData.selectedMovie),
  };
}
