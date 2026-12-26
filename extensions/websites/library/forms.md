# Forms that people can fill in

```html
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-error">
  <p id="email-error" role="alert" hidden></p>
  <button>Send</button>
</form>
```

- The right `type`, `inputmode` and `autocomplete` bring the right keyboard and fill things in.
- Text in inputs at least 16 px, or iPhones zoom in.
- Say what's wrong beside the field, in words that help: "Enter an address like name@example.com".
- Check again on the server. Checks in the page are only a convenience.
- After sending, disable the button and say what happened. Keep what was typed when it fails.
