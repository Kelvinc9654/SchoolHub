export default function FormHeading({
  formStepText,
  formTitle,
  children,
}: {
  formStepText: string;
  formTitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5 items-start">
      <p className="inline-flex py-0.5 px-2.5 border border-(--mute) rounded-full text-[12px] text-(--mute) bg-white">
        {formStepText}
      </p>
      <p className="m-0 text-[32px] font-bold leading-[1.2]">{formTitle}</p>
      {children}
    </div>
  );
}
