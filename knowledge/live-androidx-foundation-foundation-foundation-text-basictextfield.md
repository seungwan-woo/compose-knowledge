---
type: reference
title: androidx.compose.foundation.text BasicTextField.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 1
    endLine: 35
    sha256: 5aa235146018c7236f5f86762ea1ce883ba97f6a28c59f8547b0d645724731dc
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

      package androidx.compose.foundation.text

      import androidx.compose.foundation.ComposeFoundationFlags
      import androidx.compose.foundation.ExperimentalFoundationApi
      import androidx.compose.foundation.ScrollState
      import androidx.compose.foundation.gestures.Orientation
      import androidx.compose.foundation.gestures.ScrollableDefaults
      import androidx.compose.foundation.gestures.scrollable
      import androidx.compose.foundation.interaction.Interaction
      import androidx.compose.foundation.interaction.InteractionSource
      import androidx.compose.foundation.interaction.MutableInteractionSource
      import androidx.compose.foundation.interaction.collectIsFocusedAsState
      import androidx.compose.foundation.layout.Box
      import androidx.compose.foundation.overscroll
      import androidx.compose.foundation.rememberScrollState
      import androidx.compose.foundation.text.contextmenu.modifier.ToolbarRequesterImpl
      import androidx.compose.foundation.text.handwriting.stylusHandwriting
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-100-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 100
    endLine: 134
    sha256: ad25d1fc3b687b4b37d578b31abd2893ca857fd44d27016a09542e321ca99a55
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import kotlinx.coroutines.CoroutineScope
      import kotlinx.coroutines.CoroutineStart
      import kotlinx.coroutines.channels.BufferOverflow
      import kotlinx.coroutines.flow.MutableSharedFlow
      import kotlinx.coroutines.launch

      private object BasicTextFieldDefaults {
          val CursorBrush = SolidColor(Color.Black)
      }

      /**
       * Interactive text input field without decorations.
       *
       * Hoists editing state through [state].
       *
       * To add decorations (such as borders, placeholders, hints, prefixes, or suffixes) and increase the
       * hit target area, use [decorator].
       *
       * To filter or modify input (e.g., limit characters or restrict input patterns), use
       * [InputTransformation].
       *
       * To transform the visual output (e.g., apply password mask or format phone numbers), use
       * [OutputTransformation].
       *
       * To limit height, use [lineLimits].
       *
       * Hoists scroll state via [scrollState] to observe and manipulate scroll position, such as
       * scrolling a searched keyword into view without focusing.
       *
       * @param state holding the editing state
       * @param modifier for this layout
       * @param enabled controls enabled state. If false, field is not editable, focusable, or selectable
       * @param readOnly controls editable state. If true, field cannot be modified but can be focused and
       *   copied
       * @param inputTransformation to transform user changes. Only applies to user-initiated changes
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1021-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 1021
    endLine: 1055
    sha256: 88f9d76adf1679a2c64e4ecc60a34d6e0f14e13d7a12322078754827b4ec6046
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              keyboardOptions = keyboardOptions,
              keyboardActions = keyboardActions,
              singleLine = singleLine,
              minLines = 1,
              maxLines = maxLines,
              visualTransformation = visualTransformation,
              onTextLayout = onTextLayout,
              interactionSource = interactionSource,
              cursorBrush = cursorBrush,
              decorationBox = decorationBox,
          )
      }

      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicTextField(
          value: TextFieldValue,
          onValueChange: (TextFieldValue) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = TextStyle.Default,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions.Default,
          singleLine: Boolean = false,
          maxLines: Int = Int.MAX_VALUE,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          onTextLayout: (TextLayoutResult) -> Unit = {},
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          cursorBrush: Brush = SolidColor(Color.Black),
          decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
              @Composable { innerTextField -> innerTextField() },
      ) {
          BasicTextField(
              value = value,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1056-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 1056
    endLine: 1073
    sha256: 591ae091919454fce1368273bf018ce104ea7000288eb14ecfa52b57cc720ab5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              onValueChange = onValueChange,
              modifier = modifier,
              enabled = enabled,
              readOnly = readOnly,
              textStyle = textStyle,
              keyboardOptions = keyboardOptions,
              keyboardActions = keyboardActions,
              singleLine = singleLine,
              minLines = 1,
              maxLines = maxLines,
              visualTransformation = visualTransformation,
              onTextLayout = onTextLayout,
              interactionSource = interactionSource,
              cursorBrush = cursorBrush,
              decorationBox = decorationBox,
          )
      }
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-135-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 135
    endLine: 169
    sha256: 7933f39db70544375780cc0a65bb142fefd53a9ad82184010a26bc43ec8bb3cd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   (e.g., keyboard input, paste, accessibility), not programmatic updates to [state]. Changing the
       *   transformation applies to the next user edit
       * @param textStyle configuration for text content
       * @param keyboardOptions software keyboard options
       * @param onKeyboardAction run when user triggers IME action
       * @param lineLimits limits for line count and scroll behavior. If set to [SingleLine], the text
       *   field scrolls horizontally and newlines ('\n') are replaced with spaces
       * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
       *   parameter contains paragraph information, size, baselines, and other details. Use this callback
       *   to add decoration or functionality, such as drawing selection
       * @param interactionSource to observe interactions
       * @param cursorBrush to paint the cursor
       * @param outputTransformation to transform output representation
       * @param decorator to add decorations (such as borders, placeholders, hints, or prefixes/suffixes)
       *   around the text field, and increase the hit target area. The decorator receives an
       *   `innerTextField` composable lambda representing the actual text input area, which must not be
       *   called more than once. Not calling it is supported, for example when the decorator draws the
       *   text itself
       * @param scrollState to manage scroll. If [lineLimits] is [SingleLine], the text field scrolls
       *   horizontally. Otherwise, it scrolls vertically
       * @sample androidx.compose.foundation.samples.BasicTextFieldDecoratorSample
       * @sample androidx.compose.foundation.samples.BasicTextFieldCustomInputTransformationSample
       * @sample androidx.compose.foundation.samples.BasicTextFieldWithValueOnValueChangeSample
       */
      // This takes a composable lambda, but it is not primarily a container.
      @Suppress("ComposableLambdaParameterPosition")
      @Composable
      public fun BasicTextField(
          state: TextFieldState,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          inputTransformation: InputTransformation? = null,
          textStyle: TextStyle = TextStyle.Default,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-170-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 170
    endLine: 204
    sha256: 1cee06cba07cf25c2b58de4a0e0705c55ba20358edb93f53db3d837a19cca20c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          onKeyboardAction: KeyboardActionHandler? = null,
          lineLimits: TextFieldLineLimits = TextFieldLineLimits.Default,
          onTextLayout: (Density.(getResult: () -> TextLayoutResult?) -> Unit)? = null,
          interactionSource: MutableInteractionSource? = null,
          cursorBrush: Brush = BasicTextFieldDefaults.CursorBrush,
          outputTransformation: OutputTransformation? = null,
          decorator: TextFieldDecorator? = null,
          scrollState: ScrollState = rememberScrollState(),
          // Last parameter must not be a function unless it's intended to be commonly used as a trailing
          // lambda.
      ) {
          BasicTextField(
              state = state,
              modifier = modifier,
              enabled = enabled,
              readOnly = readOnly,
              inputTransformation = inputTransformation,
              textStyle = textStyle,
              keyboardOptions = keyboardOptions,
              onKeyboardAction = onKeyboardAction,
              lineLimits = lineLimits,
              onTextLayout = onTextLayout,
              interactionSource = interactionSource,
              cursorBrush = cursorBrush,
              codepointTransformation = null,
              outputTransformation = outputTransformation,
              decorator = decorator,
              scrollState = scrollState,
              isPassword = false,
          )
      }

      /**
       * Internal core text field that accepts a [CodepointTransformation].
       *
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-205-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 205
    endLine: 239
    sha256: 29381a3611cceb5579c93bb6cc91b86ffc69d0e0a717a38f1e757585b31bf452
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param codepointTransformation Visual transformation interface that provides a 1-to-1 mapping of
       *   codepoints.
       */
      // This takes a composable lambda, but it is not primarily a container.
      @Suppress("ComposableLambdaParameterPosition")
      @Composable
      internal fun BasicTextField(
          state: TextFieldState,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          inputTransformation: InputTransformation? = null,
          textStyle: TextStyle = TextStyle.Default,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          onKeyboardAction: KeyboardActionHandler? = null,
          lineLimits: TextFieldLineLimits = TextFieldLineLimits.Default,
          onTextLayout: (Density.(getResult: () -> TextLayoutResult?) -> Unit)? = null,
          interactionSource: MutableInteractionSource? = null,
          cursorBrush: Brush = BasicTextFieldDefaults.CursorBrush,
          codepointTransformation: CodepointTransformation? = null,
          outputTransformation: OutputTransformation? = null,
          decorator: TextFieldDecorator? = null,
          scrollState: ScrollState = rememberScrollState(),
          isPassword: Boolean = false,
          // Last parameter must not be a function unless it's intended to be commonly used as a trailing
          // lambda.
      ) {
          val density = LocalDensity.current
          val layoutDirection = LocalLayoutDirection.current
          val singleLine = lineLimits == SingleLine
          // We're using this to communicate focus state to cursor for now.
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          val orientation = if (singleLine) Orientation.Horizontal else Orientation.Vertical
          val stylusHandwritingTrigger = remember {
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-240-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 240
    endLine: 274
    sha256: d57858d19fb0186b1f5b7417ab796b9b37f7b92f3b4810528f9261712ca23216
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              MutableSharedFlow<Unit>(replay = 1, onBufferOverflow = BufferOverflow.DROP_LATEST)
          }

          @OptIn(ExperimentalFoundationApi::class)
          val transformedState =
              remember(state, singleLine, codepointTransformation, outputTransformation) {
                  if (
                      ComposeFoundationFlags.isBasicTextFieldOutputTransformationOnlyEnabled &&
                          codepointTransformation == null
                  ) {
                      // If the TextField is both configured to be singleLine and given an
                      // OutputTransformation, we should combine them where SingleLine transformation
                      // works after the given OutputTransformation.
                      val appliedOutputTransformation =
                          if (singleLine && outputTransformation != null) {
                              SingleLineOutputTransformation.wrap(outputTransformation)
                          } else if (singleLine && outputTransformation == null) {
                              SingleLineOutputTransformation
                          } else {
                              outputTransformation
                          }
                      TransformedTextFieldState(
                          textFieldState = state,
                          inputTransformation = inputTransformation,
                          codepointTransformation = null,
                          outputTransformation = appliedOutputTransformation,
                      )
                  } else {
                      // First prefer provided codepointTransformation if not null, e.g.
                      // BasicSecureTextField would send PasswordTransformation. Second, apply a
                      // SingleLineCodepointTransformation if text field is configured to be single line.
                      // Else, don't apply any visual transformation.
                      val appliedCodepointTransformation =
                          codepointTransformation
                              ?: SingleLineCodepointTransformation.takeIf { singleLine }
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-275-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 275
    endLine: 309
    sha256: c39dd85dbf57c40f8228af59fa5506b6160b61582fb8fc210cc8bb28f3b51440
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      TransformedTextFieldState(
                          textFieldState = state,
                          inputTransformation = inputTransformation,
                          codepointTransformation = appliedCodepointTransformation,
                          outputTransformation = outputTransformation,
                      )
                  }
              }

          // Invalidate textLayoutState if TextFieldState itself has changed, since TextLayoutState
          // would be carrying an invalid TextFieldState in its nonMeasureInputs.
          val textLayoutState = remember(transformedState) { TextLayoutState() }

          // InputTransformation.keyboardOptions might be backed by Snapshot state.
          // Read in a restartable composable scope to make sure the resolved value is always up-to-date.
          val resolvedKeyboardOptions =
              keyboardOptions.fillUnspecifiedValuesWith(inputTransformation?.keyboardOptions)
          val isPasswordInput = isPassword || resolvedKeyboardOptions.keyboardType.isPassword()
          val isPasswordInputState = rememberUpdatedState(isPasswordInput)

          val coroutineScope = rememberCoroutineScope()
          @OptIn(ExperimentalFoundationApi::class)
          val platformSelectionBehaviors =
              if (ComposeFoundationFlags.isSmartSelectionEnabled && !isPasswordInput) {
                  val resolvedLocaleList = textStyle.localeList ?: LocalLocaleList.current
                  rememberPlatformSelectionBehaviors(SelectedTextType.EditableText, resolvedLocaleList)
              } else {
                  null
              }
          val toolbarRequester = remember { ToolbarRequesterImpl() }
          val currentClipboard = LocalClipboard.current
          val textFieldSelectionState =
              remember(transformedState) {
                  TextFieldSelectionState(
                      textFieldState = transformedState,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-310-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 310
    endLine: 344
    sha256: 9fca555839d3f14a65f491df899ed7bd1fba03da56d839ba7a1659a96b9d448c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      textLayoutState = textLayoutState,
                      density = density,
                      enabled = enabled,
                      readOnly = readOnly,
                      isPassword = isPassword,
                      toolbarRequester = toolbarRequester,
                      coroutineScope = coroutineScope,
                      platformSelectionBehaviors = platformSelectionBehaviors,
                      clipboard = currentClipboard,
                  )
              }
          val currentHapticFeedback = LocalHapticFeedback.current
          val currentTextToolbar = LocalTextToolbar.current

          val textToolbarHandler =
              remember(coroutineScope, currentTextToolbar) {
                  object : TextToolbarHandler {
                      override suspend fun showTextToolbar(
                          selectionState: TextFieldSelectionState,
                          rect: Rect,
                      ) =
                          with(selectionState) {
                              selectionState.updateClipboardEntry()
                              currentTextToolbar.showMenu(
                                  rect = rect,
                                  onCopyRequested =
                                      menuItem(canShowCopyMenuItem(), TextToolbarState.None) {
                                          coroutineScope.launch(start = CoroutineStart.UNDISPATCHED) {
                                              copy()
                                          }
                                      },
                                  onPasteRequested =
                                      menuItem(canShowPasteMenuItem(), TextToolbarState.None) {
                                          coroutineScope.launch(start = CoroutineStart.UNDISPATCHED) {
                                              paste()
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-345-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 345
    endLine: 379
    sha256: b0763d5e10d5bc2f075e0e5f7a2e69b41ea3ea2b7c6749a6f3b3aa4884e8209a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                          }
                                      },
                                  onCutRequested =
                                      menuItem(canShowCutMenuItem(), TextToolbarState.None) {
                                          coroutineScope.launch(start = CoroutineStart.UNDISPATCHED) {
                                              cut()
                                          }
                                      },
                                  onSelectAllRequested =
                                      menuItem(canShowSelectAllMenuItem(), TextToolbarState.Selection) {
                                          selectAll()
                                      },
                                  onAutofillRequested =
                                      menuItem(canShowAutofillMenuItem(), TextToolbarState.None) {
                                          autofill()
                                      },
                              )
                          }

                      override fun hideTextToolbar() {
                          if (currentTextToolbar.status == TextToolbarStatus.Shown) {
                              currentTextToolbar.hide()
                          }
                      }
                  }
              }

          SideEffect {
              // These properties are not backed by snapshot state, so they can't be updated directly in
              // composition.
              transformedState.update(inputTransformation)

              textFieldSelectionState.update(
                  hapticFeedBack = currentHapticFeedback,
                  clipboard = currentClipboard,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: eb1efed658db573673a1e8bc5f9beaa131cac0e2
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 36
    endLine: 64
    sha256: 41622c0e9db9ac91d4196ce8fb64a4a21bf5f09ed9dde8d1046a17373e524db5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.foundation.text.input.InputTransformation
      import androidx.compose.foundation.text.input.KeyboardActionHandler
      import androidx.compose.foundation.text.input.OutputTransformation
      import androidx.compose.foundation.text.input.TextFieldDecorator
      import androidx.compose.foundation.text.input.TextFieldLineLimits
      import androidx.compose.foundation.text.input.TextFieldLineLimits.MultiLine
      import androidx.compose.foundation.text.input.TextFieldLineLimits.SingleLine
      import androidx.compose.foundation.text.input.TextFieldState
      import androidx.compose.foundation.text.input.internal.CodepointTransformation
      import androidx.compose.foundation.text.input.internal.SingleLineCodepointTransformation
      import androidx.compose.foundation.text.input.internal.SingleLineOutputTransformation
      import androidx.compose.foundation.text.input.internal.TextFieldCoreModifier
      import androidx.compose.foundation.text.input.internal.TextFieldDecoratorModifier
      import androidx.compose.foundation.text.input.internal.TextFieldTextLayoutModifier
      import androidx.compose.foundation.text.input.internal.TextLayoutState
      import androidx.compose.foundation.text.input.internal.TransformedTextFieldState
      import androidx.compose.foundation.text.input.internal.collectIsDragAndDropHoveredAsState
      import androidx.compose.foundation.text.input.internal.selection.TextFieldSelectionState
      import androidx.compose.foundation.text.input.internal.selection.TextFieldSelectionState.InputType
      import androidx.compose.foundation.text.input.internal.selection.TextToolbarHandler
      import androidx.compose.foundation.text.input.internal.selection.TextToolbarState
      import androidx.compose.foundation.text.input.internal.selection.addBasicTextFieldTextContextMenuComponents
      import androidx.compose.foundation.text.input.internal.selection.menuItem
      import androidx.compose.foundation.text.selection.SelectedTextType
      import androidx.compose.foundation.text.selection.SelectionHandle
      import androidx.compose.foundation.text.selection.rememberPlatformSelectionBehaviors
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.DisposableEffect
      import androidx.compose.runtime.SideEffect
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-380-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 380
    endLine: 414
    sha256: 5cd5228c35b7e08f8828d8e2459901be169332ca7c81ed1959bc897702cf0e24
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  density = density,
                  enabled = enabled,
                  readOnly = readOnly,
                  isPassword = isPassword,
                  showTextToolbar = textToolbarHandler,
                  platformSelectionBehaviors = platformSelectionBehaviors,
              )
          }

          DisposableEffect(textFieldSelectionState) { onDispose { textFieldSelectionState.dispose() } }

          val overscrollEffect = rememberTextFieldOverscrollEffect()

          val handwritingEnabled = !isPasswordInput
          val dragInputType = textFieldSelectionState.directDragGestureInitiator
          val decorationModifiers =
              modifier
                  .stylusHandwriting(enabled, handwritingEnabled) {
                      // If this is a password field, we can't trigger handwriting.
                      // The expected behavior is 1) request focus 2) show software keyboard.
                      // Note: TextField will show software keyboard automatically when it
                      // gain focus. 3) show a toast message telling that handwriting is not
                      // supported for password fields. TODO(b/335294152)
                      if (handwritingEnabled) {
                          // Send the handwriting start signal to platform.
                          // The editor should send the signal when it is focused or is about
                          // to gain focus, Here are more details:
                          //   1) if the editor already has an active input session, the
                          //   platform handwriting service should already listen to this flow
                          //   and it'll start handwriting right away.
                          //
                          //   2) if the editor is not focused, but it'll be focused and
                          //   create a new input session, one handwriting signal will be
                          //   replayed when the platform collect this flow. And the platform
                          //   should trigger handwriting accordingly.
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-415-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 415
    endLine: 449
    sha256: 1253a8f24b5655dc2e30f3a46a6a6050b8f3a95430fb51bfe3ac7e64d37b2a64
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          stylusHandwritingTrigger.tryEmit(Unit)
                      }
                  }
                  .then(
                      // semantics + some focus + input session + touch to focus
                      TextFieldDecoratorModifier(
                          textFieldState = transformedState,
                          textLayoutState = textLayoutState,
                          textFieldSelectionState = textFieldSelectionState,
                          filter = inputTransformation,
                          enabled = enabled,
                          readOnly = readOnly,
                          keyboardOptions = resolvedKeyboardOptions,
                          keyboardActionHandler = onKeyboardAction,
                          singleLine = singleLine,
                          interactionSource = interactionSource,
                          isPassword = isPassword,
                          stylusHandwritingTrigger = stylusHandwritingTrigger,
                      )
                  )
                  .scrollable(
                      state = scrollState,
                      orientation = orientation,
                      // Disable scroll only for touch; allow mouse-wheel scrolling while selecting
                      enabled = enabled && (dragInputType != InputType.Touch),
                      reverseDirection =
                          ScrollableDefaults.reverseDirection(
                              layoutDirection = layoutDirection,
                              orientation = orientation,
                              reverseScrolling = false,
                          ),
                      interactionSource = interactionSource,
                      overscrollEffect = overscrollEffect,
                  )
                  .pointerHoverIcon(PointerIcon.Text)
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-450-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 450
    endLine: 484
    sha256: c8db4b14c6e563545106a89632e2f2b90549144de359e253492dbbcc9d3e7b2b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  .addContextMenuComponents(textFieldSelectionState, coroutineScope, isPasswordInputState)
                  .textFieldOverlay(transformedState, keyboardOptions, interactionSource)

          Box(decorationModifiers, propagateMinConstraints = true) {
              ContextMenuArea(textFieldSelectionState, enabled) {
                  val nonNullDecorator = decorator ?: DefaultTextFieldDecorator
                  nonNullDecorator.Decoration {
                      val isFocused by interactionSource.collectIsFocusedAsState()
                      val isDragHovered by interactionSource.collectIsDragAndDropHoveredAsState()
                      val windowInfo = LocalWindowInfo.current
                      val isWindowAndTextFieldFocused by
                          remember(interactionSource, windowInfo) {
                              // Using derived state here to avoid recomposing when window focus is
                              // obtained after the initial focus.
                              computedStateOf { isFocused && windowInfo.isWindowFocused }
                          }

                      rememberClipboardEventsHandler(
                          isEnabled = isFocused,
                          onPaste = { textFieldSelectionState.onPasteEvent(it) },
                          onCopy = { textFieldSelectionState.copyWithResult() },
                          onCut = { textFieldSelectionState.cutWithResult() },
                      )

                      val minLines: Int
                      val maxLines: Int
                      if (lineLimits is MultiLine) {
                          minLines = lineLimits.minHeightInLines
                          maxLines = lineLimits.maxHeightInLines
                      } else {
                          minLines = 1
                          maxLines = 1
                      }

                      val textFieldSize =
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-485-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 485
    endLine: 519
    sha256: 9a8f3fe75459b625a2ecb09f4fc5a62aef39ce9f02470b14ad72bf3c3659dbd0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          Modifier.textFieldSize(
                              textStyle = textStyle,
                              singleLineHeightProvider = textLayoutState,
                              minLines = minLines,
                              maxLines = maxLines,
                              useSingleLineHeightProvider = singleLine,
                              unboundedWidth = singleLine,
                          )
                      Box(
                          propagateMinConstraints = true,
                          modifier =
                              textFieldSize
                                  .clipToBounds()
                                  .overscroll(overscrollEffect)
                                  .then(
                                      TextFieldCoreModifier(
                                          isFocused = isWindowAndTextFieldFocused,
                                          isDragHovered = isDragHovered,
                                          isTouchDragInProgress = dragInputType == InputType.Touch,
                                          textLayoutState = textLayoutState,
                                          textFieldState = transformedState,
                                          textFieldSelectionState = textFieldSelectionState,
                                          cursorBrush = cursorBrush,
                                          writeable = enabled && !readOnly,
                                          scrollState = scrollState,
                                          orientation = orientation,
                                          toolbarRequester = toolbarRequester,
                                          platformSelectionBehaviors = platformSelectionBehaviors,
                                      )
                                  ),
                      ) {
                          Box(
                              modifier =
                                  TextFieldTextLayoutModifier(
                                      textLayoutState = textLayoutState,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-520-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 520
    endLine: 554
    sha256: a575ec8ae8ec89bd1eee8cbd5bf81d5421d0c14a78829606ce2d57d338a2f13e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                      textFieldState = transformedState,
                                      textStyle = textStyle,
                                      singleLine = singleLine,
                                      onTextLayout = onTextLayout,
                                      keyboardOptions = resolvedKeyboardOptions,
                                  )
                          )

                          if (
                              enabled &&
                                  isWindowAndTextFieldFocused &&
                                  textFieldSelectionState.isDirectTouchInteraction
                          ) {
                              TextFieldSelectionHandles(selectionState = textFieldSelectionState)
                              if (!readOnly) {
                                  TextFieldCursorHandle(selectionState = textFieldSelectionState)
                              }
                          }
                      }
                  }
              }
          }
      }

      /**
       * A modifier that can be used to determine the location and state of the text field. It is used on
       * multiplatform, where knowledge of the text field's state and location is required in order to
       * support platform-dependent features such as VoiceOver or Autofill (password autofill, one-time
       * codes, etc.).
       */
      internal expect fun Modifier.textFieldOverlay(
          transformedState: TransformedTextFieldState,
          keyboardOptions: KeyboardOptions,
          interactionSource: InteractionSource,
      ): Modifier
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-555-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 555
    endLine: 589
    sha256: 8547069f313d2fdb52d83235ccfe55351d2c1c777bbe8c99ae641d29528c1916
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      @OptIn(ExperimentalFoundationApi::class)
      private fun Modifier.addContextMenuComponents(
          textFieldSelectionState: TextFieldSelectionState,
          coroutineScope: CoroutineScope,
          isPassword: State<Boolean>,
      ): Modifier =
          if (ComposeFoundationFlags.isNewContextMenuEnabled)
              addBasicTextFieldTextContextMenuComponents(
                  textFieldSelectionState,
                  coroutineScope,
                  isPassword,
              )
          else this

      @Composable
      internal fun TextFieldCursorHandle(selectionState: TextFieldSelectionState) {
          // Does not recompose if only position of the handle changes.
          val cursorHandleVisible by
              remember(selectionState) {
                  derivedStateOf { selectionState.getCursorHandleState(includePosition = false).visible }
              }
          if (cursorHandleVisible) {
              CursorHandle(
                  offsetProvider = {
                      selectionState.getCursorHandleState(includePosition = true).position
                  },
                  modifier =
                      Modifier.pointerInput(selectionState) {
                          with(selectionState) { cursorHandleGestures() }
                      },
                  minTouchTargetSize = MinTouchTargetSizeForHandles,
              )
          }
      }
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-590-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 590
    endLine: 624
    sha256: 363657d89ba857f200a0761203a8cddb8a6e87824a1c4b0ce334ecb23ea75bd7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      @Composable
      internal fun TextFieldSelectionHandles(selectionState: TextFieldSelectionState) {
          // Does not recompose if only position of the handle changes.
          val startHandleState by
              remember(selectionState) {
                  derivedStateOf {
                      selectionState.getSelectionHandleState(
                          isStartHandle = true,
                          includePosition = false,
                      )
                  }
              }
          // Read once here to avoid repeating derived state reads
          val startHandle = startHandleState
          if (startHandle.visible) {
              SelectionHandle(
                  offsetProvider = {
                      selectionState
                          .getSelectionHandleState(isStartHandle = true, includePosition = true)
                          .position
                  },
                  isStartHandle = true,
                  direction = startHandle.direction,
                  handlesCrossed = startHandle.handlesCrossed,
                  modifier =
                      Modifier.pointerInput(selectionState) {
                          with(selectionState) { selectionHandleGestures(true) }
                      },
                  lineHeight = startHandle.lineHeight,
                  minTouchTargetSize = MinTouchTargetSizeForHandles,
              )
          }

          // Does not recompose if only position of the handle changes.
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-625-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 625
    endLine: 659
    sha256: f51db2e0a7ff7cf843a85528533ca4084b6b128ab8617761b9824b92ed1d567c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val endHandleState by
              remember(selectionState) {
                  derivedStateOf {
                      selectionState.getSelectionHandleState(
                          isStartHandle = false,
                          includePosition = false,
                      )
                  }
              }
          // Read once here to avoid repeating derived state reads
          val endHandle = endHandleState
          if (endHandle.visible) {
              SelectionHandle(
                  offsetProvider = {
                      selectionState
                          .getSelectionHandleState(isStartHandle = false, includePosition = true)
                          .position
                  },
                  isStartHandle = false,
                  direction = endHandle.direction,
                  handlesCrossed = endHandle.handlesCrossed,
                  modifier =
                      Modifier.pointerInput(selectionState) {
                          with(selectionState) { selectionHandleGestures(false) }
                      },
                  lineHeight = endHandle.lineHeight,
                  minTouchTargetSize = MinTouchTargetSizeForHandles,
              )
          }
      }

      private val DefaultTextFieldDecorator = TextFieldDecorator { it() }

      /**
       * Defines a minimum touch target area size for Selection and Cursor handles.
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-65-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 65
    endLine: 99
    sha256: 27d3802180049a62e9b29fc0a8447e5a1b3fba8a7eef53f80f356c003bd6810e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.State
      import androidx.compose.runtime.computedStateOf
      import androidx.compose.runtime.derivedStateOf
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.mutableStateOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.rememberCoroutineScope
      import androidx.compose.runtime.rememberUpdatedState
      import androidx.compose.runtime.setValue
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.draw.clipToBounds
      import androidx.compose.ui.geometry.Rect
      import androidx.compose.ui.graphics.Brush
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.SolidColor
      import androidx.compose.ui.input.pointer.PointerIcon
      import androidx.compose.ui.input.pointer.pointerHoverIcon
      import androidx.compose.ui.input.pointer.pointerInput
      import androidx.compose.ui.platform.LocalClipboard
      import androidx.compose.ui.platform.LocalDensity
      import androidx.compose.ui.platform.LocalHapticFeedback
      import androidx.compose.ui.platform.LocalLayoutDirection
      import androidx.compose.ui.platform.LocalLocaleList
      import androidx.compose.ui.platform.LocalTextToolbar
      import androidx.compose.ui.platform.LocalWindowInfo
      import androidx.compose.ui.platform.TextToolbarStatus
      import androidx.compose.ui.text.TextLayoutResult
      import androidx.compose.ui.text.TextStyle
      import androidx.compose.ui.text.input.ImeAction
      import androidx.compose.ui.text.input.KeyboardType
      import androidx.compose.ui.text.input.TextFieldValue
      import androidx.compose.ui.text.input.VisualTransformation
      import androidx.compose.ui.unit.Density
      import androidx.compose.ui.unit.DpSize
      import androidx.compose.ui.unit.dp
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-660-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 660
    endLine: 694
    sha256: 96a8e4d1805bf7cb37d3cf2f170c50ea85fa5742df1d4797c320e84427e5a712
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * Although BasicTextField is not part of Material spec, this accessibility feature is important
       * enough to be included at foundation layer, and also TextField cannot change selection handles
       * provided by BasicTextField to somehow achieve this accessibility requirement.
       *
       * This value is adopted from Android platform's TextView implementation.
       */
      private val MinTouchTargetSizeForHandles
          get() = DpSize(40.dp, 40.dp)

      /**
       * Basic composable that enables users to edit text via hardware or software keyboard, but provides
       * no decorations like hint or placeholder.
       *
       * Whenever the user edits the text, [onValueChange] is called with the most up to date state
       * represented by [String] with which developer is expected to update their state.
       *
       * Unlike [TextFieldValue] overload, this composable does not let the developer control selection,
       * cursor and text composition information. Please check [TextFieldValue] and corresponding
       * [BasicTextField] overload for more information.
       *
       * It is crucial that the value provided to the [onValueChange] is fed back into [BasicTextField] in
       * order to actually display and continue to edit that text in the field. The value you feed back
       * into the field may be different than the one provided to the [onValueChange] callback, however
       * the following caveats apply:
       * - The new value must be provided to [BasicTextField] immediately (i.e. by the next frame), or the
       *   text field may appear to glitch, e.g. the cursor may jump around. For more information about
       *   this requirement, see
       *   [this article](https://developer.android.com/jetpack/compose/text/user-input#state-practices).
       * - The value fed back into the field may be different from the one passed to [onValueChange],
       *   although this may result in the input connection being restarted, which can make the keyboard
       *   flicker for the user. This is acceptable when you're using the callback to, for example, filter
       *   out certain types of input, but should probably not be done on every update when entering
       *   freeform text.
       *
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-695-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 695
    endLine: 729
    sha256: 72c9ef830fe97f86544d0a376ede3c4125c0d25ad98e775562dc1ee987e08bb6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * This composable provides basic text editing functionality, however does not include any
       * decorations such as borders, hints/placeholder. A design system based implementation such as
       * Material Design Filled text field is typically what is needed to cover most of the needs. This
       * composable is designed to be used when a custom implementation for different design system is
       * needed.
       *
       * Example usage:
       *
       * @sample androidx.compose.foundation.samples.BasicTextFieldWithStringSample
       *
       * For example, if you need to include a placeholder in your TextField, you can write a composable
       * using the decoration box like this:
       *
       * @sample androidx.compose.foundation.samples.PlaceholderBasicTextFieldSample
       *
       * If you want to add decorations to your text field, such as icon or similar, and increase the hit
       * target area, use the decoration box:
       *
       * @sample androidx.compose.foundation.samples.TextFieldWithIconSample
       *
       * In order to create formatted text field, for example for entering a phone number or a social
       * security number, use a [visualTransformation] parameter. Below is the example of the text field
       * for entering a credit card number:
       *
       * @sample androidx.compose.foundation.samples.CreditCardSample
       *
       * Note: This overload does not support [KeyboardOptions.showKeyboardOnFocus].
       *
       * @param value the input [String] text to be shown in the text field
       * @param onValueChange the callback that is triggered when the input service updates the text. An
       *   updated text comes as a parameter of the callback
       * @param modifier optional [Modifier] for this text field.
       * @param enabled controls the enabled state of the [BasicTextField]. When `false`, the text field
       *   will be neither editable nor focusable, the input of the text field will not be selectable
       * @param readOnly controls the editable state of the [BasicTextField]. When `true`, the text field
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-730-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 730
    endLine: 755
    sha256: 4ac40fdd36de1120245a2c92dea91fc2595bd980127a850de4d0d01e045fc97e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   can not be modified, however, a user can focus it and copy text from it. Read-only text fields
       *   are usually used to display pre-filled forms that user can not edit
       * @param textStyle Style configuration that applies at character level such as color, font etc.
       * @param keyboardOptions software keyboard options that contains configuration such as
       *   [KeyboardType] and [ImeAction].
       * @param keyboardActions when the input service emits an IME action, the corresponding callback is
       *   called. Note that this IME action may be different from what you specified in
       *   [KeyboardOptions.imeAction].
       * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
       *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
       *   return key as the [ImeAction]. [maxLines] and [minLines] are ignored as both are automatically
       *   set to 1.
       * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param minLines the minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param visualTransformation The visual transformation filter for changing the visual
       *   representation of the input. By default no visual transformation is applied.
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
       *   functionality to the text. For example, to draw a cursor or selection around the text.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this text field. You can use this to change the text field's
       *   appearance or preview the text field in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-756-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 756
    endLine: 790
    sha256: f3e021cb26d77b176445ba0dcd42d7c7165af82a4f7183c86f802c0d2b63dcba
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param cursorBrush [Brush] to paint cursor with. If [SolidColor] with [Color.Unspecified]
       *   provided, there will be no cursor drawn
       * @param decorationBox Composable lambda that allows to add decorations around text field, such as
       *   icon, placeholder, helper messages or similar, and automatically increase the hit target area
       *   of the text field. To allow you to control the placement of the inner text field relative to
       *   your decorations, the text field implementation will pass in a framework-controlled composable
       *   parameter "innerTextField" to the decorationBox lambda you provide. You must call
       *   innerTextField exactly once.
       */
      @Deprecated(
          "Use the BasicTextField(state: TextFieldState, ...) overload instead. To migrate: " +
              "create a TextFieldState via rememberTextFieldState(initialText) in composition or " +
              "TextFieldState(initialText) in a state holder; read text from state.text and update " +
              "it programmatically via state.edit { ... } or state.setTextAndPlaceCursorAtEnd(text); " +
              "observe text changes for side effects via snapshotFlow { state.text }.collect { ... }; " +
              "and replace onValueChange input filtering with InputTransformation, visualTransformation " +
              "with OutputTransformation (or BasicSecureTextField for passwords), singleLine/maxLines/" +
              "minLines with TextFieldLineLimits, decorationBox with TextFieldDecorator, and " +
              "keyboardActions with KeyboardActionHandler. See " +
              "https://developer.android.com/develop/ui/compose/text/migrate-state-based for full " +
              "migration guidance."
      )
      @Composable
      public fun BasicTextField(
          value: String,
          onValueChange: (String) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = TextStyle.Default,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions.Default,
          singleLine: Boolean = false,
          maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
          minLines: Int = 1,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-791-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 791
    endLine: 825
    sha256: 61080d1d26ad95471b582e5bbfe925bdecb3da1e5136da1ff95e442aaba62f5b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          visualTransformation: VisualTransformation = VisualTransformation.None,
          onTextLayout: (TextLayoutResult) -> Unit = {},
          interactionSource: MutableInteractionSource? = null,
          cursorBrush: Brush = SolidColor(Color.Black),
          decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
              @Composable { innerTextField -> innerTextField() },
      ) {
          // Holds the latest internal TextFieldValue state. We need to keep it to have the correct value
          // of the composition.
          var textFieldValueState by remember { mutableStateOf(TextFieldValue(text = value)) }
          // Holds the latest TextFieldValue that BasicTextField was recomposed with. We couldn't simply
          // pass `TextFieldValue(text = value)` to the CoreTextField because we need to preserve the
          // composition.
          val textFieldValue = textFieldValueState.copy(text = value)

          SideEffect {
              if (
                  textFieldValue.selection != textFieldValueState.selection ||
                      textFieldValue.composition != textFieldValueState.composition
              ) {
                  textFieldValueState = textFieldValue
              }
          }
          // Last String value that either text field was recomposed with or updated in the onValueChange
          // callback. We keep track of it to prevent calling onValueChange(String) for same String when
          // CoreTextField's onValueChange is called multiple times without recomposition in between.
          var lastTextValue by remember(value) { mutableStateOf(value) }

          CoreTextField(
              value = textFieldValue,
              onValueChange = { newTextFieldValueState ->
                  textFieldValueState = newTextFieldValueState

                  val stringChangedSinceLastInvocation = lastTextValue != newTextFieldValueState.text
                  lastTextValue = newTextFieldValueState.text
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-826-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 826
    endLine: 860
    sha256: e3b53ba2a0f8cb0d1be156917ca2a8ecc4efdf9a054de4f04d091e78fc9da531
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
                  if (stringChangedSinceLastInvocation) {
                      onValueChange(newTextFieldValueState.text)
                  }
              },
              modifier = modifier,
              textStyle = textStyle,
              visualTransformation = visualTransformation,
              onTextLayout = onTextLayout,
              interactionSource = interactionSource,
              cursorBrush = cursorBrush,
              imeOptions = keyboardOptions.toImeOptions(singleLine = singleLine),
              keyboardActions = keyboardActions,
              softWrap = !singleLine,
              minLines = if (singleLine) 1 else minLines,
              maxLines = if (singleLine) 1 else maxLines,
              decorationBox = decorationBox,
              enabled = enabled,
              readOnly = readOnly,
          )
      }

      /**
       * Basic composable that enables users to edit text via hardware or software keyboard, but provides
       * no decorations like hint or placeholder.
       *
       * Whenever the user edits the text, [onValueChange] is called with the most up to date state
       * represented by [TextFieldValue]. [TextFieldValue] contains the text entered by user, as well as
       * selection, cursor and text composition information. Please check [TextFieldValue] for the
       * description of its contents.
       *
       * It is crucial that the value provided to the [onValueChange] is fed back into [BasicTextField] in
       * order to actually display and continue to edit that text in the field. The value you feed back
       * into the field may be different than the one provided to the [onValueChange] callback, however
       * the following caveats apply:
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-861-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 861
    endLine: 895
    sha256: c7260c9a24a9162c185d2584dfaba952596e76624a1aa529ebe1794c5aa82930
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * - The new value must be provided to [BasicTextField] immediately (i.e. by the next frame), or the
       *   text field may appear to glitch, e.g. the cursor may jump around. For more information about
       *   this requirement, see
       *   [this article](https://developer.android.com/jetpack/compose/text/user-input#state-practices).
       * - The value fed back into the field may be different from the one passed to [onValueChange],
       *   although this may result in the input connection being restarted, which can make the keyboard
       *   flicker for the user. This is acceptable when you're using the callback to, for example, filter
       *   out certain types of input, but should probably not be done on every update when entering
       *   freeform text.
       *
       * This composable provides basic text editing functionality, however does not include any
       * decorations such as borders, hints/placeholder. A design system based implementation such as
       * Material Design Filled text field is typically what is needed to cover most of the needs. This
       * composable is designed to be used when a custom implementation for different design system is
       * needed.
       *
       * Example usage:
       *
       * @sample androidx.compose.foundation.samples.BasicTextFieldSample
       *
       * For example, if you need to include a placeholder in your TextField, you can write a composable
       * using the decoration box like this:
       *
       * @sample androidx.compose.foundation.samples.PlaceholderBasicTextFieldSample
       *
       * If you want to add decorations to your text field, such as icon or similar, and increase the hit
       * target area, use the decoration box:
       *
       * @sample androidx.compose.foundation.samples.TextFieldWithIconSample
       *
       * Note: This overload does not support [KeyboardOptions.showKeyboardOnFocus].
       *
       * @param value The [androidx.compose.ui.text.input.TextFieldValue] to be shown in the
       *   [BasicTextField].
       * @param onValueChange Called when the input service updates the values in [TextFieldValue].
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-896-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 896
    endLine: 920
    sha256: f70c03ae3dffc7ccd7500a987d54faa7f1d2273f1d6fa2c0b0451f9f1d32fa30
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param modifier optional [Modifier] for this text field.
       * @param enabled controls the enabled state of the [BasicTextField]. When `false`, the text field
       *   will be neither editable nor focusable, the input of the text field will not be selectable
       * @param readOnly controls the editable state of the [BasicTextField]. When `true`, the text field
       *   can not be modified, however, a user can focus it and copy text from it. Read-only text fields
       *   are usually used to display pre-filled forms that user can not edit
       * @param textStyle Style configuration that applies at character level such as color, font etc.
       * @param keyboardOptions software keyboard options that contains configuration such as
       *   [KeyboardType] and [ImeAction].
       * @param keyboardActions when the input service emits an IME action, the corresponding callback is
       *   called. Note that this IME action may be different from what you specified in
       *   [KeyboardOptions.imeAction].
       * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
       *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
       *   return key as the [ImeAction]. [maxLines] and [minLines] are ignored as both are automatically
       *   set to 1.
       * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param minLines the minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param visualTransformation The visual transformation filter for changing the visual
       *   representation of the input. By default no visual transformation is applied.
       * @param onTextLayout Callback that is executed when a new text layout is calculated. A
       *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
       *   text, baselines and other details. The callback can be used to add additional decoration or
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-921-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 921
    endLine: 950
    sha256: 4fb545607d70504df09dc1541835b2f5b188fda36a32af22f4d5297d827ec99f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   functionality to the text. For example, to draw a cursor or selection around the text.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this text field. You can use this to change the text field's
       *   appearance or preview the text field in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
       * @param cursorBrush [Brush] to paint cursor with. If [SolidColor] with [Color.Unspecified]
       *   provided, there will be no cursor drawn
       * @param decorationBox Composable lambda that allows to add decorations around text field, such as
       *   icon, placeholder, helper messages or similar, and automatically increase the hit target area
       *   of the text field. To allow you to control the placement of the inner text field relative to
       *   your decorations, the text field implementation will pass in a framework-controlled composable
       *   parameter "innerTextField" to the decorationBox lambda you provide. You must call
       *   innerTextField exactly once.
       */
      @Suppress("DeprecatedCallableAddReplaceWith")
      @Deprecated(
          "Use the BasicTextField(state: TextFieldState, ...) overload instead. To migrate: " +
              "create a TextFieldState via rememberTextFieldState(initialText, initialSelection) in " +
              "composition or TextFieldState(initialText, initialSelection) in a state holder; read " +
              "text and selection from state.text and state.selection, and update them programmatically " +
              "via state.edit { ... } or state.setTextAndPlaceCursorAtEnd(text); observe changes for " +
              "side effects via snapshotFlow { state.text }.collect { ... }; and replace onValueChange " +
              "input filtering with InputTransformation, visualTransformation with OutputTransformation " +
              "(or BasicSecureTextField for passwords), singleLine/maxLines/minLines with " +
              "TextFieldLineLimits, decorationBox with TextFieldDecorator, and keyboardActions with " +
              "KeyboardActionHandler. See " +
              "https://developer.android.com/develop/ui/compose/text/migrate-state-based for full " +
              "migration guidance."
      )
      @Composable
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-951-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 951
    endLine: 985
    sha256: 6632dc7bf549beab38c8fe945e599b30123c9f2e378844df686983d63ccadc76
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      public fun BasicTextField(
          value: TextFieldValue,
          onValueChange: (TextFieldValue) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = TextStyle.Default,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions.Default,
          singleLine: Boolean = false,
          maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
          minLines: Int = 1,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          onTextLayout: (TextLayoutResult) -> Unit = {},
          interactionSource: MutableInteractionSource? = null,
          cursorBrush: Brush = SolidColor(Color.Black),
          decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
              @Composable { innerTextField -> innerTextField() },
      ) {
          CoreTextField(
              value = value,
              onValueChange = {
                  if (value != it) {
                      onValueChange(it)
                  }
              },
              modifier = modifier,
              textStyle = textStyle,
              visualTransformation = visualTransformation,
              onTextLayout = onTextLayout,
              interactionSource = interactionSource,
              cursorBrush = cursorBrush,
              imeOptions = keyboardOptions.toImeOptions(singleLine = singleLine),
              keyboardActions = keyboardActions,
              softWrap = !singleLine,
  - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-986-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt
    startLine: 986
    endLine: 1020
    sha256: 9ebbadecaa9b0d9b220eb71a8e00da925867914c68cc9ba61af908198bfa26d0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              minLines = if (singleLine) 1 else minLines,
              maxLines = if (singleLine) 1 else maxLines,
              decorationBox = decorationBox,
              enabled = enabled,
              readOnly = readOnly,
          )
      }

      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BasicTextField(
          value: String,
          onValueChange: (String) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = TextStyle.Default,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions.Default,
          singleLine: Boolean = false,
          maxLines: Int = Int.MAX_VALUE,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          onTextLayout: (TextLayoutResult) -> Unit = {},
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          cursorBrush: Brush = SolidColor(Color.Black),
          decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
              @Composable { innerTextField -> innerTextField() },
      ) {
          BasicTextField(
              value = value,
              onValueChange = onValueChange,
              modifier = modifier,
              enabled = enabled,
              readOnly = readOnly,
              textStyle = textStyle,
compose:
  id: live-androidx-foundation-foundation-foundation-text-basictextfield
  artifact: androidx.compose.foundation:foundation
  fqn: androidx.compose.foundation.text
  sections:
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-100
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 100–134)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-100-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1021
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 1021–1055)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1021-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1056
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 1056–1073)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1056-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-135
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 135–169)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-135-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-170
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 170–204)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-170-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-205
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 205–239)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-205-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-240
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 240–274)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-240-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-275
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 275–309)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-275-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-310
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 310–344)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-310-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-345
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 345–379)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-345-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-36
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 36–64)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-36-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-380
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 380–414)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-380-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-415
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 415–449)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-415-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-450
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 450–484)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-450-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-485
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 485–519)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-485-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-520
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 520–554)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-520-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-555
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 555–589)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-555-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-590
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 590–624)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-590-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-625
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 625–659)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-625-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-65
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 65–99)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-65-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-660
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 660–694)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-660-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-695
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 695–729)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-695-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-730
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 730–755)
      aliases: []
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-730-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-756
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 756–790)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-756-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-791
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 791–825)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-791-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-826
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 826–860)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-826-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-861
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 861–895)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-861-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-896
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 896–920)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-896-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-921
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 921–950)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-921-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-951
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 951–985)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-951-source
      relatedIds: []
    - id: live-androidx-foundation-foundation-foundation-text-basictextfield-lines-986
      title: androidx.compose.foundation.text BasicTextField.kt source (lines 986–1020)
      aliases:
        - androidx.compose.foundation.text.BasicTextField
      requires:
        - artifact: androidx.compose.foundation:foundation
          version: null
      sourceIds:
        - live-androidx-foundation-foundation-foundation-text-basictextfield-lines-986-source
      relatedIds: []
---

# androidx.compose.foundation.text BasicTextField.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt

## androidx.compose.foundation.text BasicTextField.kt source (lines 1–35)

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

package androidx.compose.foundation.text

import androidx.compose.foundation.ComposeFoundationFlags
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.ScrollableDefaults
import androidx.compose.foundation.gestures.scrollable
import androidx.compose.foundation.interaction.Interaction
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.overscroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.contextmenu.modifier.ToolbarRequesterImpl
import androidx.compose.foundation.text.handwriting.stylusHandwriting

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 100–134)

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.channels.BufferOverflow
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.launch

private object BasicTextFieldDefaults {
    val CursorBrush = SolidColor(Color.Black)
}

/**
 * Interactive text input field without decorations.
 *
 * Hoists editing state through [state].
 *
 * To add decorations (such as borders, placeholders, hints, prefixes, or suffixes) and increase the
 * hit target area, use [decorator].
 *
 * To filter or modify input (e.g., limit characters or restrict input patterns), use
 * [InputTransformation].
 *
 * To transform the visual output (e.g., apply password mask or format phone numbers), use
 * [OutputTransformation].
 *
 * To limit height, use [lineLimits].
 *
 * Hoists scroll state via [scrollState] to observe and manipulate scroll position, such as
 * scrolling a searched keyword into view without focusing.
 *
 * @param state holding the editing state
 * @param modifier for this layout
 * @param enabled controls enabled state. If false, field is not editable, focusable, or selectable
 * @param readOnly controls editable state. If true, field cannot be modified but can be focused and
 *   copied
 * @param inputTransformation to transform user changes. Only applies to user-initiated changes

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-100-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 1021–1055)

        keyboardOptions = keyboardOptions,
        keyboardActions = keyboardActions,
        singleLine = singleLine,
        minLines = 1,
        maxLines = maxLines,
        visualTransformation = visualTransformation,
        onTextLayout = onTextLayout,
        interactionSource = interactionSource,
        cursorBrush = cursorBrush,
        decorationBox = decorationBox,
    )
}

@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicTextField(
    value: TextFieldValue,
    onValueChange: (TextFieldValue) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = TextStyle.Default,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    singleLine: Boolean = false,
    maxLines: Int = Int.MAX_VALUE,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    onTextLayout: (TextLayoutResult) -> Unit = {},
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    cursorBrush: Brush = SolidColor(Color.Black),
    decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
        @Composable { innerTextField -> innerTextField() },
) {
    BasicTextField(
        value = value,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1021-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 1056–1073)

        onValueChange = onValueChange,
        modifier = modifier,
        enabled = enabled,
        readOnly = readOnly,
        textStyle = textStyle,
        keyboardOptions = keyboardOptions,
        keyboardActions = keyboardActions,
        singleLine = singleLine,
        minLines = 1,
        maxLines = maxLines,
        visualTransformation = visualTransformation,
        onTextLayout = onTextLayout,
        interactionSource = interactionSource,
        cursorBrush = cursorBrush,
        decorationBox = decorationBox,
    )
}


Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-1056-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 135–169)

 *   (e.g., keyboard input, paste, accessibility), not programmatic updates to [state]. Changing the
 *   transformation applies to the next user edit
 * @param textStyle configuration for text content
 * @param keyboardOptions software keyboard options
 * @param onKeyboardAction run when user triggers IME action
 * @param lineLimits limits for line count and scroll behavior. If set to [SingleLine], the text
 *   field scrolls horizontally and newlines ('\n') are replaced with spaces
 * @param onTextLayout callback run when a new text layout is calculated. The [TextLayoutResult]
 *   parameter contains paragraph information, size, baselines, and other details. Use this callback
 *   to add decoration or functionality, such as drawing selection
 * @param interactionSource to observe interactions
 * @param cursorBrush to paint the cursor
 * @param outputTransformation to transform output representation
 * @param decorator to add decorations (such as borders, placeholders, hints, or prefixes/suffixes)
 *   around the text field, and increase the hit target area. The decorator receives an
 *   `innerTextField` composable lambda representing the actual text input area, which must not be
 *   called more than once. Not calling it is supported, for example when the decorator draws the
 *   text itself
 * @param scrollState to manage scroll. If [lineLimits] is [SingleLine], the text field scrolls
 *   horizontally. Otherwise, it scrolls vertically
 * @sample androidx.compose.foundation.samples.BasicTextFieldDecoratorSample
 * @sample androidx.compose.foundation.samples.BasicTextFieldCustomInputTransformationSample
 * @sample androidx.compose.foundation.samples.BasicTextFieldWithValueOnValueChangeSample
 */
// This takes a composable lambda, but it is not primarily a container.
@Suppress("ComposableLambdaParameterPosition")
@Composable
public fun BasicTextField(
    state: TextFieldState,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    inputTransformation: InputTransformation? = null,
    textStyle: TextStyle = TextStyle.Default,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-135-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 170–204)

    onKeyboardAction: KeyboardActionHandler? = null,
    lineLimits: TextFieldLineLimits = TextFieldLineLimits.Default,
    onTextLayout: (Density.(getResult: () -> TextLayoutResult?) -> Unit)? = null,
    interactionSource: MutableInteractionSource? = null,
    cursorBrush: Brush = BasicTextFieldDefaults.CursorBrush,
    outputTransformation: OutputTransformation? = null,
    decorator: TextFieldDecorator? = null,
    scrollState: ScrollState = rememberScrollState(),
    // Last parameter must not be a function unless it's intended to be commonly used as a trailing
    // lambda.
) {
    BasicTextField(
        state = state,
        modifier = modifier,
        enabled = enabled,
        readOnly = readOnly,
        inputTransformation = inputTransformation,
        textStyle = textStyle,
        keyboardOptions = keyboardOptions,
        onKeyboardAction = onKeyboardAction,
        lineLimits = lineLimits,
        onTextLayout = onTextLayout,
        interactionSource = interactionSource,
        cursorBrush = cursorBrush,
        codepointTransformation = null,
        outputTransformation = outputTransformation,
        decorator = decorator,
        scrollState = scrollState,
        isPassword = false,
    )
}

/**
 * Internal core text field that accepts a [CodepointTransformation].
 *

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-170-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 205–239)

 * @param codepointTransformation Visual transformation interface that provides a 1-to-1 mapping of
 *   codepoints.
 */
// This takes a composable lambda, but it is not primarily a container.
@Suppress("ComposableLambdaParameterPosition")
@Composable
internal fun BasicTextField(
    state: TextFieldState,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    inputTransformation: InputTransformation? = null,
    textStyle: TextStyle = TextStyle.Default,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    onKeyboardAction: KeyboardActionHandler? = null,
    lineLimits: TextFieldLineLimits = TextFieldLineLimits.Default,
    onTextLayout: (Density.(getResult: () -> TextLayoutResult?) -> Unit)? = null,
    interactionSource: MutableInteractionSource? = null,
    cursorBrush: Brush = BasicTextFieldDefaults.CursorBrush,
    codepointTransformation: CodepointTransformation? = null,
    outputTransformation: OutputTransformation? = null,
    decorator: TextFieldDecorator? = null,
    scrollState: ScrollState = rememberScrollState(),
    isPassword: Boolean = false,
    // Last parameter must not be a function unless it's intended to be commonly used as a trailing
    // lambda.
) {
    val density = LocalDensity.current
    val layoutDirection = LocalLayoutDirection.current
    val singleLine = lineLimits == SingleLine
    // We're using this to communicate focus state to cursor for now.
    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    val orientation = if (singleLine) Orientation.Horizontal else Orientation.Vertical
    val stylusHandwritingTrigger = remember {

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-205-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 240–274)

        MutableSharedFlow<Unit>(replay = 1, onBufferOverflow = BufferOverflow.DROP_LATEST)
    }

    @OptIn(ExperimentalFoundationApi::class)
    val transformedState =
        remember(state, singleLine, codepointTransformation, outputTransformation) {
            if (
                ComposeFoundationFlags.isBasicTextFieldOutputTransformationOnlyEnabled &&
                    codepointTransformation == null
            ) {
                // If the TextField is both configured to be singleLine and given an
                // OutputTransformation, we should combine them where SingleLine transformation
                // works after the given OutputTransformation.
                val appliedOutputTransformation =
                    if (singleLine && outputTransformation != null) {
                        SingleLineOutputTransformation.wrap(outputTransformation)
                    } else if (singleLine && outputTransformation == null) {
                        SingleLineOutputTransformation
                    } else {
                        outputTransformation
                    }
                TransformedTextFieldState(
                    textFieldState = state,
                    inputTransformation = inputTransformation,
                    codepointTransformation = null,
                    outputTransformation = appliedOutputTransformation,
                )
            } else {
                // First prefer provided codepointTransformation if not null, e.g.
                // BasicSecureTextField would send PasswordTransformation. Second, apply a
                // SingleLineCodepointTransformation if text field is configured to be single line.
                // Else, don't apply any visual transformation.
                val appliedCodepointTransformation =
                    codepointTransformation
                        ?: SingleLineCodepointTransformation.takeIf { singleLine }

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-240-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 275–309)

                TransformedTextFieldState(
                    textFieldState = state,
                    inputTransformation = inputTransformation,
                    codepointTransformation = appliedCodepointTransformation,
                    outputTransformation = outputTransformation,
                )
            }
        }

    // Invalidate textLayoutState if TextFieldState itself has changed, since TextLayoutState
    // would be carrying an invalid TextFieldState in its nonMeasureInputs.
    val textLayoutState = remember(transformedState) { TextLayoutState() }

    // InputTransformation.keyboardOptions might be backed by Snapshot state.
    // Read in a restartable composable scope to make sure the resolved value is always up-to-date.
    val resolvedKeyboardOptions =
        keyboardOptions.fillUnspecifiedValuesWith(inputTransformation?.keyboardOptions)
    val isPasswordInput = isPassword || resolvedKeyboardOptions.keyboardType.isPassword()
    val isPasswordInputState = rememberUpdatedState(isPasswordInput)

    val coroutineScope = rememberCoroutineScope()
    @OptIn(ExperimentalFoundationApi::class)
    val platformSelectionBehaviors =
        if (ComposeFoundationFlags.isSmartSelectionEnabled && !isPasswordInput) {
            val resolvedLocaleList = textStyle.localeList ?: LocalLocaleList.current
            rememberPlatformSelectionBehaviors(SelectedTextType.EditableText, resolvedLocaleList)
        } else {
            null
        }
    val toolbarRequester = remember { ToolbarRequesterImpl() }
    val currentClipboard = LocalClipboard.current
    val textFieldSelectionState =
        remember(transformedState) {
            TextFieldSelectionState(
                textFieldState = transformedState,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-275-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 310–344)

                textLayoutState = textLayoutState,
                density = density,
                enabled = enabled,
                readOnly = readOnly,
                isPassword = isPassword,
                toolbarRequester = toolbarRequester,
                coroutineScope = coroutineScope,
                platformSelectionBehaviors = platformSelectionBehaviors,
                clipboard = currentClipboard,
            )
        }
    val currentHapticFeedback = LocalHapticFeedback.current
    val currentTextToolbar = LocalTextToolbar.current

    val textToolbarHandler =
        remember(coroutineScope, currentTextToolbar) {
            object : TextToolbarHandler {
                override suspend fun showTextToolbar(
                    selectionState: TextFieldSelectionState,
                    rect: Rect,
                ) =
                    with(selectionState) {
                        selectionState.updateClipboardEntry()
                        currentTextToolbar.showMenu(
                            rect = rect,
                            onCopyRequested =
                                menuItem(canShowCopyMenuItem(), TextToolbarState.None) {
                                    coroutineScope.launch(start = CoroutineStart.UNDISPATCHED) {
                                        copy()
                                    }
                                },
                            onPasteRequested =
                                menuItem(canShowPasteMenuItem(), TextToolbarState.None) {
                                    coroutineScope.launch(start = CoroutineStart.UNDISPATCHED) {
                                        paste()

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-310-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 345–379)

                                    }
                                },
                            onCutRequested =
                                menuItem(canShowCutMenuItem(), TextToolbarState.None) {
                                    coroutineScope.launch(start = CoroutineStart.UNDISPATCHED) {
                                        cut()
                                    }
                                },
                            onSelectAllRequested =
                                menuItem(canShowSelectAllMenuItem(), TextToolbarState.Selection) {
                                    selectAll()
                                },
                            onAutofillRequested =
                                menuItem(canShowAutofillMenuItem(), TextToolbarState.None) {
                                    autofill()
                                },
                        )
                    }

                override fun hideTextToolbar() {
                    if (currentTextToolbar.status == TextToolbarStatus.Shown) {
                        currentTextToolbar.hide()
                    }
                }
            }
        }

    SideEffect {
        // These properties are not backed by snapshot state, so they can't be updated directly in
        // composition.
        transformedState.update(inputTransformation)

        textFieldSelectionState.update(
            hapticFeedBack = currentHapticFeedback,
            clipboard = currentClipboard,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-345-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 36–64)

import androidx.compose.foundation.text.input.InputTransformation
import androidx.compose.foundation.text.input.KeyboardActionHandler
import androidx.compose.foundation.text.input.OutputTransformation
import androidx.compose.foundation.text.input.TextFieldDecorator
import androidx.compose.foundation.text.input.TextFieldLineLimits
import androidx.compose.foundation.text.input.TextFieldLineLimits.MultiLine
import androidx.compose.foundation.text.input.TextFieldLineLimits.SingleLine
import androidx.compose.foundation.text.input.TextFieldState
import androidx.compose.foundation.text.input.internal.CodepointTransformation
import androidx.compose.foundation.text.input.internal.SingleLineCodepointTransformation
import androidx.compose.foundation.text.input.internal.SingleLineOutputTransformation
import androidx.compose.foundation.text.input.internal.TextFieldCoreModifier
import androidx.compose.foundation.text.input.internal.TextFieldDecoratorModifier
import androidx.compose.foundation.text.input.internal.TextFieldTextLayoutModifier
import androidx.compose.foundation.text.input.internal.TextLayoutState
import androidx.compose.foundation.text.input.internal.TransformedTextFieldState
import androidx.compose.foundation.text.input.internal.collectIsDragAndDropHoveredAsState
import androidx.compose.foundation.text.input.internal.selection.TextFieldSelectionState
import androidx.compose.foundation.text.input.internal.selection.TextFieldSelectionState.InputType
import androidx.compose.foundation.text.input.internal.selection.TextToolbarHandler
import androidx.compose.foundation.text.input.internal.selection.TextToolbarState
import androidx.compose.foundation.text.input.internal.selection.addBasicTextFieldTextContextMenuComponents
import androidx.compose.foundation.text.input.internal.selection.menuItem
import androidx.compose.foundation.text.selection.SelectedTextType
import androidx.compose.foundation.text.selection.SelectionHandle
import androidx.compose.foundation.text.selection.rememberPlatformSelectionBehaviors
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.SideEffect

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/eb1efed658db573673a1e8bc5f9beaa131cac0e2/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 380–414)

            density = density,
            enabled = enabled,
            readOnly = readOnly,
            isPassword = isPassword,
            showTextToolbar = textToolbarHandler,
            platformSelectionBehaviors = platformSelectionBehaviors,
        )
    }

    DisposableEffect(textFieldSelectionState) { onDispose { textFieldSelectionState.dispose() } }

    val overscrollEffect = rememberTextFieldOverscrollEffect()

    val handwritingEnabled = !isPasswordInput
    val dragInputType = textFieldSelectionState.directDragGestureInitiator
    val decorationModifiers =
        modifier
            .stylusHandwriting(enabled, handwritingEnabled) {
                // If this is a password field, we can't trigger handwriting.
                // The expected behavior is 1) request focus 2) show software keyboard.
                // Note: TextField will show software keyboard automatically when it
                // gain focus. 3) show a toast message telling that handwriting is not
                // supported for password fields. TODO(b/335294152)
                if (handwritingEnabled) {
                    // Send the handwriting start signal to platform.
                    // The editor should send the signal when it is focused or is about
                    // to gain focus, Here are more details:
                    //   1) if the editor already has an active input session, the
                    //   platform handwriting service should already listen to this flow
                    //   and it'll start handwriting right away.
                    //
                    //   2) if the editor is not focused, but it'll be focused and
                    //   create a new input session, one handwriting signal will be
                    //   replayed when the platform collect this flow. And the platform
                    //   should trigger handwriting accordingly.

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-380-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 415–449)

                    stylusHandwritingTrigger.tryEmit(Unit)
                }
            }
            .then(
                // semantics + some focus + input session + touch to focus
                TextFieldDecoratorModifier(
                    textFieldState = transformedState,
                    textLayoutState = textLayoutState,
                    textFieldSelectionState = textFieldSelectionState,
                    filter = inputTransformation,
                    enabled = enabled,
                    readOnly = readOnly,
                    keyboardOptions = resolvedKeyboardOptions,
                    keyboardActionHandler = onKeyboardAction,
                    singleLine = singleLine,
                    interactionSource = interactionSource,
                    isPassword = isPassword,
                    stylusHandwritingTrigger = stylusHandwritingTrigger,
                )
            )
            .scrollable(
                state = scrollState,
                orientation = orientation,
                // Disable scroll only for touch; allow mouse-wheel scrolling while selecting
                enabled = enabled && (dragInputType != InputType.Touch),
                reverseDirection =
                    ScrollableDefaults.reverseDirection(
                        layoutDirection = layoutDirection,
                        orientation = orientation,
                        reverseScrolling = false,
                    ),
                interactionSource = interactionSource,
                overscrollEffect = overscrollEffect,
            )
            .pointerHoverIcon(PointerIcon.Text)

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-415-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 450–484)

            .addContextMenuComponents(textFieldSelectionState, coroutineScope, isPasswordInputState)
            .textFieldOverlay(transformedState, keyboardOptions, interactionSource)

    Box(decorationModifiers, propagateMinConstraints = true) {
        ContextMenuArea(textFieldSelectionState, enabled) {
            val nonNullDecorator = decorator ?: DefaultTextFieldDecorator
            nonNullDecorator.Decoration {
                val isFocused by interactionSource.collectIsFocusedAsState()
                val isDragHovered by interactionSource.collectIsDragAndDropHoveredAsState()
                val windowInfo = LocalWindowInfo.current
                val isWindowAndTextFieldFocused by
                    remember(interactionSource, windowInfo) {
                        // Using derived state here to avoid recomposing when window focus is
                        // obtained after the initial focus.
                        computedStateOf { isFocused && windowInfo.isWindowFocused }
                    }

                rememberClipboardEventsHandler(
                    isEnabled = isFocused,
                    onPaste = { textFieldSelectionState.onPasteEvent(it) },
                    onCopy = { textFieldSelectionState.copyWithResult() },
                    onCut = { textFieldSelectionState.cutWithResult() },
                )

                val minLines: Int
                val maxLines: Int
                if (lineLimits is MultiLine) {
                    minLines = lineLimits.minHeightInLines
                    maxLines = lineLimits.maxHeightInLines
                } else {
                    minLines = 1
                    maxLines = 1
                }

                val textFieldSize =

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-450-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 485–519)

                    Modifier.textFieldSize(
                        textStyle = textStyle,
                        singleLineHeightProvider = textLayoutState,
                        minLines = minLines,
                        maxLines = maxLines,
                        useSingleLineHeightProvider = singleLine,
                        unboundedWidth = singleLine,
                    )
                Box(
                    propagateMinConstraints = true,
                    modifier =
                        textFieldSize
                            .clipToBounds()
                            .overscroll(overscrollEffect)
                            .then(
                                TextFieldCoreModifier(
                                    isFocused = isWindowAndTextFieldFocused,
                                    isDragHovered = isDragHovered,
                                    isTouchDragInProgress = dragInputType == InputType.Touch,
                                    textLayoutState = textLayoutState,
                                    textFieldState = transformedState,
                                    textFieldSelectionState = textFieldSelectionState,
                                    cursorBrush = cursorBrush,
                                    writeable = enabled && !readOnly,
                                    scrollState = scrollState,
                                    orientation = orientation,
                                    toolbarRequester = toolbarRequester,
                                    platformSelectionBehaviors = platformSelectionBehaviors,
                                )
                            ),
                ) {
                    Box(
                        modifier =
                            TextFieldTextLayoutModifier(
                                textLayoutState = textLayoutState,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-485-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 520–554)

                                textFieldState = transformedState,
                                textStyle = textStyle,
                                singleLine = singleLine,
                                onTextLayout = onTextLayout,
                                keyboardOptions = resolvedKeyboardOptions,
                            )
                    )

                    if (
                        enabled &&
                            isWindowAndTextFieldFocused &&
                            textFieldSelectionState.isDirectTouchInteraction
                    ) {
                        TextFieldSelectionHandles(selectionState = textFieldSelectionState)
                        if (!readOnly) {
                            TextFieldCursorHandle(selectionState = textFieldSelectionState)
                        }
                    }
                }
            }
        }
    }
}

/**
 * A modifier that can be used to determine the location and state of the text field. It is used on
 * multiplatform, where knowledge of the text field's state and location is required in order to
 * support platform-dependent features such as VoiceOver or Autofill (password autofill, one-time
 * codes, etc.).
 */
internal expect fun Modifier.textFieldOverlay(
    transformedState: TransformedTextFieldState,
    keyboardOptions: KeyboardOptions,
    interactionSource: InteractionSource,
): Modifier

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-520-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 555–589)


@OptIn(ExperimentalFoundationApi::class)
private fun Modifier.addContextMenuComponents(
    textFieldSelectionState: TextFieldSelectionState,
    coroutineScope: CoroutineScope,
    isPassword: State<Boolean>,
): Modifier =
    if (ComposeFoundationFlags.isNewContextMenuEnabled)
        addBasicTextFieldTextContextMenuComponents(
            textFieldSelectionState,
            coroutineScope,
            isPassword,
        )
    else this

@Composable
internal fun TextFieldCursorHandle(selectionState: TextFieldSelectionState) {
    // Does not recompose if only position of the handle changes.
    val cursorHandleVisible by
        remember(selectionState) {
            derivedStateOf { selectionState.getCursorHandleState(includePosition = false).visible }
        }
    if (cursorHandleVisible) {
        CursorHandle(
            offsetProvider = {
                selectionState.getCursorHandleState(includePosition = true).position
            },
            modifier =
                Modifier.pointerInput(selectionState) {
                    with(selectionState) { cursorHandleGestures() }
                },
            minTouchTargetSize = MinTouchTargetSizeForHandles,
        )
    }
}

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-555-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 590–624)


@Composable
internal fun TextFieldSelectionHandles(selectionState: TextFieldSelectionState) {
    // Does not recompose if only position of the handle changes.
    val startHandleState by
        remember(selectionState) {
            derivedStateOf {
                selectionState.getSelectionHandleState(
                    isStartHandle = true,
                    includePosition = false,
                )
            }
        }
    // Read once here to avoid repeating derived state reads
    val startHandle = startHandleState
    if (startHandle.visible) {
        SelectionHandle(
            offsetProvider = {
                selectionState
                    .getSelectionHandleState(isStartHandle = true, includePosition = true)
                    .position
            },
            isStartHandle = true,
            direction = startHandle.direction,
            handlesCrossed = startHandle.handlesCrossed,
            modifier =
                Modifier.pointerInput(selectionState) {
                    with(selectionState) { selectionHandleGestures(true) }
                },
            lineHeight = startHandle.lineHeight,
            minTouchTargetSize = MinTouchTargetSizeForHandles,
        )
    }

    // Does not recompose if only position of the handle changes.

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-590-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 625–659)

    val endHandleState by
        remember(selectionState) {
            derivedStateOf {
                selectionState.getSelectionHandleState(
                    isStartHandle = false,
                    includePosition = false,
                )
            }
        }
    // Read once here to avoid repeating derived state reads
    val endHandle = endHandleState
    if (endHandle.visible) {
        SelectionHandle(
            offsetProvider = {
                selectionState
                    .getSelectionHandleState(isStartHandle = false, includePosition = true)
                    .position
            },
            isStartHandle = false,
            direction = endHandle.direction,
            handlesCrossed = endHandle.handlesCrossed,
            modifier =
                Modifier.pointerInput(selectionState) {
                    with(selectionState) { selectionHandleGestures(false) }
                },
            lineHeight = endHandle.lineHeight,
            minTouchTargetSize = MinTouchTargetSizeForHandles,
        )
    }
}

private val DefaultTextFieldDecorator = TextFieldDecorator { it() }

/**
 * Defines a minimum touch target area size for Selection and Cursor handles.

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-625-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 65–99)

import androidx.compose.runtime.State
import androidx.compose.runtime.computedStateOf
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.input.pointer.PointerIcon
import androidx.compose.ui.input.pointer.pointerHoverIcon
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalClipboard
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.platform.LocalLocaleList
import androidx.compose.ui.platform.LocalTextToolbar
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.platform.TextToolbarStatus
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.DpSize
import androidx.compose.ui.unit.dp

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-65-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 660–694)

 *
 * Although BasicTextField is not part of Material spec, this accessibility feature is important
 * enough to be included at foundation layer, and also TextField cannot change selection handles
 * provided by BasicTextField to somehow achieve this accessibility requirement.
 *
 * This value is adopted from Android platform's TextView implementation.
 */
private val MinTouchTargetSizeForHandles
    get() = DpSize(40.dp, 40.dp)

/**
 * Basic composable that enables users to edit text via hardware or software keyboard, but provides
 * no decorations like hint or placeholder.
 *
 * Whenever the user edits the text, [onValueChange] is called with the most up to date state
 * represented by [String] with which developer is expected to update their state.
 *
 * Unlike [TextFieldValue] overload, this composable does not let the developer control selection,
 * cursor and text composition information. Please check [TextFieldValue] and corresponding
 * [BasicTextField] overload for more information.
 *
 * It is crucial that the value provided to the [onValueChange] is fed back into [BasicTextField] in
 * order to actually display and continue to edit that text in the field. The value you feed back
 * into the field may be different than the one provided to the [onValueChange] callback, however
 * the following caveats apply:
 * - The new value must be provided to [BasicTextField] immediately (i.e. by the next frame), or the
 *   text field may appear to glitch, e.g. the cursor may jump around. For more information about
 *   this requirement, see
 *   [this article](https://developer.android.com/jetpack/compose/text/user-input#state-practices).
 * - The value fed back into the field may be different from the one passed to [onValueChange],
 *   although this may result in the input connection being restarted, which can make the keyboard
 *   flicker for the user. This is acceptable when you're using the callback to, for example, filter
 *   out certain types of input, but should probably not be done on every update when entering
 *   freeform text.
 *

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-660-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 695–729)

 * This composable provides basic text editing functionality, however does not include any
 * decorations such as borders, hints/placeholder. A design system based implementation such as
 * Material Design Filled text field is typically what is needed to cover most of the needs. This
 * composable is designed to be used when a custom implementation for different design system is
 * needed.
 *
 * Example usage:
 *
 * @sample androidx.compose.foundation.samples.BasicTextFieldWithStringSample
 *
 * For example, if you need to include a placeholder in your TextField, you can write a composable
 * using the decoration box like this:
 *
 * @sample androidx.compose.foundation.samples.PlaceholderBasicTextFieldSample
 *
 * If you want to add decorations to your text field, such as icon or similar, and increase the hit
 * target area, use the decoration box:
 *
 * @sample androidx.compose.foundation.samples.TextFieldWithIconSample
 *
 * In order to create formatted text field, for example for entering a phone number or a social
 * security number, use a [visualTransformation] parameter. Below is the example of the text field
 * for entering a credit card number:
 *
 * @sample androidx.compose.foundation.samples.CreditCardSample
 *
 * Note: This overload does not support [KeyboardOptions.showKeyboardOnFocus].
 *
 * @param value the input [String] text to be shown in the text field
 * @param onValueChange the callback that is triggered when the input service updates the text. An
 *   updated text comes as a parameter of the callback
 * @param modifier optional [Modifier] for this text field.
 * @param enabled controls the enabled state of the [BasicTextField]. When `false`, the text field
 *   will be neither editable nor focusable, the input of the text field will not be selectable
 * @param readOnly controls the editable state of the [BasicTextField]. When `true`, the text field

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-695-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 730–755)

 *   can not be modified, however, a user can focus it and copy text from it. Read-only text fields
 *   are usually used to display pre-filled forms that user can not edit
 * @param textStyle Style configuration that applies at character level such as color, font etc.
 * @param keyboardOptions software keyboard options that contains configuration such as
 *   [KeyboardType] and [ImeAction].
 * @param keyboardActions when the input service emits an IME action, the corresponding callback is
 *   called. Note that this IME action may be different from what you specified in
 *   [KeyboardOptions.imeAction].
 * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
 *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
 *   return key as the [ImeAction]. [maxLines] and [minLines] are ignored as both are automatically
 *   set to 1.
 * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param minLines the minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param visualTransformation The visual transformation filter for changing the visual
 *   representation of the input. By default no visual transformation is applied.
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A
 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or
 *   functionality to the text. For example, to draw a cursor or selection around the text.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this text field. You can use this to change the text field's
 *   appearance or preview the text field in different states. Note that if `null` is provided,
 *   interactions will still happen internally.

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-730-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 756–790)

 * @param cursorBrush [Brush] to paint cursor with. If [SolidColor] with [Color.Unspecified]
 *   provided, there will be no cursor drawn
 * @param decorationBox Composable lambda that allows to add decorations around text field, such as
 *   icon, placeholder, helper messages or similar, and automatically increase the hit target area
 *   of the text field. To allow you to control the placement of the inner text field relative to
 *   your decorations, the text field implementation will pass in a framework-controlled composable
 *   parameter "innerTextField" to the decorationBox lambda you provide. You must call
 *   innerTextField exactly once.
 */
@Deprecated(
    "Use the BasicTextField(state: TextFieldState, ...) overload instead. To migrate: " +
        "create a TextFieldState via rememberTextFieldState(initialText) in composition or " +
        "TextFieldState(initialText) in a state holder; read text from state.text and update " +
        "it programmatically via state.edit { ... } or state.setTextAndPlaceCursorAtEnd(text); " +
        "observe text changes for side effects via snapshotFlow { state.text }.collect { ... }; " +
        "and replace onValueChange input filtering with InputTransformation, visualTransformation " +
        "with OutputTransformation (or BasicSecureTextField for passwords), singleLine/maxLines/" +
        "minLines with TextFieldLineLimits, decorationBox with TextFieldDecorator, and " +
        "keyboardActions with KeyboardActionHandler. See " +
        "https://developer.android.com/develop/ui/compose/text/migrate-state-based for full " +
        "migration guidance."
)
@Composable
public fun BasicTextField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = TextStyle.Default,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    singleLine: Boolean = false,
    maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
    minLines: Int = 1,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-756-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 791–825)

    visualTransformation: VisualTransformation = VisualTransformation.None,
    onTextLayout: (TextLayoutResult) -> Unit = {},
    interactionSource: MutableInteractionSource? = null,
    cursorBrush: Brush = SolidColor(Color.Black),
    decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
        @Composable { innerTextField -> innerTextField() },
) {
    // Holds the latest internal TextFieldValue state. We need to keep it to have the correct value
    // of the composition.
    var textFieldValueState by remember { mutableStateOf(TextFieldValue(text = value)) }
    // Holds the latest TextFieldValue that BasicTextField was recomposed with. We couldn't simply
    // pass `TextFieldValue(text = value)` to the CoreTextField because we need to preserve the
    // composition.
    val textFieldValue = textFieldValueState.copy(text = value)

    SideEffect {
        if (
            textFieldValue.selection != textFieldValueState.selection ||
                textFieldValue.composition != textFieldValueState.composition
        ) {
            textFieldValueState = textFieldValue
        }
    }
    // Last String value that either text field was recomposed with or updated in the onValueChange
    // callback. We keep track of it to prevent calling onValueChange(String) for same String when
    // CoreTextField's onValueChange is called multiple times without recomposition in between.
    var lastTextValue by remember(value) { mutableStateOf(value) }

    CoreTextField(
        value = textFieldValue,
        onValueChange = { newTextFieldValueState ->
            textFieldValueState = newTextFieldValueState

            val stringChangedSinceLastInvocation = lastTextValue != newTextFieldValueState.text
            lastTextValue = newTextFieldValueState.text

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-791-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 826–860)


            if (stringChangedSinceLastInvocation) {
                onValueChange(newTextFieldValueState.text)
            }
        },
        modifier = modifier,
        textStyle = textStyle,
        visualTransformation = visualTransformation,
        onTextLayout = onTextLayout,
        interactionSource = interactionSource,
        cursorBrush = cursorBrush,
        imeOptions = keyboardOptions.toImeOptions(singleLine = singleLine),
        keyboardActions = keyboardActions,
        softWrap = !singleLine,
        minLines = if (singleLine) 1 else minLines,
        maxLines = if (singleLine) 1 else maxLines,
        decorationBox = decorationBox,
        enabled = enabled,
        readOnly = readOnly,
    )
}

/**
 * Basic composable that enables users to edit text via hardware or software keyboard, but provides
 * no decorations like hint or placeholder.
 *
 * Whenever the user edits the text, [onValueChange] is called with the most up to date state
 * represented by [TextFieldValue]. [TextFieldValue] contains the text entered by user, as well as
 * selection, cursor and text composition information. Please check [TextFieldValue] for the
 * description of its contents.
 *
 * It is crucial that the value provided to the [onValueChange] is fed back into [BasicTextField] in
 * order to actually display and continue to edit that text in the field. The value you feed back
 * into the field may be different than the one provided to the [onValueChange] callback, however
 * the following caveats apply:

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-826-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 861–895)

 * - The new value must be provided to [BasicTextField] immediately (i.e. by the next frame), or the
 *   text field may appear to glitch, e.g. the cursor may jump around. For more information about
 *   this requirement, see
 *   [this article](https://developer.android.com/jetpack/compose/text/user-input#state-practices).
 * - The value fed back into the field may be different from the one passed to [onValueChange],
 *   although this may result in the input connection being restarted, which can make the keyboard
 *   flicker for the user. This is acceptable when you're using the callback to, for example, filter
 *   out certain types of input, but should probably not be done on every update when entering
 *   freeform text.
 *
 * This composable provides basic text editing functionality, however does not include any
 * decorations such as borders, hints/placeholder. A design system based implementation such as
 * Material Design Filled text field is typically what is needed to cover most of the needs. This
 * composable is designed to be used when a custom implementation for different design system is
 * needed.
 *
 * Example usage:
 *
 * @sample androidx.compose.foundation.samples.BasicTextFieldSample
 *
 * For example, if you need to include a placeholder in your TextField, you can write a composable
 * using the decoration box like this:
 *
 * @sample androidx.compose.foundation.samples.PlaceholderBasicTextFieldSample
 *
 * If you want to add decorations to your text field, such as icon or similar, and increase the hit
 * target area, use the decoration box:
 *
 * @sample androidx.compose.foundation.samples.TextFieldWithIconSample
 *
 * Note: This overload does not support [KeyboardOptions.showKeyboardOnFocus].
 *
 * @param value The [androidx.compose.ui.text.input.TextFieldValue] to be shown in the
 *   [BasicTextField].
 * @param onValueChange Called when the input service updates the values in [TextFieldValue].

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-861-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 896–920)

 * @param modifier optional [Modifier] for this text field.
 * @param enabled controls the enabled state of the [BasicTextField]. When `false`, the text field
 *   will be neither editable nor focusable, the input of the text field will not be selectable
 * @param readOnly controls the editable state of the [BasicTextField]. When `true`, the text field
 *   can not be modified, however, a user can focus it and copy text from it. Read-only text fields
 *   are usually used to display pre-filled forms that user can not edit
 * @param textStyle Style configuration that applies at character level such as color, font etc.
 * @param keyboardOptions software keyboard options that contains configuration such as
 *   [KeyboardType] and [ImeAction].
 * @param keyboardActions when the input service emits an IME action, the corresponding callback is
 *   called. Note that this IME action may be different from what you specified in
 *   [KeyboardOptions.imeAction].
 * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
 *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
 *   return key as the [ImeAction]. [maxLines] and [minLines] are ignored as both are automatically
 *   set to 1.
 * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param minLines the minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param visualTransformation The visual transformation filter for changing the visual
 *   representation of the input. By default no visual transformation is applied.
 * @param onTextLayout Callback that is executed when a new text layout is calculated. A
 *   [TextLayoutResult] object that callback provides contains paragraph information, size of the
 *   text, baselines and other details. The callback can be used to add additional decoration or

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-896-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 921–950)

 *   functionality to the text. For example, to draw a cursor or selection around the text.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this text field. You can use this to change the text field's
 *   appearance or preview the text field in different states. Note that if `null` is provided,
 *   interactions will still happen internally.
 * @param cursorBrush [Brush] to paint cursor with. If [SolidColor] with [Color.Unspecified]
 *   provided, there will be no cursor drawn
 * @param decorationBox Composable lambda that allows to add decorations around text field, such as
 *   icon, placeholder, helper messages or similar, and automatically increase the hit target area
 *   of the text field. To allow you to control the placement of the inner text field relative to
 *   your decorations, the text field implementation will pass in a framework-controlled composable
 *   parameter "innerTextField" to the decorationBox lambda you provide. You must call
 *   innerTextField exactly once.
 */
@Suppress("DeprecatedCallableAddReplaceWith")
@Deprecated(
    "Use the BasicTextField(state: TextFieldState, ...) overload instead. To migrate: " +
        "create a TextFieldState via rememberTextFieldState(initialText, initialSelection) in " +
        "composition or TextFieldState(initialText, initialSelection) in a state holder; read " +
        "text and selection from state.text and state.selection, and update them programmatically " +
        "via state.edit { ... } or state.setTextAndPlaceCursorAtEnd(text); observe changes for " +
        "side effects via snapshotFlow { state.text }.collect { ... }; and replace onValueChange " +
        "input filtering with InputTransformation, visualTransformation with OutputTransformation " +
        "(or BasicSecureTextField for passwords), singleLine/maxLines/minLines with " +
        "TextFieldLineLimits, decorationBox with TextFieldDecorator, and keyboardActions with " +
        "KeyboardActionHandler. See " +
        "https://developer.android.com/develop/ui/compose/text/migrate-state-based for full " +
        "migration guidance."
)
@Composable

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-921-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 951–985)

public fun BasicTextField(
    value: TextFieldValue,
    onValueChange: (TextFieldValue) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = TextStyle.Default,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    singleLine: Boolean = false,
    maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
    minLines: Int = 1,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    onTextLayout: (TextLayoutResult) -> Unit = {},
    interactionSource: MutableInteractionSource? = null,
    cursorBrush: Brush = SolidColor(Color.Black),
    decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
        @Composable { innerTextField -> innerTextField() },
) {
    CoreTextField(
        value = value,
        onValueChange = {
            if (value != it) {
                onValueChange(it)
            }
        },
        modifier = modifier,
        textStyle = textStyle,
        visualTransformation = visualTransformation,
        onTextLayout = onTextLayout,
        interactionSource = interactionSource,
        cursorBrush = cursorBrush,
        imeOptions = keyboardOptions.toImeOptions(singleLine = singleLine),
        keyboardActions = keyboardActions,
        softWrap = !singleLine,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-951-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)

## androidx.compose.foundation.text BasicTextField.kt source (lines 986–1020)

        minLines = if (singleLine) 1 else minLines,
        maxLines = if (singleLine) 1 else maxLines,
        decorationBox = decorationBox,
        enabled = enabled,
        readOnly = readOnly,
    )
}

@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BasicTextField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = TextStyle.Default,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
    singleLine: Boolean = false,
    maxLines: Int = Int.MAX_VALUE,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    onTextLayout: (TextLayoutResult) -> Unit = {},
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    cursorBrush: Brush = SolidColor(Color.Black),
    decorationBox: @Composable (innerTextField: @Composable () -> Unit) -> Unit =
        @Composable { innerTextField -> innerTextField() },
) {
    BasicTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier,
        enabled = enabled,
        readOnly = readOnly,
        textStyle = textStyle,

Sources: [live-androidx-foundation-foundation-foundation-text-basictextfield-lines-986-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/text/BasicTextField.kt)
