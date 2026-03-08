import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const bookmarksResource = new Command("bookmarks")
  .description("Manage bookmarks");

// ── LIST ──────────────────────────────────────────────
bookmarksResource
  .command("list")
  .description("List and search bookmarks")
  .option("--query <query>", "Search query")
  .option("--tags <tags>", "Filter by tags (comma-separated)")
  .option("--types <types>", "Filter by types: ARTICLE,VIDEO,IMAGE,AUDIO,PDF,DOCUMENT,OTHER")
  .option("--special <special>", "Filter by special: READ,UNREAD,STAR")
  .option("--limit <n>", "Max results", "20")
  .option("--cursor <cursor>", "Pagination cursor")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    "\nExamples:\n  saveit-cli bookmarks list\n  saveit-cli bookmarks list --query \"web development\" --json\n  saveit-cli bookmarks list --tags design,ux --limit 5\n  saveit-cli bookmarks list --types ARTICLE,VIDEO\n  saveit-cli bookmarks list --special UNREAD --limit 10",
  )
  .action(async (opts: Record<string, string | undefined>) => {
    try {
      const params: Record<string, string> = {
        limit: opts.limit ?? "20",
      };
      if (opts.query) params.query = opts.query;
      if (opts.tags) params.tags = opts.tags;
      if (opts.types) params.types = opts.types;
      if (opts.special) params.special = opts.special;
      if (opts.cursor) params.cursor = opts.cursor;

      const data = await client.get("/bookmarks", params);
      output(data, {
        json: opts.json === "" || opts.json === "true" ? true : !!opts.json,
        format: opts.format,
        fields: opts.fields?.split(","),
      });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── CREATE ────────────────────────────────────────────
bookmarksResource
  .command("create")
  .description("Create a new bookmark")
  .requiredOption("--url <url>", "URL to bookmark (required)")
  .option("--title <title>", "Bookmark title")
  .option("--description <description>", "Bookmark description")
  .option("--tags <tags>", "Comma-separated tags")
  .option("--type <type>", "Bookmark type: ARTICLE, VIDEO, IMAGE, AUDIO, PDF, DOCUMENT, OTHER")
  .option("--json", "Output as JSON")
  .addHelpText(
    "after",
    '\nExamples:\n  saveit-cli bookmarks create --url "https://example.com"\n  saveit-cli bookmarks create --url "https://example.com" --title "Example" --tags dev,web\n  saveit-cli bookmarks create --url "https://example.com" --type ARTICLE --json',
  )
  .action(async (opts: Record<string, string | boolean | undefined>) => {
    try {
      const body: Record<string, unknown> = {
        url: opts.url as string,
      };
      if (opts.title) body.title = opts.title;
      if (opts.description) body.description = opts.description;
      if (opts.tags) body.tags = (opts.tags as string).split(",");
      if (opts.type) body.type = opts.type;

      const data = await client.post("/bookmarks", body);
      output(data, { json: !!opts.json });
    } catch (err) {
      handleError(err, !!opts.json);
    }
  });

// ── DELETE ────────────────────────────────────────────
bookmarksResource
  .command("delete")
  .description("Delete a bookmark")
  .argument("<id>", "Bookmark ID")
  .option("--json", "Output as JSON")
  .addHelpText(
    "after",
    "\nExamples:\n  saveit-cli bookmarks delete bm_123456\n  saveit-cli bookmarks delete bm_123456 --json",
  )
  .action(async (id: string, opts: { json?: boolean }) => {
    try {
      await client.delete(`/bookmarks/${id}`);
      output({ deleted: true, bookmark_id: id }, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
