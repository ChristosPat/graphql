# Audit: ερωτήσεις του GraphQL project

Οι ερωτήσεις όπως δόθηκαν (αγγλικά), με ελληνική μετάφραση και την κατάστασή μου.

**Κατάσταση ανά ερώτηση:** ✅ έτοιμο · ⚠️ θέλει προσοχή · ❌ δεν υπάρχει ακόμα
_(οι ενδείξεις αντιστοιχούν στις 14/12/2026 και θα αλλάζουν)_

---

## Functional / Λειτουργικά

### 1. Λάθος στοιχεία

> **Try to log in with invalid credentials.**
> Is an appropriate error shown?

Δοκιμάστε σύνδεση με λάθος στοιχεία. Εμφανίζεται κατάλληλο μήνυμα σφάλματος;

**Κατάσταση:** ✅ `Username or Password does not exist`

### 2. Τρεις ενότητες

> **Ask the student to login with valid credentials.**
> Does the profile page consist of three sections as required?

Ζητήστε από τον φοιτητή να συνδεθεί με σωστά στοιχεία. Αποτελείται η σελίδα προφίλ από τρεις ενότητες, όπως απαιτείται;

**Κατάσταση:** ⚠️ τα στοιχεία (Login, ID, XP, Audit ratio) είναι όλα σε **μία** κάρτα. Καλύτερα τρεις ξεκάθαρες ενότητες με τίτλο.

### 3. Ακρίβεια στοιχείων

> **Verify the accuracy of the content/information in the three Sections using GraphiQL.**
> Are the details presented in these sections accurate and correspond to the expected data?

Επαληθεύστε με το GraphiQL την ακρίβεια των πληροφοριών των τριών ενοτήτων. Είναι ακριβείς και ταιριάζουν με τα αναμενόμενα δεδομένα;

**Κατάσταση:** ⚠️ Τα νούμερα ταιριάζουν με το Dashboard (XP **622 kB**, audit ratio **1,3**), επειδή φιλτράρω με `eventId: 200`. Αν ο audit αθροίσει **όλα** τα XP στο GraphiQL, θα βγάλει περίπου 1,85 MB. Πρέπει να μπορώ να εξηγήσω γιατί (τα piscine δεν μετράνε στο σύνολο του Dashboard).

### 4. Τέταρτη ενότητα με γραφήματα

> **Does the profile include a fourth section dedicated to graphical statistics?**
> Does this section contain at least two different graphs created using SVG as specified in the project requirements?

Περιλαμβάνει το προφίλ τέταρτη ενότητα για γραφικά στατιστικά; Περιέχει τουλάχιστον δύο **διαφορετικά** γραφήματα φτιαγμένα με SVG;

**Κατάσταση:** ⚠️ Υπάρχουν δύο γραφήματα SVG, αλλά και τα δύο είναι ραβδογράμματα. Καλό είναι το ένα να είναι άλλου τύπου (π.χ. κυκλικό ή γραμμή).

### 5. Ακρίβεια γραφημάτων

> **Try to validate the accuracy of the information presented in the graphs.**
> Do the graphs display the expected data accurately?

Προσπαθήστε να επαληθεύσετε την ακρίβεια των πληροφοριών των γραφημάτων. Δείχνουν σωστά τα αναμενόμενα δεδομένα;

**Κατάσταση:** ✅ Tooltip με όνομα και XP, ετικέτες σε kB.

### 6. Hosting

> **Try to access the profile from the host domain.**
> Is the profile successfully accessible and hosted online?

Δοκιμάστε να ανοίξετε το προφίλ από το domain του hosting. Είναι προσβάσιμο και φιλοξενείται online;

**Κατάσταση:** ✅ https://christospat.github.io/graphql/

### 7. Logout

> **Log out.**
> Is the logout functionality successful in logging the authenticated user out?

Αποσυνδεθείτε. Λειτουργεί η αποσύνδεση του χρήστη;

**Κατάσταση:** ✅ Να δοκιμαστεί και στη δημοσιευμένη σελίδα.

---

## General / Γενικά

> **Does the project have at least the mandatory queries (nested, normal and using arguments)?**

Έχει το project τουλάχιστον τα υποχρεωτικά ερωτήματα (nested, normal και με ορίσματα);

**Κατάσταση:** ✅

| Είδος | Πού |
|---|---|
| normal | `user { id login }` |
| nested | `object { name }` μέσα στο `transaction` |
| με ορίσματα | `where: { type: { _eq: "xp" }, … }` |

---

## Bonus

| Ερώτηση | Μετάφραση | Κατάσταση |
|---|---|---|
| **+Does the profile showcase additional information beyond the three mandatory sections?** | Δείχνει το προφίλ επιπλέον πληροφορίες πέρα από τις τρεις υποχρεωτικές; | ✅ audit ratio, μπορούν να προστεθούν κι άλλα |
| **+Are there additional graphs featured apart from the required two?** | Υπάρχουν επιπλέον γραφήματα πέρα από τα δύο; | ❌ υποψήφιο: δεξιότητες (`skill_…`) |
| **+Has the student created and utilized their own GraphiQL?** | Έφτιαξε και χρησιμοποίησε ο φοιτητής δικό του GraphiQL; | ❌ |
| **+Does the UI respect the good practices?** | Σέβεται το UI τις καλές πρακτικές; | ✅ κάρτες, συνέπεια, ετικέτες. Λείπει η προσαρμογή σε κινητό |

---

## Σχέδιο

1. 🏷️ Τρεις κάρτες για τα στοιχεία + ενότητα «Στατιστικά»
2. 🍩 Τρίτο γράφημα **άλλου τύπου**
3. 🧪 Δικό μου GraphiQL (bonus)
4. 📱 Προσαρμογή σε κινητό
