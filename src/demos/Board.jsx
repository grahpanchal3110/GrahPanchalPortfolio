import { useLayoutEffect, useRef, useState } from 'react';
import { DemoTitle } from './Controls';

const stages = ['To do', 'In progress', 'Done'];
const initialTasks = [
  { name: 'Search filters', stage: 0, tag: 'Feature' },
  { name: 'Mobile layout', stage: 1, tag: 'Design' },
  { name: 'User sign-in', stage: 2, tag: 'API' },
  { name: 'Fix ordering', stage: 0, tag: 'Bug' },
  { name: 'Task labels', stage: 2, tag: 'Design' },
];
const dragType = 'application/x-gp-card';

export default function Board() {
  const [tasks, setTasks] = useState(initialTasks);
  const [dropTarget, setDropTarget] = useState(null);
  const keyboardMove = useRef(null);
  const cards = useRef(new Map());
  const done = tasks.filter((task) => task.stage === 2).length;

  useLayoutEffect(() => {
    if (keyboardMove.current !== null) {
      cards.current.get(keyboardMove.current)?.focus({ preventScroll: true });
      keyboardMove.current = null;
    }
  }, [tasks]);

  function move(name, stage) {
    setTasks((list) => list.map((task) => (task.name === name ? { ...task, stage } : task)));
    setDropTarget(null);
  }

  return (
    <>
      <DemoTitle title="Sprint board" icon="board">
        <span className="progress" aria-live="polite">
          {done} of {tasks.length} done
        </span>
      </DemoTitle>
      <div className="lanes">
        {stages.map((label, i) => {
          const next = (i + 1) % stages.length;
          return (
            <div
              key={label}
              className={dropTarget === i ? 'lane drop' : 'lane'}
              onDragOver={(event) => {
                event.preventDefault();
                setDropTarget(i);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDropTarget(null);
              }}
              onDrop={(event) => {
                event.preventDefault();
                move(event.dataTransfer.getData(dragType), i);
              }}
            >
              <h4>{label}</h4>
              {tasks
                .filter((task) => task.stage === i)
                .map(({ name, tag }) => (
                  <button
                    key={name}
                    draggable
                    ref={(el) => {
                      if (el) cards.current.set(name, el);
                      else cards.current.delete(name);
                    }}
                    aria-label={name + ' · move to ' + stages[next]}
                    onDragStart={(event) => event.dataTransfer.setData(dragType, name)}
                    onDragEnd={() => setDropTarget(null)}
                    onClick={(event) => {
                      if (event.detail === 0) keyboardMove.current = name;
                      move(name, next);
                    }}
                  >
                    <span>{tag}</span>
                    {name}
                  </button>
                ))}
            </div>
          );
        })}
      </div>
      <div className="meter">
        <div style={{ width: (100 * done) / tasks.length + '%' }} />
      </div>
    </>
  );
}
