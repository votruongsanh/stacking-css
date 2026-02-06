// Debug Tool Interactivity
document.addEventListener("DOMContentLoaded", function () {
  const debugParent = document.getElementById("debugParent");
  const debugChild = document.getElementById("debugChild");
  const debugStatus = document.getElementById("debugStatus");

  const parentTransform = document.getElementById("parentTransform");
  const parentOpacity = document.getElementById("parentOpacity");
  const parentOverflow = document.getElementById("parentOverflow");
  const parentPosition = document.getElementById("parentPosition");

  const childZIndex = document.getElementById("childZIndex");
  const childPosition = document.getElementById("childPosition");
  const zIndexValue = document.getElementById("zIndexValue");
  const childZDisplay = document.getElementById("childZDisplay");

  function updateDebugDemo() {
    // Reset styles
    debugParent.style.transform = "";
    debugParent.style.opacity = "";
    debugParent.style.overflow = "";
    debugParent.style.position = "";
    debugChild.style.position = "";
    debugChild.style.zIndex = "";

    let statusHTML = '<div style="margin-bottom: 10px;">';
    let hasStackingContext = false;
    let stackingContextReasons = [];

    // Parent controls
    if (parentTransform.checked) {
      debugParent.style.transform = "translateZ(0)";
      hasStackingContext = true;
      stackingContextReasons.push("transform: translateZ(0)");
    }

    if (parentOpacity.checked) {
      debugParent.style.opacity = "0.9";
      hasStackingContext = true;
      stackingContextReasons.push("opacity: 0.9");
    }

    if (parentOverflow.checked) {
      debugParent.style.overflow = "hidden";
      statusHTML +=
        "<div>⚠️ <strong>overflow: hidden</strong> - Sẽ cắt child nếu vượt ra ngoài</div>";
    }

    if (parentPosition.checked) {
      debugParent.style.position = "relative";
      debugParent.style.zIndex = "1";
    }

    // Child controls
    const zIndex = childZIndex.value;
    zIndexValue.textContent = zIndex;
    childZDisplay.textContent = zIndex;

    if (childPosition.checked) {
      debugChild.style.position = "absolute";
      debugChild.style.zIndex = zIndex;
    } else {
      statusHTML +=
        "<div>❌ Child không có position - z-index không hoạt động</div>";
    }

    // Status summary
    if (hasStackingContext) {
      statusHTML +=
        '<div style="color: #ef4444; font-weight: bold;">🔒 Parent tạo Stacking Context!</div>';
      statusHTML +=
        "<div>Lý do: " + stackingContextReasons.join(", ") + "</div>";
      statusHTML +=
        "<div>➡️ Child z-index: " + zIndex + " bị giới hạn trong parent</div>";
      statusHTML +=
        "<div>➡️ Child KHÔNG thể vượt lên Sibling (z-index: 10)</div>";
    } else {
      if (childPosition.checked) {
        statusHTML +=
          '<div style="color: #10b981; font-weight: bold;">✅ Parent KHÔNG tạo Stacking Context</div>';
        statusHTML +=
          "<div>➡️ Child z-index: " + zIndex + " hoạt động bình thường</div>";
        if (parseInt(zIndex) > 10) {
          statusHTML += "<div>➡️ Child sẽ lên trên Sibling (z-index: 10)</div>";
        } else {
          statusHTML += "<div>➡️ Child sẽ ở dưới Sibling (z-index: 10)</div>";
        }
      }
    }

    statusHTML += "</div>";
    debugStatus.innerHTML = statusHTML;
  }

  // Event listeners
  parentTransform.addEventListener("change", updateDebugDemo);
  parentOpacity.addEventListener("change", updateDebugDemo);
  parentOverflow.addEventListener("change", updateDebugDemo);
  parentPosition.addEventListener("change", updateDebugDemo);
  childZIndex.addEventListener("input", updateDebugDemo);
  childPosition.addEventListener("change", updateDebugDemo);

  // Initial update
  updateDebugDemo();

  // Add hover effects to demo boxes
  const allBoxes = document.querySelectorAll(
    ".box, .parent-box, .child-box, .sibling-box, .layer, .flex-item, .grid-item",
  );
  allBoxes.forEach((box) => {
    box.addEventListener("mouseenter", function () {
      this.style.boxShadow = "0 15px 30px rgba(0,0,0,0.3)";
    });
    box.addEventListener("mouseleave", function () {
      this.style.boxShadow = "";
    });
  });

  // Add click to highlight effect
  const demoSections = document.querySelectorAll(".demo-section");
  demoSections.forEach((section) => {
    const heading = section.querySelector("h2");
    heading.style.cursor = "pointer";
    heading.addEventListener("click", function () {
      section.scrollIntoView({ behavior: "smooth", block: "center" });
      section.style.transform = "scale(1.02)";
      setTimeout(() => {
        section.style.transform = "";
      }, 300);
    });
  });

  // Add tooltips for better understanding
  const createTooltip = (element, text) => {
    element.style.position = "relative";
    element.style.cursor = "help";

    element.addEventListener("mouseenter", function (e) {
      const tooltip = document.createElement("div");
      tooltip.className = "custom-tooltip";
      tooltip.textContent = text;
      tooltip.style.cssText = `
                position: absolute;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0,0,0,0.9);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 0.85rem;
                white-space: nowrap;
                z-index: 10000;
                margin-bottom: 5px;
                pointer-events: none;
            `;
      this.appendChild(tooltip);

      // Add arrow
      const arrow = document.createElement("div");
      arrow.style.cssText = `
                position: absolute;
                top: 100%;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 5px solid transparent;
                border-right: 5px solid transparent;
                border-top: 5px solid rgba(0,0,0,0.9);
            `;
      tooltip.appendChild(arrow);
    });

    element.addEventListener("mouseleave", function () {
      const tooltip = this.querySelector(".custom-tooltip");
      if (tooltip) {
        tooltip.remove();
      }
    });
  };

  // Add smooth scroll for checklist items
  const checklistItems = document.querySelectorAll(".checklist-item");
  checklistItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });

  // Add copy code functionality for code snippets
  const codeElements = document.querySelectorAll("code");
  codeElements.forEach((code) => {
    code.addEventListener("click", function () {
      const text = this.textContent;
      navigator.clipboard.writeText(text).then(() => {
        const original = this.textContent;
        this.textContent = "✓ Copied!";
        this.style.background = "#10b981";
        this.style.color = "white";
        setTimeout(() => {
          this.textContent = original;
          this.style.background = "";
          this.style.color = "";
        }, 1000);
      });
    });
    code.style.cursor = "pointer";
    code.title = "Click to copy";
  });

  // Add keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown" && e.ctrlKey) {
      e.preventDefault();
      const sections = Array.from(document.querySelectorAll(".demo-section"));
      const currentSection = sections.find((s) => {
        const rect = s.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight / 2;
      });
      const currentIndex = sections.indexOf(currentSection);
      if (currentIndex < sections.length - 1) {
        sections[currentIndex + 1].scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    } else if (e.key === "ArrowUp" && e.ctrlKey) {
      e.preventDefault();
      const sections = Array.from(document.querySelectorAll(".demo-section"));
      const currentSection = sections.find((s) => {
        const rect = s.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight / 2;
      });
      const currentIndex = sections.indexOf(currentSection);
      if (currentIndex > 0) {
        sections[currentIndex - 1].scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  });

  // Add scroll progress indicator
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        z-index: 10000;
        transition: width 0.1s ease;
    `;
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", function () {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    progressBar.style.width = progress + "%";
  });

  // Add "Back to Top" button
  const backToTop = document.createElement("button");
  backToTop.innerHTML = "↑";
  backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        z-index: 9999;
    `;
  document.body.appendChild(backToTop);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTop.style.opacity = "1";
    } else {
      backToTop.style.opacity = "0";
    }
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  backToTop.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1)";
  });

  backToTop.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1)";
  });

  console.log("🎨 CSS Stacking Context Demo loaded successfully!");
  console.log("💡 Tip: Use Ctrl+Arrow Up/Down to navigate between sections");
  console.log("💡 Tip: Click on code snippets to copy them");
});
