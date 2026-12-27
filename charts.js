
function drawBars(projects) {
    const max = projects[0].amount;
    const scale = 120 / max;
    const svg = document.querySelector("#chart");
    for (let i = 0; i < projects.length; i++) {
        const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        bar.setAttribute("x", 20 + i * 16);
        bar.setAttribute("y", 140 - projects[i].amount * scale);
        bar.setAttribute("width", 12);
        bar.setAttribute("height", projects[i].amount * scale);
        bar.setAttribute("fill", "steelblue");
        const tip = document.createElementNS("http://www.w3.org/2000/svg", "title");
        tip.textContent = projects[i].name + ":" + projects[i].amount;
        bar.appendChild(tip);
        svg.appendChild(bar);
    }
}

function drawLines(given, received) {
    const max = Math.max(given, received);
    const scale = 550 / max;
    const svg = document.querySelector("#ratio");
    const rows = [
        { label: "Given", value: given, y: 15, color: "blue" },
        { label: "Received", value: received, y: 55, color: "orange" }
    ];

    for (const row of rows) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        line.setAttribute("x", 200);
        line.setAttribute("y", row.y);
        line.setAttribute("width", row.value * scale);
        line.setAttribute("height", 30);
        line.setAttribute("fill", row.color);
        svg.appendChild(line);

        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", 10);
        label.setAttribute("y", row.y + 17);
        label.setAttribute("fill", row.color);
        label.textContent = row.label + " : " + Math.round(row.value / 1000) + " kB";
        svg.appendChild(label);
    }

}

function drawProgress(points) {
    const svg = document.querySelector("#chart");
    const first = new Date(points[0].date).getTime();
    const last = new Date(points[points.length - 1].date).getTime();
    const maxTotal = points[points.length - 1].total;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "steelblue");
    line.setAttribute("stroke-width", 2);
    svg.appendChild(line);

    let coords = "";
    for (const p of points) {
        const t = new Date(p.date).getTime();
        const x = 20 + (t - first) * 760 / (last - first);
        const y = 140 - p.total * (120 / maxTotal);
        coords = coords + x + "," + y + " ";
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
        dot.setAttribute("r", 4);
        dot.setAttribute("fill", "steelblue");

        const tip = document.createElementNS("http://www.w3.org/2000/svg", "title");
        tip.textContent = p.name + ": " + p.date.slice(0, 10) + ", " + Math.round(p.amount / 1000) + " kB";
        dot.appendChild(tip);
        svg.appendChild(dot)


    }

    line.setAttribute("points", coords);
}

function clearChart(svg) {
    const shapes = svg.querySelectorAll("polyline, rect, text, circle");
    for (const shape of shapes) {
        shape.remove();
    }
}

function drawDonut(given, received) {
    const svg = document.querySelector("#donut");
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const share = given / (given + received);

    const base = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    base.setAttribute("cx", 100);
    base.setAttribute("cy", 100);
    base.setAttribute("r", radius);
    base.setAttribute("fill", "none");
    base.setAttribute("stroke", "orange");
    base.setAttribute("stroke-width", 30);
    const baseTip = document.createElementNS("http://www.w3.org/2000/svg", "title");
    baseTip.textContent = "Received: " + Math.round(received / 1000) + " kB";
    base.appendChild(baseTip);
    svg.appendChild(base);

    const arc = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    arc.setAttribute("cx", 100);
    arc.setAttribute("cy", 100);
    arc.setAttribute("r", radius);
    arc.setAttribute("fill", "none");
    arc.setAttribute("stroke", "blue");
    arc.setAttribute("stroke-width", 30);
    const dash = share * circumference;
    arc.setAttribute("stroke-dasharray", dash + " " + (circumference - dash));
    arc.setAttribute("transform", "rotate(-90 100 100)");
    const arcTip = document.createElementNS("http://www.w3.org/2000/svg", "title");
    arcTip.textContent = "Given: " + Math.round(given / 1000) + " kB";
    arc.appendChild(arcTip);
    svg.appendChild(arc);

    const center = document.createElementNS("http://www.w3.org/2000/svg", "text");
    center.setAttribute("x", 100);
    center.setAttribute("y", 105);
    center.setAttribute("text-anchor", "middle");
    center.setAttribute("font-size", 24);
    center.textContent = (given / received).toFixed(1);
    svg.appendChild(center);




}