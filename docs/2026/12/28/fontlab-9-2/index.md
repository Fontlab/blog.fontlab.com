I’ve been thinking for some time about how little a font editor knows about the letters we draw in it.

Suppose I’m making a Bold Condensed. As I make the letters heavier and narrower, I’ll probably want to shorten the serifs as well. On the *n* in *Wonder*, I’d move the tip of the serif a little closer to the stem and leave the curve of the bracket alone.

I can see at a glance which points to move. How would FontLab know? The stem, the bracket and the serif are all part of the same contour.

## From stems to skeletons

We took a first step in this direction with the **Stem** tool in FontLab 9. When you select a stem, FontLab identifies its two edges and measures the distance between them.

Imagine measuring a stroke at intervals along its length. Join the midpoints of those measurements and you’ll trace the path of the stroke. Keep the measurements themselves and you’ll also know how its thickness varies.

Try that on the left stem of the *n*, working your way down. By the time you reach the baseline, you’re measuring across the entire foot of the letter. To tell how thick the stem is and how far the serif projects on either side, you need to know where the two strokes join.

In **FontLab 9.2** we can recover that information from the outline. The paths of the strokes, their thicknesses and the way they join form an editable skeleton of the glyph. We call it **Bones**.

When I shorten the serif, FontLab uses the skeleton to work out which points of my original outline to move and by how much. There’s no need to reconstruct the letter from strokes.

[![](/media/fontlab-9-2/bones.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558206/blog/video/fontlab-9-2-bones-cc63aea038.mp4)

Transcript

Choose Tools › Bones › Create Bones. Each line follows the middle of a stroke. In Change width, choose Bones. Change width with Vertical stem at 100%. The o keeps its weight as it narrows. In Change weight, try lighter, then heavier. Watch the shoulder of the n fill out.

[MP4 · 464 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558206/blog/video/fontlab-9-2-bones-cc63aea038.mp4)

FontLab finds the skeleton automatically when you change width or weight. To inspect it yourself, select a glyph in the Font window and choose **Tools > Bones > Create Bones**. In the Glyph window, switch between **Body** and **Bones** to compare the outline with its skeleton.

If FontLab has treated a serif as part of the stem, choose **Edit Bones** and mark that path as a serif. You can also move nodes and adjust stroke widths. Editing the skeleton leaves the outline intact. The next Action that uses Bones will take your corrections into account.

## How narrow can you make an n?

I like to try this on *noon*. With the two round letters side by side, it’s easy to see when the middle of the word starts to look too dark.

Open **Actions**, set **Glyphs** to **Text** and type *noon*. Under **Adjust**, choose **Change width** and select **Bones**. Leave **Vertical stem** checked at 100% and bring the width down to 80%. Watch how the stems of the *n* move closer together while keeping their thickness.

[![](/media/fontlab-9-2/narrow-noon.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558205/blog/video/fontlab-9-2-narrow-noon-677a51d6f9.mp4)

Transcript

Set Glyphs to Text and type “noon”. Choose Adjust › Change width. Leave Vertical stem at 100%. Watch the two o’s as I narrow the word to 80%. Four letters, but only two glyphs to change.

[MP4 · 208 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558205/blog/video/fontlab-9-2-narrow-noon-677a51d6f9.mp4)

FontLab previews all four letters and changes each glyph just once. You can paste a longer sample or mix in glyph names such as `/n.alt`. With Aidus active, type `?` for **Smart Content**.

## From Regular to Bold Condensed

To try the same idea on a whole font, start with a single Regular master and choose **Font > Add Variation…**. Select **Generate with Bones** and type *Bold*. The preview gets heavier. Add *Condensed* to the name and the letters get narrower as well.

[![](/media/fontlab-9-2/bold-condensed.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558205/blog/video/fontlab-9-2-bold-condensed-22a54274a5.mp4)

Transcript

In Add Variation, choose Generate with Bones. Type “Bold” and watch the preview. Add “Condensed” to the name. I’ll add the two missing axes here. Both changes came from the same Regular.

[MP4 · 244 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558205/blog/video/fontlab-9-2-bold-condensed-22a54274a5.mp4)

You can add the missing axes in the same dialog. For a Light, select Regular again in **Layers & Masters**. Each new master starts from the one you’ve selected.

## Beyond the weights you’ve drawn

The copy of Lato in this example has two masters, Regular (400) and Bold (700). For the label *Wildflower Honey*, I’d like *Wildflower* lighter than Regular and *Honey* heavier than Bold.

In **Actions > Adjust > Change weight**, choose **Axial & Bones**. At the **Axial** end of the **Method mix** slider, FontLab interpolates between the two masters. Ask for a weight outside that range and it extrapolates, following the changes you drew from one master to the other.

At 200, *Wildflower* looks about right to me. At 900, the counter of the *e* in *Honey* is getting tight. Keep the weight at 900 and move **Method mix** toward **Bones**. Watch how the counter opens up as FontLab blends in the result it calculated from the skeleton.

[![](/media/fontlab-9-2/method-mix.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558207/blog/video/fontlab-9-2-method-mix-bbca4728c6.mp4)

Transcript

This Lato has two masters, Regular and Bold. In Change weight, start with Axial. I want Wildflower lighter than Regular. At 900, the e in Honey starts to close up. I’ll blend in Bones to open up the e. Watch the space inside the e. Here’s the label with Method mix at 25%.

[MP4 · 423 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558207/blog/video/fontlab-9-2-method-mix-bbca4728c6.mp4)

### The diagonals in A and N

A diagonal can be the heaviest stroke in one letter and the lightest in the next. Take the N and the A in *NANO*.

In **Change weight**, move **Method mix** to **Bones** and turn on **Use traditional stroke contrast**. As you raise **Contrast**, the diagonal of the N stays heavy while the two uprights get lighter. In the A, it’s the rising diagonal that gets lighter.

[![](/media/fontlab-9-2/contrast.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558207/blog/video/fontlab-9-2-contrast-9f05c77e3e.mp4)

Transcript

I’ll use traditional contrast on NANO. Compare the diagonals in A and N. The rising stroke of the A gets lighter. In the N, it’s the uprights that get lighter.

[MP4 · 169 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558207/blog/video/fontlab-9-2-contrast-9f05c77e3e.mp4)

For finer control, switch to **X and Y**. With traditional contrast on, `+10` in X adds ten units to the falling stroke of the A. Enter `-5` in Y to take five off the rising stroke.

## Back to the serifs in Wonder

Select the letters of *Wonder*, open **Actions > Adjust > Serifs** and leave **Original** selected. Watch the feet of the *n* as I reduce **Length** from 85 to 75. FontLab takes ten units off each serif, preserving the differences in length between them.

[![](/media/fontlab-9-2/adjust-serifs.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558207/blog/video/fontlab-9-2-adjust-serifs-798a712959.mp4)

Transcript

Select the letters and choose Adjust › Serifs. Leave Original selected and drag Length. Watch both feet of the n move together. I’ll settle on 75, ten units shorter.

[MP4 · 220 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558207/blog/video/fontlab-9-2-adjust-serifs-798a712959.mp4)

For the second version of *Wonder* I gave Noto Sans a little more contrast, chose **Smooth** in the Serifs Action and adjusted **Radius** to round the joins.

I chose **corners** because I wanted the *n*, *d* and *r* to share a serif. First I’ll show you the two nodes I’m moving at the tip of the serif. Then you’ll see the same edit again in *Wonder*. Watch the feet of all three letters.

[![](/media/fontlab-9-2/corner-serifs.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558208/blog/video/fontlab-9-2-corner-serifs-b4bbac24e9.mp4)

Transcript

First I’ll add some contrast to Noto Sans. Add Smooth serifs as corner components. Radius controls the curve of the bracket. Open the corner shared by n, d and r. Select both nodes and drag the tip. Watch the same drag change all three letters.

[MP4 · 358 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558208/blog/video/fontlab-9-2-corner-serifs-b4bbac24e9.mp4)

Choose **contours** to edit each outline separately, or start with shared corners and **Expand** just the one you want to change. For a different shape, try **Slab** or **Wedge**. A wedge with **Tip thickness** set to zero comes to a point.

## Small caps for Chapter Two

Scale down a capital H to small-cap height and set it next to the full-size C in *Chapter Two*. The H will probably look too light. How much weight you need to put back may be quite different in Regular and Bold.

Select the capitals in the Font window, choose **Font > Add > Small Caps…** and type *Chapter Two* in the preview. The C and T stay full size. **Auto** estimates the proportions and stroke weights of the small caps from your capitals and font dimensions.

[![](/media/fontlab-9-2/small-caps.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558208/blog/video/fontlab-9-2-small-caps-4dd773a5c4.mp4)

Transcript

I’ll start by shrinking the capitals. The small H looks too light next to the C. Select the capitals and choose Add › Small Caps. Type “Chapter Two” in the preview. On the right, Auto restores the weight. If you’ve drawn h.sc, use it as a guide.

[MP4 · 296 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558208/blog/video/fontlab-9-2-small-caps-4dd773a5c4.mp4)

If you’ve drawn `h.sc`, FontLab can use your own small cap as a guide. It measures the uprights, crossbar, proportions and spacing of the H and suggests settings for the other letters.

Switch masters in the preview to adjust each one, then choose **Save defaults**. Use **Build in > All masters** to fill in the missing small caps across the family.

With compatible weight masters, **Create as variable components** keeps the small caps linked to the capitals. You can choose different weights for the X and Y coordinates.

### Subscripts, superscripts and fractions

Why draw two small versions of the same figure? Compare the 2 in *a₂* with the one in *½*. Even if they’re identical in size and weight, the subscript drops below the baseline and the denominator sits on it.

Select the digits and open **Font > Add**. Use **Subscripts** for *a₂* and **Superscripts** for *x²*. For fractions, **Numerators** and **Denominators** start at the same size as the superscripts. The tops of the numerators line up with the capitals. Use **Keep stroke** to adjust how much weight the smaller figures retain.

[![](/media/fontlab-9-2/figures.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558208/blog/video/fontlab-9-2-figures-3fe5ca2f11.mp4)

Transcript

Select the digits and open Font › Add. Choose Subscripts for the lower 2. Choose Superscripts for the exponent. Adjust the weight of the 2 with Keep stroke. For fractions, start with Numerators. Choose Denominators for the bottom digits. Only the subscript dips below the baseline.

[MP4 · 351 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558208/blog/video/fontlab-9-2-figures-3fe5ca2f11.mp4)

Once you’ve settled on the proportions, you can enter `a.sc`, `two.sups` and `three.dnom` together in **Build Glyphs**. FontLab uses each master’s settings. To resize drawings you’ve already made, use the **Optical scale** Action.

## Filling gaps in the kerning

In *LAVA* I’ve already kerned **AV** by hand. I’d like FontLab to suggest a value for **VA** and leave **AV** alone.

**Font > Kerning > Autokern** fills in missing pairs in the current master, keeping the values and exceptions you’ve already set. The menu shows which method is active. FontLab checks common Latin, Cyrillic and Greek pairs, including punctuation, and uses your kerning classes.

If the outlines need to stay apart, turn on **Avoid overlaps** in **Preferences > Spacing** and set **Minimum clearance** in font units. For class pairs, FontLab checks the other class members too.

[![](/media/fontlab-9-2/autokern.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558209/blog/video/fontlab-9-2-autokern-060582dc7e.mp4)

Transcript

I’ve kerned AV, but VA is still too loose. Choose Font › Kerning › Autokern. VA closes up and my AV stays put. In Superkerning, select Cyrillic. Filter for Auto kerned pairs. Search for “Т \*” to see pairs starting with Т.

[MP4 · 289 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558209/blog/video/fontlab-9-2-autokern-060582dc7e.mp4)

You can review the results a few letters at a time. In **Superkerning**, choose **Cyrillic** and **Auto kerned**, then search for pairs beginning with **Т**. As you correct each pair, it stays in its row until you change the filters or the search.

A dash marks a pair that hasn’t been kerned yet. A light blue **0** means FontLab has checked the pair and suggests leaving the spacing alone. You can accept that zero just like any other value.

## What a comma can tell you about a period

If I tuck a comma a little farther under a *W*, I’ll probably want to move a period closer to a *V* as well. In this face the right sides of the W and V have much the same slope, and the left edges of the two punctuation marks are almost identical.

FontLab compares both sets of edges before it uses one pair as an example for the other. If too many pairs qualify, raise the **Similarity threshold** in **Preferences > Spacing**.

**Learn from edits** is on by default for Optical and Neural autokerning. Each master keeps its own examples to guide future suggestions. To update existing automatic pairs as well, turn on **Recalculate automatic pairs after edits** in **Preferences > Spacing**. The clip shows my edit to the comma and FontLab’s adjustment to the period one after the other.

[![](/media/fontlab-9-2/learn-from-edits.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558211/blog/video/fontlab-9-2-learn-from-edits-3c0466e067.mp4)

Transcript

W and V have similar right edges. In Spacing, allow automatic pairs to update. I’ll tuck the comma under the W. FontLab moves the period closer to the V. The gray edges mark the old positions.

[MP4 · 198 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558211/blog/video/fontlab-9-2-learn-from-edits-3c0466e067.mp4)

If you’ve already kerned part of the font, select a few pairs you’re happy with in **Superkerning** and choose **Learn from Selected Pairs** in the panel menu.

### Following a change from AWAKE to LAVA

With recalculation on, tighten **WA** in *AWAKE*. Superkerning briefly shows the other pairs that changed, largest changes first. Hover over a pair to compare the old and new values. Click **VA** and you’re back in *LAVA*, looking at the pair we left to FontLab.

[![](/media/fontlab-9-2/review-kerning.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558210/blog/video/fontlab-9-2-review-kerning-132306389f.mp4)

Transcript

I left too much space after W and V. In Superkerning, drag left to tighten WA. The yellow strip shows what else changed. Click VA to check the fit in LAVA. Accept VA to keep it on the next pass. I tightened WA and FontLab adjusted VA.

[MP4 · 347 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558210/blog/video/fontlab-9-2-review-kerning-132306389f.mp4)

Automatic values are blue. If the new spacing looks right, choose **Accept Selected Kerning**. The value turns green. FontLab skips accepted and corrected pairs, along with the gray manual values, the next time you autokern a selection.

A single Undo reverses a correction and all the changes it prompted. To get a fresh suggestion for an accepted pair, select just that pair and press the semicolon key.

## When AV opens up between masters

In this font **AV** looks right in both masters, at 400 and 900, but opens up too much halfway between them. I’d like to tighten just that pair at 650 without adding a master there.

FontLab 9.2 uses AFDKO 5.0.1 to compile a rule like this one in the `kern` feature.

```text
pos A V (-40 wght=650u:-80 wght=900u:-60);
```

The adjustment is −40 units at the default weight of 400, −80 at 650 and −60 at 900. Compile the feature and compare the three settings. The gray edge in the close-up shows where the V used to be.

[![](/media/fontlab-9-2/variable-kerning.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558211/blog/video/fontlab-9-2-variable-kerning-273a190779.mp4)

Transcript

AV looks right at 400 and 900. At 650 the gap is too wide. I’ll set AV to −80 at weight 650. Compile the rule and watch the V. The gray edge marks the old position. The spacing at 400 and 900 stays the same.

[MP4 · 272 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558211/blog/video/fontlab-9-2-variable-kerning-273a190779.mp4)

You can vary mark positions and cursive joins in much the same way. Variable TrueType and CFF2 fonts carry those adjustments through to export. Static instances get the values for their location.

## Two ligatures in one word

Type *first* with standard ligatures on. In our example the *fi* joins and the *st* stays separate, even though the font contains both ligatures.

When you choose **Add Auto Features** in the Features panel, FontLab puts `f_i` in Standard Ligatures (`liga`) and `s_t` in Discretionary Ligatures (`dlig`). Turn on **Preview rule** in the panel menu and click in either substitution. Below the code you’ll see the glyphs going into the rule and the result. If the rule uses a class, click a blue glyph to try another member.

[![](/media/fontlab-9-2/preview-rules.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558212/blog/video/fontlab-9-2-preview-rules-dd88be55c9.mp4)

Transcript

I drew both ligatures, so why does only fi join? In Features, choose Add Auto Features. Turn on Preview rule and click in the fi rule. FontLab put fi in liga. The st rule is in dlig. Turn on dlig and st joins too.

[MP4 · 369 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558212/blog/video/fontlab-9-2-preview-rules-dd88be55c9.mp4)

For this display face I’d like both ligatures on by default. Rename the glyph to `s_t.liga`, choose **Update Auto Features** and compile. Leave only standard ligatures on and try *The first edition sold out last August.* The *st* should now join in *first*, *last* and *August*.

[![](/media/fontlab-9-2/standard-ligature.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558213/blog/video/fontlab-9-2-standard-ligature-23286281f1.mp4)

Transcript

I want st to join without turning on dlig. Rename the glyph s_t.liga. Choose Update Auto Features. Both substitutions are now in liga. After compiling, liga alone gives me both.

[MP4 · 240 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558213/blog/video/fontlab-9-2-standard-ligature-23286281f1.mp4)

If you’re starting with a glyph and wondering how to type it, right-click it in the Font window and choose **OpenType Features…**. The dialog shows the text to enter and the features to apply. For `f_i.ss01` you may need **Standard Ligatures** followed by **Stylistic Set 1**.

To review proposed rules for the whole font, choose **Add > Review feature suggestions…** in the Features panel. FontLab can also generate Arabic joining forms and lam–alef ligatures, Devanagari half forms and reph, and Bengali conjuncts.

## One class, two rules and a comment

I’d like to rename the class containing *e* and *o* from `@Round` to `@RoundLC` and reserve `@Round` for capitals. The old name appears four times. Only three of them should change.

Right-click `@Round`, choose **Rename Class…** and enter `@RoundLC`. FontLab updates the definition and the two rules that use it, leaving the comment alone.

[![](/media/fontlab-9-2/rename-class.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558213/blog/video/fontlab-9-2-rename-class-923a5432c5.mp4)

Transcript

I want to keep @Round for capitals. Right-click the name and choose Rename Class. I’ll call this class @RoundLC. Check the count before clicking Rename. Only the comment still says @Round.

[MP4 · 263 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558213/blog/video/fontlab-9-2-rename-class-923a5432c5.mp4)

**Rename Lookup…** works the same way. For a wider search, **Find & Replace** can cover the current feature or **All OpenType**, including the Prefix, classes and visual lookups.

Before you change a shared lookup, click **Used by** in the Lookups panel to see where else it applies. If just one contextual rule needs a different result, you can duplicate the lookup for that one use.

Pin a few examples in the **lookup debugger**, make your edit and click **Run all**. You can see which glyphs changed, which moved and which rules no longer match.

## Where does the accent go on an L?

Center the acute over the full width of a capital L and it hangs over empty space. In Slovak *Ĺ* the acute belongs over the upright. In Latvian *Ļ* the comma below sits closer to the middle of the foot.

On an L with no anchors, choose **Glyph > Add Anchor** twice. Compare the positions FontLab chose for the top and bottom anchors.

[![](/media/fontlab-9-2/anchors.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558215/blog/video/fontlab-9-2-anchors-e68bfb48e8.mp4)

Transcript

Center the acute on L and it hangs in midair. It belongs over the upright. On the L, choose Glyph › Add Anchor. Use Add Anchor again for the mark below. For a selection, use Add default anchors. The comma sits closer to the middle of the foot.

[MP4 · 216 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558215/blog/video/fontlab-9-2-anchors-e68bfb48e8.mp4)

Use **Add default anchors** in Actions to fill in missing anchors across a selection. FontLab keeps the ones you’ve already adjusted.

## A separate mask for each master

When I redraw the shoulder of an *n* in Bold, I want to compare it with the previous Bold. When I switch back to Regular, I want the previous Regular.

Each layer can now hold its own mask. Before you start, choose **Tools > Mask > Copy to Mask** in Regular, then do the same in Bold. The teal lines in the clip show the two saved outlines as I narrow one master and widen the other.

[![](/media/fontlab-9-2/layer-masks.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558214/blog/video/fontlab-9-2-layer-masks-1704b3238b.mp4)

Transcript

In Regular, choose Copy to Mask. Turn on Mask to see the saved outline. I’ll narrow the n in Regular. In Bold, make a separate copy. This time I’ll make the n wider. Each teal outline belongs to its own master.

[MP4 · 280 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558214/blog/video/fontlab-9-2-layer-masks-1704b3238b.mp4)

To check a named layer across the font, select it in **Layers & Masters** and look at the Font window. A blank cell shows where that layer is missing.

## How do you draw a blur?

Zoom in on the edge of the G in *Glow*. What looks like a soft gray edge at reading size turns out to be a pattern of tiny dots. Each dot has an outline you can edit.

In **Actions**, switch **Effects** to icon view. The thumbnails use a glyph from your selection and update as you change the settings. Try the new shading options in **Shadow** first. Lower the opacity, increase the blur, then compare strokes with halftone dots. **Gaussian Blur** applies the same idea to the letter itself.

[![](/media/fontlab-9-2/soft-edges.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558215/blog/video/fontlab-9-2-soft-edges-7929e87aa7.mp4)

Transcript

In Effects, switch to icon view and pick Shadow. Lower the opacity, then soften the edge. Try halftone dots in place of strokes. I’ll use Gaussian Blur on the letters. Compare square dots with round ones. Each dot has an outline you can edit.

[MP4 · 808 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558215/blog/video/fontlab-9-2-soft-edges-7929e87aa7.mp4)

### A second color for the sides

In **3D Extrude**, compare the six ways of drawing the sides of the letters in *Light*. Drag the light around and watch how the shading changes inside the *g*.

If you’d like the face and the sides to have different colors, keep a copy of the original font. Choose **Font > Overlay Fonts**, place the original over the extruded copy, assign a color to each layer and enable **COLR** on export.

[![](/media/fontlab-9-2/extrude.jpg)](https://res.cloudinary.com/fontlab/video/upload/v1798558216/blog/video/fontlab-9-2-extrude-6b57db0766.mp4)

Transcript

Choose 3D Extrude for the word “Light”. Here are the six ways to draw the sides. I’ll move the light around the word. Now watch the inside of the g. For two colors, use Font › Overlay Fonts. Put the orange face over the blue sides. I’ll type “Daylight” in the exported color font. Replace “Day” with “Moon”.

[MP4 · 981 KB](https://res.cloudinary.com/fontlab/video/upload/v1798558216/blog/video/fontlab-9-2-extrude-6b57db0766.mp4)

At the end of the clip I type *Daylight* in the exported font, select *Day* and replace it with *Moon*. The new letters pick up the same two colors.

## A few more changes

- **Drawing.** Right-click a stem with the Stem tool to set its width, save it as a standard stem or add a PostScript hint to a horizontal or vertical stem. You can also select individual corner or cap components and **Expand** just those into outlines.
- **TrueType hinting.** With **Diagonal Link**, click above or below the crossbar of an A to hint the entire diagonal. **Append Hints** fills in missing hints and keeps the ones you’ve already made.
- **Proofing.** Calibrate each display with a ruler in **Preferences > Distances**, then choose **Actual Text Size** in the Glyph window. In Notepad, pin one line to Regular and set another to **Current location** to compare them as you move a variation slider.
- **Automation.** Python scripts and assistants connected through MCP can change weight, add serifs and edit a layer’s mask or Bones independently of its outline.

[FontLab 9](https://www.fontlab.com/font-editor/fontlab-9/) · [FontLab 9 user manual](https://help.fontlab.com/fontlab/9/)
