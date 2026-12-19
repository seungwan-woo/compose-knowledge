---
type: reference
title: androidx.compose.foundation.text BasicText.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 1
    endLine: 35
    sha256: 29625d65e22b21304b0e4cb1c90a7b009d1feb6d60fc58546a8eb5f2b5ad677c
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

      package androidx.compose.foundation.text

      import androidx.compose.foundation.ComposeFoundationFlags
      import androidx.compose.foundation.ExperimentalFoundationApi
      import androidx.compose.foundation.text.modifiers.SelectableTextAnnotatedStringElement
      import androidx.compose.foundation.text.modifiers.SelectionController
      import androidx.compose.foundation.text.modifiers.TextAnnotatedStringElement
      import androidx.compose.foundation.text.modifiers.TextAnnotatedStringNode
      import androidx.compose.foundation.text.modifiers.TextStringSimpleElement
      import androidx.compose.foundation.text.modifiers.hasLinks
      import androidx.compose.foundation.text.selection.LocalSelectionRegistrar
      import androidx.compose.foundation.text.selection.LocalTextSelectionColors
      import androidx.compose.foundation.text.selection.SelectionRegistrar
      import androidx.compose.foundation.text.selection.hasSelection
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.MutableState
      import androidx.compose.runtime.NonRestartableComposable
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.mutableStateOf
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 106
    endLine: 140
    sha256: 7b861d09b0df650ee71981e36c039fcc57c3a684d84988511609404203fd00d8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          validateMinMaxLines(minLines = minLines, maxLines = maxLines)
          val selectionRegistrar = LocalSelectionRegistrar.current
          val selectionController =
              if (selectionRegistrar != null) {
                  val backgroundSelectionColor = LocalTextSelectionColors.current.backgroundColor
                  val selectableId =
                      rememberSaveable(selectionRegistrar, saver = selectionIdSaver(selectionRegistrar)) {
                          selectionRegistrar.nextSelectableId()
                      }
                  remember(selectableId, selectionRegistrar, backgroundSelectionColor) {
                      SelectionController(
                          selectableId = selectableId,
                          selectionRegistrar = selectionRegistrar,
                          backgroundSelectionColor = backgroundSelectionColor,
                      )
                  }
              } else {
                  null
              }

          val fontFamilyResolver = LocalFontFamilyResolver.current
          val localeList = LocalLocaleList.current

          BackgroundTextMeasurement(
              text = text,
              style = style,
              fontFamilyResolver = fontFamilyResolver,
              defaultLocaleList = localeList,
              softWrap = softWrap,
          )

          val finalModifier =
              if (selectionController != null || onTextLayout != null || autoSize != null) {
                  modifier.textModifier(
                      AnnotatedString(text = text),
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 141
    endLine: 175
    sha256: 87539810e0dabc10ad800c67035989d11da6fff7f02a81fb60ef7ad4f1cc0a2d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      style = style,
                      onTextLayout = onTextLayout,
                      overflow = overflow,
                      softWrap = softWrap,
                      maxLines = maxLines,
                      minLines = minLines,
                      fontFamilyResolver = fontFamilyResolver,
                      defaultLocaleList = localeList,
                      placeholders = null,
                      onPlaceholderLayout = null,
                      selectionController = selectionController,
                      color = color,
                      onShowTranslation = null,
                      autoSize = autoSize,
                  )
              } else {
                  modifier then
                      TextStringSimpleElement(
                          text = text,
                          style = style,
                          fontFamilyResolver = fontFamilyResolver,
                          defaultLocaleList = localeList,
                          overflow = overflow,
                          softWrap = softWrap,
                          maxLines = maxLines,
                          minLines = minLines,
                          color = color,
                      )
              }
          Layout(finalModifier, EmptyMeasurePolicy)
      }

      /**
       * Displays text with semantics and accessibility information.
       *
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 176
    endLine: 210
    sha256: c9593cd1b6591db2bcc0567f9ba8edeebe56205314d790a944b5a9a981e07c4e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * For theme integration, use Material [androidx.compose.material3.Text].
       *
       * @param text text to display
       * @param modifier for this layout
       * @param style configuration
       * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
       *   parameter contains paragraph information, size, baselines, and other details. Use this callback
       *   to add decoration or functionality, such as drawing selection
       * @param overflow handling visual overflow
       * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow]
       * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
       *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
       * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
       * @param inlineContent map storing [InlineTextContent] composables that replace specified ranges of
       *   text, embedding them in the layout
       * @param color to override style color
       * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
       *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
       *   defined in [style]
       * @sample androidx.compose.foundation.samples.TextAutoSizeBasicTextSample
       */
      @Composable
      public fun BasicText(
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          color: ColorProducer? = null,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 211
    endLine: 245
    sha256: 3b25f8e8c241a2ba92b31ea422cfc5e0cf8ff48796518b385847dbf8f22e7b89
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          autoSize: TextAutoSize? = null,
      ) {
          validateMinMaxLines(minLines = minLines, maxLines = maxLines)
          val selectionRegistrar = LocalSelectionRegistrar.current
          val selectionController =
              if (selectionRegistrar != null) {
                  val backgroundSelectionColor = LocalTextSelectionColors.current.backgroundColor
                  val selectableId =
                      rememberSaveable(selectionRegistrar, saver = selectionIdSaver(selectionRegistrar)) {
                          selectionRegistrar.nextSelectableId()
                      }
                  remember(selectableId, selectionRegistrar, backgroundSelectionColor) {
                      SelectionController(
                          selectableId = selectableId,
                          selectionRegistrar = selectionRegistrar,
                          backgroundSelectionColor = backgroundSelectionColor,
                      )
                  }
              } else {
                  null
              }
          val hasInlineContent = text.hasInlineContent(inlineContent)
          val hasLinks = text.hasLinks()

          val fontFamilyResolver = LocalFontFamilyResolver.current
          val localeList = LocalLocaleList.current

          if (!hasInlineContent && !hasLinks) {
              BackgroundTextMeasurement(
                  text = text,
                  style = style,
                  fontFamilyResolver = fontFamilyResolver,
                  defaultLocaleList = localeList,
                  placeholders = null,
                  softWrap = softWrap,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 246
    endLine: 280
    sha256: 25a46464f397a70fce51f818f7074283556aa9947c1e5a81ccd94e1dd43f584c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              )

              // this is the same as text: String, use all the early exits
              Layout(
                  modifier =
                      modifier.textModifier(
                          text = text,
                          style = style,
                          onTextLayout = onTextLayout,
                          overflow = overflow,
                          softWrap = softWrap,
                          maxLines = maxLines,
                          minLines = minLines,
                          fontFamilyResolver = fontFamilyResolver,
                          defaultLocaleList = localeList,
                          placeholders = null,
                          onPlaceholderLayout = null,
                          selectionController = selectionController,
                          color = color,
                          onShowTranslation = null,
                          autoSize = autoSize,
                      ),
                  EmptyMeasurePolicy,
              )
          } else {
              // takes into account text substitution (for translation) that is happening inside the
              // TextAnnotatedStringNode
              var displayedText by remember(text) { mutableStateOf(text) }

              LayoutWithLinksAndInlineContent(
                  modifier = modifier,
                  text = displayedText,
                  onTextLayout = onTextLayout,
                  hasInlineContent = hasInlineContent,
                  inlineContent = inlineContent,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 281
    endLine: 315
    sha256: 128dd3723dd32a462e307da98ec8e00a2cbdf545bb79e3829da377eef05c417c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  style = style,
                  overflow = overflow,
                  softWrap = softWrap,
                  maxLines = maxLines,
                  minLines = minLines,
                  fontFamilyResolver = fontFamilyResolver,
                  defaultLocaleList = localeList,
                  selectionController = selectionController,
                  color = color,
                  onShowTranslation = { substitutionValue ->
                      displayedText =
                          if (substitutionValue.isShowingSubstitution) {
                              substitutionValue.substitution
                          } else {
                              substitutionValue.original
                          }
                  },
                  autoSize = autoSize,
              )
          }
      }

      /**
       * Basic element that displays text and provides semantics / accessibility information. Typically
       * you will instead want to use [androidx.compose.material.Text], which is a higher level Text
       * element that contains semantics and consumes style information from a theme.
       *
       * @param text The text to be displayed.
       * @param modifier [Modifier] to apply to this layout node.
       * @param style Style configuration for the text such as color, font, line height etc.
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
       *   functionality to the text. For example, to draw selection around the text.
       * @param overflow How visual overflow should be handled.
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 316
    endLine: 350
    sha256: aa4911c61ca2e5dc25e17fdc7ede0e32c1c51989402053af1cc3489ff46d7ebc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param softWrap Whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow].
       * @param maxLines An optional maximum number of lines for the text to span, wrapping if necessary.
       *   If the text exceeds the given number of lines, it will be truncated according to [overflow] and
       *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
       * @param minLines The minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines].
       * @param color Overrides the text color provided in [style]
       */
      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicText(
          text: String,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          color: ColorProducer? = null,
      ) {
          BasicText(text, modifier, style, onTextLayout, overflow, softWrap, maxLines, minLines, color)
      }

      /**
       * Basic element that displays text and provides semantics / accessibility information. Typically
       * you will instead want to use [androidx.compose.material.Text], which is a higher level Text
       * element that contains semantics and consumes style information from a theme.
       *
       * @param text The text to be displayed.
       * @param modifier [Modifier] to apply to this layout node.
       * @param style Style configuration for the text such as color, font, line height etc.
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 351
    endLine: 385
    sha256: 7a844b68fc096a640977b068180d6999c53b226aae0a183f6450792db8e9b1e7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
       *   functionality to the text. For example, to draw selection around the text.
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
       * @param color Overrides the text color provided in [style]
       */
      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicText(
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          color: ColorProducer? = null,
      ) {
          BasicText(
              text,
              modifier,
              style,
              onTextLayout,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 36
    endLine: 70
    sha256: cc807aac75cf58c8ac6ddf09a2c7e60d046fae9d584f5b6ddc90e709b0252bd0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.saveable.Saver
      import androidx.compose.runtime.saveable.rememberSaveable
      import androidx.compose.runtime.setValue
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.geometry.Rect
      import androidx.compose.ui.graphics.ColorProducer
      import androidx.compose.ui.layout.Layout
      import androidx.compose.ui.layout.Measurable
      import androidx.compose.ui.layout.MeasurePolicy
      import androidx.compose.ui.layout.MeasureResult
      import androidx.compose.ui.layout.MeasureScope
      import androidx.compose.ui.layout.Placeable
      import androidx.compose.ui.node.Ref
      import androidx.compose.ui.platform.LocalFontFamilyResolver
      import androidx.compose.ui.platform.LocalLocaleList
      import androidx.compose.ui.text.AnnotatedString
      import androidx.compose.ui.text.Placeholder
      import androidx.compose.ui.text.TextLayoutResult
      import androidx.compose.ui.text.TextStyle
      import androidx.compose.ui.text.font.FontFamily
      import androidx.compose.ui.text.intl.LocaleList
      import androidx.compose.ui.text.style.TextOverflow
      import androidx.compose.ui.unit.Constraints
      import androidx.compose.ui.unit.Constraints.Companion.fitPrioritizingWidth
      import androidx.compose.ui.unit.IntOffset
      import androidx.compose.ui.util.fastFilter
      import androidx.compose.ui.util.fastForEach
      import androidx.compose.ui.util.fastMapIndexed
      import androidx.compose.ui.util.fastMapIndexedNotNull
      import androidx.compose.ui.util.fastRoundToInt
      import kotlin.math.floor

      /**
       * Displays text with semantics and accessibility information.
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-386-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 386
    endLine: 420
    sha256: f155960e31d009ddf04e951a4a0dda790039916feb73d1ccb84fc31347c31dd2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              overflow,
              softWrap,
              maxLines,
              minLines,
              inlineContent,
              color,
          )
      }

      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicText(
          text: String,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
      ) {
          BasicText(
              text = text,
              modifier = modifier,
              style = style,
              onTextLayout = onTextLayout,
              overflow = overflow,
              softWrap = softWrap,
              minLines = 1,
              maxLines = maxLines,
          )
      }

      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicText(
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-421-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 421
    endLine: 455
    sha256: a4b455f57590c55eca82ecb963cad786b72c846bd22c57bb9cea2bc8c8a48775
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
      ) {
          BasicText(
              text = text,
              modifier = modifier,
              style = style,
              onTextLayout = onTextLayout,
              overflow = overflow,
              softWrap = softWrap,
              maxLines = maxLines,
              minLines = 1,
              inlineContent = inlineContent,
          )
      }

      @Deprecated("Maintained for binary compat", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicText(
          text: String,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
      ): Unit = BasicText(text, modifier, style, onTextLayout, overflow, softWrap, maxLines, minLines)
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-456-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 456
    endLine: 490
    sha256: a90fb2cbfe59c593b5737dc9658401bb7e403fdeeb91ec0de931dfb69c14b98c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      @Deprecated("Maintained for binary compat", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicText(
          text: AnnotatedString,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
      ): Unit =
          BasicText(
              text = text,
              modifier = modifier,
              style = style,
              onTextLayout = onTextLayout,
              overflow = overflow,
              softWrap = softWrap,
              maxLines = maxLines,
              minLines = minLines,
              inlineContent = inlineContent,
          )

      /** A custom saver that won't save if no selection is active. */
      private fun selectionIdSaver(selectionRegistrar: SelectionRegistrar?) =
          Saver<Long, Long>(
              save = { if (selectionRegistrar.hasSelection(it)) it else null },
              restore = { it },
          )

      private object EmptyMeasurePolicy : MeasurePolicy {
          private val placementBlock: Placeable.PlacementScope.() -> Unit = {}
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-491-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 491
    endLine: 525
    sha256: 5d0245382f869bc5cdb9fd07a97cd5dbdec065aa17156d3abea6fd7cbd84da16
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          override fun MeasureScope.measure(
              measurables: List<Measurable>,
              constraints: Constraints,
          ): MeasureResult {
              return layout(constraints.maxWidth, constraints.maxHeight, placementBlock = placementBlock)
          }
      }

      /** Measure policy for inline content and links */
      @OptIn(ExperimentalFoundationApi::class)
      internal class TextMeasurePolicy(
          private val shouldMeasureLinks: () -> Boolean,
          private val placements: () -> List<Rect?>?,
          private val hasLinks: Boolean,
      ) : MeasurePolicy {
          override fun MeasureScope.measure(
              measurables: List<Measurable>,
              constraints: Constraints,
          ): MeasureResult {
              val useOptimizedInlineContent =
                  ComposeFoundationFlags.isTextLookaheadOptimizationEnabled ||
                      ComposeFoundationFlags.isBasicTextInlineContentOptimizationEnabled
              // inline content
              val inlineContentMeasurables =
                  if (!useOptimizedInlineContent || hasLinks) {
                      measurables.fastFilter { it.parentData !is TextRangeLayoutParentData }
                  } else {
                      measurables
                  }
              val currentPlacements = placements()
              val inlineContentToPlace =
                  if (useOptimizedInlineContent) {
                      currentPlacements?.fastMapIndexed { index, rect ->
                          // PlaceholderRect will be null if it's ellipsized. In that case, the
                          // corresponding inline children won't be placed, but in lookahead we still
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-526-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 526
    endLine: 560
    sha256: 7435b3c1479abf38f92d8ba7cafd28cbab4115cc418707351229d59602f6c7d5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          // measure with empty constraints so LookaheadDelegate has a measureResult if
                          // approach places it.
                          if (rect != null) {
                              inlineContentMeasurables[index].measure(
                                  Constraints(
                                      maxWidth = floor(rect.width).toInt(),
                                      maxHeight = floor(rect.height).toInt(),
                                  )
                              )
                          } else {
                              if (isLookingAhead) {
                                  inlineContentMeasurables[index].measure(Constraints(0, 0, 0, 0))
                              }
                              null
                          }
                      }
                  } else {
                      null
                  }
              val legacyInlineContentToPlace =
                  if (!useOptimizedInlineContent) {
                      currentPlacements?.fastMapIndexedNotNull { index, rect ->
                          // PlaceholderRect will be null if it's ellipsized. In that case, the
                          // corresponding inline children won't be measured or placed.
                          rect?.let {
                              Pair(
                                  inlineContentMeasurables[index].measure(
                                      Constraints(
                                          maxWidth = floor(it.width).toInt(),
                                          maxHeight = floor(it.height).toInt(),
                                      )
                                  ),
                                  IntOffset(it.left.fastRoundToInt(), it.top.fastRoundToInt()),
                              )
                          }
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-561-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 561
    endLine: 595
    sha256: 2d705404c9729a6ad83523f62f9234306a3cda6b35ed0b0ce0df823754b464da
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      }
                  } else {
                      null
                  }

              // links
              val linksToPlace =
                  if (!useOptimizedInlineContent || hasLinks) {
                      val linksMeasurables = measurables.fastFilter {
                          it.parentData is TextRangeLayoutParentData
                      }
                      measureWithTextRangeMeasureConstraints(
                          measurables = linksMeasurables,
                          shouldMeasureLinks = shouldMeasureLinks,
                      )
                  } else {
                      null
                  }

              return layout(constraints.maxWidth, constraints.maxHeight) {
                  // inline content
                  if (inlineContentToPlace != null) {
                      val latestPlacements = placements() ?: currentPlacements
                      for (index in inlineContentToPlace.indices) {
                          val placeable = inlineContentToPlace[index] ?: continue
                          val targetRect = latestPlacements?.getOrNull(index) ?: continue
                          placeable.place(
                              targetRect.left.fastRoundToInt(),
                              targetRect.top.fastRoundToInt(),
                          )
                      }
                  } else {
                      legacyInlineContentToPlace?.fastForEach { (placeable, position) ->
                          placeable.place(position)
                      }
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-596-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 596
    endLine: 630
    sha256: 1ec276fb079c717550eb3e1e0163211a70caf66f0f69c957100df5c8a51f41be
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }
                  // links
                  linksToPlace?.fastForEach { (placeable, measureResult) ->
                      placeable.place(measureResult?.invoke() ?: IntOffset.Zero)
                  }
              }
          }
      }

      /** Measure policy for links only */
      private class LinksTextMeasurePolicy(private val shouldMeasureLinks: () -> Boolean) :
          MeasurePolicy {
          override fun MeasureScope.measure(
              measurables: List<Measurable>,
              constraints: Constraints,
          ): MeasureResult {
              return layout(constraints.maxWidth, constraints.maxHeight) {
                  val linksToPlace =
                      measureWithTextRangeMeasureConstraints(
                          measurables = measurables,
                          shouldMeasureLinks = shouldMeasureLinks,
                      )
                  linksToPlace?.fastForEach { (placeable, measureResult) ->
                      placeable.place(measureResult?.invoke() ?: IntOffset.Zero)
                  }
              }
          }
      }

      private fun measureWithTextRangeMeasureConstraints(
          measurables: List<Measurable>,
          shouldMeasureLinks: () -> Boolean,
      ): List<Pair<Placeable, (() -> IntOffset)?>>? {
          return if (shouldMeasureLinks()) {
              val textRangeLayoutMeasureScope = TextRangeLayoutMeasureScope()
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-631-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 631
    endLine: 665
    sha256: 8f7c13c001cb0506390dee351e23779bb756bcce1cdb12dc2fad2e9b4bf622de
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              measurables.fastMapIndexedNotNull { _, measurable ->
                  val rangeMeasurePolicy =
                      (measurable.parentData as TextRangeLayoutParentData).measurePolicy
                  val rangeMeasureResult =
                      with(rangeMeasurePolicy) { textRangeLayoutMeasureScope.measure() }
                  val placeable =
                      measurable.measure(
                          fitPrioritizingWidth(
                              minWidth = rangeMeasureResult.width,
                              maxWidth = rangeMeasureResult.width,
                              minHeight = rangeMeasureResult.height,
                              maxHeight = rangeMeasureResult.height,
                          )
                      )
                  Pair(placeable, rangeMeasureResult.place)
              }
          } else {
              null
          }
      }

      private fun Modifier.textModifier(
          text: AnnotatedString,
          style: TextStyle,
          onTextLayout: ((TextLayoutResult) -> Unit)?,
          overflow: TextOverflow,
          softWrap: Boolean,
          maxLines: Int,
          minLines: Int,
          fontFamilyResolver: FontFamily.Resolver,
          defaultLocaleList: LocaleList,
          placeholders: List<AnnotatedString.Range<Placeholder>>?,
          onPlaceholderLayout: ((List<Rect?>) -> Unit)?,
          selectionController: SelectionController?,
          color: ColorProducer?,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-666-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 666
    endLine: 700
    sha256: cd1ef6373667bb62c3cdc070806073be08e708705e86fd6b1f7ed2cbb8dc6b8b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
          autoSize: TextAutoSize?,
      ): Modifier {
          if (selectionController == null) {
              val staticTextModifier =
                  TextAnnotatedStringElement(
                      text,
                      style,
                      fontFamilyResolver,
                      defaultLocaleList,
                      onTextLayout,
                      overflow,
                      softWrap,
                      maxLines,
                      minLines,
                      placeholders,
                      onPlaceholderLayout,
                      null,
                      color,
                      autoSize,
                      onShowTranslation,
                  )
              return this then Modifier /* selection position */ then staticTextModifier
          } else {
              val selectableTextModifier =
                  SelectableTextAnnotatedStringElement(
                      text,
                      style,
                      fontFamilyResolver,
                      defaultLocaleList,
                      onTextLayout,
                      overflow,
                      softWrap,
                      maxLines,
                      minLines,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-701-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 701
    endLine: 735
    sha256: fbcf8ba4ac6e8b8a4317ae8a443ef1308bfae13fc639c934201a0b68ad72d5f4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      placeholders,
                      onPlaceholderLayout,
                      selectionController,
                      color,
                      autoSize,
                  )
              return this then selectionController.modifier then selectableTextModifier
          }
      }

      @Composable
      private fun LayoutWithLinksAndInlineContent(
          modifier: Modifier,
          text: AnnotatedString,
          onTextLayout: ((TextLayoutResult) -> Unit)?,
          hasInlineContent: Boolean,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          style: TextStyle,
          overflow: TextOverflow,
          softWrap: Boolean,
          maxLines: Int,
          minLines: Int,
          fontFamilyResolver: FontFamily.Resolver,
          defaultLocaleList: LocaleList,
          selectionController: SelectionController?,
          color: ColorProducer?,
          onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
          autoSize: TextAutoSize?,
      ) {
          val textScope =
              if (text.hasLinks()) {
                  remember(text) { TextLinkScope(text) }
              } else null

          // only adds additional span styles to the existing link annotations, doesn't semantically
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 71
    endLine: 105
    sha256: 3f0f8fbdb64313d807b3e985031bfbaa2706159f5646fc55ff5bfa905056e43b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * For theme integration, use Material [androidx.compose.material3.Text].
       *
       * @param text text to display
       * @param modifier for this layout
       * @param style configuration
       * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
       *   parameter contains paragraph information, size, baselines, and other details. Use this callback
       *   to add decoration or functionality, such as drawing selection
       * @param overflow handling visual overflow
       * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow]
       * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
       *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
       * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
       * @param color to override style color
       * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
       *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
       *   defined in [style]
       * @sample androidx.compose.foundation.samples.TextAutoSizeBasicTextSample
       */
      @Composable
      public fun BasicText(
          text: String,
          modifier: Modifier = Modifier,
          style: TextStyle = TextStyle.Default,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          color: ColorProducer? = null,
          autoSize: TextAutoSize? = null,
      ) {
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-736-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 736
    endLine: 770
    sha256: fe0234eb8edbf7b6fab55497140d31bbaabd69cef70266d6e310535f166964fc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          // change the text
          val styledText: () -> AnnotatedString =
              if (text.hasLinks()) {
                  remember(text, textScope) { { textScope?.applyAnnotators() ?: text } }
              } else {
                  { text }
              }

          // do the inline content allocs
          val (placeholders, inlineComposables) =
              if (hasInlineContent) {
                  text.resolveInlineContent(inlineContent = inlineContent)
              } else Pair(null, null)

          @OptIn(ExperimentalFoundationApi::class)
          val useOptimizedInlineContent =
              ComposeFoundationFlags.isTextLookaheadOptimizationEnabled ||
                  ComposeFoundationFlags.isBasicTextInlineContentOptimizationEnabled

          val measuredPlaceholderPositions =
              if (hasInlineContent && !useOptimizedInlineContent) {
                  remember<MutableState<List<Rect?>?>> { mutableStateOf(null) }
              } else null

          val measuredPlaceholderPositionsRef =
              if (hasInlineContent && useOptimizedInlineContent) {
                  remember { Ref<List<Rect?>>() }
              } else null

          val onPlaceholderLayout: ((List<Rect?>) -> Unit)? =
              if (hasInlineContent) {
                  if (useOptimizedInlineContent) {
                      { measuredPlaceholderPositionsRef?.value = it }
                  } else {
                      { measuredPlaceholderPositions?.value = it }
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-771-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 771
    endLine: 805
    sha256: 418af4fdb928bd17d651ef34fe672c92a0460896e145a9556125a16ab1102202
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }
              } else null

          BackgroundTextMeasurement(
              text = text,
              style = style,
              fontFamilyResolver = fontFamilyResolver,
              defaultLocaleList = defaultLocaleList,
              placeholders = placeholders,
              softWrap = softWrap,
          )

          Layout(
              content = {
                  textScope?.LinksComposables()
                  inlineComposables?.let { InlineChildren(text = text, inlineContents = it) }
              },
              modifier =
                  modifier.textModifier(
                      text = styledText(),
                      style = style,
                      onTextLayout = {
                          textScope?.textLayoutResult = it
                          onTextLayout?.invoke(it)
                      },
                      overflow = overflow,
                      softWrap = softWrap,
                      maxLines = maxLines,
                      minLines = minLines,
                      fontFamilyResolver = fontFamilyResolver,
                      defaultLocaleList = defaultLocaleList,
                      placeholders = placeholders,
                      onPlaceholderLayout = onPlaceholderLayout,
                      selectionController = selectionController,
                      color = color,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-806-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 806
    endLine: 840
    sha256: 529be1078615e75d87481f99965c67dc5338f33ffbc51b1d7085cfa193d39245
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      onShowTranslation = onShowTranslation,
                      autoSize = autoSize,
                  ),
              measurePolicy =
                  if (!hasInlineContent) {
                      LinksTextMeasurePolicy(
                          shouldMeasureLinks = { textScope?.let { it.shouldMeasureLinks() } ?: false }
                      )
                  } else {
                      TextMeasurePolicy(
                          shouldMeasureLinks = { textScope?.let { it.shouldMeasureLinks() } ?: false },
                          placements =
                              if (useOptimizedInlineContent) {
                                  { measuredPlaceholderPositionsRef?.value }
                              } else {
                                  { measuredPlaceholderPositions?.value }
                              },
                          hasLinks = textScope != null,
                      )
                  },
          )
      }

      /**
       * This function pre-measures the text on Android platform to warm the platform text layout cache in
       * a background thread before the actual text layout begins.
       */
      @Composable
      @NonRestartableComposable
      internal expect fun BackgroundTextMeasurement(
          text: String,
          style: TextStyle,
          fontFamilyResolver: FontFamily.Resolver,
          defaultLocaleList: LocaleList,
          softWrap: Boolean,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-841-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 841
    endLine: 857
    sha256: 1477bc155142e4c03a3b4bce002af5f3c3318a098474dcecc6e5abc2bbeb632e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      )

      /**
       * This function pre-measures the text on Android platform to warm the platform text layout cache in
       * a background thread before the actual text layout begins.
       */
      @Composable
      @NonRestartableComposable
      internal expect fun BackgroundTextMeasurement(
          text: AnnotatedString,
          style: TextStyle,
          fontFamilyResolver: FontFamily.Resolver,
          defaultLocaleList: LocaleList,
          placeholders: List<AnnotatedString.Range<Placeholder>>?,
          softWrap: Boolean,
      )
compose:
  id: live-androidx-foundation-foundation-foundation-text-basictext
  artifact: androidx.compose.foundation:foundation
  fqn: androidx.compose.foundation.text
  sections:
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1
      title: androidx.compose.foundation.text BasicText.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-1-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-106
      title: androidx.compose.foundation.text BasicText.kt source (lines 106–140)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-106-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-141
      title: androidx.compose.foundation.text BasicText.kt source (lines 141–175)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-141-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-176
      title: androidx.compose.foundation.text BasicText.kt source (lines 176–210)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-176-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-211
      title: androidx.compose.foundation.text BasicText.kt source (lines 211–245)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-211-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-246
      title: androidx.compose.foundation.text BasicText.kt source (lines 246–280)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-246-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-281
      title: androidx.compose.foundation.text BasicText.kt source (lines 281–315)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-281-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-316
      title: androidx.compose.foundation.text BasicText.kt source (lines 316–350)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-316-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-351
      title: androidx.compose.foundation.text BasicText.kt source (lines 351–385)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-351-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-36
      title: androidx.compose.foundation.text BasicText.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-36-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-386
      title: androidx.compose.foundation.text BasicText.kt source (lines 386–420)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-386-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-421
      title: androidx.compose.foundation.text BasicText.kt source (lines 421–455)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-421-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-456
      title: androidx.compose.foundation.text BasicText.kt source (lines 456–490)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-456-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-491
      title: androidx.compose.foundation.text BasicText.kt source (lines 491–525)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-491-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-526
      title: androidx.compose.foundation.text BasicText.kt source (lines 526–560)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-526-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-561
      title: androidx.compose.foundation.text BasicText.kt source (lines 561–595)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-561-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-596
      title: androidx.compose.foundation.text BasicText.kt source (lines 596–630)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-596-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-631
      title: androidx.compose.foundation.text BasicText.kt source (lines 631–665)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-631-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-666
      title: androidx.compose.foundation.text BasicText.kt source (lines 666–700)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-666-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-701
      title: androidx.compose.foundation.text BasicText.kt source (lines 701–735)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-701-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-71
      title: androidx.compose.foundation.text BasicText.kt source (lines 71–105)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-71-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-736
      title: androidx.compose.foundation.text BasicText.kt source (lines 736–770)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-736-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-771
      title: androidx.compose.foundation.text BasicText.kt source (lines 771–805)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-771-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-806
      title: androidx.compose.foundation.text BasicText.kt source (lines 806–840)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-806-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-841
      title: androidx.compose.foundation.text BasicText.kt source (lines 841–857)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-841-source
      relatedIds: []
---

# androidx.compose.foundation.text BasicText.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt

## androidx.compose.foundation.text BasicText.kt source (lines 1–35)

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

package androidx.compose.foundation.text

import androidx.compose.foundation.ComposeFoundationFlags
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.text.modifiers.SelectableTextAnnotatedStringElement
import androidx.compose.foundation.text.modifiers.SelectionController
import androidx.compose.foundation.text.modifiers.TextAnnotatedStringElement
import androidx.compose.foundation.text.modifiers.TextAnnotatedStringNode
import androidx.compose.foundation.text.modifiers.TextStringSimpleElement
import androidx.compose.foundation.text.modifiers.hasLinks
import androidx.compose.foundation.text.selection.LocalSelectionRegistrar
import androidx.compose.foundation.text.selection.LocalTextSelectionColors
import androidx.compose.foundation.text.selection.SelectionRegistrar
import androidx.compose.foundation.text.selection.hasSelection
import androidx.compose.runtime.Composable
import androidx.compose.runtime.MutableState
import androidx.compose.runtime.NonRestartableComposable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 106–140)

    validateMinMaxLines(minLines = minLines, maxLines = maxLines)
    val selectionRegistrar = LocalSelectionRegistrar.current
    val selectionController =
        if (selectionRegistrar != null) {
            val backgroundSelectionColor = LocalTextSelectionColors.current.backgroundColor
            val selectableId =
                rememberSaveable(selectionRegistrar, saver = selectionIdSaver(selectionRegistrar)) {
                    selectionRegistrar.nextSelectableId()
                }
            remember(selectableId, selectionRegistrar, backgroundSelectionColor) {
                SelectionController(
                    selectableId = selectableId,
                    selectionRegistrar = selectionRegistrar,
                    backgroundSelectionColor = backgroundSelectionColor,
                )
            }
        } else {
            null
        }

    val fontFamilyResolver = LocalFontFamilyResolver.current
    val localeList = LocalLocaleList.current

    BackgroundTextMeasurement(
        text = text,
        style = style,
        fontFamilyResolver = fontFamilyResolver,
        defaultLocaleList = localeList,
        softWrap = softWrap,
    )

    val finalModifier =
        if (selectionController != null || onTextLayout != null || autoSize != null) {
            modifier.textModifier(
                AnnotatedString(text = text),

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 141–175)

                style = style,
                onTextLayout = onTextLayout,
                overflow = overflow,
                softWrap = softWrap,
                maxLines = maxLines,
                minLines = minLines,
                fontFamilyResolver = fontFamilyResolver,
                defaultLocaleList = localeList,
                placeholders = null,
                onPlaceholderLayout = null,
                selectionController = selectionController,
                color = color,
                onShowTranslation = null,
                autoSize = autoSize,
            )
        } else {
            modifier then
                TextStringSimpleElement(
                    text = text,
                    style = style,
                    fontFamilyResolver = fontFamilyResolver,
                    defaultLocaleList = localeList,
                    overflow = overflow,
                    softWrap = softWrap,
                    maxLines = maxLines,
                    minLines = minLines,
                    color = color,
                )
        }
    Layout(finalModifier, EmptyMeasurePolicy)
}

/**
 * Displays text with semantics and accessibility information.
 *

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 176–210)

 * For theme integration, use Material [androidx.compose.material3.Text].
 *
 * @param text text to display
 * @param modifier for this layout
 * @param style configuration
 * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
 *   parameter contains paragraph information, size, baselines, and other details. Use this callback
 *   to add decoration or functionality, such as drawing selection
 * @param overflow handling visual overflow
 * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow]
 * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
 *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
 * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
 * @param inlineContent map storing [InlineTextContent] composables that replace specified ranges of
 *   text, embedding them in the layout
 * @param color to override style color
 * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
 *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
 *   defined in [style]
 * @sample androidx.compose.foundation.samples.TextAutoSizeBasicTextSample
 */
@Composable
public fun BasicText(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    color: ColorProducer? = null,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 211–245)

    autoSize: TextAutoSize? = null,
) {
    validateMinMaxLines(minLines = minLines, maxLines = maxLines)
    val selectionRegistrar = LocalSelectionRegistrar.current
    val selectionController =
        if (selectionRegistrar != null) {
            val backgroundSelectionColor = LocalTextSelectionColors.current.backgroundColor
            val selectableId =
                rememberSaveable(selectionRegistrar, saver = selectionIdSaver(selectionRegistrar)) {
                    selectionRegistrar.nextSelectableId()
                }
            remember(selectableId, selectionRegistrar, backgroundSelectionColor) {
                SelectionController(
                    selectableId = selectableId,
                    selectionRegistrar = selectionRegistrar,
                    backgroundSelectionColor = backgroundSelectionColor,
                )
            }
        } else {
            null
        }
    val hasInlineContent = text.hasInlineContent(inlineContent)
    val hasLinks = text.hasLinks()

    val fontFamilyResolver = LocalFontFamilyResolver.current
    val localeList = LocalLocaleList.current

    if (!hasInlineContent && !hasLinks) {
        BackgroundTextMeasurement(
            text = text,
            style = style,
            fontFamilyResolver = fontFamilyResolver,
            defaultLocaleList = localeList,
            placeholders = null,
            softWrap = softWrap,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 246–280)

        )

        // this is the same as text: String, use all the early exits
        Layout(
            modifier =
                modifier.textModifier(
                    text = text,
                    style = style,
                    onTextLayout = onTextLayout,
                    overflow = overflow,
                    softWrap = softWrap,
                    maxLines = maxLines,
                    minLines = minLines,
                    fontFamilyResolver = fontFamilyResolver,
                    defaultLocaleList = localeList,
                    placeholders = null,
                    onPlaceholderLayout = null,
                    selectionController = selectionController,
                    color = color,
                    onShowTranslation = null,
                    autoSize = autoSize,
                ),
            EmptyMeasurePolicy,
        )
    } else {
        // takes into account text substitution (for translation) that is happening inside the
        // TextAnnotatedStringNode
        var displayedText by remember(text) { mutableStateOf(text) }

        LayoutWithLinksAndInlineContent(
            modifier = modifier,
            text = displayedText,
            onTextLayout = onTextLayout,
            hasInlineContent = hasInlineContent,
            inlineContent = inlineContent,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 281–315)

            style = style,
            overflow = overflow,
            softWrap = softWrap,
            maxLines = maxLines,
            minLines = minLines,
            fontFamilyResolver = fontFamilyResolver,
            defaultLocaleList = localeList,
            selectionController = selectionController,
            color = color,
            onShowTranslation = { substitutionValue ->
                displayedText =
                    if (substitutionValue.isShowingSubstitution) {
                        substitutionValue.substitution
                    } else {
                        substitutionValue.original
                    }
            },
            autoSize = autoSize,
        )
    }
}

/**
 * Basic element that displays text and provides semantics / accessibility information. Typically
 * you will instead want to use [androidx.compose.material.Text], which is a higher level Text
 * element that contains semantics and consumes style information from a theme.
 *
 * @param text The text to be displayed.
 * @param modifier [Modifier] to apply to this layout node.
 * @param style Style configuration for the text such as color, font, line height etc.
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A
 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or
 *   functionality to the text. For example, to draw selection around the text.
 * @param overflow How visual overflow should be handled.

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 316–350)

 * @param softWrap Whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow].
 * @param maxLines An optional maximum number of lines for the text to span, wrapping if necessary.
 *   If the text exceeds the given number of lines, it will be truncated according to [overflow] and
 *   [softWrap]. It is required that 1 <= [minLines] <= [maxLines].
 * @param minLines The minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines].
 * @param color Overrides the text color provided in [style]
 */
@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicText(
    text: String,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    color: ColorProducer? = null,
) {
    BasicText(text, modifier, style, onTextLayout, overflow, softWrap, maxLines, minLines, color)
}

/**
 * Basic element that displays text and provides semantics / accessibility information. Typically
 * you will instead want to use [androidx.compose.material.Text], which is a higher level Text
 * element that contains semantics and consumes style information from a theme.
 *
 * @param text The text to be displayed.
 * @param modifier [Modifier] to apply to this layout node.
 * @param style Style configuration for the text such as color, font, line height etc.
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 351–385)

 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or
 *   functionality to the text. For example, to draw selection around the text.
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
 * @param color Overrides the text color provided in [style]
 */
@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicText(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    color: ColorProducer? = null,
) {
    BasicText(
        text,
        modifier,
        style,
        onTextLayout,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 36–70)

import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.ColorProducer
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.Measurable
import androidx.compose.ui.layout.MeasurePolicy
import androidx.compose.ui.layout.MeasureResult
import androidx.compose.ui.layout.MeasureScope
import androidx.compose.ui.layout.Placeable
import androidx.compose.ui.node.Ref
import androidx.compose.ui.platform.LocalFontFamilyResolver
import androidx.compose.ui.platform.LocalLocaleList
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.Placeholder
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.intl.LocaleList
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Constraints.Companion.fitPrioritizingWidth
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.util.fastFilter
import androidx.compose.ui.util.fastForEach
import androidx.compose.ui.util.fastMapIndexed
import androidx.compose.ui.util.fastMapIndexedNotNull
import androidx.compose.ui.util.fastRoundToInt
import kotlin.math.floor

/**
 * Displays text with semantics and accessibility information.

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 386–420)

        overflow,
        softWrap,
        maxLines,
        minLines,
        inlineContent,
        color,
    )
}

@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicText(
    text: String,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
) {
    BasicText(
        text = text,
        modifier = modifier,
        style = style,
        onTextLayout = onTextLayout,
        overflow = overflow,
        softWrap = softWrap,
        minLines = 1,
        maxLines = maxLines,
    )
}

@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicText(

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-386-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 421–455)

    text: AnnotatedString,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
) {
    BasicText(
        text = text,
        modifier = modifier,
        style = style,
        onTextLayout = onTextLayout,
        overflow = overflow,
        softWrap = softWrap,
        maxLines = maxLines,
        minLines = 1,
        inlineContent = inlineContent,
    )
}

@Deprecated("Maintained for binary compat", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicText(
    text: String,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
): Unit = BasicText(text, modifier, style, onTextLayout, overflow, softWrap, maxLines, minLines)


Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-421-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 456–490)

@Deprecated("Maintained for binary compat", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicText(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
): Unit =
    BasicText(
        text = text,
        modifier = modifier,
        style = style,
        onTextLayout = onTextLayout,
        overflow = overflow,
        softWrap = softWrap,
        maxLines = maxLines,
        minLines = minLines,
        inlineContent = inlineContent,
    )

/** A custom saver that won't save if no selection is active. */
private fun selectionIdSaver(selectionRegistrar: SelectionRegistrar?) =
    Saver<Long, Long>(
        save = { if (selectionRegistrar.hasSelection(it)) it else null },
        restore = { it },
    )

private object EmptyMeasurePolicy : MeasurePolicy {
    private val placementBlock: Placeable.PlacementScope.() -> Unit = {}


Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-456-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 491–525)

    override fun MeasureScope.measure(
        measurables: List<Measurable>,
        constraints: Constraints,
    ): MeasureResult {
        return layout(constraints.maxWidth, constraints.maxHeight, placementBlock = placementBlock)
    }
}

/** Measure policy for inline content and links */
@OptIn(ExperimentalFoundationApi::class)
internal class TextMeasurePolicy(
    private val shouldMeasureLinks: () -> Boolean,
    private val placements: () -> List<Rect?>?,
    private val hasLinks: Boolean,
) : MeasurePolicy {
    override fun MeasureScope.measure(
        measurables: List<Measurable>,
        constraints: Constraints,
    ): MeasureResult {
        val useOptimizedInlineContent =
            ComposeFoundationFlags.isTextLookaheadOptimizationEnabled ||
                ComposeFoundationFlags.isBasicTextInlineContentOptimizationEnabled
        // inline content
        val inlineContentMeasurables =
            if (!useOptimizedInlineContent || hasLinks) {
                measurables.fastFilter { it.parentData !is TextRangeLayoutParentData }
            } else {
                measurables
            }
        val currentPlacements = placements()
        val inlineContentToPlace =
            if (useOptimizedInlineContent) {
                currentPlacements?.fastMapIndexed { index, rect ->
                    // PlaceholderRect will be null if it's ellipsized. In that case, the
                    // corresponding inline children won't be placed, but in lookahead we still

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-491-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 526–560)

                    // measure with empty constraints so LookaheadDelegate has a measureResult if
                    // approach places it.
                    if (rect != null) {
                        inlineContentMeasurables[index].measure(
                            Constraints(
                                maxWidth = floor(rect.width).toInt(),
                                maxHeight = floor(rect.height).toInt(),
                            )
                        )
                    } else {
                        if (isLookingAhead) {
                            inlineContentMeasurables[index].measure(Constraints(0, 0, 0, 0))
                        }
                        null
                    }
                }
            } else {
                null
            }
        val legacyInlineContentToPlace =
            if (!useOptimizedInlineContent) {
                currentPlacements?.fastMapIndexedNotNull { index, rect ->
                    // PlaceholderRect will be null if it's ellipsized. In that case, the
                    // corresponding inline children won't be measured or placed.
                    rect?.let {
                        Pair(
                            inlineContentMeasurables[index].measure(
                                Constraints(
                                    maxWidth = floor(it.width).toInt(),
                                    maxHeight = floor(it.height).toInt(),
                                )
                            ),
                            IntOffset(it.left.fastRoundToInt(), it.top.fastRoundToInt()),
                        )
                    }

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-526-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 561–595)

                }
            } else {
                null
            }

        // links
        val linksToPlace =
            if (!useOptimizedInlineContent || hasLinks) {
                val linksMeasurables = measurables.fastFilter {
                    it.parentData is TextRangeLayoutParentData
                }
                measureWithTextRangeMeasureConstraints(
                    measurables = linksMeasurables,
                    shouldMeasureLinks = shouldMeasureLinks,
                )
            } else {
                null
            }

        return layout(constraints.maxWidth, constraints.maxHeight) {
            // inline content
            if (inlineContentToPlace != null) {
                val latestPlacements = placements() ?: currentPlacements
                for (index in inlineContentToPlace.indices) {
                    val placeable = inlineContentToPlace[index] ?: continue
                    val targetRect = latestPlacements?.getOrNull(index) ?: continue
                    placeable.place(
                        targetRect.left.fastRoundToInt(),
                        targetRect.top.fastRoundToInt(),
                    )
                }
            } else {
                legacyInlineContentToPlace?.fastForEach { (placeable, position) ->
                    placeable.place(position)
                }

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-561-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 596–630)

            }
            // links
            linksToPlace?.fastForEach { (placeable, measureResult) ->
                placeable.place(measureResult?.invoke() ?: IntOffset.Zero)
            }
        }
    }
}

/** Measure policy for links only */
private class LinksTextMeasurePolicy(private val shouldMeasureLinks: () -> Boolean) :
    MeasurePolicy {
    override fun MeasureScope.measure(
        measurables: List<Measurable>,
        constraints: Constraints,
    ): MeasureResult {
        return layout(constraints.maxWidth, constraints.maxHeight) {
            val linksToPlace =
                measureWithTextRangeMeasureConstraints(
                    measurables = measurables,
                    shouldMeasureLinks = shouldMeasureLinks,
                )
            linksToPlace?.fastForEach { (placeable, measureResult) ->
                placeable.place(measureResult?.invoke() ?: IntOffset.Zero)
            }
        }
    }
}

private fun measureWithTextRangeMeasureConstraints(
    measurables: List<Measurable>,
    shouldMeasureLinks: () -> Boolean,
): List<Pair<Placeable, (() -> IntOffset)?>>? {
    return if (shouldMeasureLinks()) {
        val textRangeLayoutMeasureScope = TextRangeLayoutMeasureScope()

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-596-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 631–665)

        measurables.fastMapIndexedNotNull { _, measurable ->
            val rangeMeasurePolicy =
                (measurable.parentData as TextRangeLayoutParentData).measurePolicy
            val rangeMeasureResult =
                with(rangeMeasurePolicy) { textRangeLayoutMeasureScope.measure() }
            val placeable =
                measurable.measure(
                    fitPrioritizingWidth(
                        minWidth = rangeMeasureResult.width,
                        maxWidth = rangeMeasureResult.width,
                        minHeight = rangeMeasureResult.height,
                        maxHeight = rangeMeasureResult.height,
                    )
                )
            Pair(placeable, rangeMeasureResult.place)
        }
    } else {
        null
    }
}

private fun Modifier.textModifier(
    text: AnnotatedString,
    style: TextStyle,
    onTextLayout: ((TextLayoutResult) -> Unit)?,
    overflow: TextOverflow,
    softWrap: Boolean,
    maxLines: Int,
    minLines: Int,
    fontFamilyResolver: FontFamily.Resolver,
    defaultLocaleList: LocaleList,
    placeholders: List<AnnotatedString.Range<Placeholder>>?,
    onPlaceholderLayout: ((List<Rect?>) -> Unit)?,
    selectionController: SelectionController?,
    color: ColorProducer?,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-631-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 666–700)

    onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
    autoSize: TextAutoSize?,
): Modifier {
    if (selectionController == null) {
        val staticTextModifier =
            TextAnnotatedStringElement(
                text,
                style,
                fontFamilyResolver,
                defaultLocaleList,
                onTextLayout,
                overflow,
                softWrap,
                maxLines,
                minLines,
                placeholders,
                onPlaceholderLayout,
                null,
                color,
                autoSize,
                onShowTranslation,
            )
        return this then Modifier /* selection position */ then staticTextModifier
    } else {
        val selectableTextModifier =
            SelectableTextAnnotatedStringElement(
                text,
                style,
                fontFamilyResolver,
                defaultLocaleList,
                onTextLayout,
                overflow,
                softWrap,
                maxLines,
                minLines,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-666-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 701–735)

                placeholders,
                onPlaceholderLayout,
                selectionController,
                color,
                autoSize,
            )
        return this then selectionController.modifier then selectableTextModifier
    }
}

@Composable
private fun LayoutWithLinksAndInlineContent(
    modifier: Modifier,
    text: AnnotatedString,
    onTextLayout: ((TextLayoutResult) -> Unit)?,
    hasInlineContent: Boolean,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    style: TextStyle,
    overflow: TextOverflow,
    softWrap: Boolean,
    maxLines: Int,
    minLines: Int,
    fontFamilyResolver: FontFamily.Resolver,
    defaultLocaleList: LocaleList,
    selectionController: SelectionController?,
    color: ColorProducer?,
    onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
    autoSize: TextAutoSize?,
) {
    val textScope =
        if (text.hasLinks()) {
            remember(text) { TextLinkScope(text) }
        } else null

    // only adds additional span styles to the existing link annotations, doesn't semantically

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-701-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 71–105)

 *
 * For theme integration, use Material [androidx.compose.material3.Text].
 *
 * @param text text to display
 * @param modifier for this layout
 * @param style configuration
 * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
 *   parameter contains paragraph information, size, baselines, and other details. Use this callback
 *   to add decoration or functionality, such as drawing selection
 * @param overflow handling visual overflow
 * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow]
 * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
 *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
 * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
 * @param color to override style color
 * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
 *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
 *   defined in [style]
 * @sample androidx.compose.foundation.samples.TextAutoSizeBasicTextSample
 */
@Composable
public fun BasicText(
    text: String,
    modifier: Modifier = Modifier,
    style: TextStyle = TextStyle.Default,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    color: ColorProducer? = null,
    autoSize: TextAutoSize? = null,
) {

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 736–770)

    // change the text
    val styledText: () -> AnnotatedString =
        if (text.hasLinks()) {
            remember(text, textScope) { { textScope?.applyAnnotators() ?: text } }
        } else {
            { text }
        }

    // do the inline content allocs
    val (placeholders, inlineComposables) =
        if (hasInlineContent) {
            text.resolveInlineContent(inlineContent = inlineContent)
        } else Pair(null, null)

    @OptIn(ExperimentalFoundationApi::class)
    val useOptimizedInlineContent =
        ComposeFoundationFlags.isTextLookaheadOptimizationEnabled ||
            ComposeFoundationFlags.isBasicTextInlineContentOptimizationEnabled

    val measuredPlaceholderPositions =
        if (hasInlineContent && !useOptimizedInlineContent) {
            remember<MutableState<List<Rect?>?>> { mutableStateOf(null) }
        } else null

    val measuredPlaceholderPositionsRef =
        if (hasInlineContent && useOptimizedInlineContent) {
            remember { Ref<List<Rect?>>() }
        } else null

    val onPlaceholderLayout: ((List<Rect?>) -> Unit)? =
        if (hasInlineContent) {
            if (useOptimizedInlineContent) {
                { measuredPlaceholderPositionsRef?.value = it }
            } else {
                { measuredPlaceholderPositions?.value = it }

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-736-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 771–805)

            }
        } else null

    BackgroundTextMeasurement(
        text = text,
        style = style,
        fontFamilyResolver = fontFamilyResolver,
        defaultLocaleList = defaultLocaleList,
        placeholders = placeholders,
        softWrap = softWrap,
    )

    Layout(
        content = {
            textScope?.LinksComposables()
            inlineComposables?.let { InlineChildren(text = text, inlineContents = it) }
        },
        modifier =
            modifier.textModifier(
                text = styledText(),
                style = style,
                onTextLayout = {
                    textScope?.textLayoutResult = it
                    onTextLayout?.invoke(it)
                },
                overflow = overflow,
                softWrap = softWrap,
                maxLines = maxLines,
                minLines = minLines,
                fontFamilyResolver = fontFamilyResolver,
                defaultLocaleList = defaultLocaleList,
                placeholders = placeholders,
                onPlaceholderLayout = onPlaceholderLayout,
                selectionController = selectionController,
                color = color,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-771-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 806–840)

                onShowTranslation = onShowTranslation,
                autoSize = autoSize,
            ),
        measurePolicy =
            if (!hasInlineContent) {
                LinksTextMeasurePolicy(
                    shouldMeasureLinks = { textScope?.let { it.shouldMeasureLinks() } ?: false }
                )
            } else {
                TextMeasurePolicy(
                    shouldMeasureLinks = { textScope?.let { it.shouldMeasureLinks() } ?: false },
                    placements =
                        if (useOptimizedInlineContent) {
                            { measuredPlaceholderPositionsRef?.value }
                        } else {
                            { measuredPlaceholderPositions?.value }
                        },
                    hasLinks = textScope != null,
                )
            },
    )
}

/**
 * This function pre-measures the text on Android platform to warm the platform text layout cache in
 * a background thread before the actual text layout begins.
 */
@Composable
@NonRestartableComposable
internal expect fun BackgroundTextMeasurement(
    text: String,
    style: TextStyle,
    fontFamilyResolver: FontFamily.Resolver,
    defaultLocaleList: LocaleList,
    softWrap: Boolean,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-806-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 841–857)

)

/**
 * This function pre-measures the text on Android platform to warm the platform text layout cache in
 * a background thread before the actual text layout begins.
 */
@Composable
@NonRestartableComposable
internal expect fun BackgroundTextMeasurement(
    text: AnnotatedString,
    style: TextStyle,
    fontFamilyResolver: FontFamily.Resolver,
    defaultLocaleList: LocaleList,
    placeholders: List<AnnotatedString.Range<Placeholder>>?,
    softWrap: Boolean,
)


Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-841-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)
