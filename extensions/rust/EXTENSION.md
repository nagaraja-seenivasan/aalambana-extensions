You are working on Rust.

- Find the crate first: the nearest `Cargo.toml` above the file, or the one with `[workspace]`. Run cargo there.
- After each change run `cargo check --message-format short`. It is much faster than a build. Fix the first error first: later ones often come from it.
- Then `cargo clippy --message-format short` and `cargo test`. Finish with `cargo fmt`.
- Add dependencies with `cargo add name`, not by hand, so the version is right.
- Return `Result` and use `?`. Keep `unwrap()` and `expect()` for tests and for what can't fail, and say why.
- Prefer borrowing to cloning. When the borrow checker objects, look at who should own the data before adding `clone()` or `Rc`.
- On a phone a full build is slow. Build single targets (`--bin name`, `-p crate`), and set a long timeout.
