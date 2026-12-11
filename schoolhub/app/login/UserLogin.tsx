import FormHeading from "./FormHeading";

function InputField({ inputType }: { inputType: string }) {
  const type = inputType.toLowerCase();
  const placeholder = type === "email" ? "name@school.org" : "Password";

  return (
    <div className="flex flex-col gap-1.5 text-sm font-semibold">
      <label htmlFor={type}>{inputType}</label>
      <input
        type={type}
        id={type}
        placeholder={placeholder}
        name={type}
        className="h-11 border-[1.5] border-(--border-color) rounded-md py-0 px-3 text-(--ink) font-normal"
      />
    </div>
  );
}

export default function UserLogin() {
  return (
    <div className="flex flex-col min-h-screen justify-center gap-6 w-full max-w-xl mx-auto px-4 sm:px-6">
      <FormHeading formStepText="Step 2 of 2" formTitle="Sign in">
        <p className="m-0 text-(--mute) leading-normal">
          Signed in to <b className="text-black">"selected school"</b>. Use the
          email your school game you.
        </p>
      </FormHeading>

      <form className="border-[1.5] border-(--border-color) rounded-lg p-6 flex flex-col gap-4.5 bg-white">
        <InputField inputType="Email" />
        <InputField inputType="Password" />

        <div className="flex justify-between items-center gap-2">
          <a
            href=""
            className="text-sm font-semibold text-(--accent) hover:text-purple-800 underline"
          >
            Forgot password?
          </a>
        </div>

        <button
          className="inline-flex items-center justify-center border-[1.5] border-(--accent) rounded-md 
          py-0 px-4 bg-(--accent) text-white font-semibold text-[15px] min-h-11"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
