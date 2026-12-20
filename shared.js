// Shared by every tool: saved player names and small helpers.
let db = {};
try { db = JSON.parse(localStorage.getItem("gameNight")) || {}; } catch (e) {}
db.players = db.players || [];

const $ = id => document.getElementById(id);
const esc = t => t.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

// Remember what each section looked like when this page loaded, so save()
// only writes sections this page changed (another tab's changes are kept).
const savedSnapshot = {};
for (const k of Object.keys(db)) savedSnapshot[k] = JSON.stringify(db[k]);

function save() {
    try {
        let latest = {};
        try { latest = JSON.parse(localStorage.getItem("gameNight")) || {}; } catch (e) {}
        for (const k of Object.keys(db)) {
            const now = JSON.stringify(db[k]);
            if (now !== savedSnapshot[k]) { latest[k] = db[k]; savedSnapshot[k] = now; }
        }
        localStorage.setItem("gameNight", JSON.stringify(latest));
    } catch (e) {}
}