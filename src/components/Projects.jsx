import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import Chat from '../demos/Chat';
import Documents from '../demos/Documents';
import Board from '../demos/Board';
import Jobs from '../demos/Jobs';
import Market from '../demos/Market';
import Icon from './Icon';

const demos = { chat: Chat, docs: Documents, zira: Board, jobs: Jobs, market: Market };

function AppLink({ url }) {
  if (!url) return null;
  return (
    <a className="project-link" href={url} target="_blank" rel="noopener noreferrer">
      Open app
    </a>
  );
}

function BuildNotes({ project, dialog }) {
  function dismiss(event) {
    const modal = event.currentTarget;
    if (event.target !== modal) return;
    const { left, top, right, bottom } = modal.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      modal.close();
  }
  return (
    <dialog id="notes" aria-labelledby="noteTitle" ref={dialog} onClick={dismiss}>
      <form method="dialog">
        <button aria-label="Close build notes">
          <Icon name="close" />
        </button>
      </form>
      <div id="story">
        <p className="mono">Build notes</p>
        <h2 id="noteTitle">
          {project.name}
          <span>.</span>
        </h2>
        <p className="tools">{project.tools}</p>
        {project.notes.map(([heading, body]) => (
          <Fragment key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </Fragment>
        ))}
        <AppLink url={project.url} />
      </div>
    </dialog>
  );
}

function DemoPanel({ project, position }) {
  const [reset, setReset] = useState(0);
  const Demo = demos[project.key];

  return (
    <div
      className="demo"
      id="demo"
      data-theme={project.key}
      role="region"
      aria-labelledby={'project-' + project.key}
      style={{ '--position': position }}
    >
      <div className="demo-strip">
        <span className="mono">Interactive demo</span>
        <button
          className="reset"
          aria-label="Reset demo"
          onClick={() => setReset((value) => value + 1)}
        >
          Reset
        </button>
      </div>
      <div className="screen" key={reset}>
        <Demo />
      </div>
      <p className="hint">{project.hint}</p>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const area = useRef(null);
  const activeCard = useRef(null);
  const dialog = useRef(null);
  const needsScroll = useRef(false);
  const current = projects[selected];

  function select(index) {
    if (selected === index) return;
    needsScroll.current = true;
    setSelected(index);
  }

  useLayoutEffect(() => {
    if (!needsScroll.current) return;
    needsScroll.current = false;
    const compact = window.matchMedia('(max-width: 880px)').matches;
    const target = compact ? activeCard.current : area.current;
    const rect = target.getBoundingClientRect();
    if (compact || rect.top < 74 || rect.bottom > window.innerHeight) {
      target.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
  }, [selected]);

  function showNotes() {
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  return (
    <section className="work wrap block" id="projects" aria-labelledby="work-title">
      <h2 id="work-title">
        Selected work<span>.</span>
      </h2>
      <div className="work-area" ref={area}>
        <div className="project-list">
          {projects.map((project, index) => {
            const active = index === selected;
            const panelId = 'panel-' + project.key;
            return (
              <article
                key={project.key}
                ref={active ? activeCard : null}
                className={active ? 'project active' : 'project'}
                style={{ '--position': index * 2 }}
              >
                <h3>
                  <button
                    className="project-title"
                    id={'project-' + project.key}
                    aria-expanded={active}
                    aria-disabled={active}
                    aria-controls={active ? panelId + ' demo' : panelId}
                    onClick={() => select(index)}
                  >
                    <Icon name={project.symbol} />
                    <span>{project.name}</span>
                    <Icon name="plus" />
                  </button>
                </h3>
                <div className="description" id={panelId} hidden={!active}>
                  <p>{project.text}</p>
                  <p className="stack">{project.tools}</p>
                  <div className="routes">
                    <AppLink url={project.url} />
                    <button className="notes-button" aria-haspopup="dialog" onClick={showNotes}>
                      <Icon name="book" />
                      Build notes
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <DemoPanel key={current.key} project={current} position={selected * 2 + 1} />
      </div>
      <BuildNotes project={current} dialog={dialog} />
    </section>
  );
}
