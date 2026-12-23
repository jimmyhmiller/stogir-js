// As in the United States; whatever else is asked for is an error, till it is there.
for (const x of [0, -0, 1234.5, -1234567.891, 0.0005, 1e15, 999.9995, NaN, Infinity, -Infinity, 123456789012]) console.log(x.toLocaleString(), x.toLocaleString('en-US', { minimumFractionDigits: 2 }), x.toLocaleString('en', { maximumFractionDigits: 0 }), x.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
console.log([1234.5, 'a', null, [5000, undefined]].toLocaleString(), 12345678901234567890n.toLocaleString(), 'a'.localeCompare('B'), 'b'.localeCompare('a', 'en'), 'a'.localeCompare('a', undefined));
const t = (f) => { try { return f(); } catch (e) { return e.name; } };
console.log(t(() => (1).toLocaleString('en', { minimumFractionDigits: 5, maximumFractionDigits: 2 })), t(() => (1).toLocaleString('en', { maximumFractionDigits: -1 })), t(() => [{ toLocaleString: 1 }].toLocaleString()));
