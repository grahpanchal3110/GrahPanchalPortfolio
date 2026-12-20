import { useState } from 'react';
import Icon from '../components/Icon';
import { DemoTitle, Options } from './Controls';

// These examples illustrate citation lookup without uploading the résumé.
const examples = [
  {
    topic: 'Experience',
    question: 'Where has Grah worked?',
    answer: 'Grah joined Bhavantu Software in Ahmedabad as a software engineer in January 2024.',
    section: 'Experience',
    passage: 'Software Engineer · Bhavantu Software · Ahmedabad, India · 01/2024 – present',
  },
  {
    topic: 'Projects',
    question: 'What did Grah build with TypeScript?',
    answer:
      'Zira, a project management app with workspaces, sprint boards and drag-and-drop tasks.',
    section: 'Projects · Zira',
    passage: 'Tech Stack: Next.js, TypeScript, MongoDB, Prisma, Tailwind CSS',
  },
  {
    topic: 'Education',
    question: 'What did Grah study?',
    answer: 'He completed a B.Tech in Information Technology at GTU in 2024 with an 8.26 CGPA.',
    section: 'Education',
    passage:
      'Bachelor of Technology · GTU · 2020 – 2024 · Major in Information Technology 8.26 CGPA',
  },
];

export default function Documents() {
  const [active, setActive] = useState(0);
  const example = examples[active];
  return (
    <>
      <DemoTitle title="Grah’s résumé" icon="file">
        <span>PDF · 1 page</span>
      </DemoTitle>
      <Options
        label="Question category"
        variant="questions"
        choices={examples.map((item) => item.topic)}
        selected={active}
        onSelect={setActive}
      />
      <div className="answer" aria-live="polite">
        <h4>{example.question}</h4>
        <p>{example.answer}</p>
        <details open key={example.topic}>
          <summary>
            <Icon name="book" />
            {example.section}
            <Icon name="plus" />
          </summary>
          <p>{example.passage}</p>
        </details>
      </div>
    </>
  );
}
