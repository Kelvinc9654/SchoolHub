function SchoolCard({ name, location }: { name: string; location: string }) {
  return (
    <div>
      <div>
        <div>
          <img />
        </div>

        <div>
          <p>{name}</p>
          <p>{location}</p>
        </div>
      </div>

      <button>Select</button>
    </div>
  );
}

export default function SchoolLogin() {
  return (
    <div>
      <p>Step 1 of 2</p>
      <p>Choose your school</p>
      <p>Pick the school you belong to. You will sign in on the next screen</p>

      <div>
        <label>Find your school</label>
        <input />

        <p>SCHOOLS ON SCHOOLHUB</p>
        <div>
          <SchoolCard name="Example School" location="some address" />
          <SchoolCard name="Example School" location="random address" />
        </div>
      </div>
    </div>
  );
}
