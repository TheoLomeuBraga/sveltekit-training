import * as db from "$lib/server/database";

export async function load() {
  return { visits: await db.get_and_add_visits() };
}
