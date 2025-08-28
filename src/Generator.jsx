export default function Generator() {
  return (
    <section>
      <h1>Password Generator</h1>
      <div className="result-container">
        <div>
          <p>P4$5W0rD!</p>
        </div>
        <div>
          <img src="/images/icon-copy.svg" alt="Copy code" />
        </div>
      </div>
      <form>
        <div>
          <label htmlFor="charLength">Character Length</label>
          <input
            type="range"
            id="charLength"
            name="charLength"
            min="0"
            max="20"
          ></input>
        </div>
        <div>
          <fieldset>
            <div>
              <input type="checkbox" name="uppercase" id="uppercase" />
              <label htmlFor="uppercase">Include Uppercase Letters</label>
            </div>
            <div>
              <input type="checkbox" name="lowercase" id="lowercase" />
              <label htmlFor="lowercase">Include Lowercase Letters</label>
            </div>
            <div>
              <input type="checkbox" name="numbers" id="numbers" />
              <label htmlFor="numbers">Include Numbers</label>
            </div>
            <div>
              <input type="checkbox" name="symbols" id="symbols" />
              <label htmlFor="symbols">Include Symbols</label>
            </div>
          </fieldset>
        </div>

        <div>
          <h3>Strength</h3>
        </div>
        <div>
          <button>Generate</button>
        </div>
      </form>
    </section>
  );
}
