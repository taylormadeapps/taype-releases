# Video Reference

Video Reference keeps one picture file in sync with the TayPE transport for scoring work.

The video is a reference, not part of the mix. It is not edited on the timeline and it is not included in audio exports.

## Attaching Video

Drop a supported video file anywhere on the timeline, or choose **File > Import > Import Video...**. TayPE accepts video formats supported by macOS, such as common `.mov`, `.mp4`, and `.m4v` files.

TayPE keeps one video reference per reel. Adding a second video replaces the first, wherever on the timeline you drop it.

TayPE copies the video into the reel, so the reel grows by the size of the file.

## Lining Up the Picture

A dropped video starts where you drop it, or at the nearest grid line when snap is on. **Import Video...** starts the video at the playhead.

To move the picture:

1. Put the playhead where the first frame should appear.
2. Choose **View > Video > Set Video First Frame at Playhead**.

**View > Video > Reset Video Offset** moves the first frame back to the start of the timeline.

## Reference Window

The video opens in a floating reference window. Close the window when you do not need to see picture; closing the window does not remove the video from the reel.

Use **View > Video > Show Video Reference** or `Q` to show or hide the window when a reference is attached.

## Sync and Time Readouts

The reference follows the transport playhead, seek, loop, and varispeed. **Time Readouts** (the burn-in) show the time over the picture. The reel position follows the current ruler mode, so you can work against timecode or musical position.

Use **View > Video > Video Audio** or `Shift+Q` to toggle reference audio. Use **View > Video > Time Readouts** or `Option+Q` to show or hide the readouts.

## Removing or Replacing

Drop or import a different video to replace the reference. To remove it from the reel, choose **View > Video > Remove Video Reference**.

Replacing or removing the reference deletes the copy inside the reel. It does not delete the original video file from disk, so keep the original if you may need it again.
