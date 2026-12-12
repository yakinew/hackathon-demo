# Hackathon Demo: FastAPI + React

[עברית](#עברית) | [English](#english)

---

<div dir="rtl">

## עברית

### מה זה הפרויקט הזה?

אפליקציית ווב קטנה שבנויה משני חלקים:

- **Backend (צד שרת)**: קוד בפייתון שרץ על המחשב (או על שרת), מחזיק את הנתונים ועונה לבקשות. משתמשים כאן בספרייה **FastAPI**.
- **Frontend (צד לקוח)**: מה שרואים בדפדפן: כפתורים, טפסים ועיצוב. הוא כתוב ב-**React** (ספריית JavaScript), ובונים אותו עם כלי שנקרא **Vite**.

שני החלקים "מדברים" ביניהם דרך **API**: ה-Frontend שולח בקשה לכתובת כמו `/api/hello`, והשרת מחזיר תשובה בפורמט **JSON**.

**הטריק של הפרויקט:** בסוף, שרת הפייתון מגיש גם את ה-API וגם את דפי האתר. לכן מספיק להריץ דבר אחד, והכול עובד.

הפרויקט עובד על **Windows**, **Linux** ו-**Mac**, וכל הפקודות של הפרויקט (`npm run ...`) זהות בכולן. רק שלב ההתקנה של הכלים שונה בין מערכות ההפעלה.

### שלב 1: להתקין את הכלים (פעם אחת)

| כלי | למה צריך אותו | גרסה מינימלית |
|---|---|---|
| Python | להריץ את השרת | 3.10 |
| Node.js (כולל npm) | לבנות ולהריץ את ה-Frontend | 20.19 (מומלץ גרסת LTS העדכנית) |
| VS Code (מומלץ) | עורך קוד עם טרמינל מובנה | |

#### Windows

**הדרך הקלה:** פותחים **PowerShell** (בתפריט התחל מחפשים "PowerShell") ומריצים:

```powershell
winget install -e --id Python.Python.3.13
winget install -e --id OpenJS.NodeJS.LTS
```

**או ידנית:** מורידים ומתקינים מ-[python.org](https://www.python.org/downloads/) ומ-[nodejs.org](https://nodejs.org/) (גרסת LTS).
⚠️ בהתקנה של Python חשוב לסמן את התיבה **"Add python.exe to PATH"** במסך הראשון.

אחרי ההתקנה **סוגרים את החלון ופותחים PowerShell חדש** (אחרת הוא לא "יראה" את הכלים החדשים), ובודקים:

```powershell
py --version
node --version
npm --version
```

#### Linux (Ubuntu / Debian)

פותחים טרמינל (`Ctrl+Alt+T`) ומריצים:

```bash
sudo apt update
sudo apt install -y python3 python3-venv curl
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
```

(את Node מתקינים מ-NodeSource, כי הגרסה שמגיעה עם `apt` בדרך כלל ישנה מדי.)
ב-**Fedora**: `sudo dnf install python3 nodejs`.

בדיקה:

```bash
python3 --version
node --version
npm --version
```

#### Mac

הדרך הכי פשוטה היא [Homebrew](https://brew.sh). אחרי שהוא מותקן, פותחים **Terminal** (`Cmd+Space` ומקלידים Terminal) ומריצים:

```zsh
brew install python node
```

אפשר גם להוריד ישירות מ-[python.org](https://www.python.org/downloads/) ומ-[nodejs.org](https://nodejs.org/). בודקים עם `python3 --version`, `node --version` ו-`npm --version`.

**בכל מערכת:** כל פקודת בדיקה צריכה להדפיס מספר גרסה. אם מופיעה שגיאה כמו `not recognized` או `command not found`, הכלי לא מותקן, או שצריך לסגור ולפתוח מחדש את הטרמינל.

### שלב 2: לפתוח את הפרויקט

1. מורידים את הפרויקט: מחלצים את קובץ ה-zip (ב-Windows: קליק ימני ← **Extract All**), או מריצים `git clone` אם הוא ב-GitHub.
2. **הדרך המומלצת:** פותחים את התיקייה ב-VS Code (**File ← Open Folder**), ואז פותחים טרמינל מובנה (**Terminal ← New Terminal**). הטרמינל ייפתח ישר בתוך תיקיית הפרויקט.
3. בלי VS Code: פותחים טרמינל ונכנסים לתיקייה עם `cd`, למשל:

```text
cd Downloads\hackathon-demo      (Windows)
cd ~/Downloads/hackathon-demo    (Linux / Mac)
```

### שלב 3: התקנה ראשונה של הפרויקט

```text
npm run setup
```

הפקודה הזו:

1. בודקת שהגרסאות של Node ושל Python מתאימות, ואם לא, מסבירה מה לעשות.
2. יוצרת **סביבה וירטואלית** של פייתון בתיקייה `.venv`, מעין "קופסה" פרטית שהספריות של הפרויקט מותקנות בתוכה בלי ללכלך את שאר המחשב.
3. מתקינה לתוכה את FastAPI ו-uvicorn (השרת שמריץ את FastAPI).
4. מתקינה את חבילות ה-JavaScript לתיקיות `node_modules`.

זה לוקח דקה או שתיים. צריך לעשות את זה רק פעם אחת, או שוב אם מישהו הוסיף ספרייה חדשה.

### שלב 4: הרצה, פקודה אחת להכול

```text
npm start
```

פותחים בדפדפן את **http://localhost:8000** ורואים את האתר.

מה קרה מאחורי הקלעים: ה-Frontend "נבנה" (קוד ה-React הפך לקבצי HTML/JS/CSS רגילים בתיקייה `frontend/dist`), ואז שרת הפייתון עלה והתחיל להגיש גם אותם וגם את ה-API.

לעצירה לוחצים `Ctrl+C` בטרמינל (בכל מערכת, גם במק). ב-Windows ייתכן שתופיע השאלה `Terminate batch job (Y/N)?`: עונים `Y`.

**בונוס:** בכתובת **http://localhost:8000/docs** יש דף אוטומטי של FastAPI שמציג את כל ה-API, ואפשר לנסות ממנו כל endpoint בלחיצה.

### מצב פיתוח: כשכותבים קוד

ב-`npm start` כל שינוי ב-Frontend דורש לעצור ולהריץ מחדש, וזה מעצבן כשעובדים. בזמן פיתוח מריצים במקום זה:

```text
npm run dev
```

ופותחים את **http://localhost:5173** (שימו לב: פורט אחר!).

עכשיו רצים שני שרתים במקביל, באותו טרמינל:

- **api** (בכחול): שרת הפייתון על פורט 8000. כל שמירה של קובץ פייתון מפעילה אותו מחדש אוטומטית.
- **web** (בירוק): שרת הפיתוח של Vite על פורט 5173. כל שמירה של קובץ React מתעדכנת בדפדפן מיד, בלי לרענן.

Vite מעביר כל בקשה שמתחילה ב-`/api` לשרת הפייתון, כך שמבחינת הדפדפן הכול מגיע מאותו מקום.

**לסיכום:** `npm run dev` לעבודה, `npm start` להצגה (דמו).

### גישה מהטלפון או ממחשב אחר ברשת

כברירת מחדל השרת זמין רק מהמחשב שלכם (`localhost`), כדי שאף אחד אחר ברשת לא יוכל להיכנס אליו. כדי לפתוח את האתר מהטלפון, או להציג אותו ממחשב של חבר לצוות, משתמשים בגרסת `:lan` של הפקודות:

```text
npm run start:lan     ← כמו npm start, אבל פתוח לרשת
npm run dev:lan       ← כמו npm run dev, אבל פתוח לרשת
```

הפקודה מדפיסה בטרמינל את הכתובת לפתיחה, למשל `http://192.168.1.23:8000` (ב-`dev:lan` הכתובת מופיעה בשורה `Network`, עם פורט 5173). מקלידים את הכתובת הזו בדפדפן של הטלפון.

**חשוב לדעת:**
- הטלפון והמחשב צריכים להיות **מחוברים לאותה רשת Wi-Fi**.
- **Windows** יקפיץ חלון של חומת האש (Firewall) בהרצה הראשונה. מאשרים גישה, לפחות ל-**Private networks**. אם ה-Wi-Fi מוגדר ב-Windows כרשת **Public**, החיבור ייחסם.
- **ברשתות של מכללות, אירועים ובתי קפה** החיבור בין מכשירים לרוב חסום (Client Isolation). אם זה לא עובד, הדרך הכי פשוטה היא לפתוח **נקודה חמה (Hotspot) בטלפון** ולחבר אליה את המחשב.
- כל מי שמחובר לאותה רשת יכול להיכנס לאתר, אז משתמשים בזה רק כשצריך.

### מבנה התיקיות

```text
hackathon-demo/
├── package.json          ← כל הפקודות (setup, dev, start)
├── scripts/              ← סקריפטים שגורמים לפקודות לעבוד בכל מערכת הפעלה
├── backend/
│   ├── main.py           ← קוד השרת: ה-API + הגשת האתר
│   └── requirements.txt  ← רשימת ספריות הפייתון
└── frontend/
    ├── index.html        ← דף ה-HTML הראשי
    ├── vite.config.js    ← הגדרות Vite (כולל הפניית /api לפייתון)
    ├── package.json      ← רשימת ספריות ה-JavaScript
    └── src/
        ├── App.jsx       ← הממשק עצמו (React)
        ├── App.css       ← העיצוב
        └── main.jsx      ← נקודת הכניסה של React
```

### תרגיל: להוסיף endpoint חדש

**1. בצד השרת:** ב-`backend/main.py`, מוסיפים פונקציה **לפני** החלק של `api_not_found`:

```python
@app.get("/api/dice")
def roll_dice() -> dict[str, int]:
    import random
    return {"value": random.randint(1, 6)}
```

בודקים בדפדפן: http://localhost:5173/api/dice (במצב dev).

**2. בצד הלקוח:** ב-`frontend/src/App.jsx`, בתוך הפונקציה `App`, מוסיפים:

```jsx
const [dice, setDice] = useState(null);
const rollDice = () => api("/dice").then((d) => setDice(d.value));
```

ובתוך ה-`return`, למשל מתחת לכרטיס הראשון:

```jsx
<section className="card">
  <h2>קובייה</h2>
  <button onClick={rollDice}>הטל</button>
  {dice && <p className="hello">יצא: {dice}</p>}
</section>
```

שומרים, והכרטיס מופיע בדפדפן מיד.

### תקלות נפוצות

| מה רואים | מה לעשות |
|---|---|
| Windows, PowerShell: `npm.ps1 cannot be loaded because running scripts is disabled` | מריצים פעם אחת `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` ועונים `Y`. או פשוט עובדים מ-**Command Prompt** (cmd) במקום PowerShell. |
| `not recognized` / `command not found` | הכלי לא מותקן או לא נוסף ל-PATH. חוזרים לשלב 1, וסוגרים ופותחים מחדש את הטרמינל (וגם את VS Code). |
| Windows: הקלדת `python` פותחת את Microsoft Store | Python לא מותקן כמו שצריך. מתקינים לפי שלב 1. הסקריפט משתמש ב-`py`, שמגיע עם ההתקנה הרשמית. |
| Linux: `Could not create the virtual environment` | מריצים `sudo apt install python3-venv` ואז שוב `npm run setup`. |
| `Python environment not found` | עוד לא הרצתם `npm run setup`. |
| `Address already in use` / `port is already in use` | משהו כבר תופס את הפורט (אולי הרצה קודמת שלא נסגרה). הכי פשוט: לסגור את כל הטרמינלים ולנסות שוב. אחרת: **Windows**: `netstat -ano \| findstr :8000`, ואז `taskkill /PID <המספר שבסוף השורה> /F`. **Linux / Mac**: `lsof -ti :8000 \| xargs kill`. (אותו דבר עם 5173.) |
| הטלפון לא מצליח להיכנס לכתובת | בודקים שהרצתם `start:lan` או `dev:lan` (ולא את הרגילות), שהטלפון על אותו Wi-Fi, ושאישרתם את חומת האש ב-Windows. ברשת ציבורית: נקודה חמה מהטלפון (ראו "גישה מהטלפון"). |
| הדף כותב "Frontend not built yet" | הרצתם את השרת בלי לבנות. השתמשו ב-`npm start`, שבונה ומריץ. |
| שיניתי קוד React ולא רואים שינוי ב-8000 | ב-`npm start` צריך לעצור ולהריץ מחדש. בזמן עבודה עדיף `npm run dev` ופורט 5173. |
| הרשימה התרוקנה | היא נשמרת רק בזיכרון של השרת, ולכן מתאפסת בכל הפעלה מחדש. לשמירה קבועה צריך מסד נתונים (למשל SQLite). |
| שגיאה אדומה בדפדפן | פותחים את כלי המפתחים (`F12` ב-Windows/Linux, `Cmd+Option+I` במק), ובלשונית **Console** רואים את פרטי השגיאה. |

</div>

---

## English

### What is this project?

A small web app made of two parts:

- **Backend (server side)**: Python code that runs on your computer (or a server), holds the data and answers requests. It uses the **FastAPI** library.
- **Frontend (client side)**: what you see in the browser: buttons, forms and styling. It's written in **React** (a JavaScript library) and built with a tool called **Vite**.

The two parts talk to each other through an **API**: the frontend sends a request to an address like `/api/hello`, and the server replies with **JSON**.

**The trick in this project:** in the end, the Python server serves both the API and the web pages. So you run one thing, and everything works.

The project works on **Windows**, **Linux** and **Mac**, and all of its commands (`npm run ...`) are the same on all of them. Only installing the tools differs between operating systems.

### Step 1: Install the tools (once)

| Tool | Why you need it | Minimum version |
|---|---|---|
| Python | To run the server | 3.10 |
| Node.js (includes npm) | To build and run the frontend | 20.19 (latest LTS recommended) |
| VS Code (recommended) | Code editor with a built-in terminal | |

#### Windows

**The easy way:** open **PowerShell** (search for "PowerShell" in the Start menu) and run:

```powershell
winget install -e --id Python.Python.3.13
winget install -e --id OpenJS.NodeJS.LTS
```

**Or manually:** download and install from [python.org](https://www.python.org/downloads/) and [nodejs.org](https://nodejs.org/) (LTS version).
⚠️ When installing Python, make sure to check **"Add python.exe to PATH"** on the first screen.

After installing, **close the window and open a new PowerShell** (otherwise it won't "see" the new tools), then check:

```powershell
py --version
node --version
npm --version
```

#### Linux (Ubuntu / Debian)

Open a terminal (`Ctrl+Alt+T`) and run:

```bash
sudo apt update
sudo apt install -y python3 python3-venv curl
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
```

(Node is installed from NodeSource because the version that comes with `apt` is usually too old.)
On **Fedora**: `sudo dnf install python3 nodejs`.

Check:

```bash
python3 --version
node --version
npm --version
```

#### Mac

The easiest way is [Homebrew](https://brew.sh). Once it's installed, open **Terminal** (`Cmd+Space`, type Terminal) and run:

```zsh
brew install python node
```

You can also download them directly from [python.org](https://www.python.org/downloads/) and [nodejs.org](https://nodejs.org/). Check with `python3 --version`, `node --version` and `npm --version`.

**On every system:** each check command should print a version number. If you see an error like `not recognized` or `command not found`, the tool isn't installed, or you need to close and reopen the terminal.

### Step 2: Open the project

1. Get the project: extract the zip file (on Windows: right-click → **Extract All**), or run `git clone` if it's on GitHub.
2. **Recommended:** open the folder in VS Code (**File → Open Folder**), then open the built-in terminal (**Terminal → New Terminal**). The terminal opens right inside the project folder.
3. Without VS Code: open a terminal and go into the folder with `cd`, for example:

```text
cd Downloads\hackathon-demo      (Windows)
cd ~/Downloads/hackathon-demo    (Linux / Mac)
```

### Step 3: First-time project setup

```text
npm run setup
```

This command:

1. Checks that your Node and Python versions are recent enough, and if not, explains what to do.
2. Creates a Python **virtual environment** in the `.venv` folder: a private "box" where the project's libraries are installed without cluttering the rest of your computer.
3. Installs FastAPI and uvicorn (the server that runs FastAPI) into it.
4. Installs the JavaScript packages into `node_modules` folders.

It takes a minute or two. You only need to do it once, or again if someone adds a new library.

### Step 4: Run it, one command for everything

```text
npm start
```

Open **http://localhost:8000** in your browser and you'll see the site.

What happened behind the scenes: the frontend was "built" (the React code was turned into plain HTML/JS/CSS files in `frontend/dist`), and then the Python server started and began serving both those files and the API.

To stop, press `Ctrl+C` in the terminal (on every system, Mac included). On Windows you may be asked `Terminate batch job (Y/N)?`: answer `Y`.

**Bonus:** **http://localhost:8000/docs** is an automatic FastAPI page that lists the whole API and lets you try each endpoint with a click.

### Development mode: while writing code

With `npm start`, every frontend change means stopping and running again, which gets annoying while you work. During development, run this instead:

```text
npm run dev
```

and open **http://localhost:5173** (note: a different port!).

Now two servers run side by side in the same terminal:

- **api** (blue): the Python server on port 8000. Every time you save a Python file, it restarts automatically.
- **web** (green): Vite's dev server on port 5173. Every time you save a React file, the browser updates instantly, without refreshing.

Vite forwards every request starting with `/api` to the Python server, so from the browser's point of view everything comes from the same place.

**In short:** `npm run dev` for working, `npm start` for presenting (the demo).

### Access from a phone or another computer on the network

By default the server is reachable only from your own computer (`localhost`), so nobody else on the network can get in. To open the site on your phone, or show it from a teammate's computer, use the `:lan` version of the commands:

```text
npm run start:lan     ← like npm start, but open to the network
npm run dev:lan       ← like npm run dev, but open to the network
```

The command prints the address to open in the terminal, for example `http://192.168.1.23:8000` (with `dev:lan` it appears on the `Network` line, with port 5173). Type that address into your phone's browser.

**Good to know:**
- The phone and the computer must be **on the same Wi-Fi network**.
- **Windows** shows a Firewall popup on the first run. Allow access, at least for **Private networks**. If Windows has your Wi-Fi set as a **Public** network, the connection will be blocked.
- **On college, event and café networks**, devices usually can't reach each other (Client Isolation). If it doesn't work, the simplest fix is to turn on a **hotspot on your phone** and connect the computer to it.
- Anyone on the same network can open the site, so use this only when you need it.

### Folder structure

```text
hackathon-demo/
├── package.json          ← all the commands (setup, dev, start)
├── scripts/              ← helper scripts that make the commands work on every OS
├── backend/
│   ├── main.py           ← server code: the API + serving the site
│   └── requirements.txt  ← list of Python libraries
└── frontend/
    ├── index.html        ← the main HTML page
    ├── vite.config.js    ← Vite settings (including forwarding /api to Python)
    ├── package.json      ← list of JavaScript libraries
    └── src/
        ├── App.jsx       ← the UI itself (React)
        ├── App.css       ← the styling
        └── main.jsx      ← React's entry point
```

### Exercise: add a new endpoint

**1. Server side:** in `backend/main.py`, add a function **before** the `api_not_found` part:

```python
@app.get("/api/dice")
def roll_dice() -> dict[str, int]:
    import random
    return {"value": random.randint(1, 6)}
```

Check it in the browser: http://localhost:5173/api/dice (in dev mode).

**2. Client side:** in `frontend/src/App.jsx`, inside the `App` function, add:

```jsx
const [dice, setDice] = useState(null);
const rollDice = () => api("/dice").then((d) => setDice(d.value));
```

And inside the `return`, for example below the first card:

```jsx
<section className="card">
  <h2>Dice</h2>
  <button onClick={rollDice}>Roll</button>
  {dice && <p className="hello">You got: {dice}</p>}
</section>
```

Save, and the card shows up in the browser right away.

### Common problems

| What you see | What to do |
|---|---|
| Windows, PowerShell: `npm.ps1 cannot be loaded because running scripts is disabled` | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once and answer `Y`. Or just use **Command Prompt** (cmd) instead of PowerShell. |
| `not recognized` / `command not found` | The tool isn't installed or isn't on the PATH. Go back to Step 1, then close and reopen the terminal (and VS Code). |
| Windows: typing `python` opens the Microsoft Store | Python isn't installed properly. Install it as in Step 1. The setup script uses `py`, which comes with the official installer. |
| Linux: `Could not create the virtual environment` | Run `sudo apt install python3-venv`, then `npm run setup` again. |
| `Python environment not found` | You haven't run `npm run setup` yet. |
| `Address already in use` / `port is already in use` | Something is already using the port (maybe an earlier run that didn't close). Simplest fix: close all terminals and try again. Otherwise: **Windows**: `netstat -ano \| findstr :8000`, then `taskkill /PID <number at the end of the line> /F`. **Linux / Mac**: `lsof -ti :8000 \| xargs kill`. (Same for 5173.) |
| The phone can't open the address | Make sure you ran `start:lan` or `dev:lan` (not the regular ones), the phone is on the same Wi-Fi, and you allowed the Windows Firewall prompt. On a public network: use a phone hotspot (see "Access from a phone"). |
| The page says "Frontend not built yet" | You ran the server without building. Use `npm start`, which builds and runs. |
| I changed React code and see no change on 8000 | With `npm start` you need to stop and run again. While working, prefer `npm run dev` and port 5173. |
| The list is empty again | It's kept only in the server's memory, so it resets on every restart. For permanent storage you need a database (e.g. SQLite). |
| A red error in the browser | Open developer tools (`F12` on Windows/Linux, `Cmd+Option+I` on Mac); the **Console** tab shows the error details. |
