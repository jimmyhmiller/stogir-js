# stogir-js

JavaScript, described: what its values are, what its operations do, its grammar, what the grammar's nodes mean and its
library, all in the notations of [stogir-runtime](../stogir-runtime). From that description its engine makes the parser, the
bytecode, the compiled code with its inline cases, and the collector (young objects are copied, and those that live move to
an old space that is marked and swept). There is no Coil in the description, and none written for JavaScript alone.

    coil build --release tools/js.coil -o build/js
    build/js PROGRAM.js

`js/js.language` lists the files. The ones to begin with: `values.rt` (what there is on the heap), `shapes.rt` and
`properties.rt` (objects), `operators.rt` (operations, each a list of cases that are tried in order, the fast ones first),
`js.syntax`, and `meaning.rt`.

## Tests

    tests/ways.sh JOBS                       tests/js in all eight ways to run a program, against Node
    tools/test262.py TEST262 PART... --jobs N   the parts of test262, with what fails and why

## What is not there yet

Each of these says so as an error, and none is passed over: modules and dynamic `import`, `with`, `eval` that sees the
names around it (it is as `(0, eval)`), the `d` and `v` flags of regular expressions, options of the `toLocale…`
functions and `Intl`, `normalize` of texts that are not ASCII, buffers that can be resized, `Atomics`.

Different on purpose, for now: `WeakMap`, `WeakSet` and `WeakRef` keep what is in them alive; the names a script declares at its top are
variables of the script and not properties of `globalThis`; a regular expression without `u` matches whole characters and
never half of a pair.
