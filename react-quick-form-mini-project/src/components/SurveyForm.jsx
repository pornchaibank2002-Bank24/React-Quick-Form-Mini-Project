import Button from "./Button";
import MovieList from "./MovieList";
import TextField from "./TextField";

export default function SurveyForm({
  movies,
  formData,
  fieldErrors,
  onNameChange,
  onEmailChange,
  onCommentChange,
  onMovieChange,
  onSubmit,
  onReset,
}) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-5">
        <TextField
          id="survey-name"
          label="ชื่อ"
          name="name"
          value={formData.name}
          onChange={onNameChange}
          error={fieldErrors.name}
          placeholder="เช่น พรชัย"
          autoComplete="name"
          required
        />
        <TextField
          id="survey-email"
          label="อีเมล"
          name="email"
          type="email"
          value={formData.email}
          onChange={onEmailChange}
          error={fieldErrors.email}
          placeholder="name@email.com"
          autoComplete="email"
          required
        />
        <MovieList
          movies={movies}
          selectedMovie={formData.selectedMovie}
          onMovieChange={onMovieChange}
          error={fieldErrors.selectedMovie}
        />
        <TextField
          id="survey-comment"
          label="ความคิดเห็น"
          name="comment"
          value={formData.comment}
          onChange={onCommentChange}
          placeholder="เล่าว่าทำไมถึงชอบเรื่องนี้"
          hint="ไม่จำเป็น"
          multiline
        />
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="w-full sm:flex-1">
          ส่งแบบสำรวจ
        </Button>
        <Button variant="secondary" onClick={onReset} className="w-full sm:w-auto">
          รีเซ็ต
        </Button>
      </div>
    </form>
  );
}
