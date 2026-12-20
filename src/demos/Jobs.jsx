import { useRef, useState } from 'react';
import Icon from '../components/Icon';
import { DemoTitle, Options } from './Controls';

const jobs = [
  { title: 'React Developer', city: 'Ahmedabad' },
  { title: 'Backend Engineer', city: 'Pune' },
  { title: 'AI Developer', city: 'Remote' },
];
const locations = ['All', ...new Set(jobs.map((job) => job.city))];

export default function Jobs() {
  const [saved, setSaved] = useState([]);
  const [filter, setFilter] = useState(0);
  const [shortlist, setShortlist] = useState(false);
  const viewButton = useRef(null);
  const results = jobs.filter((job) =>
    shortlist ? saved.includes(job.title) : filter === 0 || job.city === locations[filter],
  );

  function toggle(title, keyboard) {
    setSaved((list) =>
      list.includes(title) ? list.filter((item) => item !== title) : [...list, title],
    );
    if (shortlist && keyboard) viewButton.current.focus({ preventScroll: true });
  }

  return (
    <>
      <DemoTitle title="Sample jobs" icon="case">
        <button
          ref={viewButton}
          className="saved"
          aria-pressed={shortlist}
          onClick={() => {
            setShortlist(!shortlist);
            setFilter(0);
          }}
        >
          {shortlist ? 'All jobs' : 'Saved (' + saved.length + ')'}
        </button>
      </DemoTitle>
      <Options
        label="Filter by location"
        variant="locations"
        choices={locations}
        selected={shortlist ? -1 : filter}
        onSelect={(i) => {
          setFilter(i);
          setShortlist(false);
        }}
      />
      <div className="results" aria-live="polite">
        {results.length === 0 && <p>Save a role to see it here.</p>}
        {results.map(({ title, city }) => {
          const isSaved = saved.includes(title);
          return (
            <div key={title} className="job">
              <div>
                <strong>{title}</strong>
                <span>{city}</span>
              </div>
              <button
                aria-label={(isSaved ? 'Remove ' : 'Save ') + title}
                aria-pressed={isSaved}
                onClick={(event) => toggle(title, event.detail === 0)}
              >
                {isSaved ? (
                  <>
                    <Icon name="check" />
                    Saved
                  </>
                ) : (
                  'Save'
                )}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
