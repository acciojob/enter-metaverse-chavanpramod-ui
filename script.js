const statusEl = document.getElementById("status");
const enterBtn = document.getElementById("enterBtn");

enterBtn.addEventListener("click", () => {
	statusEl.innerHTML = "<h1>Entered Metaverse</h1>";
});