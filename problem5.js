function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid"
    }
    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
    }

    let sum = 0;
    for (let i = 0; i < marks.length; i++) {
        sum = sum + marks[i];
    }
    const Score = sum / marks.length;
    const scoreWithRound = Math.round(Score);

    let pass1 = 0;
    let fail1 = 0;
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] >= 40) {
            pass1++;
        }
        else {
            fail1++;
        }
    }
    return { finalScore: scoreWithRound, pass: pass1, fail: fail1 };
}
console.log(resultReport([]))