/**
 * ============================================================================
 * 말끄미 공식 홈페이지 다운로드 설정 (RELEASE_CONFIG)
 * ----------------------------------------------------------------------------
 * GitHub Releases 등에 실행 파일을 업로드한 뒤 downloadUrl에 주소를 입력하면
 * 'Windows 다운로드' 버튼을 누를 때 즉시 파일 다운로드가 시작됩니다.
 * ============================================================================
 */
const RELEASE_CONFIG = {
  version: "v1.0.0",
  fileName: "캡스톤WPF.exe",
  sizeLabel: "42.6 MB",
  downloadUrl: "https://github.com/cjdrmatjr/malkkeumi-download1/releases/download/%EB%A7%90%EB%81%84%EB%AF%B8/malkkeumi.exe",
};

(function initSite() {
  const panels = {
    home: document.getElementById("panel-home"),
    about: document.getElementById("panel-about"),
    guide: document.getElementById("panel-guide"),
  };

  const navButtons = document.querySelectorAll(".top-nav [data-tab-target]");
  const downloadModal = document.getElementById("downloadModal");
  const directDownloadLink = document.getElementById("directDownloadLink");
  const downloadFileTitle = document.getElementById("downloadFileTitle");
  const downloadStatusText = document.getElementById("downloadStatusText");
  const unconfiguredTip = document.getElementById("unconfiguredTip");

  function switchTab(tabKey) {
    const key = panels[tabKey] ? tabKey : "home";
    Object.entries(panels).forEach(([name, el]) => {
      if (!el) return;
      const isActive = name === key;
      el.hidden = !isActive;
      el.classList.toggle("active", isActive);
    });

    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab-target") === key);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-tab-target]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.getAttribute("data-tab-target") || "home";
      switchTab(target);
    });
  });

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!downloadModal) return;
    downloadModal.hidden = true;
    downloadModal.setAttribute("aria-hidden", "true");
  }

  function handleDownloadClick() {
    const url = (RELEASE_CONFIG.downloadUrl || "").trim();

    if (downloadFileTitle) {
      downloadFileTitle.textContent = `${RELEASE_CONFIG.fileName} (${RELEASE_CONFIG.version})`;
    }

    if (url.length > 0) {
      if (unconfiguredTip) unconfiguredTip.hidden = true;
      if (downloadStatusText) {
        downloadStatusText.textContent = `다운로드를 시작했습니다 · ${RELEASE_CONFIG.sizeLabel}`;
      }
      if (directDownloadLink) {
        directDownloadLink.href = url;
        directDownloadLink.textContent = "다시 다운로드";
        directDownloadLink.onclick = null;
      }
      window.location.assign(url);
    } else {
      if (unconfiguredTip) unconfiguredTip.hidden = false;
      if (downloadStatusText) {
        downloadStatusText.textContent = `Windows 10 · 11 포터블 (${RELEASE_CONFIG.sizeLabel}) · 배포 링크 연결 대기 중`;
      }
      if (directDownloadLink) {
        directDownloadLink.href = "#";
        directDownloadLink.textContent = "준비 중";
        directDownloadLink.onclick = (e) => e.preventDefault();
      }
    }

    openModal(downloadModal);
  }

  document.querySelectorAll("[data-download-trigger]").forEach((btn) => {
    btn.addEventListener("click", handleDownloadClick);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  downloadModal?.addEventListener("click", (e) => {
    if (e.target === downloadModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
