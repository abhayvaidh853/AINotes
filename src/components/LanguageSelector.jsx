function LanguageSelector({
  language,
  setLanguage,
  length,
  setLength,
}) {
  return (
    <div className="options-container">
      <div className="option-group">
        <label htmlFor="summary-language">Summary language</label>

        <select
          id="summary-language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="Hinglish">Hinglish</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
        </select>
      </div>

      <div className="option-group">
        <label htmlFor="summary-length">Summary length</label>

        <select
          id="summary-length"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        >
          <option value="Short">Short</option>
          <option value="Medium">Medium</option>
          <option value="Detailed">Detailed</option>
        </select>
      </div>
    </div>
  );
}

export default LanguageSelector;