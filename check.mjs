// Run: node check.mjs. Tests the mail reading between the college markers in index.html. All rows are made up.
import fs from "node:fs"; import assert from "node:assert/strict";
const html = fs.readFileSync(new URL("index.html", import.meta.url), "utf8"), src = html.split("/* college:start */")[1].split("/* college:end */")[0];
const { WANT, mailText, splitQuote, forMe, divsIn, dateIn, hasTime, seat, cleanItem, fold, courseIn, clock, factsOf, rankOf, linksIn, bellMails, STUDY, tallyOf, labelsOf, mailFits, MAILSORT } = new Function(src + ";return{WANT,mailText,splitQuote,forMe,divsIn,dateIn,hasTime,seat,cleanItem,fold,courseIn,clock,factsOf,rankOf,linksIn,bellMails,STUDY,tallyOf,labelsOf,mailFits,MAILSORT}")();

const t = mailText(`<style>p{}</style><p>Dear&nbsp;All, 5 &lt; 6</p><table><tr><td><p>1</p></td><td>Tue</td><td>15-Dec-26</td><td></td></tr><tr><td>2</td><td>Fri</td><td>18-Dec-26</td></tr></table>Bye`);
assert.equal(t, "Dear All, 5 < 6\n1 | Tue | 15-Dec-26\n2 | Fri | 18-Dec-26\nBye");
const q = splitQuote("Please note\nFrom: A B\nSent: Monday\nTo: MBA_DIV_A; MBA_DIV_B\nSubject: x\nQuiz on 15 Oct");
assert.deepEqual(q, { own: "Please note", quote: "Quiz on 15 Oct" });

assert.deepEqual([...divsIn("Divisions A to C and Div: G & H")].sort(), ["A", "B", "C", "G", "H"]);
assert.deepEqual([...divsIn("The division is closed. A quiz follows")], []);
assert.equal(forMe("Dear all\nDiv: G ( & )\n1 | 15 Dec | 504\nDiv: H ( & )\n1 | 16 Dec | 604\nDiv A quiz at 9 am in 502\nDiv G and H quiz at 10 am\nRegards", "H"), "Dear all\nDiv: H ( & )\n1 | 16 Dec | 604\nDiv G and H quiz at 10 am\nRegards");

const at = "2026-10-12T05:55:00.000Z", mail = "will now be scheduled on Friday, October 16 between 8.05 and 8.25 am and the test on Friday 23rd October from 5.30pm to 6.30pm";
assert.ok(dateIn(mail, "2026-10-16", at) && dateIn(mail, "2026-10-23", at)); assert.ok(!dateIn(mail, "2026-10-15", at)); assert.ok(!dateIn("Monday 16 October", "2026-10-16", at));
assert.ok(dateIn("5 | Tue | 5-Jan-27 | 3:40", "2027-01-05", "2026-12-14T00:00:00Z")); assert.ok(dateIn("on 15th, 16th and 17th October", "2026-10-15", at)); assert.ok(dateIn("16/10/2026", "2026-10-16", at)); assert.ok(dateIn("class tomorrow", "2026-10-13", at));
assert.ok(!dateIn("16 October 2026", "2027-10-16", at), "too far away");
assert.ok(dateIn("class on Saturday at 9 am", "2026-10-17", at)); assert.ok(!dateIn("class on Saturday 24th October", "2026-10-17", at) && !dateIn("class on Saturday, Oct 24", "2026-10-17", at) && dateIn("class on Saturday 24th October", "2026-10-24", at), "a weekday with a date beside it means that date");
assert.ok(hasTime(mail, "08:05") && hasTime(mail, "08:25") && hasTime(mail, "17:30")); assert.ok(!hasTime(mail, "05:30")); assert.ok(hasTime("02:00:00 PM", "14:00") && hasTime("3 to 4 pm", "15:00") && hasTime("2330 hrs", "23:30")); assert.ok(!hasTime("3 pm", "03:00"));

const list = "Quiz 2 seating, 18 Nov\n80000000001 H001 ONE STUDENT 503\n80000000002 H002 TWO STUDENT\nH002\n504\n80000000003 H003 THREE 505";
assert.equal(seat(list, { sap: "80000000001" }), "503"); assert.equal(seat(list, { roll: "H002" }), "504"); assert.equal(seat(list, { roll: "H009" }), "");

const m = { from: "Office", link: "https://example.com/1", at }, C = ["Operations Management"];
const a = cleanItem({ type: "quiz", course: "operations management", label: "Quiz 1", title: "Quiz 1", date: "2026-10-16", start: "8:05", end: "09:99", room: "504", max: "15" }, m, mail + " Room 504", C);
assert.equal(a.key, "operations management|quiz|quiz 1"); assert.equal(a.course, C[0]); assert.equal(a.start, "08:05"); assert.equal(a.max, 15); assert.equal(a.check, "");
assert.match(cleanItem({ type: "quiz", course: C[0], label: "Quiz 1", date: "2026-10-19" }, m, mail, C).check, /isn't written/); assert.equal(cleanItem({ type: "party" }, m, mail, C), null);

const later = { ...a, date: "2026-10-20", start: "", end: "", room: "", max: null, title: "Quiz 1 moved", at: "2026-10-14T00:00:00Z" };
const f = fold([a], [later]); assert.equal(f.length, 1); assert.equal(f[0].date, "2026-10-20"); assert.equal(f[0].room, "", "a moved quiz forgets its old room"); assert.equal(f[0].max, 15);
assert.deepEqual(fold([later], [a])[0].date, "2026-10-20", "an older mail read later changes nothing"); assert.equal(fold([a], [{ ...a, off: true, at: later.at }]).length, 0);
const cls = (date, start) => ({ key: `cap|class|${date}|${start}`, type: "class", course: "Cap", date, start, at });
assert.equal(fold([cls("2027-01-16", "11:50")], [cls("2027-01-16", "14:00")]).length, 2, "two sessions in a day stay apart");
assert.deepEqual(fold([cls("2027-01-16", "11:50")], [{ ...cls("2027-01-16", ""), key: "cap|cancelled|x", type: "cancelled", at: later.at }]).map(x => x.type), ["cancelled"]);
const due = (k, start) => ({ key: "cap|deadline|" + k, type: "deadline", course: "Cap", title: k, date: "2027-01-15", start, at }); assert.equal(fold([due("round 7", "23:30")], [due("round 8", "13:10"), due("assignment 7", "")]).length, 3);
const L = { link: "https://example.com/9" }; assert.equal(fold([{ ...due("round 8", "13:10"), ...L }], [{ ...due("capstone round 8", "13:10"), ...L }]).length, 1, "same mail read twice"); assert.equal(fold([], [{ ...due("assignment 1", "23:59"), ...L }, { ...due("assignment 2", "23:59"), ...L }]).length, 2);
assert.ok(WANT.test("OB 2 Quiz 2 - Seating Arrangment") && WANT.test("VRCM - extra class") && !WANT.test("Canteen menu"));
const W = [" cf =Corporate Finance", " production and operations =POM", " pom =POM", " sm =Strategic Management", " negotiation=Negotiations", " a teacher =Corporate Finance", "=broken", " x ="], K = ["Corporate Finance", "Production & Operations Management", "Strategic Management", "Negotiations: Skills"], at1 = (...x) => courseIn(x, W, K);
assert.equal(at1("CF_CO_2026.pdf"), K[0]); assert.equal(at1("Fw: POM1 slides"), K[1], "the folder's short name becomes the name on your list"); assert.equal(at1("Negotiations workshop"), K[3]); assert.equal(at1("strategic mgmt case"), K[2]);
assert.equal(at1("CF and SM quiz", "Corporate Finance"), "", "two courses in one place: a person decides"); assert.equal(at1("Fw: Inform", undefined, "A Teacher a.teacher@example.com"), K[0]); assert.equal(at1("Canteen menu", "Smart class", "cfo@example.com"), "");
assert.equal(courseIn(["Corporate Finance case"], [], K), K[0], "works without the word list"); assert.equal(courseIn(["CF case"], [], []), "");
// Files that are only linked
const od = "https://college-my.sharepoint.com/:b:/g/personal/a_b/", A = (u, t) => `<b><a class="x" href="${u}">${t}</a></b>`;
assert.deepEqual(linksIn(A(od + "T1?xsdata=me&amp;sdata=1", "Session_1 <i>Case</i> &amp; Note.pdf") + A(od + "T2?x=1", "Session_1 Case &amp; Note 1.pdf") + A(od + "T3", "Other 1.pdf") + A(od + "T4", od + "T4") + A("https://drive.google.com/file/d/9/view?usp=a&amp;b=2", "Deck")
  + A("https://docs.google.com/forms/d/1", "Form") + A("https://example.com/a.pdf", "a.pdf") + A("http://college-my.sharepoint.com/:b:/x", "plain http") + A("https://evil.com/?https://a.sharepoint.com/", "trick.pdf") + A("https://sharepoint.com.evil.com/a", "trick2.pdf") + A("javascript:alert(1)", "x.pdf")),
  [{ name: "Session_1 Case & Note.pdf", link: od + "T1" }, { name: "Other 1.pdf", link: od + "T3" }, { name: "Shared link, college-my.sharepoint.com", link: od + "T4" }, { name: "Deck", link: "https://drive.google.com/file/d/9/view?usp=a&b=2" }], "tracking and repeats go, other sites are ignored");
assert.deepEqual(linksIn(null), []);
{ const S = u => "https://apc01.safelinks.protection.outlook.com/?url=" + encodeURIComponent(u) + "&amp;data=05%7Cme%40example.com&amp;reserved=0", H = "https://hbsp.harvard.edu/tu/";
  assert.deepEqual(linksIn("<p>Please receive the case links</p><table><tr><td><p>Alpha Widgets (A)</p></td><td><p>111111-PDF-ENG</p></td><td><p>" + A(S(H + "a1"), H + "a1") + "</p></td></tr><tr><td><p>Beta Yard, Student Spreadsheet</p></td><td><p>W2-XLS-ENG</p></td><td><p>" + A(S(H + "b2"), H + "b2") + "</p></td></tr></table>"),
    [{ name: "Alpha Widgets (A)", link: H + "a1" }, { name: "Beta Yard, Student Spreadsheet", link: H + "b2" }], "Safe Links are unwrapped, and a bare address takes the title beside it");
  assert.deepEqual(linksIn("<ol><li><b>Gamma Sales</b><br />Case No.: 3-PDF-ENG<br />Link: " + A(S(H + "c3"), H + "c3") + "</li></ol><p>Here is the link:</p>" + A(S(H + "d4"), H + "d4") + A(S("https://evil.com/x"), "x.pdf") + A("https://evil.com/?url=" + encodeURIComponent(H + "e5"), "e5")),
    [{ name: "Gamma Sales", link: H + "c3" }, { name: "Shared link, hbsp.harvard.edu", link: H + "d4" }], "a lead-in line is not a name, and only Outlook itself is unwrapped"); }
// Sorting without Claude
assert.equal(splitQuote("Quiz details\nDate: 18 Nov").own, "Quiz details\nDate: 18 Nov", "a date line in the mail itself is kept");
assert.deepEqual(["8.05 and 8.25 am", "11.50am to 1.10pm", "11 to 1 pm", "12 to 1 pm", "03:40:00 PM", "1430 hrs", "doors close after 8am", "15 marks"].map(clock), ["08:05", "11:50", "11:00", "12:00", "15:40", "14:30", "", ""]);
const got = "2026-11-17", F = (subject, body, x = {}) => factsOf({ subject, summary: "", got, ...x }, body, "H", x.today), R = (f, today = got) => f ? rankOf(f, today, got) : "info", banner = "***** THE E-MAIL BELOW IS FROM AN EXTERNAL SOURCE, PLEASE DO NOT OPEN ATTACHMENTS *****";
const qz = F("RE: OB Quiz 2 - Seating", "Please receive the seating\nFrom: Office\nSent: Monday, 16 November 2026 10:00\nTo: All\nSubject: OB Quiz 2\nThe quiz is tomorrow.\nDate: Wednesday, 18 November 2026\nTime: 7:50 AM to 8:20 AM");
assert.deepEqual([qz.kind, qz.due, qz.time, qz.what, R(qz), R(qz, "2026-11-19")], ["exam", "2026-11-18", "07:50", "OB Quiz 2 - Seating", "urgent", "info"], "reads the quoted date, not its 'tomorrow'");
const ex = F("VRCM - extra class", "Extra class is scheduled on Saturday 28th November:\nDIV B – 3.40pm to 5pm\nDIV H – 11.50am to 1.10pm"); assert.deepEqual([ex.kind, ex.due, ex.time, R(ex)], ["class", "2026-11-28", "11:50", "deadline"], "only your division's time");
const tb = t => F("Schedule for Simulation", "1 | Tue | 17-Nov-2026 | 03:40:00 PM | 604\n2 | Fri | 20-Nov-2026 | 05:15:00 PM | 403", { today: t }); assert.deepEqual([tb(got).due, tb("2026-11-18").due, tb("2026-11-18").time, tb("2026-12-01").due], ["2026-11-17", "2026-11-20", "17:15", "2026-11-17"], "a schedule rolls on to its next date");
const fb = F("End term feedback on portal", "Last reminder, link will be deactivated by 2pm"); assert.deepEqual([fb.kind, fb.due, fb.time, R(fb)], ["admin", got, "14:00", "urgent"]);
assert.equal(R(F("Round 1 Submission - 3 days left", banner + " Submit by 18 November 2026")), "info", "mail from outside never shouts"); assert.equal(R(F("Registrations close tomorrow | Club talk", "The deadline is tomorrow")), "info", "nor does club mail");
assert.equal(F("Re: Corporate Project", "The deadline is 20 November 2026, 12:00 PM").due, "2026-11-20", "but its date still shows"); assert.equal(R(F("Quiz marks", "Please find your marks")), "info"); assert.equal(F("Canteen menu", "Dosa today"), null); assert.equal(F("Security: You have messages in quarantine", banner + " Held as of 18/11/2026. You must review them."), null); assert.equal(F("Your login passcode", "Use it by 18 November 2026"), null);
const nd = F("Quiz 3 guidelines", "Read these carefully"); assert.deepEqual([R(nd), R(nd, "2026-11-21")], ["deadline", "info"], "no date: asks for three days, then stops");
assert.equal(R(F("Civic internship", "Each student is required to meet the mentor before January 20, 2027 (Wednesday).")), "deadline");
// "./" here means the whole github.io site, which is what College uses, and browsers would then take the two for one app.
assert.equal(JSON.parse(fs.readFileSync(new URL("manifest.webmanifest", import.meta.url), "utf8")).id, "/mail-dashboard/");
// What College's bell is told
assert.deepEqual(["Pre-read_Session_2.pdf", "Session_7.pptx", "Fee circular.pdf", "Placement notice"].map(STUDY), [true, true, false, false]);
{
  const T = "2026-12-16", r = (id, level, kind, x = {}) => ({ id, subject: "Re: " + id, from: "Office", link: "https://example.com/" + id, at, got: T, e: { level, kind, ...x.e }, ...x.r }), b = (...a) => bellMails(a, T).map(m => [m.title, m.act, m.loose]);
  assert.deepEqual(b(r("a", "urgent", "exam"), r("b", "info", "class"), r("c", "info", "event"), r("d", "info", "other"), r("e", "info", "exam", { e: { due: "2026-12-15" } })), [["a", true, 0], ["b", false, 0]]);
  assert.deepEqual(b(r("a", "urgent", "exam", { r: { done: true, loose: 1 } }), r("b", "info", "other", { r: { loose: 2 } }), r("c", "info", "event", { r: { loose: 2 } })), [["b", false, 2]], "done mail stays quiet; files nobody could place ask for you");
  assert.deepEqual(b(r("Your passcode", "urgent", "other"), r("a", "info", "class", { r: { got: "2026-12-01" } }), r("x", "urgent", "exam"), r("x", "info", "exam")), [["x", true, 0]]);
}
const tl = tallyOf([{ s: "a", isRead: true }, { s: "b", isRead: false }, { s: "b", isRead: true }, { s: "", isRead: false }], m => m.s, m => m.s || "None");
assert.deepEqual(tl.map(x => [x.k, x.name, x.n, x.u]), [["b", "b", 2, 1], ["a", "a", 1, 0], ["", "None", 1, 1]]);
// Labels and the Mailbox filter
const labs = { Sports: ["1", "2"], "Winter Sports": ["1"], "To sort": ["1"] };
assert.deepEqual([labelsOf("1", labs), labelsOf("2", labs), labelsOf("3", labs)], [["To sort", "Winter Sports"], ["Sports"], []], "a name inside a longer label is dropped");
const none = { labels: [], is: [], course: "", kind: "", from: "", folder: "", days: 0 }, row = { text: "a rao quiz 2 winter sports", labels: ["Winter Sports"], unread: true, files: false, course: "CF", kind: "Exam", from: "A Rao", folder: "Inbox", age: 2 };
const fits = (q, f) => mailFits(row, q, { ...none, ...f });
assert.deepEqual([fits("", {}), fits("SPORTS rao", {}), fits("sports iyer", {}), fits("", { labels: ["X", "Winter Sports"] }), fits("", { labels: [""] }), fits("", { is: ["unread"] }), fits("", { is: ["unread", "files"] }), fits("", { is: ["read"] }), fits("", { days: 3 }), fits("", { days: 1 }), fits("", { from: "A Rao", kind: "Exam" }), fits("", { course: "POM" })], [true, true, false, true, false, true, false, false, true, false, true, false]);
const srt = k => [{ t: "3", next: "", labels: [], from: "b" }, { t: "2", next: "2026-12-30", labels: ["B"], from: "c" }, { t: "1", next: "2026-12-25", labels: ["A"], from: "a" }].sort(MAILSORT[k]).map(x => x.t).join("");
assert.deepEqual(["new", "old", "due", "label", "from"].map(srt), ["321", "123", "123", "123", "132"]);
console.log("All checks passed");
