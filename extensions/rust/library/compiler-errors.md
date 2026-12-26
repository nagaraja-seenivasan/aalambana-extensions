# Common compiler errors and what fixes them

| Error | What it means | Usual fix |
|---|---|---|
| E0382 use of moved value | The value went to another owner | Borrow it (`&x`), or clone it if both need one |
| E0499, E0502 borrowed twice | A mutable borrow overlaps another | End the first use sooner, or split the data |
| E0505 moved while borrowed | A reference still needs it | Move it after the last use of the reference |
| E0597 doesn't live long enough | A reference outlives its value | Return an owned value, or keep the value further out |
| E0308 mismatched types | Two types where one is expected | Read "expected" and "found"; look for a missing `?`, `.into()` or `;` too many |
| E0277 trait not implemented | The type can't do that | Derive it, implement it, or add a bound |
| E0432, E0433 unresolved | Missing `use`, `mod` or dependency | Check `mod` in `lib.rs` or `main.rs`, then `Cargo.toml` |
| E0106 missing lifetime | The compiler can't tell which input the output borrows from | Return an owned type, or name the lifetime |

`rustc --explain E0382` prints a longer explanation without internet.
