const VISIBLE_MS = 4000;

export default function newsletter() {
  const dialog = document.querySelector<HTMLDialogElement>(
    "#unsubscribe-dialog",
  );
  const toast = document.getElementById("newsletter-toast");
  let timer: number | undefined;

  function show(text = "") {
    if (!toast) return;
    window.clearTimeout(timer);
    toast.hidePopover?.();
    toast.textContent = text;
    toast.showPopover?.();
  }

  function settle(text = "") {
    show(text);
    timer = window.setTimeout(() => {
      toast?.hidePopover?.();
      toast?.replaceChildren();
    }, VISIBLE_MS);
  }

  async function onSubmit(event: SubmitEvent) {
    const form = event.target as HTMLFormElement;
    const { newsletter, loading, success, error } = form.dataset;
    if (!newsletter) return;
    event.preventDefault();

    const button = event.submitter as HTMLButtonElement | null;
    if (button?.disabled) return;
    if (button) button.disabled = true;
    show(loading);
    try {
      const response = await fetch(newsletter, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(response.statusText);
      const answer: { success: boolean; message?: string } =
        await response.json();
      if (answer.success) form.closest("dialog")?.close();
      settle(answer.message ?? (answer.success ? success : error));
    } catch {
      settle(error);
    } finally {
      if (button) button.disabled = false;
    }
  }

  function onClick(event: MouseEvent) {
    const target = event.target as Element;
    if (target.closest('[commandfor="unsubscribe-dialog"]')) {
      const { clientWidth, style } = document.documentElement;
      style.setProperty(
        "--scrollbar-width",
        `${window.innerWidth - clientWidth}px`,
      );
      // For browsers that do not know `commandfor`.
      if (!("commandForElement" in HTMLButtonElement.prototype))
        dialog?.showModal();
    }
    // Its padding belongs to the box inside, so this is the backdrop.
    if (target === dialog) dialog.close();
  }

  document.addEventListener("submit", onSubmit);
  document.addEventListener("click", onClick);
  return () => {
    document.removeEventListener("submit", onSubmit);
    document.removeEventListener("click", onClick);
  };
}
