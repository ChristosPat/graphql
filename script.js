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
    clearChart(document.querySelector("#donut"));
    drawLines(given, received);
    drawDonut(given, received);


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
