export default function WebsiteDoor({ href, label, onClick }) {
  const Control = href ? "a" : "button";
  const controlProps = href ? { href } : { type: "button", onClick };

  return (
    <Control {...controlProps} className="revenue-film__website-entry" aria-label={label} title={label}>
      <span className="revenue-film__control-orbit" aria-hidden="true" />
      <span className="revenue-film__doorway" aria-hidden="true">
        <img src="/images/01_triangle_black.png" alt="" />
        <span className="revenue-film__door-leaf" />
      </span>
    </Control>
  );
}
