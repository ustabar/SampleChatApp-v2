export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const showReasoning = !isUser && Boolean(message.reasoning);

  return (
    <article className={`msg-row ${isUser ? "is-user" : "is-bot"}`}>
      <div className="msg-meta">
        {isUser ? "You" : "Assistant"}
        {!isUser && message.source ? (
          <span className="msg-source">{message.source}</span>
        ) : null}
      </div>
      <div className="msg-bubble">{message.text}</div>
      {showReasoning ? (
        <details className="reasoning-box">
          <summary>Reasoning summary</summary>
          <p>{message.reasoning}</p>
        </details>
      ) : null}
    </article>
  );
}
