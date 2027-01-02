# TempoWarp

**Variable-tempo MIDI. Fixed BPM.**

TempoWarp converts a MIDI performance with a changing tempo into a new MIDI file at a constant BPM that you choose. It uses a separate Reference Click MIDI to reconstruct the timing of the original performance. It is free to download and works offline on Windows and Android.

```text
Note MIDI + Reference Click MIDI → TempoWarp → Constant-tempo MIDI
```

## Download (v1.0)

| Platform | Download |
|---|---|
| Windows 10/11 (x64) | [Windows EXE](https://github.com/TempoWarp/tempowarp.github.io/releases/download/v1.0/Tempowarp-win10x64.exe) |
| Android 7.0+ (ARM64) | [ARM64 APK](https://github.com/TempoWarp/tempowarp.github.io/releases/download/v1.0/Tempowarp-android-arm64.apk) |
| Android 7.0+ (ARM32) | [ARM32 APK](https://github.com/TempoWarp/tempowarp.github.io/releases/download/v1.0/Tempowarp-android-arm32.apk) |

Choose the APK that matches your device's architecture. If you are not sure, check your device's specifications.

[Release page](https://github.com/TempoWarp/tempowarp.github.io/releases/tag/v1.0) · [Website](https://tempowarp.github.io/)

## Why TempoWarp?

A performance that speeds up and slows down can be difficult to use in a fixed-tempo project.

TempoWarp is **not ordinary quantization**. It does not simply snap notes to a grid. It uses the timing of your reference clicks to move the performance to a constant tempo, which helps retain its natural feel. Results depend on your material and click file.

## What you need

1. **Note MIDI:** the musical part you want to convert.
2. **Reference Click MIDI:** a separate file that marks the timing of the original performance.

The click file:

- needs at least two clicks;
- uses MIDI notes as clicks (note-on with velocity above zero);
- can use any tracks, channels, pitches and velocities;
- must match the timing of the original performance. Choosing the same BPM is not enough.

TempoWarp does not extract clicks from audio. The in-app guide mentions [TempoFlow](https://tempoflow.pro) as one way to get a click file. TempoFlow is an independent external service, not affiliated with TempoWarp.

## Installation

### Windows

1. Download the EXE.
2. Run it.

No installation or separate Python setup is needed. The file is not code-signed, so Windows may show a warning.

### Android

1. Download the APK for your device.
2. Open the downloaded file.
3. If Android asks, allow installation from that source. On Android 7, this is the **Unknown sources** setting.
4. Tap **Install**.

**About this build:** The v1.0 APKs are debug builds signed with the Android debug key. A future version signed with a different key may require uninstalling the current version before installation. Uninstalling the app may remove its locally stored data.

## Quick start

1. Select your Note MIDI.
2. Select your Reference Click MIDI.
3. Enter the target BPM.
4. Review the other settings, or leave them as they are.
5. Press **Convert**.
6. Press **Save** and choose a location.
7. Import the new file into your DAW and set the project to the same BPM.

For a step-by-step guide, press **[?]** in the app.

## Settings

| Setting | Default | What it does |
|---|---|---|
| Target BPM | None | Tempo of the output file. |
| Beats per click | 1 | Number of quarter-note beats each click represents. |
| Skip intro | 0 s | Excludes the opening from meter and typical-tempo analysis. Does not change the timing map or note positions. |
| Click autocorrection | Off | Attempts to correct missing or extra clicks in steady passages. |
| Timing interpolation | | Adjusts how timing changes are handled between reference clicks. |
| Note processing | | Adjusts how note positions and durations are handled during conversion. |

## Output

- A new MIDI file: Type 1, 960 PPQ.
- Suggested name: `fixed_[BPM]BPM.mid`. You choose where to save it.
- Your original Note MIDI file is not overwritten.
- Note pitches, velocities and channels are preserved.
- Control changes (including sustain pedal), pitch bend, aftertouch, SysEx, markers and other supported performance events are preserved, with their timing transformed. Setup events at the very start stay there.
- Note durations can change.
- Existing tempo and time-signature events are replaced. A time signature inferred from the notes may be added.
- The whole part may be shifted later so that early events are not cut off.
- A text report with warnings is generated.

## Limitations

- MIDI only: no audio processing or audio-to-MIDI conversion.
- A Reference Click MIDI is required.
- Results depend on the accuracy of the clicks.
- Timing before the first click and after the last click is estimated.
- SMPTE-timed MIDI files are not supported.
- Multi-track Type 2 MIDI files are not supported.

TempoWarp is not a DAW or a general-purpose MIDI editor.

## Typical uses

- MIDI obtained from AI-generated music, for example from Suno Studio or Mureka. There is no integration or partnership with these services.
- Performances played without a metronome.
- Preparing MIDI for FL Studio or another DAW, on desktop or Android.

## Privacy

Your files are processed locally on your device. Normal processing needs no account or internet connection.

## Languages

The app is available in English, Russian and other languages. The [website](https://tempowarp.github.io/) has six language versions.

## Feedback

To report a problem or share feedback, use [GitHub Issues](https://github.com/TempoWarp/tempowarp.github.io/issues).

---

TempoWarp is an independent project.
