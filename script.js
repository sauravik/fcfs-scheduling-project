function calculateFCFS() {
    let input = document.getElementById("burstInput").value.trim();

    if (input === "") {
        alert("Please enter burst times!");
        return;
    }

    let burstTimes = input.split(" ").map(Number);

    if (burstTimes.some(isNaN)) {
        alert("Enter valid numbers only!");
        return;
    }

    let n = burstTimes.length;
    let waitingTime = new Array(n).fill(0);
    let turnaroundTime = new Array(n).fill(0);

    // Waiting Time
    for (let i = 1; i < n; i++) {
        waitingTime[i] = waitingTime[i - 1] + burstTimes[i - 1];
    }

    // Turnaround Time
    for (let i = 0; i < n; i++) {
        turnaroundTime[i] = waitingTime[i] + burstTimes[i];
    }

    // Averages
    let totalWT = waitingTime.reduce((a, b) => a + b, 0);
    let totalTAT = turnaroundTime.reduce((a, b) => a + b, 0);

    let avgWT = (totalWT / n).toFixed(2);
    let avgTAT = (totalTAT / n).toFixed(2);

    // TABLE OUTPUT
    let output = `
        <table border="1" width="100%" style="border-collapse: collapse; text-align:center;">
            <tr>
                <th>Process</th>
                <th>Burst Time</th>
                <th>Waiting Time</th>
                <th>Turnaround Time</th>
            </tr>
    `;

    for (let i = 0; i < n; i++) {
        output += `
            <tr>
                <td>P${i + 1}</td>
                <td>${burstTimes[i]}</td>
                <td>${waitingTime[i]}</td>
                <td>${turnaroundTime[i]}</td>
            </tr>
        `;
    }

    output += `
        </table>
        <br>
        <b>Average WT:</b> ${avgWT} <br>
        <b>Average TAT:</b> ${avgTAT}
        <br><br>
        <b>Gantt Chart:</b>
        <div class="gantt">
    `;

    // GANTT CHART
    let currentTime = 0;

    for (let i = 0; i < n; i++) {
        output += `
            <div class="block">
                <span>P${i + 1}</span>
                <div class="time">${currentTime}</div>
            </div>
        `;
        currentTime += burstTimes[i];
    }

    // Final time
    output += `<div class="end-time">${currentTime}</div></div>`;

    document.getElementById("result").innerHTML = output;
}