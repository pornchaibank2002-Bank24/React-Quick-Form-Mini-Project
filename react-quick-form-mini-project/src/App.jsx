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

    if (!trimmedName) {
      nextErrors.name = "กรุณากรอกชื่อ";
    }

    if (!trimmedEmail) {
      nextErrors.email = "กรุณากรอกอีเมล";
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    if (!selectedOption) {
      nextErrors.movie = "กรุณาเลือกภาพยนตร์ที่ชอบ";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null);
      return;
    }

    const movie = movies.find((item) => item.title === selectedOption);

    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      movie,
    });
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
            กรอกชื่อและอีเมล แล้วเลือกภาพยนตร์ที่ชอบได้หนึ่งเรื่อง
          </p>
        </header>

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
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-rose-700 px-4 py-2.5 font-medium text-white transition hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            ส่งแบบสำรวจ
          </button>
        </form>

        {submitted && (
          <section className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <h2 className="text-lg font-semibold text-emerald-950">
              บันทึกคำตอบแล้ว
            </h2>
            <dl className="mt-3 space-y-2 text-sm text-emerald-950">
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-emerald-800">ชื่อ</dt>
                <dd className="font-medium">{submitted.name}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-emerald-800">อีเมล</dt>
                <dd className="font-medium break-all">{submitted.email}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-24 shrink-0 text-emerald-800">ภาพยนตร์</dt>
                <dd className="font-medium">
                  {submitted.movie.title} ({submitted.movie.year}) ·{" "}
                  {submitted.movie.director}
                </dd>
              </div>
            </dl>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
