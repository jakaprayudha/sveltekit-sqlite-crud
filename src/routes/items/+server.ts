import db, { type Item } from "$lib/db";
import { json, type RequestHandler } from "@sveltejs/kit";

/* =====================
   READ
===================== */
export const GET: RequestHandler = () => {
  const items = db.prepare("SELECT * FROM items").all() as Item[];
  return json(items);
};

/* =====================
   CREATE
===================== */
export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json() as { name: string };

  if (!body.name) {
    return json({ error: "Name is required" }, { status: 400 });
  }

  db.prepare("INSERT INTO items (name) VALUES (?)").run(body.name);
  return json({ success: true });
};

/* =====================
   UPDATE
===================== */
export const PUT: RequestHandler = async ({ request }) => {
  const body = await request.json() as { id: number; name: string };

  db.prepare("UPDATE items SET name=? WHERE id=?")
    .run(body.name, body.id);

  return json({ success: true });
};

/* =====================
   DELETE
===================== */
export const DELETE: RequestHandler = async ({ request }) => {
  const body = await request.json() as { id: number };

  db.prepare("DELETE FROM items WHERE id=?").run(body.id);
  return json({ success: true });
};