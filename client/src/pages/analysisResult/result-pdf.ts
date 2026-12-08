import { jsPDF } from "jspdf";
import fontUrl from "@shared/fonts/DejaVuSans.ttf?url";

type Run = { text: string; color: string; bullet?: boolean };
const ink = "#192331", teal = "#075d73", margin = 13, width = 184, lineHeight = 4.8;

function content(node: Node, notes: string[], color = ink): Run[] {
  if (node.nodeType === Node.TEXT_NODE) return [{ text: node.textContent ?? "", color }];
  if (!(node instanceof Element)) return [];
  if (node.hasAttribute("data-pdf-omit")) return [];
  if (node.hasAttribute("data-pdf-note")) {
    const details = node.querySelector("[data-pdf-details]")?.cloneNode(true) as Element | undefined;
    details?.querySelectorAll("a").forEach(a => a.append("\n" + a.href + "\n"));
    const note = [node.getAttribute("data-pdf-note"), ...Array.from(details?.children ?? [], el => el.textContent)].filter(Boolean).join("\n");
    if (!notes.includes(note)) notes.push(note);
    const index = notes.indexOf(note) + 1;
    return [{ text: " [" + index + "] ", color: teal }];
  }
  if (node.matches("svg")) {
    const mark = node.classList.contains("mr-1") && color === "#087d40" ? "✓ " : "";
    return mark ? [{ text: mark, color }] : [];
  }
  if (node.matches("button,[hidden]")) return [];
  if (node.classList.contains("text-green-600")) color = "#087d40";
  if (node.classList.contains("text-red-600")) color = "#c52828";
  const runs = Array.from(node.childNodes).flatMap(child => content(child, notes, color));
  if (node.matches(".description__inner li")) runs.unshift({ text: "▸", color: teal, bullet: true });
  if (node.matches("div,li,p,br")) runs.push({ text: "\n", color });
  return runs;
}

export async function createResultPdf(report: HTMLElement) {
  const res = await fetch(fontUrl);
  if (!res.ok) throw Error("Font unavailable");
  const bytes = new Uint8Array(await res.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  const doc = new jsPDF({ compress: true, putOnlyUsedFonts: true });
  doc.addFileToVFS("report.ttf", btoa(binary));
  doc.addFont("report.ttf", "Report", "normal");
  doc.setFont("Report");
  doc.setProperties({ title: "Результат расшифровки" });
  const notes: string[] = [];
  let y = 17;
  function page() { doc.addPage(); y = 15; }
  function wrap(runs: Run[], available: number) {
    const lines: Run[][] = [[]];
    let used = 0, pendingSpace = false;
    for (const run of runs) {
      for (const token of run.text.split(/(\n|[^\S\n]+)/u).filter(Boolean)) {
        if (token === "\n") {
          if (used) lines.push([]);
          used = 0; pendingSpace = false; continue;
        }
        if (!token.trim()) { pendingSpace = true; continue; }
        const parts: string[] = doc.getTextWidth(token) > available ? doc.splitTextToSize(token, available) : [token];
        for (const part of parts) {
          let text = (used && pendingSpace ? " " : "") + part;
          if (used && used + doc.getTextWidth(text) > available) {
            lines.push([]); used = 0; text = part;
          }
          lines[lines.length - 1].push({ ...run, text });
          if (run.bullet) continue;
          used += doc.getTextWidth(text); pendingSpace = false;
        }
      }
    }
    if (lines.length > 1 && !lines[lines.length - 1].length) lines.pop();
    return lines;
  }
  function paragraph(text: string, size: number, color = ink, url?: string) {
    doc.setFontSize(size);
    for (const line of doc.splitTextToSize(text, width)) {
      if (y + size / 2 > 281) page();
      doc.setTextColor(color);
      if (url) doc.textWithLink(line, margin, y, { url });
      else doc.text(line, margin, y);
      y += size / 2;
    }
    y += 2;
  }
  doc.setFontSize(11).setTextColor(teal);
  doc.textWithLink("Расшифровка анализов", margin, y, { url: "https://proanalize.ru/" });
  y += 8;
  paragraph("Результат расшифровки", 20);
  const demographics = report.querySelector("[data-pdf-demographics]");
  paragraph(Array.from(demographics?.childNodes ?? [], n => n.textContent?.trim()).filter(Boolean).join(" "), 11);
  const sections = report.querySelectorAll("h2,[data-pdf-warning],table:not(.result-table)");
  for (const el of [...sections, ...report.querySelectorAll("table.result-table")]) {
    if (!(el instanceof HTMLTableElement)) {
      const isHeading = el.matches("h2");
      const text = isHeading ? el.textContent : Array.from(el.querySelectorAll("span"), span => span.textContent?.trim()).join(" ");
      paragraph(text?.trim() ?? "", isHeading ? 15 : 10, isHeading ? ink : "#9a480e");
      continue;
    }
    if (el.matches(".result-table")) paragraph("Референсы", 15);
    const labels = Array.from(el.querySelectorAll("thead th"), th => th.textContent ?? "");
    const widths = labels.length === 4 ? [48, 40, 40, 56] : labels.length === 3 ? [62, 49, 73] : [115, 69];
    function header() {
      doc.setFontSize(10).setFillColor(teal).rect(margin, y, width, 9, "F");
      let x = margin;
      labels.forEach((label, i) => { doc.setTextColor("#ffffff").text(label, x + 2, y + 6); x += widths[i]; });
      y += 9; doc.setFontSize(9);
    }
    if (y > 262) page();
    header();
    for (const row of el.tBodies[0]?.rows ?? []) {
      const indents = Array.from(row.cells, cell => cell.querySelector(".description__inner li") ? 4 : 0);
      const cells = Array.from(row.cells, (cell, i) => wrap(content(cell, notes), widths[i] - 5 - indents[i]));
      const count = Math.max(...cells.map(lines => lines.length));
      if (count * lineHeight + 4 < 250 && y + count * lineHeight + 4 > 281) { page(); header(); }
      for (let i = 0; i < count; i++) {
        if (y + lineHeight + 3 > 282) { page(); header(); }
        let x = margin;
        cells.forEach((lines, col) => {
          let cursor = x + 2 + indents[col];
          for (const run of lines[i] ?? []) {
            doc.setTextColor(run.color).text(run.text, run.bullet ? x + 2 : cursor, y + 4);
            if (run.bullet) continue;
            cursor += doc.getTextWidth(run.text);
          }
          x += widths[col];
        });
        y += lineHeight;
      }
      y += 2;
      doc.setDrawColor("#c7d2d7").line(margin, y, margin + width, y);
    }
    y += 8;
  }
  if (notes.length) {
    if (y > 255) page();
    paragraph("Примечания", 15, teal);
    notes.forEach((note, i) => {
      for (const line of ("[" + (i + 1) + "] " + note).split("\n").filter(Boolean)) {
        const url = /^https?:\/\/\S+$/i.test(line) ? line : undefined;
        paragraph(line, 9, url ? teal : ink, url);
      }
    });
  }
  return doc;
}
