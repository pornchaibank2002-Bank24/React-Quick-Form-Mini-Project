import { useState } from "react";

const movies = [
  { title: "Avatar", year: "2009", director: "James Cameron" },
  { title: "Inception", year: "2010", director: "Christopher Nolan" },
  { title: "Interstellar", year: "2014", director: "Christopher Nolan" },
  { title: "The Shawshank Redemption", year: "1994", director: "Frank Darabont" },
  { title: "Pulp Fiction", year: "1994", director: "Quentin Tarantino" },
  { title: "Parasite", year: "2019", director: "Bong Joon-ho" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const clearError = (field) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
    clearError("movie");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName) {
      nextErrors.name = "โปรดใส่ชื่อของคุณ";
    }

    if (!trimmedEmail) {
      nextErrors.email = "โปรดใส่อีเมลของคุณ";
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    if (!selectedOption) {
      nextErrors.movie = "กรุณาเลือกหนังที่คุณชอบ";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const movie = movies.find((item) => item.title === selectedOption);

    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      movie,
      comment: trimmedComment,
    });
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setComment("");
    setSelectedOption("");
    setErrors({});
    setSubmitted(null);
  };

  const inputClass = (hasError) =>
    `w-full rounded-lg border bg-white px-3 py-2.5 text-stone-900 outline-none transition focus:ring-2 ${
      hasError
        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200"
        : "border-stone-300 focus:border-rose-400 focus:ring-rose-200"
    }`;

  return (
    <div className="min-h-screen bg-[#f3efe8] px-4 py-10 text-stone-900 sm:py-14">
      <main className="mx-auto w-full max-w-xl">
        <header className="mb-6">
          <p className="text-sm font-medium tracking-wide text-rose-700">
            Movie Survey
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            สำรวจความชอบภาพยนตร์
          </h1>
          <p className="mt-2 text-stone-600">
            กรอกชื่อและอีเมล เลือกภาพยนตร์ที่ชอบ แล้วเขียนความคิดเห็นได้ถ้าต้องการ
          </p>
        </header>

        {submitted ? (
          <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-emerald-950">
              สรุปแบบสำรวจ
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              ข้อมูลที่คุณส่งถูกบันทึกแล้ว
            </p>
            <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
              <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <dt className="text-sm text-stone-500">ชื่อ</dt>
                <dd className="font-medium">{submitted.name}</dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <dt className="text-sm text-stone-500">อีเมล</dt>
                <dd className="font-medium break-all">{submitted.email}</dd>
              </div>
              <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <dt className="text-sm text-stone-500">ภาพยนตร์ที่เลือก</dt>
                <dd className="font-medium">
                  {submitted.movie.title}
                  <span className="mt-0.5 block text-sm font-normal text-stone-600">
                    ปี {submitted.movie.year} · ผู้กำกับ {submitted.movie.director}
                  </span>
                </dd>
              </div>
              {submitted.comment && (
                <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="text-sm text-stone-500">ความคิดเห็น</dt>
                  <dd className="font-medium whitespace-pre-wrap">
                    {submitted.comment}
                  </dd>
                </div>
              )}
            </dl>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 w-full rounded-lg bg-rose-700 px-4 py-2.5 font-medium text-white transition hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              เริ่มทำแบบสำรวจใหม่
            </button>
          </section>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">
                  ชื่อ <span className="text-rose-600">*</span>
                </span>
                <input
                  type="text"
                  name="name"
                  value={name}
                  autoComplete="name"
                  placeholder="เช่น พรชัย"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass(errors.name)}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-sm text-rose-600">
                    {errors.name}
                  </p>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">
                  อีเมล <span className="text-rose-600">*</span>
                </span>
                <input
                  type="email"
                  name="email"
                  value={email}
                  autoComplete="email"
                  placeholder="name@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass(errors.email)}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearError("email");
                  }}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-sm text-rose-600">
                    {errors.email}
                  </p>
                )}
              </label>

              <fieldset aria-describedby={errors.movie ? "movie-error" : undefined}>
                <legend className="mb-2 text-sm font-medium">
                  ภาพยนตร์ที่ชอบ <span className="text-rose-600">*</span>
                </legend>
                <div
                  className={`rounded-xl bg-[#fde8ee] p-3 ${
                    errors.movie ? "ring-2 ring-rose-400" : ""
                  }`}
                >
                  <div className="flex flex-col">
                    {movies.map((movie) => {
                      const isSelected = selectedOption === movie.title;

                      return (
                        <label
                          key={movie.title}
                          className={`flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 ${
                            isSelected ? "bg-white/70" : "hover:bg-white/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="option"
                            value={movie.title}
                            checked={isSelected}
                            onChange={handleChange}
                            className="mt-1 h-4 w-4 accent-rose-700"
                          />
                          <span className="min-w-0">
                            <span className="block font-medium leading-snug">
                              {movie.title}
                            </span>
                            <span className="mt-0.5 block text-sm text-stone-600">
                              ปี {movie.year} · ผู้กำกับ {movie.director}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                {errors.movie && (
                  <p id="movie-error" className="mt-2 text-sm text-rose-600">
                    {errors.movie}
                  </p>
                )}
              </fieldset>

              <label className="block">
                <span className="mb-1.5 flex items-baseline justify-between gap-3 text-sm font-medium">
                  ความคิดเห็น
                  <span className="text-xs font-normal text-stone-500">ไม่จำเป็น</span>
                </span>
                <textarea
                  name="comment"
                  value={comment}
                  rows={4}
                  placeholder="เล่าว่าทำไมถึงชอบเรื่องนี้"
                  className={inputClass(false)}
                  onChange={(event) => setComment(event.target.value)}
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="w-full rounded-lg bg-rose-700 px-4 py-2.5 font-medium text-white transition hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 sm:flex-1"
              >
                ส่งแบบสำรวจ
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 font-medium text-stone-700 transition hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400 sm:w-auto"
              >
                รีเซ็ต
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}

export default App;
