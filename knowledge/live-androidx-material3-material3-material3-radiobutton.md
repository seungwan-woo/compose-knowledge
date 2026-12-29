---
type: reference
title: androidx.compose.material3 RadioButton.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material3-material3-material3-radiobutton-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 1
    endLine: 35
    sha256: 939d105f49239eaf4938b171229ef6735487795d57ff8159b38c736208f6b6e2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /*
       * Copyright 2021 The Android Open Source Project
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

      package androidx.compose.material3

      import androidx.compose.animation.animateColorAsState
      import androidx.compose.animation.core.animateDpAsState
      import androidx.compose.foundation.Canvas
      import androidx.compose.foundation.interaction.Interaction
      import androidx.compose.foundation.interaction.MutableInteractionSource
      import androidx.compose.foundation.layout.Column
      import androidx.compose.foundation.layout.Row
      import androidx.compose.foundation.layout.padding
      import androidx.compose.foundation.layout.requiredSize
      import androidx.compose.foundation.layout.wrapContentSize
      import androidx.compose.foundation.selection.selectable
      import androidx.compose.foundation.shape.CircleShape
      import androidx.compose.material3.tokens.MotionSchemeKeyTokens
      import androidx.compose.material3.tokens.RadioButtonTokens
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.getValue
  - id: live-androidx-material3-material3-material3-radiobutton-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 106
    endLine: 140
    sha256: 652f18c1969dd8d6d824427799546a8e845b7dc03ab610b274b31a47e62f9d8c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              animateDpAsState(
                  targetValue = dotRadius,
                  // TODO Load the motionScheme tokens from the component tokens file
                  animationSpec = MotionSchemeKeyTokens.FastSpatial.value(),
              )

          val animatedColor by
              if (enabled) {
                  // TODO Load the motionScheme tokens from the component tokens file
                  animateColorAsState(color, MotionSchemeKeyTokens.DefaultEffects.value())
              } else {
                  // If not enabled 'snap' to the disabled state, as there should be no animations between
                  // enabled / disabled.
                  rememberUpdatedState(color)
              }

          val selectableModifier =
              if (onClick != null) {
                  Modifier.minimumInteractiveComponentSize()
                      .selectable(
                          selected = selected,
                          onClick = onClick,
                          enabled = enabled,
                          role = Role.RadioButton,
                          interactionSource = interactionSource,
                          indication =
                              @OptIn(ExperimentalMaterial3Api::class)
                              ripple(
                                  bounded = false,
                                  radius = RadioButtonTokens.StateLayerSize / 2,
                                  focusRingShape = CircleShape,
                              ),
                      )
              } else {
                  Modifier
  - id: live-androidx-material3-material3-material3-radiobutton-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 141
    endLine: 175
    sha256: 16693c17c7d5d68abe4513c6632d936394da5eb7460177785f7c1fff0b55e09b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              }
          Canvas(
              modifier
                  .then(selectableModifier)
                  .wrapContentSize(Alignment.Center)
                  .padding(RadioButtonPadding)
                  .requiredSize(RadioButtonTokens.IconSize)
          ) {
              // Draw the radio button
              val strokeWidth = RadioStrokeWidth.toPx()
              drawCircle(
                  animatedColor,
                  radius = (RadioButtonTokens.IconSize / 2).toPx() - strokeWidth / 2,
                  style = Stroke(strokeWidth),
              )
              if (animatedDotRadius > 0.dp) {
                  drawCircle(animatedColor, animatedDotRadius.toPx() - strokeWidth / 2, style = Fill)
              }
          }
      }

      /** Defaults used in [RadioButton]. */
      public object RadioButtonDefaults {

          /**
           * Creates a [RadioButtonColors] that will animate between the provided colors according to the
           * Material specification.
           */
          @Composable
          public fun colors(): RadioButtonColors = MaterialTheme.colorScheme.defaultRadioButtonColors

          /**
           * Creates a [RadioButtonColors] that will animate between the provided colors according to the
           * Material specification.
           *
  - id: live-androidx-material3-material3-material3-radiobutton-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 176
    endLine: 210
    sha256: 7f450afdd0e32c7cecb58f75e63a880f4d413e33b3170d370ddddf560c95f532
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @param selectedColor the color to use for the [RadioButton] when selected and enabled.
           * @param unselectedColor the color to use for the [RadioButton] when unselected and enabled.
           * @param disabledSelectedColor the color to use for the [RadioButton] when disabled and
           *   selected.
           * @param disabledUnselectedColor the color to use for the [RadioButton] when disabled and not
           *   selected.
           * @return the resulting [RadioButtonColors] used for the [RadioButton]
           */
          @Composable
          public fun colors(
              selectedColor: Color = Color.Unspecified,
              unselectedColor: Color = Color.Unspecified,
              disabledSelectedColor: Color = Color.Unspecified,
              disabledUnselectedColor: Color = Color.Unspecified,
          ): RadioButtonColors =
              MaterialTheme.colorScheme.defaultRadioButtonColors.copy(
                  selectedColor,
                  unselectedColor,
                  disabledSelectedColor,
                  disabledUnselectedColor,
              )

          internal val ColorScheme.defaultRadioButtonColors: RadioButtonColors
              get() {
                  return defaultRadioButtonColorsCached
                      ?: RadioButtonColors(
                              selectedColor = fromToken(RadioButtonTokens.SelectedIconColor),
                              unselectedColor = fromToken(RadioButtonTokens.UnselectedIconColor),
                              disabledSelectedColor =
                                  fromToken(RadioButtonTokens.DisabledSelectedIconColor)
                                      .copy(alpha = RadioButtonTokens.DisabledSelectedIconOpacity),
                              disabledUnselectedColor =
                                  fromToken(RadioButtonTokens.DisabledUnselectedIconColor)
                                      .copy(alpha = RadioButtonTokens.DisabledUnselectedIconOpacity),
                          )
  - id: live-androidx-material3-material3-material3-radiobutton-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 211
    endLine: 245
    sha256: dc1e2ab4f13ecfcabfc2d35c5b87d69cc4b994e8c4def6a99e89b18906dfaa41
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          .also { defaultRadioButtonColorsCached = it }
              }
      }

      /**
       * Represents the color used by a [RadioButton] in different states.
       *
       * @param selectedColor the color to use for the [RadioButton] when selected and enabled.
       * @param unselectedColor the color to use for the [RadioButton] when unselected and enabled.
       * @param disabledSelectedColor the color to use for the [RadioButton] when disabled and selected.
       * @param disabledUnselectedColor the color to use for the [RadioButton] when disabled and not
       *   selected.
       * @constructor create an instance with arbitrary colors. See [RadioButtonDefaults.colors] for the
       *   default implementation that follows Material specifications.
       */
      @Immutable
      public class RadioButtonColors
      public constructor(
          public val selectedColor: Color,
          public val unselectedColor: Color,
          public val disabledSelectedColor: Color,
          public val disabledUnselectedColor: Color,
      ) {
          /**
           * Returns a copy of this [RadioButtonColors], optionally overriding some of the values. This
           * uses the [Color.Unspecified] to mean “use the value from the source”
           */
          public fun copy(
              selectedColor: Color = this.selectedColor,
              unselectedColor: Color = this.unselectedColor,
              disabledSelectedColor: Color = this.disabledSelectedColor,
              disabledUnselectedColor: Color = this.disabledUnselectedColor,
          ): RadioButtonColors =
              RadioButtonColors(
                  selectedColor.takeOrElse { this.selectedColor },
  - id: live-androidx-material3-material3-material3-radiobutton-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 246
    endLine: 280
    sha256: a8a9dcd9c52f87443a85d28d60b18a8f3159780256f224f7c9c678f62254577a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  unselectedColor.takeOrElse { this.unselectedColor },
                  disabledSelectedColor.takeOrElse { this.disabledSelectedColor },
                  disabledUnselectedColor.takeOrElse { this.disabledUnselectedColor },
              )

          /**
           * Represents the main color used to draw the outer and inner circles, depending on whether the
           * [RadioButton] is [enabled] / [selected].
           *
           * @param enabled whether the [RadioButton] is enabled
           * @param selected whether the [RadioButton] is selected
           */
          internal fun radioColor(enabled: Boolean, selected: Boolean): Color =
              when {
                  enabled && selected -> selectedColor
                  enabled && !selected -> unselectedColor
                  !enabled && selected -> disabledSelectedColor
                  else -> disabledUnselectedColor
              }

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is RadioButtonColors) return false

              if (selectedColor != other.selectedColor) return false
              if (unselectedColor != other.unselectedColor) return false
              if (disabledSelectedColor != other.disabledSelectedColor) return false
              if (disabledUnselectedColor != other.disabledUnselectedColor) return false

              return true
          }

          override fun hashCode(): Int {
              var result = selectedColor.hashCode()
              result = 31 * result + unselectedColor.hashCode()
  - id: live-androidx-material3-material3-material3-radiobutton-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 281
    endLine: 293
    sha256: 27b93f8c7d028fdf0601b5056b45081fa3dfbbdad7a3a387fec710f02af81573
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              result = 31 * result + disabledSelectedColor.hashCode()
              result = 31 * result + disabledUnselectedColor.hashCode()
              return result
          }
      }

      private val RadioButtonPadding
          get() = 2.dp
      private val RadioButtonDotSize
          get() = 12.dp
      private val RadioStrokeWidth
          get() = 2.dp
  - id: live-androidx-material3-material3-material3-radiobutton-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 36
    endLine: 70
    sha256: 0b8d3dfd9646b9984595c3d163f7ec7912c61bbc8d9c9d1a707fba77564cb48f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.rememberUpdatedState
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.drawscope.Fill
      import androidx.compose.ui.graphics.drawscope.Stroke
      import androidx.compose.ui.graphics.takeOrElse
      import androidx.compose.ui.semantics.Role
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.dp

      /**
       * [Material Design radio button](https://m3.material.io/components/radio-button/overview)
       *
       * Radio buttons allow users to select one option from a set.
       *
       * ![Radio button
       * image](https://developer.android.com/images/reference/androidx/compose/material3/radio-button.png)
       *
       * @sample androidx.compose.material3.samples.RadioButtonSample
       *
       * [RadioButton]s can be combined together with [Text] in the desired layout (e.g. [Column] or
       * [Row]) to achieve radio group-like behaviour, where the entire layout is selectable:
       *
       * @sample androidx.compose.material3.samples.RadioGroupSample
       * @param selected whether this radio button is selected or not
       * @param onClick called when this radio button is clicked. If `null`, then this radio button will
       *   not be interactable, unless something else handles its input events and updates its state.
       * @param modifier the [Modifier] to be applied to this radio button
       * @param enabled controls the enabled state of this radio button. When `false`, this component will
       *   not respond to user input, and it will appear visually disabled and disabled to accessibility
       *   services.
       * @param colors [RadioButtonColors] that will be used to resolve the color used for this radio
       *   button in different states. See [RadioButtonDefaults.colors].
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
  - id: live-androidx-material3-material3-material3-radiobutton-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt
    startLine: 71
    endLine: 105
    sha256: a6d224b07270e0a046fb477dd965ba3b9d4aafe2eaa4d66be5ae7ea1660ff14b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   emitting [Interaction]s for this radio button. You can use this to change the radio button's
       *   appearance or preview the radio button in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
       */
      @Composable
      public fun RadioButton(
          selected: Boolean,
          onClick: (() -> Unit)?,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          colors: RadioButtonColors = RadioButtonDefaults.colors(),
          interactionSource: MutableInteractionSource? = null,
      ) {
          RadioButtonImpl(
              selected = selected,
              onClick = onClick,
              modifier = modifier,
              enabled = enabled,
              color = colors.radioColor(enabled, selected),
              dotRadius = if (selected) RadioButtonDotSize / 2 else 0.dp,
              interactionSource = interactionSource,
          )
      }

      @Composable
      private fun RadioButtonImpl(
          selected: Boolean,
          onClick: (() -> Unit)?,
          modifier: Modifier,
          enabled: Boolean,
          color: Color,
          dotRadius: Dp,
          interactionSource: MutableInteractionSource?,
      ) {
          val animatedDotRadius by
compose:
  id: live-androidx-material3-material3-material3-radiobutton
  artifact: androidx.compose.material3:material3
  fqn: androidx.compose.material3
  sections:
    - id: live-androidx-material3-material3-material3-radiobutton-lines-1
      title: androidx.compose.material3 RadioButton.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-1-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-106
      title: androidx.compose.material3 RadioButton.kt source (lines 106–140)
      aliases:
        - androidx.compose.material3.RadioButton
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-106-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-141
      title: androidx.compose.material3 RadioButton.kt source (lines 141–175)
      aliases:
        - androidx.compose.material3.RadioButton
        - androidx.compose.material3.RadioButtonDefaults
        - androidx.compose.material3.RadioButtonColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-141-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-176
      title: androidx.compose.material3 RadioButton.kt source (lines 176–210)
      aliases:
        - androidx.compose.material3.RadioButton
        - androidx.compose.material3.RadioButtonColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-176-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-211
      title: androidx.compose.material3 RadioButton.kt source (lines 211–245)
      aliases:
        - androidx.compose.material3.RadioButton
        - androidx.compose.material3.RadioButtonDefaults
        - androidx.compose.material3.RadioButtonColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-211-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-246
      title: androidx.compose.material3 RadioButton.kt source (lines 246–280)
      aliases:
        - androidx.compose.material3.RadioButton
        - androidx.compose.material3.RadioButtonColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-246-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-281
      title: androidx.compose.material3 RadioButton.kt source (lines 281–293)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-281-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-36
      title: androidx.compose.material3 RadioButton.kt source (lines 36–70)
      aliases:
        - androidx.compose.material3.RadioButton
        - androidx.compose.material3.RadioButtonDefaults
        - androidx.compose.material3.RadioButtonColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-36-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-radiobutton-lines-71
      title: androidx.compose.material3 RadioButton.kt source (lines 71–105)
      aliases:
        - androidx.compose.material3.RadioButton
        - androidx.compose.material3.RadioButtonDefaults
        - androidx.compose.material3.RadioButtonColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-radiobutton-lines-71-source
      relatedIds: []
---

# androidx.compose.material3 RadioButton.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt

## androidx.compose.material3 RadioButton.kt source (lines 1–35)

/*
 * Copyright 2021 The Android Open Source Project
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

package androidx.compose.material3

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.interaction.Interaction
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.requiredSize
import androidx.compose.foundation.layout.wrapContentSize
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.tokens.MotionSchemeKeyTokens
import androidx.compose.material3.tokens.RadioButtonTokens
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 106–140)

        animateDpAsState(
            targetValue = dotRadius,
            // TODO Load the motionScheme tokens from the component tokens file
            animationSpec = MotionSchemeKeyTokens.FastSpatial.value(),
        )

    val animatedColor by
        if (enabled) {
            // TODO Load the motionScheme tokens from the component tokens file
            animateColorAsState(color, MotionSchemeKeyTokens.DefaultEffects.value())
        } else {
            // If not enabled 'snap' to the disabled state, as there should be no animations between
            // enabled / disabled.
            rememberUpdatedState(color)
        }

    val selectableModifier =
        if (onClick != null) {
            Modifier.minimumInteractiveComponentSize()
                .selectable(
                    selected = selected,
                    onClick = onClick,
                    enabled = enabled,
                    role = Role.RadioButton,
                    interactionSource = interactionSource,
                    indication =
                        @OptIn(ExperimentalMaterial3Api::class)
                        ripple(
                            bounded = false,
                            radius = RadioButtonTokens.StateLayerSize / 2,
                            focusRingShape = CircleShape,
                        ),
                )
        } else {
            Modifier

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 141–175)

        }
    Canvas(
        modifier
            .then(selectableModifier)
            .wrapContentSize(Alignment.Center)
            .padding(RadioButtonPadding)
            .requiredSize(RadioButtonTokens.IconSize)
    ) {
        // Draw the radio button
        val strokeWidth = RadioStrokeWidth.toPx()
        drawCircle(
            animatedColor,
            radius = (RadioButtonTokens.IconSize / 2).toPx() - strokeWidth / 2,
            style = Stroke(strokeWidth),
        )
        if (animatedDotRadius > 0.dp) {
            drawCircle(animatedColor, animatedDotRadius.toPx() - strokeWidth / 2, style = Fill)
        }
    }
}

/** Defaults used in [RadioButton]. */
public object RadioButtonDefaults {

    /**
     * Creates a [RadioButtonColors] that will animate between the provided colors according to the
     * Material specification.
     */
    @Composable
    public fun colors(): RadioButtonColors = MaterialTheme.colorScheme.defaultRadioButtonColors

    /**
     * Creates a [RadioButtonColors] that will animate between the provided colors according to the
     * Material specification.
     *

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 176–210)

     * @param selectedColor the color to use for the [RadioButton] when selected and enabled.
     * @param unselectedColor the color to use for the [RadioButton] when unselected and enabled.
     * @param disabledSelectedColor the color to use for the [RadioButton] when disabled and
     *   selected.
     * @param disabledUnselectedColor the color to use for the [RadioButton] when disabled and not
     *   selected.
     * @return the resulting [RadioButtonColors] used for the [RadioButton]
     */
    @Composable
    public fun colors(
        selectedColor: Color = Color.Unspecified,
        unselectedColor: Color = Color.Unspecified,
        disabledSelectedColor: Color = Color.Unspecified,
        disabledUnselectedColor: Color = Color.Unspecified,
    ): RadioButtonColors =
        MaterialTheme.colorScheme.defaultRadioButtonColors.copy(
            selectedColor,
            unselectedColor,
            disabledSelectedColor,
            disabledUnselectedColor,
        )

    internal val ColorScheme.defaultRadioButtonColors: RadioButtonColors
        get() {
            return defaultRadioButtonColorsCached
                ?: RadioButtonColors(
                        selectedColor = fromToken(RadioButtonTokens.SelectedIconColor),
                        unselectedColor = fromToken(RadioButtonTokens.UnselectedIconColor),
                        disabledSelectedColor =
                            fromToken(RadioButtonTokens.DisabledSelectedIconColor)
                                .copy(alpha = RadioButtonTokens.DisabledSelectedIconOpacity),
                        disabledUnselectedColor =
                            fromToken(RadioButtonTokens.DisabledUnselectedIconColor)
                                .copy(alpha = RadioButtonTokens.DisabledUnselectedIconOpacity),
                    )

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 211–245)

                    .also { defaultRadioButtonColorsCached = it }
        }
}

/**
 * Represents the color used by a [RadioButton] in different states.
 *
 * @param selectedColor the color to use for the [RadioButton] when selected and enabled.
 * @param unselectedColor the color to use for the [RadioButton] when unselected and enabled.
 * @param disabledSelectedColor the color to use for the [RadioButton] when disabled and selected.
 * @param disabledUnselectedColor the color to use for the [RadioButton] when disabled and not
 *   selected.
 * @constructor create an instance with arbitrary colors. See [RadioButtonDefaults.colors] for the
 *   default implementation that follows Material specifications.
 */
@Immutable
public class RadioButtonColors
public constructor(
    public val selectedColor: Color,
    public val unselectedColor: Color,
    public val disabledSelectedColor: Color,
    public val disabledUnselectedColor: Color,
) {
    /**
     * Returns a copy of this [RadioButtonColors], optionally overriding some of the values. This
     * uses the [Color.Unspecified] to mean “use the value from the source”
     */
    public fun copy(
        selectedColor: Color = this.selectedColor,
        unselectedColor: Color = this.unselectedColor,
        disabledSelectedColor: Color = this.disabledSelectedColor,
        disabledUnselectedColor: Color = this.disabledUnselectedColor,
    ): RadioButtonColors =
        RadioButtonColors(
            selectedColor.takeOrElse { this.selectedColor },

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 246–280)

            unselectedColor.takeOrElse { this.unselectedColor },
            disabledSelectedColor.takeOrElse { this.disabledSelectedColor },
            disabledUnselectedColor.takeOrElse { this.disabledUnselectedColor },
        )

    /**
     * Represents the main color used to draw the outer and inner circles, depending on whether the
     * [RadioButton] is [enabled] / [selected].
     *
     * @param enabled whether the [RadioButton] is enabled
     * @param selected whether the [RadioButton] is selected
     */
    internal fun radioColor(enabled: Boolean, selected: Boolean): Color =
        when {
            enabled && selected -> selectedColor
            enabled && !selected -> unselectedColor
            !enabled && selected -> disabledSelectedColor
            else -> disabledUnselectedColor
        }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is RadioButtonColors) return false

        if (selectedColor != other.selectedColor) return false
        if (unselectedColor != other.unselectedColor) return false
        if (disabledSelectedColor != other.disabledSelectedColor) return false
        if (disabledUnselectedColor != other.disabledUnselectedColor) return false

        return true
    }

    override fun hashCode(): Int {
        var result = selectedColor.hashCode()
        result = 31 * result + unselectedColor.hashCode()

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 281–293)

        result = 31 * result + disabledSelectedColor.hashCode()
        result = 31 * result + disabledUnselectedColor.hashCode()
        return result
    }
}

private val RadioButtonPadding
    get() = 2.dp
private val RadioButtonDotSize
    get() = 12.dp
private val RadioStrokeWidth
    get() = 2.dp


Sources: [live-androidx-material3-material3-material3-radiobutton-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 36–70)

import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Fill
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.takeOrElse
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * [Material Design radio button](https://m3.material.io/components/radio-button/overview)
 *
 * Radio buttons allow users to select one option from a set.
 *
 * ![Radio button
 * image](https://developer.android.com/images/reference/androidx/compose/material3/radio-button.png)
 *
 * @sample androidx.compose.material3.samples.RadioButtonSample
 *
 * [RadioButton]s can be combined together with [Text] in the desired layout (e.g. [Column] or
 * [Row]) to achieve radio group-like behaviour, where the entire layout is selectable:
 *
 * @sample androidx.compose.material3.samples.RadioGroupSample
 * @param selected whether this radio button is selected or not
 * @param onClick called when this radio button is clicked. If `null`, then this radio button will
 *   not be interactable, unless something else handles its input events and updates its state.
 * @param modifier the [Modifier] to be applied to this radio button
 * @param enabled controls the enabled state of this radio button. When `false`, this component will
 *   not respond to user input, and it will appear visually disabled and disabled to accessibility
 *   services.
 * @param colors [RadioButtonColors] that will be used to resolve the color used for this radio
 *   button in different states. See [RadioButtonDefaults.colors].
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)

## androidx.compose.material3 RadioButton.kt source (lines 71–105)

 *   emitting [Interaction]s for this radio button. You can use this to change the radio button's
 *   appearance or preview the radio button in different states. Note that if `null` is provided,
 *   interactions will still happen internally.
 */
@Composable
public fun RadioButton(
    selected: Boolean,
    onClick: (() -> Unit)?,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    colors: RadioButtonColors = RadioButtonDefaults.colors(),
    interactionSource: MutableInteractionSource? = null,
) {
    RadioButtonImpl(
        selected = selected,
        onClick = onClick,
        modifier = modifier,
        enabled = enabled,
        color = colors.radioColor(enabled, selected),
        dotRadius = if (selected) RadioButtonDotSize / 2 else 0.dp,
        interactionSource = interactionSource,
    )
}

@Composable
private fun RadioButtonImpl(
    selected: Boolean,
    onClick: (() -> Unit)?,
    modifier: Modifier,
    enabled: Boolean,
    color: Color,
    dotRadius: Dp,
    interactionSource: MutableInteractionSource?,
) {
    val animatedDotRadius by

Sources: [live-androidx-material3-material3-material3-radiobutton-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/RadioButton.kt)
