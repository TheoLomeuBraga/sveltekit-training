export let visits = 0;

export function get_and_add_visits() {
  visits++;
  return visits;
}

export let presses = 0;

export function get_button_presses() {
  return presses;
}

export function add_button_presses() {
  presses++;
}

export let item_list: Array<String> = [];

export function add_item(item: String) {
  item_list.push(item);
}

export function get_item_list() {
  return item_list;
}
