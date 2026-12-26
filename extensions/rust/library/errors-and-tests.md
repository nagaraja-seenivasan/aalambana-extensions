# Error types and tests

An application can use `anyhow`; a library should have its own error type, for example with `thiserror`:

```rust
#[derive(Debug, thiserror::Error)]
pub enum LoadError {
    #[error("can't read {path}")]
    Read { path: String, #[source] source: std::io::Error },
    #[error("line {0} isn't a number")]
    Number(usize),
}
```

Unit tests live beside the code, tests of the public API in `tests/`:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn empty_input_is_an_error() {
        assert!(matches!(parse(""), Err(LoadError::Number(1))));
    }
}
```

Run one with `cargo test empty_input`. Show printed output with `cargo test -- --nocapture`.
