export default function Square({ colorvalue, isDarkText }) {
    return (
        <section
            className="square"
            style={{
                backgroundColor: colorvalue,
                color: isDarkText ? "#000" : "#fff"
            }}
        >
            <p >{colorvalue ? colorvalue : "Empty Value"}</p>
        </section>
    );
}