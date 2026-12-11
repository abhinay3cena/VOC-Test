<div align="center">

<!-- lang-nav -->
English　　[繁體中文](./docs/readme/README_zh-TW.md)　　[日本語](./docs/readme/README_ja.md)　　[한국어](./docs/readme/README_ko.md)　　[Español](./docs/readme/README_es.md)　　[Français](./docs/readme/README_fr.md)　　[Русский](./docs/readme/README_ru.md)
<!-- lang-nav -->

<p><img src="docs/readme/images/hero.png" alt="RVC Fabric" width="860"></p>

RVC Fabric is real-time voice conversion software for Windows, based on [RVC](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI). It changes your voice in QQ, Discord, and in-game voice chat, and plays music and sound effects directly into voice chat.

**[Download for Windows](https://www.turingmirror.com/releases/rvc-fabric/setup.exe)**　　[Official website](https://www.turingmirror.com/products/rvc-fabric/)　　[Releases](https://github.com/Turing-Mirror/RVC-Fabric/releases)

</div>

## Features

- **Real-time voice conversion:** Choose a voice, convert your microphone input, and switch back to your original voice with one click. Adjust the built-in noise gate, compressor, and five-band equalizer, then save your settings as presets.
- **Audio library:** Manage music, sound effects, and audio clips. Play them alongside your converted voice, loop or overlap playback, set independent volumes, and control playback with global hotkeys.
- **Voices and training:** Download community voice models or train your own. The training wizard handles audio splitting, feature extraction, model training, and index export. Vocal separation and text-to-speech tools are also included.
- **GPU acceleration:** NVIDIA GPUs use CUDA; AMD and Intel GPUs use DirectML. The setup wizard detects your hardware and configures the runtime.

<div align="center"><img src="docs/readme/images/audio.png" alt="Audio library" width="860"></div>

## Quick start

1. Install RVC Fabric and follow the setup wizard. Restart your computer after installing the VB-Cable virtual audio device.
2. In **Device & Audio**, select your microphone and set the output to **CABLE Input**. In the voice settings for QQ, Discord, or your game, set the microphone to **CABLE Output**.
3. Choose a voice on the home page and enable voice conversion. To play music, open **Audio**, import a file, and double-click its entry.
4. Set the local monitoring device to your headphones to hear your converted voice and audio playback.

## Development

The desktop shell uses Tauri, Rust, and React. A background Python worker handles audio processing and communicates with the shell through JSON files.

Requirements: Windows 10 or 11, Node.js 20+, Rust Stable, and Python 3.13 for development scripts.

```powershell
cd app
npm ci
npm run tauri:dev
```

Run frontend tests with `npm test` from `app`; backend tests with `scripts\run_tests.bat`. A Windows setup executable can be built from **Actions → Build RVC Fabric**. Successful builds upload the installer as the **RVC Fabric Setup x64** artifact.

See the [English user guide](./docs/readme/README_en.md) for more information.

## Community

| Platform | Account |
| --- | --- |
| Bilibili | [Turing Mirror](https://space.bilibili.com/3546871148579062) |
| Douyin | [Turing Mirror](https://v.douyin.com/6NxXcrKK9cc) |
| RedNote | [Turing Mirror](https://www.xiaohongshu.com/user/profile/65f56bf1000000000b00e094) |
| YouTube | [Turing Mirror](https://www.youtube.com/@TuringMirror) |
| QQ group | Turing Mirror community, group number 1077458748 |

## Licensing

The source code is licensed under the [MIT License](./LICENSE). Model weights, voice packs, and third-party resources are subject to their own licenses. Obtain permission from the person concerned before using their voice for training or conversion.
