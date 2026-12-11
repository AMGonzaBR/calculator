(() => {
  const statusEl = document.getElementById("status");
  const bodyEl = document.getElementById("resultsBody");
  const refreshBtn = document.getElementById("refreshBtn");

  const symbols = {
    add: "+",
    subtract: "−",
    multiply: "×",
    divide: "÷",
  };

  function formatWhen(value) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleString();
  }

  function renderRows(items) {
    if (!items.length) {
      bodyEl.innerHTML = `<tr><td colspan="6" class="empty">Nenhum resultado ainda. Faça um cálculo na calculadora.</td></tr>`;
      return;
    }

    bodyEl.innerHTML = items
      .map((item) => {
        const op = symbols[item.operation] || item.operation || "—";
        return `<tr>
          <td>${formatWhen(item.createdAt || item.publishedAt)}</td>
          <td>${op}</td>
          <td>${item.a ?? "—"}</td>
          <td>${item.b ?? "—"}</td>
          <td><strong>${item.result ?? "—"}</strong></td>
          <td>${item.user || "anonymous"}</td>
        </tr>`;
      })
      .join("");
  }

  async function loadResults() {
    statusEl.textContent = "Carregando…";
    refreshBtn.disabled = true;
    try {
      const response = await fetch("/results?limit=50", {
        headers: { Accept: "application/json" },
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.detail || payload.error || `HTTP ${response.status}`);
      }
      renderRows(payload.items || []);
      statusEl.textContent = `${payload.count || 0} registro(s)`;
    } catch (error) {
      bodyEl.innerHTML = "";
      statusEl.textContent = `Falha ao carregar: ${error.message}`;
    } finally {
      refreshBtn.disabled = false;
    }
  }

  refreshBtn.addEventListener("click", loadResults);
  loadResults();
})();
