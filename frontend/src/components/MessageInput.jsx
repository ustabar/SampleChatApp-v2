export default function MessageInput({
  value,
  onChange,
  onSend,
  loading
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSend();
  }

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Write a message"
        aria-label="Message"
        disabled={loading}
      />
      <button type="submit" disabled={loading || !value.trim()}>
        {loading ? "..." : "Send"}
      </button>
    </form>
  );
}
