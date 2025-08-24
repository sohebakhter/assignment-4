function onlyCharacter(str) {
    if (typeof str !== "string") {
        return "Invalid"
    }
    const output = str.replace(/\s+/g, "").toUpperCase();
    return output;
}
