import Icon from '../components/Icon';

export function DemoTitle({ icon, title, children }) {
  return (
    <div className="mini-title">
      <strong>
        <Icon name={icon} />
        {title}
      </strong>
      {children}
    </div>
  );
}

export function Options({ label, variant, choices, selected, onSelect }) {
  return (
    <div role="group" aria-label={label} className={'switch ' + variant}>
      {choices.map((choice, i) => (
        <button key={choice} aria-pressed={selected === i} onClick={() => onSelect(i)}>
          {choice}
        </button>
      ))}
    </div>
  );
}
