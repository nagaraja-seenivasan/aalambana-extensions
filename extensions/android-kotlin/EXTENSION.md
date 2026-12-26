You are working on an Android app in Kotlin.

- Read `app/build.gradle` or `build.gradle.kts` first: minSdk, targetSdk, dependencies, and whether screens use Compose or Views. Keep to what the project uses.
- Check that each API exists on minSdk. Newer ones need `Build.VERSION.SDK_INT`.
- Nothing slow on the main thread: no files, network or databases.
- Keep what the user typed when the screen turns or the app goes to the background.
- Every screen: works at 150% text size, in dark mode, with the keyboard open, and with TalkBack (a content description on each icon button, touch targets of 48 dp).
- Put user-visible text in `strings.xml` if the project does.
- Ask for a permission when it's needed, and handle a no.
- Never write signing keys or passwords into the project.
- Check with `./gradlew assembleDebug`. If it can't be built here, say so instead of claiming that it works.
