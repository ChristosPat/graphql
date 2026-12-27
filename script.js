const SIGNIN_URL = "https://platform.zone01.gr/api/auth/signin";
const GRAPHQL_URL = "https://platform.zone01.gr/api/graphql-engine/v1/graphql";
const form = document.querySelector("form");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.querySelector("#username").value;

    const password = document.querySelector("#password").value;

    const credentials = username + ":" + password;

    const encoded = btoa(credentials);

    const response = await fetch(SIGNIN_URL, {
        method: "POST",
        headers: { "Authorization": "Basic " + encoded }
    });

    const error = document.querySelector("#error");

    if (response.ok) {
        error.textContent = "";
        const token = await response.json();
        localStorage.setItem("jwt", token);
        await showProfile(token);
    } else {
        error.textContent = "Username or Password does not exist";
    }



});

document.querySelector("#logout").addEventListener("click", function () {
    localStorage.removeItem("jwt");
    form.reset();
    document.querySelector("#login-page").hidden = false;
    document.querySelector("#welcome").hidden = false;
    document.querySelector("#logout").hidden = true;
    document.querySelector("#profile").hidden = true;

});

async function showProfile(token) {
    const dataResponse = await fetch(GRAPHQL_URL, {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            query: `{
            user { id login }
            transaction(where: { type: { _eq: "xp" }, event: { path: {_eq: "/athens/div-01"}} }) {
                amount
                path
                createdAt
                object { name }
            }
            given: transaction(where: { type: { _eq: "up" } }) { amount }
            received: transaction(where: { type: { _eq: "down" } }) { amount }
        }` })
    });
    const result = await dataResponse.json();

    if (!result.data) {
        console.log(result.errors);
        localStorage.removeItem("jwt");
        return;
    }

    const byDate = [...result.data.transaction];
    byDate.sort(function (a, b) {
        return new Date(a.createdAt) - new Date(b.createdAt);
    });

    const points = [];
    let running = 0;
    for (const item of byDate) {
        running = running + item.amount;
        points.push({ date: item.createdAt, total: running, name: item.object.name, amount: item.amount });
    }

    document.querySelector("#login-page").hidden = true;
    document.querySelector("#welcome").hidden = true;
    document.querySelector("#logout").hidden = false;
    document.querySelector("#profile").hidden = false;
    document.querySelector("#user-login").textContent = result.data.user[0].login;
    document.querySelector("#user-id").textContent = result.data.user[0].id;
    let totalXp = 0;
    for (const item of result.data.transaction) {
        totalXp = totalXp + item.amount;
    }
    document.querySelector("#user-xp").textContent = Math.round(totalXp / 1000) + " kB";

    let given = 0;
    let received = 0;
    for (const give of result.data.given) {
        given = given + give.amount;
    }
    for (const take of result.data.received) {
        received = received + take.amount;
    }
    document.querySelector("#user-ratio").textContent = (given / received).toFixed(1);
    clearChart(document.querySelector("#chart"));
    clearChart(document.querySelector("#ratio"));
    drawLines(given, received);


    const projects = [];
    for (const item of result.data.transaction) {
        projects.push({ name: item.object.name, amount: item.amount });
    }

    projects.sort(function (a, b) {
        return b.amount - a.amount;
    });

    //drawBars(projects);
    drawProgress(points);
}

const savedToken = localStorage.getItem("jwt");
if (savedToken) {
    showProfile(savedToken);
}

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