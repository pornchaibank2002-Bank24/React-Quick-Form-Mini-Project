import SurveyForm from "./SurveyForm";
import SurveyHeader from "./SurveyHeader";
import SurveySummary from "./SurveySummary";

export default function SurveyPage({
  movies,
  formData,
  fieldErrors,
  submittedSurvey,
  onNameChange,
  onEmailChange,
  onCommentChange,
  onMovieChange,
  onSubmit,
  onResetSurvey,
}) {
  return (
    <div className="min-h-screen bg-[#f3efe8] px-4 py-10 text-stone-900 sm:py-14">
      <main className="mx-auto w-full max-w-xl">
        <SurveyHeader />
        {submittedSurvey ? (
          <SurveySummary
            submittedSurvey={submittedSurvey}
            onStartNewSurvey={onResetSurvey}
          />
        ) : (
          <SurveyForm
            movies={movies}
            formData={formData}
            fieldErrors={fieldErrors}
            onNameChange={onNameChange}
            onEmailChange={onEmailChange}
            onCommentChange={onCommentChange}
            onMovieChange={onMovieChange}
            onSubmit={onSubmit}
            onReset={onResetSurvey}
          />
        )}
      </main>
    </div>
  );
}
