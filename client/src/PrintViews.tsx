import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Card } from "./components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";

/**
 * PrintViews.tsx
 * Usage: <PrintViews rows={rows} loading={loading} />
 */

type Row = {
  _id: string;
  srNo: string;
  date: string;
  supplierName: string;
  amount: number;
  accountNo: string;
  holder: string;
  ifsc: string;
  branch?: string;
  bankName?: string;
  mobile?: string;
  chequeNo?: string;
};

interface Props {
  rows: Row[];
  loading: boolean;
}

export default function PrintViews({ rows, loading }: Props) {
  const [view, setView] = useState<string>("all");

  // ---------------- CSV helpers ----------------
  function escapeCSVCell(v: any) {
    if (v === null || v === undefined) return "";
    const s = String(v);
    if (s.includes(",") || s.includes('"') || s.includes("\n")) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  }

  function downloadCSVFromSections(sections: { title: string; headers: string[]; data: (string | number)[][] }[], filename: string) {
    const lines: string[] = [];
    sections.forEach((sec, si) => {
      lines.push(`"${sec.title}"`);
      lines.push(sec.headers.map(escapeCSVCell).join(","));
      sec.data.forEach((row) => {
        lines.push(row.map(escapeCSVCell).join(","));
      });
      if (si < sections.length - 1) lines.push(""); // blank line between sections
    });

    const csv = lines.join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ----------------- PDF helpers -----------------
  function downloadPDFFromSections(sections: { title: string; headers: string[]; data: (string | number)[][] }[], filename: string) {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    let startY = 40;

    sections.forEach((sec, si) => {
      // Title
      doc.setFontSize(11);
      doc.setTextColor(120);
      doc.text(sec.title, 40, startY);
      startY += 10;

      // If no rows, print 'No records'
      if (sec.data.length === 0) {
        doc.setFontSize(9);
        doc.setTextColor(150);
        doc.text("No records", 40, startY + 10);
        startY += 30;
      } else {
        autoTable(doc, {
          head: [sec.headers],
          body: sec.data,
          startY,
          styles: { fontSize: 8 },
          headStyles: { fillColor: [30, 30, 30], textColor: 200 },
          theme: "striped",
          margin: { left: 40, right: 40 },
        });

        // lastAutoTable is added by jspdf-autotable
        const last = (doc as any).lastAutoTable;
        startY = last ? last.finalY + 20 : startY + 200;
      }

      // Add a page between sections if near bottom or if explicitly wanted
      if (si < sections.length - 1) {
        if (startY > 700) {
          doc.addPage();
          startY = 40;
        }
      }
    });

    doc.save(filename);
  }

  // ----------------- Build sections for each view -----------------
  function buildSectionsForView(currentView: string) {
    const sections: { title: string; headers: string[]; data: (string | number)[][] }[] = [];

    const allRows = rows || [];

    const makeData = (mapFn: (r: Row) => (string | number)[]) => allRows.map(mapFn);

    switch (currentView) {
      case "print1":
        sections.push({
          title: "Print 1 — Detailed",
          headers: ["SR", "Source", "Amount", "IFSC", "Account No", "Holder", "Beneficiary", "Type"],
          data: makeData((r) => [r.srNo, r.accountNo, r.amount, r.ifsc, r.accountNo, r.holder, r.supplierName, "SB"]),
        });
        break;

      case "print2":
        sections.push({
          title: "Print 2 — Supplier / Amount",
          headers: ["SR", "Supplier Name", "Amount"],
          data: makeData((r) => [r.srNo, r.supplierName, r.amount]),
        });
        break;

      case "print3":
        sections.push({
          title: "Print 3 — Account Summary",
          headers: ["Account No", "Branch", "Holder", "Mobile"],
          data: makeData((r) => [r.accountNo, r.branch ?? "", r.holder, r.mobile ?? ""]),
        });
        break;

      case "print4":
        sections.push({
          title: "Print 4 — Cheque View",
          headers: ["Date", "Branch", "Account No", "Holder", "Cheque No", "Amount"],
          data: makeData((r) => [r.date, r.branch ?? "", r.accountNo, r.holder, r.chequeNo ?? "-", r.amount]),
        });
        break;

      case "print5":
        sections.push({
          title: "Print 5 — Bank / IFSC / Cheque",
          headers: ["Bank", "Branch", "IFSC", "Account No", "Holder", "Cheque No", "Amount"],
          data: makeData((r) => [r.bankName ?? "-", r.branch ?? "", r.ifsc, r.accountNo, r.holder, r.chequeNo ?? "-", r.amount]),
        });
        break;

      case "print6":
        sections.push({
          title: "Print 6 — Amount in Words",
          headers: ["Date", "Amount", "Amount (Formatted)"],
          data: makeData((r) => [r.date, r.amount, r.amount.toLocaleString("en-IN")]),
        });
        break;

      default:
        // all: include all sections one after another
        sections.push({
          title: "Print 1 — Detailed",
          headers: ["SR", "Source", "Amount", "IFSC", "Account No", "Holder", "Beneficiary", "Type"],
          data: makeData((r) => [r.srNo, r.accountNo, r.amount, r.ifsc, r.accountNo, r.holder, r.supplierName, "SB"]),
        });
        sections.push({
          title: "Print 2 — Supplier / Amount",
          headers: ["SR", "Supplier Name", "Amount"],
          data: makeData((r) => [r.srNo, r.supplierName, r.amount]),
        });
        sections.push({
          title: "Print 3 — Account Summary",
          headers: ["Account No", "Branch", "Holder", "Mobile"],
          data: makeData((r) => [r.accountNo, r.branch ?? "", r.holder, r.mobile ?? ""]),
        });
        sections.push({
          title: "Print 4 — Cheque View",
          headers: ["Date", "Branch", "Account No", "Holder", "Cheque No", "Amount"],
          data: makeData((r) => [r.date, r.branch ?? "", r.accountNo, r.holder, r.chequeNo ?? "-", r.amount]),
        });
        sections.push({
          title: "Print 5 — Bank / IFSC / Cheque",
          headers: ["Bank", "Branch", "IFSC", "Account No", "Holder", "Cheque No", "Amount"],
          data: makeData((r) => [r.bankName ?? "-", r.branch ?? "", r.ifsc, r.accountNo, r.holder, r.chequeNo ?? "-", r.amount]),
        });
        sections.push({
          title: "Print 6 — Amount in Words",
          headers: ["Date", "Amount", "Amount (Formatted)"],
          data: makeData((r) => [r.date, r.amount, r.amount.toLocaleString("en-IN")]),
        });
        break;
    }

    return sections;
  }

  // --------------- Export handlers ----------------
  function handleExportCSV() {
    const sections = buildSectionsForView(view);
    const filename = `${view === "all" ? "all-prints" : view}-export.csv`;
    downloadCSVFromSections(sections, filename);
  }

  function handleExportPDF() {
    const sections = buildSectionsForView(view);
    const filename = `${view === "all" ? "all-prints" : view}-export.pdf`;
    downloadPDFFromSections(sections, filename);
  }

  // ----------------- RENDER -----------------
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Entries</h2>

        <div className="flex items-center gap-2">
          <Select value={view} onValueChange={(v: string) => setView(v)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Print View" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="print1">Print 1</SelectItem>
              <SelectItem value="print2">Print 2</SelectItem>
              <SelectItem value="print3">Print 3</SelectItem>
              <SelectItem value="print4">Print 4</SelectItem>
              <SelectItem value="print5">Print 5</SelectItem>
              <SelectItem value="print6">Print 6</SelectItem>
            </SelectContent>
          </Select>

          <button
            onClick={handleExportCSV}
            className="px-3 py-2 text-xs rounded-md bg-zinc-800 hover:bg-zinc-700 text-white"
          >
            Export CSV
          </button>

          <button
            onClick={handleExportPDF}
            className="px-3 py-2 text-xs rounded-md bg-zinc-800 hover:bg-zinc-700 text-white"
          >
            Export PDF
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {loading && <div className="text-sm text-zinc-400 p-2">Loading…</div>}

        {view === "all" && (
          <>
            <Print1 rows={rows} />
            <Print2 rows={rows} />
            <Print3 rows={rows} />
            <Print4 rows={rows} />
            <Print5 rows={rows} />
            <Print6 rows={rows} />
          </>
        )}
        {view === "print1" && <Print1 rows={rows} />}
        {view === "print2" && <Print2 rows={rows} />}
        {view === "print3" && <Print3 rows={rows} />}
        {view === "print4" && <Print4 rows={rows} />}
        {view === "print5" && <Print5 rows={rows} />}
        {view === "print6" && <Print6 rows={rows} />}
      </div>
    </Card>
  );
}

// ----------------- Print Layouts -----------------

function Print1({ rows }: { rows: Row[] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm text-zinc-400 mb-2">Print 1</h3>
      <table className="min-w-full text-xs border">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr className="[&>th]:px-2 [&>th]:py-1 text-left">
            <th>SR</th>
            <th>Source</th>
            <th>Amount</th>
            <th>IFSC</th>
            <th>Account No</th>
            <th>Holder</th>
            <th>Beneficiary</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="[&>td]:px-2 [&>td]:py-1 border-t border-zinc-800">
              <td>{r.srNo}</td>
              <td>{r.accountNo}</td>
              <td>{r.amount}</td>
              <td>{r.ifsc}</td>
              <td>{r.accountNo}</td>
              <td>{r.holder}</td>
              <td>{r.supplierName}</td>
              <td>SB</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Print2({ rows }: { rows: Row[] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm text-zinc-400 mb-2">Print 2</h3>
      <table className="min-w-full text-xs border">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr className="[&>th]:px-2 [&>th]:py-1 text-left">
            <th>SR</th>
            <th>Supplier Name</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="[&>td]:px-2 [&>td]:py-1 border-t border-zinc-800">
              <td>{r.srNo}</td>
              <td>{r.supplierName}</td>
              <td>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Print3({ rows }: { rows: Row[] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm text-zinc-400 mb-2">Print 3</h3>
      <table className="min-w-full text-xs border">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr className="[&>th]:px-2 [&>th]:py-1 text-left">
            <th>Account No</th>
            <th>Branch</th>
            <th>Holder</th>
            <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="[&>td]:px-2 [&>td]:py-1 border-t border-zinc-800">
              <td>{r.accountNo}</td>
              <td>{r.branch}</td>
              <td>{r.holder}</td>
              <td>{r.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Print4({ rows }: { rows: Row[] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm text-zinc-400 mb-2">Print 4</h3>
      <table className="min-w-full text-xs border">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr className="[&>th]:px-2 [&>th]:py-1 text-left">
            <th>Date</th>
            <th>Branch</th>
            <th>Account No</th>
            <th>Holder</th>
            <th>Cheque No</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="[&>td]:px-2 [&>td]:py-1 border-t border-zinc-800">
              <td>{r.date}</td>
              <td>{r.branch}</td>
              <td>{r.accountNo}</td>
              <td>{r.holder}</td>
              <td>{r.chequeNo ?? "-"}</td>
              <td>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Print5({ rows }: { rows: Row[] }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm text-zinc-400 mb-2">Print 5</h3>
      <table className="min-w-full text-xs border">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr className="[&>th]:px-2 [&>th]:py-1 text-left">
            <th>Bank</th>
            <th>Branch</th>
            <th>IFSC</th>
            <th>Account No</th>
            <th>Holder</th>
            <th>Cheque No</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="[&>td]:px-2 [&>td]:py-1 border-t border-zinc-800">
              <td>{r.bankName ?? "-"}</td>
              <td>{r.branch}</td>
              <td>{r.ifsc}</td>
              <td>{r.accountNo}</td>
              <td>{r.holder}</td>
              <td>{r.chequeNo ?? "-"}</td>
              <td>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Print6({ rows }: { rows: Row[] }) {
  function amountFormatted(n: number) {
    return n.toLocaleString("en-IN");
  }

  return (
    <div className="mb-6">
      <h3 className="text-sm text-zinc-400 mb-2">Print 6</h3>
      <table className="min-w-full text-xs border">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr className="[&>th]:px-2 [&>th]:py-1 text-left">
            <th>Date</th>
            <th>Amount</th>
            <th>Amount (Formatted)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="[&>td]:px-2 [&>td]:py-1 border-t border-zinc-800">
              <td>{r.date}</td>
              <td>{r.amount}</td>
              <td>{amountFormatted(r.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
