// Each note links to its own PDF, independent of the HTML article.
for (const link of document.querySelectorAll('.paper[download]')) {
  link.addEventListener('click', async event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hasAttribute('aria-busy')) return;
    link.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error('PDF unavailable');
      const file = await response.blob();
      if (await file.slice(0, 5).text() !== '%PDF-') throw new Error('Invalid PDF');
      const save = document.createElement('a');
      save.href = URL.createObjectURL(file.slice(0, file.size, 'application/octet-stream'));
      save.download = link.download;
      document.body.append(save);
      save.click();
      save.remove();
      setTimeout(() => URL.revokeObjectURL(save.href), 60000);
    } catch {
      window.location.assign(link.href);
    } finally {
      link.removeAttribute('aria-busy');
    }
  });
}
