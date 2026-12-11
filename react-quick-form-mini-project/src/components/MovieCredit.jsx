export default function MovieCredit({ movie }) {
  return (
    <>
      ปี {movie.year} · ผู้กำกับ {movie.director}
    </>
  );
}
