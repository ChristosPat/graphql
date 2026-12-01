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
        const dataResponse = await fetch(GRAPHQL_URL, {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query: "{user{id login}}" })
        });
        const result = await dataResponse.json();
        console.log(result.data.user[0].login);
    } else {
        error.textContent = "Username or Password does not exist";
    }
});

