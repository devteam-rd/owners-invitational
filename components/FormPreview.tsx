import { logos } from "@/content/brand";
import { attendeeForm, type FormQuestion } from "@/content/hospitality";
import { BulletList } from "./BulletList";
import { LogoImage } from "./LogoImage";

function WrittenLines() {
  return (
    <div className="mt-4 space-y-4" aria-hidden="true">
      <div className="border-b border-ink/15" />
      <div className="border-b border-ink/15" />
      <div className="border-b border-ink/15" />
      <div className="border-b border-ink/15" />
    </div>
  );
}

function QuestionBody({ question }: { question: FormQuestion }) {
  if (question.kind === "written") {
    return <WrittenLines />;
  }

  return (
    <div className="mt-4">
      <BulletList items={question.options} columns />
    </div>
  );
}

export function FormPreview() {
  return (
    <div className="border border-forest bg-cream p-1.5 md:p-2">
      <div className="border border-gold bg-paper">
        <div className="flex items-center gap-4 border-b border-gold bg-cream px-5 py-5 md:px-8">
          <LogoImage
            src={logos.markOnCream}
            alt=""
            width={106}
            height={80}
            className="h-10 w-auto"
          />
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal-ink">
              For confirmed attendees
            </p>
            <h2
              id="attendee-form-title"
              className="mt-1 font-display text-3xl leading-none text-ink md:text-4xl"
            >
              {attendeeForm.title}
            </h2>
          </div>
        </div>
        <div className="px-5 py-6 md:px-8 md:py-8">
          <p className="max-w-2xl text-base leading-relaxed text-ink">
            {attendeeForm.intro}
          </p>
          <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {attendeeForm.previewNote}
          </p>
          <ul className="mt-8">
            {attendeeForm.questions.map((question, index) => (
              <li
                key={question.id}
                className={
                  index === 0 ? "" : "mt-8 border-t border-line pt-8"
                }
              >
                <p className="max-w-2xl text-lg leading-snug text-ink">
                  {question.prompt}
                </p>
                <QuestionBody question={question} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
