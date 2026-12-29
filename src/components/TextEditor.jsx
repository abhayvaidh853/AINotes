function TextEditor({ value = "", onChange, placeholder = "Enter text" }) {
    return (
        <textarea
            value={value}
            onChange={(event) => onChange?.(event.target.value)}
            placeholder={placeholder}
        />
    )
}

export default TextEditor