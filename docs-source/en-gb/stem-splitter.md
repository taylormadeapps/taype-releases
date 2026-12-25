# Stem Splitter

Stem Splitter separates a source into musical stems when the required model support is available on your Mac.

## What It Does

Choose one or more audio clips, choose **Split Stems** in Clip Properties, and TayPE renders separate stem tracks for vocals, drums, bass and other material.

Stem Splitter needs a Mac with Apple silicon.

## Model Setup

TayPE does not include the stem splitter model. Download it once before your first split:

1. Choose **Tools > Stem Splitter Setup**.
2. Choose a **Quality**. The options are listed below.
3. Choose **Download Stem Splitter**.
4. Choose **View Licence** to read the model licence, then choose **Accept and Download**.

| Quality | Use it for |
|---------|------------|
| **Fast** | Trying ideas. It is the quickest option. |
| **Balanced** | Everyday splits. This is the default. |
| **High Quality** | A more refined split. It takes longer to process. |

One download covers all three options. To change quality later, open **Tools > Stem Splitter Setup** again and choose another one.

If the model package is missing or unsupported on your Mac, TayPE tells you what is unavailable.

## Split a Clip

1. Stop playback and recording.
2. Cmd+double-click an audio clip to open Clip Properties. To split several clips, select them first. They must all be on the same track.
3. Choose **Split Stems**. With several clips selected, the button is **Split Selected Stems**.

If the track is archived, unarchive it first. If a clip is still rendering, wait for it to finish.

## Rendering

Stem splitting is an offline render. TayPE applies the source clip's gain and fades before splitting, then creates new tracks for the result. TayPE shows progress and keeps the operation undoable where the state of the reel allows it.

The four new tracks appear directly below the source track:

* **Stem - Vocals**
* **Stem - Drums**
* **Stem - Bass**
* **Stem - Other**

TayPE keeps the source clip but disables it, so you do not hear it on top of the stems. To compare the two, open the source clip in Clip Properties and turn off **Disabled**, then mute the stem tracks.

## Practical Use

Use stems to try out arrangements, for restoration and rough remixes, or to isolate a part you want to process. Do not expect perfect separation.
