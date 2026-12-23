
class Node { constructor(value, next) { this.value = value; this.next = next; } }
let seed = 42;
function random() {
  seed = seed * 3877 + 29573;
  
  let q = seed / 139968; let low = 0; let bit = 4096;
  while (bit >= 1) { if (low + bit <= q) low = low + bit; bit = bit / 2; }
  seed = seed - low * 139968;
  return seed;
}
function merge(a, b) {
  let head = new Node(0, null); let last = head;
  while (a !== null && b !== null) {
    if (a.value <= b.value) { last.next = a; a = a.next; } else { last.next = b; b = b.next; }
    last = last.next;
  }
  if (a !== null) last.next = a; else last.next = b;
  return head.next;
}
function sort(list) {
  if (list === null || list.next === null) return list;
  let slow = list; let fast = list.next;
  while (fast !== null && fast.next !== null) { slow = slow.next; fast = fast.next.next; }
  let second = slow.next; slow.next = null;
  return merge(sort(list), sort(second));
}
let check = 0;
for (let round = 0; round < 30; round = round + 1) {
  let list = null;
  for (let i = 0; i < 20000; i = i + 1) list = new Node(random(), list);
  list = sort(list);
  let i = 1;
  while (list !== null) { check = check + list.value * i; i = i + 1; list = list.next; }
}
console.log(check);
