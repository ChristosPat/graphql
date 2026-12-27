# Κατάσταση του project (σημείο συνέχειας)

_Τελευταία ενημέρωση: 14/12/2026 (βράδυ: μπάρα, διάταξη 1/3 - 2/3, γράφημα γραμμής). Διάβασέ το πρώτο όταν ξαναρχίζεις._

## 🔗 Σύνδεσμοι

| Τι | Διεύθυνση |
|---|---|
| Η σελίδα online | https://christospat.github.io/graphql/ |
| Αποθετήριο GitHub | https://github.com/ChristosPat/graphql |
| Αποθετήριο Zone01 | `origin` (η πλατφόρμα) |
| GraphiQL της πλατφόρμας | https://platform.zone01.gr/graphiql |
| Endpoint GraphQL | `https://platform.zone01.gr/api/graphql-engine/v1/graphql` |
| Endpoint signin | `https://platform.zone01.gr/api/auth/signin` |

## 📁 Αρχεία

| Αρχείο | Τι κάνει |
|---|---|
| `index.html` | μπάρα `<header>` (σήμα, τίτλος, avatar, Logout), καλωσόρισμα `#welcome`, κάρτα login `#login-page`, και προφίλ `#profile` (κρυφό μέχρι το login) με δύο κουτιά: `#sidebar` (στοιχεία, 1/3) και `#charts` (γραφήματα, 2/3) |
| `script.js` | login, JWT, ερωτήματα, γέμισμα προφίλ (`showProfile`) |
| `charts.js` | ζωγραφική των γραφημάτων (`drawProgress`, `drawLines`, `drawBars`, `clearChart`). Φορτώνεται **πριν** το `script.js` στο `index.html` |
| `styles.css` | εμφάνιση: μπάρα (flexbox), διάταξη 1/3 - 2/3, κάρτες (σχεδόν διάφανες), κουμπιά, υδατογράφημα |
| `images/` | `Patelis-logo.png` (favicon και υδατογράφημα), `sima_zone_mayro.png` και `sima_zone_kitrino.png` (σήματα Zone01), `Patelis avatar spin.webp` (avatar στη μπάρα, έχει κενά στο όνομα: αν δεν φορτώνει online, μετονομασία) |
| `docs/` | εκφώνηση (αγγλικά και ελληνικά), σκονάκια, audit |

### Συναρτήσεις

| Συνάρτηση | Ρόλος |
|---|---|
| `showProfile(token)` (`script.js`) | φέρνει τα δεδομένα, γεμίζει το προφίλ, καλεί τα γραφήματα |
| `drawProgress(points)` (`charts.js`) | **γράφημα γραμμής:** αθροιστικά XP με τον χρόνο (`<polyline>`), ενεργό στο `#chart` |
| `drawBars(projects)` (`charts.js`) | παλιό γράφημα XP ανά project (ραβδάκια). Η κλήση του είναι σε σχόλιο, ο κώδικας μένει |
| `drawLines(given, received)` (`charts.js`) | γράφημα audits (δύο οριζόντιες μπάρες με ετικέτες) |

Το κουμπί **Logout** έχει δικό του `addEventListener` **έξω** από το `submit`. Αυτό που στήνεται μία φορά μπαίνει έξω.

## 🔑 Σημαντικά δεδομένα

- **XP:** φιλτράρονται με `type: "xp"` και **`event: { path: { _eq: "/athens/div-01" } }`** (το module). Το σύνολο ταιριάζει με το Dashboard (≈ 726 kB). Χωρίς φίλτρο βγαίνουν ≈ 1957 kB, επειδή μετράνε και τα piscines.
- **Γιατί path και όχι `eventId: 200`:** το `eventId` αλλάζει από κύκλο σε κύκλο (π.χ. το `/athens/piscine-go` υπάρχει με id 20 και 342), ενώ το **path** μένει ίδιο. Με `eventId: 200` ένας συμμαθητής έβλεπε 0 kB. Με το path δουλεύει σωστά και σε άλλον λογαριασμό (δοκιμάστηκε).
- **Events (δέντρο):** `/athens/div-01` (id 200, `parentId: null`) είναι ο γονέας· τα `checkpoint`, `piscine-js`, `piscine-rust` είναι παιδιά του (`parentId: 200`). Πίνακας `event_user` = ποιος χρήστης σε ποιο event. **Πάντα `where` στο `event_user`**, αλλιώς επιστρέφει όλο το σχολείο (≈ 1 MB).
- **Audit ratio:** άθροισμα `type: "up"` ÷ άθροισμα `type: "down"` (≈ 1,3, ίδιο με την πλατφόρμα).
- **Τύποι `transaction`:** `xp`, `up`, `down`, `level`, και πολλά `skill_…` (π.χ. `skill_go`, `skill_js`).
- **Ημερομηνίες:** το `createdAt` των `transaction` έρχεται σε **τυχαία σειρά**, όχι χρονολογική. Ταξινομούμε εμείς (`byDate`, με `new Date(a.createdAt) - new Date(b.createdAt)`) και χτίζουμε `points` με αθροιστικό `total`. Το τελευταίο `total` πρέπει να ισούται με τα συνολικά XP (έλεγχος: 725775 ≈ 726 kB).
- Οι τιμές είναι σε bytes. Στην οθόνη διαιρούνται με 1000 και γράφονται `kB`.
- Το JWT μένει στο `localStorage` με το κλειδί `jwt`. Μόλις ανοίγει η σελίδα, αν υπάρχει, πάει κατευθείαν στο προφίλ. Αν είναι άκυρο, σβήνεται και επιστρέφει στο login.

## 🔒 Κανόνες ασφαλείας

- **Ποτέ** `console.log` με κωδικό, token ή `encoded` (το base64 διαβάζεται πανεύκολα).
- Πριν στείλεις φωτογραφία, κοίτα μήπως φαίνεται μεγάλη ακαταλαβίστικη σειρά γραμμάτων (token). Αν φαίνεται, δεν τη στέλνεις.
- Για δοκιμές με λάθος στοιχεία χρησιμοποιούμε ψεύτικα (`test` / `abc123`).
- Ο κώδικας είναι **δημόσιος** στο GitHub. Δεν υπάρχουν κωδικοί μέσα.

## 🔄 Η ρουτίνα με το git

```bash
git status -sb
git add .
git commit -m "τι πρόσθεσα"
git push                  # Zone01 (origin)
git push github main      # GitHub, ανανεώνει και τη σελίδα
```

Το μήνυμα `remote: fatal: ambiguous argument …` μετά το push στη Zone01 είναι **ακίνδυνο** (από τον server). Μετράει η γραμμή `main -> main`.

## ✅ Τι έχει γίνει

- Login με username **και** email, μήνυμα λάθους, Logout, JWT
- Προφίλ: login, id, XP, audit ratio
- Γράφημα 1: **XP με τον χρόνο** (γραμμή, αθροιστικά, SVG `<polyline>`)
- Γράφημα 2: audits given και received (ραβδάκια, SVG)
- Τελείες με tooltip (όνομα project, ημερομηνία, kB) πάνω στη γραμμή XP, με σωστή σειρά στρωμάτων (γραμμή πρώτα, τελείες από πάνω)
- Διαχωρισμός κώδικα: ζωγραφική στο `charts.js`, δεδομένα και login στο `script.js` (δύο `<script>`, χωρίς `import`)
- Καθάρισμα γραφημάτων (`clearChart`) πριν από κάθε ζωγραφιά: το re-login δεν διπλασιάζει πια τις γραμμές
- Φίλτρο XP με `path`, δοκιμασμένο με δεύτερο χρήστη
- Εμφάνιση με CSS: μπάρα με σήματα, καλωσόρισμα, διάταξη 1/3 - 2/3 με flexbox, Logout στη μπάρα (φαίνεται μόνο όταν είσαι συνδεδεμένος)
- Hosting στο GitHub Pages ✅

## 🗺️ Επόμενα βήματα

1. 🍩 Τρίτο γράφημα άλλου τύπου (π.χ. donut Given/Received)
2. 🧪 **Δικό μας GraphiQL** (bonus του audit): πλαίσιο ερωτήματος, κουμπί Run, περιοχή απάντησης
3. 📱 Προσαρμογή σε κινητό: `viewBox` στα `<svg>` (σταθερό πλάτος 800 τώρα)
4. 🎯 Γράφημα **δεξιοτήτων** (`skill_…`) ως bonus

Δες και το [audit-questions.md](audit-questions.md).

## 🎓 Πώς δουλεύουμε

- Εξηγήσεις με **απλά λόγια**, αναλογίες από την καθημερινή ζωή, ένα βήμα τη φορά.
- Ο χρήστης **γράφει μόνος του** τον κώδικα και δίνεται υπόδειξη, όχι έτοιμη λύση, όταν γίνεται.
- Επαινείται η πρόοδος και εξηγείται **γιατί** κάτι είναι λάθος.
- Συνηθισμένα λάθη του χρήστη: προσθέτει ολόκληρο το αντικείμενο αντί για `.amount`/`.total` (δίνει `NaN` ή `[object Object]`), και χρησιμοποιεί σύνταξη Python (`[0:5]` → `.slice(0, 5)`). Σχόλια: JS `//`, CSS `/* */`, HTML `<!-- -->`.
- **Παγίδα `hidden`:** αν ένα στοιχείο έχει δικό του `display` στο CSS (π.χ. `#profile { display: flex }`), το `hidden` δεν κρύβει πια. Λύση: `#profile[hidden] { display: none; }`.
- Το VS Code τρέχει σε **Linux**: μορφοποίηση = `Ctrl+Shift+I`.
- Σημείωση: το `clearChart` σβήνει μόνο `polyline, rect, text, circle`. **Κάθε νέο σχήμα (π.χ. `path` για donut) πρέπει να μπει στη λίστα**, αλλιώς διπλασιάζεται στο re-login.
- Σημείο αποθήκευσης (commit) μετά από κάθε κομμάτι που δουλεύει.
