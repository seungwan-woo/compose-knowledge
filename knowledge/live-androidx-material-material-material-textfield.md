---
type: reference
title: androidx.compose.material TextField.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material-material-material-textfield-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 1
    endLine: 35
    sha256: 06e0c7535501df081ba5c1354e97da3305885be3b1f1a460170c4beeecd2fa2a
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

      @file:Suppress("DEPRECATION") // b/552879150

      package androidx.compose.material

      import androidx.compose.foundation.BorderStroke
      import androidx.compose.foundation.ScrollState
      import androidx.compose.foundation.interaction.Interaction
      import androidx.compose.foundation.interaction.MutableInteractionSource
      import androidx.compose.foundation.layout.Box
      import androidx.compose.foundation.layout.PaddingValues
      import androidx.compose.foundation.layout.calculateEndPadding
      import androidx.compose.foundation.layout.calculateStartPadding
      import androidx.compose.foundation.layout.defaultMinSize
      import androidx.compose.foundation.layout.padding
      import androidx.compose.foundation.rememberScrollState
      import androidx.compose.foundation.shape.ZeroCornerSize
      import androidx.compose.foundation.text.BasicTextField
      import androidx.compose.foundation.text.KeyboardActions
      import androidx.compose.foundation.text.KeyboardOptions
  - id: live-androidx-material-material-material-textfield-lines-1019-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 1019
    endLine: 1053
    sha256: 85110750542be5e28a435a9c6cb54ca6df436648e4804b18d39c581bf316bfc9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              }
          return constraints.constrainHeight(
              maxOf(middleSectionHeight.roundToInt(), leadingHeight, trailingHeight)
          )
      }

      /**
       * Places the provided text field, placeholder and label with respect to the baseline offsets in
       * [TextField] when there is a label. When there is no label, [placeWithoutLabel] is used.
       */
      private fun Placeable.PlacementScope.placeWithLabel(
          width: Int,
          height: Int,
          textfieldPlaceable: Placeable,
          labelPlaceable: Placeable?,
          placeholderPlaceable: Placeable?,
          leadingPlaceable: Placeable?,
          trailingPlaceable: Placeable?,
          singleLine: Boolean,
          labelEndPosition: Int,
          textPosition: Int,
          animationProgress: Float,
          density: Float,
      ) {
          leadingPlaceable?.placeRelative(
              0,
              Alignment.CenterVertically.align(leadingPlaceable.height, height),
          )
          trailingPlaceable?.placeRelative(
              width - trailingPlaceable.width,
              Alignment.CenterVertically.align(trailingPlaceable.height, height),
          )
          labelPlaceable?.let {
              // if it's a single line, the label's start position is in the center of the
              // container. When it's a multiline text field, the label's start position is at the
  - id: live-androidx-material-material-material-textfield-lines-1054-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 1054
    endLine: 1088
    sha256: a862f498a416225a9eb90fc51a8fc7e920e6ac147ddb8d329b22dd6be5d174d9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              // top with padding
              val startPosition =
                  if (singleLine) {
                      Alignment.CenterVertically.align(it.height, height)
                  } else {
                      // even though the padding is defined by developer, it only affects text field when
                      // animation progress == 1,
                      // which is when text field is focused or non-empty input text. The start position
                      // of the label is always 16.dp.
                      (TextFieldPadding.value * density).roundToInt()
                  }
              val distance = startPosition - labelEndPosition
              val positionY = startPosition - (distance * animationProgress).roundToInt()
              it.placeRelative(widthOrZero(leadingPlaceable), positionY)
          }
          textfieldPlaceable.placeRelative(widthOrZero(leadingPlaceable), textPosition)
          placeholderPlaceable?.placeRelative(widthOrZero(leadingPlaceable), textPosition)
      }

      /**
       * Places the provided text field and placeholder in [TextField] when there is no label. When there
       * is a label, [placeWithLabel] is used
       */
      private fun Placeable.PlacementScope.placeWithoutLabel(
          width: Int,
          height: Int,
          textPlaceable: Placeable,
          placeholderPlaceable: Placeable?,
          leadingPlaceable: Placeable?,
          trailingPlaceable: Placeable?,
          singleLine: Boolean,
          density: Float,
          paddingValues: PaddingValues,
      ) {
          val topPadding = (paddingValues.calculateTopPadding().value * density).roundToInt()
  - id: live-androidx-material-material-material-textfield-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 106
    endLine: 140
    sha256: c6110aee1eb85b0914f6578d27147d352289e2f527e8a4dcda1de2ca1ee3f556
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * You may provide a placeholder:
       *
       * @sample androidx.compose.material.samples.TextFieldWithPlaceholder
       *
       * You can also provide leading and trailing icons:
       *
       * @sample androidx.compose.material.samples.TextFieldWithIcons
       *
       * To handle the error input state, use [isError] parameter:
       *
       * @sample androidx.compose.material.samples.TextFieldWithErrorState
       *
       * Additionally, you may provide additional message at the bottom:
       *
       * @sample androidx.compose.material.samples.TextFieldWithHelperMessage
       *
       * Hiding a software keyboard on IME action performed:
       *
       * @sample androidx.compose.material.samples.TextFieldWithHideKeyboardOnImeAction
       * @param state [TextFieldState] object that holds the internal editing state of this text field.
       * @param modifier a [Modifier] for this text field
       * @param enabled controls the enabled state of the [TextField]. When `false`, the text field will
       *   be neither editable nor focusable, the input of the text field will not be selectable, visually
       *   text field will appear in the disabled UI state
       * @param readOnly controls the editable state of the [TextField]. When `true`, the text field can
       *   not be modified, however, a user can focus it and copy text from it. Read-only text fields are
       *   usually used to display pre-filled forms that user can not edit
       * @param textStyle the style to be applied to the input text. The default [textStyle] uses the
       *   [LocalTextStyle] defined by the theme
       * @param label the optional label to be displayed inside the text field container. The default text
       *   style for internal [Text] is [Typography.caption] when the text field is in focus and
       *   [Typography.subtitle1] when the text field is not in focus
       * @param placeholder the optional placeholder to be displayed when the text field is in focus and
       *   the input text is empty. The default text style for internal [Text] is [Typography.subtitle1]
  - id: live-androidx-material-material-material-textfield-lines-1089-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 1089
    endLine: 1123
    sha256: 5b69257834eab3d38ebc56a4a7aff21a78f06974c2cbd769f21318622557650d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          leadingPlaceable?.placeRelative(
              0,
              Alignment.CenterVertically.align(leadingPlaceable.height, height),
          )
          trailingPlaceable?.placeRelative(
              width - trailingPlaceable.width,
              Alignment.CenterVertically.align(trailingPlaceable.height, height),
          )

          // Single line text field without label places its input center vertically. Multiline text
          // field without label places its input at the top with padding
          val textVerticalPosition =
              if (singleLine) {
                  Alignment.CenterVertically.align(textPlaceable.height, height)
              } else {
                  topPadding
              }
          textPlaceable.placeRelative(widthOrZero(leadingPlaceable), textVerticalPosition)

          // placeholder is placed similar to the text input above
          placeholderPlaceable?.let {
              val placeholderVerticalPosition =
                  if (singleLine) {
                      Alignment.CenterVertically.align(placeholderPlaceable.height, height)
                  } else {
                      topPadding
                  }
              it.placeRelative(widthOrZero(leadingPlaceable), placeholderVerticalPosition)
          }
      }

      /** A draw modifier that draws a bottom indicator line in [TextField] */
      internal fun Modifier.drawIndicatorLine(indicatorBorder: BorderStroke): Modifier {
          val strokeWidthDp = indicatorBorder.width
  - id: live-androidx-material-material-material-textfield-lines-1124-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 1124
    endLine: 1145
    sha256: 71215875a88e3122bca7a1e394b8e5f7f8071db01c30bd5e8cdf4a22ff7ab837
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          return drawWithContent {
              drawContent()
              if (strokeWidthDp == Dp.Hairline) return@drawWithContent
              val strokeWidth = strokeWidthDp.value * density
              val y = size.height - strokeWidth / 2
              drawLine(indicatorBorder.brush, Offset(0f, y), Offset(size.width, y), strokeWidth)
          }
      }

      /** Padding from the label's baseline to the top */
      internal val FirstBaselineOffset
          get() = 20.dp

      /** Padding from input field to the bottom */
      internal val TextFieldBottomPadding
          get() = 10.dp

      /** Padding from label's baseline (or FirstBaselineOffset) to the input field */
      /*@VisibleForTesting*/
      internal val TextFieldTopPadding
          get() = 2.dp
  - id: live-androidx-material-material-material-textfield-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 141
    endLine: 167
    sha256: a76bb9b761daa3314fb497e1edd69a761c7bbd20571cb1ff6ee89835c63856e8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param leadingIcon the optional leading icon to be displayed at the beginning of the text field
       *   container
       * @param trailingIcon the optional trailing icon to be displayed at the end of the text field
       *   container
       * @param isError indicates if the text field's current value is in error. If set to true, the
       *   label, bottom indicator and trailing icon by default will be displayed in error color
       * @param inputTransformation Optional [InputTransformation] that will be used to transform changes
       *   to the [TextFieldState] made by the user. The transformation will be applied to changes made by
       *   hardware and software keyboard events, pasting or dropping text, accessibility services, and
       *   tests. The transformation will _not_ be applied when changing the [state] programmatically, or
       *   when the transformation is changed. If the transformation is changed on an existing text field,
       *   it will be applied to the next user edit. the transformation will not immediately affect the
       *   current [state].
       * @param outputTransformation An [OutputTransformation] that transforms how the contents of the
       *   text field are presented.
       * @param keyboardOptions software keyboard options that contains configuration such as
       *   [KeyboardType] and [ImeAction].
       * @param onKeyboardAction Called when the user presses the action button in the input method editor
       *   (IME), or by pressing the enter key on a hardware keyboard. By default this parameter is null,
       *   and would execute the default behavior for a received IME Action e.g., [ImeAction.Done] would
       *   close the keyboard, [ImeAction.Next] would switch the focus to the next focusable item on the
       *   screen.
       * @param lineLimits Whether the text field should be [SingleLine], scroll horizontally, and ignore
       *   newlines; or [MultiLine] and grow and scroll vertically. If [SingleLine] is passed, all newline
       *   characters ('\n') within the text will be replaced with regular whitespace (' '), ensuring that
       *   the contents of the text field are presented in a single line.
       * @param scrollState Scroll state that manages either horizontal or vertical scroll of the text
  - id: live-androidx-material-material-material-textfield-lines-168-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 168
    endLine: 202
    sha256: 03a663c8f9106e58d75572bbb41cad0064770c8339e45ccf6b39e833623f0a92
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   field. If [lineLimits] is [SingleLine], this text field is treated as single line with
       *   horizontal scroll behavior. In other cases the text field becomes vertically scrollable.
       * @param shape the shape of the text field's container
       * @param colors [TextFieldColors] that will be used to resolve color of the text, content
       *   (including label, placeholder, leading and trailing icons, indicator line) and background for
       *   this text field in different states. See [TextFieldDefaults.textFieldColors]
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this text field. You can use this to change the text field's
       *   appearance or preview the text field in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.TextField. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun TextField(
          state: TextFieldState,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = LocalTextStyle.current,
          label: @Composable (() -> Unit)? = null,
          placeholder: @Composable (() -> Unit)? = null,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          isError: Boolean = false,
          inputTransformation: InputTransformation? = null,
          outputTransformation: OutputTransformation? = null,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          onKeyboardAction: KeyboardActionHandler? = null,
          lineLimits: TextFieldLineLimits = TextFieldLineLimits.Default,
  - id: live-androidx-material-material-material-textfield-lines-203-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 203
    endLine: 237
    sha256: d065abb46c82bdb42bb353cb249c3e3dd2579654a311cca812f4ad8f4ad391aa
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          scrollState: ScrollState = rememberScrollState(),
          shape: Shape = TextFieldDefaults.TextFieldShape,
          colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
          interactionSource: MutableInteractionSource? = null,
      ) {
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          // If color is not provided via the text style, use content color as a default
          val textColor = textStyle.color.takeOrElse { colors.textColor(enabled).value }
          val mergedTextStyle = textStyle.merge(TextStyle(color = textColor))

          BasicTextField(
              state = state,
              modifier =
                  modifier
                      .indicatorLine(enabled, isError, interactionSource, colors)
                      .defaultErrorSemantics(isError, getString(Strings.DefaultErrorMessage))
                      .defaultMinSize(
                          minWidth = TextFieldDefaults.MinWidth,
                          minHeight = TextFieldDefaults.MinHeight,
                      ),
              enabled = enabled,
              readOnly = readOnly,
              textStyle = mergedTextStyle,
              cursorBrush = SolidColor(colors.cursorColor(isError).value),
              inputTransformation = inputTransformation,
              outputTransformation = outputTransformation,
              keyboardOptions = keyboardOptions,
              onKeyboardAction = onKeyboardAction,
              interactionSource = interactionSource,
              scrollState = scrollState,
              lineLimits = lineLimits,
              decorator = { innerTextField ->
                  val textPostTransformation =
                      if (outputTransformation == null) {
  - id: live-androidx-material-material-material-textfield-lines-238-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 238
    endLine: 272
    sha256: a875a7619e5783ac12ec1407389c2885fdcf09ac279038cda85a3b0e2f271dfa
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          state.text.toString()
                      } else {
                          // TODO: use constructor to create TextFieldBuffer from TextFieldState when
                          // available
                          lateinit var buffer: TextFieldBuffer
                          state.edit { buffer = this }
                          // after edit completes, mutations on buffer are ineffective
                          with(outputTransformation) { buffer.transformOutput() }
                          buffer.asCharSequence().toString()
                      }

                  TextFieldDefaults.TextFieldDecorationBox(
                      value = textPostTransformation,
                      visualTransformation = VisualTransformation.None,
                      innerTextField = innerTextField,
                      placeholder = placeholder,
                      label = label,
                      leadingIcon = leadingIcon,
                      trailingIcon = trailingIcon,
                      singleLine = lineLimits == SingleLine,
                      enabled = enabled,
                      isError = isError,
                      interactionSource = interactionSource,
                      shape = shape,
                      colors = colors,
                  )
              },
          )
      }

      /**
       * [Material Design filled text
       * field](https://m2.material.io/components/text-fields#filled-text-field).
       *
       * Filled text fields have more visual emphasis than outlined text fields, making them stand out
  - id: live-androidx-material-material-material-textfield-lines-273-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 273
    endLine: 304
    sha256: c2f4aa423fb8d611854ef1d5a246869d86c6d4e2b906b5f7443bb757c9d4ea34
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * when surrounded by other content and components.
       *
       * ![Filled text field
       * image](https://developer.android.com/images/reference/androidx/compose/material/filled-text-field.png)
       *
       * If you are looking for an outlined version, see [OutlinedTextField].
       *
       * If apart from input text change you also want to observe the cursor location, selection range, or
       * IME composition use the TextField overload with the [TextFieldValue] parameter instead.
       *
       * @param value the input text to be shown in the text field
       * @param onValueChange the callback that is triggered when the input service updates the text. An
       *   updated text comes as a parameter of the callback
       * @param modifier a [Modifier] for this text field
       * @param enabled controls the enabled state of the [TextField]. When `false`, the text field will
       *   be neither editable nor focusable, the input of the text field will not be selectable, visually
       *   text field will appear in the disabled UI state
       * @param readOnly controls the editable state of the [TextField]. When `true`, the text field can
       *   not be modified, however, a user can focus it and copy text from it. Read-only text fields are
       *   usually used to display pre-filled forms that user can not edit
       * @param textStyle the style to be applied to the input text. The default [textStyle] uses the
       *   [LocalTextStyle] defined by the theme
       * @param label the optional label to be displayed inside the text field container. The default text
       *   style for internal [Text] is [Typography.caption] when the text field is in focus and
       *   [Typography.subtitle1] when the text field is not in focus
       * @param placeholder the optional placeholder to be displayed when the text field is in focus and
       *   the input text is empty. The default text style for internal [Text] is [Typography.subtitle1]
       * @param leadingIcon the optional leading icon to be displayed at the beginning of the text field
       *   container
       * @param trailingIcon the optional trailing icon to be displayed at the end of the text field
       *   container
       * @param isError indicates if the text field's current value is in error. If set to true, the
  - id: live-androidx-material-material-material-textfield-lines-305-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 305
    endLine: 332
    sha256: 5e325fc118e45d5fff4b6934f2ed80655c26cf6acad087d618d1f6b96c261182
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   label, bottom indicator and trailing icon by default will be displayed in error color
       * @param visualTransformation transforms the visual representation of the input [value] For
       *   example, you can use
       *   [PasswordVisualTransformation][androidx.compose.ui.text.input.PasswordVisualTransformation] to
       *   create a password text field. By default no visual transformation is applied
       * @param keyboardOptions software keyboard options that contains configuration such as
       *   [KeyboardType] and [ImeAction].
       * @param keyboardActions when the input service emits an IME action, the corresponding callback is
       *   called. Note that this IME action may be different from what you specified in
       *   [KeyboardOptions.imeAction].
       * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
       *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
       *   return key as the [ImeAction]. Note that [maxLines] parameter will be ignored as the maxLines
       *   attribute will be automatically set to 1.
       * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param minLines the minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this text field. You can use this to change the text field's
       *   appearance or preview the text field in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
       * @param shape the shape of the text field's container
       * @param colors [TextFieldColors] that will be used to resolve color of the text, content
       *   (including label, placeholder, leading and trailing icons, indicator line) and background for
       *   this text field in different states. See [TextFieldDefaults.textFieldColors]
       */
      @Deprecated(
  - id: live-androidx-material-material-material-textfield-lines-333-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 333
    endLine: 367
    sha256: 673c813ecde2206935981b4bda6fef20de540eeb6a5c5cfc4f99ab1758d24471
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; it " +
              "has been superseded by Material 3. The Material 3 equivalent is the " +
              "androidx.compose.material3.TextField(state: TextFieldState, ...) overload (create a " +
              "state with rememberTextFieldState(initialText) and read state.text). See " +
              "https://developer.android.com/develop/ui/compose/text/migrate-state-based for state " +
              "migration guidance. " +
              "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun TextField(
          value: String,
          onValueChange: (String) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = LocalTextStyle.current,
          label: @Composable (() -> Unit)? = null,
          placeholder: @Composable (() -> Unit)? = null,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          isError: Boolean = false,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions(),
          singleLine: Boolean = false,
          maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
          minLines: Int = 1,
          interactionSource: MutableInteractionSource? = null,
          shape: Shape = TextFieldDefaults.TextFieldShape,
          colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
      ) {
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          // If color is not provided via the text style, use content color as a default
          val textColor = textStyle.color.takeOrElse { colors.textColor(enabled).value }
  - id: live-androidx-material-material-material-textfield-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 36
    endLine: 70
    sha256: f4b0b5e5d3dc5541aecad79a4b522e2f051431138a41793568d9de5c8023b461
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.foundation.text.input.InputTransformation
      import androidx.compose.foundation.text.input.KeyboardActionHandler
      import androidx.compose.foundation.text.input.OutputTransformation
      import androidx.compose.foundation.text.input.TextFieldBuffer
      import androidx.compose.foundation.text.input.TextFieldLineLimits
      import androidx.compose.foundation.text.input.TextFieldLineLimits.MultiLine
      import androidx.compose.foundation.text.input.TextFieldLineLimits.SingleLine
      import androidx.compose.foundation.text.input.TextFieldState
      import androidx.compose.material.TextFieldDefaults.indicatorLine
      import androidx.compose.material.internal.subtractConstraintSafely
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.remember
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.draw.drawWithContent
      import androidx.compose.ui.geometry.Offset
      import androidx.compose.ui.graphics.Shape
      import androidx.compose.ui.graphics.SolidColor
      import androidx.compose.ui.graphics.takeOrElse
      import androidx.compose.ui.layout.AlignmentLine
      import androidx.compose.ui.layout.IntrinsicMeasurable
      import androidx.compose.ui.layout.IntrinsicMeasureScope
      import androidx.compose.ui.layout.LastBaseline
      import androidx.compose.ui.layout.Layout
      import androidx.compose.ui.layout.Measurable
      import androidx.compose.ui.layout.MeasurePolicy
      import androidx.compose.ui.layout.MeasureResult
      import androidx.compose.ui.layout.MeasureScope
      import androidx.compose.ui.layout.Placeable
      import androidx.compose.ui.layout.layoutId
      import androidx.compose.ui.platform.LocalLayoutDirection
      import androidx.compose.ui.text.TextStyle
      import androidx.compose.ui.text.input.ImeAction
      import androidx.compose.ui.text.input.KeyboardType
      import androidx.compose.ui.text.input.TextFieldValue
  - id: live-androidx-material-material-material-textfield-lines-368-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 368
    endLine: 402
    sha256: 21c06a4f75297af5c03a25e923909358a4d5e2e63fb39f28423e65bd13f4af80
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val mergedTextStyle = textStyle.merge(TextStyle(color = textColor))

          BasicTextField(
              value = value,
              modifier =
                  modifier
                      .indicatorLine(enabled, isError, interactionSource, colors)
                      .defaultErrorSemantics(isError, getString(Strings.DefaultErrorMessage))
                      .defaultMinSize(
                          minWidth = TextFieldDefaults.MinWidth,
                          minHeight = TextFieldDefaults.MinHeight,
                      ),
              onValueChange = onValueChange,
              enabled = enabled,
              readOnly = readOnly,
              textStyle = mergedTextStyle,
              cursorBrush = SolidColor(colors.cursorColor(isError).value),
              visualTransformation = visualTransformation,
              keyboardOptions = keyboardOptions,
              keyboardActions = keyboardActions,
              interactionSource = interactionSource,
              singleLine = singleLine,
              maxLines = maxLines,
              minLines = minLines,
              decorationBox =
                  @Composable { innerTextField ->
                      // places leading icon, text field with label and placeholder, trailing icon
                      TextFieldDefaults.TextFieldDecorationBox(
                          value = value,
                          visualTransformation = visualTransformation,
                          innerTextField = innerTextField,
                          placeholder = placeholder,
                          label = label,
                          leadingIcon = leadingIcon,
                          trailingIcon = trailingIcon,
  - id: live-androidx-material-material-material-textfield-lines-403-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 403
    endLine: 437
    sha256: 1a52e89da0d98e447f0ce5d037ccfd5e976b50d79d249b23ca6574d71fb3033c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          singleLine = singleLine,
                          enabled = enabled,
                          isError = isError,
                          interactionSource = interactionSource,
                          shape = shape,
                          colors = colors,
                      )
                  },
          )
      }

      @Deprecated(
          "Maintained for binary compatibility. Use version with minLines instead",
          level = DeprecationLevel.HIDDEN,
      )
      @Composable
      public fun TextField(
          value: String,
          onValueChange: (String) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = LocalTextStyle.current,
          label: @Composable (() -> Unit)? = null,
          placeholder: @Composable (() -> Unit)? = null,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          isError: Boolean = false,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions(),
          singleLine: Boolean = false,
          maxLines: Int = Int.MAX_VALUE,
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          shape: Shape =
  - id: live-androidx-material-material-material-textfield-lines-438-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 438
    endLine: 472
    sha256: 352718e7ad5860043e3056b39272e45667fb02b56899d34ccbc301edd603573a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              MaterialTheme.shapes.small.copy(bottomEnd = ZeroCornerSize, bottomStart = ZeroCornerSize),
          colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
      ) {
          TextField(
              value,
              onValueChange,
              modifier,
              enabled,
              readOnly,
              textStyle,
              label,
              placeholder,
              leadingIcon,
              trailingIcon,
              isError,
              visualTransformation,
              keyboardOptions,
              keyboardActions,
              singleLine,
              maxLines,
              1,
              interactionSource,
              shape,
              colors,
          )
      }

      /**
       * [Material Design filled text
       * field](https://m2.material.io/components/text-fields#filled-text-field).
       *
       * Filled text fields have more visual emphasis than outlined text fields, making them stand out
       * when surrounded by other content and components.
       *
       * ![Filled text field
  - id: live-androidx-material-material-material-textfield-lines-473-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 473
    endLine: 502
    sha256: 3d10c2cf4cc04dd656aab30d0cfd8c8c1efa883cc5ea0875279f1060a5a134ad
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * image](https://developer.android.com/images/reference/androidx/compose/material/filled-text-field.png)
       *
       * If you are looking for an outlined version, see [OutlinedTextField]. For a text field
       * specifically designed for passwords or other secure content, see [SecureTextField].
       *
       * This overload provides access to the input text, cursor position, selection range and IME
       * composition. If you only want to observe an input text change, use the TextField overload with
       * the [String] parameter instead.
       *
       * @param value the input [TextFieldValue] to be shown in the text field
       * @param onValueChange the callback that is triggered when the input service updates values in
       *   [TextFieldValue]. An updated [TextFieldValue] comes as a parameter of the callback
       * @param modifier a [Modifier] for this text field
       * @param enabled controls the enabled state of the [TextField]. When `false`, the text field will
       *   be neither editable nor focusable, the input of the text field will not be selectable, visually
       *   text field will appear in the disabled UI state
       * @param readOnly controls the editable state of the [TextField]. When `true`, the text field can
       *   not be modified, however, a user can focus it and copy text from it. Read-only text fields are
       *   usually used to display pre-filled forms that user can not edit
       * @param textStyle the style to be applied to the input text. The default [textStyle] uses the
       *   [LocalTextStyle] defined by the theme
       * @param label the optional label to be displayed inside the text field container. The default text
       *   style for internal [Text] is [Typography.caption] when the text field is in focus and
       *   [Typography.subtitle1] when the text field is not in focus
       * @param placeholder the optional placeholder to be displayed when the text field is in focus and
       *   the input text is empty. The default text style for internal [Text] is [Typography.subtitle1]
       * @param leadingIcon the optional leading icon to be displayed at the beginning of the text field
       *   container
       * @param trailingIcon the optional trailing icon to be displayed at the end of the text field
       *   container
  - id: live-androidx-material-material-material-textfield-lines-503-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 503
    endLine: 528
    sha256: c4ae8ba8cd0bab7816a420e6344d4f3e908d98f1f2efb16c0de22dbe20840d75
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param isError indicates if the text field's current value is in error state. If set to true, the
       *   label, bottom indicator and trailing icon by default will be displayed in error color
       * @param visualTransformation transforms the visual representation of the input [value]. For
       *   example, you can use
       *   [PasswordVisualTransformation][androidx.compose.ui.text.input.PasswordVisualTransformation] to
       *   create a password text field. By default no visual transformation is applied
       * @param keyboardOptions software keyboard options that contains configuration such as
       *   [KeyboardType] and [ImeAction].
       * @param keyboardActions when the input service emits an IME action, the corresponding callback is
       *   called. Note that this IME action may be different from what you specified in
       *   [KeyboardOptions.imeAction].
       * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
       *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
       *   return key as the [ImeAction]. Note that [maxLines] parameter will be ignored as the maxLines
       *   attribute will be automatically set to 1.
       * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param minLines the minimum height in terms of minimum number of visible lines. It is required
       *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this text field. You can use this to change the text field's
       *   appearance or preview the text field in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
       * @param shape the shape of the text field's container
       * @param colors [TextFieldColors] that will be used to resolve color of the text, content
       *   (including label, placeholder, leading and trailing icons, indicator line) and background for
  - id: live-androidx-material-material-material-textfield-lines-529-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 529
    endLine: 563
    sha256: 4c8d2eed80b217745340da6f7b15b0e77e40feae69f6fe3bc1a1361aec0c43ae
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   this text field in different states. See [TextFieldDefaults.textFieldColors]
       */
      @Deprecated(
          "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; it " +
              "has been superseded by Material 3. The Material 3 equivalent is the " +
              "androidx.compose.material3.TextField(state: TextFieldState, ...) overload (create a " +
              "state with rememberTextFieldState(initialText, initialSelection) and read state.text " +
              "and state.selection). See " +
              "https://developer.android.com/develop/ui/compose/text/migrate-state-based for state " +
              "migration guidance. " +
              "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun TextField(
          value: TextFieldValue,
          onValueChange: (TextFieldValue) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = LocalTextStyle.current,
          label: @Composable (() -> Unit)? = null,
          placeholder: @Composable (() -> Unit)? = null,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          isError: Boolean = false,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions(),
          singleLine: Boolean = false,
          maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
          minLines: Int = 1,
          interactionSource: MutableInteractionSource? = null,
          shape: Shape = TextFieldDefaults.TextFieldShape,
          colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
      ) {
  - id: live-androidx-material-material-material-textfield-lines-564-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 564
    endLine: 598
    sha256: e850e2fe705f2272174ad771bd3fc4afb457f03ca832edaa6f86843b1bff8f45
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          // If color is not provided via the text style, use content color as a default
          val textColor = textStyle.color.takeOrElse { colors.textColor(enabled).value }
          val mergedTextStyle = textStyle.merge(TextStyle(color = textColor))

          BasicTextField(
              value = value,
              modifier =
                  modifier
                      .indicatorLine(enabled, isError, interactionSource, colors)
                      .defaultErrorSemantics(isError, getString(Strings.DefaultErrorMessage))
                      .defaultMinSize(
                          minWidth = TextFieldDefaults.MinWidth,
                          minHeight = TextFieldDefaults.MinHeight,
                      ),
              onValueChange = onValueChange,
              enabled = enabled,
              readOnly = readOnly,
              textStyle = mergedTextStyle,
              cursorBrush = SolidColor(colors.cursorColor(isError).value),
              visualTransformation = visualTransformation,
              keyboardOptions = keyboardOptions,
              keyboardActions = keyboardActions,
              interactionSource = interactionSource,
              singleLine = singleLine,
              maxLines = maxLines,
              minLines = minLines,
              decorationBox =
                  @Composable { innerTextField ->
                      // places leading icon, text field with label and placeholder, trailing icon
                      TextFieldDefaults.TextFieldDecorationBox(
                          value = value.text,
                          visualTransformation = visualTransformation,
                          innerTextField = innerTextField,
  - id: live-androidx-material-material-material-textfield-lines-599-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 599
    endLine: 633
    sha256: f1365a9c58943ae800b37ad9692da5cd6cfb7336ed74c5ea592ebe24a0efa60a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          placeholder = placeholder,
                          label = label,
                          leadingIcon = leadingIcon,
                          trailingIcon = trailingIcon,
                          singleLine = singleLine,
                          enabled = enabled,
                          isError = isError,
                          interactionSource = interactionSource,
                          shape = shape,
                          colors = colors,
                      )
                  },
          )
      }

      @Deprecated(
          "Maintained for binary compatibility. Use version with minLines instead",
          level = DeprecationLevel.HIDDEN,
      )
      @Composable
      public fun TextField(
          value: TextFieldValue,
          onValueChange: (TextFieldValue) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          readOnly: Boolean = false,
          textStyle: TextStyle = LocalTextStyle.current,
          label: @Composable (() -> Unit)? = null,
          placeholder: @Composable (() -> Unit)? = null,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          isError: Boolean = false,
          visualTransformation: VisualTransformation = VisualTransformation.None,
          keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
          keyboardActions: KeyboardActions = KeyboardActions(),
  - id: live-androidx-material-material-material-textfield-lines-634-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 634
    endLine: 668
    sha256: 02212334cd9f99866a0f62f23bf6156c1225599e0c534dbdae27de82a5774d4b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          singleLine: Boolean = false,
          maxLines: Int = Int.MAX_VALUE,
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          shape: Shape = TextFieldDefaults.TextFieldShape,
          colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
      ) {
          TextField(
              value,
              onValueChange,
              modifier,
              enabled,
              readOnly,
              textStyle,
              label,
              placeholder,
              leadingIcon,
              trailingIcon,
              isError,
              visualTransformation,
              keyboardOptions,
              keyboardActions,
              singleLine,
              maxLines,
              1,
              interactionSource,
              shape,
              colors,
          )
      }

      /**
       * Composable responsible for measuring and laying out leading and trailing icons, label,
       * placeholder and the input field.
       */
      @Composable
  - id: live-androidx-material-material-material-textfield-lines-669-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 669
    endLine: 703
    sha256: bbdca7a96b01094fc4ba3598cd2aedee29ca43449215430c10f77ef47b73b130
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      internal fun TextFieldLayout(
          modifier: Modifier,
          textField: @Composable () -> Unit,
          label: @Composable (() -> Unit)?,
          placeholder: @Composable ((Modifier) -> Unit)?,
          leading: @Composable (() -> Unit)?,
          trailing: @Composable (() -> Unit)?,
          singleLine: Boolean,
          animationProgress: Float,
          paddingValues: PaddingValues,
      ) {
          val measurePolicy =
              remember(singleLine, animationProgress, paddingValues) {
                  TextFieldMeasurePolicy(singleLine, animationProgress, paddingValues)
              }
          val layoutDirection = LocalLayoutDirection.current
          Layout(
              modifier = modifier,
              content = {
                  if (leading != null) {
                      Box(
                          modifier = Modifier.layoutId(LeadingId).minimumInteractiveComponentSize(),
                          contentAlignment = Alignment.Center,
                      ) {
                          leading()
                      }
                  }
                  if (trailing != null) {
                      Box(
                          modifier = Modifier.layoutId(TrailingId).minimumInteractiveComponentSize(),
                          contentAlignment = Alignment.Center,
                      ) {
                          trailing()
                      }
                  }
  - id: live-androidx-material-material-material-textfield-lines-704-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 704
    endLine: 738
    sha256: 9896fff468cb4b45a86bb8585b5faaad820ccd496276712ffc64c1a836e40c3e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
      
                  val startTextFieldPadding = paddingValues.calculateStartPadding(layoutDirection)
                  val endTextFieldPadding = paddingValues.calculateEndPadding(layoutDirection)
                  val padding =
                      Modifier.padding(
                          start =
                              if (leading != null) {
                                  (startTextFieldPadding - HorizontalIconPadding).coerceAtLeast(0.dp)
                              } else {
                                  startTextFieldPadding
                              },
                          end =
                              if (trailing != null) {
                                  (endTextFieldPadding - HorizontalIconPadding).coerceAtLeast(0.dp)
                              } else {
                                  endTextFieldPadding
                              },
                      )
                  if (placeholder != null) {
                      placeholder(Modifier.layoutId(PlaceholderId).then(padding))
                  }
                  if (label != null) {
                      Box(Modifier.layoutId(LabelId).then(padding)) { label() }
                  }
                  Box(
                      modifier = Modifier.layoutId(TextFieldId).then(padding),
                      propagateMinConstraints = true,
                  ) {
                      textField()
                  }
              },
              measurePolicy = measurePolicy,
          )
      }
  - id: live-androidx-material-material-material-textfield-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 71
    endLine: 105
    sha256: af69ed6ca1fa9a7cdf3135f8fe679ec54898ad2b39c8905aaf4ad50be634ff0d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.text.input.VisualTransformation
      import androidx.compose.ui.unit.Constraints
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.coerceAtLeast
      import androidx.compose.ui.unit.constrainHeight
      import androidx.compose.ui.unit.constrainWidth
      import androidx.compose.ui.unit.dp
      import androidx.compose.ui.unit.offset
      import androidx.compose.ui.util.fastFirst
      import androidx.compose.ui.util.fastFirstOrNull
      import kotlin.math.max
      import kotlin.math.roundToInt

      /**
       * [Material Design filled text
       * field](https://m2.material.io/components/text-fields#filled-text-field).
       *
       * Filled text fields have more visual emphasis than outlined text fields, making them stand out
       * when surrounded by other content and components.
       *
       * ![Filled text field
       * image](https://developer.android.com/images/reference/androidx/compose/material/filled-text-field.png)
       *
       * If you are looking for an outlined version, see [OutlinedTextField].
       *
       * This overload of [TextField] uses [TextFieldState] to keep track of its text content and position
       * of the cursor or selection.
       *
       * A simple single line text field looks like:
       *
       * @sample androidx.compose.material.samples.SimpleTextFieldSample
       *
       * You can control the initial text input and selection:
       *
       * @sample androidx.compose.material.samples.TextFieldWithInitialValueAndSelection
  - id: live-androidx-material-material-material-textfield-lines-739-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 739
    endLine: 773
    sha256: 4b14c1f7c55bff82d314432e70d90e629a291623cf010a4c4ac00b2b5450c6d5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private class TextFieldMeasurePolicy(
          private val singleLine: Boolean,
          private val animationProgress: Float,
          private val paddingValues: PaddingValues,
      ) : MeasurePolicy {
          override fun MeasureScope.measure(
              measurables: List<Measurable>,
              constraints: Constraints,
          ): MeasureResult {
              val topPaddingValue = paddingValues.calculateTopPadding().roundToPx()
              val bottomPaddingValue = paddingValues.calculateBottomPadding().roundToPx()

              // padding between label and input text
              val topPadding = TextFieldTopPadding.roundToPx()
              var occupiedSpaceHorizontally = 0

              // measure leading icon
              val looseConstraints = constraints.copy(minWidth = 0, minHeight = 0)
              val leadingPlaceable =
                  measurables.fastFirstOrNull { it.layoutId == LeadingId }?.measure(looseConstraints)
              occupiedSpaceHorizontally += widthOrZero(leadingPlaceable)

              // measure trailing icon
              val trailingPlaceable =
                  measurables
                      .fastFirstOrNull { it.layoutId == TrailingId }
                      ?.measure(looseConstraints.offset(horizontal = -occupiedSpaceHorizontally))
              occupiedSpaceHorizontally += widthOrZero(trailingPlaceable)

              // measure label
              val labelConstraints =
                  looseConstraints.offset(
                      vertical = -bottomPaddingValue,
                      horizontal = -occupiedSpaceHorizontally,
                  )
  - id: live-androidx-material-material-material-textfield-lines-774-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 774
    endLine: 808
    sha256: 2e6c3181bdee7aec8ac1b763587abf383e944ac34d358bbd95922c879cc7be9b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              val labelPlaceable =
                  measurables.fastFirstOrNull { it.layoutId == LabelId }?.measure(labelConstraints)
              val lastBaseline =
                  labelPlaceable?.get(LastBaseline)?.let {
                      if (it != AlignmentLine.Unspecified) it else labelPlaceable.height
                  } ?: 0
              val effectiveLabelBaseline = max(lastBaseline, topPaddingValue)

              // measure input field
              // input field is laid out differently depending on whether the label is present or not
              val verticalConstraintOffset =
                  if (labelPlaceable != null) {
                      -bottomPaddingValue - topPadding - effectiveLabelBaseline
                  } else {
                      -topPaddingValue - bottomPaddingValue
                  }
              val textFieldConstraints =
                  constraints
                      .copy(minHeight = 0)
                      .offset(
                          vertical = verticalConstraintOffset,
                          horizontal = -occupiedSpaceHorizontally,
                      )
              val textFieldPlaceable =
                  measurables.fastFirst { it.layoutId == TextFieldId }.measure(textFieldConstraints)

              // measure placeholder
              val placeholderConstraints = textFieldConstraints.copy(minWidth = 0)
              val placeholderPlaceable =
                  measurables
                      .fastFirstOrNull { it.layoutId == PlaceholderId }
                      ?.measure(placeholderConstraints)

              val width =
                  calculateWidth(
  - id: live-androidx-material-material-material-textfield-lines-809-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 809
    endLine: 843
    sha256: 11210ff9e246de01e65cfa51e581e628a6f180446d939d875319247ce1d1bb72
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      widthOrZero(leadingPlaceable),
                      widthOrZero(trailingPlaceable),
                      textFieldPlaceable.width,
                      widthOrZero(labelPlaceable),
                      widthOrZero(placeholderPlaceable),
                      constraints,
                  )
              val height =
                  calculateHeight(
                      textFieldPlaceable.height,
                      labelPlaceable != null,
                      effectiveLabelBaseline,
                      heightOrZero(leadingPlaceable),
                      heightOrZero(trailingPlaceable),
                      heightOrZero(placeholderPlaceable),
                      constraints,
                      density,
                      paddingValues,
                  )

              return layout(width, height) {
                  if (labelPlaceable != null) {
                      // label's final position is always relative to the baseline
                      val labelEndPosition = (topPaddingValue - lastBaseline).coerceAtLeast(0)
                      placeWithLabel(
                          width,
                          height,
                          textFieldPlaceable,
                          labelPlaceable,
                          placeholderPlaceable,
                          leadingPlaceable,
                          trailingPlaceable,
                          singleLine,
                          labelEndPosition,
                          effectiveLabelBaseline + topPadding,
  - id: live-androidx-material-material-material-textfield-lines-844-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 844
    endLine: 878
    sha256: 6ab05c097ce90de00f245a9309bd56c92e3e9729a262f31b48dac4e90f08803d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          animationProgress,
                          density,
                      )
                  } else {
                      placeWithoutLabel(
                          width,
                          height,
                          textFieldPlaceable,
                          placeholderPlaceable,
                          leadingPlaceable,
                          trailingPlaceable,
                          singleLine,
                          density,
                          paddingValues,
                      )
                  }
              }
          }

          override fun IntrinsicMeasureScope.maxIntrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
          ): Int {
              return intrinsicHeight(measurables, width) { intrinsicMeasurable, w ->
                  intrinsicMeasurable.maxIntrinsicHeight(w)
              }
          }

          override fun IntrinsicMeasureScope.minIntrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
          ): Int {
              return intrinsicHeight(measurables, width) { intrinsicMeasurable, w ->
                  intrinsicMeasurable.minIntrinsicHeight(w)
              }
  - id: live-androidx-material-material-material-textfield-lines-879-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 879
    endLine: 913
    sha256: 15722f9af0c960812e46bce6767cf37f73f10aafe0fde3fab238cf6a7bb4c5d8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }

          override fun IntrinsicMeasureScope.maxIntrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
          ): Int {
              return intrinsicWidth(measurables, height) { intrinsicMeasurable, h ->
                  intrinsicMeasurable.maxIntrinsicWidth(h)
              }
          }

          override fun IntrinsicMeasureScope.minIntrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
          ): Int {
              return intrinsicWidth(measurables, height) { intrinsicMeasurable, h ->
                  intrinsicMeasurable.minIntrinsicWidth(h)
              }
          }

          private fun intrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
              intrinsicMeasurer: (IntrinsicMeasurable, Int) -> Int,
          ): Int {
              val textFieldWidth =
                  intrinsicMeasurer(measurables.fastFirst { it.layoutId == TextFieldId }, height)
              val labelWidth =
                  measurables
                      .fastFirstOrNull { it.layoutId == LabelId }
                      ?.let { intrinsicMeasurer(it, height) } ?: 0
              val trailingWidth =
                  measurables
                      .fastFirstOrNull { it.layoutId == TrailingId }
                      ?.let { intrinsicMeasurer(it, height) } ?: 0
  - id: live-androidx-material-material-material-textfield-lines-914-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 914
    endLine: 948
    sha256: dc8a2c2941723d4e098e7a8fc4ebbfd7b2f2233dce03760b5e3c6c5f7a904aca
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              val leadingWidth =
                  measurables
                      .fastFirstOrNull { it.layoutId == LeadingId }
                      ?.let { intrinsicMeasurer(it, height) } ?: 0
              val placeholderWidth =
                  measurables
                      .fastFirstOrNull { it.layoutId == PlaceholderId }
                      ?.let { intrinsicMeasurer(it, height) } ?: 0
              return calculateWidth(
                  leadingWidth = leadingWidth,
                  trailingWidth = trailingWidth,
                  textFieldWidth = textFieldWidth,
                  labelWidth = labelWidth,
                  placeholderWidth = placeholderWidth,
                  constraints = Constraints(),
              )
          }

          private fun IntrinsicMeasureScope.intrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
              intrinsicMeasurer: (IntrinsicMeasurable, Int) -> Int,
          ): Int {
              var remainingWidth = width
              val leadingHeight =
                  measurables
                      .fastFirstOrNull { it.layoutId == LeadingId }
                      ?.let {
                          remainingWidth =
                              remainingWidth.subtractConstraintSafely(
                                  it.maxIntrinsicWidth(Constraints.Infinity)
                              )
                          intrinsicMeasurer(it, width)
                      } ?: 0
              val trailingHeight =
  - id: live-androidx-material-material-material-textfield-lines-949-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 949
    endLine: 983
    sha256: 2cead6ec534a6dba05fe0dfe26de5233015531c5db8773e04ed0ebc7a04f80c5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  measurables
                      .fastFirstOrNull { it.layoutId == TrailingId }
                      ?.let {
                          remainingWidth =
                              remainingWidth.subtractConstraintSafely(
                                  it.maxIntrinsicWidth(Constraints.Infinity)
                              )
                          intrinsicMeasurer(it, width)
                      } ?: 0

              val labelHeight =
                  measurables
                      .fastFirstOrNull { it.layoutId == LabelId }
                      ?.let { intrinsicMeasurer(it, remainingWidth) } ?: 0

              val textFieldHeight =
                  intrinsicMeasurer(measurables.fastFirst { it.layoutId == TextFieldId }, remainingWidth)
              val placeholderHeight =
                  measurables
                      .fastFirstOrNull { it.layoutId == PlaceholderId }
                      ?.let { intrinsicMeasurer(it, remainingWidth) } ?: 0

              return calculateHeight(
                  textFieldHeight = textFieldHeight,
                  hasLabel = labelHeight > 0,
                  labelBaseline = labelHeight,
                  leadingHeight = leadingHeight,
                  trailingHeight = trailingHeight,
                  placeholderHeight = placeholderHeight,
                  constraints = Constraints(),
                  density = density,
                  paddingValues = paddingValues,
              )
          }
      }
  - id: live-androidx-material-material-material-textfield-lines-984-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt
    startLine: 984
    endLine: 1018
    sha256: 716e81c374585249914eceae02aca9a5ee98a90ae1a4f5f047228b6f4caaddfd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      private fun calculateWidth(
          leadingWidth: Int,
          trailingWidth: Int,
          textFieldWidth: Int,
          labelWidth: Int,
          placeholderWidth: Int,
          constraints: Constraints,
      ): Int {
          val middleSection = maxOf(textFieldWidth, labelWidth, placeholderWidth)
          val wrappedWidth = leadingWidth + middleSection + trailingWidth
          return constraints.constrainWidth(wrappedWidth)
      }

      private fun calculateHeight(
          textFieldHeight: Int,
          hasLabel: Boolean,
          labelBaseline: Int,
          leadingHeight: Int,
          trailingHeight: Int,
          placeholderHeight: Int,
          constraints: Constraints,
          density: Float,
          paddingValues: PaddingValues,
      ): Int {
          val paddingToLabel = TextFieldTopPadding.value * density
          val topPaddingValue = paddingValues.calculateTopPadding().value * density
          val bottomPaddingValue = paddingValues.calculateBottomPadding().value * density

          val inputFieldHeight = max(textFieldHeight, placeholderHeight)
          val middleSectionHeight =
              if (hasLabel) {
                  labelBaseline + paddingToLabel + inputFieldHeight + bottomPaddingValue
              } else {
                  topPaddingValue + inputFieldHeight + bottomPaddingValue
compose:
  id: live-androidx-material-material-material-textfield
  artifact: androidx.compose.material:material
  fqn: androidx.compose.material
  sections:
    - id: live-androidx-material-material-material-textfield-lines-1
      title: androidx.compose.material TextField.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-1-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-1019
      title: androidx.compose.material TextField.kt source (lines 1019–1053)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-1019-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-1054
      title: androidx.compose.material TextField.kt source (lines 1054–1088)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-1054-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-106
      title: androidx.compose.material TextField.kt source (lines 106–140)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-106-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-1089
      title: androidx.compose.material TextField.kt source (lines 1089–1123)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-1089-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-1124
      title: androidx.compose.material TextField.kt source (lines 1124–1145)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-1124-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-141
      title: androidx.compose.material TextField.kt source (lines 141–167)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-141-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-168
      title: androidx.compose.material TextField.kt source (lines 168–202)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-168-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-203
      title: androidx.compose.material TextField.kt source (lines 203–237)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-203-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-238
      title: androidx.compose.material TextField.kt source (lines 238–272)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-238-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-273
      title: androidx.compose.material TextField.kt source (lines 273–304)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-273-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-305
      title: androidx.compose.material TextField.kt source (lines 305–332)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-305-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-333
      title: androidx.compose.material TextField.kt source (lines 333–367)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-333-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-36
      title: androidx.compose.material TextField.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-36-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-368
      title: androidx.compose.material TextField.kt source (lines 368–402)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-368-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-403
      title: androidx.compose.material TextField.kt source (lines 403–437)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-403-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-438
      title: androidx.compose.material TextField.kt source (lines 438–472)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-438-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-473
      title: androidx.compose.material TextField.kt source (lines 473–502)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-473-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-503
      title: androidx.compose.material TextField.kt source (lines 503–528)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-503-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-529
      title: androidx.compose.material TextField.kt source (lines 529–563)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-529-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-564
      title: androidx.compose.material TextField.kt source (lines 564–598)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-564-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-599
      title: androidx.compose.material TextField.kt source (lines 599–633)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-599-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-634
      title: androidx.compose.material TextField.kt source (lines 634–668)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-634-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-669
      title: androidx.compose.material TextField.kt source (lines 669–703)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-669-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-704
      title: androidx.compose.material TextField.kt source (lines 704–738)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-704-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-71
      title: androidx.compose.material TextField.kt source (lines 71–105)
      aliases:
        - androidx.compose.material.TextField
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-71-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-739
      title: androidx.compose.material TextField.kt source (lines 739–773)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-739-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-774
      title: androidx.compose.material TextField.kt source (lines 774–808)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-774-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-809
      title: androidx.compose.material TextField.kt source (lines 809–843)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-809-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-844
      title: androidx.compose.material TextField.kt source (lines 844–878)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-844-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-879
      title: androidx.compose.material TextField.kt source (lines 879–913)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-879-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-914
      title: androidx.compose.material TextField.kt source (lines 914–948)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-914-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-949
      title: androidx.compose.material TextField.kt source (lines 949–983)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-949-source
      relatedIds: []
    - id: live-androidx-material-material-material-textfield-lines-984
      title: androidx.compose.material TextField.kt source (lines 984–1018)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-textfield-lines-984-source
      relatedIds: []
---

# androidx.compose.material TextField.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt

## androidx.compose.material TextField.kt source (lines 1–35)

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

@file:Suppress("DEPRECATION") // b/552879150

package androidx.compose.material

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.interaction.Interaction
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.calculateEndPadding
import androidx.compose.foundation.layout.calculateStartPadding
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.ZeroCornerSize
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions

Sources: [live-androidx-material-material-material-textfield-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 1019–1053)

        }
    return constraints.constrainHeight(
        maxOf(middleSectionHeight.roundToInt(), leadingHeight, trailingHeight)
    )
}

/**
 * Places the provided text field, placeholder and label with respect to the baseline offsets in
 * [TextField] when there is a label. When there is no label, [placeWithoutLabel] is used.
 */
private fun Placeable.PlacementScope.placeWithLabel(
    width: Int,
    height: Int,
    textfieldPlaceable: Placeable,
    labelPlaceable: Placeable?,
    placeholderPlaceable: Placeable?,
    leadingPlaceable: Placeable?,
    trailingPlaceable: Placeable?,
    singleLine: Boolean,
    labelEndPosition: Int,
    textPosition: Int,
    animationProgress: Float,
    density: Float,
) {
    leadingPlaceable?.placeRelative(
        0,
        Alignment.CenterVertically.align(leadingPlaceable.height, height),
    )
    trailingPlaceable?.placeRelative(
        width - trailingPlaceable.width,
        Alignment.CenterVertically.align(trailingPlaceable.height, height),
    )
    labelPlaceable?.let {
        // if it's a single line, the label's start position is in the center of the
        // container. When it's a multiline text field, the label's start position is at the

Sources: [live-androidx-material-material-material-textfield-lines-1019-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 1054–1088)

        // top with padding
        val startPosition =
            if (singleLine) {
                Alignment.CenterVertically.align(it.height, height)
            } else {
                // even though the padding is defined by developer, it only affects text field when
                // animation progress == 1,
                // which is when text field is focused or non-empty input text. The start position
                // of the label is always 16.dp.
                (TextFieldPadding.value * density).roundToInt()
            }
        val distance = startPosition - labelEndPosition
        val positionY = startPosition - (distance * animationProgress).roundToInt()
        it.placeRelative(widthOrZero(leadingPlaceable), positionY)
    }
    textfieldPlaceable.placeRelative(widthOrZero(leadingPlaceable), textPosition)
    placeholderPlaceable?.placeRelative(widthOrZero(leadingPlaceable), textPosition)
}

/**
 * Places the provided text field and placeholder in [TextField] when there is no label. When there
 * is a label, [placeWithLabel] is used
 */
private fun Placeable.PlacementScope.placeWithoutLabel(
    width: Int,
    height: Int,
    textPlaceable: Placeable,
    placeholderPlaceable: Placeable?,
    leadingPlaceable: Placeable?,
    trailingPlaceable: Placeable?,
    singleLine: Boolean,
    density: Float,
    paddingValues: PaddingValues,
) {
    val topPadding = (paddingValues.calculateTopPadding().value * density).roundToInt()

Sources: [live-androidx-material-material-material-textfield-lines-1054-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 106–140)

 *
 * You may provide a placeholder:
 *
 * @sample androidx.compose.material.samples.TextFieldWithPlaceholder
 *
 * You can also provide leading and trailing icons:
 *
 * @sample androidx.compose.material.samples.TextFieldWithIcons
 *
 * To handle the error input state, use [isError] parameter:
 *
 * @sample androidx.compose.material.samples.TextFieldWithErrorState
 *
 * Additionally, you may provide additional message at the bottom:
 *
 * @sample androidx.compose.material.samples.TextFieldWithHelperMessage
 *
 * Hiding a software keyboard on IME action performed:
 *
 * @sample androidx.compose.material.samples.TextFieldWithHideKeyboardOnImeAction
 * @param state [TextFieldState] object that holds the internal editing state of this text field.
 * @param modifier a [Modifier] for this text field
 * @param enabled controls the enabled state of the [TextField]. When `false`, the text field will
 *   be neither editable nor focusable, the input of the text field will not be selectable, visually
 *   text field will appear in the disabled UI state
 * @param readOnly controls the editable state of the [TextField]. When `true`, the text field can
 *   not be modified, however, a user can focus it and copy text from it. Read-only text fields are
 *   usually used to display pre-filled forms that user can not edit
 * @param textStyle the style to be applied to the input text. The default [textStyle] uses the
 *   [LocalTextStyle] defined by the theme
 * @param label the optional label to be displayed inside the text field container. The default text
 *   style for internal [Text] is [Typography.caption] when the text field is in focus and
 *   [Typography.subtitle1] when the text field is not in focus
 * @param placeholder the optional placeholder to be displayed when the text field is in focus and
 *   the input text is empty. The default text style for internal [Text] is [Typography.subtitle1]

Sources: [live-androidx-material-material-material-textfield-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 1089–1123)


    leadingPlaceable?.placeRelative(
        0,
        Alignment.CenterVertically.align(leadingPlaceable.height, height),
    )
    trailingPlaceable?.placeRelative(
        width - trailingPlaceable.width,
        Alignment.CenterVertically.align(trailingPlaceable.height, height),
    )

    // Single line text field without label places its input center vertically. Multiline text
    // field without label places its input at the top with padding
    val textVerticalPosition =
        if (singleLine) {
            Alignment.CenterVertically.align(textPlaceable.height, height)
        } else {
            topPadding
        }
    textPlaceable.placeRelative(widthOrZero(leadingPlaceable), textVerticalPosition)

    // placeholder is placed similar to the text input above
    placeholderPlaceable?.let {
        val placeholderVerticalPosition =
            if (singleLine) {
                Alignment.CenterVertically.align(placeholderPlaceable.height, height)
            } else {
                topPadding
            }
        it.placeRelative(widthOrZero(leadingPlaceable), placeholderVerticalPosition)
    }
}

/** A draw modifier that draws a bottom indicator line in [TextField] */
internal fun Modifier.drawIndicatorLine(indicatorBorder: BorderStroke): Modifier {
    val strokeWidthDp = indicatorBorder.width

Sources: [live-androidx-material-material-material-textfield-lines-1089-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 1124–1145)

    return drawWithContent {
        drawContent()
        if (strokeWidthDp == Dp.Hairline) return@drawWithContent
        val strokeWidth = strokeWidthDp.value * density
        val y = size.height - strokeWidth / 2
        drawLine(indicatorBorder.brush, Offset(0f, y), Offset(size.width, y), strokeWidth)
    }
}

/** Padding from the label's baseline to the top */
internal val FirstBaselineOffset
    get() = 20.dp

/** Padding from input field to the bottom */
internal val TextFieldBottomPadding
    get() = 10.dp

/** Padding from label's baseline (or FirstBaselineOffset) to the input field */
/*@VisibleForTesting*/
internal val TextFieldTopPadding
    get() = 2.dp


Sources: [live-androidx-material-material-material-textfield-lines-1124-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 141–167)

 * @param leadingIcon the optional leading icon to be displayed at the beginning of the text field
 *   container
 * @param trailingIcon the optional trailing icon to be displayed at the end of the text field
 *   container
 * @param isError indicates if the text field's current value is in error. If set to true, the
 *   label, bottom indicator and trailing icon by default will be displayed in error color
 * @param inputTransformation Optional [InputTransformation] that will be used to transform changes
 *   to the [TextFieldState] made by the user. The transformation will be applied to changes made by
 *   hardware and software keyboard events, pasting or dropping text, accessibility services, and
 *   tests. The transformation will _not_ be applied when changing the [state] programmatically, or
 *   when the transformation is changed. If the transformation is changed on an existing text field,
 *   it will be applied to the next user edit. the transformation will not immediately affect the
 *   current [state].
 * @param outputTransformation An [OutputTransformation] that transforms how the contents of the
 *   text field are presented.
 * @param keyboardOptions software keyboard options that contains configuration such as
 *   [KeyboardType] and [ImeAction].
 * @param onKeyboardAction Called when the user presses the action button in the input method editor
 *   (IME), or by pressing the enter key on a hardware keyboard. By default this parameter is null,
 *   and would execute the default behavior for a received IME Action e.g., [ImeAction.Done] would
 *   close the keyboard, [ImeAction.Next] would switch the focus to the next focusable item on the
 *   screen.
 * @param lineLimits Whether the text field should be [SingleLine], scroll horizontally, and ignore
 *   newlines; or [MultiLine] and grow and scroll vertically. If [SingleLine] is passed, all newline
 *   characters ('\n') within the text will be replaced with regular whitespace (' '), ensuring that
 *   the contents of the text field are presented in a single line.
 * @param scrollState Scroll state that manages either horizontal or vertical scroll of the text

Sources: [live-androidx-material-material-material-textfield-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 168–202)

 *   field. If [lineLimits] is [SingleLine], this text field is treated as single line with
 *   horizontal scroll behavior. In other cases the text field becomes vertically scrollable.
 * @param shape the shape of the text field's container
 * @param colors [TextFieldColors] that will be used to resolve color of the text, content
 *   (including label, placeholder, leading and trailing icons, indicator line) and background for
 *   this text field in different states. See [TextFieldDefaults.textFieldColors]
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this text field. You can use this to change the text field's
 *   appearance or preview the text field in different states. Note that if `null` is provided,
 *   interactions will still happen internally.
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.TextField. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun TextField(
    state: TextFieldState,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = LocalTextStyle.current,
    label: @Composable (() -> Unit)? = null,
    placeholder: @Composable (() -> Unit)? = null,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    isError: Boolean = false,
    inputTransformation: InputTransformation? = null,
    outputTransformation: OutputTransformation? = null,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    onKeyboardAction: KeyboardActionHandler? = null,
    lineLimits: TextFieldLineLimits = TextFieldLineLimits.Default,

Sources: [live-androidx-material-material-material-textfield-lines-168-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 203–237)

    scrollState: ScrollState = rememberScrollState(),
    shape: Shape = TextFieldDefaults.TextFieldShape,
    colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
    interactionSource: MutableInteractionSource? = null,
) {
    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    // If color is not provided via the text style, use content color as a default
    val textColor = textStyle.color.takeOrElse { colors.textColor(enabled).value }
    val mergedTextStyle = textStyle.merge(TextStyle(color = textColor))

    BasicTextField(
        state = state,
        modifier =
            modifier
                .indicatorLine(enabled, isError, interactionSource, colors)
                .defaultErrorSemantics(isError, getString(Strings.DefaultErrorMessage))
                .defaultMinSize(
                    minWidth = TextFieldDefaults.MinWidth,
                    minHeight = TextFieldDefaults.MinHeight,
                ),
        enabled = enabled,
        readOnly = readOnly,
        textStyle = mergedTextStyle,
        cursorBrush = SolidColor(colors.cursorColor(isError).value),
        inputTransformation = inputTransformation,
        outputTransformation = outputTransformation,
        keyboardOptions = keyboardOptions,
        onKeyboardAction = onKeyboardAction,
        interactionSource = interactionSource,
        scrollState = scrollState,
        lineLimits = lineLimits,
        decorator = { innerTextField ->
            val textPostTransformation =
                if (outputTransformation == null) {

Sources: [live-androidx-material-material-material-textfield-lines-203-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 238–272)

                    state.text.toString()
                } else {
                    // TODO: use constructor to create TextFieldBuffer from TextFieldState when
                    // available
                    lateinit var buffer: TextFieldBuffer
                    state.edit { buffer = this }
                    // after edit completes, mutations on buffer are ineffective
                    with(outputTransformation) { buffer.transformOutput() }
                    buffer.asCharSequence().toString()
                }

            TextFieldDefaults.TextFieldDecorationBox(
                value = textPostTransformation,
                visualTransformation = VisualTransformation.None,
                innerTextField = innerTextField,
                placeholder = placeholder,
                label = label,
                leadingIcon = leadingIcon,
                trailingIcon = trailingIcon,
                singleLine = lineLimits == SingleLine,
                enabled = enabled,
                isError = isError,
                interactionSource = interactionSource,
                shape = shape,
                colors = colors,
            )
        },
    )
}

/**
 * [Material Design filled text
 * field](https://m2.material.io/components/text-fields#filled-text-field).
 *
 * Filled text fields have more visual emphasis than outlined text fields, making them stand out

Sources: [live-androidx-material-material-material-textfield-lines-238-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 273–304)

 * when surrounded by other content and components.
 *
 * ![Filled text field
 * image](https://developer.android.com/images/reference/androidx/compose/material/filled-text-field.png)
 *
 * If you are looking for an outlined version, see [OutlinedTextField].
 *
 * If apart from input text change you also want to observe the cursor location, selection range, or
 * IME composition use the TextField overload with the [TextFieldValue] parameter instead.
 *
 * @param value the input text to be shown in the text field
 * @param onValueChange the callback that is triggered when the input service updates the text. An
 *   updated text comes as a parameter of the callback
 * @param modifier a [Modifier] for this text field
 * @param enabled controls the enabled state of the [TextField]. When `false`, the text field will
 *   be neither editable nor focusable, the input of the text field will not be selectable, visually
 *   text field will appear in the disabled UI state
 * @param readOnly controls the editable state of the [TextField]. When `true`, the text field can
 *   not be modified, however, a user can focus it and copy text from it. Read-only text fields are
 *   usually used to display pre-filled forms that user can not edit
 * @param textStyle the style to be applied to the input text. The default [textStyle] uses the
 *   [LocalTextStyle] defined by the theme
 * @param label the optional label to be displayed inside the text field container. The default text
 *   style for internal [Text] is [Typography.caption] when the text field is in focus and
 *   [Typography.subtitle1] when the text field is not in focus
 * @param placeholder the optional placeholder to be displayed when the text field is in focus and
 *   the input text is empty. The default text style for internal [Text] is [Typography.subtitle1]
 * @param leadingIcon the optional leading icon to be displayed at the beginning of the text field
 *   container
 * @param trailingIcon the optional trailing icon to be displayed at the end of the text field
 *   container
 * @param isError indicates if the text field's current value is in error. If set to true, the

Sources: [live-androidx-material-material-material-textfield-lines-273-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 305–332)

 *   label, bottom indicator and trailing icon by default will be displayed in error color
 * @param visualTransformation transforms the visual representation of the input [value] For
 *   example, you can use
 *   [PasswordVisualTransformation][androidx.compose.ui.text.input.PasswordVisualTransformation] to
 *   create a password text field. By default no visual transformation is applied
 * @param keyboardOptions software keyboard options that contains configuration such as
 *   [KeyboardType] and [ImeAction].
 * @param keyboardActions when the input service emits an IME action, the corresponding callback is
 *   called. Note that this IME action may be different from what you specified in
 *   [KeyboardOptions.imeAction].
 * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
 *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
 *   return key as the [ImeAction]. Note that [maxLines] parameter will be ignored as the maxLines
 *   attribute will be automatically set to 1.
 * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param minLines the minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this text field. You can use this to change the text field's
 *   appearance or preview the text field in different states. Note that if `null` is provided,
 *   interactions will still happen internally.
 * @param shape the shape of the text field's container
 * @param colors [TextFieldColors] that will be used to resolve color of the text, content
 *   (including label, placeholder, leading and trailing icons, indicator line) and background for
 *   this text field in different states. See [TextFieldDefaults.textFieldColors]
 */
@Deprecated(

Sources: [live-androidx-material-material-material-textfield-lines-305-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 333–367)

    "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; it " +
        "has been superseded by Material 3. The Material 3 equivalent is the " +
        "androidx.compose.material3.TextField(state: TextFieldState, ...) overload (create a " +
        "state with rememberTextFieldState(initialText) and read state.text). See " +
        "https://developer.android.com/develop/ui/compose/text/migrate-state-based for state " +
        "migration guidance. " +
        "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun TextField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = LocalTextStyle.current,
    label: @Composable (() -> Unit)? = null,
    placeholder: @Composable (() -> Unit)? = null,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    isError: Boolean = false,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions(),
    singleLine: Boolean = false,
    maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
    minLines: Int = 1,
    interactionSource: MutableInteractionSource? = null,
    shape: Shape = TextFieldDefaults.TextFieldShape,
    colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
) {
    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    // If color is not provided via the text style, use content color as a default
    val textColor = textStyle.color.takeOrElse { colors.textColor(enabled).value }

Sources: [live-androidx-material-material-material-textfield-lines-333-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 36–70)

import androidx.compose.foundation.text.input.InputTransformation
import androidx.compose.foundation.text.input.KeyboardActionHandler
import androidx.compose.foundation.text.input.OutputTransformation
import androidx.compose.foundation.text.input.TextFieldBuffer
import androidx.compose.foundation.text.input.TextFieldLineLimits
import androidx.compose.foundation.text.input.TextFieldLineLimits.MultiLine
import androidx.compose.foundation.text.input.TextFieldLineLimits.SingleLine
import androidx.compose.foundation.text.input.TextFieldState
import androidx.compose.material.TextFieldDefaults.indicatorLine
import androidx.compose.material.internal.subtractConstraintSafely
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.takeOrElse
import androidx.compose.ui.layout.AlignmentLine
import androidx.compose.ui.layout.IntrinsicMeasurable
import androidx.compose.ui.layout.IntrinsicMeasureScope
import androidx.compose.ui.layout.LastBaseline
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.Measurable
import androidx.compose.ui.layout.MeasurePolicy
import androidx.compose.ui.layout.MeasureResult
import androidx.compose.ui.layout.MeasureScope
import androidx.compose.ui.layout.Placeable
import androidx.compose.ui.layout.layoutId
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.TextFieldValue

Sources: [live-androidx-material-material-material-textfield-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 368–402)

    val mergedTextStyle = textStyle.merge(TextStyle(color = textColor))

    BasicTextField(
        value = value,
        modifier =
            modifier
                .indicatorLine(enabled, isError, interactionSource, colors)
                .defaultErrorSemantics(isError, getString(Strings.DefaultErrorMessage))
                .defaultMinSize(
                    minWidth = TextFieldDefaults.MinWidth,
                    minHeight = TextFieldDefaults.MinHeight,
                ),
        onValueChange = onValueChange,
        enabled = enabled,
        readOnly = readOnly,
        textStyle = mergedTextStyle,
        cursorBrush = SolidColor(colors.cursorColor(isError).value),
        visualTransformation = visualTransformation,
        keyboardOptions = keyboardOptions,
        keyboardActions = keyboardActions,
        interactionSource = interactionSource,
        singleLine = singleLine,
        maxLines = maxLines,
        minLines = minLines,
        decorationBox =
            @Composable { innerTextField ->
                // places leading icon, text field with label and placeholder, trailing icon
                TextFieldDefaults.TextFieldDecorationBox(
                    value = value,
                    visualTransformation = visualTransformation,
                    innerTextField = innerTextField,
                    placeholder = placeholder,
                    label = label,
                    leadingIcon = leadingIcon,
                    trailingIcon = trailingIcon,

Sources: [live-androidx-material-material-material-textfield-lines-368-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 403–437)

                    singleLine = singleLine,
                    enabled = enabled,
                    isError = isError,
                    interactionSource = interactionSource,
                    shape = shape,
                    colors = colors,
                )
            },
    )
}

@Deprecated(
    "Maintained for binary compatibility. Use version with minLines instead",
    level = DeprecationLevel.HIDDEN,
)
@Composable
public fun TextField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = LocalTextStyle.current,
    label: @Composable (() -> Unit)? = null,
    placeholder: @Composable (() -> Unit)? = null,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    isError: Boolean = false,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions(),
    singleLine: Boolean = false,
    maxLines: Int = Int.MAX_VALUE,
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    shape: Shape =

Sources: [live-androidx-material-material-material-textfield-lines-403-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 438–472)

        MaterialTheme.shapes.small.copy(bottomEnd = ZeroCornerSize, bottomStart = ZeroCornerSize),
    colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
) {
    TextField(
        value,
        onValueChange,
        modifier,
        enabled,
        readOnly,
        textStyle,
        label,
        placeholder,
        leadingIcon,
        trailingIcon,
        isError,
        visualTransformation,
        keyboardOptions,
        keyboardActions,
        singleLine,
        maxLines,
        1,
        interactionSource,
        shape,
        colors,
    )
}

/**
 * [Material Design filled text
 * field](https://m2.material.io/components/text-fields#filled-text-field).
 *
 * Filled text fields have more visual emphasis than outlined text fields, making them stand out
 * when surrounded by other content and components.
 *
 * ![Filled text field

Sources: [live-androidx-material-material-material-textfield-lines-438-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 473–502)

 * image](https://developer.android.com/images/reference/androidx/compose/material/filled-text-field.png)
 *
 * If you are looking for an outlined version, see [OutlinedTextField]. For a text field
 * specifically designed for passwords or other secure content, see [SecureTextField].
 *
 * This overload provides access to the input text, cursor position, selection range and IME
 * composition. If you only want to observe an input text change, use the TextField overload with
 * the [String] parameter instead.
 *
 * @param value the input [TextFieldValue] to be shown in the text field
 * @param onValueChange the callback that is triggered when the input service updates values in
 *   [TextFieldValue]. An updated [TextFieldValue] comes as a parameter of the callback
 * @param modifier a [Modifier] for this text field
 * @param enabled controls the enabled state of the [TextField]. When `false`, the text field will
 *   be neither editable nor focusable, the input of the text field will not be selectable, visually
 *   text field will appear in the disabled UI state
 * @param readOnly controls the editable state of the [TextField]. When `true`, the text field can
 *   not be modified, however, a user can focus it and copy text from it. Read-only text fields are
 *   usually used to display pre-filled forms that user can not edit
 * @param textStyle the style to be applied to the input text. The default [textStyle] uses the
 *   [LocalTextStyle] defined by the theme
 * @param label the optional label to be displayed inside the text field container. The default text
 *   style for internal [Text] is [Typography.caption] when the text field is in focus and
 *   [Typography.subtitle1] when the text field is not in focus
 * @param placeholder the optional placeholder to be displayed when the text field is in focus and
 *   the input text is empty. The default text style for internal [Text] is [Typography.subtitle1]
 * @param leadingIcon the optional leading icon to be displayed at the beginning of the text field
 *   container
 * @param trailingIcon the optional trailing icon to be displayed at the end of the text field
 *   container

Sources: [live-androidx-material-material-material-textfield-lines-473-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 503–528)

 * @param isError indicates if the text field's current value is in error state. If set to true, the
 *   label, bottom indicator and trailing icon by default will be displayed in error color
 * @param visualTransformation transforms the visual representation of the input [value]. For
 *   example, you can use
 *   [PasswordVisualTransformation][androidx.compose.ui.text.input.PasswordVisualTransformation] to
 *   create a password text field. By default no visual transformation is applied
 * @param keyboardOptions software keyboard options that contains configuration such as
 *   [KeyboardType] and [ImeAction].
 * @param keyboardActions when the input service emits an IME action, the corresponding callback is
 *   called. Note that this IME action may be different from what you specified in
 *   [KeyboardOptions.imeAction].
 * @param singleLine when set to true, this text field becomes a single horizontally scrolling text
 *   field instead of wrapping onto multiple lines. The keyboard will be informed to not show the
 *   return key as the [ImeAction]. Note that [maxLines] parameter will be ignored as the maxLines
 *   attribute will be automatically set to 1.
 * @param maxLines the maximum height in terms of maximum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param minLines the minimum height in terms of minimum number of visible lines. It is required
 *   that 1 <= [minLines] <= [maxLines]. This parameter is ignored when [singleLine] is true.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this text field. You can use this to change the text field's
 *   appearance or preview the text field in different states. Note that if `null` is provided,
 *   interactions will still happen internally.
 * @param shape the shape of the text field's container
 * @param colors [TextFieldColors] that will be used to resolve color of the text, content
 *   (including label, placeholder, leading and trailing icons, indicator line) and background for

Sources: [live-androidx-material-material-material-textfield-lines-503-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 529–563)

 *   this text field in different states. See [TextFieldDefaults.textFieldColors]
 */
@Deprecated(
    "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; it " +
        "has been superseded by Material 3. The Material 3 equivalent is the " +
        "androidx.compose.material3.TextField(state: TextFieldState, ...) overload (create a " +
        "state with rememberTextFieldState(initialText, initialSelection) and read state.text " +
        "and state.selection). See " +
        "https://developer.android.com/develop/ui/compose/text/migrate-state-based for state " +
        "migration guidance. " +
        "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun TextField(
    value: TextFieldValue,
    onValueChange: (TextFieldValue) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = LocalTextStyle.current,
    label: @Composable (() -> Unit)? = null,
    placeholder: @Composable (() -> Unit)? = null,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    isError: Boolean = false,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions(),
    singleLine: Boolean = false,
    maxLines: Int = if (singleLine) 1 else Int.MAX_VALUE,
    minLines: Int = 1,
    interactionSource: MutableInteractionSource? = null,
    shape: Shape = TextFieldDefaults.TextFieldShape,
    colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
) {

Sources: [live-androidx-material-material-material-textfield-lines-529-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 564–598)

    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    // If color is not provided via the text style, use content color as a default
    val textColor = textStyle.color.takeOrElse { colors.textColor(enabled).value }
    val mergedTextStyle = textStyle.merge(TextStyle(color = textColor))

    BasicTextField(
        value = value,
        modifier =
            modifier
                .indicatorLine(enabled, isError, interactionSource, colors)
                .defaultErrorSemantics(isError, getString(Strings.DefaultErrorMessage))
                .defaultMinSize(
                    minWidth = TextFieldDefaults.MinWidth,
                    minHeight = TextFieldDefaults.MinHeight,
                ),
        onValueChange = onValueChange,
        enabled = enabled,
        readOnly = readOnly,
        textStyle = mergedTextStyle,
        cursorBrush = SolidColor(colors.cursorColor(isError).value),
        visualTransformation = visualTransformation,
        keyboardOptions = keyboardOptions,
        keyboardActions = keyboardActions,
        interactionSource = interactionSource,
        singleLine = singleLine,
        maxLines = maxLines,
        minLines = minLines,
        decorationBox =
            @Composable { innerTextField ->
                // places leading icon, text field with label and placeholder, trailing icon
                TextFieldDefaults.TextFieldDecorationBox(
                    value = value.text,
                    visualTransformation = visualTransformation,
                    innerTextField = innerTextField,

Sources: [live-androidx-material-material-material-textfield-lines-564-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 599–633)

                    placeholder = placeholder,
                    label = label,
                    leadingIcon = leadingIcon,
                    trailingIcon = trailingIcon,
                    singleLine = singleLine,
                    enabled = enabled,
                    isError = isError,
                    interactionSource = interactionSource,
                    shape = shape,
                    colors = colors,
                )
            },
    )
}

@Deprecated(
    "Maintained for binary compatibility. Use version with minLines instead",
    level = DeprecationLevel.HIDDEN,
)
@Composable
public fun TextField(
    value: TextFieldValue,
    onValueChange: (TextFieldValue) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    textStyle: TextStyle = LocalTextStyle.current,
    label: @Composable (() -> Unit)? = null,
    placeholder: @Composable (() -> Unit)? = null,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    isError: Boolean = false,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions(),

Sources: [live-androidx-material-material-material-textfield-lines-599-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 634–668)

    singleLine: Boolean = false,
    maxLines: Int = Int.MAX_VALUE,
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    shape: Shape = TextFieldDefaults.TextFieldShape,
    colors: TextFieldColors = TextFieldDefaults.textFieldColors(),
) {
    TextField(
        value,
        onValueChange,
        modifier,
        enabled,
        readOnly,
        textStyle,
        label,
        placeholder,
        leadingIcon,
        trailingIcon,
        isError,
        visualTransformation,
        keyboardOptions,
        keyboardActions,
        singleLine,
        maxLines,
        1,
        interactionSource,
        shape,
        colors,
    )
}

/**
 * Composable responsible for measuring and laying out leading and trailing icons, label,
 * placeholder and the input field.
 */
@Composable

Sources: [live-androidx-material-material-material-textfield-lines-634-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 669–703)

internal fun TextFieldLayout(
    modifier: Modifier,
    textField: @Composable () -> Unit,
    label: @Composable (() -> Unit)?,
    placeholder: @Composable ((Modifier) -> Unit)?,
    leading: @Composable (() -> Unit)?,
    trailing: @Composable (() -> Unit)?,
    singleLine: Boolean,
    animationProgress: Float,
    paddingValues: PaddingValues,
) {
    val measurePolicy =
        remember(singleLine, animationProgress, paddingValues) {
            TextFieldMeasurePolicy(singleLine, animationProgress, paddingValues)
        }
    val layoutDirection = LocalLayoutDirection.current
    Layout(
        modifier = modifier,
        content = {
            if (leading != null) {
                Box(
                    modifier = Modifier.layoutId(LeadingId).minimumInteractiveComponentSize(),
                    contentAlignment = Alignment.Center,
                ) {
                    leading()
                }
            }
            if (trailing != null) {
                Box(
                    modifier = Modifier.layoutId(TrailingId).minimumInteractiveComponentSize(),
                    contentAlignment = Alignment.Center,
                ) {
                    trailing()
                }
            }

Sources: [live-androidx-material-material-material-textfield-lines-669-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 704–738)


            val startTextFieldPadding = paddingValues.calculateStartPadding(layoutDirection)
            val endTextFieldPadding = paddingValues.calculateEndPadding(layoutDirection)
            val padding =
                Modifier.padding(
                    start =
                        if (leading != null) {
                            (startTextFieldPadding - HorizontalIconPadding).coerceAtLeast(0.dp)
                        } else {
                            startTextFieldPadding
                        },
                    end =
                        if (trailing != null) {
                            (endTextFieldPadding - HorizontalIconPadding).coerceAtLeast(0.dp)
                        } else {
                            endTextFieldPadding
                        },
                )
            if (placeholder != null) {
                placeholder(Modifier.layoutId(PlaceholderId).then(padding))
            }
            if (label != null) {
                Box(Modifier.layoutId(LabelId).then(padding)) { label() }
            }
            Box(
                modifier = Modifier.layoutId(TextFieldId).then(padding),
                propagateMinConstraints = true,
            ) {
                textField()
            }
        },
        measurePolicy = measurePolicy,
    )
}


Sources: [live-androidx-material-material-material-textfield-lines-704-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 71–105)

import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.coerceAtLeast
import androidx.compose.ui.unit.constrainHeight
import androidx.compose.ui.unit.constrainWidth
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.offset
import androidx.compose.ui.util.fastFirst
import androidx.compose.ui.util.fastFirstOrNull
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * [Material Design filled text
 * field](https://m2.material.io/components/text-fields#filled-text-field).
 *
 * Filled text fields have more visual emphasis than outlined text fields, making them stand out
 * when surrounded by other content and components.
 *
 * ![Filled text field
 * image](https://developer.android.com/images/reference/androidx/compose/material/filled-text-field.png)
 *
 * If you are looking for an outlined version, see [OutlinedTextField].
 *
 * This overload of [TextField] uses [TextFieldState] to keep track of its text content and position
 * of the cursor or selection.
 *
 * A simple single line text field looks like:
 *
 * @sample androidx.compose.material.samples.SimpleTextFieldSample
 *
 * You can control the initial text input and selection:
 *
 * @sample androidx.compose.material.samples.TextFieldWithInitialValueAndSelection

Sources: [live-androidx-material-material-material-textfield-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 739–773)

private class TextFieldMeasurePolicy(
    private val singleLine: Boolean,
    private val animationProgress: Float,
    private val paddingValues: PaddingValues,
) : MeasurePolicy {
    override fun MeasureScope.measure(
        measurables: List<Measurable>,
        constraints: Constraints,
    ): MeasureResult {
        val topPaddingValue = paddingValues.calculateTopPadding().roundToPx()
        val bottomPaddingValue = paddingValues.calculateBottomPadding().roundToPx()

        // padding between label and input text
        val topPadding = TextFieldTopPadding.roundToPx()
        var occupiedSpaceHorizontally = 0

        // measure leading icon
        val looseConstraints = constraints.copy(minWidth = 0, minHeight = 0)
        val leadingPlaceable =
            measurables.fastFirstOrNull { it.layoutId == LeadingId }?.measure(looseConstraints)
        occupiedSpaceHorizontally += widthOrZero(leadingPlaceable)

        // measure trailing icon
        val trailingPlaceable =
            measurables
                .fastFirstOrNull { it.layoutId == TrailingId }
                ?.measure(looseConstraints.offset(horizontal = -occupiedSpaceHorizontally))
        occupiedSpaceHorizontally += widthOrZero(trailingPlaceable)

        // measure label
        val labelConstraints =
            looseConstraints.offset(
                vertical = -bottomPaddingValue,
                horizontal = -occupiedSpaceHorizontally,
            )

Sources: [live-androidx-material-material-material-textfield-lines-739-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 774–808)

        val labelPlaceable =
            measurables.fastFirstOrNull { it.layoutId == LabelId }?.measure(labelConstraints)
        val lastBaseline =
            labelPlaceable?.get(LastBaseline)?.let {
                if (it != AlignmentLine.Unspecified) it else labelPlaceable.height
            } ?: 0
        val effectiveLabelBaseline = max(lastBaseline, topPaddingValue)

        // measure input field
        // input field is laid out differently depending on whether the label is present or not
        val verticalConstraintOffset =
            if (labelPlaceable != null) {
                -bottomPaddingValue - topPadding - effectiveLabelBaseline
            } else {
                -topPaddingValue - bottomPaddingValue
            }
        val textFieldConstraints =
            constraints
                .copy(minHeight = 0)
                .offset(
                    vertical = verticalConstraintOffset,
                    horizontal = -occupiedSpaceHorizontally,
                )
        val textFieldPlaceable =
            measurables.fastFirst { it.layoutId == TextFieldId }.measure(textFieldConstraints)

        // measure placeholder
        val placeholderConstraints = textFieldConstraints.copy(minWidth = 0)
        val placeholderPlaceable =
            measurables
                .fastFirstOrNull { it.layoutId == PlaceholderId }
                ?.measure(placeholderConstraints)

        val width =
            calculateWidth(

Sources: [live-androidx-material-material-material-textfield-lines-774-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 809–843)

                widthOrZero(leadingPlaceable),
                widthOrZero(trailingPlaceable),
                textFieldPlaceable.width,
                widthOrZero(labelPlaceable),
                widthOrZero(placeholderPlaceable),
                constraints,
            )
        val height =
            calculateHeight(
                textFieldPlaceable.height,
                labelPlaceable != null,
                effectiveLabelBaseline,
                heightOrZero(leadingPlaceable),
                heightOrZero(trailingPlaceable),
                heightOrZero(placeholderPlaceable),
                constraints,
                density,
                paddingValues,
            )

        return layout(width, height) {
            if (labelPlaceable != null) {
                // label's final position is always relative to the baseline
                val labelEndPosition = (topPaddingValue - lastBaseline).coerceAtLeast(0)
                placeWithLabel(
                    width,
                    height,
                    textFieldPlaceable,
                    labelPlaceable,
                    placeholderPlaceable,
                    leadingPlaceable,
                    trailingPlaceable,
                    singleLine,
                    labelEndPosition,
                    effectiveLabelBaseline + topPadding,

Sources: [live-androidx-material-material-material-textfield-lines-809-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 844–878)

                    animationProgress,
                    density,
                )
            } else {
                placeWithoutLabel(
                    width,
                    height,
                    textFieldPlaceable,
                    placeholderPlaceable,
                    leadingPlaceable,
                    trailingPlaceable,
                    singleLine,
                    density,
                    paddingValues,
                )
            }
        }
    }

    override fun IntrinsicMeasureScope.maxIntrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,
    ): Int {
        return intrinsicHeight(measurables, width) { intrinsicMeasurable, w ->
            intrinsicMeasurable.maxIntrinsicHeight(w)
        }
    }

    override fun IntrinsicMeasureScope.minIntrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,
    ): Int {
        return intrinsicHeight(measurables, width) { intrinsicMeasurable, w ->
            intrinsicMeasurable.minIntrinsicHeight(w)
        }

Sources: [live-androidx-material-material-material-textfield-lines-844-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 879–913)

    }

    override fun IntrinsicMeasureScope.maxIntrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
    ): Int {
        return intrinsicWidth(measurables, height) { intrinsicMeasurable, h ->
            intrinsicMeasurable.maxIntrinsicWidth(h)
        }
    }

    override fun IntrinsicMeasureScope.minIntrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
    ): Int {
        return intrinsicWidth(measurables, height) { intrinsicMeasurable, h ->
            intrinsicMeasurable.minIntrinsicWidth(h)
        }
    }

    private fun intrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
        intrinsicMeasurer: (IntrinsicMeasurable, Int) -> Int,
    ): Int {
        val textFieldWidth =
            intrinsicMeasurer(measurables.fastFirst { it.layoutId == TextFieldId }, height)
        val labelWidth =
            measurables
                .fastFirstOrNull { it.layoutId == LabelId }
                ?.let { intrinsicMeasurer(it, height) } ?: 0
        val trailingWidth =
            measurables
                .fastFirstOrNull { it.layoutId == TrailingId }
                ?.let { intrinsicMeasurer(it, height) } ?: 0

Sources: [live-androidx-material-material-material-textfield-lines-879-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 914–948)

        val leadingWidth =
            measurables
                .fastFirstOrNull { it.layoutId == LeadingId }
                ?.let { intrinsicMeasurer(it, height) } ?: 0
        val placeholderWidth =
            measurables
                .fastFirstOrNull { it.layoutId == PlaceholderId }
                ?.let { intrinsicMeasurer(it, height) } ?: 0
        return calculateWidth(
            leadingWidth = leadingWidth,
            trailingWidth = trailingWidth,
            textFieldWidth = textFieldWidth,
            labelWidth = labelWidth,
            placeholderWidth = placeholderWidth,
            constraints = Constraints(),
        )
    }

    private fun IntrinsicMeasureScope.intrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,
        intrinsicMeasurer: (IntrinsicMeasurable, Int) -> Int,
    ): Int {
        var remainingWidth = width
        val leadingHeight =
            measurables
                .fastFirstOrNull { it.layoutId == LeadingId }
                ?.let {
                    remainingWidth =
                        remainingWidth.subtractConstraintSafely(
                            it.maxIntrinsicWidth(Constraints.Infinity)
                        )
                    intrinsicMeasurer(it, width)
                } ?: 0
        val trailingHeight =

Sources: [live-androidx-material-material-material-textfield-lines-914-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 949–983)

            measurables
                .fastFirstOrNull { it.layoutId == TrailingId }
                ?.let {
                    remainingWidth =
                        remainingWidth.subtractConstraintSafely(
                            it.maxIntrinsicWidth(Constraints.Infinity)
                        )
                    intrinsicMeasurer(it, width)
                } ?: 0

        val labelHeight =
            measurables
                .fastFirstOrNull { it.layoutId == LabelId }
                ?.let { intrinsicMeasurer(it, remainingWidth) } ?: 0

        val textFieldHeight =
            intrinsicMeasurer(measurables.fastFirst { it.layoutId == TextFieldId }, remainingWidth)
        val placeholderHeight =
            measurables
                .fastFirstOrNull { it.layoutId == PlaceholderId }
                ?.let { intrinsicMeasurer(it, remainingWidth) } ?: 0

        return calculateHeight(
            textFieldHeight = textFieldHeight,
            hasLabel = labelHeight > 0,
            labelBaseline = labelHeight,
            leadingHeight = leadingHeight,
            trailingHeight = trailingHeight,
            placeholderHeight = placeholderHeight,
            constraints = Constraints(),
            density = density,
            paddingValues = paddingValues,
        )
    }
}

Sources: [live-androidx-material-material-material-textfield-lines-949-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)

## androidx.compose.material TextField.kt source (lines 984–1018)


private fun calculateWidth(
    leadingWidth: Int,
    trailingWidth: Int,
    textFieldWidth: Int,
    labelWidth: Int,
    placeholderWidth: Int,
    constraints: Constraints,
): Int {
    val middleSection = maxOf(textFieldWidth, labelWidth, placeholderWidth)
    val wrappedWidth = leadingWidth + middleSection + trailingWidth
    return constraints.constrainWidth(wrappedWidth)
}

private fun calculateHeight(
    textFieldHeight: Int,
    hasLabel: Boolean,
    labelBaseline: Int,
    leadingHeight: Int,
    trailingHeight: Int,
    placeholderHeight: Int,
    constraints: Constraints,
    density: Float,
    paddingValues: PaddingValues,
): Int {
    val paddingToLabel = TextFieldTopPadding.value * density
    val topPaddingValue = paddingValues.calculateTopPadding().value * density
    val bottomPaddingValue = paddingValues.calculateBottomPadding().value * density

    val inputFieldHeight = max(textFieldHeight, placeholderHeight)
    val middleSectionHeight =
        if (hasLabel) {
            labelBaseline + paddingToLabel + inputFieldHeight + bottomPaddingValue
        } else {
            topPaddingValue + inputFieldHeight + bottomPaddingValue

Sources: [live-androidx-material-material-material-textfield-lines-984-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/TextField.kt)
