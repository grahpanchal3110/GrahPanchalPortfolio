import { useLayoutEffect, useRef, useState } from 'react';
import { DemoTitle, Options } from './Controls';

const names = ['Mira', 'Dev'];
const initialMessages = [
  { sender: 1, text: 'Just pushed the new build.' },
  { sender: 0, text: 'Nice! Is chat working on mobile?' },
  { sender: 1, text: 'Yep, try sending a message.' },
];

export default function Chat() {
  const [user, setUser] = useState(0);
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const thread = useRef(null);
  const input = useRef(null);
  const placeholder = 'Message as ' + names[user] + '…';

  useLayoutEffect(() => {
    thread.current.scrollTop = thread.current.scrollHeight;
  }, [messages, user]);

  function send(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((list) => [...list, { sender: user, text }]);
    setDraft('');
    input.current.focus({ preventScroll: true });
  }

  return (
    <>
      <DemoTitle title="Team chat" icon="chat">
        <Options
          label="Send as"
          variant="users"
          choices={names}
          selected={user}
          onSelect={setUser}
        />
      </DemoTitle>
      <div className="thread" role="log" aria-label="Sample conversation" ref={thread}>
        {messages.map(({ sender, text }, i) => (
          <div key={i} className={sender === user ? 'message mine' : 'message'}>
            <span aria-label={names[sender]}>{names[sender][0]}</span>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <form className="compose" autoComplete="off" onSubmit={send}>
        <input
          ref={input}
          maxLength={180}
          required
          placeholder={placeholder}
          aria-label={placeholder}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </>
  );
}
