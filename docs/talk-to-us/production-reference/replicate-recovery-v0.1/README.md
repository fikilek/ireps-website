# Replicate production recovery v0.1

Recovered on 12 December 2026 from the existing signed-in Replicate account and local original downloads. All seven successful predictions use `wan-video/wan-2.2-i2v-fast`, source **Web**. Reading prediction records and downloading existing outputs did not generate media, consume credits or establish an API integration.

- [recipes.json](recipes.json): exact visible saved inputs, prompts, prediction IDs, output URLs and observed model/version fields. Credential examples and operational control URLs are excluded. URLs may expire; the local originals are preserved below.
- [output-manifest.json](output-manifest.json): relative raw paths, SHA-256, byte sizes and fresh ffprobe metadata for all seven originals.
- [raw](raw): the seven original MP4 files, copied byte for byte from Downloads. Original download files remain untouched.
- [DIGESTS.sha256](DIGESTS.sha256): SHA-256 ledger for this package, excluding the ledger itself. This proves content integrity, not a digital signature.

Common saved inputs: 720p, 81 frames, 16 fps, `go_fast=true`, `interpolate_output=false`, `sample_shift=12`, both numeric LoRA scales `1`. Each output is H.264, 81 frames, 5.0625 seconds, with no audio stream. Six are 1280 × 720; prediction `28sxqdp37hrmw0d2973b6mr67g` is 1264 × 720. No seed or exact immutable version hash was exposed (`version: hidden`). Do not infer custom LoRA weights or guarantee bit-identical regeneration.

Historical dashboard costs were approximately US$0.11 each. The account showed US$9.23 remaining after recovery. These are observations, not a current quote or spending authority. Generation and purchases remain unauthorised. Provider success status and metadata verification do not establish owner acceptance or cinematic quality; no new full visual review of these clips is claimed by this recovery package.

The recovered workflow informs [Movie Implementation Plan v0.2](../../talk-to-us-movie-implementation-plan-v0.2.md) and the first [Scene 00 test handoff](../../scene-00/scene-00-entry-point-design-v0.1.md). Preserve these originals and create derivatives separately.
