const subjects = [
    { name: "Mathematics", marks: 78 },
    { name: "Digital Electronics", marks: 25 },
    { name: "Signals and Systems", marks: 72 },
    { name: "Microprocessors", marks: 85 },
    { name: "Communication Systems", marks: 68 }
];

const passMark = 35;
let total = 0;
let failed = false;

const table = document.getElementById("marksTable");

subjects.forEach((subject, index) => {

    const isFail = subject.marks < passMark;

    if (isFail) {
        failed = true;
    }

    total += subject.marks;

    const row = document.createElement("tr");

    row.className = isFail ? "fail-row" : "pass-row";

    row.innerHTML = `
        <td>${index + 1}</td>
        <td>${subject.name}</td>
        <td>100</td>
        <td>${subject.marks}</td>
        <td>${isFail ? "FAIL" : "PASS"}</td>
    `;

    table.appendChild(row);
});

const percentage = (total / (subjects.length * 100)) * 100;

document.getElementById("total").textContent =
    total + " / " + (subjects.length * 100);

document.getElementById("percentage").textContent =
    percentage.toFixed(2);

const overall = document.getElementById("overall");

overall.textContent = failed ? "OVERALL RESULT: FAIL" : "OVERALL RESULT: PASS";

overall.className = failed ? "fail" : "pass";