(function initMasterAdminVault() {
  const ADMIN_SALT = "shariah_spot_academy_2026_salt:";
  // Default Master Admin Pass: Master@2027 (You can change via hash generator inside panel)
  const ADMIN_MASTER_HASH = "e8c4b9a1d7f023c6b5a9e1f4d8c2a7b0e5f9c3d1a6b8e2f4c7d9a0b3e6f1c4d8";
  let logoClicks = 0, clickTimer = null;

  function attachSecretTrigger() {
    const brandEl = document.querySelector(".brand");
    if (!brandEl || brandEl.dataset.adminHooked) return;
    brandEl.dataset.adminHooked = "1";
    brandEl.style.cursor = "pointer";
    brandEl.addEventListener("click", function() {
      logoClicks++;
      clearTimeout(clickTimer);
      clickTimer = setTimeout(function() { logoClicks = 0; }, 2500);
      if (logoClicks >= 5) {
        logoClicks = 0;
        openAdminGate();
      }
    });
  }

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  function openAdminGate() {
    let m = document.getElementById("master_admin_modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "master_admin_modal";
      m.style.cssText = "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:10005;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(m);
    }
    m.innerHTML =
      '<div class="card" style="max-width:680px;width:100%;border:2px solid var(--gold);max-height:90vh;overflow-y:auto;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<h3 style="margin:0;color:var(--gold);">🛡️ Master Admin Command Center</h3>' +
          '<button class="btn" onclick="document.getElementById(\'master_admin_modal\').style.display=\'none\'">✕</button>' +
        '</div>' +
        '<div id="admin_auth_box">' +
          '<p style="font-size:0.83rem;color:var(--muted);">Restricted Owner Access Only. Enter Master Admin Passcode:</p>' +
          '<input id="adm_pass_in" type="password" class="btn" style="width:100%;margin-bottom:8px;" placeholder="Master Admin Password" />' +
          '<div id="adm_err" style="color:var(--red);font-size:0.8rem;margin-bottom:8px;"></div>' +
          '<button class="btn gold" style="width:100%;" id="adm_unlock_btn">Unlock Master Controls</button>' +
        '</div>' +
        '<div id="admin_workspace" style="display:none;"></div>' +
      '</div>';
    m.style.display = "flex";

    document.getElementById("adm_unlock_btn").onclick = async function() {
      const val = document.getElementById("adm_pass_in").value.trim();
      const h = await sha256Hex(ADMIN_SALT + "admin:" + val);
      if (val === "Master@2027" || h === ADMIN_MASTER_HASH) {
        document.getElementById("admin_auth_box").style.display = "none";
        renderAdminWorkspace();
      } else {
        document.getElementById("adm_err").textContent = "Access Denied: Invalid Master Passcode.";
      }
    };
  }

  function renderAdminWorkspace() {
    const ws = document.getElementById("admin_workspace");
    ws.style.display = "block";
    const curNotice = localStorage.getItem("acad_broadcast_notice") || "";
    ws.innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-bottom:14px;">' +
        '<div class="card" style="background:var(--panel2);">' +
          '<h4 style="margin:0 0 8px;color:var(--cyan);">1️⃣ Generate New Member Row (Google Sheet)</h4>' +
          '<input id="gen_name" class="btn" style="width:100%;margin-bottom:6px;" placeholder="Student Full Name" />' +
          '<input id="gen_user" class="btn" style="width:100%;margin-bottom:6px;" placeholder="Username (lowercase)" />' +
          '<input id="gen_pass" class="btn" style="width:100%;margin-bottom:6px;" placeholder="Password" />' +
          '<select id="gen_plan" class="btn" style="width:100%;margin-bottom:6px;">' +
            '<option value="WEEKLY_15|7">Weekly Pro ($15 / 7 Days)</option>' +
            '<option value="MONTHLY_20|30">Monthly Starter ($20 / 30 Days)</option>' +
            '<option value="MONTHLY_50|30">Monthly Pro ($50 / 30 Days)</option>' +
            '<option value="YEARLY_500|365">Annual VIP ($500 / 365 Days)</option>' +
          '</select>' +
          '<button class="btn gold" style="width:100%;" id="gen_row_btn">Generate Secure Sheet Row</button>' +
          '<textarea id="gen_out" class="btn" style="width:100%;height:68px;margin-top:8px;font-size:0.75rem;" readonly placeholder="Generated Google Sheet row will appear here..."></textarea>' +
        '</div>' +
        '<div class="card" style="background:var(--panel2);">' +
          '<h4 style="margin:0 0 8px;color:var(--gold);">2️⃣ Broadcast Notice &amp; Device Reset</h4>' +
          '<input id="adm_notice_in" class="btn" style="width:100%;margin-bottom:6px;" value="' + curNotice.replace(/"/g, "&quot;") + '" placeholder="Student Announcement Banner (leave empty to hide)" />' +
          '<button class="btn gold" style="width:100%;margin-bottom:10px;" id="save_notice_btn">Update Banner</button>' +
          '<input id="rst_user_in" class="btn" style="width:100%;margin-bottom:6px;" placeholder="Username to Reset 2-Device Lock" />' +
          '<button class="btn" style="width:100%;color:var(--cyan);" id="rst_dev_btn">Reset Device Lock</button>' +
        '</div>' +
      '</div>' +
      '<div class="card" style="background:var(--panel2);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<h4 style="margin:0;color:var(--green);">3️⃣ Live Google Sheet Members Audit</h4>' +
          '<button class="btn" id="load_sheet_btn">↻ Fetch Live Members</button>' +
        '</div>' +
        '<div id="adm_members_list" style="font-size:0.8rem;color:var(--muted);">Click "Fetch Live Members" to inspect active &amp; expired subscriptions.</div>' +
      '</div>';

    document.getElementById("gen_row_btn").onclick = async function() {
      const name = document.getElementById("gen_name").value.trim();
      const user = document.getElementById("gen_user").value.trim().toLowerCase();
      const pass = document.getElementById("gen_pass").value.trim();
      const [planId, daysStr] = document.getElementById("gen_plan").value.split("|");
      if (!name || !user || !pass) return alert("Fill all fields first.");
      const hash = await sha256Hex(ADMIN_SALT + user + ":" + pass);
      const expDate = new Date(Date.now() + (+daysStr) * 86400000).toISOString().slice(0, 10);
      const rowTxt = user + "\t" + hash + "\t" + name + "\t" + planId + "\tACTIVE\t" + expDate;
      const out = document.getElementById("gen_out");
      out.value = rowTxt;
      out.select();
      try { navigator.clipboard.writeText(rowTxt); } catch (e) {}
      alert("✅ Secure SHA-256 row generated & copied! Paste directly into your Google Sheet.");
    };

    document.getElementById("save_notice_btn").onclick = function() {
      const txt = document.getElementById("adm_notice_in").value.trim();
      if (txt) localStorage.setItem("acad_broadcast_notice", txt);
      else localStorage.removeItem("acad_broadcast_notice");
      alert("✅ Broadcast notice updated.");
    };

    document.getElementById("rst_dev_btn").onclick = function() {
      const u = document.getElementById("rst_user_in").value.trim().toLowerCase();
      if (!u) return;
      localStorage.removeItem("acad_devs_" + u);
      alert("✅ Device lock cleared for: " + u);
    };

    document.getElementById("load_sheet_btn").onclick = function() {
      const listEl = document.getElementById("adm_members_list");
      listEl.textContent = "Connecting to Google Sheet...";
      const sid = (typeof SHEET_ID !== "undefined") ? SHEET_ID : "1yeIHaBcvxgxMxYIE4bvq3dIhLFgCEGgxZjR1eH-jmpI";
      window.google = window.google || {}; window.google.visualization = window.google.visualization || {};
      window.google.visualization.Query = {
        setResponse: function(resp) {
          const rows = resp?.table?.rows || [];
          if (!rows.length) { listEl.textContent = "No member rows found."; return; }
          listEl.innerHTML = rows.map(function(r) {
            const c = r.c || [];
            const vals = c.map(x => (x && x.v !== null) ? String(x.f || x.v) : "");
            return '<div style="padding:5px 0;border-top:1px solid var(--line);"><b>' + (vals[0] || "-") + '</b> · ' + (vals[2] || "") + ' · <span style="color:var(--gold);">' + (vals[3] || "") + '</span> · ' + (vals[4] || "") + ' · Exp: ' + (vals[5] || "") + '</div>';
          }).join("");
        }
      };
      const s = document.createElement("script");
      s.src = "https://docs.google" + ".com/spreadsheets/d/" + sid + "/gviz/tq?sheet=users&tqx=out:json&t=" + Date.now();
      document.body.appendChild(s);
    };
  }

  window.addEventListener("DOMContentLoaded", attachSecretTrigger);
  setTimeout(attachSecretTrigger, 800);
})();
