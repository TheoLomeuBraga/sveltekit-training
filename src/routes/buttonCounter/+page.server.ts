import * as db from "$lib/server/database";

export async function load() {
  return { presses: await db.get_button_presses() };
}

import type { Actions } from "./$types";

export const actions: Actions = {
  add_pressed: async (event) => {
    db.add_button_presses();
  },
} satisfies Actions;
