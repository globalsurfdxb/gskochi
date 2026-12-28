const steps = [
  { title: "We read your CV", text: "A real person from HR goes through it." },
  {
    title: "We give you a call",
    text: "Just a chat about what you’ve done and what you’re looking for. Ask us anything too.",
  },
  {
    title: "You meet the team",
    text: "You talk to the people you’d be working with, so both sides know what to expect.",
  },
  { title: "You join us", text: "If it feels right, we make an offer and agree a start date." },
];

export function HiringSteps() {
  return (
    <div className="panel panel-blue flex flex-col gap-8 max-[961px]:order-1">
      <h2>What happens next</h2>
      <ol className="grid gap-5">
        {steps.map(({ title, text }) => (
          <li key={title} className="border-t border-[#ffffff8c] pt-[18px]">
            <h3>{title}</h3>
            <p className="mt-1.5">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
