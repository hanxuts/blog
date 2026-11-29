(() => {
  "use strict";

  const content = document.querySelector(".article-content");
  const toggle = document.querySelector("[data-toc-toggle]");
  const dialog = document.querySelector("dialog.article-toc");
  if (!toggle || !dialog || typeof dialog.showModal !== "function") return;

  const list = dialog.querySelector("[data-toc-list]");
  const closeButton = dialog.querySelector("[data-toc-close]");
  if (content) {
    const headings = [...content.querySelectorAll("h2, h3")].filter(heading => heading.textContent.trim());
    if (headings.length < 2) return;

    let section = null;
    let children = null;

    headings.forEach((heading, index) => {
      if (!heading.id || document.getElementById(heading.id) !== heading) {
        const base = `article-section-${index + 1}`;
        let id = base;
        let suffix = 1;
        while (document.getElementById(id)) id = `${base}-${suffix++}`;
        heading.id = id;
      }

      const link = document.createElement("a");
      link.href = `#${encodeURIComponent(heading.id)}`;
      link.textContent = heading.textContent.trim();
      link.dataset.tocTarget = heading.id;
      const item = document.createElement("li");
      item.append(link);

      if (heading.tagName === "H2") {
        list.append(item);
        section = item;
        children = null;
      } else if (section) {
        if (!children) {
          children = document.createElement("ol");
          section.append(children);
        }
        children.append(item);
      } else {
        list.append(item);
      }
    });
  }

  const links = list.querySelectorAll("a");
  if (!links.length) return;
  const lastLink = links[links.length - 1];

  const restorePage = () => {
    document.documentElement.classList.remove("toc-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  const close = () => {
    restorePage();
    dialog.close();
  };

  toggle.addEventListener("click", () => {
    dialog.showModal();
    document.documentElement.classList.add("toc-open");
    toggle.setAttribute("aria-expanded", "true");
  });

  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    if (event.shiftKey && document.activeElement === closeButton) {
      event.preventDefault();
      lastLink.focus();
    } else if (!event.shiftKey && document.activeElement === lastLink) {
      event.preventDefault();
      closeButton.focus();
    }
  });

  closeButton.addEventListener("click", close);
  dialog.addEventListener("close", restorePage);
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) close();
  });

  list.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    close();
    if (!link.dataset.tocTarget) return;
    const heading = document.getElementById(link.dataset.tocTarget);
    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  });

  toggle.hidden = false;
})();
