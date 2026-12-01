# Σκονάκι HTML και JavaScript 🐟

## Τρεις γλώσσες, ένα σπίτι 🏠

| Γλώσσα | Ρόλος | Στο σπίτι |
|---|---|---|
| **HTML** | τι υπάρχει στη σελίδα | τοίχοι, πόρτες, παράθυρα |
| **CSS** | πώς φαίνεται | μπογιές και έπιπλα |
| **JavaScript** | τι κάνει | ρεύμα και διακόπτες |

## Ο κύκλος της δοκιμής

1. Γράφω τον κώδικα
2. **Ctrl + S** (αποθήκευση)
3. **F5** στον browser (ανανέωση)
4. **F12** → καρτέλα **Console** (ανοιχτό το φίλτρο **Logs**)

---

## HTML

Το αρχείο `index.html`:

```html
<!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <title>My Profile</title>
    </head>
    <body>
        <h1>Login</h1>
        <form>
            <label for="username">Username or email</label>
            <input type="text" id="username"><br>
            <label for="password">Password</label>
            <input type="password" id="password"><br>
            <button type="submit">Login</button>
        </form>
        <script src="script.js"></script>
    </body>
</html>
```

| Ετικέτα | Τι κάνει |
|---|---|
| `<head>` | πληροφορίες που δεν φαίνονται μέσα στη σελίδα |
| `<meta charset="UTF-8">` | βγαίνουν σωστά τα ελληνικά |
| `<title>` | το όνομα στην καρτέλα του browser |
| `<body>` | ό,τι φαίνεται |
| `<h1>` | μεγάλος τίτλος |
| `<p>` | παράγραφος |
| `<br>` | αλλαγή γραμμής (δεν κλείνει) |
| `<form>` | η φόρμα |
| `<label>` | ταμπελίτσα για ένα κουτί |
| `<input>` | κουτί για γράψιμο (δεν κλείνει) |
| `<button>` | κουμπί |
| `<script src="…">` | φέρνει το αρχείο JavaScript (μπαίνει στο τέλος του `<body>`) |

- Οι περισσότερες ετικέτες ανοίγουν και κλείνουν: `<h1> … </h1>`
- `id` = το όνομα του κουτιού
- `for="username"` = η ταμπέλα ανήκει στο κουτί με `id="username"`
- `type="password"` = δείχνει κουκκίδες `••••`
- Η HTML συχνά **δεν** βγάζει μήνυμα λάθους. Ελέγχω προσεκτικά την ορθογραφία.

---

## JavaScript

Το αρχείο `script.js`:

```javascript
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Login pressed");

    const username = document.querySelector("#username").value;
    console.log(username);

    const password = document.querySelector("#password").value;
    console.log(password.length);
});
```

| Κώδικας | Με απλά λόγια |
|---|---|
| `const όνομα = …` | βάζω κάτι σε ένα κουτάκι με όνομα |
| `document.querySelector("form")` | βρες στη σελίδα το `<form>` |
| `document.querySelector("#username")` | `#` = ψάξε με το **id** |
| `.value` | το περιεχόμενο του κουτιού |
| `.length` | πόσους χαρακτήρες έχει |
| `addEventListener("submit", …)` | **όταν** υποβληθεί η φόρμα, κάνε αυτό 🔔 |
| `event.preventDefault()` | **μην** ανανεώσεις τη σελίδα |
| `console.log(…)` | γράψε στην Console (το ημερολόγιο) |
| `;` | η τελεία στο τέλος της πρότασης |

---

## Το μάθημα με το γραμματοκιβώτιο 📬

**Δεν μετράει μόνο τι γράφω, αλλά και πού.**

- Κώδικας **έξω** από τη συνάρτηση: τρέχει **μία φορά**, μόλις ανοίξει η σελίδα (τα κουτιά μπορεί να είναι άδεια).
- Κώδικας **μέσα** στη συνάρτηση: τρέχει **κάθε φορά** που πατάω Login.

## Ασφάλεια 🔒

- Δεν τυπώνω **ποτέ** κωδικούς στην Console. Μόνο το `.length`, για δοκιμή.
- Στις δοκιμές γράφω **ψεύτικο** κωδικό.

---

## Επόμενο βήμα 🎫

Να πάρω το **JWT** από το signin endpoint:

1. ενώνω `username:password`
2. το κωδικοποιώ σε **base64**
3. το στέλνω με **POST**
