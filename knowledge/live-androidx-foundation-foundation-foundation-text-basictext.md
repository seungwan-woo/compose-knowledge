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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1016-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 1016
    endLine: 1050
    sha256: ca852aa4ca4a5464d8402d7a1dd36c8c23cd0989e6d8e0529f22734e5840ee7a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              content = {
                  textScope?.LinksComposables()
                  inlineComposables?.let { InlineChildren(text = text, inlineContents = it) }
              },
              modifier =
                  modifier.textModifier(
                      text = styledText(),
                      style = style,
                      styleProvider = styleProvider,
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1051-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 1051
    endLine: 1085
    sha256: f4a74b775b8e817250212cd901507eccd7f2823956746b53a89bb0c1dce75ddc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 106
    endLine: 140
    sha256: f85c83e51cb74cf6cdbd87a2d948ac1e8ef599787905046984b2a26c06c42e18
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1086-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 1086
    endLine: 1090
    sha256: eb520ffd55d8b49033ec7b09f6e3f20168845d5ea14a64e36f67e72a8eb9392e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          defaultLocaleList: LocaleList,
          placeholders: List<AnnotatedString.Range<Placeholder>>?,
          softWrap: Boolean,
      )
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 141
    endLine: 175
    sha256: 076a3c1f7db9559f48be54dae9b18f770f521db1dd70fff52b18a431a59ca428
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      AnnotatedString(text = text),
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 176
    endLine: 210
    sha256: 44732b7b1e24914b3f56bcfe579a3a899e2fe150ec43684ad525ab1d869984b7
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 211
    endLine: 245
    sha256: a15c269850804844dc8c5247f1826762e0637deb10d0752905d71894e63548de
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          color: ColorProducer? = null,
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 246
    endLine: 280
    sha256: 0d3629684930a1a17a4ebdb89b36439dc716f32603fd948990570fb4498fc1d7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  softWrap = softWrap,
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 281
    endLine: 315
    sha256: 17a3ee4c352609f713adf5cf5a30326630878567b8131d6dbca79dc5cfbf469d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  inlineContent = inlineContent,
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
       * Displays text with style resolved dynamically from a lambda.
       *
       * For theme integration, use Material [androidx.compose.material3.Text].
       *
       * Use this overload when style depends on state and changes frequently. Using a lambda prevents
       * full recomposition when the style changes, deferring evaluation to the layout phase:
       * - State reads within [styleProvider] are observed during measurement and trigger a measure pass
       *   when invalidated, skipping recomposition.
       * - Changes to layout-affecting attributes recalculate text layout and invalidate drawing, whereas
       *   changes to draw-only attributes reuse the cached text layout and invalidate drawing.
       *
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 316
    endLine: 350
    sha256: e50d64e4f053d06178e1c59f39d135d8634723c68be8c9c709853e7bd1052aa6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param text text to display
       * @param styleProvider lambda with [TextStyleScope] receiver configuring text attributes
       * @param modifier for this layout
       * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
       *   parameter contains paragraph information, size, baselines, and other details. Use this callback
       *   to add decoration or functionality, such as drawing selection. Note that when using this
       *   overload, [TextLayoutResult.layoutInput]'s [TextStyle] is not guaranteed to contain the real
       *   draw attributes configured in [styleProvider]
       * @param overflow handling visual overflow
       * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow]
       * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
       *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
       * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
       * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
       *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
       *   defined in [styleProvider]
       */
      @Composable
      internal fun BasicText(
          text: String,
          styleProvider: TextStyleScope.() -> Unit,
          modifier: Modifier = Modifier,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          autoSize: TextAutoSize? = null,
      ) {
          validateMinMaxLines(minLines = minLines, maxLines = maxLines)
          val selectionRegistrar = LocalSelectionRegistrar.current
          val selectionController =
              if (selectionRegistrar != null) {
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 351
    endLine: 385
    sha256: f83aec241ffbd6ce2fe2ffa49e68cabe32b1568bab6b3f7904055ba3c912d58b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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

          val finalModifier =
              if (selectionController != null || onTextLayout != null || autoSize != null) {
                  modifier.textModifier(
                      AnnotatedString(text = text),
                      styleProvider = styleProvider,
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
                      onShowTranslation = null,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 36
    endLine: 70
    sha256: 9e7f9534ac43202555a931098a0bf6c9f491f84c7d61019c606a30cbe75eb32c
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
      import androidx.compose.ui.text.TextStyleScope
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-386-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 386
    endLine: 420
    sha256: 0a2c65c7ca2c68817c04e84a2610f9818e637fc8efb9f243d6b9c37d54e8f34d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      autoSize = autoSize,
                  )
              } else {
                  modifier then
                      TextStringSimpleElement(
                          text = text,
                          styleProvider = styleProvider,
                          fontFamilyResolver = fontFamilyResolver,
                          defaultLocaleList = localeList,
                          overflow = overflow,
                          softWrap = softWrap,
                          maxLines = maxLines,
                          minLines = minLines,
                      )
              }
          Layout(finalModifier, EmptyMeasurePolicy)
      }

      /**
       * Displays text with style resolved dynamically from a lambda.
       *
       * For theme integration, use Material [androidx.compose.material3.Text].
       *
       * Use this overload when style depends on state and changes frequently. Using a lambda prevents
       * full recomposition when the style changes, deferring evaluation to the layout phase:
       * - State reads within [styleProvider] are observed during measurement and trigger a measure pass
       *   when invalidated, skipping recomposition.
       * - Changes to layout-affecting attributes recalculate text layout and invalidate drawing, whereas
       *   changes to draw-only attributes reuse the cached text layout and invalidate drawing.
       *
       * @param text text to display
       * @param styleProvider lambda with [TextStyleScope] receiver configuring text attributes
       * @param modifier for this layout
       * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
       *   parameter contains paragraph information, size, baselines, and other details. Use this callback
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-421-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 421
    endLine: 455
    sha256: d5b1888c077e3f557de42a142eaf50fcc2fdfd43e6580b5c74106f6c97a653db
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   to add decoration or functionality, such as drawing selection. Note that when using this
       *   overload, [TextLayoutResult.layoutInput]'s [TextStyle] is not guaranteed to contain the real
       *   draw attributes configured in [styleProvider]
       * @param overflow handling visual overflow
       * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
       *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
       *   space, which may cause it to clip or overflow according to [overflow]
       * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
       *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
       * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
       * @param inlineContent map storing [InlineTextContent] composables that replace specified ranges of
       *   text, embedding them in the layout
       * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
       *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
       *   defined in [styleProvider]
       */
      @Composable
      internal fun BasicText(
          text: AnnotatedString,
          styleProvider: TextStyleScope.() -> Unit,
          modifier: Modifier = Modifier,
          onTextLayout: ((TextLayoutResult) -> Unit)? = null,
          overflow: TextOverflow = TextOverflow.Clip,
          softWrap: Boolean = true,
          maxLines: Int = Int.MAX_VALUE,
          minLines: Int = 1,
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          autoSize: TextAutoSize? = null,
      ) {
          validateMinMaxLines(minLines = minLines, maxLines = maxLines)
          val selectionRegistrar = LocalSelectionRegistrar.current
          val selectionController =
              if (selectionRegistrar != null) {
                  val backgroundSelectionColor = LocalTextSelectionColors.current.backgroundColor
                  val selectableId =
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-456-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 456
    endLine: 490
    sha256: a9529552f43917adaa6685fdb6d2e35860b95f20096eb96e2d55168cf2474721
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
              // this is the same as text: String, use all the early exits
              Layout(
                  modifier =
                      modifier.textModifier(
                          text = text,
                          styleProvider = styleProvider,
                          onTextLayout = onTextLayout,
                          overflow = overflow,
                          softWrap = softWrap,
                          maxLines = maxLines,
                          minLines = minLines,
                          fontFamilyResolver = fontFamilyResolver,
                          defaultLocaleList = localeList,
                          placeholders = null,
                          onPlaceholderLayout = null,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-491-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 491
    endLine: 525
    sha256: 2fb15add533cc80cd7c1cf76bbb1ff40e17bc311628637ef1c2de8795a944fa0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          selectionController = selectionController,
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
                  styleProvider = styleProvider,
                  overflow = overflow,
                  softWrap = softWrap,
                  maxLines = maxLines,
                  minLines = minLines,
                  fontFamilyResolver = fontFamilyResolver,
                  defaultLocaleList = localeList,
                  selectionController = selectionController,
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-526-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 526
    endLine: 560
    sha256: ae8f61584636e935e8251e3819b75790a38a91d1e04b17ed1ca09728f409f2fa
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-561-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 561
    endLine: 595
    sha256: 703a3d8c6e82569e61c82332544d5a789e6199250fba22da61d6c00875da9651
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-596-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 596
    endLine: 630
    sha256: 65a14c6b35c7ea88a2a9d197348a4f4670761d74d80cd9ba11861db45cb568c6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-631-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 631
    endLine: 665
    sha256: 0e7caceab0b9cfb8687b469e2aeb1afd682e2eb7d4fd88622df168370601af0b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-666-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 666
    endLine: 700
    sha256: ca8efd75765139c3deb209ba53c8aa9198b9db0e4be4af89d247525f6fb009e3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-701-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 701
    endLine: 735
    sha256: 569eb132a63d44210b5a072ca728db1b5f6d91bf854c47f7ba28afb1c089605f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: 0937beea8bede1bcd93266d43e8bdb00df41db4b
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 71
    endLine: 105
    sha256: 06aa9913ea8c2652c4f70f32584e5a571615990b2265cf0c18b4e039ede76b4e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * Displays text with semantics and accessibility information.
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-736-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 736
    endLine: 770
    sha256: fea40a251873ba3813017c06a6950b444c9e6ea4bba85fe89288b127e12b337a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-771-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 771
    endLine: 805
    sha256: ec049c2da10dac5d5ae509fc9e00a32e7a2c74946e6d19e3da498c25b76b55c8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-806-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 806
    endLine: 840
    sha256: b3da7c668a8d3eed8f5111984118faaa8977673f3789adcf56d37a611c57a031
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-841-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 841
    endLine: 875
    sha256: 51940e7fa8bf81d8839c18178f58310ec760f059844c8f4408573213d4ca75a5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-876-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 876
    endLine: 910
    sha256: 96f8da67949072ca25ff123e0f7da8ce6c650f4e3baf3a88eb79fae66978769a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      }

      private fun Modifier.textModifier(
          text: AnnotatedString,
          style: TextStyle? = null,
          styleProvider: (TextStyleScope.() -> Unit)? = null,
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
          color: ColorProducer? = null,
          onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
          autoSize: TextAutoSize?,
      ): Modifier {
          if (selectionController == null) {
              val staticTextModifier =
                  TextAnnotatedStringElement(
                      text = text,
                      style = style,
                      styleProvider = styleProvider,
                      fontFamilyResolver = fontFamilyResolver,
                      defaultLocaleList = defaultLocaleList,
                      onTextLayout = onTextLayout,
                      overflow = overflow,
                      softWrap = softWrap,
                      maxLines = maxLines,
                      minLines = minLines,
                      placeholders = placeholders,
                      onPlaceholderLayout = onPlaceholderLayout,
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-911-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 911
    endLine: 945
    sha256: 90ac07bdb2bb32462b58668af74f69d00d984358a0a9c055fae94dd7a4521153
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      selectionController = null,
                      color = color,
                      autoSize = autoSize,
                      onShowTranslation = onShowTranslation,
                  )
              return this then Modifier /* selection position */ then staticTextModifier
          } else {
              val selectableTextModifier =
                  SelectableTextAnnotatedStringElement(
                      text = text,
                      style = style,
                      styleProvider = styleProvider,
                      fontFamilyResolver = fontFamilyResolver,
                      defaultLocaleList = defaultLocaleList,
                      onTextLayout = onTextLayout,
                      overflow = overflow,
                      softWrap = softWrap,
                      maxLines = maxLines,
                      minLines = minLines,
                      placeholders = placeholders,
                      onPlaceholderLayout = onPlaceholderLayout,
                      selectionController = selectionController,
                      color = color,
                      autoSize = autoSize,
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-946-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 946
    endLine: 980
    sha256: 89c08ec7334894ef63489028cc4c034fef6e2ea37580465c5089c9b7b9083774
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          inlineContent: Map<String, InlineTextContent> = mapOf(),
          style: TextStyle? = null,
          styleProvider: (TextStyleScope.() -> Unit)? = null,
          overflow: TextOverflow,
          softWrap: Boolean,
          maxLines: Int,
          minLines: Int,
          fontFamilyResolver: FontFamily.Resolver,
          defaultLocaleList: LocaleList,
          selectionController: SelectionController?,
          color: ColorProducer? = null,
          onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
          autoSize: TextAutoSize?,
      ) {
          val textScope =
              if (text.hasLinks()) {
                  remember(text) { TextLinkScope(text) }
              } else null

          // only adds additional span styles to the existing link annotations, doesn't semantically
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
  - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-981-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt
    startLine: 981
    endLine: 1015
    sha256: 8df8e82b068199dc0bc194f8cd6c0e9c0ae1f28e5d36326de708c42c87f04bae
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
                  }
              } else null

          if (style != null) {
              BackgroundTextMeasurement(
                  text = text,
                  style = style,
                  fontFamilyResolver = fontFamilyResolver,
                  defaultLocaleList = defaultLocaleList,
                  placeholders = placeholders,
                  softWrap = softWrap,
              )
          }

          Layout(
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
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1016
      title: androidx.compose.foundation.text BasicText.kt source (lines 1016–1050)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-1016-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1051
      title: androidx.compose.foundation.text BasicText.kt source (lines 1051–1085)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-1051-source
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
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-1086
      title: androidx.compose.foundation.text BasicText.kt source (lines 1086–1090)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-1086-source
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
      aliases: []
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
      aliases: []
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
      aliases: []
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
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-526-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-561
      title: androidx.compose.foundation.text BasicText.kt source (lines 561–595)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-561-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-596
      title: androidx.compose.foundation.text BasicText.kt source (lines 596–630)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-596-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-631
      title: androidx.compose.foundation.text BasicText.kt source (lines 631–665)
      aliases:
        - androidx.compose.foundation.text.BasicText
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-631-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-666
      title: androidx.compose.foundation.text BasicText.kt source (lines 666–700)
      aliases:
        - androidx.compose.foundation.text.BasicText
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
      title: androidx.compose.foundation.text BasicText.kt source (lines 841–875)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-841-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-876
      title: androidx.compose.foundation.text BasicText.kt source (lines 876–910)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-876-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-911
      title: androidx.compose.foundation.text BasicText.kt source (lines 911–945)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-911-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-946
      title: androidx.compose.foundation.text BasicText.kt source (lines 946–980)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-946-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictext-lines-981
      title: androidx.compose.foundation.text BasicText.kt source (lines 981–1015)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictext-lines-981-source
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

## androidx.compose.foundation.text BasicText.kt source (lines 1016–1050)

        content = {
            textScope?.LinksComposables()
            inlineComposables?.let { InlineChildren(text = text, inlineContents = it) }
        },
        modifier =
            modifier.textModifier(
                text = styledText(),
                style = style,
                styleProvider = styleProvider,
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-1016-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 1051–1085)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-1051-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 106–140)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 1086–1090)

    defaultLocaleList: LocaleList,
    placeholders: List<AnnotatedString.Range<Placeholder>>?,
    softWrap: Boolean,
)


Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-1086-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 141–175)

                AnnotatedString(text = text),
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 176–210)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 211–245)

    color: ColorProducer? = null,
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 246–280)

            softWrap = softWrap,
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 281–315)

            inlineContent = inlineContent,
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
 * Displays text with style resolved dynamically from a lambda.
 *
 * For theme integration, use Material [androidx.compose.material3.Text].
 *
 * Use this overload when style depends on state and changes frequently. Using a lambda prevents
 * full recomposition when the style changes, deferring evaluation to the layout phase:
 * - State reads within [styleProvider] are observed during measurement and trigger a measure pass
 *   when invalidated, skipping recomposition.
 * - Changes to layout-affecting attributes recalculate text layout and invalidate drawing, whereas
 *   changes to draw-only attributes reuse the cached text layout and invalidate drawing.
 *

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 316–350)

 * @param text text to display
 * @param styleProvider lambda with [TextStyleScope] receiver configuring text attributes
 * @param modifier for this layout
 * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
 *   parameter contains paragraph information, size, baselines, and other details. Use this callback
 *   to add decoration or functionality, such as drawing selection. Note that when using this
 *   overload, [TextLayoutResult.layoutInput]'s [TextStyle] is not guaranteed to contain the real
 *   draw attributes configured in [styleProvider]
 * @param overflow handling visual overflow
 * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow]
 * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
 *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
 * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
 * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
 *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
 *   defined in [styleProvider]
 */
@Composable
internal fun BasicText(
    text: String,
    styleProvider: TextStyleScope.() -> Unit,
    modifier: Modifier = Modifier,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    autoSize: TextAutoSize? = null,
) {
    validateMinMaxLines(minLines = minLines, maxLines = maxLines)
    val selectionRegistrar = LocalSelectionRegistrar.current
    val selectionController =
        if (selectionRegistrar != null) {

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 351–385)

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

    val finalModifier =
        if (selectionController != null || onTextLayout != null || autoSize != null) {
            modifier.textModifier(
                AnnotatedString(text = text),
                styleProvider = styleProvider,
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
                onShowTranslation = null,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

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
import androidx.compose.ui.text.TextStyleScope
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 386–420)

                autoSize = autoSize,
            )
        } else {
            modifier then
                TextStringSimpleElement(
                    text = text,
                    styleProvider = styleProvider,
                    fontFamilyResolver = fontFamilyResolver,
                    defaultLocaleList = localeList,
                    overflow = overflow,
                    softWrap = softWrap,
                    maxLines = maxLines,
                    minLines = minLines,
                )
        }
    Layout(finalModifier, EmptyMeasurePolicy)
}

/**
 * Displays text with style resolved dynamically from a lambda.
 *
 * For theme integration, use Material [androidx.compose.material3.Text].
 *
 * Use this overload when style depends on state and changes frequently. Using a lambda prevents
 * full recomposition when the style changes, deferring evaluation to the layout phase:
 * - State reads within [styleProvider] are observed during measurement and trigger a measure pass
 *   when invalidated, skipping recomposition.
 * - Changes to layout-affecting attributes recalculate text layout and invalidate drawing, whereas
 *   changes to draw-only attributes reuse the cached text layout and invalidate drawing.
 *
 * @param text text to display
 * @param styleProvider lambda with [TextStyleScope] receiver configuring text attributes
 * @param modifier for this layout
 * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
 *   parameter contains paragraph information, size, baselines, and other details. Use this callback

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-386-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 421–455)

 *   to add decoration or functionality, such as drawing selection. Note that when using this
 *   overload, [TextLayoutResult.layoutInput]'s [TextStyle] is not guaranteed to contain the real
 *   draw attributes configured in [styleProvider]
 * @param overflow handling visual overflow
 * @param softWrap whether to wrap text at soft line breaks. When true, wraps text to the next line
 *   when it exceeds layout bounds. When false, positions text as if there was unlimited horizontal
 *   space, which may cause it to clip or overflow according to [overflow]
 * @param maxLines maximum number of visible lines. If the text exceeds this value, it is truncated
 *   according to [overflow] and [softWrap]. Requires 1 <= [minLines] <= [maxLines]
 * @param minLines minimum number of visible lines. Requires 1 <= [minLines] <= [maxLines]
 * @param inlineContent map storing [InlineTextContent] composables that replace specified ranges of
 *   text, embedding them in the layout
 * @param autoSize configuration for automatic font size adjustment to fit available space. Warning:
 *   Auto-sizing runs multiple layout passes and may affect performance. Takes precedence over sizes
 *   defined in [styleProvider]
 */
@Composable
internal fun BasicText(
    text: AnnotatedString,
    styleProvider: TextStyleScope.() -> Unit,
    modifier: Modifier = Modifier,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    inlineContent: Map<String, InlineTextContent> = mapOf(),
    autoSize: TextAutoSize? = null,
) {
    validateMinMaxLines(minLines = minLines, maxLines = maxLines)
    val selectionRegistrar = LocalSelectionRegistrar.current
    val selectionController =
        if (selectionRegistrar != null) {
            val backgroundSelectionColor = LocalTextSelectionColors.current.backgroundColor
            val selectableId =

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-421-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 456–490)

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
        // this is the same as text: String, use all the early exits
        Layout(
            modifier =
                modifier.textModifier(
                    text = text,
                    styleProvider = styleProvider,
                    onTextLayout = onTextLayout,
                    overflow = overflow,
                    softWrap = softWrap,
                    maxLines = maxLines,
                    minLines = minLines,
                    fontFamilyResolver = fontFamilyResolver,
                    defaultLocaleList = localeList,
                    placeholders = null,
                    onPlaceholderLayout = null,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-456-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 491–525)

                    selectionController = selectionController,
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
            styleProvider = styleProvider,
            overflow = overflow,
            softWrap = softWrap,
            maxLines = maxLines,
            minLines = minLines,
            fontFamilyResolver = fontFamilyResolver,
            defaultLocaleList = localeList,
            selectionController = selectionController,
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-491-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 526–560)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-526-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 561–595)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-561-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 596–630)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-596-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 631–665)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-631-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 666–700)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-666-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 701–735)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-701-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 71–105)

 * Displays text with semantics and accessibility information.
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/0937beea8bede1bcd93266d43e8bdb00df41db4b/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 736–770)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-736-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 771–805)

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


Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-771-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 806–840)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-806-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 841–875)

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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-841-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 876–910)

}

private fun Modifier.textModifier(
    text: AnnotatedString,
    style: TextStyle? = null,
    styleProvider: (TextStyleScope.() -> Unit)? = null,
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
    color: ColorProducer? = null,
    onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
    autoSize: TextAutoSize?,
): Modifier {
    if (selectionController == null) {
        val staticTextModifier =
            TextAnnotatedStringElement(
                text = text,
                style = style,
                styleProvider = styleProvider,
                fontFamilyResolver = fontFamilyResolver,
                defaultLocaleList = defaultLocaleList,
                onTextLayout = onTextLayout,
                overflow = overflow,
                softWrap = softWrap,
                maxLines = maxLines,
                minLines = minLines,
                placeholders = placeholders,
                onPlaceholderLayout = onPlaceholderLayout,

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-876-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 911–945)

                selectionController = null,
                color = color,
                autoSize = autoSize,
                onShowTranslation = onShowTranslation,
            )
        return this then Modifier /* selection position */ then staticTextModifier
    } else {
        val selectableTextModifier =
            SelectableTextAnnotatedStringElement(
                text = text,
                style = style,
                styleProvider = styleProvider,
                fontFamilyResolver = fontFamilyResolver,
                defaultLocaleList = defaultLocaleList,
                onTextLayout = onTextLayout,
                overflow = overflow,
                softWrap = softWrap,
                maxLines = maxLines,
                minLines = minLines,
                placeholders = placeholders,
                onPlaceholderLayout = onPlaceholderLayout,
                selectionController = selectionController,
                color = color,
                autoSize = autoSize,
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-911-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 946–980)

    inlineContent: Map<String, InlineTextContent> = mapOf(),
    style: TextStyle? = null,
    styleProvider: (TextStyleScope.() -> Unit)? = null,
    overflow: TextOverflow,
    softWrap: Boolean,
    maxLines: Int,
    minLines: Int,
    fontFamilyResolver: FontFamily.Resolver,
    defaultLocaleList: LocaleList,
    selectionController: SelectionController?,
    color: ColorProducer? = null,
    onShowTranslation: ((TextAnnotatedStringNode.TextSubstitutionValue) -> Unit)?,
    autoSize: TextAutoSize?,
) {
    val textScope =
        if (text.hasLinks()) {
            remember(text) { TextLinkScope(text) }
        } else null

    // only adds additional span styles to the existing link annotations, doesn't semantically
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

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-946-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)

## androidx.compose.foundation.text BasicText.kt source (lines 981–1015)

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
            }
        } else null

    if (style != null) {
        BackgroundTextMeasurement(
            text = text,
            style = style,
            fontFamilyResolver = fontFamilyResolver,
            defaultLocaleList = defaultLocaleList,
            placeholders = placeholders,
            softWrap = softWrap,
        )
    }

    Layout(

Sources: [live-androidx-foundation-foundation-foundation-text-basictext-lines-981-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicText.kt)
