---
type: reference
title: androidx.compose.material Text.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material-material-material-text-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 1
    endLine: 35
    sha256: dfe24fba41a4a6f4d4471033c501a4ae1ed1b90fbdb5da38a7c72dc6c31822f3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /*
       * Copyright 2020 The Android Open Source Project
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

      @file:Suppress("DEPRECATION")

      package androidx.compose.material

      import androidx.compose.foundation.text.BasicText
      import androidx.compose.foundation.text.InlineTextContent
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.CompositionLocalProvider
      import androidx.compose.runtime.compositionLocalOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.structuralEqualityPolicy
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.isSpecified
      import androidx.compose.ui.text.AnnotatedString
      import androidx.compose.ui.text.AnnotatedString.Range
      import androidx.compose.ui.text.LinkAnnotation
      import androidx.compose.ui.text.Paragraph
      import androidx.compose.ui.text.SpanStyle
  - id: live-androidx-material-material-material-text-lines-101-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 101
    endLine: 135
    sha256: d99fcc17443f54fe41280cdfdb2cbbe3e16c39178ef4182e7ad71f75b34427ae
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.Text. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun Text(
          text: String,
          modifier: Modifier = Modifier,
          color: Color = Color.Unspecified,
          fontSize: TextUnit = TextUnit.Unspecified,
          fontStyle: FontStyle? = null,
          fontWeight: FontWeight? = null,
          fontFamily: FontFamily? = null,
          letterSpacing: TextUnit = TextUnit.Unspecified,
          textDecoration: TextDecoration? = null,
          textAlign: TextAlign? = null,
          lineHeight: TextUnit = TextUnit.Unspecified,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          style: TextStyle = LocalTextStyle.current,
      ) {
          // TL:DR: profile before you change any line of code in this method
          //
          // The call to LocalContentAlpha.current looks like it can be avoided by only calling it in the
          // last else block but, in 1.5, this causes a control flow group to be created because it would
          // be a conditional call to a composable function. The call is currently made unconditionally
          // since the call to LocalContentAlpha.current does not create a group (it is a read-only
          // composable) and looking up the value in the composition locals map is currently faster than
          // creating a group to avoid it.
          //
          // Similar notes regarding lambda allocations. It appears there's a path to optimize for
  - id: live-androidx-material-material-material-text-lines-136-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 136
    endLine: 170
    sha256: fdcbc4c60f28b0f7e319eac22f74c56766dbe34fd09c2c7397e16df3710c8027
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          // zero-allocations in the style-provided color route, but this either introduces a group or a
          // box depending on how it's coded. It's also possible that allocating a final ColorProducer
          // subclass with no capture may be a successful optimization, but it appeared slower in initial
          // profiling.
          //
          // If changing ANY LINE OF CODE, please confirm that it's faster or the same speed using
          // profilers and benchmarks.
          val localContentColor = LocalContentColor.current
          val localContentAlpha = LocalContentAlpha.current
          val overrideColorOrUnspecified: Color =
              if (color.isSpecified) {
                  color
              } else if (style.color.isSpecified) {
                  style.color
              } else {
                  localContentColor.copy(localContentAlpha)
              }

          BasicText(
              text = text,
              modifier = modifier,
              style =
                  style.merge(
                      fontSize = fontSize,
                      fontWeight = fontWeight,
                      textAlign = textAlign ?: TextAlign.Unspecified,
                      lineHeight = lineHeight,
                      fontFamily = fontFamily,
                      textDecoration = textDecoration,
                      fontStyle = fontStyle,
                      letterSpacing = letterSpacing,
                  ),
              onTextLayout = onTextLayout,
              overflow = overflow,
              softWrap = softWrap,
  - id: live-androidx-material-material-material-text-lines-171-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 171
    endLine: 205
    sha256: 3a47ff542e6bbc0853d8b2107bada3a69bd7435bf494a94737dbfa686befb7b4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              maxLines = maxLines,
              minLines = minLines,
              color = { overrideColorOrUnspecified },
          )
      }

      @Deprecated(
          "Maintained for binary compatibility. Use version with minLines instead",
          level = DeprecationLevel.HIDDEN,
      )
      @Composable
      public fun Text(
          text: String,
          modifier: Modifier = Modifier,
          color: Color = Color.Unspecified,
          fontSize: TextUnit = TextUnit.Unspecified,
          fontStyle: FontStyle? = null,
          fontWeight: FontWeight? = null,
          fontFamily: FontFamily? = null,
          letterSpacing: TextUnit = TextUnit.Unspecified,
          textDecoration: TextDecoration? = null,
          textAlign: TextAlign? = null,
          lineHeight: TextUnit = TextUnit.Unspecified,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          onTextLayout: (TextLayoutResult) -> Unit = {},
          style: TextStyle = LocalTextStyle.current,
      ) {
          Text(
              text,
              modifier,
              color,
              fontSize,
              fontStyle,
  - id: live-androidx-material-material-material-text-lines-206-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 206
    endLine: 240
    sha256: e1c6be3cae01a5d3cf341ce2fd613ccf2765fa69fea9e8326bcd8acbdc9c452d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              fontWeight,
              fontFamily,
              letterSpacing,
              textDecoration,
              textAlign,
              lineHeight,
              overflow,
              softWrap,
              maxLines,
              1,
              onTextLayout,
              style,
          )
      }

      /**
       * High level element that displays text and provides semantics / accessibility information.
       *
       * The default [style] uses the [LocalTextStyle] provided by the [MaterialTheme] / components. If
       * you are setting your own style, you may want to consider first retrieving [LocalTextStyle], and
       * using [TextStyle.copy] to keep any theme defined attributes, only modifying the specific
       * attributes you want to override.
       *
       * For ease of use, commonly used parameters from [TextStyle] are also present here. The order of
       * precedence is as follows:
       * - If a parameter is explicitly set here (i.e, it is _not_ `null` or [TextUnit.Unspecified]), then
       *   this parameter will always be used.
       * - If a parameter is _not_ set, (`null` or [TextUnit.Unspecified]), then the corresponding value
       *   from [style] will be used instead.
       *
       * Additionally, for [color], if [color] is not set, and [style] does not have a color, then
       * [LocalContentColor] will be used with an alpha of [LocalContentAlpha]- this allows this [Text] or
       * element containing this [Text] to adapt to different background colors and still maintain
       * contrast and accessibility.
       *
  - id: live-androidx-material-material-material-text-lines-241-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 241
    endLine: 270
    sha256: 6f03085eb414b4b500690cc410ce85d5107809cc727209a974f1ea64cf87a3a6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * See an example of displaying text with links where links apply the styling from the theme:
       *
       * @sample androidx.compose.material.samples.TextWithLinks
       * @param text The text to be displayed.
       * @param modifier [Modifier] to apply to this layout node.
       * @param color [Color] to apply to the text. If [Color.Unspecified], and [style] has no color set,
       *   this will be [LocalContentColor].
       * @param fontSize The size of glyphs to use when painting the text. See [TextStyle.fontSize].
       * @param fontStyle The typeface variant to use when drawing the letters (e.g., italic). See
       *   [TextStyle.fontStyle].
       * @param fontWeight The typeface thickness to use when painting the text (e.g., [FontWeight.Bold]).
       * @param fontFamily The font family to be used when rendering the text. See [TextStyle.fontFamily].
       * @param letterSpacing The amount of space to add between each letter. See
       *   [TextStyle.letterSpacing].
       * @param textDecoration The decorations to paint on the text (e.g., an underline). See
       *   [TextStyle.textDecoration].
       * @param textAlign The alignment of the text within the lines of the paragraph. See
       *   [TextStyle.textAlign].
       * @param lineHeight Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM. See
       *   [TextStyle.lineHeight].
       * @param overflow How visual overflow should be handled.
       * @param softWrap Whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow].
       * @param maxLines An optional maximum number of lines for the text to span, wrapping if necessary.
       *   If the text exceeds the given number of lines, it will be truncated according to [overflow] and
       *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
       * @param minLines The minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines].
       * @param inlineContent A map store composables that replaces certain ranges of the text. It's used
  - id: live-androidx-material-material-material-text-lines-271-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 271
    endLine: 305
    sha256: fc01d3b079bb4d46b32780cb30750f9ee668b9773fdce6d365153f3abb77732e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   to insert composables into text layout. Check [InlineTextContent] for more information.
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
       *   functionality to the text. For example, to draw selection around the text.
       * @param style Style configuration for the text such as color, font, line height etc.
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.Text. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun Text(
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          color: Color = Color.Unspecified,
          fontSize: TextUnit = TextUnit.Unspecified,
          fontStyle: FontStyle? = null,
          fontWeight: FontWeight? = null,
          fontFamily: FontFamily? = null,
          letterSpacing: TextUnit = TextUnit.Unspecified,
          textDecoration: TextDecoration? = null,
          textAlign: TextAlign? = null,
          lineHeight: TextUnit = TextUnit.Unspecified,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          onTextLayout: (TextLayoutResult) -> Unit = {},
          style: TextStyle = LocalTextStyle.current,
      ) {
  - id: live-androidx-material-material-material-text-lines-306-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 306
    endLine: 340
    sha256: fe471d4f061e08663efb0466df44f69916e8141db497ea36ea233897c7d10a02
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          // TL:DR: profile before you change any line of code in this method
          //
          // The call to LocalContentAlpha.current looks like it can be avoided by only calling it in the
          // last else block but, in 1.5, this causes a control flow group to be created because it would
          // be a conditional call to a composable function. The call is currently made unconditionally
          // since the call to LocalContentAlpha.current does not create a group (it is a read-only
          // composable) and looking up the value in the composition locals map is currently faster than
          // creating a group to avoid it.
          //
          // Similar notes regarding lambda allocations. It appears there's a path to optimize for
          // zero-allocations in the style-provided color route, but this either introduces a group or a
          // box depending on how it's coded. It's also possible that allocating a final ColorProducer
          // subclass with no capture may be a successful optimization, but it appeared slower in initial
          // profiling.
          //
          // If changing ANY LINE OF CODE, please confirm that it's faster or the same speed using
          // profilers and benchmarks.
          val localContentColor = LocalContentColor.current
          val localContentAlpha = LocalContentAlpha.current
          val overrideColorOrUnspecified =
              if (color.isSpecified) {
                  color
              } else if (style.color.isSpecified) {
                  style.color
              } else {
                  localContentColor.copy(localContentAlpha)
              }

          val linkStyles = rememberTextLinkStyles()
          val textWithMaterialLinkStyles =
              remember(text, linkStyles) { createTextWithLinkStyles(text, linkStyles) }

          BasicText(
              text = textWithMaterialLinkStyles,
              modifier = modifier,
  - id: live-androidx-material-material-material-text-lines-341-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 341
    endLine: 375
    sha256: 4f34a24b77f8e05849ccc656cf3c2911dd9ff6a39dbe3db9b70adc02e25e5c0a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              style =
                  style.merge(
                      fontSize = fontSize,
                      fontWeight = fontWeight,
                      textAlign = textAlign ?: TextAlign.Unspecified,
                      lineHeight = lineHeight,
                      fontFamily = fontFamily,
                      textDecoration = textDecoration,
                      fontStyle = fontStyle,
                      letterSpacing = letterSpacing,
                  ),
              onTextLayout = onTextLayout,
              overflow = overflow,
              softWrap = softWrap,
              maxLines = maxLines,
              minLines = minLines,
              inlineContent = inlineContent,
              color = { overrideColorOrUnspecified },
          )
      }

      @Deprecated(
          "Maintained for binary compatibility. Use version with minLines instead",
          level = DeprecationLevel.HIDDEN,
      )
      @Composable
      public fun Text(
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          color: Color = Color.Unspecified,
          fontSize: TextUnit = TextUnit.Unspecified,
          fontStyle: FontStyle? = null,
          fontWeight: FontWeight? = null,
          fontFamily: FontFamily? = null,
          letterSpacing: TextUnit = TextUnit.Unspecified,
  - id: live-androidx-material-material-material-text-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 36
    endLine: 70
    sha256: e397a4a93637542dd89e5a8bbf59523585e2a07974f38b13ffdae68e86ec95ee
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.text.TextLayoutResult
      import androidx.compose.ui.text.TextLinkStyles
      import androidx.compose.ui.text.TextStyle
      import androidx.compose.ui.text.font.FontFamily
      import androidx.compose.ui.text.font.FontStyle
      import androidx.compose.ui.text.font.FontWeight
      import androidx.compose.ui.text.style.TextAlign
      import androidx.compose.ui.text.style.TextDecoration
      import androidx.compose.ui.text.style.TextOverflow
      import androidx.compose.ui.unit.TextUnit

      /**
       * High level element that displays text and provides semantics / accessibility information.
       *
       * The default [style] uses the [LocalTextStyle] provided by the [MaterialTheme] / components. If
       * you are setting your own style, you may want to consider first retrieving [LocalTextStyle], and
       * using [TextStyle.copy] to keep any theme defined attributes, only modifying the specific
       * attributes you want to override.
       *
       * For ease of use, commonly used parameters from [TextStyle] are also present here. The order of
       * precedence is as follows:
       * - If a parameter is explicitly set here (i.e, it is _not_ `null` or [TextUnit.Unspecified]), then
       *   this parameter will always be used.
       * - If a parameter is _not_ set, (`null` or [TextUnit.Unspecified]), then the corresponding value
       *   from [style] will be used instead.
       *
       * Additionally, for [color], if [color] is not set, and [style] does not have a color, then
       * [LocalContentColor] will be used with an alpha of [LocalContentAlpha]- this allows this [Text] or
       * element containing this [Text] to adapt to different background colors and still maintain
       * contrast and accessibility.
       *
       * @param text The text to be displayed.
       * @param modifier [Modifier] to apply to this layout node.
       * @param color [Color] to apply to the text. If [Color.Unspecified], and [style] has no color set,
       *   this will be [LocalContentColor].
  - id: live-androidx-material-material-material-text-lines-376-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 376
    endLine: 410
    sha256: 54a42729ac165bbe5e51193c6ab9e696808ade7ca69360b5d2ee292ee544dadf
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          textDecoration: TextDecoration? = null,
          textAlign: TextAlign? = null,
          lineHeight: TextUnit = TextUnit.Unspecified,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          onTextLayout: (TextLayoutResult) -> Unit = {},
          style: TextStyle = LocalTextStyle.current,
      ) {
          Text(
              text,
              modifier,
              color,
              fontSize,
              fontStyle,
              fontWeight,
              fontFamily,
              letterSpacing,
              textDecoration,
              textAlign,
              lineHeight,
              overflow,
              softWrap,
              maxLines,
              1,
              inlineContent,
              onTextLayout,
              style,
          )
      }

      /**
       * `CompositionLocal` containing the preferred [TextStyle] that will be used by [Text] components by
       * default. To set the value for this `CompositionLocal`, see [ProvideTextStyle] which will merge
  - id: live-androidx-material-material-material-text-lines-411-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 411
    endLine: 445
    sha256: b3dfb02434554802dceac6b5e8db0da7a4d7cf91943ed4a4500e469011717643
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
       * any missing [TextStyle] properties with the existing [TextStyle] set in this `CompositionLocal`.
       *
       * @see ProvideTextStyle
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.LocalTextStyle. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      public val LocalTextStyle: androidx.compose.runtime.ProvidableCompositionLocal<TextStyle> =
          compositionLocalOf(structuralEqualityPolicy()) { DefaultTextStyle }

      // TODO: b/156598010 remove this and replace with fold definition on the backing CompositionLocal
      /**
       * This function is used to set the current value of [LocalTextStyle], merging the given style with
       * the current style values for any missing attributes. Any [Text] components included in this
       * component's [content] will be styled with this style unless styled explicitly.
       *
       * @see LocalTextStyle
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.ProvideTextStyle. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun ProvideTextStyle(value: TextStyle, content: @Composable () -> Unit) {
          val mergedStyle = LocalTextStyle.current.merge(value)
          CompositionLocalProvider(LocalTextStyle provides mergedStyle, content = content)
      }
  - id: live-androidx-material-material-material-text-lines-446-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 1808193f1efccc5ac3cb81019749770a45d19474
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 446
    endLine: 470
    sha256: 7993f41bed8f9248b6398f6bfd6635535a93cf159dac61ef9063fa31306f0764
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      @Suppress("UNCHECKED_CAST")
      private fun createTextWithLinkStyles(
          text: AnnotatedString,
          linkStyles: TextLinkStyles,
      ): AnnotatedString = text.mapAnnotations { range ->
          val link = range.item
          when {
              link is LinkAnnotation.Url && link.styles == null ->
                  (range as Range<LinkAnnotation.Url>).copy(link.copy(styles = linkStyles))
              link is LinkAnnotation.Clickable && link.styles == null ->
                  (range as Range<LinkAnnotation.Clickable>).copy(link.copy(styles = linkStyles))
              else -> range
          }
      }

      @Composable
      private fun rememberTextLinkStyles(): TextLinkStyles {
          val primaryColor = MaterialTheme.colors.primary
          return remember(primaryColor) {
              TextLinkStyles(
                  style = SpanStyle(color = primaryColor, textDecoration = TextDecoration.Underline)
              )
          }
      }
  - id: live-androidx-material-material-material-text-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 71
    endLine: 100
    sha256: 2839475168df94ca590d18657dda7364f46f393a1fa0226cdfdf6f853269d19c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param fontSize The size of glyphs to use when painting the text. See [TextStyle.fontSize].
       * @param fontStyle The typeface variant to use when drawing the letters (e.g., italic). See
       *   [TextStyle.fontStyle].
       * @param fontWeight The typeface thickness to use when painting the text (e.g., [FontWeight.Bold]).
       * @param fontFamily The font family to be used when rendering the text. See [TextStyle.fontFamily].
       * @param letterSpacing The amount of space to add between each letter. See
       *   [TextStyle.letterSpacing].
       * @param textDecoration The decorations to paint on the text (e.g., an underline). See
       *   [TextStyle.textDecoration].
       * @param textAlign The alignment of the text within the lines of the paragraph. See
       *   [TextStyle.textAlign].
       * @param lineHeight Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM. See
       *   [TextStyle.lineHeight].
       * @param overflow How visual overflow should be handled.
       * @param softWrap Whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow].
       * @param maxLines An optional maximum number of lines for the text to span, wrapping if necessary.
       *   If the text exceeds the given number of lines, it will be truncated according to [overflow] and
       *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
       * @param minLines The minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines].
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
       *   functionality to the text. For example, to draw selection around the text.
       * @param style Style configuration for the text such as color, font, line height etc.
       */
      @Deprecated(
          message =
compose:
  id: live-androidx-material-material-material-text
  artifact: androidx.compose.material:material
  fqn: androidx.compose.material
  sections:
    - id: live-androidx-material-material-material-text-lines-1
      title: androidx.compose.material Text.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-1-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-101
      title: androidx.compose.material Text.kt source (lines 101–135)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-101-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-136
      title: androidx.compose.material Text.kt source (lines 136–170)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-136-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-171
      title: androidx.compose.material Text.kt source (lines 171–205)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-171-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-206
      title: androidx.compose.material Text.kt source (lines 206–240)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-206-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-241
      title: androidx.compose.material Text.kt source (lines 241–270)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-241-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-271
      title: androidx.compose.material Text.kt source (lines 271–305)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-271-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-306
      title: androidx.compose.material Text.kt source (lines 306–340)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-306-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-341
      title: androidx.compose.material Text.kt source (lines 341–375)
      aliases:
        - androidx.compose.material.Text
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-341-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-36
      title: androidx.compose.material Text.kt source (lines 36–70)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-36-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-376
      title: androidx.compose.material Text.kt source (lines 376–410)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
        - androidx.compose.material.ProvideTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-376-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-411
      title: androidx.compose.material Text.kt source (lines 411–445)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
        - androidx.compose.material.ProvideTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-411-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-446
      title: androidx.compose.material Text.kt source (lines 446–470)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-446-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-71
      title: androidx.compose.material Text.kt source (lines 71–100)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-71-source
      relatedIds: []
---

# androidx.compose.material Text.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt

## androidx.compose.material Text.kt source (lines 1–35)

/*
 * Copyright 2020 The Android Open Source Project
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

@file:Suppress("DEPRECATION")

package androidx.compose.material

import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.text.InlineTextContent
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.structuralEqualityPolicy
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.isSpecified
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.AnnotatedString.Range
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.Paragraph
import androidx.compose.ui.text.SpanStyle

Sources: [live-androidx-material-material-material-text-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 101–135)

        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.Text. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun Text(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontStyle: FontStyle? = null,
    fontWeight: FontWeight? = null,
    fontFamily: FontFamily? = null,
    letterSpacing: TextUnit = TextUnit.Unspecified,
    textDecoration: TextDecoration? = null,
    textAlign: TextAlign? = null,
    lineHeight: TextUnit = TextUnit.Unspecified,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    style: TextStyle = LocalTextStyle.current,
) {
    // TL:DR: profile before you change any line of code in this method
    //
    // The call to LocalContentAlpha.current looks like it can be avoided by only calling it in the
    // last else block but, in 1.5, this causes a control flow group to be created because it would
    // be a conditional call to a composable function. The call is currently made unconditionally
    // since the call to LocalContentAlpha.current does not create a group (it is a read-only
    // composable) and looking up the value in the composition locals map is currently faster than
    // creating a group to avoid it.
    //
    // Similar notes regarding lambda allocations. It appears there's a path to optimize for

Sources: [live-androidx-material-material-material-text-lines-101-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 136–170)

    // zero-allocations in the style-provided color route, but this either introduces a group or a
    // box depending on how it's coded. It's also possible that allocating a final ColorProducer
    // subclass with no capture may be a successful optimization, but it appeared slower in initial
    // profiling.
    //
    // If changing ANY LINE OF CODE, please confirm that it's faster or the same speed using
    // profilers and benchmarks.
    val localContentColor = LocalContentColor.current
    val localContentAlpha = LocalContentAlpha.current
    val overrideColorOrUnspecified: Color =
        if (color.isSpecified) {
            color
        } else if (style.color.isSpecified) {
            style.color
        } else {
            localContentColor.copy(localContentAlpha)
        }

    BasicText(
        text = text,
        modifier = modifier,
        style =
            style.merge(
                fontSize = fontSize,
                fontWeight = fontWeight,
                textAlign = textAlign ?: TextAlign.Unspecified,
                lineHeight = lineHeight,
                fontFamily = fontFamily,
                textDecoration = textDecoration,
                fontStyle = fontStyle,
                letterSpacing = letterSpacing,
            ),
        onTextLayout = onTextLayout,
        overflow = overflow,
        softWrap = softWrap,

Sources: [live-androidx-material-material-material-text-lines-136-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 171–205)

        maxLines = maxLines,
        minLines = minLines,
        color = { overrideColorOrUnspecified },
    )
}

@Deprecated(
    "Maintained for binary compatibility. Use version with minLines instead",
    level = DeprecationLevel.HIDDEN,
)
@Composable
public fun Text(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontStyle: FontStyle? = null,
    fontWeight: FontWeight? = null,
    fontFamily: FontFamily? = null,
    letterSpacing: TextUnit = TextUnit.Unspecified,
    textDecoration: TextDecoration? = null,
    textAlign: TextAlign? = null,
    lineHeight: TextUnit = TextUnit.Unspecified,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    onTextLayout: (TextLayoutResult) -> Unit = {},
    style: TextStyle = LocalTextStyle.current,
) {
    Text(
        text,
        modifier,
        color,
        fontSize,
        fontStyle,

Sources: [live-androidx-material-material-material-text-lines-171-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 206–240)

        fontWeight,
        fontFamily,
        letterSpacing,
        textDecoration,
        textAlign,
        lineHeight,
        overflow,
        softWrap,
        maxLines,
        1,
        onTextLayout,
        style,
    )
}

/**
 * High level element that displays text and provides semantics / accessibility information.
 *
 * The default [style] uses the [LocalTextStyle] provided by the [MaterialTheme] / components. If
 * you are setting your own style, you may want to consider first retrieving [LocalTextStyle], and
 * using [TextStyle.copy] to keep any theme defined attributes, only modifying the specific
 * attributes you want to override.
 *
 * For ease of use, commonly used parameters from [TextStyle] are also present here. The order of
 * precedence is as follows:
 * - If a parameter is explicitly set here (i.e, it is _not_ `null` or [TextUnit.Unspecified]), then
 *   this parameter will always be used.
 * - If a parameter is _not_ set, (`null` or [TextUnit.Unspecified]), then the corresponding value
 *   from [style] will be used instead.
 *
 * Additionally, for [color], if [color] is not set, and [style] does not have a color, then
 * [LocalContentColor] will be used with an alpha of [LocalContentAlpha]- this allows this [Text] or
 * element containing this [Text] to adapt to different background colors and still maintain
 * contrast and accessibility.
 *

Sources: [live-androidx-material-material-material-text-lines-206-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 241–270)

 * See an example of displaying text with links where links apply the styling from the theme:
 *
 * @sample androidx.compose.material.samples.TextWithLinks
 * @param text The text to be displayed.
 * @param modifier [Modifier] to apply to this layout node.
 * @param color [Color] to apply to the text. If [Color.Unspecified], and [style] has no color set,
 *   this will be [LocalContentColor].
 * @param fontSize The size of glyphs to use when painting the text. See [TextStyle.fontSize].
 * @param fontStyle The typeface variant to use when drawing the letters (e.g., italic). See
 *   [TextStyle.fontStyle].
 * @param fontWeight The typeface thickness to use when painting the text (e.g., [FontWeight.Bold]).
 * @param fontFamily The font family to be used when rendering the text. See [TextStyle.fontFamily].
 * @param letterSpacing The amount of space to add between each letter. See
 *   [TextStyle.letterSpacing].
 * @param textDecoration The decorations to paint on the text (e.g., an underline). See
 *   [TextStyle.textDecoration].
 * @param textAlign The alignment of the text within the lines of the paragraph. See
 *   [TextStyle.textAlign].
 * @param lineHeight Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM. See
 *   [TextStyle.lineHeight].
 * @param overflow How visual overflow should be handled.
 * @param softWrap Whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow].
 * @param maxLines An optional maximum number of lines for the text to span, wrapping if necessary.
 *   If the text exceeds the given number of lines, it will be truncated according to [overflow] and
 *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
 * @param minLines The minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines].
 * @param inlineContent A map store composables that replaces certain ranges of the text. It's used

Sources: [live-androidx-material-material-material-text-lines-241-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 271–305)

 *   to insert composables into text layout. Check [InlineTextContent] for more information.
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A
 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or
 *   functionality to the text. For example, to draw selection around the text.
 * @param style Style configuration for the text such as color, font, line height etc.
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.Text. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun Text(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontStyle: FontStyle? = null,
    fontWeight: FontWeight? = null,
    fontFamily: FontFamily? = null,
    letterSpacing: TextUnit = TextUnit.Unspecified,
    textDecoration: TextDecoration? = null,
    textAlign: TextAlign? = null,
    lineHeight: TextUnit = TextUnit.Unspecified,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    onTextLayout: (TextLayoutResult) -> Unit = {},
    style: TextStyle = LocalTextStyle.current,
) {

Sources: [live-androidx-material-material-material-text-lines-271-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 306–340)

    // TL:DR: profile before you change any line of code in this method
    //
    // The call to LocalContentAlpha.current looks like it can be avoided by only calling it in the
    // last else block but, in 1.5, this causes a control flow group to be created because it would
    // be a conditional call to a composable function. The call is currently made unconditionally
    // since the call to LocalContentAlpha.current does not create a group (it is a read-only
    // composable) and looking up the value in the composition locals map is currently faster than
    // creating a group to avoid it.
    //
    // Similar notes regarding lambda allocations. It appears there's a path to optimize for
    // zero-allocations in the style-provided color route, but this either introduces a group or a
    // box depending on how it's coded. It's also possible that allocating a final ColorProducer
    // subclass with no capture may be a successful optimization, but it appeared slower in initial
    // profiling.
    //
    // If changing ANY LINE OF CODE, please confirm that it's faster or the same speed using
    // profilers and benchmarks.
    val localContentColor = LocalContentColor.current
    val localContentAlpha = LocalContentAlpha.current
    val overrideColorOrUnspecified =
        if (color.isSpecified) {
            color
        } else if (style.color.isSpecified) {
            style.color
        } else {
            localContentColor.copy(localContentAlpha)
        }

    val linkStyles = rememberTextLinkStyles()
    val textWithMaterialLinkStyles =
        remember(text, linkStyles) { createTextWithLinkStyles(text, linkStyles) }

    BasicText(
        text = textWithMaterialLinkStyles,
        modifier = modifier,

Sources: [live-androidx-material-material-material-text-lines-306-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 341–375)

        style =
            style.merge(
                fontSize = fontSize,
                fontWeight = fontWeight,
                textAlign = textAlign ?: TextAlign.Unspecified,
                lineHeight = lineHeight,
                fontFamily = fontFamily,
                textDecoration = textDecoration,
                fontStyle = fontStyle,
                letterSpacing = letterSpacing,
            ),
        onTextLayout = onTextLayout,
        overflow = overflow,
        softWrap = softWrap,
        maxLines = maxLines,
        minLines = minLines,
        inlineContent = inlineContent,
        color = { overrideColorOrUnspecified },
    )
}

@Deprecated(
    "Maintained for binary compatibility. Use version with minLines instead",
    level = DeprecationLevel.HIDDEN,
)
@Composable
public fun Text(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontStyle: FontStyle? = null,
    fontWeight: FontWeight? = null,
    fontFamily: FontFamily? = null,
    letterSpacing: TextUnit = TextUnit.Unspecified,

Sources: [live-androidx-material-material-material-text-lines-341-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 36–70)

import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextLinkStyles
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.TextUnit

/**
 * High level element that displays text and provides semantics / accessibility information.
 *
 * The default [style] uses the [LocalTextStyle] provided by the [MaterialTheme] / components. If
 * you are setting your own style, you may want to consider first retrieving [LocalTextStyle], and
 * using [TextStyle.copy] to keep any theme defined attributes, only modifying the specific
 * attributes you want to override.
 *
 * For ease of use, commonly used parameters from [TextStyle] are also present here. The order of
 * precedence is as follows:
 * - If a parameter is explicitly set here (i.e, it is _not_ `null` or [TextUnit.Unspecified]), then
 *   this parameter will always be used.
 * - If a parameter is _not_ set, (`null` or [TextUnit.Unspecified]), then the corresponding value
 *   from [style] will be used instead.
 *
 * Additionally, for [color], if [color] is not set, and [style] does not have a color, then
 * [LocalContentColor] will be used with an alpha of [LocalContentAlpha]- this allows this [Text] or
 * element containing this [Text] to adapt to different background colors and still maintain
 * contrast and accessibility.
 *
 * @param text The text to be displayed.
 * @param modifier [Modifier] to apply to this layout node.
 * @param color [Color] to apply to the text. If [Color.Unspecified], and [style] has no color set,
 *   this will be [LocalContentColor].

Sources: [live-androidx-material-material-material-text-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 376–410)

    textDecoration: TextDecoration? = null,
    textAlign: TextAlign? = null,
    lineHeight: TextUnit = TextUnit.Unspecified,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    onTextLayout: (TextLayoutResult) -> Unit = {},
    style: TextStyle = LocalTextStyle.current,
) {
    Text(
        text,
        modifier,
        color,
        fontSize,
        fontStyle,
        fontWeight,
        fontFamily,
        letterSpacing,
        textDecoration,
        textAlign,
        lineHeight,
        overflow,
        softWrap,
        maxLines,
        1,
        inlineContent,
        onTextLayout,
        style,
    )
}

/**
 * `CompositionLocal` containing the preferred [TextStyle] that will be used by [Text] components by
 * default. To set the value for this `CompositionLocal`, see [ProvideTextStyle] which will merge

Sources: [live-androidx-material-material-material-text-lines-376-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 411–445)

 * any missing [TextStyle] properties with the existing [TextStyle] set in this `CompositionLocal`.
 *
 * @see ProvideTextStyle
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.LocalTextStyle. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
public val LocalTextStyle: androidx.compose.runtime.ProvidableCompositionLocal<TextStyle> =
    compositionLocalOf(structuralEqualityPolicy()) { DefaultTextStyle }

// TODO: b/156598010 remove this and replace with fold definition on the backing CompositionLocal
/**
 * This function is used to set the current value of [LocalTextStyle], merging the given style with
 * the current style values for any missing attributes. Any [Text] components included in this
 * component's [content] will be styled with this style unless styled explicitly.
 *
 * @see LocalTextStyle
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.ProvideTextStyle. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun ProvideTextStyle(value: TextStyle, content: @Composable () -> Unit) {
    val mergedStyle = LocalTextStyle.current.merge(value)
    CompositionLocalProvider(LocalTextStyle provides mergedStyle, content = content)
}


Sources: [live-androidx-material-material-material-text-lines-411-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 446–470)

@Suppress("UNCHECKED_CAST")
private fun createTextWithLinkStyles(
    text: AnnotatedString,
    linkStyles: TextLinkStyles,
): AnnotatedString = text.mapAnnotations { range ->
    val link = range.item
    when {
        link is LinkAnnotation.Url && link.styles == null ->
            (range as Range<LinkAnnotation.Url>).copy(link.copy(styles = linkStyles))
        link is LinkAnnotation.Clickable && link.styles == null ->
            (range as Range<LinkAnnotation.Clickable>).copy(link.copy(styles = linkStyles))
        else -> range
    }
}

@Composable
private fun rememberTextLinkStyles(): TextLinkStyles {
    val primaryColor = MaterialTheme.colors.primary
    return remember(primaryColor) {
        TextLinkStyles(
            style = SpanStyle(color = primaryColor, textDecoration = TextDecoration.Underline)
        )
    }
}


Sources: [live-androidx-material-material-material-text-lines-446-source](https://android.googlesource.com/platform/frameworks/support/+/1808193f1efccc5ac3cb81019749770a45d19474/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 71–100)

 * @param fontSize The size of glyphs to use when painting the text. See [TextStyle.fontSize].
 * @param fontStyle The typeface variant to use when drawing the letters (e.g., italic). See
 *   [TextStyle.fontStyle].
 * @param fontWeight The typeface thickness to use when painting the text (e.g., [FontWeight.Bold]).
 * @param fontFamily The font family to be used when rendering the text. See [TextStyle.fontFamily].
 * @param letterSpacing The amount of space to add between each letter. See
 *   [TextStyle.letterSpacing].
 * @param textDecoration The decorations to paint on the text (e.g., an underline). See
 *   [TextStyle.textDecoration].
 * @param textAlign The alignment of the text within the lines of the paragraph. See
 *   [TextStyle.textAlign].
 * @param lineHeight Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM. See
 *   [TextStyle.lineHeight].
 * @param overflow How visual overflow should be handled.
 * @param softWrap Whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow].
 * @param maxLines An optional maximum number of lines for the text to span, wrapping if necessary.
 *   If the text exceeds the given number of lines, it will be truncated according to [overflow] and
 *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
 * @param minLines The minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines].
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A
 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or
 *   functionality to the text. For example, to draw selection around the text.
 * @param style Style configuration for the text such as color, font, line height etc.
 */
@Deprecated(
    message =

Sources: [live-androidx-material-material-material-text-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)
