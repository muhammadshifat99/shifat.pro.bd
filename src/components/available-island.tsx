/**
 * Dynamic-Island-style availability status on the avatar corner
 * (server markup; Interactions toggles .expanded on load). The green
 * dot never moves from the avatar corner; a pill layer behind it
 * expands HORIZONTALLY from the dot ("Available for work", ~3.5s
 * hold) then collapses back into the dot. Rightward on mobile
 * (avatar left), leftward on md+ (avatar right). Reduced-motion:
 * static dot.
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
