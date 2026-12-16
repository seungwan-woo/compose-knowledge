---
type: reference
title: androidx.compose.material Button.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material-material-material-button-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 1
    endLine: 35
    sha256: 056c7faa62d8d92ed8e8d532fa9799b4f2c96a0c90897c7cab41b376f15d2166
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

      @file:Suppress("DEPRECATION")

      package androidx.compose.material

      import androidx.compose.animation.core.Animatable
      import androidx.compose.animation.core.VectorConverter
      import androidx.compose.foundation.BorderStroke
      import androidx.compose.foundation.interaction.FocusInteraction
      import androidx.compose.foundation.interaction.HoverInteraction
      import androidx.compose.foundation.interaction.Interaction
      import androidx.compose.foundation.interaction.InteractionSource
      import androidx.compose.foundation.interaction.MutableInteractionSource
      import androidx.compose.foundation.interaction.PressInteraction
      import androidx.compose.foundation.layout.Arrangement
      import androidx.compose.foundation.layout.PaddingValues
      import androidx.compose.foundation.layout.Row
      import androidx.compose.foundation.layout.RowScope
      import androidx.compose.foundation.layout.defaultMinSize
      import androidx.compose.foundation.layout.padding
  - id: live-androidx-material-material-material-button-lines-105-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 105
    endLine: 139
    sha256: 5ae4f360e4297490fed3ff88303c9b4875186b15d611750687467453b623a288
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  imports = ["androidx.compose.material3.Button"],
              ),
      )
      @OptIn(ExperimentalMaterialApi::class)
      @Composable
      public fun Button(
          onClick: () -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          interactionSource: MutableInteractionSource? = null,
          elevation: ButtonElevation? = ButtonDefaults.elevation(),
          shape: Shape = MaterialTheme.shapes.small,
          border: BorderStroke? = null,
          colors: ButtonColors = ButtonDefaults.buttonColors(),
          contentPadding: PaddingValues = ButtonDefaults.ContentPadding,
          content: @Composable RowScope.() -> Unit,
      ) {
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          val contentColor by colors.contentColor(enabled)
          Surface(
              onClick = onClick,
              modifier = modifier.semantics { role = Role.Button },
              enabled = enabled,
              shape = shape,
              color = colors.backgroundColor(enabled).value,
              contentColor = contentColor.copy(alpha = 1f),
              border = border,
              elevation = elevation?.elevation(enabled, interactionSource)?.value ?: 0.dp,
              interactionSource = interactionSource,
          ) {
              CompositionLocalProvider(LocalContentAlpha provides contentColor.alpha) {
                  ProvideTextStyle(value = MaterialTheme.typography.button) {
                      Row(
                          Modifier.defaultMinSize(
  - id: live-androidx-material-material-material-button-lines-140-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 140
    endLine: 174
    sha256: 2208b45cb4498f4ed6e5e0f22a81d8a8d0e1a5e3a70bbc297a676b74be4d5b1f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  minWidth = ButtonDefaults.MinWidth,
                                  minHeight = ButtonDefaults.MinHeight,
                              )
                              .padding(contentPadding),
                          horizontalArrangement = Arrangement.Center,
                          verticalAlignment = Alignment.CenterVertically,
                          content = content,
                      )
                  }
              }
          }
      }

      /**
       * [Material Design outlined button](https://material.io/components/buttons#outlined-button)
       *
       * Outlined buttons are medium-emphasis buttons. They contain actions that are important, but aren't
       * the primary action in an app.
       *
       * ![Outlined button
       * image](https://developer.android.com/images/reference/androidx/compose/material/outlined-button.png)
       *
       * The default text style for internal [Text] components will be set to [Typography.button].
       *
       * @sample androidx.compose.material.samples.OutlinedButtonSample
       * @param onClick Will be called when the user clicks the button
       * @param modifier Modifier to be applied to the button
       * @param enabled Controls the enabled state of the button. When `false`, this button will not be
       *   clickable
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this button. You can use this to change the button's appearance or
       *   preview the button in different states. Note that if `null` is provided, interactions will
       *   still happen internally.
       * @param elevation [ButtonElevation] used to resolve the elevation for this button in different
       *   states. An OutlinedButton typically has no elevation, see [Button] for a button with elevation.
  - id: live-androidx-material-material-material-button-lines-175-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 175
    endLine: 209
    sha256: 95697589dc35b524bc75c43f1689d4a12f62b7063b077ac5fa99b7224262975a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param shape Defines the button's shape as well as its shadow
       * @param border Border to draw around the button
       * @param colors [ButtonColors] that will be used to resolve the background and content color for
       *   this button in different states. See [ButtonDefaults.outlinedButtonColors].
       * @param contentPadding The spacing values to apply internally between the container and the
       *   content
       * @param content The content displayed on the button, expected to be text, icon or image.
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.OutlinedButton. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression =
                      "OutlinedButton(onClick = onClick, modifier = modifier, enabled = enabled, shape = shape, colors = colors, elevation = elevation, border = border, contentPadding = contentPadding, interactionSource = interactionSource, content = content)",
                  imports = ["androidx.compose.material3.OutlinedButton"],
              ),
      )
      @Composable
      @NonRestartableComposable
      public fun OutlinedButton(
          onClick: () -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          interactionSource: MutableInteractionSource? = null,
          elevation: ButtonElevation? = null,
          shape: Shape = MaterialTheme.shapes.small,
          border: BorderStroke? = ButtonDefaults.outlinedBorder,
          colors: ButtonColors = ButtonDefaults.outlinedButtonColors(),
          contentPadding: PaddingValues = ButtonDefaults.ContentPadding,
          content: @Composable RowScope.() -> Unit,
      ): Unit =
  - id: live-androidx-material-material-material-button-lines-210-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 210
    endLine: 244
    sha256: 26b82f8996c5473b05806f8b98587347f532aa44469a0d9ce83628fa6f19acef
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          Button(
              onClick = onClick,
              modifier = modifier,
              enabled = enabled,
              interactionSource = interactionSource,
              elevation = elevation,
              shape = shape,
              border = border,
              colors = colors,
              contentPadding = contentPadding,
              content = content,
          )

      /**
       * [Material Design text button](https://material.io/components/buttons#text-button)
       *
       * Text buttons are typically used for less-pronounced actions, including those located in dialogs
       * and cards. In cards, text buttons help maintain an emphasis on card content.
       *
       * ![Text button
       * image](https://developer.android.com/images/reference/androidx/compose/material/text-button.png)
       *
       * The default text style for internal [Text] components will be set to [Typography.button].
       *
       * @sample androidx.compose.material.samples.TextButtonSample
       * @param onClick Will be called when the user clicks the button
       * @param modifier Modifier to be applied to the button
       * @param enabled Controls the enabled state of the button. When `false`, this button will not be
       *   clickable
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this button. You can use this to change the button's appearance or
       *   preview the button in different states. Note that if `null` is provided, interactions will
       *   still happen internally.
       * @param elevation [ButtonElevation] used to resolve the elevation for this button in different
       *   states. A TextButton typically has no elevation, see [Button] for a button with elevation.
  - id: live-androidx-material-material-material-button-lines-245-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 245
    endLine: 279
    sha256: faaa3a539728d638b49d5f97dacb4e643bd4a666a4a308602e74d2163e16d7b6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param shape Defines the button's shape as well as its shadow
       * @param border Border to draw around the button
       * @param colors [ButtonColors] that will be used to resolve the background and content color for
       *   this button in different states. See [ButtonDefaults.textButtonColors].
       * @param contentPadding The spacing values to apply internally between the container and the
       *   content
       * @param content The content displayed on the button, expected to be text.
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.TextButton. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression =
                      "TextButton(onClick = onClick, modifier = modifier, enabled = enabled, shape = shape, colors = colors, elevation = elevation, border = border, contentPadding = contentPadding, interactionSource = interactionSource, content = content)",
                  imports = ["androidx.compose.material3.TextButton"],
              ),
      )
      @Composable
      @NonRestartableComposable
      public fun TextButton(
          onClick: () -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          interactionSource: MutableInteractionSource? = null,
          elevation: ButtonElevation? = null,
          shape: Shape = MaterialTheme.shapes.small,
          border: BorderStroke? = null,
          colors: ButtonColors = ButtonDefaults.textButtonColors(),
          contentPadding: PaddingValues = ButtonDefaults.TextButtonContentPadding,
          content: @Composable RowScope.() -> Unit,
      ): Unit =
  - id: live-androidx-material-material-material-button-lines-280-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 280
    endLine: 314
    sha256: 8d842f212387ce05fda4a812ec12f21e377012524dc20650eb5d1443c04002f4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          Button(
              onClick = onClick,
              modifier = modifier,
              enabled = enabled,
              interactionSource = interactionSource,
              elevation = elevation,
              shape = shape,
              border = border,
              colors = colors,
              contentPadding = contentPadding,
              content = content,
          )

      /**
       * Represents the elevation for a button in different states.
       *
       * See [ButtonDefaults.elevation] for the default elevation used in a [Button].
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.ButtonElevation. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Stable
      public interface ButtonElevation {
          /**
           * Represents the elevation used in a button, depending on [enabled] and [interactionSource].
           *
           * @param enabled whether the button is enabled
           * @param interactionSource the [InteractionSource] for this button
           */
          @Composable
          public fun elevation(enabled: Boolean, interactionSource: InteractionSource): State<Dp>
  - id: live-androidx-material-material-material-button-lines-315-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 315
    endLine: 349
    sha256: b862f352f052418b03937428a7d12c628cb34c73ab97cac18d43a9419419e61a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      }

      /**
       * Represents the background and content colors used in a button in different states.
       *
       * See [ButtonDefaults.buttonColors] for the default colors used in a [Button]. See
       * [ButtonDefaults.outlinedButtonColors] for the default colors used in a [OutlinedButton]. See
       * [ButtonDefaults.textButtonColors] for the default colors used in a [TextButton].
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.ButtonColors. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Stable
      public interface ButtonColors {
          /**
           * Represents the background color for this button, depending on [enabled].
           *
           * @param enabled whether the button is enabled
           */
          @Composable public fun backgroundColor(enabled: Boolean): State<Color>

          /**
           * Represents the content color for this button, depending on [enabled].
           *
           * @param enabled whether the button is enabled
           */
          @Composable public fun contentColor(enabled: Boolean): State<Color>
      }

      /** Contains the default values used by [Button] */
      @Deprecated(
  - id: live-androidx-material-material-material-button-lines-350-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 350
    endLine: 384
    sha256: f3f0649d24e06b2691a66487dade9166e5aa315277fc467b288a4a047c3c8551
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.ButtonDefaults. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      public object ButtonDefaults {
          private val ButtonHorizontalPadding = 16.dp
          private val ButtonVerticalPadding = 8.dp

          /** The default content padding used by [Button] */
          public val ContentPadding: PaddingValues =
              PaddingValues(
                  start = ButtonHorizontalPadding,
                  top = ButtonVerticalPadding,
                  end = ButtonHorizontalPadding,
                  bottom = ButtonVerticalPadding,
              )

          /**
           * The default min width applied for the [Button]. Note that you can override it by applying
           * Modifier.widthIn directly on [Button].
           */
          public val MinWidth: Dp = 64.dp

          /**
           * The default min height applied for the [Button]. Note that you can override it by applying
           * Modifier.heightIn directly on [Button].
           */
          public val MinHeight: Dp = 36.dp

          /**
           * The default size of the icon when used inside a [Button].
           *
           * @sample androidx.compose.material.samples.ButtonWithIconSample
  - id: live-androidx-material-material-material-button-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 36
    endLine: 70
    sha256: e984d5e956ad4ed233f3223b5ffbf8b7cd110d5162cbb1e384fb5c3ce21bd030
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.CompositionLocalProvider
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.LaunchedEffect
      import androidx.compose.runtime.NonRestartableComposable
      import androidx.compose.runtime.Stable
      import androidx.compose.runtime.State
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.mutableStateListOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.rememberUpdatedState
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.geometry.Offset
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.Shape
      import androidx.compose.ui.graphics.compositeOver
      import androidx.compose.ui.semantics.Role
      import androidx.compose.ui.semantics.role
      import androidx.compose.ui.semantics.semantics
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.dp

      /**
       * [Material Design contained button](https://material.io/components/buttons#contained-button)
       *
       * Contained buttons are high-emphasis, distinguished by their use of elevation and fill. They
       * contain actions that are primary to your app.
       *
       * ![Contained button
       * image](https://developer.android.com/images/reference/androidx/compose/material/contained-button.png)
       *
       * The default text style for internal [Text] components will be set to [Typography.button].
       *
       * @sample androidx.compose.material.samples.ButtonSample
  - id: live-androidx-material-material-material-button-lines-385-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 385
    endLine: 419
    sha256: 480fe7a4ec7398bc34f7c471d97e2e46db507d90b1e1f9d5d06716fd4a5a4e6e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           */
          public val IconSize: Dp = 18.dp

          /**
           * The default size of the spacing between an icon and a text when they used inside a [Button].
           *
           * @sample androidx.compose.material.samples.ButtonWithIconSample
           */
          public val IconSpacing: Dp = 8.dp

          /**
           * Creates a [ButtonElevation] that will animate between the provided values according to the
           * Material specification for a [Button].
           *
           * @param defaultElevation the elevation to use when the [Button] is enabled, and has no other
           *   [Interaction]s.
           * @param pressedElevation the elevation to use when the [Button] is enabled and is pressed.
           * @param disabledElevation the elevation to use when the [Button] is not enabled.
           */
          @Deprecated("Use another overload of elevation", level = DeprecationLevel.HIDDEN)
          @Composable
          public fun elevation(
              defaultElevation: Dp = 2.dp,
              pressedElevation: Dp = 8.dp,
              disabledElevation: Dp = 0.dp,
          ): ButtonElevation =
              elevation(
                  defaultElevation,
                  pressedElevation,
                  disabledElevation,
                  hoveredElevation = 4.dp,
                  focusedElevation = 4.dp,
              )

          /**
  - id: live-androidx-material-material-material-button-lines-420-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 420
    endLine: 454
    sha256: fa5b498124b0ec761cdfdc56d1bb5e350fcf3f3acf0d6264ae67d3e58adb9f44
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * Creates a [ButtonElevation] that will animate between the provided values according to the
           * Material specification for a [Button].
           *
           * @param defaultElevation the elevation to use when the [Button] is enabled, and has no other
           *   [Interaction]s.
           * @param pressedElevation the elevation to use when the [Button] is enabled and is pressed.
           * @param disabledElevation the elevation to use when the [Button] is not enabled.
           * @param hoveredElevation the elevation to use when the [Button] is enabled and is hovered.
           * @param focusedElevation the elevation to use when the [Button] is enabled and is focused.
           */
          @Suppress("UNUSED_PARAMETER")
          @Composable
          public fun elevation(
              defaultElevation: Dp = 2.dp,
              pressedElevation: Dp = 8.dp,
              disabledElevation: Dp = 0.dp,
              hoveredElevation: Dp = 4.dp,
              focusedElevation: Dp = 4.dp,
          ): ButtonElevation {
              return remember(
                  defaultElevation,
                  pressedElevation,
                  disabledElevation,
                  hoveredElevation,
                  focusedElevation,
              ) {
                  DefaultButtonElevation(
                      defaultElevation = defaultElevation,
                      pressedElevation = pressedElevation,
                      disabledElevation = disabledElevation,
                      hoveredElevation = hoveredElevation,
                      focusedElevation = focusedElevation,
                  )
              }
          }
  - id: live-androidx-material-material-material-button-lines-455-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 455
    endLine: 489
    sha256: 9ed16532c45b010707c287db16c1bc33d7c5d498f596b84b63a38bab93a1b9ca
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          /**
           * Creates a [ButtonColors] that represents the default background and content colors used in a
           * [Button].
           *
           * @param backgroundColor the background color of this [Button] when enabled
           * @param contentColor the content color of this [Button] when enabled
           * @param disabledBackgroundColor the background color of this [Button] when not enabled
           * @param disabledContentColor the content color of this [Button] when not enabled
           */
          @Composable
          public fun buttonColors(
              backgroundColor: Color = MaterialTheme.colors.primary,
              contentColor: Color = contentColorFor(backgroundColor),
              disabledBackgroundColor: Color =
                  MaterialTheme.colors.onSurface
                      .copy(alpha = 0.12f)
                      .compositeOver(MaterialTheme.colors.surface),
              disabledContentColor: Color =
                  MaterialTheme.colors.onSurface.copy(alpha = ContentAlpha.disabled),
          ): ButtonColors =
              DefaultButtonColors(
                  backgroundColor = backgroundColor,
                  contentColor = contentColor,
                  disabledBackgroundColor = disabledBackgroundColor,
                  disabledContentColor = disabledContentColor,
              )

          /**
           * Creates a [ButtonColors] that represents the default background and content colors used in an
           * [OutlinedButton].
           *
           * @param backgroundColor the background color of this [OutlinedButton]
           * @param contentColor the content color of this [OutlinedButton] when enabled
           * @param disabledContentColor the content color of this [OutlinedButton] when not enabled
  - id: live-androidx-material-material-material-button-lines-490-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 490
    endLine: 524
    sha256: 0c8069230d33a485daa048c6e3ccf58e4082460bc4a4a5d2121ca813ef174009
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           */
          @Composable
          public fun outlinedButtonColors(
              backgroundColor: Color = MaterialTheme.colors.surface,
              contentColor: Color = MaterialTheme.colors.primary,
              disabledContentColor: Color =
                  MaterialTheme.colors.onSurface.copy(alpha = ContentAlpha.disabled),
          ): ButtonColors =
              DefaultButtonColors(
                  backgroundColor = backgroundColor,
                  contentColor = contentColor,
                  disabledBackgroundColor = backgroundColor,
                  disabledContentColor = disabledContentColor,
              )

          /**
           * Creates a [ButtonColors] that represents the default background and content colors used in a
           * [TextButton].
           *
           * @param backgroundColor the background color of this [TextButton]
           * @param contentColor the content color of this [TextButton] when enabled
           * @param disabledContentColor the content color of this [TextButton] when not enabled
           */
          @Composable
          public fun textButtonColors(
              backgroundColor: Color = Color.Transparent,
              contentColor: Color = MaterialTheme.colors.primary,
              disabledContentColor: Color =
                  MaterialTheme.colors.onSurface.copy(alpha = ContentAlpha.disabled),
          ): ButtonColors =
              DefaultButtonColors(
                  backgroundColor = backgroundColor,
                  contentColor = contentColor,
                  disabledBackgroundColor = backgroundColor,
                  disabledContentColor = disabledContentColor,
  - id: live-androidx-material-material-material-button-lines-525-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 525
    endLine: 559
    sha256: d233f859c3e4da08197e76cabafae6afbd39957fae1218a04f07508fda70dcee
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              )

          /** The default color opacity used for an [OutlinedButton]'s border color */
          public const val OutlinedBorderOpacity: Float = 0.12f

          /** The default [OutlinedButton]'s border size */
          public val OutlinedBorderSize: Dp = 1.dp

          /** The default disabled content color used by all types of [Button]s */
          public val outlinedBorder: BorderStroke
              @Composable
              get() =
                  BorderStroke(
                      OutlinedBorderSize,
                      MaterialTheme.colors.onSurface.copy(alpha = OutlinedBorderOpacity),
                  )

          private val TextButtonHorizontalPadding = 8.dp

          /** The default content padding used by [TextButton] */
          public val TextButtonContentPadding: PaddingValues =
              PaddingValues(
                  start = TextButtonHorizontalPadding,
                  top = ContentPadding.calculateTopPadding(),
                  end = TextButtonHorizontalPadding,
                  bottom = ContentPadding.calculateBottomPadding(),
              )
      }

      /** Default [ButtonElevation] implementation. */
      @Stable
      private class DefaultButtonElevation(
          private val defaultElevation: Dp,
          private val pressedElevation: Dp,
          private val disabledElevation: Dp,
  - id: live-androidx-material-material-material-button-lines-560-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 560
    endLine: 594
    sha256: 79b42a9d89a4ab679daa6a49f95b616bf138b9337543f2a0457a125b909de180
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          private val hoveredElevation: Dp,
          private val focusedElevation: Dp,
      ) : ButtonElevation {
          @Composable
          override fun elevation(enabled: Boolean, interactionSource: InteractionSource): State<Dp> {
              val interactions = remember { mutableStateListOf<Interaction>() }
              LaunchedEffect(interactionSource) {
                  interactionSource.interactions.collect { interaction ->
                      when (interaction) {
                          is HoverInteraction.Enter -> {
                              interactions.add(interaction)
                          }
                          is HoverInteraction.Exit -> {
                              interactions.remove(interaction.enter)
                          }
                          is FocusInteraction.Focus -> {
                              interactions.add(interaction)
                          }
                          is FocusInteraction.Unfocus -> {
                              interactions.remove(interaction.focus)
                          }
                          is PressInteraction.Press -> {
                              interactions.add(interaction)
                          }
                          is PressInteraction.Release -> {
                              interactions.remove(interaction.press)
                          }
                          is PressInteraction.Cancel -> {
                              interactions.remove(interaction.press)
                          }
                      }
                  }
              }

              val interaction = interactions.lastOrNull()
  - id: live-androidx-material-material-material-button-lines-595-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 595
    endLine: 629
    sha256: fd31baae2fd0c0aa66ecbf99b88357f475e1a8ad62face26bf6f115f1936e432
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
              val target =
                  if (!enabled) {
                      disabledElevation
                  } else {
                      when (interaction) {
                          is PressInteraction.Press -> pressedElevation
                          is HoverInteraction.Enter -> hoveredElevation
                          is FocusInteraction.Focus -> focusedElevation
                          else -> defaultElevation
                      }
                  }

              val animatable = remember { Animatable(target, Dp.VectorConverter) }

              LaunchedEffect(target) {
                  if (animatable.targetValue != target) {
                      if (!enabled) {
                          // No transition when moving to a disabled state
                          animatable.snapTo(target)
                      } else {
                          val lastInteraction =
                              when (animatable.targetValue) {
                                  pressedElevation -> PressInteraction.Press(Offset.Zero)
                                  hoveredElevation -> HoverInteraction.Enter()
                                  focusedElevation -> FocusInteraction.Focus()
                                  else -> null
                              }
                          animatable.animateElevation(
                              from = lastInteraction,
                              to = interaction,
                              target = target,
                          )
                      }
                  }
  - id: live-androidx-material-material-material-button-lines-630-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 630
    endLine: 664
    sha256: 004e34c0cfe5c95bdbf4ae76651c5ca294eea7e3cf0dd2e65a08f8c584b1bfc4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              }

              return animatable.asState()
          }
      }

      /** Default [ButtonColors] implementation. */
      @Immutable
      private class DefaultButtonColors(
          private val backgroundColor: Color,
          private val contentColor: Color,
          private val disabledBackgroundColor: Color,
          private val disabledContentColor: Color,
      ) : ButtonColors {
          @Composable
          override fun backgroundColor(enabled: Boolean): State<Color> {
              return rememberUpdatedState(if (enabled) backgroundColor else disabledBackgroundColor)
          }

          @Composable
          override fun contentColor(enabled: Boolean): State<Color> {
              return rememberUpdatedState(if (enabled) contentColor else disabledContentColor)
          }

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || this::class != other::class) return false

              other as DefaultButtonColors

              if (backgroundColor != other.backgroundColor) return false
              if (contentColor != other.contentColor) return false
              if (disabledBackgroundColor != other.disabledBackgroundColor) return false
              if (disabledContentColor != other.disabledContentColor) return false
  - id: live-androidx-material-material-material-button-lines-665-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 665
    endLine: 676
    sha256: de9512b1863e50901d0d17f5419d8afe18a0e9e41aa32212143b334afff96f81
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              return true
          }

          override fun hashCode(): Int {
              var result = backgroundColor.hashCode()
              result = 31 * result + contentColor.hashCode()
              result = 31 * result + disabledBackgroundColor.hashCode()
              result = 31 * result + disabledContentColor.hashCode()
              return result
          }
      }
  - id: live-androidx-material-material-material-button-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    revision: fb131fc567757a3361c53b093a78c1e757eca97f
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt
    startLine: 71
    endLine: 104
    sha256: 416afccd19c06b5c84ec9882e79d095615eb9e4ccf0fe0017be5230dcb3c811f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * If you need to add an icon just put it inside the [content] slot together with a spacing and a
       * text:
       *
       * @sample androidx.compose.material.samples.ButtonWithIconSample
       * @param onClick Will be called when the user clicks the button
       * @param modifier Modifier to be applied to the button
       * @param enabled Controls the enabled state of the button. When `false`, this button will not be
       *   clickable
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this button. You can use this to change the button's appearance or
       *   preview the button in different states. Note that if `null` is provided, interactions will
       *   still happen internally.
       * @param elevation [ButtonElevation] used to resolve the elevation for this button in different
       *   states. This controls the size of the shadow below the button. Pass `null` here to disable
       *   elevation for this button. See [ButtonDefaults.elevation].
       * @param shape Defines the button's shape as well as its shadow
       * @param border Border to draw around the button
       * @param colors [ButtonColors] that will be used to resolve the background and content color for
       *   this button in different states. See [ButtonDefaults.buttonColors].
       * @param contentPadding The spacing values to apply internally between the container and the
       *   content
       * @param content The content displayed on the button, expected to be text, icon or image.
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.Button. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith =
              ReplaceWith(
                  expression =
                      "Button(onClick = onClick, modifier = modifier, enabled = enabled, shape = shape, colors = colors, elevation = elevation, border = border, contentPadding = contentPadding, interactionSource = interactionSource, content = content)",
compose:
  id: live-androidx-material-material-material-button
  artifact: androidx.compose.material:material
  fqn: androidx.compose.material
  sections:
    - id: live-androidx-material-material-material-button-lines-1
      title: androidx.compose.material Button.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-1-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-105
      title: androidx.compose.material Button.kt source (lines 105–139)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.ButtonElevation
        - androidx.compose.material.ButtonColors
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-105-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-140
      title: androidx.compose.material Button.kt source (lines 140–174)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.OutlinedButton
        - androidx.compose.material.ButtonElevation
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-140-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-175
      title: androidx.compose.material Button.kt source (lines 175–209)
      aliases:
        - androidx.compose.material.OutlinedButton
        - androidx.compose.material.ButtonElevation
        - androidx.compose.material.ButtonColors
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-175-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-210
      title: androidx.compose.material Button.kt source (lines 210–244)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.TextButton
        - androidx.compose.material.ButtonElevation
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-210-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-245
      title: androidx.compose.material Button.kt source (lines 245–279)
      aliases:
        - androidx.compose.material.TextButton
        - androidx.compose.material.ButtonElevation
        - androidx.compose.material.ButtonColors
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-245-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-280
      title: androidx.compose.material Button.kt source (lines 280–314)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.ButtonElevation
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-280-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-315
      title: androidx.compose.material Button.kt source (lines 315–349)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.OutlinedButton
        - androidx.compose.material.TextButton
        - androidx.compose.material.ButtonColors
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-315-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-350
      title: androidx.compose.material Button.kt source (lines 350–384)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-350-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-36
      title: androidx.compose.material Button.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-36-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-385
      title: androidx.compose.material Button.kt source (lines 385–419)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.ButtonElevation
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-385-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-420
      title: androidx.compose.material Button.kt source (lines 420–454)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.ButtonElevation
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-420-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-455
      title: androidx.compose.material Button.kt source (lines 455–489)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.OutlinedButton
        - androidx.compose.material.ButtonColors
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-455-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-490
      title: androidx.compose.material Button.kt source (lines 490–524)
      aliases:
        - androidx.compose.material.TextButton
        - androidx.compose.material.ButtonColors
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-490-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-525
      title: androidx.compose.material Button.kt source (lines 525–559)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.OutlinedButton
        - androidx.compose.material.TextButton
        - androidx.compose.material.ButtonElevation
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-525-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-560
      title: androidx.compose.material Button.kt source (lines 560–594)
      aliases:
        - androidx.compose.material.ButtonElevation
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-560-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-595
      title: androidx.compose.material Button.kt source (lines 595–629)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-595-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-630
      title: androidx.compose.material Button.kt source (lines 630–664)
      aliases:
        - androidx.compose.material.ButtonColors
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-630-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-665
      title: androidx.compose.material Button.kt source (lines 665–676)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-665-source
      relatedIds: []
    - id: live-androidx-material-material-material-button-lines-71
      title: androidx.compose.material Button.kt source (lines 71–104)
      aliases:
        - androidx.compose.material.Button
        - androidx.compose.material.ButtonElevation
        - androidx.compose.material.ButtonColors
        - androidx.compose.material.ButtonDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-button-lines-71-source
      relatedIds: []
---

# androidx.compose.material Button.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt

## androidx.compose.material Button.kt source (lines 1–35)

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

@file:Suppress("DEPRECATION")

package androidx.compose.material

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.VectorConverter
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.interaction.FocusInteraction
import androidx.compose.foundation.interaction.HoverInteraction
import androidx.compose.foundation.interaction.Interaction
import androidx.compose.foundation.interaction.InteractionSource
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.PressInteraction
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.padding

Sources: [live-androidx-material-material-material-button-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 105–139)

            imports = ["androidx.compose.material3.Button"],
        ),
)
@OptIn(ExperimentalMaterialApi::class)
@Composable
public fun Button(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    interactionSource: MutableInteractionSource? = null,
    elevation: ButtonElevation? = ButtonDefaults.elevation(),
    shape: Shape = MaterialTheme.shapes.small,
    border: BorderStroke? = null,
    colors: ButtonColors = ButtonDefaults.buttonColors(),
    contentPadding: PaddingValues = ButtonDefaults.ContentPadding,
    content: @Composable RowScope.() -> Unit,
) {
    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    val contentColor by colors.contentColor(enabled)
    Surface(
        onClick = onClick,
        modifier = modifier.semantics { role = Role.Button },
        enabled = enabled,
        shape = shape,
        color = colors.backgroundColor(enabled).value,
        contentColor = contentColor.copy(alpha = 1f),
        border = border,
        elevation = elevation?.elevation(enabled, interactionSource)?.value ?: 0.dp,
        interactionSource = interactionSource,
    ) {
        CompositionLocalProvider(LocalContentAlpha provides contentColor.alpha) {
            ProvideTextStyle(value = MaterialTheme.typography.button) {
                Row(
                    Modifier.defaultMinSize(

Sources: [live-androidx-material-material-material-button-lines-105-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 140–174)

                            minWidth = ButtonDefaults.MinWidth,
                            minHeight = ButtonDefaults.MinHeight,
                        )
                        .padding(contentPadding),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                    content = content,
                )
            }
        }
    }
}

/**
 * [Material Design outlined button](https://material.io/components/buttons#outlined-button)
 *
 * Outlined buttons are medium-emphasis buttons. They contain actions that are important, but aren't
 * the primary action in an app.
 *
 * ![Outlined button
 * image](https://developer.android.com/images/reference/androidx/compose/material/outlined-button.png)
 *
 * The default text style for internal [Text] components will be set to [Typography.button].
 *
 * @sample androidx.compose.material.samples.OutlinedButtonSample
 * @param onClick Will be called when the user clicks the button
 * @param modifier Modifier to be applied to the button
 * @param enabled Controls the enabled state of the button. When `false`, this button will not be
 *   clickable
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this button. You can use this to change the button's appearance or
 *   preview the button in different states. Note that if `null` is provided, interactions will
 *   still happen internally.
 * @param elevation [ButtonElevation] used to resolve the elevation for this button in different
 *   states. An OutlinedButton typically has no elevation, see [Button] for a button with elevation.

Sources: [live-androidx-material-material-material-button-lines-140-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 175–209)

 * @param shape Defines the button's shape as well as its shadow
 * @param border Border to draw around the button
 * @param colors [ButtonColors] that will be used to resolve the background and content color for
 *   this button in different states. See [ButtonDefaults.outlinedButtonColors].
 * @param contentPadding The spacing values to apply internally between the container and the
 *   content
 * @param content The content displayed on the button, expected to be text, icon or image.
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.OutlinedButton. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression =
                "OutlinedButton(onClick = onClick, modifier = modifier, enabled = enabled, shape = shape, colors = colors, elevation = elevation, border = border, contentPadding = contentPadding, interactionSource = interactionSource, content = content)",
            imports = ["androidx.compose.material3.OutlinedButton"],
        ),
)
@Composable
@NonRestartableComposable
public fun OutlinedButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    interactionSource: MutableInteractionSource? = null,
    elevation: ButtonElevation? = null,
    shape: Shape = MaterialTheme.shapes.small,
    border: BorderStroke? = ButtonDefaults.outlinedBorder,
    colors: ButtonColors = ButtonDefaults.outlinedButtonColors(),
    contentPadding: PaddingValues = ButtonDefaults.ContentPadding,
    content: @Composable RowScope.() -> Unit,
): Unit =

Sources: [live-androidx-material-material-material-button-lines-175-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 210–244)

    Button(
        onClick = onClick,
        modifier = modifier,
        enabled = enabled,
        interactionSource = interactionSource,
        elevation = elevation,
        shape = shape,
        border = border,
        colors = colors,
        contentPadding = contentPadding,
        content = content,
    )

/**
 * [Material Design text button](https://material.io/components/buttons#text-button)
 *
 * Text buttons are typically used for less-pronounced actions, including those located in dialogs
 * and cards. In cards, text buttons help maintain an emphasis on card content.
 *
 * ![Text button
 * image](https://developer.android.com/images/reference/androidx/compose/material/text-button.png)
 *
 * The default text style for internal [Text] components will be set to [Typography.button].
 *
 * @sample androidx.compose.material.samples.TextButtonSample
 * @param onClick Will be called when the user clicks the button
 * @param modifier Modifier to be applied to the button
 * @param enabled Controls the enabled state of the button. When `false`, this button will not be
 *   clickable
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this button. You can use this to change the button's appearance or
 *   preview the button in different states. Note that if `null` is provided, interactions will
 *   still happen internally.
 * @param elevation [ButtonElevation] used to resolve the elevation for this button in different
 *   states. A TextButton typically has no elevation, see [Button] for a button with elevation.

Sources: [live-androidx-material-material-material-button-lines-210-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 245–279)

 * @param shape Defines the button's shape as well as its shadow
 * @param border Border to draw around the button
 * @param colors [ButtonColors] that will be used to resolve the background and content color for
 *   this button in different states. See [ButtonDefaults.textButtonColors].
 * @param contentPadding The spacing values to apply internally between the container and the
 *   content
 * @param content The content displayed on the button, expected to be text.
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.TextButton. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression =
                "TextButton(onClick = onClick, modifier = modifier, enabled = enabled, shape = shape, colors = colors, elevation = elevation, border = border, contentPadding = contentPadding, interactionSource = interactionSource, content = content)",
            imports = ["androidx.compose.material3.TextButton"],
        ),
)
@Composable
@NonRestartableComposable
public fun TextButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    interactionSource: MutableInteractionSource? = null,
    elevation: ButtonElevation? = null,
    shape: Shape = MaterialTheme.shapes.small,
    border: BorderStroke? = null,
    colors: ButtonColors = ButtonDefaults.textButtonColors(),
    contentPadding: PaddingValues = ButtonDefaults.TextButtonContentPadding,
    content: @Composable RowScope.() -> Unit,
): Unit =

Sources: [live-androidx-material-material-material-button-lines-245-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 280–314)

    Button(
        onClick = onClick,
        modifier = modifier,
        enabled = enabled,
        interactionSource = interactionSource,
        elevation = elevation,
        shape = shape,
        border = border,
        colors = colors,
        contentPadding = contentPadding,
        content = content,
    )

/**
 * Represents the elevation for a button in different states.
 *
 * See [ButtonDefaults.elevation] for the default elevation used in a [Button].
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.ButtonElevation. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Stable
public interface ButtonElevation {
    /**
     * Represents the elevation used in a button, depending on [enabled] and [interactionSource].
     *
     * @param enabled whether the button is enabled
     * @param interactionSource the [InteractionSource] for this button
     */
    @Composable
    public fun elevation(enabled: Boolean, interactionSource: InteractionSource): State<Dp>

Sources: [live-androidx-material-material-material-button-lines-280-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 315–349)

}

/**
 * Represents the background and content colors used in a button in different states.
 *
 * See [ButtonDefaults.buttonColors] for the default colors used in a [Button]. See
 * [ButtonDefaults.outlinedButtonColors] for the default colors used in a [OutlinedButton]. See
 * [ButtonDefaults.textButtonColors] for the default colors used in a [TextButton].
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.ButtonColors. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Stable
public interface ButtonColors {
    /**
     * Represents the background color for this button, depending on [enabled].
     *
     * @param enabled whether the button is enabled
     */
    @Composable public fun backgroundColor(enabled: Boolean): State<Color>

    /**
     * Represents the content color for this button, depending on [enabled].
     *
     * @param enabled whether the button is enabled
     */
    @Composable public fun contentColor(enabled: Boolean): State<Color>
}

/** Contains the default values used by [Button] */
@Deprecated(

Sources: [live-androidx-material-material-material-button-lines-315-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 350–384)

    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.ButtonDefaults. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
public object ButtonDefaults {
    private val ButtonHorizontalPadding = 16.dp
    private val ButtonVerticalPadding = 8.dp

    /** The default content padding used by [Button] */
    public val ContentPadding: PaddingValues =
        PaddingValues(
            start = ButtonHorizontalPadding,
            top = ButtonVerticalPadding,
            end = ButtonHorizontalPadding,
            bottom = ButtonVerticalPadding,
        )

    /**
     * The default min width applied for the [Button]. Note that you can override it by applying
     * Modifier.widthIn directly on [Button].
     */
    public val MinWidth: Dp = 64.dp

    /**
     * The default min height applied for the [Button]. Note that you can override it by applying
     * Modifier.heightIn directly on [Button].
     */
    public val MinHeight: Dp = 36.dp

    /**
     * The default size of the icon when used inside a [Button].
     *
     * @sample androidx.compose.material.samples.ButtonWithIconSample

Sources: [live-androidx-material-material-material-button-lines-350-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 36–70)

import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.NonRestartableComposable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.State
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * [Material Design contained button](https://material.io/components/buttons#contained-button)
 *
 * Contained buttons are high-emphasis, distinguished by their use of elevation and fill. They
 * contain actions that are primary to your app.
 *
 * ![Contained button
 * image](https://developer.android.com/images/reference/androidx/compose/material/contained-button.png)
 *
 * The default text style for internal [Text] components will be set to [Typography.button].
 *
 * @sample androidx.compose.material.samples.ButtonSample

Sources: [live-androidx-material-material-material-button-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 385–419)

     */
    public val IconSize: Dp = 18.dp

    /**
     * The default size of the spacing between an icon and a text when they used inside a [Button].
     *
     * @sample androidx.compose.material.samples.ButtonWithIconSample
     */
    public val IconSpacing: Dp = 8.dp

    /**
     * Creates a [ButtonElevation] that will animate between the provided values according to the
     * Material specification for a [Button].
     *
     * @param defaultElevation the elevation to use when the [Button] is enabled, and has no other
     *   [Interaction]s.
     * @param pressedElevation the elevation to use when the [Button] is enabled and is pressed.
     * @param disabledElevation the elevation to use when the [Button] is not enabled.
     */
    @Deprecated("Use another overload of elevation", level = DeprecationLevel.HIDDEN)
    @Composable
    public fun elevation(
        defaultElevation: Dp = 2.dp,
        pressedElevation: Dp = 8.dp,
        disabledElevation: Dp = 0.dp,
    ): ButtonElevation =
        elevation(
            defaultElevation,
            pressedElevation,
            disabledElevation,
            hoveredElevation = 4.dp,
            focusedElevation = 4.dp,
        )

    /**

Sources: [live-androidx-material-material-material-button-lines-385-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 420–454)

     * Creates a [ButtonElevation] that will animate between the provided values according to the
     * Material specification for a [Button].
     *
     * @param defaultElevation the elevation to use when the [Button] is enabled, and has no other
     *   [Interaction]s.
     * @param pressedElevation the elevation to use when the [Button] is enabled and is pressed.
     * @param disabledElevation the elevation to use when the [Button] is not enabled.
     * @param hoveredElevation the elevation to use when the [Button] is enabled and is hovered.
     * @param focusedElevation the elevation to use when the [Button] is enabled and is focused.
     */
    @Suppress("UNUSED_PARAMETER")
    @Composable
    public fun elevation(
        defaultElevation: Dp = 2.dp,
        pressedElevation: Dp = 8.dp,
        disabledElevation: Dp = 0.dp,
        hoveredElevation: Dp = 4.dp,
        focusedElevation: Dp = 4.dp,
    ): ButtonElevation {
        return remember(
            defaultElevation,
            pressedElevation,
            disabledElevation,
            hoveredElevation,
            focusedElevation,
        ) {
            DefaultButtonElevation(
                defaultElevation = defaultElevation,
                pressedElevation = pressedElevation,
                disabledElevation = disabledElevation,
                hoveredElevation = hoveredElevation,
                focusedElevation = focusedElevation,
            )
        }
    }

Sources: [live-androidx-material-material-material-button-lines-420-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 455–489)


    /**
     * Creates a [ButtonColors] that represents the default background and content colors used in a
     * [Button].
     *
     * @param backgroundColor the background color of this [Button] when enabled
     * @param contentColor the content color of this [Button] when enabled
     * @param disabledBackgroundColor the background color of this [Button] when not enabled
     * @param disabledContentColor the content color of this [Button] when not enabled
     */
    @Composable
    public fun buttonColors(
        backgroundColor: Color = MaterialTheme.colors.primary,
        contentColor: Color = contentColorFor(backgroundColor),
        disabledBackgroundColor: Color =
            MaterialTheme.colors.onSurface
                .copy(alpha = 0.12f)
                .compositeOver(MaterialTheme.colors.surface),
        disabledContentColor: Color =
            MaterialTheme.colors.onSurface.copy(alpha = ContentAlpha.disabled),
    ): ButtonColors =
        DefaultButtonColors(
            backgroundColor = backgroundColor,
            contentColor = contentColor,
            disabledBackgroundColor = disabledBackgroundColor,
            disabledContentColor = disabledContentColor,
        )

    /**
     * Creates a [ButtonColors] that represents the default background and content colors used in an
     * [OutlinedButton].
     *
     * @param backgroundColor the background color of this [OutlinedButton]
     * @param contentColor the content color of this [OutlinedButton] when enabled
     * @param disabledContentColor the content color of this [OutlinedButton] when not enabled

Sources: [live-androidx-material-material-material-button-lines-455-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 490–524)

     */
    @Composable
    public fun outlinedButtonColors(
        backgroundColor: Color = MaterialTheme.colors.surface,
        contentColor: Color = MaterialTheme.colors.primary,
        disabledContentColor: Color =
            MaterialTheme.colors.onSurface.copy(alpha = ContentAlpha.disabled),
    ): ButtonColors =
        DefaultButtonColors(
            backgroundColor = backgroundColor,
            contentColor = contentColor,
            disabledBackgroundColor = backgroundColor,
            disabledContentColor = disabledContentColor,
        )

    /**
     * Creates a [ButtonColors] that represents the default background and content colors used in a
     * [TextButton].
     *
     * @param backgroundColor the background color of this [TextButton]
     * @param contentColor the content color of this [TextButton] when enabled
     * @param disabledContentColor the content color of this [TextButton] when not enabled
     */
    @Composable
    public fun textButtonColors(
        backgroundColor: Color = Color.Transparent,
        contentColor: Color = MaterialTheme.colors.primary,
        disabledContentColor: Color =
            MaterialTheme.colors.onSurface.copy(alpha = ContentAlpha.disabled),
    ): ButtonColors =
        DefaultButtonColors(
            backgroundColor = backgroundColor,
            contentColor = contentColor,
            disabledBackgroundColor = backgroundColor,
            disabledContentColor = disabledContentColor,

Sources: [live-androidx-material-material-material-button-lines-490-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 525–559)

        )

    /** The default color opacity used for an [OutlinedButton]'s border color */
    public const val OutlinedBorderOpacity: Float = 0.12f

    /** The default [OutlinedButton]'s border size */
    public val OutlinedBorderSize: Dp = 1.dp

    /** The default disabled content color used by all types of [Button]s */
    public val outlinedBorder: BorderStroke
        @Composable
        get() =
            BorderStroke(
                OutlinedBorderSize,
                MaterialTheme.colors.onSurface.copy(alpha = OutlinedBorderOpacity),
            )

    private val TextButtonHorizontalPadding = 8.dp

    /** The default content padding used by [TextButton] */
    public val TextButtonContentPadding: PaddingValues =
        PaddingValues(
            start = TextButtonHorizontalPadding,
            top = ContentPadding.calculateTopPadding(),
            end = TextButtonHorizontalPadding,
            bottom = ContentPadding.calculateBottomPadding(),
        )
}

/** Default [ButtonElevation] implementation. */
@Stable
private class DefaultButtonElevation(
    private val defaultElevation: Dp,
    private val pressedElevation: Dp,
    private val disabledElevation: Dp,

Sources: [live-androidx-material-material-material-button-lines-525-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 560–594)

    private val hoveredElevation: Dp,
    private val focusedElevation: Dp,
) : ButtonElevation {
    @Composable
    override fun elevation(enabled: Boolean, interactionSource: InteractionSource): State<Dp> {
        val interactions = remember { mutableStateListOf<Interaction>() }
        LaunchedEffect(interactionSource) {
            interactionSource.interactions.collect { interaction ->
                when (interaction) {
                    is HoverInteraction.Enter -> {
                        interactions.add(interaction)
                    }
                    is HoverInteraction.Exit -> {
                        interactions.remove(interaction.enter)
                    }
                    is FocusInteraction.Focus -> {
                        interactions.add(interaction)
                    }
                    is FocusInteraction.Unfocus -> {
                        interactions.remove(interaction.focus)
                    }
                    is PressInteraction.Press -> {
                        interactions.add(interaction)
                    }
                    is PressInteraction.Release -> {
                        interactions.remove(interaction.press)
                    }
                    is PressInteraction.Cancel -> {
                        interactions.remove(interaction.press)
                    }
                }
            }
        }

        val interaction = interactions.lastOrNull()

Sources: [live-androidx-material-material-material-button-lines-560-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 595–629)


        val target =
            if (!enabled) {
                disabledElevation
            } else {
                when (interaction) {
                    is PressInteraction.Press -> pressedElevation
                    is HoverInteraction.Enter -> hoveredElevation
                    is FocusInteraction.Focus -> focusedElevation
                    else -> defaultElevation
                }
            }

        val animatable = remember { Animatable(target, Dp.VectorConverter) }

        LaunchedEffect(target) {
            if (animatable.targetValue != target) {
                if (!enabled) {
                    // No transition when moving to a disabled state
                    animatable.snapTo(target)
                } else {
                    val lastInteraction =
                        when (animatable.targetValue) {
                            pressedElevation -> PressInteraction.Press(Offset.Zero)
                            hoveredElevation -> HoverInteraction.Enter()
                            focusedElevation -> FocusInteraction.Focus()
                            else -> null
                        }
                    animatable.animateElevation(
                        from = lastInteraction,
                        to = interaction,
                        target = target,
                    )
                }
            }

Sources: [live-androidx-material-material-material-button-lines-595-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 630–664)

        }

        return animatable.asState()
    }
}

/** Default [ButtonColors] implementation. */
@Immutable
private class DefaultButtonColors(
    private val backgroundColor: Color,
    private val contentColor: Color,
    private val disabledBackgroundColor: Color,
    private val disabledContentColor: Color,
) : ButtonColors {
    @Composable
    override fun backgroundColor(enabled: Boolean): State<Color> {
        return rememberUpdatedState(if (enabled) backgroundColor else disabledBackgroundColor)
    }

    @Composable
    override fun contentColor(enabled: Boolean): State<Color> {
        return rememberUpdatedState(if (enabled) contentColor else disabledContentColor)
    }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || this::class != other::class) return false

        other as DefaultButtonColors

        if (backgroundColor != other.backgroundColor) return false
        if (contentColor != other.contentColor) return false
        if (disabledBackgroundColor != other.disabledBackgroundColor) return false
        if (disabledContentColor != other.disabledContentColor) return false


Sources: [live-androidx-material-material-material-button-lines-630-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 665–676)

        return true
    }

    override fun hashCode(): Int {
        var result = backgroundColor.hashCode()
        result = 31 * result + contentColor.hashCode()
        result = 31 * result + disabledBackgroundColor.hashCode()
        result = 31 * result + disabledContentColor.hashCode()
        return result
    }
}


Sources: [live-androidx-material-material-material-button-lines-665-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)

## androidx.compose.material Button.kt source (lines 71–104)

 *
 * If you need to add an icon just put it inside the [content] slot together with a spacing and a
 * text:
 *
 * @sample androidx.compose.material.samples.ButtonWithIconSample
 * @param onClick Will be called when the user clicks the button
 * @param modifier Modifier to be applied to the button
 * @param enabled Controls the enabled state of the button. When `false`, this button will not be
 *   clickable
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this button. You can use this to change the button's appearance or
 *   preview the button in different states. Note that if `null` is provided, interactions will
 *   still happen internally.
 * @param elevation [ButtonElevation] used to resolve the elevation for this button in different
 *   states. This controls the size of the shadow below the button. Pass `null` here to disable
 *   elevation for this button. See [ButtonDefaults.elevation].
 * @param shape Defines the button's shape as well as its shadow
 * @param border Border to draw around the button
 * @param colors [ButtonColors] that will be used to resolve the background and content color for
 *   this button in different states. See [ButtonDefaults.buttonColors].
 * @param contentPadding The spacing values to apply internally between the container and the
 *   content
 * @param content The content displayed on the button, expected to be text, icon or image.
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.Button. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith =
        ReplaceWith(
            expression =
                "Button(onClick = onClick, modifier = modifier, enabled = enabled, shape = shape, colors = colors, elevation = elevation, border = border, contentPadding = contentPadding, interactionSource = interactionSource, content = content)",

Sources: [live-androidx-material-material-material-button-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/fb131fc567757a3361c53b093a78c1e757eca97f/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Button.kt)
