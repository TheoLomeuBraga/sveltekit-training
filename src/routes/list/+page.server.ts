import * as db from "$lib/server/database";

export async function load() {
  return { itens: await db.get_item_list() };
}

import type { Actions } from "./$types";

export const actions: Actions = {
  add_item_to_list: async ({ cookies, request }) => {
    const data = await request.formData();
    db.add_item(data.get("item") as string);
  },
} satisfies Actions;
