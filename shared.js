// Shared by every tool: saved players and small helpers.
const TTR_COLORS = { red: "#E6192E", blue: "#1565FF", green: "#12B83A", yellow: "#FFE500", black: "#2B2B33" };
let db = {};
try { db = JSON.parse(localStorage.getItem("gameNight")) || {}; } catch (e) {}
db.players = db.players || [];

const $ = id => document.getElementById(id);
const esc = t => t.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const dotColor = p => p.color ? TTR_COLORS[p.color] : "transparent";

function save() {
    try { localStorage.setItem("gameNight", JSON.stringify(db)); } catch (e) {}
}