// The key connects each project to its demo component and color theme.
export const projects = [
  {
    name: 'Real-time chat',
    symbol: 'chat',
    key: 'chat',
    url: 'https://chat-app-sand-xi-49.vercel.app/',
    text: 'A messaging app with authenticated chat rooms, online status and support for 100+ concurrent users.',
    tools: 'React, Node.js, Socket.IO, MongoDB, Redis',
    hint: 'Send a message, then switch users to see the other side.',
    notes: [
      [
        'Keeping users in sync',
        'A chat screen has to show who is online and deliver a message to the right person. I used Socket.IO to connect the React interface to the Node.js server.',
      ],
      [
        'Where the data lives',
        'Express handles authentication and message history. MongoDB stores messages. I used Redis in Docker for caching and session management.',
      ],
      [
        'What you can try',
        'The demo runs both sides of a conversation in one browser. The full app uses networked clients and a backend.',
      ],
    ],
  },
  {
    name: 'AI document search',
    symbol: 'book',
    key: 'docs',
    text: 'Ask a question across PDFs, then inspect the source passage behind the answer.',
    tools: 'Python, FastAPI, Qdrant, PyMuPDF',
    hint: 'Try a sample question about my résumé and check the source.',
    notes: [
      [
        'Answers with evidence',
        'I built a retrieval-augmented generation system for collections of PDFs. The interface lets users inspect the retrieved text alongside the answer.',
      ],
      [
        'How a question travels',
        'PyMuPDF extracts the text. I split it into passages and index embeddings in Qdrant. FastAPI retrieves candidates, reranks them and passes the strongest matches to the language model.',
      ],
      [
        'Checking retrieval',
        'I tested five questions against Git and MySQL handbooks and checked which passages came back. This portfolio uses prepared answers from my résumé to demonstrate the citation flow.',
      ],
    ],
  },
  {
    name: 'Zira',
    symbol: 'board',
    key: 'zira',
    url: 'https://zira-clone-peach.vercel.app/',
    text: 'A project workspace where teams plan sprints, set priorities and move tasks across a Kanban board.',
    tools: 'Next.js, TypeScript, Prisma, MongoDB',
    hint: 'Drag a task to another column or tap it to change its status.',
    notes: [
      [
        'From workspace to task',
        'I grouped projects inside team workspaces. Each project has a board where members can check priorities and progress across a sprint.',
      ],
      [
        'Moving work',
        'A drag between columns updates the task’s status. I used TypeScript in the Next.js application and Prisma to work with MongoDB.',
      ],
      [
        'Team access',
        'The full app includes sign-in and team collaboration. The sample sprint here lets you try moving cards without an account.',
      ],
    ],
  },
  {
    name: 'Hirred',
    symbol: 'case',
    key: 'jobs',
    url: 'https://hirred-eight.vercel.app/',
    text: 'A job board with separate dashboards for candidates and employers, from posting a role to tracking applications.',
    tools: 'React, Next.js, Node.js, MongoDB',
    hint: 'Filter the sample openings and save a role to your shortlist.',
    notes: [
      [
        'Two sides of hiring',
        'I built distinct flows for employers who post openings and candidates who search and apply. Role-based authentication determines which dashboard each person sees.',
      ],
      [
        'Finding the right role',
        'Candidates can filter listings by location and category and follow application progress. Employers can review applications against their postings.',
      ],
      [
        'Preview',
        'The sample list uses fictional openings. Filtering and shortlisting run in this page and never submit an application.',
      ],
    ],
  },
  {
    name: 'Market alert bot',
    symbol: 'chart',
    key: 'market',
    text: 'A Python workflow that turns market data into five types of scheduled email reports for Indian F&O research.',
    tools: 'Python, Market data APIs, GitHub Actions, Cron',
    hint: 'Switch report modes to preview the workflow with sample data.',
    notes: [
      [
        'One workflow, five reports',
        'The information I wanted before the market opened differed from what I needed at the close. I built pre-market, live, entry, positional and closing report modes.',
      ],
      [
        'Scheduling and delivery',
        'Cron triggers the GitHub Actions workflow. Python reads the market data, evaluates configured indicators and formats an email for the selected reporting mode.',
      ],
      [
        'Research only',
        'The system sends alerts and never places orders. The chart in this portfolio is a fictional series that illustrates the report layout.',
      ],
    ],
  },
];
