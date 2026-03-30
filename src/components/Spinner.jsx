function Spinner({ label }) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      {label ? <div className="spinner-label">{label}</div> : null}
    </div>
  )
}

export default Spinner

