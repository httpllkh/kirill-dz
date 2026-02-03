export default function ModeButton({ text, onClick }) {
  return (
    <button onClick={onClick}>
      {text}
    </button>
  );
}