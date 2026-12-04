"use client";

import { useActionState } from "react";
import { importInquiriesAction, type ImportState } from "./actions";

export default function ImportInquiriesForm() {
  const [state, action, pending] = useActionState<ImportState, FormData>(
    importInquiriesAction,
    null,
  );
  return (
    <details className="relative">
      <summary className="cursor-pointer list-none text-sm font-semibold text-orange-dark border border-orange/40 rounded-lg px-4 py-2 hover:bg-orange/5">
        Import from QAF
      </summary>
      <form
        action={action}
        className="absolute right-0 mt-2 w-80 bg-white border border-border rounded-xl shadow-lg p-4 z-10 space-y-3"
      >
        <p className="text-xs text-text-light leading-relaxed">
          In the QAF admin (qafschool.com/admin), open Inquiries and click
          &ldquo;Export for Rooted Faith&rdquo;. Upload that file here. Running
          it again only adds new inquiries.
        </p>
        <input
          type="file"
          name="file"
          accept="application/json,.json"
          required
          className="block w-full text-sm"
        />
        <button
          type="submit"
          disabled={pending}
          className="w-full bg-orange text-white rounded-lg py-2 text-sm font-semibold disabled:opacity-60"
        >
          {pending ? "Importing…" : "Import inquiries"}
        </button>
        {state && (
          <p className={`text-sm ${state.ok ? "text-orange-dark" : "text-red"}`}>
            {state.message}
          </p>
        )}
      </form>
    </details>
  );
}
