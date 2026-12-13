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
  - id: live-androidx-material-material-material-text-lines-104-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 104
    endLine: 138
    sha256: 2a21374538e9849a276902f3bfd15e505a19ffa98769589e83e33dde2512d78f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-139-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 139
    endLine: 173
    sha256: 6e5d42ea5ecd07aa0f21e59f2777e393ff74f49b1b0621c1a5047846c0a957a8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
              maxLines = maxLines,
              minLines = minLines,
              color = { overrideColorOrUnspecified },
          )
      }

      @Deprecated(
          "Maintained for binary compatibility. Use version with minLines instead",
          level = DeprecationLevel.HIDDEN,
      )
  - id: live-androidx-material-material-material-text-lines-174-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 174
    endLine: 208
    sha256: f167c155ad6e193a6cf2e65b7a014fd96e42a13b178944ce5e9359da3a68e89b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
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
  - id: live-androidx-material-material-material-text-lines-209-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 209
    endLine: 243
    sha256: 63d15e3c6dd1e4f8b456d660b6419dbd193b94e44200c975b51de8bf5eaad852
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-244-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 244
    endLine: 275
    sha256: 4240d9aab7592cd62c74f8cae934d2df8f60038a425d57b8cd58538dacaa0286
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
       *   to insert composables into text layout. Check [InlineTextContent] for more information.
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
       *   functionality to the text. For example, to draw selection around the text.
       * @param style Style configuration for the text such as color, font, line height etc.
       */
      @Composable
      public fun Text(
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          color: Color = Color.Unspecified,
  - id: live-androidx-material-material-material-text-lines-276-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 276
    endLine: 310
    sha256: d56321cece25726554f55ddb7570f989d31cf7a5f2c616d4f209ffcca1faaf47
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-311-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 311
    endLine: 345
    sha256: cf870b2cf5ea68c35b4d242eae59b0971cae5a6b6390086ccaa3ec7696b869b3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-text-lines-346-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 346
    endLine: 380
    sha256: e493ba08f75849a4fb196a78d77560608c1ff929f398281052f6b0d8748526dd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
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
  - id: live-androidx-material-material-material-text-lines-381-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 381
    endLine: 415
    sha256: 8103bdfcbfcf433ad65cc900010fac15481cb219f499fdf4b988bbf2ac88c62b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
       * CompositionLocal containing the preferred [TextStyle] that will be used by [Text] components by
       * default. To set the value for this CompositionLocal, see [ProvideTextStyle] which will merge any
       * missing [TextStyle] properties with the existing [TextStyle] set in this CompositionLocal.
       *
       * @see ProvideTextStyle
       */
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
      @Composable
      public fun ProvideTextStyle(value: TextStyle, content: @Composable () -> Unit) {
          val mergedStyle = LocalTextStyle.current.merge(value)
          CompositionLocalProvider(LocalTextStyle provides mergedStyle, content = content)
  - id: live-androidx-material-material-material-text-lines-416-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 416
    endLine: 442
    sha256: 6d857a258514f7e02e4a362d6304d5fcf8fd0cf8bcdaa0a3e77355f5c1ddf797
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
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
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt
    startLine: 71
    endLine: 103
    sha256: bd94af6f246ca64431237c344390a6a2148e6cba9c32978934038c6b18afbaed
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
      @Composable
      public fun Text(
          text: String,
          modifier: Modifier = Modifier,
          color: Color = Color.Unspecified,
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
    - id: live-androidx-material-material-material-text-lines-104
      title: androidx.compose.material Text.kt source (lines 104–138)
      aliases:
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-104-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-139
      title: androidx.compose.material Text.kt source (lines 139–173)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-139-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-174
      title: androidx.compose.material Text.kt source (lines 174–208)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-174-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-209
      title: androidx.compose.material Text.kt source (lines 209–243)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-209-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-244
      title: androidx.compose.material Text.kt source (lines 244–275)
      aliases:
        - androidx.compose.material.Text
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-244-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-276
      title: androidx.compose.material Text.kt source (lines 276–310)
      aliases:
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-276-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-311
      title: androidx.compose.material Text.kt source (lines 311–345)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-311-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-346
      title: androidx.compose.material Text.kt source (lines 346–380)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-346-source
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
    - id: live-androidx-material-material-material-text-lines-381
      title: androidx.compose.material Text.kt source (lines 381–415)
      aliases:
        - androidx.compose.material.Text
        - androidx.compose.material.LocalTextStyle
        - androidx.compose.material.ProvideTextStyle
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-381-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-416
      title: androidx.compose.material Text.kt source (lines 416–442)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-text-lines-416-source
      relatedIds: []
    - id: live-androidx-material-material-material-text-lines-71
      title: androidx.compose.material Text.kt source (lines 71–103)
      aliases:
        - androidx.compose.material.Text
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

## androidx.compose.material Text.kt source (lines 104–138)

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

Sources: [live-androidx-material-material-material-text-lines-104-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 139–173)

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
        maxLines = maxLines,
        minLines = minLines,
        color = { overrideColorOrUnspecified },
    )
}

@Deprecated(
    "Maintained for binary compatibility. Use version with minLines instead",
    level = DeprecationLevel.HIDDEN,
)

Sources: [live-androidx-material-material-material-text-lines-139-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 174–208)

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

Sources: [live-androidx-material-material-material-text-lines-174-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 209–243)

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

Sources: [live-androidx-material-material-material-text-lines-209-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 244–275)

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
 *   to insert composables into text layout. Check [InlineTextContent] for more information.
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A
 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or
 *   functionality to the text. For example, to draw selection around the text.
 * @param style Style configuration for the text such as color, font, line height etc.
 */
@Composable
public fun Text(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,

Sources: [live-androidx-material-material-material-text-lines-244-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 276–310)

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

Sources: [live-androidx-material-material-material-text-lines-276-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 311–345)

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

Sources: [live-androidx-material-material-material-text-lines-311-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 346–380)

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

Sources: [live-androidx-material-material-material-text-lines-346-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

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

## androidx.compose.material Text.kt source (lines 381–415)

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
 * CompositionLocal containing the preferred [TextStyle] that will be used by [Text] components by
 * default. To set the value for this CompositionLocal, see [ProvideTextStyle] which will merge any
 * missing [TextStyle] properties with the existing [TextStyle] set in this CompositionLocal.
 *
 * @see ProvideTextStyle
 */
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
@Composable
public fun ProvideTextStyle(value: TextStyle, content: @Composable () -> Unit) {
    val mergedStyle = LocalTextStyle.current.merge(value)
    CompositionLocalProvider(LocalTextStyle provides mergedStyle, content = content)

Sources: [live-androidx-material-material-material-text-lines-381-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 416–442)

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

@Composable
private fun rememberTextLinkStyles(): TextLinkStyles {
    val primaryColor = MaterialTheme.colors.primary
    return remember(primaryColor) {
        TextLinkStyles(
            style = SpanStyle(color = primaryColor, textDecoration = TextDecoration.Underline)
        )
    }
}


Sources: [live-androidx-material-material-material-text-lines-416-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)

## androidx.compose.material Text.kt source (lines 71–103)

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
@Composable
public fun Text(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,

Sources: [live-androidx-material-material-material-text-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Text.kt)
