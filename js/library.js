// The functions of arrays that call one they are given. They are programs, so that they are compiled together with
// what they call. `%%…` is an operation of the engine (meaning.rt), which no other program has.

// The items of `a` in the order `f` says, those that are alike as they were: in it, or in another.
// First runs of eight, each put in order, and then two runs at a time are made one.
function by(a, f) {
  const n = a.length;
  for (let from = 0; from < n; from += 8) {
    const to = from + 8 < n ? from + 8 : n;
    for (let i = from + 1; i < to; i++) {
      const v = a[i];
      let j = i;
      while (j > from && %%call(f, undefined, a[j - 1], v) > 0) { a[j] = a[j - 1]; j--; }
      a[j] = v;
    }
  }
  if (n <= 8) return a;
  let b = %%array();
  for (let i = 0; i < n; i++) %%push(b, undefined);
  for (let wide = 8; wide < n; wide *= 2) {
    for (let from = 0; from < n; from += 2 * wide) {
      const middle = from + wide < n ? from + wide : n, to = from + 2 * wide < n ? from + 2 * wide : n;
      let i = from, j = middle, k = from;
      while (i < middle && j < to) if (%%call(f, undefined, a[i], a[j]) > 0) b[k++] = a[j++]; else b[k++] = a[i++];
      while (i < middle) b[k++] = a[i++];
      while (j < to) b[k++] = a[j++];
    }
    const t = a; a = b; b = t;
  }
  return a;
}

({
  'Array.prototype.forEach'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = 0; i < n; i++) if (%%has(o, i)) %%call(f, on, o[i], i, o);
  },
  'Array.prototype.map'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    const out = %%like(o, n);
    for (let i = 0; i < n; i++) if (%%has(o, i)) %%put(out, i, %%call(f, on, o[i], i, o));
    return %%lengthen(out, n);
  },
  'Array.prototype.filter'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    const out = %%like(o, 0);
    let to = 0;
    for (let i = 0; i < n; i++) if (%%has(o, i)) { const v = o[i]; if (%%call(f, on, v, i, o)) %%put(out, to++, v); }
    return out;
  },
  'Array.prototype.some'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = 0; i < n; i++) if (%%has(o, i)) if (%%call(f, on, o[i], i, o)) return true;
    return false;
  },
  'Array.prototype.every'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = 0; i < n; i++) if (%%has(o, i)) if (!%%call(f, on, o[i], i, o)) return false;
    return true;
  },
  'Array.prototype.find'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = 0; i < n; i++) { const v = o[i]; if (%%call(f, on, v, i, o)) return v; }
  },
  'Array.prototype.findIndex'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = 0; i < n; i++) if (%%call(f, on, o[i], i, o)) return i;
    return -1;
  },
  'Array.prototype.findLast'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = n - 1; i >= 0; i--) { const v = o[i]; if (%%call(f, on, v, i, o)) return v; }
  },
  'Array.prototype.findLastIndex'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    for (let i = n - 1; i >= 0; i--) if (%%call(f, on, o[i], i, o)) return i;
    return -1;
  },
  'Array.prototype.reduce'(f, first = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    let i = 0, r = first;
    if (first === undefined && arguments.length < 2) {
      while (i < n && !%%has(o, i)) i++;
      if (i >= n) %%empty();
      r = o[i++];
    }
    for (; i < n; i++) if (%%has(o, i)) r = %%call(f, undefined, r, o[i], i, o);
    return r;
  },
  'Array.prototype.reduceRight'(f, first = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    let i = n - 1, r = first;
    if (first === undefined && arguments.length < 2) {
      while (i >= 0 && !%%has(o, i)) i--;
      if (i < 0) %%empty();
      r = o[i--];
    }
    for (; i >= 0; i--) if (%%has(o, i)) r = %%call(f, undefined, r, o[i], i, o);
    return r;
  },
  'Array.prototype.flatMap'(f, on = undefined) {
    const o = %%object(this), n = %%length(o);
    %%function(f);
    const out = %%like(o, 0), all = %%array();
    for (let i = 0; i < n; i++) if (%%has(o, i)) %%flatten(all, %%call(f, on, o[i], i, o));
    for (let i = 0; i < all.length; i++) %%put(out, i, all[i]);
    return out;
  },
  'Array.prototype.sort'(f) {
    %%comparator(f);
    const o = %%object(this), n = %%length(o);
    const all = %%found(o, n);
    let there = all.length;
    while (there > 0 && all[there - 1] === undefined) there--;
    const missing = all.length - there;
    all.length = there;
    return %%back(o, f === undefined ? %%sorted(all) : by(all, f), missing, n);
  },
  'Array.prototype.toSorted'(f) {
    %%comparator(f);
    const o = %%object(this), n = %%length(o);
    const all = %%found(o, n);
    while (all.length > 0 && all[all.length - 1] === undefined) all.length--;
    const out = f === undefined ? %%sorted(all) : by(all, f);
    for (let i = all.length; i < n; i++) %%push(out, undefined);
    return out;
  },
});
