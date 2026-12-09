import FormHeading from "./FormHeading";

export default function UserLogin() {
  return (
    <div>
      <FormHeading formStepText="Step 2 of 2" formTitle="Sign in">
        <p className="m-0 color-(--mute) leading-normal">
          Signed in to <b>"selected school"</b>. Use the email your school game
          you
        </p>
      </FormHeading>

      <form>
        <label>Email</label>
        <input />

        <label>Password</label>
        <input />

        <div>
          <button>Keep me signed in</button>
          <p>Forgot password?</p>
        </div>

        <button>Sign in</button>
      </form>
    </div>
  );
}
