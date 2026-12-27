"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
export function PaperEstimate() {
  const [requests, setRequests] = useState(250);
  const [sheets, setSheets] = useState(2);
  return (
    <div className="paper-tool">
      <label>
        <span>
          Requests per month{" "}
          <b aria-hidden="true">{requests.toLocaleString("en-GB")}</b>
        </span>
        <input
          type="range"
          min={1}
          max={5000}
          value={requests}
          onChange={(e) => setRequests(e.target.valueAsNumber)}
        />
      </label>
      <label>
        <span>
          Sheets per copy <b aria-hidden="true">{sheets}</b>
        </span>
        <input
          type="range"
          min={1}
          max={20}
          value={sheets}
          onChange={(e) => setSheets(e.target.valueAsNumber)}
        />
      </label>
      <output aria-live="polite" aria-atomic="true">
        <strong>{(requests * sheets).toLocaleString("en-GB")}</strong>{" "}
        {requests * sheets === 1 ? "sheet" : "sheets"} potentially saved per
        month
        <span className="block mt-3">
          At the same volume for a year, that would save{" "}
          {(requests * sheets * 12).toLocaleString("en-GB")} sheets.
        </span>
      </output>
      <button
        type="button"
        className="text-link"
        onClick={() => {
          setRequests(250);
          setSheets(2);
        }}
      >
        <RotateCcw size={16} />
        Reset example
      </button>
    </div>
  );
}
