// OSMANJO WEBSITE SYNC
// Sinkronisasi konten website dengan Supabase

(async function () {
  const SUPABASE_URL = "https://nevaxksytsqsdjpthyii.supabase.co";

  // Mengambil konfigurasi Supabase dari file konfigurasi
  const config = window.SUPABASE_CONFIG || {};
  const SUPABASE_KEY =
    config.key ||
    config.anonKey ||
    config.publishableKey;

  if (!SUPABASE_KEY) {
    console.error("OSMANJO: Konfigurasi Supabase tidak ditemukan.");
    return;
  }

  const CONTENT_ID = "00000000-0000-0000-0000-000000000001";

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/site_content?id=eq.${CONTENT_ID}&select=content&_=${Date.now()}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Cache-Control": "no-cache"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data Supabase: " + response.status);
    }

    const result = await response.json();

    if (!result.length || !result[0].content) {
      console.warn("OSMANJO: Data website belum ditemukan.");
      return;
    }

    const d = result[0].content;

    // ==========================================
    // FUNGSI DASAR
    // ==========================================

    function setText(selector, value) {
      const el = document.querySelector(selector);
      if (el && value !== undefined && value !== null) {
        el.textContent = value;
      }
    }

    function setHTML(selector, value) {
      const el = document.querySelector(selector);
      if (el && value !== undefined && value !== null) {
        el.innerHTML = value;
      }
    }

    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    }

    // ==========================================
    // VISI DAN MISI
    // ==========================================

    if (d.visi) {
      setText("#visi", d.visi);
    }

    if (Array.isArray(d.misi)) {
      const misi = document.querySelector("#misi");
      if (misi) {
        misi.innerHTML = d.misi
          .map(item => `<li>${escapeHTML(item)}</li>`)
          .join("");
      }
    }

    // ==========================================
    // PROGRAM KERJA
    // ==========================================

    if (Array.isArray(d.program_kerja)) {
      const container = document.querySelector("#program-kerja");
      if (container) {
        container.innerHTML = d.program_kerja.map(item => `
          <div class="program-card">
            <h3>${escapeHTML(item.title || item.nama || "")}</h3>
            <p>${escapeHTML(item.description || item.deskripsi || "")}</p>
          </div>
        `).join("");
      }
    }

    // ==========================================
    // KALENDER DINAMIS
    // ==========================================

    const calendar = d.calendar || {
      month: 12,
      year: 2027
    };

    const monthNames = [
      "JANUARI",
      "FEBRUARI",
      "MARET",
      "APRIL",
      "MEI",
      "JUNI",
      "JULI",
      "AGUSTUS",
      "SEPTEMBER",
      "OKTOBER",
      "NOVEMBER",
      "DESEMBER"
    ];

    let monthValue = calendar.month;

    let monthIndex;

    if (typeof monthValue === "number" || /^\d+$/.test(String(monthValue))) {
      monthIndex = Number(monthValue) - 1;
    } else {
      monthIndex = monthNames.findIndex(
        name => name === String(monthValue).trim().toUpperCase()
      );
    }

    if (monthIndex < 0 || monthIndex > 11) {
      monthIndex = 11;
    }

    const year = Number(calendar.year) || 2027;

    const monthLabel = new Intl.DateTimeFormat("id-ID", {
      month: "long"
    }).format(new Date(year, monthIndex, 1));

    const monthHead = document.querySelector(
      "#agenda .event-month-head h3"
    );

    if (monthHead) {
      monthHead.textContent =
        monthLabel.charAt(0).toUpperCase() +
        monthLabel.slice(1) +
        " " +
        year;
    }

    // ==========================================
    // MEMBUAT TANGGAL KALENDER
    // ==========================================

    const grid = document.querySelector("#agenda .calendar-grid");

    if (grid) {
      const firstDay = new Date(year, monthIndex, 1).getDay();
      const totalDays = new Date(year, monthIndex + 1, 0).getDate();

      let calendarHTML = "";

      // Hari kosong sebelum tanggal 1
      for (let i = 0; i < firstDay; i++) {
        calendarHTML += `<div class="calendar-day empty"></div>`;
      }

      // Tanggal dalam bulan
      for (let day = 1; day <= totalDays; day++) {
        calendarHTML += `
          <div class="calendar-day" data-day="${day}">
            ${day}
          </div>
        `;
      }

      grid.innerHTML = calendarHTML;
    }

    // ==========================================
    // MENANDAI TANGGAL EVENT
    // ==========================================

    if (grid && Array.isArray(d.events)) {
      const days = [
        ...document.querySelectorAll(
          "#agenda .calendar-day:not(.empty)"
        )
      ];

      days.forEach(day => {
        day.classList.remove("has-event");
        day.removeAttribute("title");
      });

      d.events.forEach(event => {
        const eventMonth = String(event.month || "")
          .trim()
          .toLocaleUpperCase("id");

        if (!eventMonth.includes(monthNames[monthIndex])) {
          return;
        }

        const yearMatch = String(event.description || "")
          .match(/20\d{2}/);

        if (yearMatch && Number(yearMatch[0]) !== year) {
          return;
        }

        const numbers = (
          String(event.date_label || "").match(/\d+/g) || []
        ).map(Number);

        if (!numbers.length) return;

        const start = numbers[0];
        const end = numbers.length > 1 ? numbers[1] : numbers[0];

        for (let number = start; number <= end; number++) {
          const dayElement = days.find(
            element => Number(element.dataset.day) === number
          );

          if (dayElement) {
            dayElement.classList.add("has-event");
            dayElement.title = event.title || "Event";
          }
        }
      });
    }

    // ==========================================
    // DAFTAR EVENT
    // ==========================================

    const eventContainer = document.querySelector(
      "#agenda .event-list"
    );

    if (eventContainer && Array.isArray(d.events)) {
      eventContainer.innerHTML = d.events.map(event => `
        <div class="event-item">
          <div class="event-date">
            ${escapeHTML(event.date_label || "")}
          </div>
          <div class="event-info">
            <h4>${escapeHTML(event.title || "")}</h4>
            <p>${escapeHTML(event.month || "")}</p>
            <p>${escapeHTML(event.description || "")}</p>
          </div>
        </div>
      `).join("");
    }

    console.log(
      "OSMANJO: kalender publik dimuat",
      monthNames[monthIndex],
      year
    );

  } catch (error) {
    console.error("OSMANJO: Sinkronisasi gagal:", error);
  }
})();
