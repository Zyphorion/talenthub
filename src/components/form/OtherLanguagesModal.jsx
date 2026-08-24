import { useState } from "react";

export default function OtherLanguagesModal({ onCancel, onAdd }) {
  const [text, setText] = useState("");
  const [addedCount, setAddedCount] = useState(0);

  const addCurrent = () => {
    if (text.trim()) {
      onAdd(text.trim());
      setText("");
      setAddedCount((n) => n + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
      <div className="w-full max-w-md rounded-card bg-paper p-8">
        <h3 className="font-serif text-[24px] font-[400] text-ink">Other Languages</h3>
        <p className="mt-2 text-[17px] text-stone">
          Add one language at a time. You can add as many as you need.
        </p>

        <label className="mt-5 mb-2.5 block text-[16px] font-medium uppercase tracking-wide text-stone">
          Language
        </label>
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && text.trim()) {
              e.preventDefault();
              addCurrent();
            }
          }}
          placeholder="e.g. French"
          className="w-full rounded-input border border-ink/15 bg-paper px-5 py-4 text-[19px] text-ink placeholder:text-pebble focus:outline-none focus:ring-2 focus:ring-ink/20"
        />

        {addedCount > 0 && (
          <p className="mt-3 text-[15px] text-pebble">
            {addedCount} language{addedCount > 1 ? "s" : ""} added so far.
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-button border border-ink/15 bg-paper px-5 py-3.5 text-[17px] text-ink hover:border-ink/40 transition-colors"
          >
            {addedCount > 0 ? "Done" : "Cancel"}
          </button>
          <button
            type="button"
            onClick={addCurrent}
            className="flex-1 rounded-button bg-ink px-5 py-3.5 text-[17px] font-medium text-paper hover:opacity-90 transition-opacity"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
