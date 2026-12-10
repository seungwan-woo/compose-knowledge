---
type: reference
title: androidx.compose.ui.text ParagraphStyle.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/9f2d8dbb1abcac474493625d39046a7d76e2fb22/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 9f2d8dbb1abcac474493625d39046a7d76e2fb22
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 1
    endLine: 35
    sha256: c1a5aef1a0f369a98c6354f60e7f4068c3128b612f3a3ffd5bcc001db12e85f5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /*
       * Copyright 2019 The Android Open Source Project
       *
       * Licensed under the Apache License, Version 2.0 (the "License");
       * you may not use this file except in compliance with the License.
       * You may obtain a copy of the License at
       *
       *      http://www.apache.org/licenses/LICENSE-2.0
       *
       * Unless required by applicable law or agreed to in writing, software
       * distributed under the License is distributed on an "AS IS" BASIS,
       * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
       * See the License for the specific language governing permissions and
       * limitations under the License.
       */

      package androidx.compose.ui.text

      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.Stable
      import androidx.compose.ui.text.internal.checkPrecondition
      import androidx.compose.ui.text.style.Hyphens
      import androidx.compose.ui.text.style.LineBreak
      import androidx.compose.ui.text.style.LineHeightStyle
      import androidx.compose.ui.text.style.MAX_LINE_BREAK_STRATEGY_VALUE
      import androidx.compose.ui.text.style.MAX_LINE_BREAK_STRICTNESS_VALUE
      import androidx.compose.ui.text.style.MAX_LINE_BREAK_WORD_BREAK_VALUE
      import androidx.compose.ui.text.style.TextAlign
      import androidx.compose.ui.text.style.TextDirection
      import androidx.compose.ui.text.style.TextIndent
      import androidx.compose.ui.text.style.TextMotion
      import androidx.compose.ui.text.style.isSpecified
      import androidx.compose.ui.text.style.lerp
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.unit.TextUnit
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1015-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 1015
    endLine: 1049
    sha256: 4287bf30f347ce918b301123ddb109531a12e2a0b656d8f647d0cb7e8511757f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      ): ParagraphStyleExtras? {
          val normalizedIndent = if (textIndent == TextIndent.None) null else textIndent
          val normalizedPlatform =
              if (platformStyle == PlatformParagraphStyle.Default) null else platformStyle
          val normalizedMotion =
              if (textMotion == TextMotion.Static || textMotion == TextMotion.Animated) null
              else textMotion
          return if (normalizedIndent == null && normalizedPlatform == null && normalizedMotion == null) {
              null
          } else {
              ParagraphStyleExtras(normalizedIndent, normalizedPlatform, normalizedMotion)
          }
      }

      /**
       * Merges [textIndent], [platformStyle], and [textMotion] into [thisExtras]. Maps preset values to
       * `null` and reuses [thisExtras] when the fields match.
       */
      internal fun mergeParagraphStyleExtras(
          thisExtras: ParagraphStyleExtras?,
          textIndent: TextIndent?,
          platformStyle: PlatformParagraphStyle?,
          textMotion: TextMotion?,
      ): ParagraphStyleExtras? {
          val mergedTextIndent =
              if (textIndent == null) thisExtras?.textIndent
              else if (textIndent == TextIndent.None) null else textIndent
          val mergedPlatformStyle =
              if (platformStyle == null) thisExtras?.platformStyle
              else if (platformStyle == PlatformParagraphStyle.Default) null else platformStyle
          val mergedTextMotion =
              if (textMotion == null) thisExtras?.textMotion
              else if (textMotion == TextMotion.Static || textMotion == TextMotion.Animated) null
              else textMotion
          if (
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1050-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 1050
    endLine: 1084
    sha256: acfc73d5ff63d59ab8c49907a4c49237fc796d1edbc4e1c290e77744c6b5ffa6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              thisExtras != null &&
                  thisExtras.matches(mergedTextIndent, mergedPlatformStyle, mergedTextMotion)
          ) {
              return thisExtras
          }
          return if (
              mergedTextIndent == null && mergedPlatformStyle == null && mergedTextMotion == null
          ) {
              null
          } else {
              ParagraphStyleExtras(mergedTextIndent, mergedPlatformStyle, mergedTextMotion)
          }
      }

      /**
       * Interpolate between two [ParagraphStyle]s.
       *
       * This will not work well if the styles don't set the same fields.
       *
       * The [fraction] argument represents position on the timeline, with 0.0 meaning that the
       * interpolation has not started, returning [start] (or something equivalent to [start]), 1.0
       * meaning that the interpolation has finished, returning [stop] (or something equivalent to
       * [stop]), and values in between meaning that the interpolation is at the relevant point on the
       * timeline between [start] and [stop]. The interpolation can be extrapolated beyond 0.0 and 1.0, so
       * negative values and values greater than 1.0 are valid.
       */
      @Stable
      public fun lerp(start: ParagraphStyle, stop: ParagraphStyle, fraction: Float): ParagraphStyle {
          // `if` instead of lerpDiscrete, which would box each value class.
          val discrete = if (fraction < 0.5f) start else stop
          return createParagraphStyle(
              textAlign = discrete.textAlign,
              textDirection = discrete.textDirection,
              lineHeight = lerpTextUnitInheritable(start.lineHeight, stop.lineHeight, fraction),
              textIndent =
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 106
    endLine: 139
    sha256: deed3f4ec6170d1ba481f8612f658ad1847b56cf3dd0440cb1c839532ac6e195
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      @Immutable
      public class ParagraphStyle
      internal constructor(
          bits: Long,
          public val lineHeightStyle: LineHeightStyle?,
          /**
           * Rare fields ([textIndent], [platformStyle], [textMotion]) that only make a
           * [ParagraphStyleExtras] object when set to a custom value. Preset values ([TextIndent.None],
           * [PlatformParagraphStyle.Default], [TextMotion.Static], [TextMotion.Animated]) live in [bits],
           * so [extras] stays `null`.
           */
          internal val extras: ParagraphStyleExtras?,
      ) : AnnotatedString.Annotation {

          /**
           * 64-bit packed word for [ParagraphStyle] enum, flag, and preset fields.
           *
           * ### Bit Layout (`bits 0..63`, LSB first)
           *
           * ```
           *  63                            32  31  30 29    25 24    23 22    20 19    18  17  16 15   12 11    8 7     5 4    3 2    1   0
           * +--------------------------------+---+---+--------+--------+--------+--------+---+---+-------+-------+-------+------+------+---+
           * |     lineHeight.toRawBits()     |em |lh | unused |wordBrk |strictns|strategy|lb |ti |textDir|textAln|textMtn|platSt|hyphen|ext|
           * +--------------------------------+---+---+--------+--------+--------+--------+---+---+-------+-------+-------+------+------+---+
           *  <----------- 32 bits ---------->  1   1   5 bits   2 bits   3 bits   2 bits   1   1   4 bits  4 bits  3 bits 2 bits 2 bits  1
           *                                   <--- 34 bits --> <------------- 8 bits ------------>
           * ```
           *
           * |Bits    |Width|Field / Meaning                                                                |
           * |--------|-----|-------------------------------------------------------------------------------|
           * |`0`     |1    |[PARA_HAS_EXTRAS]: `1` iff [extras] `!= null` (enforced by primary constructor)|
           * |`1..2`  |2    |[hyphens]: `0` = Unspecified, `1` (`0b01`) = None, `3` (`0b11`) = Auto         |
           * |`3..4`  |2    |[platformStyle]: `0` = null, `1` (`0b01`) = Default, `3` (`0b11`) = in [extras]|
           * |`5..7`  |3    |[textMotion]: `0` = null, `1` = Static, `3` = Animated, `5` = in [extras]      |
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1085-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 1085
    endLine: 1119
    sha256: 28133fd8fbd02a51ed4eaf1e08b2fa34cb644f3f36f93b028ec99af059addab2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  if (start.extras?.textIndent == null && stop.extras?.textIndent == null) {
                      TextIndent.None
                  } else {
                      lerp(
                          start.textIndent ?: TextIndent.None,
                          stop.textIndent ?: TextIndent.None,
                          fraction,
                      )
                  },
              platformStyle = lerpPlatformStyle(start.platformStyle, stop.platformStyle, fraction),
              lineHeightStyle = discrete.lineHeightStyle,
              lineBreak = discrete.lineBreak,
              hyphens = discrete.hyphens,
              textMotion = discrete.textMotion,
          )
      }

      private fun lerpPlatformStyle(
          start: PlatformParagraphStyle?,
          stop: PlatformParagraphStyle?,
          fraction: Float,
      ): PlatformParagraphStyle? {
          if (start == null && stop == null) return null
          val startNonNull = start ?: PlatformParagraphStyle.Default
          val stopNonNull = stop ?: PlatformParagraphStyle.Default
          return lerp(startNonNull, stopNonNull, fraction)
      }

      /** Builds a [ParagraphStyle], or returns [DefaultParagraphStyle] when nothing is set. */
      internal fun createParagraphStyle(
          textAlign: TextAlign = TextAlign.Unspecified,
          textDirection: TextDirection = TextDirection.Unspecified,
          lineHeight: TextUnit = TextUnit.Unspecified,
          textIndent: TextIndent? = null,
          platformStyle: PlatformParagraphStyle? = null,
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1120-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 1120
    endLine: 1154
    sha256: 6e454ac4125278c1fe1e28a01642d65f172af6e715fbabcd2b89fa61c0402206
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          lineHeightStyle: LineHeightStyle? = null,
          lineBreak: LineBreak = LineBreak.Unspecified,
          hyphens: Hyphens = Hyphens.Unspecified,
          textMotion: TextMotion? = null,
      ): ParagraphStyle {
          val bits =
              packParagraphStyleBits(
                  textAlign,
                  textDirection,
                  lineHeight,
                  textIndent,
                  platformStyle,
                  lineBreak,
                  hyphens,
                  textMotion,
              )
          if (bits == 0L && lineHeightStyle == null) return DefaultParagraphStyle
          return ParagraphStyle(
              bits,
              lineHeightStyle,
              if (bits and (HAS_TEXT_INDENT or PLATFORM_STYLE_MASK or TEXT_MOTION_MASK) == 0L) {
                  /* extras = */ null
              } else {
                  createParagraphStyleExtras(textIndent, platformStyle, textMotion)
              },
          )
      }

      /** Fills in all unset fields for [direction], reusing one object per dir when unset. */
      internal fun resolveParagraphStyleDefaults(
          style: ParagraphStyle,
          direction: LayoutDirection,
      ): ParagraphStyle {
          if (style.isDefaultFast()) {
              return if (direction == LayoutDirection.Ltr) {
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1155-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 1155
    endLine: 1162
    sha256: 9bc447029bcc40004b4584b6c44af9141ae8fe749cc87684b623c0eaec7e2add
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                  BoxedStyleValues.ResolvedDefaultParagraphStyleLtr
              } else {
                  BoxedStyleValues.ResolvedDefaultParagraphStyleRtl
              }
          }
          return style.withResolvedDefaults(direction)
      }
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-140-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 140
    endLine: 174
    sha256: c473f369f3c407107c376eee2340b10236b469bddd492a00aba289d2706e0350
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * |`8..11` |4    |[textAlign]: `0` = Unspecified, else `(value shl 1) or 1` (`value` in `1..6`)  |
           * |`12..15`|4    |[textDirection]: `0` = Unspecified, else `(value shl 1) or 1` (`value` `1..5`) |
           * |`16`    |1    |[HAS_TEXT_INDENT]: `1` if [textIndent] is set ([TextIndent.None] if no extras) |
           * |`17..24`|8    |[lineBreak]: bit 17 = set, `18..19` strategy, `20..22` strictness, `23..24` wb |
           * |`25..29`|5    |Unused (always `0`)                                                            |
           * |`30..63`|34   |[lineHeight]: bit 30 = set, bit 31 = `isEm`, `32..63` = `value.toRawBits()`    |
           *
           * ### Odd-Code Rule & SWAR Merge
           * Each field with more than one bit stores `0` when unset and an **odd** code (`low bit = 1`)
           * when set. In [merge], [mergeParagraphBits] grabs the low bit of each field in `other`. It
           * then scales that bit by `(1 shl width) - 1` (`0x3`, `0x7`, `0xF`, `0xFF`) to build a full
           * field mask in one pass.
           */
          internal val bits: Long =
              if (extras == null) bits and PARA_HAS_EXTRAS.inv() else bits or PARA_HAS_EXTRAS

          public constructor() : this(0L, null, null)

          /**
           * @param textAlign alignment of the text within the lines of the paragraph.
           * @param textDirection algorithm used to resolve the final text direction: Left To Right or
           *   Right To Left.
           * @param lineHeight line height
           * @param textIndent paragraph indentation
           * @param platformStyle platform-specific parameters
           * @param lineHeightStyle line height distribution configuration
           * @param lineBreak line breaking rules.
           * @param hyphens hyphenation configuration.
           * @param textMotion character placement optimization.
           */
          public constructor(
              textAlign: TextAlign = TextAlign.Unspecified,
              textDirection: TextDirection = TextDirection.Unspecified,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-175-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 175
    endLine: 209
    sha256: b158cf3d8583fbc028544d67c6cb0bab522600d72ac38ab769c025ff178c0f9d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              platformStyle: PlatformParagraphStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak = LineBreak.Unspecified,
              hyphens: Hyphens = Hyphens.Unspecified,
              textMotion: TextMotion? = null,
          ) : this(
              bits =
                  packParagraphStyleBits(
                      textAlign,
                      textDirection,
                      lineHeight,
                      textIndent,
                      platformStyle,
                      lineBreak,
                      hyphens,
                      textMotion,
                  ),
              lineHeightStyle = lineHeightStyle,
              extras = createParagraphStyleExtras(textIndent, platformStyle, textMotion),
          )

          public val textAlign: TextAlign
              get() = TextAlign(unpackParagraphField(bits, TEXT_ALIGN_MASK, TEXT_ALIGN_SHIFT))

          public val textDirection: TextDirection
              get() = TextDirection(unpackParagraphField(bits, TEXT_DIRECTION_MASK, TEXT_DIRECTION_SHIFT))

          public val lineHeight: TextUnit
              get() {
                  val bits = bits
                  if (bits and HAS_LINE_HEIGHT == 0L) return TextUnit.Unspecified
                  val value = Float.fromBits((bits ushr LINE_HEIGHT_VALUE_SHIFT).toInt())
                  return if (bits and LINE_HEIGHT_IS_EM != 0L) value.em else value.sp
              }
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-210-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 210
    endLine: 244
    sha256: e837fd22448f44683adae6e9fc7f2e12e9d44548047f9e0dcce659715655928a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public val textIndent: TextIndent?
              get() = extras?.textIndent ?: if (bits and HAS_TEXT_INDENT != 0L) TextIndent.None else null

          public val platformStyle: PlatformParagraphStyle?
              get() =
                  extras?.platformStyle
                      ?: if (bits and PLATFORM_STYLE_MASK != 0L) PlatformParagraphStyle.Default else null

          public val lineBreak: LineBreak
              get() {
                  val bits = bits
                  if (bits and LINE_BREAK_MASK == 0L) return LineBreak.Unspecified
                  val strategy =
                      (bits ushr LINE_BREAK_STRATEGY_SHIFT).toInt() and LINE_BREAK_STRATEGY_MASK
                  val strictness =
                      (bits ushr LINE_BREAK_STRICTNESS_SHIFT).toInt() and LINE_BREAK_STRICTNESS_MASK
                  val wordBreak =
                      (bits ushr LINE_BREAK_WORD_BREAK_SHIFT).toInt() and LINE_BREAK_WORD_BREAK_MASK
                  return LineBreak(
                      strategy or
                          (strictness shl LINE_BREAK_UNPACKED_STRICTNESS_SHIFT) or
                          (wordBreak shl LINE_BREAK_UNPACKED_WORD_BREAK_SHIFT)
                  )
              }

          public val hyphens: Hyphens
              get() {
                  val code = (bits and HYPHENS_MASK).toInt()
                  // Codes 1 and 3 are None (1) and Auto (2).
                  return if (code == 0) Hyphens.Unspecified
                  else Hyphens((code ushr (HYPHENS_SHIFT + 1)) + 1)
              }

          public val textMotion: TextMotion?
              get() =
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-245-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 245
    endLine: 279
    sha256: 32252675076417ac4e409f1129b71b52e6ae8da2ce63f71749f7001ad4014115
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  extras?.textMotion
                      ?: when (bits and TEXT_MOTION_MASK) {
                          0L -> null
                          ANIMATED_MOTION -> TextMotion.Animated
                          else -> TextMotion.Static
                      }

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getTextAlign-buA522U") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_textAlign: TextAlign?
              get() = this.textAlign

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getTextDirection-mmuk1to") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_textDirection: TextDirection?
              get() = this.textDirection

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getHyphens-EaSxIns") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_hyphens: Hyphens?
              get() = this.hyphens

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getLineBreak-LgCVezo") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_lineBreak: LineBreak?
              get() = this.lineBreak

          @Deprecated(
              "ParagraphStyle constructors that take nullable TextAlign, " +
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-280-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 280
    endLine: 314
    sha256: f5a90aa4e73a31d7572e3966157938c3892c6767b493aab3d2a8f574ceac902d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformParagraphStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak? = null,
              hyphens: Hyphens? = null,
              textMotion: TextMotion? = null,
          ) : this(
              textAlign = textAlign ?: TextAlign.Unspecified,
              textDirection = textDirection ?: TextDirection.Unspecified,
              lineHeight = lineHeight,
              textIndent = textIndent,
              platformStyle = platformStyle,
              lineHeightStyle = lineHeightStyle,
              lineBreak = lineBreak ?: LineBreak.Unspecified,
              hyphens = hyphens ?: Hyphens.Unspecified,
              textMotion = textMotion,
          )

          @Deprecated(
              "ParagraphStyle constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-315-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 315
    endLine: 349
    sha256: ebb9f3ddf9670faba87ca753bbf57712474f499f66aa7cef4013d7a0559bb2f1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textIndent: TextIndent? = null,
          ) : this(
              textAlign = textAlign ?: TextAlign.Unspecified,
              textDirection = textDirection ?: TextDirection.Unspecified,
              lineHeight = lineHeight,
              textIndent = textIndent,
              platformStyle = null,
              lineHeightStyle = null,
              lineBreak = LineBreak.Unspecified,
              hyphens = Hyphens.Unspecified,
              textMotion = null,
          )

          @Deprecated(
              "ParagraphStyle constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "constructors.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformParagraphStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
          ) : this(
              textAlign = textAlign ?: TextAlign.Unspecified,
              textDirection = textDirection ?: TextDirection.Unspecified,
              lineHeight = lineHeight,
              textIndent = textIndent,
              platformStyle = platformStyle,
              lineHeightStyle = lineHeightStyle,
              lineBreak = LineBreak.Unspecified,
              hyphens = Hyphens.Unspecified,
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-350-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 350
    endLine: 384
    sha256: 8ef59a3eb814da7d7a4283caebb23d1c81af74db7c4ef37b881cc49e43dbe75c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textMotion = null,
          )

          @Deprecated(
              "ParagraphStyle constructors that do not take new stable parameters " +
                  "like LineBreak, Hyphens, TextMotion are deprecated. Please use the new stable " +
                  "constructors.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformParagraphStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak? = null,
              hyphens: Hyphens? = null,
          ) : this(
              textAlign = textAlign ?: TextAlign.Unspecified,
              textDirection = textDirection ?: TextDirection.Unspecified,
              lineHeight = lineHeight,
              textIndent = textIndent,
              platformStyle = platformStyle,
              lineHeightStyle = lineHeightStyle,
              lineBreak = lineBreak ?: LineBreak.Unspecified,
              hyphens = hyphens ?: Hyphens.Unspecified,
              textMotion = null,
          )

          // `extras == null` does not need a separate check here: the primary constructor forces bit 0
          // (`PARA_HAS_EXTRAS`) of `bits` to 1 whenever `extras != null` (lines 111-113), so `bits == 0L`
          // guarantees `extras == null` without a second field read.
          @Suppress("NOTHING_TO_INLINE")
          internal inline fun isDefaultFast(): Boolean = bits == 0L && lineHeightStyle == null
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 36
    endLine: 70
    sha256: fa0e2ec55668e39a40723085aed7fc8c2ba9cdfe2c6957182593d04f9805916b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.unit.em
      import androidx.compose.ui.unit.isUnspecified
      import androidx.compose.ui.unit.sp
      import kotlin.jvm.JvmField
      import kotlin.jvm.JvmName

      internal val DefaultParagraphStyle = ParagraphStyle(0L, null, null)

      /**
       * Rare [ParagraphStyle] fields that do not fit in the packed bits. Holds a custom [TextIndent], a
       * custom [PlatformParagraphStyle], or a custom [TextMotion].
       */
      @Immutable
      internal class ParagraphStyleExtras(
          @JvmField val textIndent: TextIndent?,
          @JvmField val platformStyle: PlatformParagraphStyle?,
          @JvmField val textMotion: TextMotion?,
      ) {
          @Suppress("NOTHING_TO_INLINE")
          inline fun matches(
              textIndent: TextIndent?,
              platformStyle: PlatformParagraphStyle?,
              textMotion: TextMotion?,
          ): Boolean =
              this.textIndent === textIndent &&
                  this.platformStyle === platformStyle &&
                  this.textMotion === textMotion

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other !is ParagraphStyleExtras) return false
              return textIndent == other.textIndent &&
                  platformStyle == other.platformStyle &&
                  textMotion == other.textMotion
          }
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-385-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 385
    endLine: 419
    sha256: f2953df9a39020372b0694f856a1d668525717428a96591cff4ab6c7691e1c9b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          internal fun isDefault(): Boolean = isDefaultFast()

          /**
           * Returns a new paragraph style that is a combination of this style and the given [other]
           * style.
           *
           * If the given paragraph style is null, returns this paragraph style.
           *
           * @param other style to merge
           */
          @Stable
          public fun merge(other: ParagraphStyle? = null): ParagraphStyle {
              if (other == null || other === this) return this
              if (other.isDefaultFast()) return this
              if (isDefaultFast()) return other
              val otherBits = other.bits
              val bits = mergeParagraphBits(this.bits, otherBits)
              val lineHeightStyle = other.lineHeightStyle ?: lineHeightStyle
              val thisExtras = extras
              val otherExtras = other.extras
              var extras: ParagraphStyleExtras? = null
              if ((this.bits or otherBits) and PARA_HAS_EXTRAS != 0L) {
                  // A field set in `other` wins, even when its value is a preset that needs no extras.
                  val textIndent =
                      if (otherBits and HAS_TEXT_INDENT != 0L) otherExtras?.textIndent
                      else thisExtras?.textIndent
                  val platformStyle =
                      if (otherBits and PLATFORM_STYLE_MASK != 0L) otherExtras?.platformStyle
                      else thisExtras?.platformStyle
                  val textMotion =
                      if (otherBits and TEXT_MOTION_MASK != 0L) otherExtras?.textMotion
                      else thisExtras?.textMotion
                  extras =
                      when {
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-420-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 420
    endLine: 454
    sha256: ab7fc31f79f6ed76ab6585b83bb92bfa29a7ab8ecfdfbe5d4586788620dfc2b8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          thisExtras != null &&
                              thisExtras.matches(textIndent, platformStyle, textMotion) -> thisExtras
                          otherExtras != null &&
                              otherExtras.matches(textIndent, platformStyle, textMotion) -> otherExtras
                          else -> createParagraphStyleExtras(textIndent, platformStyle, textMotion)
                      }
              }
              if (sameAs(bits, lineHeightStyle, extras)) return this
              if (other.sameAs(bits, lineHeightStyle, extras)) return other
              return ParagraphStyle(bits, lineHeightStyle, extras)
          }

          internal fun fastMerge(
              textAlign: TextAlign,
              textDirection: TextDirection,
              lineHeight: TextUnit,
              textIndent: TextIndent?,
              platformStyle: PlatformParagraphStyle?,
              lineHeightStyle: LineHeightStyle?,
              lineBreak: LineBreak,
              hyphens: Hyphens,
              textMotion: TextMotion?,
          ): ParagraphStyle {
              // prioritize the parameters to Text in diffs here
              /** textAlign: TextAlign? lineHeight: TextUnit */
              // any new vals should do a pre-merge check here
              // Fast path for callers (such as BasicText / Material Text) that only override `lineHeight`
              // (or pass all default/unspecified paragraph arguments). Guards against running the full
              // 8-field bit-pack, mask expansion, and extras merge when no other paragraph field is set.
              val onlyLineHeightMayChange =
                  textAlign == TextAlign.Unspecified &&
                      textDirection == TextDirection.Unspecified &&
                      textIndent == null &&
                      platformStyle == null &&
                      lineHeightStyle == null &&
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-455-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 455
    endLine: 489
    sha256: e309ae9f1231b4be8368b7a22a9ac357518722f317c9f86fb5755b2981d96fd0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      lineBreak == LineBreak.Unspecified &&
                      hyphens == Hyphens.Unspecified &&
                      textMotion == null
              if (onlyLineHeightMayChange) {
                  if (lineHeight.isUnspecified) return this
                  val otherLineHeightBits = packLineHeightBits(lineHeight)
                  // Keep this style's existing non-lineHeight packed fields (bits 1..29, masked by
                  // NON_LINE_HEIGHT_BITS_MASK which also clears bit 0 / PARA_HAS_EXTRAS) and replace
                  // bits 30..63 with the new `otherLineHeightBits`. Because only `lineHeight` changed,
                  // `this.lineHeightStyle` and `this.extras` are reused unchanged.
                  val bits = (this.bits and NON_LINE_HEIGHT_BITS_MASK) or otherLineHeightBits
                  if (sameAs(bits, this.lineHeightStyle, this.extras)) return this
                  return ParagraphStyle(bits, this.lineHeightStyle, this.extras)
              }
              val otherBits =
                  packParagraphStyleBits(
                      textAlign,
                      textDirection,
                      lineHeight,
                      textIndent,
                      platformStyle,
                      lineBreak,
                      hyphens,
                      textMotion,
                  )
              val thisBits = this.bits
              val bits = mergeParagraphBits(thisBits, otherBits)
              val mergedLineHeightStyle = lineHeightStyle ?: this.lineHeightStyle
              val extras =
                  if (bits and (HAS_TEXT_INDENT or PLATFORM_STYLE_MASK or TEXT_MOTION_MASK) == 0L) {
                      null
                  } else {
                      mergeParagraphStyleExtras(this.extras, textIndent, platformStyle, textMotion)
                  }
              if (sameAs(bits, mergedLineHeightStyle, extras)) return this
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-490-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 490
    endLine: 524
    sha256: 2c09950973a7dce71a82417478efae19b51ba637950b9331e3c2ad5dc9e6735a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return ParagraphStyle(bits, mergedLineHeightStyle, extras)
          }

          internal fun withResolvedDefaults(direction: LayoutDirection): ParagraphStyle {
              val resolved = resolveParagraphBits(bits, direction)
              return if (resolved == bits) this else ParagraphStyle(resolved, lineHeightStyle, extras)
          }

          /** Plus operator overload that applies a [merge]. */
          @Stable public operator fun plus(other: ParagraphStyle): ParagraphStyle = this.merge(other)

          @Deprecated(
              "ParagraphStyle copy constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "copy constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              textAlign: TextAlign? = this.textAlign,
              textDirection: TextDirection? = this.textDirection,
              lineHeight: TextUnit = this.lineHeight,
              textIndent: TextIndent? = this.textIndent,
          ): ParagraphStyle {
              return copy(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = this.platformStyle,
                  lineHeightStyle = this.lineHeightStyle,
                  lineBreak = this.lineBreak,
                  hyphens = this.hyphens,
                  textMotion = this.textMotion,
              )
          }
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-525-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 525
    endLine: 559
    sha256: 32c192661c189f490aad7080e51805597174cc4cf81051a6f205584623c38edd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          @Deprecated(
              "ParagraphStyle copy constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "copy constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              textAlign: TextAlign? = this.textAlign,
              textDirection: TextDirection? = this.textDirection,
              lineHeight: TextUnit = this.lineHeight,
              textIndent: TextIndent? = this.textIndent,
              platformStyle: PlatformParagraphStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
          ): ParagraphStyle {
              return copy(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = this.lineBreak,
                  hyphens = this.hyphens,
                  textMotion = this.textMotion,
              )
          }

          @Deprecated(
              "ParagraphStyle copy constructors that do not take new stable parameters " +
                  "like LineBreak, Hyphens, TextMotion are deprecated. Please use the new stable " +
                  "copy constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-560-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 560
    endLine: 594
    sha256: 493c140065f112206fb87c97186915527af6268e17485a432b913a36ea22168c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textAlign: TextAlign? = this.textAlign,
              textDirection: TextDirection? = this.textDirection,
              lineHeight: TextUnit = this.lineHeight,
              textIndent: TextIndent? = this.textIndent,
              platformStyle: PlatformParagraphStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
              lineBreak: LineBreak? = this.lineBreak,
              hyphens: Hyphens? = this.hyphens,
          ): ParagraphStyle {
              return copy(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak ?: LineBreak.Unspecified,
                  hyphens = hyphens ?: Hyphens.Unspecified,
                  textMotion = this.textMotion,
              )
          }

          @Deprecated(
              "ParagraphStyle copy constructors that take nullable TextAlign, " +
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              textAlign: TextAlign? = this.textAlign,
              textDirection: TextDirection? = this.textDirection,
              lineHeight: TextUnit = this.lineHeight,
              textIndent: TextIndent? = this.textIndent,
              platformStyle: PlatformParagraphStyle? = this.platformStyle,
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-595-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 595
    endLine: 629
    sha256: a4f56953a0c93a11fcfabab3749344272e0650202893aeeea180dc4321e543b3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
              lineBreak: LineBreak? = this.lineBreak,
              hyphens: Hyphens? = this.hyphens,
              textMotion: TextMotion? = this.textMotion,
          ): ParagraphStyle {
              return copy(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak ?: LineBreak.Unspecified,
                  hyphens = hyphens ?: Hyphens.Unspecified,
                  textMotion = textMotion,
              )
          }

          public fun copy(
              textAlign: TextAlign = this.textAlign,
              textDirection: TextDirection = this.textDirection,
              lineHeight: TextUnit = this.lineHeight,
              textIndent: TextIndent? = this.textIndent,
              platformStyle: PlatformParagraphStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
              lineBreak: LineBreak = this.lineBreak,
              hyphens: Hyphens = this.hyphens,
              textMotion: TextMotion? = this.textMotion,
          ): ParagraphStyle {
              return ParagraphStyle(
                  textAlign = textAlign,
                  textDirection = textDirection,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle,
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-630-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 630
    endLine: 664
    sha256: 14fc17e603db0eed9bb51a1e3f180a720423d69a912ec6ab2a597589d14f18ca
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak,
                  hyphens = hyphens,
                  textMotion = textMotion,
              )
          }

          public override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other !is ParagraphStyle) return false
              return bits == other.bits &&
                  lineHeightStyle == other.lineHeightStyle &&
                  extras == other.extras
          }

          public override fun hashCode(): Int {
              var result = mixLongHash(bits)
              result = 31 * result + (lineHeightStyle?.hashCode() ?: 0)
              result = 31 * result + (extras?.hashCode() ?: 0)
              return murmurFinalize32(result)
          }

          /**
           * Helper used by [merge], [fastMerge], and [withResolvedDefaults] to check if the new parts
           * ([bits], [lineHeightStyle], [extras]) match `this` (or `other`) before making a new
           * [ParagraphStyle] object.
           *
           * Unlike [equals] (which checks two [ParagraphStyle] objects with `==` on `lineHeightStyle` and
           * `extras`), [sameAs]:
           * 1. Takes raw parts ([bits], [lineHeightStyle], [extras]) so callers can reuse an old
           *    [ParagraphStyle] object without making a new one first.
           * 2. Clears bit 0 ([PARA_HAS_EXTRAS]) on `this.bits`. [mergeParagraphBits] and
           *    [packParagraphStyleBits] return raw field bits with bit 0 cleared, while [ParagraphStyle]
           *    sets [PARA_HAS_EXTRAS] when `extras != null`.
           * 3. Uses `===` on [lineHeightStyle] and [extras] since [merge], [fastMerge], and
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-665-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 665
    endLine: 699
    sha256: 20b6d6e4d61e459ebdac773537322a7dbc86f3c58320c40a27d1f4ab3fbebe0a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *    [withResolvedDefaults] reuse those objects when their fields do not change.
           */
          private fun sameAs(
              bits: Long,
              lineHeightStyle: LineHeightStyle?,
              extras: ParagraphStyleExtras?,
          ): Boolean =
              this.bits and PARA_HAS_EXTRAS.inv() == bits &&
                  this.lineHeightStyle === lineHeightStyle &&
                  this.extras === extras

          public override fun toString(): String {
              return "ParagraphStyle(" +
                  "textAlign=$textAlign, " +
                  "textDirection=$textDirection, " +
                  "lineHeight=$lineHeight, " +
                  "textIndent=$textIndent, " +
                  "platformStyle=$platformStyle, " +
                  "lineHeightStyle=$lineHeightStyle, " +
                  "lineBreak=$lineBreak, " +
                  "hyphens=$hyphens, " +
                  "textMotion=$textMotion" +
                  ")"
          }
      }

      // ParagraphStyle.bits layout, low bit first. A zero field means "unset". Every multi-bit field
      // stores an odd code, so its low bit doubles as "set", and merge builds its field mask with a
      // single multiply.
      //   0       has extras (matches `extras != null`)
      //   1..2    hyphens          1 = None, 3 = Auto
      //   3..4    platformStyle    1 = Default, 3 = custom value in extras
      //   5..7    textMotion       1 = Static, 3 = Animated, 5 = custom value in extras
      //   8..11   textAlign        (value shl 1) or 1
      //   12..15  textDirection    (value shl 1) or 1
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-700-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 700
    endLine: 734
    sha256: 27ae682bca1102afb214b77b73058f050ccbda1f2b7d7c87320023efe4dbd71c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      //   16      textIndent set; TextIndent.None unless extras has one
      //   17..24  lineBreak        bit 17 = set, 18..19 strategy, 20..22 strictness, 23..24 word break
      //   30..63  lineHeight       bit 30 = set, bit 31 = em, 32..63 = raw float bits
      private const val PARA_HAS_EXTRAS = 1L
      private const val TWO_BIT_FIELD_MASK = 0x3L
      private const val THREE_BIT_FIELD_MASK = 0x7L
      private const val FOUR_BIT_FIELD_MASK = 0xFL
      private const val LINE_BREAK_FIELD_MASK = 0xFFL
      private const val HYPHENS_SHIFT = 1
      private const val HYPHENS_MASK = TWO_BIT_FIELD_MASK shl HYPHENS_SHIFT
      private const val HYPHENS_VALUE_BITS = 1
      private const val HYPHENS_VALUE_MASK = (1 shl HYPHENS_VALUE_BITS) - 1
      private const val HYPHENS_MAX_VALUE = 1 shl HYPHENS_VALUE_BITS
      private const val PLATFORM_STYLE_MASK = TWO_BIT_FIELD_MASK shl 3
      private const val DEFAULT_PLATFORM_STYLE = 0x1L shl 3
      private const val CUSTOM_PLATFORM_STYLE = 0x3L shl 3
      private const val TEXT_MOTION_SHIFT = 5
      private const val TEXT_MOTION_MASK = THREE_BIT_FIELD_MASK shl TEXT_MOTION_SHIFT
      private const val ANIMATED_MOTION = 0x3L shl TEXT_MOTION_SHIFT
      private const val CUSTOM_MOTION = 0x5L shl TEXT_MOTION_SHIFT
      private const val TEXT_ALIGN_SHIFT = 8
      private const val TEXT_ALIGN_MASK = FOUR_BIT_FIELD_MASK shl TEXT_ALIGN_SHIFT
      private const val TEXT_ALIGN_VALUE_BITS = 3
      private const val TEXT_ALIGN_MAX_RAW = (1 shl TEXT_ALIGN_VALUE_BITS) - 1
      private const val TEXT_DIRECTION_SHIFT = 12
      private const val TEXT_DIRECTION_MASK = FOUR_BIT_FIELD_MASK shl TEXT_DIRECTION_SHIFT
      private const val TEXT_DIRECTION_VALUE_BITS = 3
      private const val TEXT_DIRECTION_MAX_RAW = (1 shl TEXT_DIRECTION_VALUE_BITS) - 1
      private const val HAS_TEXT_INDENT = 1L shl 16
      private const val LINE_BREAK_SHIFT = 17
      private const val LINE_BREAK_MASK = LINE_BREAK_FIELD_MASK shl LINE_BREAK_SHIFT
      private const val LINE_BREAK_STRATEGY_SHIFT = 18
      private const val LINE_BREAK_STRATEGY_BITS = 2
      private const val LINE_BREAK_STRATEGY_MASK = (1 shl LINE_BREAK_STRATEGY_BITS) - 1
      private const val LINE_BREAK_STRICTNESS_SHIFT = 20
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 71
    endLine: 105
    sha256: e1c28480cd20735e34ea9e979a695d9230f8309cb22f2952b35b952938d5843b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          override fun hashCode(): Int {
              var result = textIndent?.hashCode() ?: 0
              result = 31 * result + (platformStyle?.hashCode() ?: 0)
              result = 31 * result + (textMotion?.hashCode() ?: 0)
              return result
          }
      }

      /**
       * Paragraph styling configuration.
       *
       * Defines styling parameters that apply to a whole paragraph (e.g., alignment, line height).
       *
       * In contrast to [SpanStyle] which applies at character level, [ParagraphStyle] separates the
       * marked text into a new paragraph, as if a line feed character was inserted.
       *
       * @sample androidx.compose.ui.text.samples.ParagraphStyleSample
       * @sample androidx.compose.ui.text.samples.ParagraphStyleAnnotatedStringsSample
       * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushParagraphStyleSample
       * @property textAlign alignment of the text within the lines of the paragraph.
       * @property textDirection algorithm used to resolve the final text direction: Left To Right or
       *   Right To Left.
       * @property lineHeight line height
       * @property textIndent paragraph indentation
       * @property platformStyle platform-specific parameters
       * @property lineHeightStyle line height distribution configuration
       * @property lineBreak line breaking rules.
       * @property hyphens hyphenation configuration.
       * @property textMotion character placement optimization.
       * @see Paragraph
       * @see AnnotatedString
       * @see SpanStyle
       * @see TextStyle
       */
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-735-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 735
    endLine: 769
    sha256: 1a574d6479087299758a96f4f2129ee79bc8dff0a85a95babfb96482c803729b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private const val LINE_BREAK_STRICTNESS_BITS = 3
      private const val LINE_BREAK_STRICTNESS_MASK = (1 shl LINE_BREAK_STRICTNESS_BITS) - 1
      private const val LINE_BREAK_WORD_BREAK_SHIFT = 23
      private const val LINE_BREAK_WORD_BREAK_BITS = 2
      private const val LINE_BREAK_WORD_BREAK_MASK = (1 shl LINE_BREAK_WORD_BREAK_BITS) - 1
      private const val LINE_BREAK_PACKED_STRATEGY_SHIFT = 1
      private const val LINE_BREAK_PACKED_STRICTNESS_SHIFT = 3
      private const val LINE_BREAK_PACKED_WORD_BREAK_SHIFT = 6
      private const val LINE_BREAK_UNPACKED_STRICTNESS_SHIFT = 8
      private const val LINE_BREAK_UNPACKED_WORD_BREAK_SHIFT = 16
      // LineBreak.Simple: set, strategy 1 (Simple), strictness 3 (Normal), word break 1 (Default).
      private const val LINE_BREAK_SIMPLE = 0x5BL shl LINE_BREAK_SHIFT
      private const val LINE_HEIGHT_SHIFT = 30
      private const val HAS_LINE_HEIGHT = 1L shl LINE_HEIGHT_SHIFT
      private const val LINE_HEIGHT_IS_EM = 1L shl 31
      private const val LINE_HEIGHT_VALUE_SHIFT = 32
      // Bits 1..29: all packed ParagraphStyle fields except bit 0 (PARA_HAS_EXTRAS) and bits 30..63
      // (lineHeight).
      private const val NON_LINE_HEIGHT_BITS_MASK = 0x3FFF_FFFEL

      /**
       * Knuth 64-bit Fibonacci multiplier `0x9E3779B97F4A7C15UL` (`floor(2^64 / phi)`, odd, with inverse
       * `0xF1DE83E19937733DUL` mod 2^64). Multiplying a 64-bit word by [GOLDEN_RATIO_64] before folding
       * `(mixed xor (mixed ushr 32)).toInt()` diffuses low-half bits into the high 32-bit half,
       * preventing aligned bits `b` and `b + 32` in the input word from cancelling under the 32-bit XOR
       * fold.
       */
      internal const val GOLDEN_RATIO_64 = -0x61c8864680b583ebL

      /** Mixes a 64-bit word with [GOLDEN_RATIO_64] and folds it to 32 bits. */
      @Suppress("NOTHING_TO_INLINE")
      internal inline fun mixLongHash(bits: Long): Int {
          val mixed = bits * GOLDEN_RATIO_64
          return (mixed xor (mixed ushr 32)).toInt()
      }
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-770-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 770
    endLine: 804
    sha256: e321d1075ef419d66700e51bbff79b2261697c931548ba54ec4e0390746c26ea
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /** Mixes all bits of [hash] with the 32-bit Murmur3 tail mix. */
      @Suppress("NOTHING_TO_INLINE")
      internal inline fun murmurFinalize32(hash: Int): Int {
          var h = hash
          h = h xor (h ushr 16)
          h *= -0x7a143595 // 0x85ebca6b
          h = h xor (h ushr 13)
          h *= -0x3d4d51cb // 0xc2b2ae35
          h = h xor (h ushr 16)
          return h
      }

      private const val TWO_BIT_LOW_BITS = (1L shl 1) or (1L shl 3)
      private const val THREE_BIT_LOW_BITS = 1L shl TEXT_MOTION_SHIFT
      private const val FOUR_BIT_LOW_BITS = (1L shl TEXT_ALIGN_SHIFT) or (1L shl TEXT_DIRECTION_SHIFT)
      private const val LINE_BREAK_LOW_BIT = 1L shl LINE_BREAK_SHIFT

      // Fails with `Division by zero` if Hyphens.MAX_HYPHENS_VALUE exceeds HYPHENS_MAX_VALUE (2).
      // Widen HYPHENS_VALUE_BITS and HYPHENS_MASK if a new Hyphens value is added.
      @Suppress("unused")
      private const val CHECK_HYPHENS_CAPACITY =
          1 / (1 - ((HYPHENS_MAX_VALUE - Hyphens.MAX_HYPHENS_VALUE) ushr 31))

      // Fails with `Division by zero` if TextAlign.MAX_TEXT_ALIGN_VALUE exceeds TEXT_ALIGN_MAX_RAW (7).
      // Widen TEXT_ALIGN_VALUE_BITS and TEXT_ALIGN_MASK if a new TextAlign value is added.
      @Suppress("unused")
      private const val CHECK_TEXT_ALIGN_CAPACITY =
          1 / (1 - ((TEXT_ALIGN_MAX_RAW - TextAlign.MAX_TEXT_ALIGN_VALUE) ushr 31))

      // Fails with `Division by zero` if TextDirection.MAX_TEXT_DIRECTION_VALUE exceeds
      // TEXT_DIRECTION_MAX_RAW (7).
      // Widen TEXT_DIRECTION_VALUE_BITS and TEXT_DIRECTION_MASK if a new TextDirection value is added.
      @Suppress("unused")
      private const val CHECK_TEXT_DIRECTION_CAPACITY =
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-805-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 805
    endLine: 839
    sha256: 7aedeae9fe20fe09dd84114468c03f7605ead9e429bb9e72a32c2f3a9d3fa41b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          1 / (1 - ((TEXT_DIRECTION_MAX_RAW - TextDirection.MAX_TEXT_DIRECTION_VALUE) ushr 31))

      // Fails with `Division by zero` if MAX_LINE_BREAK_STRATEGY_VALUE exceeds
      // LINE_BREAK_STRATEGY_MASK (3).
      // Widen LINE_BREAK_STRATEGY_BITS and LINE_BREAK_MASK if a new LineBreak.Strategy is added.
      @Suppress("unused")
      private const val CHECK_LINE_BREAK_STRATEGY_CAPACITY =
          1 / (1 - ((LINE_BREAK_STRATEGY_MASK - MAX_LINE_BREAK_STRATEGY_VALUE) ushr 31))

      // Fails with `Division by zero` if MAX_LINE_BREAK_STRICTNESS_VALUE exceeds
      // LINE_BREAK_STRICTNESS_MASK (7).
      // Widen LINE_BREAK_STRICTNESS_BITS and LINE_BREAK_MASK if a new LineBreak.Strictness is added.
      @Suppress("unused")
      private const val CHECK_LINE_BREAK_STRICTNESS_CAPACITY =
          1 / (1 - ((LINE_BREAK_STRICTNESS_MASK - MAX_LINE_BREAK_STRICTNESS_VALUE) ushr 31))

      // Fails with `Division by zero` if MAX_LINE_BREAK_WORD_BREAK_VALUE exceeds
      // LINE_BREAK_WORD_BREAK_MASK (3).
      // Widen LINE_BREAK_WORD_BREAK_BITS and LINE_BREAK_MASK if a new LineBreak.WordBreak is added.
      @Suppress("unused")
      private const val CHECK_LINE_BREAK_WORD_BREAK_CAPACITY =
          1 / (1 - ((LINE_BREAK_WORD_BREAK_MASK - MAX_LINE_BREAK_WORD_BREAK_VALUE) ushr 31))

      /**
       * Unpacks an odd-code `Int` field (`(value shl 1) or 1` when set, `0` when unset) from [bits] using
       * its field [mask] and low-bit [shift].
       *
       * Bit `shift` is the set flag (`1` when set, `0` when unset) and the value starts at bit `shift +
       * 1`. Shifting right by `shift + 1` after masking yields `value` when set and `0` (`Unspecified`)
       * when unset.
       */
      @Suppress("NOTHING_TO_INLINE")
      private inline fun unpackParagraphField(bits: Long, mask: Long, shift: Int): Int =
          ((bits and mask) ushr (shift + 1)).toInt()
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-840-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 840
    endLine: 874
    sha256: 64af65e311e0752b53085100f5ce02e68da6b55feab7f68f28dad85d53a1578b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /**
       * Merges all 8 packed [ParagraphStyle] fields from [other] into [base] in one pass (`O(1)` bit ops
       * instead of 8 branches).
       *
       * Each field in `ParagraphStyle.bits` stores an odd code (`(payload shl 1) or 1`) when set and `0`
       * when unset. Thus the low bit of each field is `1` if and only if that field is set in [other].
       * Scaling those low bits by `(1 shl width) - 1` turns each `1` bit into a full mask of `1`s across
       * that field:
       * - 2-bit fields (`hyphens`, `platformStyle`): `(other and TWO_BIT_LOW_BITS) * TWO_BIT_FIELD_MASK`
       * - 3-bit field (`textMotion`): `(other and THREE_BIT_LOW_BITS) * THREE_BIT_FIELD_MASK`
       * - 4-bit fields (`textAlign`, `textDirection`): `(other and FOUR_BIT_LOW_BITS) *
       *   FOUR_BIT_FIELD_MASK`
       * - 8-bit field (`lineBreak`): `(other and LINE_BREAK_LOW_BIT) * LINE_BREAK_FIELD_MASK`
       * - 1-bit field (`textIndent`): `other and HAS_TEXT_INDENT`
       * - 34-bit field (`lineHeight`, bits 30..63): `-((other ushr 30) and 1L)` gives
       *   `0xFFFF_FFFF_FFFF_FFFFL` when set or `0L` when unset; shifting left by 30 masks bits 30..63.
       *
       * Bit 0 ([PARA_HAS_EXTRAS]) is cleared on return and set again by [ParagraphStyle] when `extras` is
       * known.
       */
      @Suppress("NOTHING_TO_INLINE")
      private inline fun mergeParagraphBits(base: Long, other: Long): Long {
          val mask =
              ((other and TWO_BIT_LOW_BITS) * TWO_BIT_FIELD_MASK) or
                  ((other and THREE_BIT_LOW_BITS) * THREE_BIT_FIELD_MASK) or
                  ((other and FOUR_BIT_LOW_BITS) * FOUR_BIT_FIELD_MASK) or
                  ((other and LINE_BREAK_LOW_BIT) * LINE_BREAK_FIELD_MASK) or
                  (other and HAS_TEXT_INDENT) or
                  (-((other ushr LINE_HEIGHT_SHIFT) and 1L) shl LINE_HEIGHT_SHIFT)
          return ((base and mask.inv()) or (other and mask)) and PARA_HAS_EXTRAS.inv()
      }

      /**
       * Resolves all unset fields in [bits] to their concrete layout defaults for [direction] directly in
       * packed bit form, avoiding unpacking and re-packing 8 individual properties during
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-875-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 875
    endLine: 909
    sha256: 85a4e1c02aa2ff09cd66a5e8d51a54fc5621584f50f9275af79b3c41401cab0b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * [resolveParagraphStyleDefaults].
       *
       * Specifically:
       * - `textIndent`: sets [HAS_TEXT_INDENT] (`1L shl 16`). If `extras?.textIndent` is `null`,
       *   [ParagraphStyle.textIndent] decodes [HAS_TEXT_INDENT] with `extras == null` as
       *   [TextIndent.None].
       * - `hyphens`: if unset (`0`), sets code `1` (`1L shl HYPHENS_SHIFT` = [Hyphens.None]).
       * - `textMotion`: if unset (`0`), sets code `1` (`1L shl TEXT_MOTION_SHIFT` = [TextMotion.Static]).
       * - `textAlign`: if unset (`0`), packs [TextAlign.Start].
       * - `textDirection`: resolves [TextDirection.Unspecified] (`0`) to [TextDirection.Ltr] (`1`) or
       *   [TextDirection.Rtl] (`2`), and resolves [TextDirection.Content] (`3`) to
       *   [TextDirection.ContentOrLtr] (`4`) or [TextDirection.ContentOrRtl] (`5`) based on [direction]
       *   (`resolvedDirection = textDirection + if (Ltr) 1 else 2`).
       * - `lineBreak`: if unset (`0`), sets [LINE_BREAK_SIMPLE] ([LineBreak.Simple]).
       * - `lineHeight` and `platformStyle` have no layout-time bit fallback (`lineHeight` remains
       *   [TextUnit.Unspecified] when unset, and `platformStyle` remains `null`).
       */
      @Suppress("NOTHING_TO_INLINE")
      private inline fun resolveParagraphBits(bits: Long, direction: LayoutDirection): Long {
          var resolved = bits or HAS_TEXT_INDENT
          if (bits and HYPHENS_MASK == 0L) resolved = resolved or (1L shl HYPHENS_SHIFT)
          if (bits and TEXT_MOTION_MASK == 0L) resolved = resolved or (1L shl TEXT_MOTION_SHIFT)
          if (bits and TEXT_ALIGN_MASK == 0L) {
              resolved = resolved or ((TextAlign.Start.value * 2L + 1) shl TEXT_ALIGN_SHIFT)
          }
          // Unspecified becomes Ltr or Rtl, and Content becomes ContentOrLtr or ContentOrRtl.
          val textDirection = unpackParagraphField(bits, TEXT_DIRECTION_MASK, TEXT_DIRECTION_SHIFT)
          if (textDirection == 0 || textDirection == TextDirection.Content.value) {
              val resolvedDirection = textDirection + if (direction == LayoutDirection.Ltr) 1 else 2
              resolved =
                  (resolved and TEXT_DIRECTION_MASK.inv()) or
                      ((resolvedDirection * 2L + 1) shl TEXT_DIRECTION_SHIFT)
          }
          if (bits and LINE_BREAK_MASK == 0L) resolved = resolved or LINE_BREAK_SIMPLE
          return resolved
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-910-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 910
    endLine: 944
    sha256: cf7694d0f671def89d5c16623329a3b701b6e90562611fa4e6f88432bb6a90b5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      }

      /**
       * Packs a set [lineHeight] into bits 30..63 of `ParagraphStyle.bits`, or returns `0L` when
       * [lineHeight] is [TextUnit.Unspecified].
       *
       * Checks that [lineHeight] is not less than zero via [checkPrecondition]. Callers can build a
       * [TextUnit] with any float (and `TextUnit(Float.NaN)` has `isSpecified == true` and fails
       * `value >= 0f` just like values below zero).
       */
      @Suppress("NOTHING_TO_INLINE")
      private inline fun packLineHeightBits(lineHeight: TextUnit): Long {
          if (lineHeight.isUnspecified) return 0L
          // Since we are checking if it's negative, no need to convert Sp into Px at this point.
          val value = lineHeight.value
          checkPrecondition(value >= 0f) { "lineHeight can't be negative ($value)" }
          val unit = if (lineHeight.isEm) HAS_LINE_HEIGHT or LINE_HEIGHT_IS_EM else HAS_LINE_HEIGHT
          return unit or (value.toRawBits().toLong() shl LINE_HEIGHT_VALUE_SHIFT)
      }

      /**
       * Packs [ParagraphStyle] fields into the 64-bit `bits` word. Leaves bit 0 ([PARA_HAS_EXTRAS]) at
       * `0`; [ParagraphStyle] sets bit 0 when `extras` is not `null`.
       */
      internal fun packParagraphStyleBits(
          textAlign: TextAlign,
          textDirection: TextDirection,
          lineHeight: TextUnit,
          textIndent: TextIndent?,
          platformStyle: PlatformParagraphStyle?,
          lineBreak: LineBreak,
          hyphens: Hyphens,
          textMotion: TextMotion?,
      ): Long {
          var bits = 0L
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-945-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 945
    endLine: 979
    sha256: daf7027fef4dc26d65e58705ee7f5ccb1646d28ea14887be67c79570debe6bde
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          // Hyphens.value is in 0..MAX_HYPHENS_VALUE (0 = Unspecified, 1 = None, 2 = Auto); capacity is
          // locked at compile time by CHECK_HYPHENS_CAPACITY and tested by StyleDomainLockTest.
          val hyphensValue = hyphens.value
          if (hyphensValue != 0) {
              bits =
                  (((hyphensValue - 1) and HYPHENS_VALUE_MASK).toLong() shl (HYPHENS_SHIFT + 1)) or
                      (1L shl HYPHENS_SHIFT)
          }
          if (platformStyle != null) {
              bits =
                  bits or
                      if (platformStyle == PlatformParagraphStyle.Default) DEFAULT_PLATFORM_STYLE
                      else CUSTOM_PLATFORM_STYLE
          }
          if (textMotion != null) {
              bits =
                  bits or
                      when (textMotion) {
                          TextMotion.Static -> 1L shl TEXT_MOTION_SHIFT
                          TextMotion.Animated -> ANIMATED_MOTION
                          else -> CUSTOM_MOTION
                      }
          }
          // TextAlign.value is in 0..MAX_TEXT_ALIGN_VALUE (0 = Unspecified, 1..6 = Left..End); capacity
          // is locked at compile time by CHECK_TEXT_ALIGN_CAPACITY and tested by StyleDomainLockTest.
          val align = textAlign.value
          if (align != 0) {
              bits =
                  bits or ((((align and TEXT_ALIGN_MAX_RAW).toLong() shl 1) or 1L) shl TEXT_ALIGN_SHIFT)
          }
          // TextDirection.value is in 0..MAX_TEXT_DIRECTION_VALUE (0 = Unspecified, 1..5 =
          // Ltr..ContentOrRtl); capacity is locked at compile time by CHECK_TEXT_DIRECTION_CAPACITY and
          // tested by StyleDomainLockTest.
          val direction = textDirection.value
          if (direction != 0) {
  - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-980-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt
    startLine: 980
    endLine: 1014
    sha256: affc4a2af5f8b5b0ca1b66a2a334b64b0f1bfa70de2e5bca8c969e85bb612a81
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              bits =
                  bits or
                      ((((direction and TEXT_DIRECTION_MAX_RAW).toLong() shl 1) or 1L) shl
                          TEXT_DIRECTION_SHIFT)
          }
          if (textIndent != null) bits = bits or HAS_TEXT_INDENT
          // LineBreak packs Strategy (byte 0, 0..3), Strictness (byte 1, 0..4), and WordBreak (byte 2,
          // 0..2); capacities are locked by CHECK_LINE_BREAK_*_CAPACITY and tested by
          // StyleDomainLockTest.
          val lineBreakMask = lineBreak.mask
          if (lineBreak.isSpecified) {
              val strategy = lineBreakMask and LINE_BREAK_STRATEGY_MASK
              val strictness =
                  (lineBreakMask ushr LINE_BREAK_UNPACKED_STRICTNESS_SHIFT) and LINE_BREAK_STRICTNESS_MASK
              val wordBreak =
                  (lineBreakMask ushr LINE_BREAK_UNPACKED_WORD_BREAK_SHIFT) and LINE_BREAK_WORD_BREAK_MASK
              val code =
                  1 or
                      (strategy shl LINE_BREAK_PACKED_STRATEGY_SHIFT) or
                      (strictness shl LINE_BREAK_PACKED_STRICTNESS_SHIFT) or
                      (wordBreak shl LINE_BREAK_PACKED_WORD_BREAK_SHIFT)
              bits = bits or (code.toLong() shl LINE_BREAK_SHIFT)
          }
          return bits or packLineHeightBits(lineHeight)
      }

      /**
       * Strips preset values from [textIndent], [platformStyle], and [textMotion] that already live in
       * `ParagraphStyle.bits` ([TextIndent.None], [PlatformParagraphStyle.Default], [TextMotion.Static],
       * [TextMotion.Animated]). Makes a [ParagraphStyleExtras] object only if a custom value remains.
       */
      internal fun createParagraphStyleExtras(
          textIndent: TextIndent?,
          platformStyle: PlatformParagraphStyle?,
          textMotion: TextMotion?,
compose:
  id: live-androidx-ui-ui-text-ui-text-paragraphstyle
  artifact: androidx.compose.ui:ui-text
  fqn: androidx.compose.ui.text
  sections:
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1015
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 1015–1049)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1015-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1050
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 1050–1084)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
        - androidx.compose.ui.text.lerp
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1050-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-106
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 106–139)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-106-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1085
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 1085–1119)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
        - androidx.compose.ui.text.lerp
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1085-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1120
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 1120–1154)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1120-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1155
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 1155–1162)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1155-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-140
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 140–174)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-140-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-175
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 175–209)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-175-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-210
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 210–244)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-210-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-245
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 245–279)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-245-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-280
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 280–314)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-280-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-315
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 315–349)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-315-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-350
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 350–384)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-350-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-36
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 36–70)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-36-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-385
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 385–419)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-385-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-420
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 420–454)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-420-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-455
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 455–489)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-455-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-490
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 490–524)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-490-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-525
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 525–559)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-525-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-560
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 560–594)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-560-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-595
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 595–629)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-595-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-630
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 630–664)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-630-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-665
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 665–699)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-665-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-700
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 700–734)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-700-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-71
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 71–105)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-71-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-735
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 735–769)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-735-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-770
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 770–804)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-770-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-805
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 805–839)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-805-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-840
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 840–874)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-840-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-875
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 875–909)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-875-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-910
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 910–944)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-910-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-945
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 945–979)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-945-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-980
      title: androidx.compose.ui.text ParagraphStyle.kt source (lines 980–1014)
      aliases:
        - androidx.compose.ui.text.ParagraphStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-980-source
      relatedIds: []
---

# androidx.compose.ui.text ParagraphStyle.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt

## androidx.compose.ui.text ParagraphStyle.kt source (lines 1–35)

/*
 * Copyright 2019 The Android Open Source Project
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

package androidx.compose.ui.text

import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.ui.text.internal.checkPrecondition
import androidx.compose.ui.text.style.Hyphens
import androidx.compose.ui.text.style.LineBreak
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.text.style.MAX_LINE_BREAK_STRATEGY_VALUE
import androidx.compose.ui.text.style.MAX_LINE_BREAK_STRICTNESS_VALUE
import androidx.compose.ui.text.style.MAX_LINE_BREAK_WORD_BREAK_VALUE
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDirection
import androidx.compose.ui.text.style.TextIndent
import androidx.compose.ui.text.style.TextMotion
import androidx.compose.ui.text.style.isSpecified
import androidx.compose.ui.text.style.lerp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.TextUnit

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/9f2d8dbb1abcac474493625d39046a7d76e2fb22/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 1015–1049)

): ParagraphStyleExtras? {
    val normalizedIndent = if (textIndent == TextIndent.None) null else textIndent
    val normalizedPlatform =
        if (platformStyle == PlatformParagraphStyle.Default) null else platformStyle
    val normalizedMotion =
        if (textMotion == TextMotion.Static || textMotion == TextMotion.Animated) null
        else textMotion
    return if (normalizedIndent == null && normalizedPlatform == null && normalizedMotion == null) {
        null
    } else {
        ParagraphStyleExtras(normalizedIndent, normalizedPlatform, normalizedMotion)
    }
}

/**
 * Merges [textIndent], [platformStyle], and [textMotion] into [thisExtras]. Maps preset values to
 * `null` and reuses [thisExtras] when the fields match.
 */
internal fun mergeParagraphStyleExtras(
    thisExtras: ParagraphStyleExtras?,
    textIndent: TextIndent?,
    platformStyle: PlatformParagraphStyle?,
    textMotion: TextMotion?,
): ParagraphStyleExtras? {
    val mergedTextIndent =
        if (textIndent == null) thisExtras?.textIndent
        else if (textIndent == TextIndent.None) null else textIndent
    val mergedPlatformStyle =
        if (platformStyle == null) thisExtras?.platformStyle
        else if (platformStyle == PlatformParagraphStyle.Default) null else platformStyle
    val mergedTextMotion =
        if (textMotion == null) thisExtras?.textMotion
        else if (textMotion == TextMotion.Static || textMotion == TextMotion.Animated) null
        else textMotion
    if (

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1015-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 1050–1084)

        thisExtras != null &&
            thisExtras.matches(mergedTextIndent, mergedPlatformStyle, mergedTextMotion)
    ) {
        return thisExtras
    }
    return if (
        mergedTextIndent == null && mergedPlatformStyle == null && mergedTextMotion == null
    ) {
        null
    } else {
        ParagraphStyleExtras(mergedTextIndent, mergedPlatformStyle, mergedTextMotion)
    }
}

/**
 * Interpolate between two [ParagraphStyle]s.
 *
 * This will not work well if the styles don't set the same fields.
 *
 * The [fraction] argument represents position on the timeline, with 0.0 meaning that the
 * interpolation has not started, returning [start] (or something equivalent to [start]), 1.0
 * meaning that the interpolation has finished, returning [stop] (or something equivalent to
 * [stop]), and values in between meaning that the interpolation is at the relevant point on the
 * timeline between [start] and [stop]. The interpolation can be extrapolated beyond 0.0 and 1.0, so
 * negative values and values greater than 1.0 are valid.
 */
@Stable
public fun lerp(start: ParagraphStyle, stop: ParagraphStyle, fraction: Float): ParagraphStyle {
    // `if` instead of lerpDiscrete, which would box each value class.
    val discrete = if (fraction < 0.5f) start else stop
    return createParagraphStyle(
        textAlign = discrete.textAlign,
        textDirection = discrete.textDirection,
        lineHeight = lerpTextUnitInheritable(start.lineHeight, stop.lineHeight, fraction),
        textIndent =

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1050-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 106–139)

@Immutable
public class ParagraphStyle
internal constructor(
    bits: Long,
    public val lineHeightStyle: LineHeightStyle?,
    /**
     * Rare fields ([textIndent], [platformStyle], [textMotion]) that only make a
     * [ParagraphStyleExtras] object when set to a custom value. Preset values ([TextIndent.None],
     * [PlatformParagraphStyle.Default], [TextMotion.Static], [TextMotion.Animated]) live in [bits],
     * so [extras] stays `null`.
     */
    internal val extras: ParagraphStyleExtras?,
) : AnnotatedString.Annotation {

    /**
     * 64-bit packed word for [ParagraphStyle] enum, flag, and preset fields.
     *
     * ### Bit Layout (`bits 0..63`, LSB first)
     *
     * ```
     *  63                            32  31  30 29    25 24    23 22    20 19    18  17  16 15   12 11    8 7     5 4    3 2    1   0
     * +--------------------------------+---+---+--------+--------+--------+--------+---+---+-------+-------+-------+------+------+---+
     * |     lineHeight.toRawBits()     |em |lh | unused |wordBrk |strictns|strategy|lb |ti |textDir|textAln|textMtn|platSt|hyphen|ext|
     * +--------------------------------+---+---+--------+--------+--------+--------+---+---+-------+-------+-------+------+------+---+
     *  <----------- 32 bits ---------->  1   1   5 bits   2 bits   3 bits   2 bits   1   1   4 bits  4 bits  3 bits 2 bits 2 bits  1
     *                                   <--- 34 bits --> <------------- 8 bits ------------>
     * ```
     *
     * |Bits    |Width|Field / Meaning                                                                |
     * |--------|-----|-------------------------------------------------------------------------------|
     * |`0`     |1    |[PARA_HAS_EXTRAS]: `1` iff [extras] `!= null` (enforced by primary constructor)|
     * |`1..2`  |2    |[hyphens]: `0` = Unspecified, `1` (`0b01`) = None, `3` (`0b11`) = Auto         |
     * |`3..4`  |2    |[platformStyle]: `0` = null, `1` (`0b01`) = Default, `3` (`0b11`) = in [extras]|
     * |`5..7`  |3    |[textMotion]: `0` = null, `1` = Static, `3` = Animated, `5` = in [extras]      |

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 1085–1119)

            if (start.extras?.textIndent == null && stop.extras?.textIndent == null) {
                TextIndent.None
            } else {
                lerp(
                    start.textIndent ?: TextIndent.None,
                    stop.textIndent ?: TextIndent.None,
                    fraction,
                )
            },
        platformStyle = lerpPlatformStyle(start.platformStyle, stop.platformStyle, fraction),
        lineHeightStyle = discrete.lineHeightStyle,
        lineBreak = discrete.lineBreak,
        hyphens = discrete.hyphens,
        textMotion = discrete.textMotion,
    )
}

private fun lerpPlatformStyle(
    start: PlatformParagraphStyle?,
    stop: PlatformParagraphStyle?,
    fraction: Float,
): PlatformParagraphStyle? {
    if (start == null && stop == null) return null
    val startNonNull = start ?: PlatformParagraphStyle.Default
    val stopNonNull = stop ?: PlatformParagraphStyle.Default
    return lerp(startNonNull, stopNonNull, fraction)
}

/** Builds a [ParagraphStyle], or returns [DefaultParagraphStyle] when nothing is set. */
internal fun createParagraphStyle(
    textAlign: TextAlign = TextAlign.Unspecified,
    textDirection: TextDirection = TextDirection.Unspecified,
    lineHeight: TextUnit = TextUnit.Unspecified,
    textIndent: TextIndent? = null,
    platformStyle: PlatformParagraphStyle? = null,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1085-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 1120–1154)

    lineHeightStyle: LineHeightStyle? = null,
    lineBreak: LineBreak = LineBreak.Unspecified,
    hyphens: Hyphens = Hyphens.Unspecified,
    textMotion: TextMotion? = null,
): ParagraphStyle {
    val bits =
        packParagraphStyleBits(
            textAlign,
            textDirection,
            lineHeight,
            textIndent,
            platformStyle,
            lineBreak,
            hyphens,
            textMotion,
        )
    if (bits == 0L && lineHeightStyle == null) return DefaultParagraphStyle
    return ParagraphStyle(
        bits,
        lineHeightStyle,
        if (bits and (HAS_TEXT_INDENT or PLATFORM_STYLE_MASK or TEXT_MOTION_MASK) == 0L) {
            /* extras = */ null
        } else {
            createParagraphStyleExtras(textIndent, platformStyle, textMotion)
        },
    )
}

/** Fills in all unset fields for [direction], reusing one object per dir when unset. */
internal fun resolveParagraphStyleDefaults(
    style: ParagraphStyle,
    direction: LayoutDirection,
): ParagraphStyle {
    if (style.isDefaultFast()) {
        return if (direction == LayoutDirection.Ltr) {

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1120-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 1155–1162)

            BoxedStyleValues.ResolvedDefaultParagraphStyleLtr
        } else {
            BoxedStyleValues.ResolvedDefaultParagraphStyleRtl
        }
    }
    return style.withResolvedDefaults(direction)
}


Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-1155-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 140–174)

     * |`8..11` |4    |[textAlign]: `0` = Unspecified, else `(value shl 1) or 1` (`value` in `1..6`)  |
     * |`12..15`|4    |[textDirection]: `0` = Unspecified, else `(value shl 1) or 1` (`value` `1..5`) |
     * |`16`    |1    |[HAS_TEXT_INDENT]: `1` if [textIndent] is set ([TextIndent.None] if no extras) |
     * |`17..24`|8    |[lineBreak]: bit 17 = set, `18..19` strategy, `20..22` strictness, `23..24` wb |
     * |`25..29`|5    |Unused (always `0`)                                                            |
     * |`30..63`|34   |[lineHeight]: bit 30 = set, bit 31 = `isEm`, `32..63` = `value.toRawBits()`    |
     *
     * ### Odd-Code Rule & SWAR Merge
     * Each field with more than one bit stores `0` when unset and an **odd** code (`low bit = 1`)
     * when set. In [merge], [mergeParagraphBits] grabs the low bit of each field in `other`. It
     * then scales that bit by `(1 shl width) - 1` (`0x3`, `0x7`, `0xF`, `0xFF`) to build a full
     * field mask in one pass.
     */
    internal val bits: Long =
        if (extras == null) bits and PARA_HAS_EXTRAS.inv() else bits or PARA_HAS_EXTRAS

    public constructor() : this(0L, null, null)

    /**
     * @param textAlign alignment of the text within the lines of the paragraph.
     * @param textDirection algorithm used to resolve the final text direction: Left To Right or
     *   Right To Left.
     * @param lineHeight line height
     * @param textIndent paragraph indentation
     * @param platformStyle platform-specific parameters
     * @param lineHeightStyle line height distribution configuration
     * @param lineBreak line breaking rules.
     * @param hyphens hyphenation configuration.
     * @param textMotion character placement optimization.
     */
    public constructor(
        textAlign: TextAlign = TextAlign.Unspecified,
        textDirection: TextDirection = TextDirection.Unspecified,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-140-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 175–209)

        platformStyle: PlatformParagraphStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak = LineBreak.Unspecified,
        hyphens: Hyphens = Hyphens.Unspecified,
        textMotion: TextMotion? = null,
    ) : this(
        bits =
            packParagraphStyleBits(
                textAlign,
                textDirection,
                lineHeight,
                textIndent,
                platformStyle,
                lineBreak,
                hyphens,
                textMotion,
            ),
        lineHeightStyle = lineHeightStyle,
        extras = createParagraphStyleExtras(textIndent, platformStyle, textMotion),
    )

    public val textAlign: TextAlign
        get() = TextAlign(unpackParagraphField(bits, TEXT_ALIGN_MASK, TEXT_ALIGN_SHIFT))

    public val textDirection: TextDirection
        get() = TextDirection(unpackParagraphField(bits, TEXT_DIRECTION_MASK, TEXT_DIRECTION_SHIFT))

    public val lineHeight: TextUnit
        get() {
            val bits = bits
            if (bits and HAS_LINE_HEIGHT == 0L) return TextUnit.Unspecified
            val value = Float.fromBits((bits ushr LINE_HEIGHT_VALUE_SHIFT).toInt())
            return if (bits and LINE_HEIGHT_IS_EM != 0L) value.em else value.sp
        }


Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-175-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 210–244)

    public val textIndent: TextIndent?
        get() = extras?.textIndent ?: if (bits and HAS_TEXT_INDENT != 0L) TextIndent.None else null

    public val platformStyle: PlatformParagraphStyle?
        get() =
            extras?.platformStyle
                ?: if (bits and PLATFORM_STYLE_MASK != 0L) PlatformParagraphStyle.Default else null

    public val lineBreak: LineBreak
        get() {
            val bits = bits
            if (bits and LINE_BREAK_MASK == 0L) return LineBreak.Unspecified
            val strategy =
                (bits ushr LINE_BREAK_STRATEGY_SHIFT).toInt() and LINE_BREAK_STRATEGY_MASK
            val strictness =
                (bits ushr LINE_BREAK_STRICTNESS_SHIFT).toInt() and LINE_BREAK_STRICTNESS_MASK
            val wordBreak =
                (bits ushr LINE_BREAK_WORD_BREAK_SHIFT).toInt() and LINE_BREAK_WORD_BREAK_MASK
            return LineBreak(
                strategy or
                    (strictness shl LINE_BREAK_UNPACKED_STRICTNESS_SHIFT) or
                    (wordBreak shl LINE_BREAK_UNPACKED_WORD_BREAK_SHIFT)
            )
        }

    public val hyphens: Hyphens
        get() {
            val code = (bits and HYPHENS_MASK).toInt()
            // Codes 1 and 3 are None (1) and Auto (2).
            return if (code == 0) Hyphens.Unspecified
            else Hyphens((code ushr (HYPHENS_SHIFT + 1)) + 1)
        }

    public val textMotion: TextMotion?
        get() =

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-210-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 245–279)

            extras?.textMotion
                ?: when (bits and TEXT_MOTION_MASK) {
                    0L -> null
                    ANIMATED_MOTION -> TextMotion.Animated
                    else -> TextMotion.Static
                }

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getTextAlign-buA522U") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_textAlign: TextAlign?
        get() = this.textAlign

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getTextDirection-mmuk1to") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_textDirection: TextDirection?
        get() = this.textDirection

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getHyphens-EaSxIns") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_hyphens: Hyphens?
        get() = this.hyphens

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getLineBreak-LgCVezo") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_lineBreak: LineBreak?
        get() = this.lineBreak

    @Deprecated(
        "ParagraphStyle constructors that take nullable TextAlign, " +
            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-245-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 280–314)

            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformParagraphStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak? = null,
        hyphens: Hyphens? = null,
        textMotion: TextMotion? = null,
    ) : this(
        textAlign = textAlign ?: TextAlign.Unspecified,
        textDirection = textDirection ?: TextDirection.Unspecified,
        lineHeight = lineHeight,
        textIndent = textIndent,
        platformStyle = platformStyle,
        lineHeightStyle = lineHeightStyle,
        lineBreak = lineBreak ?: LineBreak.Unspecified,
        hyphens = hyphens ?: Hyphens.Unspecified,
        textMotion = textMotion,
    )

    @Deprecated(
        "ParagraphStyle constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-280-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 315–349)

        textIndent: TextIndent? = null,
    ) : this(
        textAlign = textAlign ?: TextAlign.Unspecified,
        textDirection = textDirection ?: TextDirection.Unspecified,
        lineHeight = lineHeight,
        textIndent = textIndent,
        platformStyle = null,
        lineHeightStyle = null,
        lineBreak = LineBreak.Unspecified,
        hyphens = Hyphens.Unspecified,
        textMotion = null,
    )

    @Deprecated(
        "ParagraphStyle constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "constructors.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformParagraphStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
    ) : this(
        textAlign = textAlign ?: TextAlign.Unspecified,
        textDirection = textDirection ?: TextDirection.Unspecified,
        lineHeight = lineHeight,
        textIndent = textIndent,
        platformStyle = platformStyle,
        lineHeightStyle = lineHeightStyle,
        lineBreak = LineBreak.Unspecified,
        hyphens = Hyphens.Unspecified,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-315-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 350–384)

        textMotion = null,
    )

    @Deprecated(
        "ParagraphStyle constructors that do not take new stable parameters " +
            "like LineBreak, Hyphens, TextMotion are deprecated. Please use the new stable " +
            "constructors.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformParagraphStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak? = null,
        hyphens: Hyphens? = null,
    ) : this(
        textAlign = textAlign ?: TextAlign.Unspecified,
        textDirection = textDirection ?: TextDirection.Unspecified,
        lineHeight = lineHeight,
        textIndent = textIndent,
        platformStyle = platformStyle,
        lineHeightStyle = lineHeightStyle,
        lineBreak = lineBreak ?: LineBreak.Unspecified,
        hyphens = hyphens ?: Hyphens.Unspecified,
        textMotion = null,
    )

    // `extras == null` does not need a separate check here: the primary constructor forces bit 0
    // (`PARA_HAS_EXTRAS`) of `bits` to 1 whenever `extras != null` (lines 111-113), so `bits == 0L`
    // guarantees `extras == null` without a second field read.
    @Suppress("NOTHING_TO_INLINE")
    internal inline fun isDefaultFast(): Boolean = bits == 0L && lineHeightStyle == null

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-350-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 36–70)

import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.isUnspecified
import androidx.compose.ui.unit.sp
import kotlin.jvm.JvmField
import kotlin.jvm.JvmName

internal val DefaultParagraphStyle = ParagraphStyle(0L, null, null)

/**
 * Rare [ParagraphStyle] fields that do not fit in the packed bits. Holds a custom [TextIndent], a
 * custom [PlatformParagraphStyle], or a custom [TextMotion].
 */
@Immutable
internal class ParagraphStyleExtras(
    @JvmField val textIndent: TextIndent?,
    @JvmField val platformStyle: PlatformParagraphStyle?,
    @JvmField val textMotion: TextMotion?,
) {
    @Suppress("NOTHING_TO_INLINE")
    inline fun matches(
        textIndent: TextIndent?,
        platformStyle: PlatformParagraphStyle?,
        textMotion: TextMotion?,
    ): Boolean =
        this.textIndent === textIndent &&
            this.platformStyle === platformStyle &&
            this.textMotion === textMotion

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is ParagraphStyleExtras) return false
        return textIndent == other.textIndent &&
            platformStyle == other.platformStyle &&
            textMotion == other.textMotion
    }

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 385–419)


    internal fun isDefault(): Boolean = isDefaultFast()

    /**
     * Returns a new paragraph style that is a combination of this style and the given [other]
     * style.
     *
     * If the given paragraph style is null, returns this paragraph style.
     *
     * @param other style to merge
     */
    @Stable
    public fun merge(other: ParagraphStyle? = null): ParagraphStyle {
        if (other == null || other === this) return this
        if (other.isDefaultFast()) return this
        if (isDefaultFast()) return other
        val otherBits = other.bits
        val bits = mergeParagraphBits(this.bits, otherBits)
        val lineHeightStyle = other.lineHeightStyle ?: lineHeightStyle
        val thisExtras = extras
        val otherExtras = other.extras
        var extras: ParagraphStyleExtras? = null
        if ((this.bits or otherBits) and PARA_HAS_EXTRAS != 0L) {
            // A field set in `other` wins, even when its value is a preset that needs no extras.
            val textIndent =
                if (otherBits and HAS_TEXT_INDENT != 0L) otherExtras?.textIndent
                else thisExtras?.textIndent
            val platformStyle =
                if (otherBits and PLATFORM_STYLE_MASK != 0L) otherExtras?.platformStyle
                else thisExtras?.platformStyle
            val textMotion =
                if (otherBits and TEXT_MOTION_MASK != 0L) otherExtras?.textMotion
                else thisExtras?.textMotion
            extras =
                when {

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-385-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 420–454)

                    thisExtras != null &&
                        thisExtras.matches(textIndent, platformStyle, textMotion) -> thisExtras
                    otherExtras != null &&
                        otherExtras.matches(textIndent, platformStyle, textMotion) -> otherExtras
                    else -> createParagraphStyleExtras(textIndent, platformStyle, textMotion)
                }
        }
        if (sameAs(bits, lineHeightStyle, extras)) return this
        if (other.sameAs(bits, lineHeightStyle, extras)) return other
        return ParagraphStyle(bits, lineHeightStyle, extras)
    }

    internal fun fastMerge(
        textAlign: TextAlign,
        textDirection: TextDirection,
        lineHeight: TextUnit,
        textIndent: TextIndent?,
        platformStyle: PlatformParagraphStyle?,
        lineHeightStyle: LineHeightStyle?,
        lineBreak: LineBreak,
        hyphens: Hyphens,
        textMotion: TextMotion?,
    ): ParagraphStyle {
        // prioritize the parameters to Text in diffs here
        /** textAlign: TextAlign? lineHeight: TextUnit */
        // any new vals should do a pre-merge check here
        // Fast path for callers (such as BasicText / Material Text) that only override `lineHeight`
        // (or pass all default/unspecified paragraph arguments). Guards against running the full
        // 8-field bit-pack, mask expansion, and extras merge when no other paragraph field is set.
        val onlyLineHeightMayChange =
            textAlign == TextAlign.Unspecified &&
                textDirection == TextDirection.Unspecified &&
                textIndent == null &&
                platformStyle == null &&
                lineHeightStyle == null &&

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-420-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 455–489)

                lineBreak == LineBreak.Unspecified &&
                hyphens == Hyphens.Unspecified &&
                textMotion == null
        if (onlyLineHeightMayChange) {
            if (lineHeight.isUnspecified) return this
            val otherLineHeightBits = packLineHeightBits(lineHeight)
            // Keep this style's existing non-lineHeight packed fields (bits 1..29, masked by
            // NON_LINE_HEIGHT_BITS_MASK which also clears bit 0 / PARA_HAS_EXTRAS) and replace
            // bits 30..63 with the new `otherLineHeightBits`. Because only `lineHeight` changed,
            // `this.lineHeightStyle` and `this.extras` are reused unchanged.
            val bits = (this.bits and NON_LINE_HEIGHT_BITS_MASK) or otherLineHeightBits
            if (sameAs(bits, this.lineHeightStyle, this.extras)) return this
            return ParagraphStyle(bits, this.lineHeightStyle, this.extras)
        }
        val otherBits =
            packParagraphStyleBits(
                textAlign,
                textDirection,
                lineHeight,
                textIndent,
                platformStyle,
                lineBreak,
                hyphens,
                textMotion,
            )
        val thisBits = this.bits
        val bits = mergeParagraphBits(thisBits, otherBits)
        val mergedLineHeightStyle = lineHeightStyle ?: this.lineHeightStyle
        val extras =
            if (bits and (HAS_TEXT_INDENT or PLATFORM_STYLE_MASK or TEXT_MOTION_MASK) == 0L) {
                null
            } else {
                mergeParagraphStyleExtras(this.extras, textIndent, platformStyle, textMotion)
            }
        if (sameAs(bits, mergedLineHeightStyle, extras)) return this

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-455-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 490–524)

        return ParagraphStyle(bits, mergedLineHeightStyle, extras)
    }

    internal fun withResolvedDefaults(direction: LayoutDirection): ParagraphStyle {
        val resolved = resolveParagraphBits(bits, direction)
        return if (resolved == bits) this else ParagraphStyle(resolved, lineHeightStyle, extras)
    }

    /** Plus operator overload that applies a [merge]. */
    @Stable public operator fun plus(other: ParagraphStyle): ParagraphStyle = this.merge(other)

    @Deprecated(
        "ParagraphStyle copy constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "copy constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        textAlign: TextAlign? = this.textAlign,
        textDirection: TextDirection? = this.textDirection,
        lineHeight: TextUnit = this.lineHeight,
        textIndent: TextIndent? = this.textIndent,
    ): ParagraphStyle {
        return copy(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = this.platformStyle,
            lineHeightStyle = this.lineHeightStyle,
            lineBreak = this.lineBreak,
            hyphens = this.hyphens,
            textMotion = this.textMotion,
        )
    }

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-490-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 525–559)


    @Deprecated(
        "ParagraphStyle copy constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "copy constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        textAlign: TextAlign? = this.textAlign,
        textDirection: TextDirection? = this.textDirection,
        lineHeight: TextUnit = this.lineHeight,
        textIndent: TextIndent? = this.textIndent,
        platformStyle: PlatformParagraphStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
    ): ParagraphStyle {
        return copy(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = this.lineBreak,
            hyphens = this.hyphens,
            textMotion = this.textMotion,
        )
    }

    @Deprecated(
        "ParagraphStyle copy constructors that do not take new stable parameters " +
            "like LineBreak, Hyphens, TextMotion are deprecated. Please use the new stable " +
            "copy constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-525-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 560–594)

        textAlign: TextAlign? = this.textAlign,
        textDirection: TextDirection? = this.textDirection,
        lineHeight: TextUnit = this.lineHeight,
        textIndent: TextIndent? = this.textIndent,
        platformStyle: PlatformParagraphStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
        lineBreak: LineBreak? = this.lineBreak,
        hyphens: Hyphens? = this.hyphens,
    ): ParagraphStyle {
        return copy(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak ?: LineBreak.Unspecified,
            hyphens = hyphens ?: Hyphens.Unspecified,
            textMotion = this.textMotion,
        )
    }

    @Deprecated(
        "ParagraphStyle copy constructors that take nullable TextAlign, " +
            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +
            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        textAlign: TextAlign? = this.textAlign,
        textDirection: TextDirection? = this.textDirection,
        lineHeight: TextUnit = this.lineHeight,
        textIndent: TextIndent? = this.textIndent,
        platformStyle: PlatformParagraphStyle? = this.platformStyle,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-560-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 595–629)

        lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
        lineBreak: LineBreak? = this.lineBreak,
        hyphens: Hyphens? = this.hyphens,
        textMotion: TextMotion? = this.textMotion,
    ): ParagraphStyle {
        return copy(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak ?: LineBreak.Unspecified,
            hyphens = hyphens ?: Hyphens.Unspecified,
            textMotion = textMotion,
        )
    }

    public fun copy(
        textAlign: TextAlign = this.textAlign,
        textDirection: TextDirection = this.textDirection,
        lineHeight: TextUnit = this.lineHeight,
        textIndent: TextIndent? = this.textIndent,
        platformStyle: PlatformParagraphStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.lineHeightStyle,
        lineBreak: LineBreak = this.lineBreak,
        hyphens: Hyphens = this.hyphens,
        textMotion: TextMotion? = this.textMotion,
    ): ParagraphStyle {
        return ParagraphStyle(
            textAlign = textAlign,
            textDirection = textDirection,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-595-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 630–664)

            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak,
            hyphens = hyphens,
            textMotion = textMotion,
        )
    }

    public override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is ParagraphStyle) return false
        return bits == other.bits &&
            lineHeightStyle == other.lineHeightStyle &&
            extras == other.extras
    }

    public override fun hashCode(): Int {
        var result = mixLongHash(bits)
        result = 31 * result + (lineHeightStyle?.hashCode() ?: 0)
        result = 31 * result + (extras?.hashCode() ?: 0)
        return murmurFinalize32(result)
    }

    /**
     * Helper used by [merge], [fastMerge], and [withResolvedDefaults] to check if the new parts
     * ([bits], [lineHeightStyle], [extras]) match `this` (or `other`) before making a new
     * [ParagraphStyle] object.
     *
     * Unlike [equals] (which checks two [ParagraphStyle] objects with `==` on `lineHeightStyle` and
     * `extras`), [sameAs]:
     * 1. Takes raw parts ([bits], [lineHeightStyle], [extras]) so callers can reuse an old
     *    [ParagraphStyle] object without making a new one first.
     * 2. Clears bit 0 ([PARA_HAS_EXTRAS]) on `this.bits`. [mergeParagraphBits] and
     *    [packParagraphStyleBits] return raw field bits with bit 0 cleared, while [ParagraphStyle]
     *    sets [PARA_HAS_EXTRAS] when `extras != null`.
     * 3. Uses `===` on [lineHeightStyle] and [extras] since [merge], [fastMerge], and

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-630-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 665–699)

     *    [withResolvedDefaults] reuse those objects when their fields do not change.
     */
    private fun sameAs(
        bits: Long,
        lineHeightStyle: LineHeightStyle?,
        extras: ParagraphStyleExtras?,
    ): Boolean =
        this.bits and PARA_HAS_EXTRAS.inv() == bits &&
            this.lineHeightStyle === lineHeightStyle &&
            this.extras === extras

    public override fun toString(): String {
        return "ParagraphStyle(" +
            "textAlign=$textAlign, " +
            "textDirection=$textDirection, " +
            "lineHeight=$lineHeight, " +
            "textIndent=$textIndent, " +
            "platformStyle=$platformStyle, " +
            "lineHeightStyle=$lineHeightStyle, " +
            "lineBreak=$lineBreak, " +
            "hyphens=$hyphens, " +
            "textMotion=$textMotion" +
            ")"
    }
}

// ParagraphStyle.bits layout, low bit first. A zero field means "unset". Every multi-bit field
// stores an odd code, so its low bit doubles as "set", and merge builds its field mask with a
// single multiply.
//   0       has extras (matches `extras != null`)
//   1..2    hyphens          1 = None, 3 = Auto
//   3..4    platformStyle    1 = Default, 3 = custom value in extras
//   5..7    textMotion       1 = Static, 3 = Animated, 5 = custom value in extras
//   8..11   textAlign        (value shl 1) or 1
//   12..15  textDirection    (value shl 1) or 1

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-665-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 700–734)

//   16      textIndent set; TextIndent.None unless extras has one
//   17..24  lineBreak        bit 17 = set, 18..19 strategy, 20..22 strictness, 23..24 word break
//   30..63  lineHeight       bit 30 = set, bit 31 = em, 32..63 = raw float bits
private const val PARA_HAS_EXTRAS = 1L
private const val TWO_BIT_FIELD_MASK = 0x3L
private const val THREE_BIT_FIELD_MASK = 0x7L
private const val FOUR_BIT_FIELD_MASK = 0xFL
private const val LINE_BREAK_FIELD_MASK = 0xFFL
private const val HYPHENS_SHIFT = 1
private const val HYPHENS_MASK = TWO_BIT_FIELD_MASK shl HYPHENS_SHIFT
private const val HYPHENS_VALUE_BITS = 1
private const val HYPHENS_VALUE_MASK = (1 shl HYPHENS_VALUE_BITS) - 1
private const val HYPHENS_MAX_VALUE = 1 shl HYPHENS_VALUE_BITS
private const val PLATFORM_STYLE_MASK = TWO_BIT_FIELD_MASK shl 3
private const val DEFAULT_PLATFORM_STYLE = 0x1L shl 3
private const val CUSTOM_PLATFORM_STYLE = 0x3L shl 3
private const val TEXT_MOTION_SHIFT = 5
private const val TEXT_MOTION_MASK = THREE_BIT_FIELD_MASK shl TEXT_MOTION_SHIFT
private const val ANIMATED_MOTION = 0x3L shl TEXT_MOTION_SHIFT
private const val CUSTOM_MOTION = 0x5L shl TEXT_MOTION_SHIFT
private const val TEXT_ALIGN_SHIFT = 8
private const val TEXT_ALIGN_MASK = FOUR_BIT_FIELD_MASK shl TEXT_ALIGN_SHIFT
private const val TEXT_ALIGN_VALUE_BITS = 3
private const val TEXT_ALIGN_MAX_RAW = (1 shl TEXT_ALIGN_VALUE_BITS) - 1
private const val TEXT_DIRECTION_SHIFT = 12
private const val TEXT_DIRECTION_MASK = FOUR_BIT_FIELD_MASK shl TEXT_DIRECTION_SHIFT
private const val TEXT_DIRECTION_VALUE_BITS = 3
private const val TEXT_DIRECTION_MAX_RAW = (1 shl TEXT_DIRECTION_VALUE_BITS) - 1
private const val HAS_TEXT_INDENT = 1L shl 16
private const val LINE_BREAK_SHIFT = 17
private const val LINE_BREAK_MASK = LINE_BREAK_FIELD_MASK shl LINE_BREAK_SHIFT
private const val LINE_BREAK_STRATEGY_SHIFT = 18
private const val LINE_BREAK_STRATEGY_BITS = 2
private const val LINE_BREAK_STRATEGY_MASK = (1 shl LINE_BREAK_STRATEGY_BITS) - 1
private const val LINE_BREAK_STRICTNESS_SHIFT = 20

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-700-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 71–105)


    override fun hashCode(): Int {
        var result = textIndent?.hashCode() ?: 0
        result = 31 * result + (platformStyle?.hashCode() ?: 0)
        result = 31 * result + (textMotion?.hashCode() ?: 0)
        return result
    }
}

/**
 * Paragraph styling configuration.
 *
 * Defines styling parameters that apply to a whole paragraph (e.g., alignment, line height).
 *
 * In contrast to [SpanStyle] which applies at character level, [ParagraphStyle] separates the
 * marked text into a new paragraph, as if a line feed character was inserted.
 *
 * @sample androidx.compose.ui.text.samples.ParagraphStyleSample
 * @sample androidx.compose.ui.text.samples.ParagraphStyleAnnotatedStringsSample
 * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushParagraphStyleSample
 * @property textAlign alignment of the text within the lines of the paragraph.
 * @property textDirection algorithm used to resolve the final text direction: Left To Right or
 *   Right To Left.
 * @property lineHeight line height
 * @property textIndent paragraph indentation
 * @property platformStyle platform-specific parameters
 * @property lineHeightStyle line height distribution configuration
 * @property lineBreak line breaking rules.
 * @property hyphens hyphenation configuration.
 * @property textMotion character placement optimization.
 * @see Paragraph
 * @see AnnotatedString
 * @see SpanStyle
 * @see TextStyle
 */

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 735–769)

private const val LINE_BREAK_STRICTNESS_BITS = 3
private const val LINE_BREAK_STRICTNESS_MASK = (1 shl LINE_BREAK_STRICTNESS_BITS) - 1
private const val LINE_BREAK_WORD_BREAK_SHIFT = 23
private const val LINE_BREAK_WORD_BREAK_BITS = 2
private const val LINE_BREAK_WORD_BREAK_MASK = (1 shl LINE_BREAK_WORD_BREAK_BITS) - 1
private const val LINE_BREAK_PACKED_STRATEGY_SHIFT = 1
private const val LINE_BREAK_PACKED_STRICTNESS_SHIFT = 3
private const val LINE_BREAK_PACKED_WORD_BREAK_SHIFT = 6
private const val LINE_BREAK_UNPACKED_STRICTNESS_SHIFT = 8
private const val LINE_BREAK_UNPACKED_WORD_BREAK_SHIFT = 16
// LineBreak.Simple: set, strategy 1 (Simple), strictness 3 (Normal), word break 1 (Default).
private const val LINE_BREAK_SIMPLE = 0x5BL shl LINE_BREAK_SHIFT
private const val LINE_HEIGHT_SHIFT = 30
private const val HAS_LINE_HEIGHT = 1L shl LINE_HEIGHT_SHIFT
private const val LINE_HEIGHT_IS_EM = 1L shl 31
private const val LINE_HEIGHT_VALUE_SHIFT = 32
// Bits 1..29: all packed ParagraphStyle fields except bit 0 (PARA_HAS_EXTRAS) and bits 30..63
// (lineHeight).
private const val NON_LINE_HEIGHT_BITS_MASK = 0x3FFF_FFFEL

/**
 * Knuth 64-bit Fibonacci multiplier `0x9E3779B97F4A7C15UL` (`floor(2^64 / phi)`, odd, with inverse
 * `0xF1DE83E19937733DUL` mod 2^64). Multiplying a 64-bit word by [GOLDEN_RATIO_64] before folding
 * `(mixed xor (mixed ushr 32)).toInt()` diffuses low-half bits into the high 32-bit half,
 * preventing aligned bits `b` and `b + 32` in the input word from cancelling under the 32-bit XOR
 * fold.
 */
internal const val GOLDEN_RATIO_64 = -0x61c8864680b583ebL

/** Mixes a 64-bit word with [GOLDEN_RATIO_64] and folds it to 32 bits. */
@Suppress("NOTHING_TO_INLINE")
internal inline fun mixLongHash(bits: Long): Int {
    val mixed = bits * GOLDEN_RATIO_64
    return (mixed xor (mixed ushr 32)).toInt()
}

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-735-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 770–804)


/** Mixes all bits of [hash] with the 32-bit Murmur3 tail mix. */
@Suppress("NOTHING_TO_INLINE")
internal inline fun murmurFinalize32(hash: Int): Int {
    var h = hash
    h = h xor (h ushr 16)
    h *= -0x7a143595 // 0x85ebca6b
    h = h xor (h ushr 13)
    h *= -0x3d4d51cb // 0xc2b2ae35
    h = h xor (h ushr 16)
    return h
}

private const val TWO_BIT_LOW_BITS = (1L shl 1) or (1L shl 3)
private const val THREE_BIT_LOW_BITS = 1L shl TEXT_MOTION_SHIFT
private const val FOUR_BIT_LOW_BITS = (1L shl TEXT_ALIGN_SHIFT) or (1L shl TEXT_DIRECTION_SHIFT)
private const val LINE_BREAK_LOW_BIT = 1L shl LINE_BREAK_SHIFT

// Fails with `Division by zero` if Hyphens.MAX_HYPHENS_VALUE exceeds HYPHENS_MAX_VALUE (2).
// Widen HYPHENS_VALUE_BITS and HYPHENS_MASK if a new Hyphens value is added.
@Suppress("unused")
private const val CHECK_HYPHENS_CAPACITY =
    1 / (1 - ((HYPHENS_MAX_VALUE - Hyphens.MAX_HYPHENS_VALUE) ushr 31))

// Fails with `Division by zero` if TextAlign.MAX_TEXT_ALIGN_VALUE exceeds TEXT_ALIGN_MAX_RAW (7).
// Widen TEXT_ALIGN_VALUE_BITS and TEXT_ALIGN_MASK if a new TextAlign value is added.
@Suppress("unused")
private const val CHECK_TEXT_ALIGN_CAPACITY =
    1 / (1 - ((TEXT_ALIGN_MAX_RAW - TextAlign.MAX_TEXT_ALIGN_VALUE) ushr 31))

// Fails with `Division by zero` if TextDirection.MAX_TEXT_DIRECTION_VALUE exceeds
// TEXT_DIRECTION_MAX_RAW (7).
// Widen TEXT_DIRECTION_VALUE_BITS and TEXT_DIRECTION_MASK if a new TextDirection value is added.
@Suppress("unused")
private const val CHECK_TEXT_DIRECTION_CAPACITY =

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-770-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 805–839)

    1 / (1 - ((TEXT_DIRECTION_MAX_RAW - TextDirection.MAX_TEXT_DIRECTION_VALUE) ushr 31))

// Fails with `Division by zero` if MAX_LINE_BREAK_STRATEGY_VALUE exceeds
// LINE_BREAK_STRATEGY_MASK (3).
// Widen LINE_BREAK_STRATEGY_BITS and LINE_BREAK_MASK if a new LineBreak.Strategy is added.
@Suppress("unused")
private const val CHECK_LINE_BREAK_STRATEGY_CAPACITY =
    1 / (1 - ((LINE_BREAK_STRATEGY_MASK - MAX_LINE_BREAK_STRATEGY_VALUE) ushr 31))

// Fails with `Division by zero` if MAX_LINE_BREAK_STRICTNESS_VALUE exceeds
// LINE_BREAK_STRICTNESS_MASK (7).
// Widen LINE_BREAK_STRICTNESS_BITS and LINE_BREAK_MASK if a new LineBreak.Strictness is added.
@Suppress("unused")
private const val CHECK_LINE_BREAK_STRICTNESS_CAPACITY =
    1 / (1 - ((LINE_BREAK_STRICTNESS_MASK - MAX_LINE_BREAK_STRICTNESS_VALUE) ushr 31))

// Fails with `Division by zero` if MAX_LINE_BREAK_WORD_BREAK_VALUE exceeds
// LINE_BREAK_WORD_BREAK_MASK (3).
// Widen LINE_BREAK_WORD_BREAK_BITS and LINE_BREAK_MASK if a new LineBreak.WordBreak is added.
@Suppress("unused")
private const val CHECK_LINE_BREAK_WORD_BREAK_CAPACITY =
    1 / (1 - ((LINE_BREAK_WORD_BREAK_MASK - MAX_LINE_BREAK_WORD_BREAK_VALUE) ushr 31))

/**
 * Unpacks an odd-code `Int` field (`(value shl 1) or 1` when set, `0` when unset) from [bits] using
 * its field [mask] and low-bit [shift].
 *
 * Bit `shift` is the set flag (`1` when set, `0` when unset) and the value starts at bit `shift +
 * 1`. Shifting right by `shift + 1` after masking yields `value` when set and `0` (`Unspecified`)
 * when unset.
 */
@Suppress("NOTHING_TO_INLINE")
private inline fun unpackParagraphField(bits: Long, mask: Long, shift: Int): Int =
    ((bits and mask) ushr (shift + 1)).toInt()


Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-805-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 840–874)

/**
 * Merges all 8 packed [ParagraphStyle] fields from [other] into [base] in one pass (`O(1)` bit ops
 * instead of 8 branches).
 *
 * Each field in `ParagraphStyle.bits` stores an odd code (`(payload shl 1) or 1`) when set and `0`
 * when unset. Thus the low bit of each field is `1` if and only if that field is set in [other].
 * Scaling those low bits by `(1 shl width) - 1` turns each `1` bit into a full mask of `1`s across
 * that field:
 * - 2-bit fields (`hyphens`, `platformStyle`): `(other and TWO_BIT_LOW_BITS) * TWO_BIT_FIELD_MASK`
 * - 3-bit field (`textMotion`): `(other and THREE_BIT_LOW_BITS) * THREE_BIT_FIELD_MASK`
 * - 4-bit fields (`textAlign`, `textDirection`): `(other and FOUR_BIT_LOW_BITS) *
 *   FOUR_BIT_FIELD_MASK`
 * - 8-bit field (`lineBreak`): `(other and LINE_BREAK_LOW_BIT) * LINE_BREAK_FIELD_MASK`
 * - 1-bit field (`textIndent`): `other and HAS_TEXT_INDENT`
 * - 34-bit field (`lineHeight`, bits 30..63): `-((other ushr 30) and 1L)` gives
 *   `0xFFFF_FFFF_FFFF_FFFFL` when set or `0L` when unset; shifting left by 30 masks bits 30..63.
 *
 * Bit 0 ([PARA_HAS_EXTRAS]) is cleared on return and set again by [ParagraphStyle] when `extras` is
 * known.
 */
@Suppress("NOTHING_TO_INLINE")
private inline fun mergeParagraphBits(base: Long, other: Long): Long {
    val mask =
        ((other and TWO_BIT_LOW_BITS) * TWO_BIT_FIELD_MASK) or
            ((other and THREE_BIT_LOW_BITS) * THREE_BIT_FIELD_MASK) or
            ((other and FOUR_BIT_LOW_BITS) * FOUR_BIT_FIELD_MASK) or
            ((other and LINE_BREAK_LOW_BIT) * LINE_BREAK_FIELD_MASK) or
            (other and HAS_TEXT_INDENT) or
            (-((other ushr LINE_HEIGHT_SHIFT) and 1L) shl LINE_HEIGHT_SHIFT)
    return ((base and mask.inv()) or (other and mask)) and PARA_HAS_EXTRAS.inv()
}

/**
 * Resolves all unset fields in [bits] to their concrete layout defaults for [direction] directly in
 * packed bit form, avoiding unpacking and re-packing 8 individual properties during

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-840-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 875–909)

 * [resolveParagraphStyleDefaults].
 *
 * Specifically:
 * - `textIndent`: sets [HAS_TEXT_INDENT] (`1L shl 16`). If `extras?.textIndent` is `null`,
 *   [ParagraphStyle.textIndent] decodes [HAS_TEXT_INDENT] with `extras == null` as
 *   [TextIndent.None].
 * - `hyphens`: if unset (`0`), sets code `1` (`1L shl HYPHENS_SHIFT` = [Hyphens.None]).
 * - `textMotion`: if unset (`0`), sets code `1` (`1L shl TEXT_MOTION_SHIFT` = [TextMotion.Static]).
 * - `textAlign`: if unset (`0`), packs [TextAlign.Start].
 * - `textDirection`: resolves [TextDirection.Unspecified] (`0`) to [TextDirection.Ltr] (`1`) or
 *   [TextDirection.Rtl] (`2`), and resolves [TextDirection.Content] (`3`) to
 *   [TextDirection.ContentOrLtr] (`4`) or [TextDirection.ContentOrRtl] (`5`) based on [direction]
 *   (`resolvedDirection = textDirection + if (Ltr) 1 else 2`).
 * - `lineBreak`: if unset (`0`), sets [LINE_BREAK_SIMPLE] ([LineBreak.Simple]).
 * - `lineHeight` and `platformStyle` have no layout-time bit fallback (`lineHeight` remains
 *   [TextUnit.Unspecified] when unset, and `platformStyle` remains `null`).
 */
@Suppress("NOTHING_TO_INLINE")
private inline fun resolveParagraphBits(bits: Long, direction: LayoutDirection): Long {
    var resolved = bits or HAS_TEXT_INDENT
    if (bits and HYPHENS_MASK == 0L) resolved = resolved or (1L shl HYPHENS_SHIFT)
    if (bits and TEXT_MOTION_MASK == 0L) resolved = resolved or (1L shl TEXT_MOTION_SHIFT)
    if (bits and TEXT_ALIGN_MASK == 0L) {
        resolved = resolved or ((TextAlign.Start.value * 2L + 1) shl TEXT_ALIGN_SHIFT)
    }
    // Unspecified becomes Ltr or Rtl, and Content becomes ContentOrLtr or ContentOrRtl.
    val textDirection = unpackParagraphField(bits, TEXT_DIRECTION_MASK, TEXT_DIRECTION_SHIFT)
    if (textDirection == 0 || textDirection == TextDirection.Content.value) {
        val resolvedDirection = textDirection + if (direction == LayoutDirection.Ltr) 1 else 2
        resolved =
            (resolved and TEXT_DIRECTION_MASK.inv()) or
                ((resolvedDirection * 2L + 1) shl TEXT_DIRECTION_SHIFT)
    }
    if (bits and LINE_BREAK_MASK == 0L) resolved = resolved or LINE_BREAK_SIMPLE
    return resolved

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-875-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 910–944)

}

/**
 * Packs a set [lineHeight] into bits 30..63 of `ParagraphStyle.bits`, or returns `0L` when
 * [lineHeight] is [TextUnit.Unspecified].
 *
 * Checks that [lineHeight] is not less than zero via [checkPrecondition]. Callers can build a
 * [TextUnit] with any float (and `TextUnit(Float.NaN)` has `isSpecified == true` and fails
 * `value >= 0f` just like values below zero).
 */
@Suppress("NOTHING_TO_INLINE")
private inline fun packLineHeightBits(lineHeight: TextUnit): Long {
    if (lineHeight.isUnspecified) return 0L
    // Since we are checking if it's negative, no need to convert Sp into Px at this point.
    val value = lineHeight.value
    checkPrecondition(value >= 0f) { "lineHeight can't be negative ($value)" }
    val unit = if (lineHeight.isEm) HAS_LINE_HEIGHT or LINE_HEIGHT_IS_EM else HAS_LINE_HEIGHT
    return unit or (value.toRawBits().toLong() shl LINE_HEIGHT_VALUE_SHIFT)
}

/**
 * Packs [ParagraphStyle] fields into the 64-bit `bits` word. Leaves bit 0 ([PARA_HAS_EXTRAS]) at
 * `0`; [ParagraphStyle] sets bit 0 when `extras` is not `null`.
 */
internal fun packParagraphStyleBits(
    textAlign: TextAlign,
    textDirection: TextDirection,
    lineHeight: TextUnit,
    textIndent: TextIndent?,
    platformStyle: PlatformParagraphStyle?,
    lineBreak: LineBreak,
    hyphens: Hyphens,
    textMotion: TextMotion?,
): Long {
    var bits = 0L

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-910-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 945–979)

    // Hyphens.value is in 0..MAX_HYPHENS_VALUE (0 = Unspecified, 1 = None, 2 = Auto); capacity is
    // locked at compile time by CHECK_HYPHENS_CAPACITY and tested by StyleDomainLockTest.
    val hyphensValue = hyphens.value
    if (hyphensValue != 0) {
        bits =
            (((hyphensValue - 1) and HYPHENS_VALUE_MASK).toLong() shl (HYPHENS_SHIFT + 1)) or
                (1L shl HYPHENS_SHIFT)
    }
    if (platformStyle != null) {
        bits =
            bits or
                if (platformStyle == PlatformParagraphStyle.Default) DEFAULT_PLATFORM_STYLE
                else CUSTOM_PLATFORM_STYLE
    }
    if (textMotion != null) {
        bits =
            bits or
                when (textMotion) {
                    TextMotion.Static -> 1L shl TEXT_MOTION_SHIFT
                    TextMotion.Animated -> ANIMATED_MOTION
                    else -> CUSTOM_MOTION
                }
    }
    // TextAlign.value is in 0..MAX_TEXT_ALIGN_VALUE (0 = Unspecified, 1..6 = Left..End); capacity
    // is locked at compile time by CHECK_TEXT_ALIGN_CAPACITY and tested by StyleDomainLockTest.
    val align = textAlign.value
    if (align != 0) {
        bits =
            bits or ((((align and TEXT_ALIGN_MAX_RAW).toLong() shl 1) or 1L) shl TEXT_ALIGN_SHIFT)
    }
    // TextDirection.value is in 0..MAX_TEXT_DIRECTION_VALUE (0 = Unspecified, 1..5 =
    // Ltr..ContentOrRtl); capacity is locked at compile time by CHECK_TEXT_DIRECTION_CAPACITY and
    // tested by StyleDomainLockTest.
    val direction = textDirection.value
    if (direction != 0) {

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-945-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)

## androidx.compose.ui.text ParagraphStyle.kt source (lines 980–1014)

        bits =
            bits or
                ((((direction and TEXT_DIRECTION_MAX_RAW).toLong() shl 1) or 1L) shl
                    TEXT_DIRECTION_SHIFT)
    }
    if (textIndent != null) bits = bits or HAS_TEXT_INDENT
    // LineBreak packs Strategy (byte 0, 0..3), Strictness (byte 1, 0..4), and WordBreak (byte 2,
    // 0..2); capacities are locked by CHECK_LINE_BREAK_*_CAPACITY and tested by
    // StyleDomainLockTest.
    val lineBreakMask = lineBreak.mask
    if (lineBreak.isSpecified) {
        val strategy = lineBreakMask and LINE_BREAK_STRATEGY_MASK
        val strictness =
            (lineBreakMask ushr LINE_BREAK_UNPACKED_STRICTNESS_SHIFT) and LINE_BREAK_STRICTNESS_MASK
        val wordBreak =
            (lineBreakMask ushr LINE_BREAK_UNPACKED_WORD_BREAK_SHIFT) and LINE_BREAK_WORD_BREAK_MASK
        val code =
            1 or
                (strategy shl LINE_BREAK_PACKED_STRATEGY_SHIFT) or
                (strictness shl LINE_BREAK_PACKED_STRICTNESS_SHIFT) or
                (wordBreak shl LINE_BREAK_PACKED_WORD_BREAK_SHIFT)
        bits = bits or (code.toLong() shl LINE_BREAK_SHIFT)
    }
    return bits or packLineHeightBits(lineHeight)
}

/**
 * Strips preset values from [textIndent], [platformStyle], and [textMotion] that already live in
 * `ParagraphStyle.bits` ([TextIndent.None], [PlatformParagraphStyle.Default], [TextMotion.Static],
 * [TextMotion.Animated]). Makes a [ParagraphStyleExtras] object only if a custom value remains.
 */
internal fun createParagraphStyleExtras(
    textIndent: TextIndent?,
    platformStyle: PlatformParagraphStyle?,
    textMotion: TextMotion?,

Sources: [live-androidx-ui-ui-text-ui-text-paragraphstyle-lines-980-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/ParagraphStyle.kt)
