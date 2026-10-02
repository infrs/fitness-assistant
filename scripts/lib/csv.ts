import { createReadStream } from 'node:fs';
import { parse } from 'csv-parse';

/** Streams a CSV file with a header row, yielding one record per line. */
export async function* readCsv(path: string): AsyncGenerator<Record<string, string>> {
  const parser = createReadStream(path).pipe(parse({ columns: true, bom: true }));
  for await (const record of parser) yield record as Record<string, string>;
}
