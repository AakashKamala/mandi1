import { useState } from "react";
import Papa from "papaparse";
import axios from "axios";
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { B_URL } from "./configs";

type RecordType = "suppliers" | "accounts";

export default function CsvSeeder() {
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<RecordType>("suppliers");
  const [status, setStatus] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) {
      setStatus("⚠️ Please select a CSV file first");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          setStatus("Uploading...");
          for (const row of results.data as any[]) {
            await axios.post(`${B_URL}/api/${type}`, row);
          }
          setStatus(`✅ ${results.data.length} ${type} uploaded successfully`);
        } catch (err) {
          console.error(err);
          setStatus("❌ Error uploading data, check console");
        }
      }
    });
  };

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">CSV Seeder</h2>

      <div className="flex flex-col gap-2">
        <label className="text-sm">Choose target collection:</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as RecordType)}
          className="h-10 w-full rounded-2xl border border-border bg-background px-3 text-sm"
        >
          <option value="suppliers">Suppliers</option>
          <option value="accounts">Accounts</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <input type="file" accept=".csv" onChange={handleFileChange} />
      </div>

      <Button onClick={handleUpload} disabled={!file}>
        Upload CSV
      </Button>

      {status && <p className="text-sm">{status}</p>}
    </Card>
  );
}
