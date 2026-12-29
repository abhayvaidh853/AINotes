function SummrayCard({ summary }) {
    return (
        <article className="summary-card">
            {summary ? <p>{summary}</p> : null}
        </article>
    )
}

export default SummrayCard