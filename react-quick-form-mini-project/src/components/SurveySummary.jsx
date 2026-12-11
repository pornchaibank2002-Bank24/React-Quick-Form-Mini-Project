import Button from "./Button";
import MovieCredit from "./MovieCredit";
import SummaryItem from "./SummaryItem";

export default function SurveySummary({ submittedSurvey, onStartNewSurvey }) {
  return (
    <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-emerald-950">
        สรุปแบบสำรวจ
      </h2>
      <p className="mt-1 text-sm text-stone-600">ข้อมูลที่คุณส่งถูกบันทึกแล้ว</p>
      <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
        <SummaryItem label="ชื่อ">{submittedSurvey.name}</SummaryItem>
        <SummaryItem label="อีเมล" valueClassName="font-medium break-all">
          {submittedSurvey.email}
        </SummaryItem>
        <SummaryItem label="ภาพยนตร์ที่เลือก">
          {submittedSurvey.movie.title}
          <span className="mt-0.5 block text-sm font-normal text-stone-600">
            <MovieCredit movie={submittedSurvey.movie} />
          </span>
        </SummaryItem>
        {submittedSurvey.comment && (
          <SummaryItem
            label="ความคิดเห็น"
            valueClassName="font-medium whitespace-pre-wrap"
          >
            {submittedSurvey.comment}
          </SummaryItem>
        )}
      </dl>
      <Button onClick={onStartNewSurvey} className="mt-6 w-full">
        เริ่มทำแบบสำรวจใหม่
      </Button>
    </section>
  );
}
