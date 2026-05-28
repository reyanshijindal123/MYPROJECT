export default function ContactPage() {
  return (
    <div>
      <h1>Contact Me</h1>

      <form>
        <div>
          <label>Name</label>
          <br />

          <input
            type="text"
            placeholder="reyanshi"
          />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />

          <input
            type="email"
            placeholder="reyns@gmail.com"
          />
        </div>

        <br />

        <div>
          <label>Message</label>
          <br />

          <textarea
            placeholder="i am currently pursuing mca from poornima university"
          ></textarea>
        </div>

        <br />

        <button type="submit">
          Send
        </button>
      </form>
    </div>
  );
}