"use client";

import { ChangeEvent, DragEvent, useCallback, useRef, useState } from "react";
import { getDocument, GlobalWorkerOptions, version as pdfjsVersion } from "pdfjs-dist/legacy/build/pdf.mjs";
import { AlertCircle, ArrowRight, ChevronDown, FileCheck2, FileText, LoaderCircle, RefreshCw, ShieldCheck, UploadCloud, X } from "lucide-react";
import { formatUSPhone, isValidUSFaxNumber } from "@/lib/fax";
import { browserPrivacyCopy } from "@/lib/privacy-copy";

GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.worker.min.mjs`;

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`;
  return size < 1024 * 1024 ? `${(size / 1024).toFixed(0)} KB` : `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export function FaxForm() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<number | null>(null);
  const [phone, setPhone] = useState("");
  const [fileError, setFileError] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [dragging, setDragging] = useState(false);

  const loadFile = useCallback(async (candidate?: File) => {
    setFileError("");
    setPages(null);
    if (!candidate) return;
    if (candidate.type !== "application/pdf" && !candidate.name.toLowerCase().endsWith(".pdf")) {
      setFile(null);
      setFileError("Please choose a PDF document.");
      return;
    }
    if (candidate.size > MAX_FILE_SIZE) {
      setFile(null);
      setFileError("This file is over 10 MB. Choose a smaller PDF.");
      return;
    }
    if (candidate.size === 0) {
      setFile(null);
      setFileError("This PDF is empty. Choose another document.");
      return;
    }
    setFile(candidate);
    try {
      const bytes = await candidate.arrayBuffer();
      const pdf = await getDocument({ data: new Uint8Array(bytes) }).promise;
      setPages(pdf.numPages);
    } catch {
      setFile(null);
      setFileError("We couldn’t read this PDF. Try another document.");
    }
  }, []);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    void loadFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void loadFile(event.dataTransfer.files[0]);
  };

  const phoneInvalid = phoneTouched && phone.length > 0 && !isValidUSFaxNumber(phone);
  const phoneMissing = phoneTouched && phone.length === 0;

  return (
    <section className="fax-panel" id="send-fax" aria-labelledby="form-title">
      <div className="form-heading">
        <div>
          <p className="eyebrow">FAX PREVIEW</p>
          <h2 id="form-title">Prepare your fax</h2>
        </div>
        <span className="secure-badge"><FileCheck2 aria-hidden="true" /> Browser-only checks</span>
      </div>

      <div className="form-step">
        <div className="step-label"><span className="step-number">1</span><div><h3>Your document</h3><p>PDF files up to 10 MB</p></div></div>
        {file ? (
          <div className="file-row">
            <span className="file-icon"><FileText aria-hidden="true" /></span>
            <div className="file-details"><strong title={file.name} tabIndex={0} aria-label={`Selected PDF: ${file.name}`}>{file.name}</strong><span>{formatFileSize(file.size)}{pages ? ` · ${pages} ${pages === 1 ? "page" : "pages"}` : " · Reading PDF…"}</span></div>
            <div className="file-actions"><button className="icon-button" type="button" aria-label="Remove document" onClick={() => { setFile(null); setPages(null); }}><X aria-hidden="true" /></button>
            <button className="replace-link" type="button" onClick={() => fileInput.current?.click()}><RefreshCw aria-hidden="true" /> Replace</button></div>
          </div>
        ) : (
          <div className={`drop-zone${dragging ? " is-dragging" : ""}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={handleDrop}>
            <span className="upload-icon"><UploadCloud aria-hidden="true" /></span>
            <div><p className="drop-title">Drop your PDF here</p><p className="drop-subtitle">or <button type="button" className="text-button" onClick={() => fileInput.current?.click()}>browse files</button></p></div>
          </div>
        )}
        <input ref={fileInput} className="sr-only" tabIndex={-1} type="file" accept="application/pdf,.pdf" onChange={handleFileChange} aria-label="Choose a PDF document" />
        {fileError && <p className="field-error" role="alert"><AlertCircle aria-hidden="true" />{fileError}</p>}
      </div>

      <div className="form-step">
        <div className="step-label"><span className="step-number">2</span><div><h3>Destination fax</h3><p>US numbers only for now</p></div></div>
        <label className="phone-label" htmlFor="fax-number"><span>US fax number</span><span>Example: (555) 555-0123</span></label>
        <div className={`phone-control${phoneInvalid || phoneMissing ? " has-error" : ""}`}>
          <span className="country-code" aria-label="United States country code plus one"><span aria-hidden="true">US</span> +1 <ChevronDown className="chevron" aria-hidden="true" /></span>
          <input id="fax-number" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="(555) 555-0123" value={phone} onChange={(event) => setPhone(formatUSPhone(event.target.value))} onBlur={() => setPhoneTouched(true)} aria-invalid={phoneInvalid || phoneMissing} aria-describedby={phoneInvalid || phoneMissing ? "phone-error" : "phone-hint"} />
        </div>
        {phoneInvalid || phoneMissing ? <p id="phone-error" className="field-error" role="alert"><AlertCircle aria-hidden="true" />{phoneMissing ? "Enter a fax number to continue." : "Enter a valid 10-digit US fax number."}</p> : <p className="field-hint" id="phone-hint">Your number is formatted as you type.</p>}
      </div>

      <div className="form-step summary-step">
        <div className="step-label"><span className="step-number">3</span><div><h3>Review and send</h3><p>Check everything before sending</p></div></div>
        <div className="summary-row"><span>Document</span><strong className="filename-summary" title={file?.name} tabIndex={file ? 0 : undefined}>{file?.name ?? "No document selected"}</strong></div>
        <div className="summary-row"><span>To</span><strong>{phone ? `+1 ${phone}` : "No fax number entered"}</strong></div>
        {file && pages && <div className="summary-row"><span>Pages</span><strong>{pages}</strong></div>}
        <button className="send-button" type="button" disabled aria-disabled="true" title="Fax delivery is coming soon.">Send Fax <ArrowRight aria-hidden="true" /></button>
        <p className="coming-soon"><LoaderCircle aria-hidden="true" /> Fax delivery is coming soon.</p>
        <p className="privacy-note"><ShieldCheck aria-hidden="true" /> {browserPrivacyCopy}</p>
      </div>
    </section>
  );
}
