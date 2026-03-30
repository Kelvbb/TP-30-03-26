function ErrorBox({ error }) {
  if (!error) return null

  return (
    <div className="error-box" role="alert">
      {error}
    </div>
  )
}

export default ErrorBox

