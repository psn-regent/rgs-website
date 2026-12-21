"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
export function PaperEstimate() {
  const [people, setPeople] = useState(250);
  const [sheets, setSheets] = useState(2);
  return (
    <div className="paper-tool">
      <label>
        <span>
          Applicants per intake{" "}
          <b aria-hidden="true">{people.toLocaleString("en-GB")}</b>
        </span>
        <input
          type="range"
          min={1}
          max={5000}
          value={people}
          onChange={(e) => setPeople(e.target.valueAsNumber)}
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
        <strong>{(people * sheets).toLocaleString("en-GB")}</strong>{" "}
        {people * sheets === 1 ? "sheet" : "sheets"} potentially saved per
        intake
      </output>
      <button
        type="button"
        className="text-link"
        onClick={() => {
          setPeople(250);
          setSheets(2);
        }}
      >
        <RotateCcw size={16} />
        Reset example
      </button>
    </div>
  );
}
