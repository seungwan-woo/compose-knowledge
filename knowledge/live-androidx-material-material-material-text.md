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
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 101
    endLine: 135
    sha256: b3949eaacb0b077300e15dd8c8a12b63d41b3937cf26b7a799720c8cc75906b0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.Text. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression =
                      "Text(text = text, modifier = modifier, color = color, fontSize = fontSize, fontStyle = fontStyle, fontWeight = fontWeight, fontFamily = fontFamily, letterSpacing = letterSpacing, textDecoration = textDecoration, textAlign = textAlign, lineHeight = lineHeight, overflow = overflow, softWrap = softWrap, maxLines = maxLines, minLines = minLines, onTextLayout = onTextLayout, style = style)",
                  imports = ["androidx.compose.material3.Text"],
              ),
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
  - id: live-androidx-material-material-material-text-lines-136-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 136
    endLine: 170
    sha256: a80ad6299df1ebd1775506c5e2d178c72c6038955378b772c5350e2e7bc97d8f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-171-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 171
    endLine: 205
    sha256: d86e9955d9b1de194836264728895cad0e19b6915ba2bdbb1be10bc256e493ca
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      fontStyle = fontStyle,
                      letterSpacing = letterSpacing,
                  ),
              onTextLayout = onTextLayout,
              overflow = overflow,
              softWrap = softWrap,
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
  - id: live-androidx-material-material-material-text-lines-206-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 206
    endLine: 240
    sha256: ed92a2b87cbb7e5a0196a0f8436094540621dd10a3bd0df5c826484ae4fc4f37
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-241-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 241
    endLine: 272
    sha256: dd7736337d076b6eaa80175f5df01e004aaa6361cb3ceeb810502566bb0ee753
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * Additionally, for [color], if [color] is not set, and [style] does not have a color, then
       * [LocalContentColor] will be used with an alpha of [LocalContentAlpha]- this allows this [Text] or
       * element containing this [Text] to adapt to different background colors and still maintain
       * contrast and accessibility.
       *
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
  - id: live-androidx-material-material-material-text-lines-273-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 273
    endLine: 307
    sha256: 18534539835a2dafb357c552759d02eb4a0730c9a1d53fc6a2d18a26200aa62a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
       * @param minLines The minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines].
       * @param inlineContent A map store composables that replaces certain ranges of the text. It's used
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
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression =
                      "Text(text = text, modifier = modifier, color = color, fontSize = fontSize, fontStyle = fontStyle, fontWeight = fontWeight, fontFamily = fontFamily, letterSpacing = letterSpacing, textDecoration = textDecoration, textAlign = textAlign, lineHeight = lineHeight, overflow = overflow, softWrap = softWrap, maxLines = maxLines, minLines = minLines, inlineContent = inlineContent, onTextLayout = onTextLayout, style = style)",
                  imports = ["androidx.compose.material3.Text"],
              ),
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
  - id: live-androidx-material-material-material-text-lines-308-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 308
    endLine: 342
    sha256: 0ff2281358b1bfd013f386e7225c4f0c6c8aac24de9558f8648828e9040c1450
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-343-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 343
    endLine: 377
    sha256: a4295c8cbefb0b5b446cc59ecec83cd5074e1e8157c6ff309f4ecd99cf9cb95b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  localContentColor.copy(localContentAlpha)
              }

          val linkStyles = rememberTextLinkStyles()
          val textWithMaterialLinkStyles =
              remember(text, linkStyles) { createTextWithLinkStyles(text, linkStyles) }

          BasicText(
              text = textWithMaterialLinkStyles,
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
  - id: live-androidx-material-material-material-text-lines-378-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 378
    endLine: 412
    sha256: 33c9b73bf483c33c5ebf05f041a08bb3c4e00de84f43388148b2ce36cc2c17ab
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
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
  - id: live-androidx-material-material-material-text-lines-413-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 413
    endLine: 447
    sha256: caa0267d3c6519536f9475ac25d54979198ce67675d90a2d22f8e0531c008913
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              1,
              inlineContent,
              onTextLayout,
              style,
          )
      }

      /**
       * CompositionLocal containing the preferred [TextStyle] that will be used by [Text] components by
       * default. To set the value for this CompositionLocal, see [ProvideTextStyle] which will merge any
       * missing [TextStyle] properties with the existing [TextStyle] set in this CompositionLocal.
       *
       * @see ProvideTextStyle
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.LocalTextStyle. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression = "LocalTextStyle",
                  imports = ["androidx.compose.material3.LocalTextStyle"],
              ),
      )
      public val LocalTextStyle: androidx.compose.runtime.ProvidableCompositionLocal<TextStyle> =
          compositionLocalOf(structuralEqualityPolicy()) { DefaultTextStyle }

      // TODO: b/156598010 remove this and replace with fold definition on the backing CompositionLocal
      /**
       * This function is used to set the current value of [LocalTextStyle], merging the given style with
       * the current style values for any missing attributes. Any [Text] components included in this
       * component's [content] will be styled with this style unless styled explicitly.
       *
  - id: live-androidx-material-material-material-text-lines-448-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 448
    endLine: 482
    sha256: c8de7a490fefe066aacde6fe8f90fdd86b5bf3fef69f50c17db69ffa45e23f2f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
       * @see LocalTextStyle
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.ProvideTextStyle. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression = "ProvideTextStyle(value = value, content = content)",
                  imports = ["androidx.compose.material3.ProvideTextStyle"],
              ),
      )
      @Composable
      public fun ProvideTextStyle(value: TextStyle, content: @Composable () -> Unit) {
          val mergedStyle = LocalTextStyle.current.merge(value)
          CompositionLocalProvider(LocalTextStyle provides mergedStyle, content = content)
      }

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
  - id: live-androidx-material-material-material-text-lines-483-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 483
    endLine: 492
    sha256: 4b2d7ce697cdb41c6669d11c6f5be5a94a4b26f1f305e56910938cec3e931a96
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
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
      title: androidx.compose.material Text.kt source (lines 241–272)
      aliases:
        - androidx.compose.material.Text
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-241-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-273
      title: androidx.compose.material Text.kt source (lines 273–307)
      aliases:
        - androidx.compose.material.Text
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-273-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-308
      title: androidx.compose.material Text.kt source (lines 308–342)
      aliases:
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-308-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-343
      title: androidx.compose.material Text.kt source (lines 343–377)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-343-source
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
    - id: live-androidx-material-material-material-text-lines-378
      title: androidx.compose.material Text.kt source (lines 378–412)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-378-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-413
      title: androidx.compose.material Text.kt source (lines 413–447)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
        - androidx.compose.material.ProvideTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-413-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-448
      title: androidx.compose.material Text.kt source (lines 448–482)
      aliases:
        - androidx.compose.material.LocalTextStyle
        - androidx.compose.material.ProvideTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-448-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-483
      title: androidx.compose.material Text.kt source (lines 483–492)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-483-source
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
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression =
                "Text(text = text, modifier = modifier, color = color, fontSize = fontSize, fontStyle = fontStyle, fontWeight = fontWeight, fontFamily = fontFamily, letterSpacing = letterSpacing, textDecoration = textDecoration, textAlign = textAlign, lineHeight = lineHeight, overflow = overflow, softWrap = softWrap, maxLines = maxLines, minLines = minLines, onTextLayout = onTextLayout, style = style)",
            imports = ["androidx.compose.material3.Text"],
        ),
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

Sources: [live-androidx-material-material-material-text-lines-101-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 136–170)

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

Sources: [live-androidx-material-material-material-text-lines-136-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 171–205)

                fontStyle = fontStyle,
                letterSpacing = letterSpacing,
            ),
        onTextLayout = onTextLayout,
        overflow = overflow,
        softWrap = softWrap,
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

Sources: [live-androidx-material-material-material-text-lines-171-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 206–240)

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

Sources: [live-androidx-material-material-material-text-lines-206-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 241–272)

 *
 * Additionally, for [color], if [color] is not set, and [style] does not have a color, then
 * [LocalContentColor] will be used with an alpha of [LocalContentAlpha]- this allows this [Text] or
 * element containing this [Text] to adapt to different background colors and still maintain
 * contrast and accessibility.
 *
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

Sources: [live-androidx-material-material-material-text-lines-241-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 273–307)

 *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
 * @param minLines The minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines].
 * @param inlineContent A map store composables that replaces certain ranges of the text. It's used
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
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression =
                "Text(text = text, modifier = modifier, color = color, fontSize = fontSize, fontStyle = fontStyle, fontWeight = fontWeight, fontFamily = fontFamily, letterSpacing = letterSpacing, textDecoration = textDecoration, textAlign = textAlign, lineHeight = lineHeight, overflow = overflow, softWrap = softWrap, maxLines = maxLines, minLines = minLines, inlineContent = inlineContent, onTextLayout = onTextLayout, style = style)",
            imports = ["androidx.compose.material3.Text"],
        ),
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

Sources: [live-androidx-material-material-material-text-lines-273-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 308–342)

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

Sources: [live-androidx-material-material-material-text-lines-308-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 343–377)

            localContentColor.copy(localContentAlpha)
        }

    val linkStyles = rememberTextLinkStyles()
    val textWithMaterialLinkStyles =
        remember(text, linkStyles) { createTextWithLinkStyles(text, linkStyles) }

    BasicText(
        text = textWithMaterialLinkStyles,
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

Sources: [live-androidx-material-material-material-text-lines-343-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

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

## androidx.compose.material Text.kt source (lines 378–412)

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

Sources: [live-androidx-material-material-material-text-lines-378-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 413–447)

        1,
        inlineContent,
        onTextLayout,
        style,
    )
}

/**
 * CompositionLocal containing the preferred [TextStyle] that will be used by [Text] components by
 * default. To set the value for this CompositionLocal, see [ProvideTextStyle] which will merge any
 * missing [TextStyle] properties with the existing [TextStyle] set in this CompositionLocal.
 *
 * @see ProvideTextStyle
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.LocalTextStyle. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression = "LocalTextStyle",
            imports = ["androidx.compose.material3.LocalTextStyle"],
        ),
)
public val LocalTextStyle: androidx.compose.runtime.ProvidableCompositionLocal<TextStyle> =
    compositionLocalOf(structuralEqualityPolicy()) { DefaultTextStyle }

// TODO: b/156598010 remove this and replace with fold definition on the backing CompositionLocal
/**
 * This function is used to set the current value of [LocalTextStyle], merging the given style with
 * the current style values for any missing attributes. Any [Text] components included in this
 * component's [content] will be styled with this style unless styled explicitly.
 *

Sources: [live-androidx-material-material-material-text-lines-413-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 448–482)

 * @see LocalTextStyle
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.ProvideTextStyle. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression = "ProvideTextStyle(value = value, content = content)",
            imports = ["androidx.compose.material3.ProvideTextStyle"],
        ),
)
@Composable
public fun ProvideTextStyle(value: TextStyle, content: @Composable () -> Unit) {
    val mergedStyle = LocalTextStyle.current.merge(value)
    CompositionLocalProvider(LocalTextStyle provides mergedStyle, content = content)
}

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


Sources: [live-androidx-material-material-material-text-lines-448-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 483–492)

@Composable
private fun rememberTextLinkStyles(): TextLinkStyles {
    val primaryColor = MaterialTheme.colors.primary
    return remember(primaryColor) {
        TextLinkStyles(
            style = SpanStyle(color = primaryColor, textDecoration = TextDecoration.Underline)
        )
    }
}


Sources: [live-androidx-material-material-material-text-lines-483-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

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
