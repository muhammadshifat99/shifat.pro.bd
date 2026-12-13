/**
 * Dynamic-Island-style availability status on the avatar corner
 * (server markup; Interactions toggles .expanded on load: dot ->
 * "Available for work" pill for ~3s -> back to dot). Absolutely
 * positioned overlay, expands rightward on mobile (avatar left)
 * and leftward on md+ (avatar right). Reduced-motion: static dot.
 */
export default function AvailableIsland() {
  return (
    <span
      role="img"
      aria-label="Available for work"
      title="Available for work"
      data-island="dot"
      className="available-island available-dot"
    >
      <span aria-hidden className="island-dot" />
      <span
        aria-hidden
        className="island-text whitespace-nowrap text-xs font-semibold text-white"
      >
        Available for work
      </span>
    </span>
  );
}
