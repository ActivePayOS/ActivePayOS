import { NextResponse } from "next/server";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Count bytes while reading, including requests without Content-Length. */
export async function readExportRequest(request: Request, maxBytes: number): Promise<
  { body: Record<string, unknown>; error?: never } | { body?: never; error: NextResponse }
> {
  const tooLarge = () => ({ error: NextResponse.json({ error: "Request body too large" }, { status: 413 }) });
  if (Number(request.headers.get("content-length")) > maxBytes) return tooLarge();
  const reader = request.body?.getReader();
  if (!reader) return { error: NextResponse.json({ error: "Invalid JSON body" }, { status: 400 }) };
  try {
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return tooLarge();
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const body: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (!isRecord(body)) return { error: NextResponse.json({ error: "Expected a JSON object" }, { status: 400 }) };
    return { body };
  } catch {
    return { error: NextResponse.json({ error: "Invalid JSON body" }, { status: 400 }) };
  } finally {
    reader.releaseLock();
  }
}

/** Reject wrong types instead of letting objects reach renderers or spreadsheet cells. */
export function validFields(
  body: Record<string, unknown>,
  fields: { strings?: string[]; numbers?: string[]; booleans?: string[] },
): boolean {
  return (fields.strings ?? []).every(key => body[key] === undefined || (typeof body[key] === "string" && body[key].length <= 1000))
    && (fields.numbers ?? []).every(key => body[key] === undefined || (typeof body[key] === "number" && Number.isFinite(body[key])))
    && (fields.booleans ?? []).every(key => body[key] === undefined || typeof body[key] === "boolean");
}
