export default function SwipeLabel({ text }: { text: string }) {
  return (
    <span className="btn-swipe-label">
      <span className="invisible block h-0 overflow-hidden font-black" aria-hidden="true">
        {text}
      </span>
      <span className="btn-swipe-primary">{text}</span>
      <span className="btn-swipe-bold" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
