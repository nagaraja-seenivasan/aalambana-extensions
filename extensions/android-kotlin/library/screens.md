# Screens: edge to edge, keyboard, state

From Android 15 (targetSdk 35) apps draw behind the system bars. Pad the content by the insets:

```kotlin
view.setOnApplyWindowInsetsListener { v, insets ->
    val i = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.ime())
    v.setPadding(i.left, i.top, i.right, i.bottom)
    insets
}
```

In Compose: `Scaffold` passes the padding, `Modifier.imePadding()` keeps a field above the keyboard, and `rememberSaveable` survives a turn of the screen.

A list: `LazyColumn` with a stable `key`, or `RecyclerView` with `DiffUtil`. Not a `Column` in a scroll view for more than a few dozen rows.
