document.addEventListener("DOMContentLoaded", () => {
	const statusEl = document.getElementById("status");
	const enterBtn = document.getElementById("enterBtn");

	if (!statusEl || !enterBtn) return;

	enterBtn.addEventListener("click", () => {
		statusEl.innerHTML = "<h1>Entered Metaverse</h1>";
	});
});