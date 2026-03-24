export default function Square({ colorvalue, setcolorvalue, isDarkText, setIsDarkText }) {
    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <input
                autoFocus
                required
                type="text"
                value={colorvalue}
                onChange={(e) => setcolorvalue(e.target.value)}
                placeholder="Enter Color"
            />
            <button className="btn"
                type="button"
                onClick={() => {
                    setIsDarkText(!isDarkText);
                }
                }
            >
                Toggle Color
            </button>
        </form>
    );
}