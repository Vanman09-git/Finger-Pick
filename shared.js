// Shared by every tool: saved player names and small helpers.
let db = {};
try { db = JSON.parse(localStorage.getItem("gameNight")) || {}; } catch (e) {}
db.players = db.players || [];

const $ = id => document.getElementById(id);
const esc = t => t.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

function save() {
    try { localStorage.setItem("gameNight", JSON.stringify(db)); } catch (e) {}
}
