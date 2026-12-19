import type { Language } from "../data/languages";

interface LanguageCardProps {
  language: Language;
  selected: boolean;
  onSelect: (languageName: string) => void;
}

function LanguageCard({ language, selected, onSelect }: LanguageCardProps) {
  return (
    <button
      className={`language-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(language.name)}
      type="button"
    >
      <span className="language-flag">{language.country}</span>

      <span className="language-info">
        <strong>{language.name}</strong>
        <small>{language.learners}</small>
      </span>

      <span className="language-level">{language.level}</span>

      <span className="language-arrow">↗</span>
    </button>
  );
}

export default LanguageCard;
