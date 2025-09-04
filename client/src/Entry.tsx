// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Button } from "./components/ui/button";
// import { Input } from "./components/ui/input";
// import { Label } from "./components/ui/label";
// import { Card } from "./components/ui/card";
// import { initialsFromName } from "./lib/utils";
// import { B_URL } from "./configs";
// import PrintViews from "./PrintViews";
// import { ThemeToggle } from "./components/ThemeToggle";

// const schema = z.object({
//   date: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Use DD/MM/YYYY"),
//   chequeNo: z.string().regex(/^\d{6}$/, "6 digits"),
//   source: z.string().min(1),
//   srNo: z.string().regex(/^\d{4}$/, "4 digits"),
//   code: z.string().min(1),
//   supplierName: z.string().optional(),
//   accountNo: z.string().optional(),
//   holder: z.string().regex(/^[A-Za-z ]+$/, "Alphabets only").optional(),
//   ifsc: z.string().toUpperCase().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC"),
//   branch: z.string().min(1),
//   bikriNo: z.string().optional(),
//   mobile: z.string().regex(/^\d{10}$/, "10 digits").optional().or(z.literal("")),
//   amount: z.coerce.number().min(0),
//   debitAccountNo14: z.string().regex(/^\d{14}$/, "14 digits").optional().or(z.literal("")),
//   beneficiaryAccountNo: z.string().regex(/^\d{6,18}$/, "6-18 digits").optional().or(z.literal("")),
//   beneficiaryName: z.string().optional(),
//   accountType: z.enum(["SB", "CA"]).optional(),
//   bankName: z.string().optional()
// });

// type FormData = z.infer<typeof schema>;
// type Supplier = { _id: string; srNo: number; name: string; amount: number };
// type Account = { _id: string; accountNo: string; branch: string; holder: string; mobile: string };

// export default function Entry() {
//   const [rows, setRows] = useState<any[]>([]);
//   const [suppliers, setSuppliers] = useState<Supplier[]>([]);
//   const [accounts, setAccounts] = useState<Account[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // per-field toggles
//   const [manualSupplier, setManualSupplier] = useState(false);
//   const [manualAccount, setManualAccount] = useState(false);

//   function formatDate(date: Date) {
//     const dd = String(date.getDate()).padStart(2, "0");
//     const mm = String(date.getMonth() + 1).padStart(2, "0");
//     const yyyy = date.getFullYear();
//     return `${dd}/${mm}/${yyyy}`;
//   }
//   const today = formatDate(new Date());

//   const {
//     register,
//     handleSubmit,
//     reset,
//     setValue,
//     watch,
//     formState: { errors, isSubmitting }
//   } = useForm<FormData>({
//     resolver: zodResolver(schema),
//     defaultValues: { accountType: "SB" as any, date: today }
//   });

//   async function fetchAll() {
//     setLoading(true);
//     setError(null);
//     try {
//       const [entriesRes, suppliersRes, accountsRes] = await Promise.all([
//         axios.get(`${B_URL}/api/entries`),
//         axios.get(`${B_URL}/api/suppliers`),
//         axios.get(`${B_URL}/api/accounts`)
//       ]);
//       const entries = Array.isArray(entriesRes.data) ? entriesRes.data : [];
//       setRows(entries);
//       setSuppliers(Array.isArray(suppliersRes.data) ? suppliersRes.data : []);
//       setAccounts(Array.isArray(accountsRes.data) ? accountsRes.data : []);

//       const maxSr = entries.reduce((m: any, r: any) => Math.max(m, parseInt(r.srNo || "0")), 0);
//       const next = String(maxSr + 1).padStart(4, "0");
//       setValue("srNo", next);
//     } catch (e: any) {
//       console.error(e);
//       setError("Failed to load data. Check server/DB.");
//     } finally {
//       setLoading(false);
//     }
//   }
//   useEffect(() => {
//     fetchAll();
//   }, []);

//   // auto-fill from supplier (only in dropdown mode)
//   const supplierName = watch("supplierName");
//   useEffect(() => {
//     if (!manualSupplier) {
//       const sup = suppliers.find((s) => s.name === supplierName);
//       if (sup) {
//         setValue("amount", sup.amount as any);
//         setValue("code", initialsFromName(sup.name));
//       }
//     }
//   }, [supplierName, suppliers, manualSupplier]);

//   // auto-fill from account (only in dropdown mode)
//   const accountNo = watch("accountNo");
//   useEffect(() => {
//     if (!manualAccount) {
//       const a = accounts.find((x) => x.accountNo === accountNo);
//       if (a) {
//         setValue("holder", a.holder);
//         setValue("branch", a.branch);
//         setValue("mobile", a.mobile);
//         setValue("source", a.accountNo);
//       }
//     }
//   }, [accountNo, accounts, manualAccount]);

//   async function onSubmit(values: FormData) {
//     try {
//       await axios.post(`${B_URL}/api/entries`, values);
//       reset({ accountType: "SB", date: today } as any);
//       fetchAll();
//     } catch (e: any) {
//       alert(e?.response?.data?.error || "Failed to save entry");
//     }
//   }

//   return (
//     <div className="min-h-screen p-6 md:p-10 bg-zinc-950 text-zinc-50">
//       <div className="max-w-6xl mx-auto space-y-8">
//               <header className="flex items-center justify-between">
//           <h1 className="text-2xl font-semibold">Mandi Bank Form</h1>
//           <div className="flex gap-2">
//             <ThemeToggle />
//           </div>
//         </header>

//         <Card>
//           <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-4">
//             <div>
//               <Label>SR No (auto)</Label>
//               <Input {...register("srNo")} disabled />
//               <p className="text-red-400 text-xs">{errors.srNo?.message}</p>
//             </div>
//             <div>
//               <Label>Date (DD/MM/YYYY)</Label>
//               <Input {...register("date")} />
//               <p className="text-red-400 text-xs">{errors.date?.message}</p>
//             </div>
//             <div>
//               <Label>Cheque No (6 digits)</Label>
//               <Input placeholder="000484" {...register("chequeNo")} />
//               <p className="text-red-400 text-xs">{errors.chequeNo?.message}</p>
//             </div>

//             {/* Supplier field */}
//             <div className="col-span-2">
//               <Label>Supplier</Label>
//               {!manualSupplier ? (
//                 <select
//                   className="h-10 w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-3 text-sm"
//                   {...register("supplierName")}
//                 >
//                   <option value="">-- Select Supplier --</option>
//                   {suppliers.map((s) => (
//                     <option key={s._id} value={s.name}>
//                       {s.name}
//                     </option>
//                   ))}
//                 </select>
//               ) : (
//                 <Input placeholder="Enter supplier manually" {...register("supplierName")} />
//               )}
//               <p className="text-red-400 text-xs">{errors.supplierName?.message}</p>
//               <Button
//                 type="button"
//                 variant="ghost"
//                 className="mt-1 text-xs"
//                 onClick={() => setManualSupplier(!manualSupplier)}
//               >
//                 {manualSupplier ? "Use Form A List" : "Enter Manually"}
//               </Button>
//             </div>
//             <div>
//               <Label>Code</Label>
//               <Input {...register("code")} disabled={!manualSupplier} />
//             </div>

//             {/* Account field */}
//             <div>
//               <Label>Account No</Label>
//               {!manualAccount ? (
//                 <select
//                   className="h-10 w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-3 text-sm"
//                   {...register("accountNo")}
//                 >
//                   <option value="">-- Select Account --</option>
//                   {accounts.map((a) => (
//                     <option key={a._id} value={a.accountNo}>
//                       {a.accountNo}
//                     </option>
//                   ))}
//                 </select>
//               ) : (
//                 <Input placeholder="Enter account no manually" {...register("accountNo")} />
//               )}
//               <p className="text-red-400 text-xs">{errors.accountNo?.message}</p>
//               <Button
//                 type="button"
//                 variant="ghost"
//                 className="mt-1 text-xs"
//                 onClick={() => setManualAccount(!manualAccount)}
//               >
//                 {manualAccount ? "Use Source Data" : "Enter Manually"}
//               </Button>
//             </div>

//             <div>
//               <Label>Holder</Label>
//               <Input {...register("holder")} />
//             </div>
//             <div>
//               <Label>IFSC</Label>
//               <Input placeholder="ABCD0XXXXXX" {...register("ifsc")} />
//             </div>
//             <div>
//               <Label>Branch</Label>
//               <Input {...register("branch")} />
//             </div>
//             <div>
//               <Label>Mobile</Label>
//               <Input {...register("mobile")} />
//             </div>
//             <div>
//               <Label>Source (auto)</Label>
//               <Input {...register("source")} disabled />
//               <p className="text-red-400 text-xs">{errors.source?.message}</p>
//             </div>

//             <div>
//               <Label>Bikri No</Label>
//               <Input {...register("bikriNo")} />
//             </div>
//             <div>
//               <Label>Amount</Label>
//               <Input type="number" step="0.01" {...register("amount", { valueAsNumber: true } as any)} />
//             </div>
//             <div>
//               <Label>Bank Name</Label>
//               <Input {...register("bankName")} />
//             </div>

//             <div>
//               <Label>Account Type</Label>
//               <select
//                 className="h-10 w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-3 text-sm"
//                 {...register("accountType" as const)}
//               >
//                 <option value="SB">SB</option>
//                 <option value="CA">CA</option>
//               </select>
//             </div>

//             <div className="md:col-span-3 flex justify-end gap-3 pt-2">
//               <Button type="button" variant="ghost" onClick={() => reset({ accountType: "SB", date: today } as any)}>
//                 Reset
//               </Button>
//               <Button type="submit" disabled={isSubmitting}>
//                 {isSubmitting ? "Saving..." : "Save"}
//               </Button>
//             </div>
//           </form>
//           {error ? <div className="text-red-400 text-sm mt-2">{error}</div> : null}
//         </Card>

//         <PrintViews rows={rows} loading={loading} />
//       </div>
//     </div>
//   );
// }





















import { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Card } from "./components/ui/card";
import { initialsFromName } from "./lib/utils";
import { B_URL } from "./configs";
import PrintViews from "./PrintViews";
import { ThemeToggle } from "./components/ThemeToggle";
import { FieldErrors } from "react-hook-form";


// our custom Select
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "./components/ui/select";
import { useNavigate } from "react-router-dom";

const schema = z.object({
  date: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Use DD/MM/YYYY"),
  chequeNo: z.string().regex(/^\d{6}$/, "6 digits"),
  source: z.string().min(1),
  srNo: z.string().regex(/^\d{4}$/, "4 digits"),
  code: z.string().min(1),
  supplierName: z.string().optional(),
  accountNo: z.string().optional(),
  holder: z.string().regex(/^[A-Za-z ]+$/, "Alphabets only").optional(),
  ifsc: z.string()
    .toUpperCase()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC"),
  branch: z.string().min(1),
  bikriNo: z.string().optional(),
  mobile: z.string()
    .regex(/^\d{10}$/, "10 digits")
    .optional()
    .or(z.literal("")),
  amount: z.coerce.number().min(0),
  debitAccountNo14: z.string()
    .regex(/^\d{14}$/, "14 digits")
    .optional()
    .or(z.literal("")),
  beneficiaryAccountNo: z.string()
    .regex(/^\d{6,18}$/, "6-18 digits")
    .optional()
    .or(z.literal("")),
  beneficiaryName: z.string().optional(),
  accountType: z.enum(["SB", "CA"]).optional(),
  bankName: z.string().optional(),
});

type FormData = z.infer<typeof schema>;
type Supplier = { _id: string; srNo: number; name: string; amount: number };
type Account = { _id: string; accountNo: string; branch: string; holder: string; mobile: string };

export default function Entry() {
  const [rows, setRows] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // per-field toggles
  const [manualSupplier, setManualSupplier] = useState(false);
  const [manualAccount, setManualAccount] = useState(false);

  const navigate = useNavigate();

  function formatDate(date: Date) {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
  const today = formatDate(new Date());

  function getNextSr(entries: any[]) {
  const maxSr = entries.reduce((m, r) => Math.max(m, parseInt(r.srNo || "0")), 0);
  return String(maxSr + 1).padStart(4, "0");
}



  const defaultValues: FormData = {
  accountType: "SB",
  date: today,
  srNo: "",          // will be set by fetchAll
  chequeNo: "",
  source: "",
  code: "",
  supplierName: "",
  accountNo: "",
  holder: "",
  ifsc: "",
  branch: "",
  bikriNo: "",
  mobile: "",
  amount: 0,
  debitAccountNo14: "",
  beneficiaryAccountNo: "",
  beneficiaryName: "",
  bankName: "",
};



//   const {
//     register,
//     handleSubmit,
//     reset,
//     setValue,
//     watch,
//     formState: { errors, isSubmitting },
//   } = useForm<FormData>({
//     resolver: zodResolver(schema),
//     defaultValues: { accountType: "SB" as any, date: today },
//   });

// const { register, handleSubmit, reset, setValue, watch, formState } = useForm<FormData>({
//   resolver: zodResolver(schema),
//   defaultValues,
// });

const {
  register,
  handleSubmit,
  reset,
  setValue,
  watch,
  formState: { errors, isSubmitting },
} = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: { accountType: "SB" as any, date: today },
});



  async function fetchAll() {
    setLoading(true);
    setError(null);
    try {
      const [entriesRes, suppliersRes, accountsRes] = await Promise.all([
        axios.get(`${B_URL}/api/entries`),
        axios.get(`${B_URL}/api/suppliers`),
        axios.get(`${B_URL}/api/accounts`),
      ]);
      const entries = Array.isArray(entriesRes.data) ? entriesRes.data : [];
      setRows(entries);
      setSuppliers(Array.isArray(suppliersRes.data) ? suppliersRes.data : []);
      setAccounts(Array.isArray(accountsRes.data) ? accountsRes.data : []);

      const maxSr = entries.reduce(
        (m: any, r: any) => Math.max(m, parseInt(r.srNo || "0")),
        0
      );
      const next = String(maxSr + 1).padStart(4, "0");
      setValue("srNo", getNextSr(entries));

    } catch (e: any) {
      console.error(e);
      setError("Failed to load data. Check server/DB.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchAll();
  }, []);

  // auto-fill from supplier (only in dropdown mode)
  const supplierName = watch("supplierName");
  useEffect(() => {
    if (!manualSupplier) {
      const sup = suppliers.find((s) => s.name === supplierName);
      if (sup) {
        setValue("amount", sup.amount as any);
        setValue("code", initialsFromName(sup.name));
      }
    }
  }, [supplierName, suppliers, manualSupplier]);

  // auto-fill from account (only in dropdown mode)
  const accountNo = watch("accountNo");
  useEffect(() => {
    if (!manualAccount) {
      const a = accounts.find((x) => x.accountNo === accountNo);
      if (a) {
        setValue("holder", a.holder);
        setValue("branch", a.branch);
        setValue("mobile", a.mobile);
        setValue("source", a.accountNo);
      }
    }
  }, [accountNo, accounts, manualAccount]);

 async function onSubmit(values: FormData) {
  try {
    await axios.post(`${B_URL}/api/entries`, values);
    await fetchAll(); // get new srNo, suppliers, accounts, entries
    reset({ accountType: "SB", date: today, srNo: getNextSr(rows) } as any);
// reset but don’t touch srNo
  } catch (e: any) {
    alert(e?.response?.data?.error || "Failed to save entry");
  }
}


  return (
    <div className="min-h-screen p-6 md:p-10 bg-background text-foreground">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Mandi Bank Form</h1>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/seeder")}>CSV Seeder</Button>
            <ThemeToggle />
          </div>
        </header>

        <Card>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid md:grid-cols-3 gap-4"
          >
            <div>
              <Label>SR No (auto)</Label>
              <Input {...register("srNo")} disabled />
              <p className="text-red-400 text-xs">{errors.srNo?.message}</p>
            </div>
            <div>
              <Label>Date (DD/MM/YYYY)</Label>
              <Input {...register("date")} />
              <p className="text-red-400 text-xs">{errors.date?.message}</p>
            </div>
            <div>
              <Label>Cheque No (6 digits)</Label>
              <Input placeholder="000484" {...register("chequeNo")} />
              <p className="text-red-400 text-xs">{errors.chequeNo?.message}</p>
            </div>

            {/* Supplier field */}
            <div className="col-span-2">
              <Label>Supplier</Label>
              {!manualSupplier ? (
                <Select
                  onValueChange={(v) => setValue("supplierName", v)}
                  value={supplierName || ""}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="-- Select Supplier --" />
                  </SelectTrigger>
                  <SelectContent>
                    {suppliers.map((s) => (
                      <SelectItem key={s._id} value={s.name}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  placeholder="Enter supplier manually"
                  {...register("supplierName")}
                />
              )}
              <p className="text-red-400 text-xs">
                {errors.supplierName?.message}
              </p>
              <Button
                type="button"
                variant="ghost"
                className="mt-1 text-xs"
                onClick={() => setManualSupplier(!manualSupplier)}
              >
                {manualSupplier ? "Use Form A List" : "Enter Manually"}
              </Button>
            </div>
            <div>
              <Label>Code</Label>
              <Input {...register("code")} disabled={!manualSupplier} />
            </div>

            {/* Account field */}
            <div>
              <Label>Account No</Label>
              {!manualAccount ? (
                <Select
                  onValueChange={(v) => setValue("accountNo", v)}
                  value={accountNo || ""}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="-- Select Account --" />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map((a) => (
                      <SelectItem key={a._id} value={a.accountNo}>
                        {a.accountNo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  placeholder="Enter account no manually"
                  {...register("accountNo")}
                />
              )}
              <p className="text-red-400 text-xs">
                {errors.accountNo?.message}
              </p>
              <Button
                type="button"
                variant="ghost"
                className="mt-1 text-xs"
                onClick={() => setManualAccount(!manualAccount)}
              >
                {manualAccount ? "Use Source Data" : "Enter Manually"}
              </Button>
            </div>

            <div>
              <Label>Holder</Label>
              <Input {...register("holder")} />
            </div>
            <div>
              <Label>IFSC</Label>
              <Input placeholder="ABCD0XXXXXX" {...register("ifsc")} />
            </div>
            <div>
              <Label>Branch</Label>
              <Input {...register("branch")} />
            </div>
            <div>
              <Label>Mobile</Label>
              <Input {...register("mobile")} />
            </div>
            <div>
              <Label>Source (auto)</Label>
              <Input {...register("source")} disabled />
              <p className="text-red-400 text-xs">{errors.source?.message}</p>
            </div>

            <div>
              <Label>Bikri No</Label>
              <Input {...register("bikriNo")} />
            </div>
            <div>
              <Label>Amount</Label>
              <Input
                type="number"
                step="0.01"
                {...register("amount", { valueAsNumber: true } as any)}
              />
            </div>
            <div>
              <Label>Bank Name</Label>
              <Input {...register("bankName")} />
            </div>

            <div>
              <Label>Account Type</Label>
              <Select
                onValueChange={(v) => setValue("accountType", v as "SB" | "CA")}
                value={watch("accountType") || "SB"}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SB">SB</SelectItem>
                  <SelectItem value="CA">CA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-3 flex justify-end gap-3 pt-2">
  <Button
    type="button"
    variant="ghost"
    onClick={() => {
      const maxSr = rows.reduce((m, r) => Math.max(m, parseInt(r.srNo || "0")), 0);
      const nextSr = String(maxSr + 1).padStart(4, "0");

      reset({
        accountType: "SB",
        date: today,
        srNo: nextSr,
      } as any);

      setManualSupplier(false);
      setManualAccount(false);
    }}
  >
    Reset
  </Button>

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
          {error ? (
            <div className="text-red-400 text-sm mt-2">{error}</div>
          ) : null}
        </Card>

        <PrintViews rows={rows} loading={loading} />
      </div>
    </div>
  );
}
