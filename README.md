# Replay Check v3.2 for CodeHS

Replay Check reads the keystroke logs behind CodeHS **Academic Integrity > Code Replay** and the run history in **Code History**. It puts every coding assignment for one student into a single table and compares each assignment with that student's own other work. It looks for two patterns:

- **Drip typing:** a tool types pasted code into the editor one key at a time so it looks hand-typed.
- **Copying from another screen:** a student hand-types AI-written code from a phone or a second screen.

It runs only in your browser on the CodeHS page and uses your own CodeHS teacher login. It doesn't send anything anywhere.

## Install (pick one)

**Option A: Chrome extension.** This puts a button on every Code Replay page.
1. Unzip this folder somewhere permanent (Chrome loads the extension from that folder).
2. Go to `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose the `extension` folder.
4. Open a Code Replay page. A blue **Replay Check** button appears in the bottom-right corner.
5. To update later, replace the files and click the reload arrow on the extension card.

District-managed Chrome sometimes blocks Developer mode. If it does, use Option B.

**Option B: Bookmark.** This works anywhere.
1. Open `Replay_Check_v3_installer.html` in Chrome.
2. Show the bookmarks bar (Ctrl+Shift+B) and drag the **Replay Check v3.2** button onto it.
3. Already have an older bookmark? Right-click it, choose **Edit**, and paste the address from the box on the installer page.

## Use

1. In CodeHS, go to **Academic Integrity > Code Replay**. Pick the section, the assignment you're checking, and the student.
2. Click **Replay Check**. Type a unit range such as `5-10` (or leave it blank for all), then click **Scan**. With "count runs" ticked, a 60-assignment range takes about a minute.
3. Read the panel from the top down:
   - **Sign cards:** the drip-typer and copied-from-another-screen signs for the assignment open on the page, plus the assignments with the most signs. Hover over a sign to see the numbers behind it.
   - **Pinned rows:** the student's average and median for every column stay visible while you scroll.
   - **Table:** red means unusual in the suspicious direction for this student, yellow means unusual the other way, and darker means further out. Hover over a cell for the student's typical value. Click a header to sort. Click an assignment name to open its replay in a new tab.
4. Use **flagged only** to hide ordinary rows. Use **Columns** to tick the columns you want to see; your choice is remembered next time. **Key columns**, **Show all** and **Hide all** are shortcuts.
5. Check **Started** under Longest stint. It shows the day and time the biggest stretch of typing began, and it turns purple when that was off-hours. Click **Flag times** to set your school day (start, end and school days) and to add your own watch windows, such as 10 PM to 5 AM or weekends. A window can cross midnight. An off-hours stint of 300+ characters is also noted in Flags, with the reason (a note, not a sign). Your times are saved in your browser only.
6. **Copy for Sheets** copies the visible columns, with the student's average and median on top. Click a cell in Google Sheets and press Ctrl+V; each value lands in its own cell. **Download CSV** saves the same columns as a .csv file (Google Sheets: File > Import > Upload).
7. Drag the blue title bar to move the panel. Use **–** to minimize it.

## The signs

**Drip-typer signs (0–4)**
- **Fast typo fixes:** at least half of 8 or more typos are fixed in under 300 ms. People usually take 400 ms or more to notice and fix a typo. Drip tools insert fake typos and fix them almost immediately.
- **Runaway indent:** indentation reaches 24 or more spaces and is more than double anything else the student has typed. The editor indents automatically, and a tool typing pre-indented code adds spaces on top of that.
- **Restarts:** the file is cleared from line 1 and retyped two or more times.
- **Machine-even rhythm:** keystroke timing is far more even than usual for this student.

**Copied-from-another-screen signs (0–4).** These are judged only when the longest stint is big for this student: 600 or more characters *and* at least twice their typical assignment. A short program written in one go doesn't count.
- **Large stint:** half or more of all the typing happens in one unbroken stretch, with no gap over 90 seconds.
- **Few errors in stint:** backspaces inside that stretch are under 40% of the student's usual rate.
- **No runs in stint:** the student never ran the program during 5 or more minutes of typing.
- **Straight top-to-bottom:** almost no edits to earlier lines inside the stretch.

A row turns red when it has 2 or more drip signs, 3 or more copy signs (including a large stint), any outside paste, a program 3× the student's largest other one, or 2 or more red cells.

## Read the results with care

- Each sign is a reason to watch the replay, not proof. Compare the student with their own earlier work, watch the replay, and talk with the student. For example, ask them to explain or rewrite part of the code in front of you.
- The copy signs describe careful, linear, untested typing. A strong student who plans on paper can produce the same pattern, so ask them to walk you through the code.
- Short assignments have only a few typos, so their typo statistics are noisy. Look at the pattern across the student's assignments.
- The copied data contains student names and records. Keep it in school accounts.

## Columns

| Column | Meaning |
|---|---|
| Chars | Characters typed one key at a time |
| Runs | Times the program was run (from Code History) |
| Chars / run | Characters typed per run |
| Longest stint: Chars, % of all, Min | The biggest unbroken stretch of typing (no gap over 90 s) |
| Longest stint: Started | Day, date and time that stretch began; purple = off-hours, as set under Flag times |
| Longest stint: Runs | Runs during that stretch (run times are recorded to the minute) |
| Longest stint: BS /100, Revisits /100 | Backspaces, and edits to earlier lines, per 100 characters inside the stretch |
| BS /100, Typos /100, Revisits /100, Pauses /100 | The same measures for the whole assignment; pauses are 5–60 s gaps |
| Fix ms, % <300ms | Typo-fix timing |
| Letter ms, CV | Typing speed and how even the rhythm is |
| Indent, Wipes | Drip-typing marks |
| Pastes, Outside | Paste events; "Outside" means copied from outside CodeHS |
| Drip, Copy | Sign counts out of 4; hover for which signs |
