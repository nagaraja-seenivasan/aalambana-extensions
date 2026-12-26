# Gradle errors and what fixes them

- **Unsupported class file major version**: the JDK is newer than this Gradle knows. Use JDK 17 or 21, or update the Gradle wrapper.
- **SDK location not found**: `local.properties` needs `sdk.dir=/path/to/sdk`. That file isn't committed.
- **Manifest merger failed**: the message names both sides. Often a missing `android:exported` on an activity with an intent filter.
- **Duplicate class**: two libraries bring the same one. `./gradlew :app:dependencies` shows where from; exclude one.
- **Unresolved reference** after adding a library: the wrong configuration, or a version that doesn't exist.
- **compileSdk too low**: a library asks for a newer one. Raise compileSdk; targetSdk can stay.

`./gradlew assembleDebug --stacktrace` tells more. Read the first "Caused by", not the last line.
