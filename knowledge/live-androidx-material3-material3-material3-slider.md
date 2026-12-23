---
type: reference
title: androidx.compose.material3 Slider.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material3-material3-material3-slider-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1
    endLine: 35
    sha256: be4c7aa14b9119fdf7d613a5110b091c55210473443dffdd051557e965e15d08
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /*
       * Copyright 2022 The Android Open Source Project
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

      import androidx.annotation.FloatRange
      import androidx.annotation.IntRange
      import androidx.compose.foundation.Canvas
      import androidx.compose.foundation.MutatePriority
      import androidx.compose.foundation.MutatorMutex
      import androidx.compose.foundation.background
      import androidx.compose.foundation.focusable
      import androidx.compose.foundation.gestures.DragScope
      import androidx.compose.foundation.gestures.DraggableState
      import androidx.compose.foundation.gestures.Orientation
      import androidx.compose.foundation.gestures.Orientation.Horizontal
      import androidx.compose.foundation.gestures.Orientation.Vertical
      import androidx.compose.foundation.gestures.awaitEachGesture
      import androidx.compose.foundation.gestures.awaitFirstDown
      import androidx.compose.foundation.gestures.detectTapGestures
      import androidx.compose.foundation.gestures.draggable
      import androidx.compose.foundation.gestures.horizontalDrag
  - id: live-androidx-material3-material3-material3-slider-lines-1011-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1011
    endLine: 1045
    sha256: 83b7e8f5cf41454e3e55dcb4bb9586bb2a9c7430f8e80e023f65c1b526a99fe0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  if (orientation == Vertical) {
                      trackMeasurable.measure(
                          constraints
                              .offset(vertical = -(thumbPlaceable.height - 2 * trackPadding))
                              .copy(minWidth = 0)
                      )
                  } else {
                      trackMeasurable.measure(
                          constraints
                              .offset(horizontal = -(thumbPlaceable.width - 2 * trackPadding))
                              .copy(minHeight = 0)
                      )
                  }

              val sliderWidth: Int
              val sliderHeight: Int
              val trackOffsetX: Int
              val trackOffsetY: Int
              val trackCornerSize =
                  trackPlaceable[CornerSizeAlignmentLine].let {
                      if (it != AlignmentLine.Unspecified) it else 0
                  }

              val thumbCoreWidth = thumbPlaceable.width - 2 * trackPadding
              val thumbCoreHeight = thumbPlaceable.height - 2 * trackPadding

              if (orientation == Vertical) {
                  sliderWidth = max(trackPlaceable.width, thumbCoreWidth)
                  sliderHeight = thumbCoreHeight + trackPlaceable.height
                  trackOffsetX = (sliderWidth - trackPlaceable.width) / 2
                  trackOffsetY = thumbCoreHeight / 2
              } else {
                  sliderWidth = thumbCoreWidth + trackPlaceable.width
                  sliderHeight = max(trackPlaceable.height, thumbCoreHeight)
                  trackOffsetX = thumbCoreWidth / 2
  - id: live-androidx-material3-material3-material3-slider-lines-1046-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1046
    endLine: 1080
    sha256: 555d5398f117a1717c519d5ce36cc22eabf72fdd28f8ea6b785d5f91b25d513e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  trackOffsetY = (sliderHeight - trackPlaceable.height) / 2
              }

              state.updateDimensions(newTotalWidth = sliderWidth, newTotalHeight = sliderHeight)

              layout(sliderWidth, sliderHeight) {
                  val valueAsFraction = state.coercedValueAsFraction
                  val isOnFirstOrLastStep =
                      valueAsFraction == state.tickFractions.firstOrNull() ||
                          valueAsFraction == state.tickFractions.lastOrNull()

                  val thumbOffsetX: Int
                  var thumbOffsetY: Int

                  if (orientation == Vertical) {
                      thumbOffsetX = (sliderWidth - thumbPlaceable.width) / 2
                      val fractionOffset =
                          if (state.steps > 0 && !isOnFirstOrLastStep) {
                              ((trackPlaceable.height - trackCornerSize * 2) * valueAsFraction)
                                  .roundToInt() + trackCornerSize
                          } else {
                              (trackPlaceable.height * valueAsFraction).roundToInt()
                          }
                      thumbOffsetY =
                          if (reverseVerticalDirection) {
                              trackPlaceable.height - fractionOffset
                          } else {
                              fractionOffset
                          }
                      thumbOffsetY += trackOffsetY - thumbPlaceable.height / 2
                  } else {
                      val fractionOffset =
                          if (state.steps > 0 && !isOnFirstOrLastStep) {
                              ((trackPlaceable.width - trackCornerSize * 2) * valueAsFraction)
                                  .roundToInt() + trackCornerSize
  - id: live-androidx-material3-material3-material3-slider-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 106
    endLine: 140
    sha256: 98f682ef5880976b23a796cd33b6025e0fec7c5b79dad737c702bd3f8a81e5d9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.input.pointer.PointerInputChange
      import androidx.compose.ui.input.pointer.PointerType
      import androidx.compose.ui.input.pointer.pointerHoverIcon
      import androidx.compose.ui.input.pointer.pointerInput
      import androidx.compose.ui.input.pointer.positionChange
      import androidx.compose.ui.layout.AlignmentLine
      import androidx.compose.ui.layout.Layout
      import androidx.compose.ui.layout.VerticalAlignmentLine
      import androidx.compose.ui.layout.layout
      import androidx.compose.ui.layout.layoutId
      import androidx.compose.ui.layout.onSizeChanged
      import androidx.compose.ui.platform.LocalDensity
      import androidx.compose.ui.platform.LocalLayoutDirection
      import androidx.compose.ui.semantics.ProgressBarRangeInfo
      import androidx.compose.ui.semantics.clearAndSetSemantics
      import androidx.compose.ui.semantics.contentDescription
      import androidx.compose.ui.semantics.disabled
      import androidx.compose.ui.semantics.progressBarRangeInfo
      import androidx.compose.ui.semantics.semantics
      import androidx.compose.ui.semantics.setProgress
      import androidx.compose.ui.semantics.stateDescription
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.DpSize
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.unit.dp
      import androidx.compose.ui.unit.offset
      import androidx.compose.ui.util.fastFirst
      import androidx.compose.ui.util.fastMap
      import androidx.compose.ui.util.lerp
      import androidx.compose.ui.util.packFloats
      import androidx.compose.ui.util.unpackFloat1
      import androidx.compose.ui.util.unpackFloat2
      import kotlin.jvm.JvmInline
      import kotlin.jvm.JvmName
      import kotlin.math.abs
  - id: live-androidx-material3-material3-material3-slider-lines-1081-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1081
    endLine: 1115
    sha256: f543c409a71e0e8b33fd31523823398d6c2e8074c61d8c76641ca5460a64cfa2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          } else {
                              (trackPlaceable.width * valueAsFraction).roundToInt()
                          }
                      thumbOffsetX = fractionOffset + trackOffsetX - thumbPlaceable.width / 2
                      thumbOffsetY = (sliderHeight - thumbPlaceable.height) / 2
                  }

                  trackPlaceable.placeRelative(trackOffsetX, trackOffsetY)
                  thumbPlaceable.placeRelative(thumbOffsetX, thumbOffsetY)
              }
          }
      }

      private fun Modifier.slideOnKeyEvents(
          enabled: Boolean,
          state: SliderState,
          reverseDirection: Boolean,
          onValueChangeState: (Float) -> Unit,
          onValueChangeFinishedState: (() -> Unit)?,
          isVertical: Boolean,
      ): Modifier {
          require(state.steps >= 0) { "steps should be >= 0" }
          return this.onKeyEvent {
              if (!enabled) return@onKeyEvent false
              val steps = state.steps
              val trackRange = state.trackRange
              val value = state.value
              when (it.type) {
                  KeyEventType.KeyDown -> {
                      val rangeLength = abs(trackRange.endInclusive - trackRange.start)
                      // When steps == 0, it means that a user is not limited by a step length (delta)
                      // when using touch or mouse. But it is not possible to adjust the value
                      // continuously when using keyboard buttons - the delta has to be discrete.
                      // In this case, 1% of the trackRange seems to make sense.
                      val actualSteps = if (steps > 0) steps + 1 else 100
  - id: live-androidx-material3-material3-material3-slider-lines-1116-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1116
    endLine: 1150
    sha256: e1689a8ffccd0a27266a1d18e5d562f463ac7ec13814ac2cd00bb2dfd8f4825c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      val delta = rangeLength / actualSteps
                      val sign = if (reverseDirection) -1 else 1

                      if ((it.key == Key.MoveHome) || (it.key == Key.NumPadMoveHome)) {
                          onValueChangeState(trackRange.start)
                          return@onKeyEvent true
                      } else if ((it.key == Key.MoveEnd) || (it.key == Key.NumPadMoveEnd)) {
                          onValueChangeState(trackRange.endInclusive)
                          return@onKeyEvent true
                      }
                      if (isVertical) {
                          when (it.key) {
                              Key.DirectionUp,
                              Key.NumPadDirectionUp -> {
                                  onValueChangeState((value - sign * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              Key.DirectionDown,
                              Key.NumPadDirectionDown -> {
                                  onValueChangeState((value + sign * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              Key.PageUp,
                              Key.NumPadPageUp -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState((value - page * sign * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              Key.PageDown,
                              Key.NumPadPageDown -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState((value + page * sign * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              else -> return@onKeyEvent false
  - id: live-androidx-material3-material3-material3-slider-lines-1151-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1151
    endLine: 1185
    sha256: 97b9930b1c4457d05ebf43df003fd7528920fa1a6834c634fd07d1846bbc3cef
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          }
                      } else {
                          when (it.key) {
                              Key.DirectionRight,
                              Key.NumPadDirectionRight -> {
                                  onValueChangeState((value + sign * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              Key.DirectionLeft,
                              Key.NumPadDirectionLeft -> {
                                  onValueChangeState((value - sign * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              Key.PageUp,
                              Key.NumPadPageUp -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState((value + page * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              Key.PageDown,
                              Key.NumPadPageDown -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState((value - page * delta).coerceIn(trackRange))
                                  return@onKeyEvent true
                              }
                              else -> return@onKeyEvent false
                          }
                      }
                  }

                  KeyEventType.KeyUp -> {
                      if (isVertical) {
                          when (it.key) {
                              Key.DirectionUp,
                              Key.NumPadDirectionUp,
  - id: live-androidx-material3-material3-material3-slider-lines-1186-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1186
    endLine: 1220
    sha256: 28027e056d2f6419a8a31116ca04e88f161afe0a954b8fa2b13a4f5912918239
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              Key.DirectionDown,
                              Key.NumPadDirectionDown,
                              Key.MoveHome,
                              Key.NumPadMoveHome,
                              Key.MoveEnd,
                              Key.NumPadMoveEnd,
                              Key.PageUp,
                              Key.NumPadPageUp,
                              Key.PageDown,
                              Key.NumPadPageDown -> {
                                  onValueChangeFinishedState?.invoke()
                                  return@onKeyEvent true
                              }
                              else -> return@onKeyEvent false
                          }
                      } else {
                          when (it.key) {
                              Key.DirectionRight,
                              Key.NumPadDirectionRight,
                              Key.DirectionLeft,
                              Key.NumPadDirectionLeft,
                              Key.MoveHome,
                              Key.NumPadMoveHome,
                              Key.MoveEnd,
                              Key.NumPadMoveEnd,
                              Key.PageUp,
                              Key.NumPadPageUp,
                              Key.PageDown,
                              Key.NumPadPageDown -> {
                                  onValueChangeFinishedState?.invoke()
                                  return@onKeyEvent true
                              }
                              else -> return@onKeyEvent false
                          }
                      }
  - id: live-androidx-material3-material3-material3-slider-lines-1221-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1221
    endLine: 1255
    sha256: c00cdf5cda62092bd328da0ee36b9378f0f12746fca40d8b557e9b1a6afc3af8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }

                  else -> return@onKeyEvent false
              }
          }
      }

      private fun Modifier.rangeSliderOnKeyEvents(
          enabled: Boolean,
          state: RangeSliderState,
          isStartThumb: Boolean,
          reverseDirection: Boolean,
          onValueChangeState: (SliderRange) -> Unit,
          onValueChangeFinishedState: (() -> Unit)?,
      ): Modifier {
          require(state.steps >= 0) { "steps should be >= 0" }
          return this.onKeyEvent {
              if (!enabled) return@onKeyEvent false
              val steps = state.steps
              val trackRange = state.trackRange
              val valueStart = state.startValue
              val valueEnd = state.endValue
              when (it.type) {
                  KeyEventType.KeyDown -> {
                      val rangeLength = abs(trackRange.endInclusive - trackRange.start)
                      // When steps == 0, it means that a user is not limited by a step length (delta)
                      // when using touch or mouse. But it is not possible to adjust the value
                      // continuously when using keyboard buttons - the delta has to be discrete.
                      // In this case, 1% of the trackRange seems to make sense.
                      val actualSteps = if (steps > 0) steps + 1 else 100
                      val delta = rangeLength / actualSteps
                      val sign = if (reverseDirection) -1 else 1

                      if (isStartThumb) {
                          val coerceInRange = trackRange.start..valueEnd
  - id: live-androidx-material3-material3-material3-slider-lines-1256-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1256
    endLine: 1290
    sha256: 610faa9805da1c3635dea164121e9635250bf4786321e730d356e0a52c285c7a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                          when (it.key) {
                              Key.DirectionRight,
                              Key.NumPadDirectionRight -> {
                                  onValueChangeState(
                                      SliderRange(
                                          (valueStart + sign * delta).coerceIn(coerceInRange),
                                          valueEnd,
                                      )
                                  )
                                  return@onKeyEvent true
                              }

                              Key.DirectionLeft,
                              Key.NumPadDirectionLeft -> {
                                  onValueChangeState(
                                      SliderRange(
                                          (valueStart - sign * delta).coerceIn(coerceInRange),
                                          valueEnd,
                                      )
                                  )
                                  return@onKeyEvent true
                              }

                              Key.PageUp,
                              Key.NumPadPageUp -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState(
                                      SliderRange(
                                          (valueStart + page * delta).coerceIn(coerceInRange),
                                          valueEnd,
                                      )
                                  )
                                  return@onKeyEvent true
                              }
  - id: live-androidx-material3-material3-material3-slider-lines-1291-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1291
    endLine: 1325
    sha256: 58e34befe5b9523ea71ef2699d1b7945c984b004831418310ea48e39747852be
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              Key.PageDown,
                              Key.NumPadPageDown -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState(
                                      SliderRange(
                                          (valueStart - page * delta).coerceIn(coerceInRange),
                                          valueEnd,
                                      )
                                  )
                                  return@onKeyEvent true
                              }

                              Key.MoveHome,
                              Key.NumPadMoveHome -> {
                                  onValueChangeState(SliderRange(trackRange.start, valueEnd))
                                  return@onKeyEvent true
                              }

                              Key.MoveEnd,
                              Key.NumPadMoveEnd -> {
                                  onValueChangeState(SliderRange(valueEnd, valueEnd))
                                  return@onKeyEvent true
                              }

                              else -> return@onKeyEvent false
                          }
                      } else {
                          val coerceInRange = valueStart..trackRange.endInclusive
                          when (it.key) {
                              Key.DirectionRight,
                              Key.NumPadDirectionRight -> {
                                  onValueChangeState(
                                      SliderRange(
                                          valueStart,
                                          (valueEnd + sign * delta).coerceIn(coerceInRange),
  - id: live-androidx-material3-material3-material3-slider-lines-1326-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1326
    endLine: 1360
    sha256: 628401ababbdd6d085db32bf50cde3280c4f42dd506becc5225d7c4f7f92633c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                      )
                                  )

                                  return@onKeyEvent true
                              }

                              Key.DirectionLeft,
                              Key.NumPadDirectionLeft -> {
                                  onValueChangeState(
                                      SliderRange(
                                          valueStart,
                                          (valueEnd - sign * delta).coerceIn(coerceInRange),
                                      )
                                  )

                                  return@onKeyEvent true
                              }

                              Key.PageUp,
                              Key.NumPadPageUp -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState(
                                      SliderRange(
                                          valueStart,
                                          (valueEnd + page * delta).coerceIn(coerceInRange),
                                      )
                                  )
                                  return@onKeyEvent true
                              }

                              Key.PageDown,
                              Key.NumPadPageDown -> {
                                  val page = (actualSteps / 10).coerceIn(1, 10)
                                  onValueChangeState(
                                      SliderRange(
  - id: live-androidx-material3-material3-material3-slider-lines-1361-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1361
    endLine: 1395
    sha256: 7c92c9bf14e42ca405939800935ab25943d09a2c625fb682c32b1da1915ba92c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                          valueStart,
                                          (valueEnd - page * delta).coerceIn(coerceInRange),
                                      )
                                  )
                                  return@onKeyEvent true
                              }

                              Key.MoveHome,
                              Key.NumPadMoveHome -> {
                                  onValueChangeState(SliderRange(valueStart, valueStart))
                                  return@onKeyEvent true
                              }

                              Key.MoveEnd,
                              Key.NumPadMoveEnd -> {
                                  onValueChangeState(SliderRange(valueStart, trackRange.endInclusive))
                                  return@onKeyEvent true
                              }

                              else -> return@onKeyEvent false
                          }
                      }
                  }

                  KeyEventType.KeyUp -> {
                      when (it.key) {
                          Key.DirectionRight,
                          Key.NumPadDirectionRight,
                          Key.DirectionLeft,
                          Key.NumPadDirectionLeft,
                          Key.MoveHome,
                          Key.NumPadMoveHome,
                          Key.MoveEnd,
                          Key.NumPadMoveEnd,
                          Key.PageUp,
  - id: live-androidx-material3-material3-material3-slider-lines-1396-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1396
    endLine: 1430
    sha256: a0de016d4e8d6919313f36399f9789dc335ba198070e2e81f26cf6ee80452442
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                          Key.NumPadPageUp,
                          Key.PageDown,
                          Key.NumPadPageDown -> {
                              onValueChangeFinishedState?.invoke()
                              return@onKeyEvent true
                          }
                          else -> return@onKeyEvent false
                      }
                  }

                  else -> return@onKeyEvent false
              }
          }
      }

      @Composable
      private fun RangeSliderImpl(
          modifier: Modifier,
          state: RangeSliderState,
          enabled: Boolean,
          onValueChange: (ClosedFloatingPointRange<Float>) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
          startThumbInteractionSource: MutableInteractionSource,
          endThumbInteractionSource: MutableInteractionSource,
          startThumb: @Composable ((RangeSliderState) -> Unit),
          endThumb: @Composable ((RangeSliderState) -> Unit),
          track: @Composable ((RangeSliderState) -> Unit),
      ) {
          val onRangeValueChange: (SliderRange) -> Unit = { onValueChange(it.start..it.endInclusive) }
          state.isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
          val isStartFocused by startThumbInteractionSource.collectIsFocusedAsState()
          val isEndFocused by endThumbInteractionSource.collectIsFocusedAsState()
          state.isStartFocused = isStartFocused
          state.isEndFocused = isEndFocused
  - id: live-androidx-material3-material3-material3-slider-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 141
    endLine: 175
    sha256: 789f94d1220bd88a8e04acbe74bd0a0209c9fbdd3ecfcfe363d768ecc0e10293
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import kotlin.math.floor
      import kotlin.math.max
      import kotlin.math.min
      import kotlin.math.roundToInt
      import kotlinx.coroutines.CoroutineScope
      import kotlinx.coroutines.coroutineScope
      import kotlinx.coroutines.launch

      /**
       * [Material Design slider](https://m3.material.io/components/sliders/overview)
       *
       * Sliders allow users to make selections from a range of values.
       *
       * It uses [SliderDefaults.Thumb] and [SliderDefaults.Track] as the thumb and track.
       *
       * Sliders reflect a range of values along a horizontal bar, from which users may select a single
       * value. They are ideal for adjusting settings such as volume, brightness, or applying image
       * filters.
       *
       * ![Sliders
       * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flqe2zb2b-1.png?alt=media)
       *
       * Use continuous sliders to allow users to make meaningful selections that don’t require a specific
       * value:
       *
       * @sample androidx.compose.material3.samples.SliderSample
       *
       * You can allow the user to choose only between predefined set of values by specifying the amount
       * of steps between min and max values:
       *
       * @sample androidx.compose.material3.samples.StepsSliderSample
       * @param value current value of the slider. If outside of [valueRange] provided, value will be
       *   coerced to this range.
       * @param onValueChange callback in which value should be updated
       * @param modifier the [Modifier] to be applied to this slider
  - id: live-androidx-material3-material3-material3-slider-lines-1431-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1431
    endLine: 1465
    sha256: 804ed64adb793dc9681f8ed3f774aad7b094042d2436c5cb1710de30d7361cbb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val pressDrag =
              Modifier.rangeSliderPressDragModifier(
                  state,
                  startThumbInteractionSource,
                  endThumbInteractionSource,
                  enabled,
                  onRangeValueChange,
                  onValueChangeFinished,
              )

          val startContentDescription = getString(Strings.SliderRangeStart)
          val endContentDescription = getString(Strings.SliderRangeEnd)

          val isInsetFocusRing =
              LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing

          val startThumbFocusRingModifier =
              if (isInsetFocusRing) {
                  Modifier.indication(
                          interactionSource = startThumbInteractionSource,
                          indication =
                              ripple(
                                  focusRingShape = SliderTokens.HandleShape.value,
                                  enablePressIndication = false,
                                  enableFocusIndication = true,
                                  enableDragIndication = false,
                                  enableHoverIndication = false,
                              ),
                      )
                      .padding(if (isStartFocused) insetFocusRingPadding else 0.dp)
              } else {
                  Modifier
              }

          val endThumbFocusRingModifier =
  - id: live-androidx-material3-material3-material3-slider-lines-1466-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1466
    endLine: 1500
    sha256: 30dad50a5b38ea38b11c5c40d320ff4f28e91a9cf7bcfe35fa7e3c5edc730aa6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              if (isInsetFocusRing) {
                  Modifier.indication(
                          interactionSource = endThumbInteractionSource,
                          indication =
                              ripple(
                                  focusRingShape = SliderTokens.HandleShape.value,
                                  enablePressIndication = false,
                                  enableFocusIndication = true,
                                  enableDragIndication = false,
                                  enableHoverIndication = false,
                              ),
                      )
                      .padding(if (isEndFocused) insetFocusRingPadding else 0.dp)
              } else {
                  Modifier
              }

          val density = LocalDensity.current

          Layout(
              {
                  Box(
                      modifier =
                          Modifier.layoutId(RangeSliderComponents.STARTTHUMB)
                              .then(startThumbFocusRingModifier)
                              .wrapContentWidth()
                              .onSizeChanged {
                                  val padding =
                                      if (isInsetFocusRing && isStartFocused) {
                                          with(density) { (insetFocusRingPadding * 2).roundToPx() }
                                      } else {
                                          0
                                      }
                                  state.startThumbWidth = (it.width - padding).toFloat()
                                  state.startThumbHeight = (it.height - padding).toFloat()
  - id: live-androidx-material3-material3-material3-slider-lines-1501-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1501
    endLine: 1535
    sha256: d0a45d89f491eabf83977aa65e745cb611cce1d2172cfd796fdf9ced6dbd8685
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              }
                              .rangeSliderStartThumbSemantics(
                                  state,
                                  enabled,
                                  onRangeValueChange,
                                  onValueChangeFinished,
                              )
                              .semantics(mergeDescendants = true) {
                                  contentDescription = startContentDescription
                              }
                              .rangeSliderOnKeyEvents(
                                  enabled,
                                  state,
                                  true,
                                  state.isRtl,
                                  onRangeValueChange,
                                  onValueChangeFinished,
                              )
                              .focusable(enabled, startThumbInteractionSource)
                              // Thumb content is decorative; clear it so the content description
                              // stays on this adjustable node instead of a separate one.
                              .clearAndSetSemantics {}
                  ) {
                      startThumb(state)
                  }
                  Box(
                      modifier =
                          Modifier.layoutId(RangeSliderComponents.ENDTHUMB)
                              .then(endThumbFocusRingModifier)
                              .wrapContentWidth()
                              .onSizeChanged {
                                  val padding =
                                      if (isInsetFocusRing && isEndFocused) {
                                          with(density) { (insetFocusRingPadding * 2).roundToPx() }
                                      } else {
  - id: live-androidx-material3-material3-material3-slider-lines-1536-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1536
    endLine: 1570
    sha256: 9bc9d6fe0708a878bc980d1c9b291f235ea4489b9dafd964082651123a77f104
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                          0
                                      }
                                  state.endThumbWidth = (it.width - padding).toFloat()
                                  state.endThumbHeight = (it.height - padding).toFloat()
                              }
                              .rangeSliderEndThumbSemantics(
                                  state,
                                  enabled,
                                  onRangeValueChange,
                                  onValueChangeFinished,
                              )
                              .semantics(mergeDescendants = true) {
                                  contentDescription = endContentDescription
                              }
                              .rangeSliderOnKeyEvents(
                                  enabled,
                                  state,
                                  false,
                                  state.isRtl,
                                  onRangeValueChange,
                                  onValueChangeFinished,
                              )
                              .focusable(enabled, endThumbInteractionSource)
                              // Thumb content is decorative; clear it so the content description
                              // stays on this adjustable node instead of a separate one.
                              .clearAndSetSemantics {}
                  ) {
                      endThumb(state)
                  }
                  Box(modifier = Modifier.layoutId(RangeSliderComponents.TRACK)) { track(state) }
              },
              modifier =
                  modifier
                      .minimumInteractiveComponentSize()
                      .requiredSizeIn(minWidth = ThumbWidth, minHeight = TrackHeight)
  - id: live-androidx-material3-material3-material3-slider-lines-1571-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1571
    endLine: 1605
    sha256: 7b91bc93a88de7bb52b3c3c5fbefa69695ba4544e42aad6de28e3db5647b898c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      .then(pressDrag),
          ) { measurables, constraints ->
              val startTrackPadding =
                  if (isInsetFocusRing && isStartFocused) insetFocusRingPadding.roundToPx() else 0
              val endTrackPadding =
                  if (isInsetFocusRing && isEndFocused) insetFocusRingPadding.roundToPx() else 0

              val startThumbPlaceable =
                  measurables
                      .fastFirst { it.layoutId == RangeSliderComponents.STARTTHUMB }
                      .measure(constraints)

              val endThumbPlaceable =
                  measurables
                      .fastFirst { it.layoutId == RangeSliderComponents.ENDTHUMB }
                      .measure(constraints)

              val trackPlaceable =
                  measurables
                      .fastFirst { it.layoutId == RangeSliderComponents.TRACK }
                      .measure(
                          constraints
                              .offset(
                                  horizontal =
                                      -(startThumbPlaceable.width - 2 * startTrackPadding +
                                          endThumbPlaceable.width - 2 * endTrackPadding) / 2
                              )
                              .copy(minHeight = 0)
                      )

              val sliderWidth =
                  trackPlaceable.width +
                      (startThumbPlaceable.width - 2 * startTrackPadding + endThumbPlaceable.width -
                          2 * endTrackPadding) / 2
              val sliderHeight =
  - id: live-androidx-material3-material3-material3-slider-lines-1606-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1606
    endLine: 1640
    sha256: 5697370ea7bdea99e2e570b4d7295a4566068e073b724b9cb91eebeed2c39233
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                  maxOf(
                      trackPlaceable.height,
                      startThumbPlaceable.height - 2 * startTrackPadding,
                      endThumbPlaceable.height - 2 * endTrackPadding,
                  )

              state.totalWidth = sliderWidth

              state.updateMinMaxPx()

              val trackOffsetX = startThumbPlaceable.width / 2 - startTrackPadding
              val trackCornerSize =
                  trackPlaceable[CornerSizeAlignmentLine].let {
                      if (it != AlignmentLine.Unspecified) it else 0
                  }

              // When start thumb and end thumb have different widths,
              // we need to add a correction for the centering of the slider.
              val startThumbCoreWidth = startThumbPlaceable.width - 2 * startTrackPadding
              val endThumbCoreWidth = endThumbPlaceable.width - 2 * endTrackPadding
              val endCorrection = (startThumbCoreWidth - endThumbCoreWidth) / 2
              val trackOffsetY = (sliderHeight - trackPlaceable.height) / 2
              val startThumbOffsetY = (sliderHeight - startThumbPlaceable.height) / 2
              val endThumbOffsetY = (sliderHeight - endThumbPlaceable.height) / 2

              layout(sliderWidth, sliderHeight) {
                  val startValueAsFraction = state.coercedStartValueAsFraction
                  val isStartOnFirstOrLastStep =
                      startValueAsFraction == state.tickFractions.firstOrNull() ||
                          startValueAsFraction == state.tickFractions.lastOrNull()
                  val endValueAsFraction = state.coercedEndValueAsFraction
                  val isEndOnFirstOrLastStep =
                      endValueAsFraction == state.tickFractions.firstOrNull() ||
                          endValueAsFraction == state.tickFractions.lastOrNull()
  - id: live-androidx-material3-material3-material3-slider-lines-1641-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1641
    endLine: 1675
    sha256: 556028f885adf62317c87b4670d7484171b7b7c7d83eac9b8d9acac672532fe2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  val startThumbOffsetX =
                      if (state.steps > 0 && !isStartOnFirstOrLastStep) {
                          ((trackPlaceable.width - trackCornerSize * 2) * startValueAsFraction)
                              .roundToInt() + trackCornerSize
                      } else {
                          (trackPlaceable.width * startValueAsFraction).roundToInt()
                      }
                  val endThumbOffsetX =
                      if (state.steps > 0 && !isEndOnFirstOrLastStep) {
                          ((trackPlaceable.width - trackCornerSize * 2) * endValueAsFraction +
                                  endCorrection)
                              .roundToInt() + trackCornerSize
                      } else {
                          (trackPlaceable.width * endValueAsFraction + endCorrection).roundToInt()
                      }

                  trackPlaceable.placeRelative(trackOffsetX, trackOffsetY)
                  startThumbPlaceable.placeRelative(
                      startThumbOffsetX - startTrackPadding,
                      startThumbOffsetY,
                  )
                  endThumbPlaceable.placeRelative(endThumbOffsetX - endTrackPadding, endThumbOffsetY)
              }
          }
      }

      /** Object to hold defaults used by [Slider] */
      @Stable
      public object SliderDefaults {

          /**
           * Creates a [SliderColors] that represents the different colors used in parts of the [Slider]
           * in different states.
           */
          @Composable public fun colors(): SliderColors = MaterialTheme.colorScheme.defaultSliderColors
  - id: live-androidx-material3-material3-material3-slider-lines-1676-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1676
    endLine: 1710
    sha256: 1226bad1b1843530b7075797f042958173bdce9969396f165c51b91482cc227f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          /**
           * Creates a [SliderColors] that represents the different colors used in parts of the [Slider]
           * in different states.
           *
           * For the name references below the words "active" and "inactive" are used. Active part of the
           * slider is filled with progress, so if slider's progress is 30% out of 100%, left (or right in
           * RTL) 30% of the track will be active, while the rest is inactive.
           *
           * @param thumbColor thumb color when enabled
           * @param activeTrackColor color of the track in the part that is "active", meaning that the
           *   thumb is ahead of it
           * @param activeTickColor colors to be used to draw tick marks on the active track, if `steps`
           *   is specified
           * @param inactiveTrackColor color of the track in the part that is "inactive", meaning that the
           *   thumb is before it
           * @param inactiveTickColor colors to be used to draw tick marks on the inactive track, if
           *   `steps` are specified on the Slider is specified
           * @param disabledThumbColor thumb colors when disabled
           * @param disabledActiveTrackColor color of the track in the "active" part when the Slider is
           *   disabled
           * @param disabledActiveTickColor colors to be used to draw tick marks on the active track when
           *   Slider is disabled and when `steps` are specified on it
           * @param disabledInactiveTrackColor color of the track in the "inactive" part when the Slider
           *   is disabled
           * @param disabledInactiveTickColor colors to be used to draw tick marks on the inactive part of
           *   the track when Slider is disabled and when `steps` are specified on it
           */
          @Composable
          public fun colors(
              thumbColor: Color = Color.Unspecified,
              activeTrackColor: Color = Color.Unspecified,
              activeTickColor: Color = Color.Unspecified,
              inactiveTrackColor: Color = Color.Unspecified,
              inactiveTickColor: Color = Color.Unspecified,
  - id: live-androidx-material3-material3-material3-slider-lines-1711-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1711
    endLine: 1745
    sha256: b951321c643451b2c2939b486679124cad999ae04ccb633f688ebef271fa491b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              disabledThumbColor: Color = Color.Unspecified,
              disabledActiveTrackColor: Color = Color.Unspecified,
              disabledActiveTickColor: Color = Color.Unspecified,
              disabledInactiveTrackColor: Color = Color.Unspecified,
              disabledInactiveTickColor: Color = Color.Unspecified,
          ): SliderColors =
              MaterialTheme.colorScheme.defaultSliderColors.copy(
                  thumbColor = thumbColor,
                  activeTrackColor = activeTrackColor,
                  activeTickColor = activeTickColor,
                  inactiveTrackColor = inactiveTrackColor,
                  inactiveTickColor = inactiveTickColor,
                  disabledThumbColor = disabledThumbColor,
                  disabledActiveTrackColor = disabledActiveTrackColor,
                  disabledActiveTickColor = disabledActiveTickColor,
                  disabledInactiveTrackColor = disabledInactiveTrackColor,
                  disabledInactiveTickColor = disabledInactiveTickColor,
              )

          internal val ColorScheme.defaultSliderColors: SliderColors
              get() {
                  return defaultSliderColorsCached
                      ?: SliderColors(
                              thumbColor = fromToken(SliderTokens.HandleColor),
                              activeTrackColor = fromToken(SliderTokens.ActiveTrackColor),
                              activeTickColor = fromToken(SliderTokens.InactiveTrackColor),
                              inactiveTrackColor = fromToken(SliderTokens.InactiveTrackColor),
                              inactiveTickColor = fromToken(SliderTokens.ActiveTrackColor),
                              disabledThumbColor =
                                  fromToken(SliderTokens.DisabledHandleColor)
                                      .copy(alpha = SliderTokens.DisabledHandleOpacity)
                                      .compositeOver(surface),
                              disabledActiveTrackColor =
                                  fromToken(SliderTokens.DisabledActiveTrackColor)
                                      .copy(alpha = SliderTokens.DisabledActiveTrackOpacity),
  - id: live-androidx-material3-material3-material3-slider-lines-1746-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1746
    endLine: 1780
    sha256: 171e4b386334c2758b724a3d623711f9381d7b66dc42dbb024bb9a1d882d1f03
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              disabledActiveTickColor =
                                  fromToken(SliderTokens.DisabledInactiveTrackColor)
                                      .copy(alpha = SliderTokens.DisabledInactiveTrackOpacity),
                              disabledInactiveTrackColor =
                                  fromToken(SliderTokens.DisabledInactiveTrackColor)
                                      .copy(alpha = SliderTokens.DisabledInactiveTrackOpacity),
                              disabledInactiveTickColor =
                                  fromToken(SliderTokens.DisabledActiveTrackColor)
                                      .copy(alpha = SliderTokens.DisabledActiveTrackOpacity),
                          )
                          .also { defaultSliderColorsCached = it }
              }

          /**
           * The Default thumb for [Slider] and [RangeSlider]
           *
           * @param interactionSource the [MutableInteractionSource] representing the stream of
           *   [Interaction]s for this thumb. You can create and pass in your own `remember`ed instance to
           *   observe
           * @param modifier the [Modifier] to be applied to the thumb.
           * @param colors [SliderColors] that will be used to resolve the colors used for this thumb in
           *   different states. See [SliderDefaults.colors].
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           * @param thumbSize the size of the thumb.
           */
          @Composable
          public fun Thumb(
              interactionSource: MutableInteractionSource,
              modifier: Modifier = Modifier,
              colors: SliderColors = colors(),
              enabled: Boolean = true,
              thumbSize: DpSize = ThumbSize,
          ): Unit =
  - id: live-androidx-material3-material3-material3-slider-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 176
    endLine: 210
    sha256: aadb90a1033ef9fccd4974c2fe5e3f4e30cff6fba4fc7f2688805a6d44da400b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param enabled controls the enabled state of this slider. When `false`, this component will not
       *   respond to user input, and it will appear visually disabled and disabled to accessibility
       *   services.
       * @param valueRange range of values that this slider can take. The passed [value] will be coerced
       *   to this range.
       * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
       *   of [valueRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
       *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
       *   continuously and allow any value from the range. Must not be negative.
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the slider value (use [onValueChange] instead), but rather to know when the user has
       *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
       *   called on every step.
       * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
       *   different states. See [SliderDefaults.colors].
       * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
       *   for this slider. You can create and pass in your own `remember`ed instance to observe
       *   [Interaction]s and customize the appearance / behavior of this slider in different states.
       */
      @Deprecated(
          message =
              "Use the Slider overload that accepts SliderState, onValueChange, and onValueChangeFinished instead.",
          replaceWith =
              ReplaceWith(
                  "Slider(state = rememberSliderState(value, steps, trackRange = valueRange), onValueChange = onValueChange, modifier = modifier, enabled = enabled, onValueChangeFinished = onValueChangeFinished, colors = colors, interactionSource = interactionSource)"
              ),
      )
      @Composable
      public fun Slider(
          value: Float,
          onValueChange: (Float) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
          @IntRange(from = 0) steps: Int = 0,
  - id: live-androidx-material3-material3-material3-slider-lines-1781-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1781
    endLine: 1815
    sha256: ccbef98ec455d735daa5c4395161f13f9a7406de9d11e150efced29ac4c6158c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              Thumb(
                  interactionSource = interactionSource,
                  modifier = modifier,
                  colors = colors,
                  enabled = enabled,
                  thumbSize = thumbSize,
                  isVertical = false,
              )

          /**
           * The Default thumb for [Slider], [VerticalSlider] and [RangeSlider]
           *
           * @param interactionSource the [MutableInteractionSource] representing the stream of
           *   [Interaction]s for this thumb. You can create and pass in your own `remember`ed instance to
           *   observe
           * @param isVertical whether the slider that this thumb is being used in is a [VerticalSlider].
           * @param modifier the [Modifier] to be applied to the thumb.
           * @param colors [SliderColors] that will be used to resolve the colors used for this thumb in
           *   different states. See [SliderDefaults.colors].
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           * @param thumbSize the size of the thumb.
           */
          @Composable
          public fun Thumb(
              interactionSource: MutableInteractionSource,
              isVertical: Boolean,
              modifier: Modifier = Modifier,
              colors: SliderColors = colors(),
              enabled: Boolean = true,
              thumbSize: DpSize = if (isVertical) VerticalThumbSize else ThumbSize,
          ): Unit =
              ThumbContent(
                  interactionSource = interactionSource,
  - id: live-androidx-material3-material3-material3-slider-lines-1816-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1816
    endLine: 1850
    sha256: 6659d2bc3175beda57bfb9fba40201eaeac78fae813bf1fc542b79f09d0bdf61
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  modifier = modifier,
                  colors = colors,
                  enabled = enabled,
                  thumbSize = thumbSize,
                  isVertical = isVertical,
              )

          /**
           * The Default track for [Slider] and [RangeSlider]
           *
           * @param sliderPositions [SliderPositions] which is used to obtain the current active track and
           *   the tick positions if the slider is discrete.
           * @param modifier the [Modifier] to be applied to the track.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           */
          @Suppress("DEPRECATION")
          @Composable
          @Deprecated("Use version that supports slider state")
          public fun Track(
              sliderPositions: SliderPositions,
              modifier: Modifier = Modifier,
              colors: SliderColors = colors(),
              enabled: Boolean = true,
          ) {
              val inactiveTrackColor = colors.trackColor(enabled, active = false)
              val activeTrackColor = colors.trackColor(enabled, active = true)
              val inactiveTickColor = colors.tickColor(enabled, active = false)
              val activeTickColor = colors.tickColor(enabled, active = true)
              Canvas(modifier.fillMaxWidth().height(TrackHeight)) {
                  val isRtl = layoutDirection == LayoutDirection.Rtl
                  val sliderLeft = Offset(0f, center.y)
  - id: live-androidx-material3-material3-material3-slider-lines-1851-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1851
    endLine: 1885
    sha256: bf649707996bd097f60bf23abd82d4e290f0a145024b3ceac419da7365039361
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  val sliderRight = Offset(size.width, center.y)
                  val sliderStart = if (isRtl) sliderRight else sliderLeft
                  val sliderEnd = if (isRtl) sliderLeft else sliderRight
                  val tickSize = TickSize.toPx()
                  val trackStrokeWidth = TrackHeight.toPx()
                  drawLine(inactiveTrackColor, sliderStart, sliderEnd, trackStrokeWidth, StrokeCap.Round)
                  val sliderValueEnd =
                      Offset(
                          sliderStart.x +
                              (sliderEnd.x - sliderStart.x) * sliderPositions.activeRange.endInclusive,
                          center.y,
                      )

                  val sliderValueStart =
                      Offset(
                          sliderStart.x +
                              (sliderEnd.x - sliderStart.x) * sliderPositions.activeRange.start,
                          center.y,
                      )

                  drawLine(
                      activeTrackColor,
                      sliderValueStart,
                      sliderValueEnd,
                      trackStrokeWidth,
                      StrokeCap.Round,
                  )
                  sliderPositions.tickFractions
                      .groupBy {
                          it > sliderPositions.activeRange.endInclusive ||
                              it < sliderPositions.activeRange.start
                      }
                      .forEach { (outsideFraction, list) ->
                          drawPoints(
                              list.fastMap { Offset(lerp(sliderStart, sliderEnd, it).x, center.y) },
  - id: live-androidx-material3-material3-material3-slider-lines-1886-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1886
    endLine: 1920
    sha256: 63b9680613cd045826943f5e079e5097b65fe0f46404c4d732032f1aa06823c8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              PointMode.Points,
                              (if (outsideFraction) inactiveTickColor else activeTickColor),
                              tickSize,
                              StrokeCap.Round,
                          )
                      }
              }
          }

          /**
           * The Default track for [Slider]
           *
           * @param sliderState [SliderState] which is used to obtain the current active track.
           * @param modifier the [Modifier] to be applied to the track.
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param drawStopIndicator lambda that will be called to draw the stop indicator at the end of
           *   the track.
           * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
           * @param thumbTrackGapSize size of the gap between the thumb and the track.
           * @param trackInsideCornerSize size of the corners towards the thumb when a gap is set.
           */
          @Composable
          public fun Track(
              sliderState: SliderState,
              modifier: Modifier = Modifier,
              enabled: Boolean = true,
              colors: SliderColors = colors(),
              drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
                  drawStopIndicator(
                      offset = it,
                      color = colors.trackColor(enabled, active = true),
  - id: live-androidx-material3-material3-material3-slider-lines-1921-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1921
    endLine: 1955
    sha256: c06b4572c650ace9a607f29a5687deebdbc25aee75f6ea98b9666c474b40879d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      size = TrackStopIndicatorSize,
                  )
              },
              drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
                  drawStopIndicator(offset = offset, color = color, size = TickSize)
              },
              thumbTrackGapSize: Dp = ThumbTrackGapSize,
              trackInsideCornerSize: Dp = TrackInsideCornerSize,
          ) {
              TrackImpl(
                  sliderState = sliderState,
                  trackCornerSize = Dp.Unspecified,
                  modifier = modifier,
                  enabled = enabled,
                  colors = colors,
                  drawStopIndicator = drawStopIndicator,
                  drawTick = drawTick,
                  thumbTrackGapSize = thumbTrackGapSize,
                  trackInsideCornerSize = trackInsideCornerSize,
                  enableCornerShrinking = false,
                  isCentered = false,
              )
          }

          /**
           * The Default track for [Slider] and [VerticalSlider]
           *
           * This track has a different corner treatment where the corner size decreases as the thumb gets
           * closer.
           *
           * @param sliderState [SliderState] which is used to obtain the current active track.
           * @param trackCornerSize size of the external corners.
           * @param modifier the [Modifier] to be applied to the track.
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
  - id: live-androidx-material3-material3-material3-slider-lines-1956-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1956
    endLine: 1990
    sha256: d1229c8f9cdb17e40f59301d5a6cd8ede4f0ca90a76212cb109d4f6e6188d0d9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *   accessibility services.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param drawStopIndicator lambda that will be called to draw the stop indicator at the end of
           *   the track.
           * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
           * @param thumbTrackGapSize size of the gap between the thumb and the track.
           * @param trackInsideCornerSize size of the corners towards the thumb when a gap is set.
           */
          @Composable
          public fun Track(
              sliderState: SliderState,
              trackCornerSize: Dp,
              modifier: Modifier = Modifier,
              enabled: Boolean = true,
              colors: SliderColors = colors(),
              drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
                  drawStopIndicator(
                      offset = it,
                      color = colors.trackColor(enabled, active = true),
                      size = TrackStopIndicatorSize,
                  )
              },
              drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
                  drawStopIndicator(offset = offset, color = color, size = TickSize)
              },
              thumbTrackGapSize: Dp = ThumbTrackGapSize,
              trackInsideCornerSize: Dp = TrackInsideCornerSize,
          ) {
              TrackImpl(
                  sliderState = sliderState,
                  trackCornerSize = trackCornerSize,
                  modifier = modifier,
                  enabled = enabled,
                  colors = colors,
  - id: live-androidx-material3-material3-material3-slider-lines-1991-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 1991
    endLine: 2025
    sha256: c83dd4be56e553c3a4f1d439d80bb4f88e9f1b3c84466e6e492643d45710bf9d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  drawStopIndicator = drawStopIndicator,
                  drawTick = drawTick,
                  thumbTrackGapSize = thumbTrackGapSize,
                  trackInsideCornerSize = trackInsideCornerSize,
                  enableCornerShrinking = true,
                  isCentered = false,
              )
          }

          /**
           * The Default centered track for [Slider] and [VerticalSlider]
           *
           * This track starts from the center of the slider.
           *
           * @param sliderState [SliderState] which is used to obtain the current active track.
           * @param modifier the [Modifier] to be applied to the track.
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param drawStopIndicator lambda that will be called to draw the stop indicator at the end of
           *   the track.
           * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
           * @param thumbTrackGapSize size of the gap between the thumb and the track.
           * @param trackInsideCornerSize size of the corners towards the thumb when a gap is set.
           * @param trackCornerSize size of the external corners.
           */
          @Composable
          public fun CenteredTrack(
              sliderState: SliderState,
              modifier: Modifier = Modifier,
              enabled: Boolean = true,
              colors: SliderColors = colors(),
              drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
  - id: live-androidx-material3-material3-material3-slider-lines-2026-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2026
    endLine: 2060
    sha256: bd125161ba78ef08e8a2f03ac6ffe766da4c30765abd039a184b18e2b873f63e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  drawStopIndicator(
                      offset = it,
                      color = colors.trackColor(enabled, active = true),
                      size = TrackStopIndicatorSize,
                  )
              },
              drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
                  drawStopIndicator(offset = offset, color = color, size = TickSize)
              },
              thumbTrackGapSize: Dp = ThumbTrackGapSize,
              trackInsideCornerSize: Dp = TrackInsideCornerSize,
              trackCornerSize: Dp = Dp.Unspecified,
          ) {
              TrackImpl(
                  sliderState = sliderState,
                  trackCornerSize = trackCornerSize,
                  modifier = modifier,
                  enabled = enabled,
                  colors = colors,
                  drawStopIndicator = drawStopIndicator,
                  drawTick = drawTick,
                  thumbTrackGapSize = thumbTrackGapSize,
                  trackInsideCornerSize = trackInsideCornerSize,
                  enableCornerShrinking = true,
                  isCentered = true,
              )
          }

          @Composable
          private fun TrackImpl(
              sliderState: SliderState,
              trackCornerSize: Dp,
              modifier: Modifier,
              enabled: Boolean,
              colors: SliderColors,
  - id: live-androidx-material3-material3-material3-slider-lines-2061-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2061
    endLine: 2095
    sha256: b5337fce91a4db9be27617aa14ae3c3023889b3f0fc1e97f99a0786e53967eea
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              drawStopIndicator: (DrawScope.(Offset) -> Unit)?,
              drawTick: DrawScope.(Offset, Color) -> Unit,
              thumbTrackGapSize: Dp,
              trackInsideCornerSize: Dp,
              enableCornerShrinking: Boolean,
              isCentered: Boolean,
          ) {
              val orientation = sliderState.orientation
              val reverseVerticalDirection = sliderState.reverseVerticalDirection
              val inactiveTrackColor = colors.trackColor(enabled = enabled, active = false)
              val activeTrackColor = colors.trackColor(enabled = enabled, active = true)
              val inactiveTickColor = colors.tickColor(enabled = enabled, active = false)
              val activeTickColor = colors.tickColor(enabled = enabled, active = true)
              val isInsetFocusRing =
                  LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing
              val focusPadding =
                  if (isInsetFocusRing && sliderState.isFocused) insetFocusRingPadding else 0.dp
              Canvas(
                  if (orientation == Vertical) {
                          modifier.width(TrackHeight).fillMaxHeight().let {
                              if (reverseVerticalDirection) it.scale(1f, -1f) else it
                          }
                      } else {
                          modifier.fillMaxWidth().height(TrackHeight)
                      }
                      .then(
                          Modifier.layout { measurable, constraints ->
                              val placeable = measurable.measure(constraints)
                              val cornerSize =
                                  if (trackCornerSize == Dp.Unspecified) {
                                      if (orientation == Vertical) {
                                          placeable.width / 2
                                      } else {
                                          placeable.height / 2
                                      }
  - id: live-androidx-material3-material3-material3-slider-lines-2096-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2096
    endLine: 2130
    sha256: 1f7808931507c980c18a8ed867ea1e6eb5771cb892efa9f0f4dc2b1c58d88f85
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  } else {
                                      trackCornerSize.roundToPx()
                                  }
                              layout(
                                  width = placeable.width,
                                  height = placeable.height,
                                  alignmentLines = mapOf(CornerSizeAlignmentLine to cornerSize),
                              ) {
                                  placeable.place(0, 0)
                              }
                          }
                      )
              ) {
                  val cornerSize: Float =
                      if (trackCornerSize == Dp.Unspecified) {
                          if (orientation == Vertical) {
                              size.width / 2
                          } else {
                              size.height / 2
                          }
                      } else {
                          trackCornerSize.toPx()
                      }
                  val isThumbBeforeCenter = sliderState.coercedValueAsFraction < 0.5f
                  val isThumbAfterCenter = sliderState.coercedValueAsFraction > 0.5f
                  val startThumbWidth =
                      if (isCentered && !isThumbAfterCenter) {
                          sliderState.thumbWidth.toDp()
                      } else {
                          0.dp
                      }
                  val startThumbHeight =
                      if (isCentered && !isThumbAfterCenter) {
                          sliderState.thumbHeight.toDp()
                      } else {
  - id: live-androidx-material3-material3-material3-slider-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 211
    endLine: 245
    sha256: 91019fc7aeb5ec899270a93c0c08c23df3206c4b1ee84b42f89d0feb0c1b763c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          onValueChangeFinished: (() -> Unit)? = null,
          colors: SliderColors = SliderDefaults.colors(),
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
      ) {
          val state = remember(steps, valueRange) { SliderState(value, steps, valueRange) }
          state.value = value

          Slider(
              state = state,
              onValueChange = onValueChange,
              modifier = modifier,
              enabled = enabled,
              onValueChangeFinished = onValueChangeFinished,
              colors = colors,
              interactionSource = interactionSource,
              thumb = {
                  SliderDefaults.Thumb(
                      interactionSource = interactionSource,
                      colors = colors,
                      enabled = enabled,
                  )
              },
              track = { sliderState ->
                  SliderDefaults.Track(colors = colors, enabled = enabled, sliderState = sliderState)
              },
          )
      }

      /**
       * [Material Design slider](https://m3.material.io/components/sliders/overview)
       *
       * Sliders allow users to make selections from a range of values.
       *
       * Sliders reflect a range of values along a bar, from which users may select a single value. They
       * are ideal for adjusting settings such as volume, brightness, or applying image filters.
  - id: live-androidx-material3-material3-material3-slider-lines-2131-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2131
    endLine: 2165
    sha256: 8e6fb93aa5a5ce1b5c9547e24ac5eaf3387404961bb772f34f35538f5cf1ee3a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          0.dp
                      }
                  val endThumbWidth =
                      if (isCentered) {
                          if (!isThumbBeforeCenter) sliderState.thumbWidth.toDp() else 0.dp
                      } else {
                          sliderState.thumbWidth.toDp()
                      }
                  val endThumbHeight =
                      if (isCentered) {
                          if (!isThumbBeforeCenter) sliderState.thumbHeight.toDp() else 0.dp
                      } else {
                          sliderState.thumbHeight.toDp()
                      }
                  drawTrack(
                      tickFractions = sliderState.tickFractions,
                      activeRangeStart = 0f,
                      activeRangeEnd = sliderState.coercedValueAsFraction,
                      inactiveTrackColor = inactiveTrackColor,
                      activeTrackColor = activeTrackColor,
                      inactiveTickColor = inactiveTickColor,
                      activeTickColor = activeTickColor,
                      startThumbWidth = startThumbWidth,
                      startThumbHeight = startThumbHeight,
                      endThumbWidth = endThumbWidth,
                      endThumbHeight = endThumbHeight,
                      startThumbTrackGapSize = if (isCentered) thumbTrackGapSize + focusPadding else 0.dp,
                      endThumbTrackGapSize = thumbTrackGapSize + focusPadding,
                      trackInsideCornerSize = trackInsideCornerSize,
                      trackCornerSize = cornerSize.toDp(),
                      drawStopIndicator = drawStopIndicator,
                      drawTick = drawTick,
                      isRangeSlider = false,
                      enableCornerShrinking = enableCornerShrinking,
                      orientation = orientation,
  - id: live-androidx-material3-material3-material3-slider-lines-2166-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2166
    endLine: 2200
    sha256: fddf7fdb36849b9000a6bd30590ffc1db4f3da4d5be9946ef281f0bd8e2ae32f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      isCentered = isCentered,
                  )
              }
          }

          /**
           * The Default track for [RangeSlider]
           *
           * @param rangeSliderState [RangeSliderState] which is used to obtain the current active track.
           * @param modifier the [Modifier] to be applied to the track.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           */
          @Deprecated(
              message =
                  "Use the overload that takes `drawStopIndicator`, `drawTick`, " +
                      "`thumbTrackGapSize` and `trackInsideCornerSize`, see `LegacyRangeSliderSample` " +
                      "on how to restore the previous behavior",
              replaceWith =
                  ReplaceWith(
                      "Track(rangeSliderState, modifier, colors, enabled, drawStopIndicator, " +
                          "drawTick, thumbTrackGapSize, trackInsideCornerSize)"
                  ),
              level = DeprecationLevel.HIDDEN,
          )
          @Composable
          public fun Track(
              rangeSliderState: RangeSliderState,
              modifier: Modifier = Modifier,
              colors: SliderColors = colors(),
              enabled: Boolean = true,
          ) {
  - id: live-androidx-material3-material3-material3-slider-lines-2201-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2201
    endLine: 2235
    sha256: 0b5cd9865bbe9b85bcd7ff650b95b9b06604b98563bfcc44576916b14cca77d6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              Track(
                  rangeSliderState,
                  modifier,
                  enabled,
                  colors,
                  thumbTrackGapSize = ThumbTrackGapSize,
                  trackInsideCornerSize = TrackInsideCornerSize,
              )
          }

          /**
           * The Default track for [RangeSlider]
           *
           * @param rangeSliderState [RangeSliderState] which is used to obtain the current active track.
           * @param modifier the [Modifier] to be applied to the track.
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param drawStopIndicator lambda that will be called to draw the stop indicator at the
           *   start/end of the track.
           * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
           * @param thumbTrackGapSize size of the gap between the thumbs and the track.
           * @param trackInsideCornerSize size of the corners towards the thumbs when a gap is set.
           */
          @Composable
          public fun Track(
              rangeSliderState: RangeSliderState,
              modifier: Modifier = Modifier,
              enabled: Boolean = true,
              colors: SliderColors = colors(),
              drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
                  drawStopIndicator(
                      offset = it,
  - id: live-androidx-material3-material3-material3-slider-lines-2236-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2236
    endLine: 2270
    sha256: 2ff759036cb08aedb89442bd320bbe9432e5716f4a9a87e429131e2fd67d4714
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      color = colors.trackColor(enabled, active = true),
                      size = TrackStopIndicatorSize,
                  )
              },
              drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
                  drawStopIndicator(offset = offset, color = color, size = TickSize)
              },
              thumbTrackGapSize: Dp = ThumbTrackGapSize,
              trackInsideCornerSize: Dp = TrackInsideCornerSize,
          ) {
              TrackImpl(
                  rangeSliderState = rangeSliderState,
                  trackCornerSize = Dp.Unspecified,
                  modifier = modifier,
                  enabled = enabled,
                  colors = colors,
                  drawStopIndicator = drawStopIndicator,
                  drawTick = drawTick,
                  thumbTrackGapSize = thumbTrackGapSize,
                  trackInsideCornerSize = trackInsideCornerSize,
              )
          }

          /**
           * The Default track for [RangeSlider]
           *
           * @param rangeSliderState [RangeSliderState] which is used to obtain the current active track.
           * @param trackCornerSize size of the external corners.
           * @param modifier the [Modifier] to be applied to the track.
           * @param enabled controls the enabled state of this slider. When `false`, this component will
           *   not respond to user input, and it will appear visually disabled and disabled to
           *   accessibility services.
           * @param colors [SliderColors] that will be used to resolve the colors used for this track in
           *   different states. See [SliderDefaults.colors].
           * @param drawStopIndicator lambda that will be called to draw the stop indicator at the
  - id: live-androidx-material3-material3-material3-slider-lines-2271-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2271
    endLine: 2305
    sha256: 4ad70b4805d0682d90ba554fb29e10f257b4f219fc05b2c9b80f47a578f7e40a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *   start/end of the track.
           * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
           * @param thumbTrackGapSize size of the gap between the thumbs and the track.
           * @param trackInsideCornerSize size of the corners towards the thumbs when a gap is set.
           */
          @Composable
          public fun Track(
              rangeSliderState: RangeSliderState,
              trackCornerSize: Dp,
              modifier: Modifier = Modifier,
              enabled: Boolean = true,
              colors: SliderColors = colors(),
              drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
                  drawStopIndicator(
                      offset = it,
                      color = colors.trackColor(enabled, active = true),
                      size = TrackStopIndicatorSize,
                  )
              },
              drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
                  drawStopIndicator(offset = offset, color = color, size = TickSize)
              },
              thumbTrackGapSize: Dp = ThumbTrackGapSize,
              trackInsideCornerSize: Dp = TrackInsideCornerSize,
          ) {
              TrackImpl(
                  rangeSliderState = rangeSliderState,
                  trackCornerSize = trackCornerSize,
                  modifier = modifier,
                  enabled = enabled,
                  colors = colors,
                  drawStopIndicator = drawStopIndicator,
                  drawTick = drawTick,
                  thumbTrackGapSize = thumbTrackGapSize,
                  trackInsideCornerSize = trackInsideCornerSize,
  - id: live-androidx-material3-material3-material3-slider-lines-2306-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2306
    endLine: 2340
    sha256: 9503169e5048607892ff00a13824a6c383d5c0c13493bc4157b5e95f6df2dc9b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              )
          }

          @Composable
          private fun TrackImpl(
              rangeSliderState: RangeSliderState,
              trackCornerSize: Dp,
              modifier: Modifier,
              enabled: Boolean,
              colors: SliderColors,
              drawStopIndicator: (DrawScope.(Offset) -> Unit)?,
              drawTick: DrawScope.(Offset, Color) -> Unit,
              thumbTrackGapSize: Dp,
              trackInsideCornerSize: Dp,
          ) {
              val inactiveTrackColor = colors.trackColor(enabled, active = false)
              val activeTrackColor = colors.trackColor(enabled, active = true)
              val inactiveTickColor = colors.tickColor(enabled, active = false)
              val activeTickColor = colors.tickColor(enabled, active = true)
              val isInsetFocusRing =
                  LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing
              val startFocusPadding =
                  if (isInsetFocusRing && rangeSliderState.isStartFocused) insetFocusRingPadding else 0.dp
              val endFocusPadding =
                  if (isInsetFocusRing && rangeSliderState.isEndFocused) insetFocusRingPadding else 0.dp
              Canvas(
                  modifier.fillMaxWidth().height(TrackHeight).layout { measurable, constraints ->
                      val placeable = measurable.measure(constraints)
                      val trackCornerSize = placeable.height / 2
                      layout(
                          width = placeable.width,
                          height = placeable.height,
                          alignmentLines = mapOf(CornerSizeAlignmentLine to trackCornerSize),
                      ) {
                          placeable.place(0, 0)
  - id: live-androidx-material3-material3-material3-slider-lines-2341-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2341
    endLine: 2375
    sha256: 89c14ff7ba554a939ca7a459992c0c60d2caea7394a6fe3f862a19bd7e62e2d8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      }
                  }
              ) {
                  val cornerSize: Float =
                      if (trackCornerSize == Dp.Unspecified) {
                          size.height / 2
                      } else {
                          trackCornerSize.toPx()
                      }
                  drawTrack(
                      tickFractions = rangeSliderState.tickFractions,
                      activeRangeStart = rangeSliderState.coercedStartValueAsFraction,
                      activeRangeEnd = rangeSliderState.coercedEndValueAsFraction,
                      inactiveTrackColor = inactiveTrackColor,
                      activeTrackColor = activeTrackColor,
                      inactiveTickColor = inactiveTickColor,
                      activeTickColor = activeTickColor,
                      startThumbWidth = rangeSliderState.startThumbWidth.toDp(),
                      startThumbHeight = rangeSliderState.startThumbHeight.toDp(),
                      endThumbWidth = rangeSliderState.endThumbWidth.toDp(),
                      endThumbHeight = rangeSliderState.endThumbHeight.toDp(),
                      startThumbTrackGapSize = thumbTrackGapSize + startFocusPadding,
                      endThumbTrackGapSize = thumbTrackGapSize + endFocusPadding,
                      trackInsideCornerSize = trackInsideCornerSize,
                      trackCornerSize = cornerSize.toDp(),
                      drawStopIndicator = drawStopIndicator,
                      drawTick = drawTick,
                      isRangeSlider = true,
                  )
              }
          }

          private fun DrawScope.drawTrack(
              tickFractions: FloatArray,
              activeRangeStart: Float,
  - id: live-androidx-material3-material3-material3-slider-lines-2376-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2376
    endLine: 2410
    sha256: 54ed2dd4793564fa521a71c7e26842f20aef3307d6dd0ed0486205dc69981175
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              activeRangeEnd: Float,
              inactiveTrackColor: Color,
              activeTrackColor: Color,
              inactiveTickColor: Color,
              activeTickColor: Color,
              startThumbWidth: Dp,
              startThumbHeight: Dp,
              endThumbWidth: Dp,
              endThumbHeight: Dp,
              startThumbTrackGapSize: Dp,
              endThumbTrackGapSize: Dp,
              trackInsideCornerSize: Dp,
              trackCornerSize: Dp,
              drawStopIndicator: (DrawScope.(Offset) -> Unit)?,
              drawTick: DrawScope.(Offset, Color) -> Unit,
              isRangeSlider: Boolean,
              enableCornerShrinking: Boolean = false,
              orientation: Orientation = Horizontal,
              isCentered: Boolean = false,
          ) {
              val isVertical = orientation == Vertical
              val isRtl = layoutDirection == LayoutDirection.Rtl
              val isRtlHorizontal = isRtl && !isVertical
              val cornerSize = trackCornerSize.toPx()
              val sliderStart = 0f
              val sliderEnd = if (isVertical) size.height else size.width

              val isStartOnFirstOrLastStep =
                  activeRangeStart == tickFractions.firstOrNull() ||
                      activeRangeStart == tickFractions.lastOrNull()
              val isEndOnFirstOrLastStep =
                  activeRangeEnd == tickFractions.firstOrNull() ||
                      activeRangeEnd == tickFractions.lastOrNull()
              val sliderValueEnd =
                  if (tickFractions.isNotEmpty() && !isEndOnFirstOrLastStep) {
  - id: live-androidx-material3-material3-material3-slider-lines-2411-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2411
    endLine: 2445
    sha256: 0800fa1a4086a1669033b5b8149393ada6013416a8266c8ee15335f39c6cce60
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                      sliderStart +
                          (sliderEnd - sliderStart - cornerSize * 2) * activeRangeEnd +
                          cornerSize
                  } else {
                      sliderStart + (sliderEnd - sliderStart) * activeRangeEnd
                  }
              val sliderValueStart =
                  if (tickFractions.isNotEmpty() && !isStartOnFirstOrLastStep) {
                      sliderStart +
                          (sliderEnd - sliderStart - cornerSize * 2) * activeRangeStart +
                          cornerSize
                  } else {
                      sliderStart + (sliderEnd - sliderStart) * activeRangeStart
                  }

              val insideCornerSize = trackInsideCornerSize.toPx()
              var startGap = 0f
              var endGap = 0f
              if (isVertical) {
                  if (startThumbTrackGapSize > 0.dp) {
                      startGap = startThumbHeight.toPx() / 2 + startThumbTrackGapSize.toPx()
                  }
                  if (endThumbTrackGapSize > 0.dp) {
                      endGap = endThumbHeight.toPx() / 2 + endThumbTrackGapSize.toPx()
                  }
              } else {
                  if (startThumbTrackGapSize > 0.dp) {
                      startGap = startThumbWidth.toPx() / 2 + startThumbTrackGapSize.toPx()
                  }
                  if (endThumbTrackGapSize > 0.dp) {
                      endGap = endThumbWidth.toPx() / 2 + endThumbTrackGapSize.toPx()
                  }
              }
              val centerAxis = if (isVertical) center.y else center.x
  - id: live-androidx-material3-material3-material3-slider-lines-2446-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2446
    endLine: 2480
    sha256: c5aa30ce02e65ae9f94fa0a69003ec8140d78c6ce14d0eb1d2e0184cfb33f3ac
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              // inactive track (centered or range slider)
              var rangeInactiveTrackThreshold = sliderStart + startGap
              if (!enableCornerShrinking || tickFractions.isNotEmpty()) {
                  rangeInactiveTrackThreshold += cornerSize
              }
              val adjustedSliderValueEnd =
                  if (isCentered) {
                      min(sliderValueEnd, centerAxis)
                  } else {
                      sliderValueStart
                  }
              if ((isCentered || isRangeSlider) && adjustedSliderValueEnd > rangeInactiveTrackThreshold) {
                  val startCornerRadius = if (isRtlHorizontal) insideCornerSize else cornerSize
                  val endCornerRadius = if (isRtlHorizontal) cornerSize else insideCornerSize
                  val start = sliderStart
                  val end = adjustedSliderValueEnd - startGap
                  val trackOffset =
                      if (isRtlHorizontal) {
                          Offset(size.width - end, 0f)
                      } else {
                          Offset(0f, 0f)
                      }
                  val trackSize =
                      if (isVertical) {
                          Size(size.width, end - start)
                      } else {
                          Size(end - start, size.height)
                      }
                  drawTrackPath(
                      orientation,
                      trackOffset,
                      trackSize,
                      inactiveTrackColor,
                      startCornerRadius,
                      endCornerRadius,
  - id: live-androidx-material3-material3-material3-slider-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 246
    endLine: 280
    sha256: 42b25394bab460d433419e0d4e00c5038f75cba8e950546bc3e3972855240901
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * ![Sliders
       * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flqe2zb2b-1.png?alt=media)
       *
       * Use continuous sliders to allow users to make meaningful selections that don’t require a specific
       * value:
       *
       * @sample androidx.compose.material3.samples.SliderSample
       *
       * You can allow the user to choose only between predefined set of values by specifying the amount
       * of steps between min and max values:
       *
       * @sample androidx.compose.material3.samples.StepsSliderSample
       *
       * Slider using a custom thumb:
       *
       * @sample androidx.compose.material3.samples.SliderWithCustomThumbSample
       *
       * Slider using custom track and thumb:
       *
       * @sample androidx.compose.material3.samples.SliderWithCustomTrackAndThumbSample
       *
       * Slider using track icons:
       *
       * @sample androidx.compose.material3.samples.SliderWithTrackIconsSample
       *
       * Continuous Slider with a centered track:
       *
       * @sample androidx.compose.material3.samples.CenteredSliderSample
       * @param state [SliderState] which contains the slider's current value.
       * @param onValueChange callback in which value should be updated from the [state] (e.g.
       *   `state.value = it`)
       * @param modifier the [Modifier] to be applied to this slider
       * @param enabled controls the enabled state of this slider. When `false`, this component will not
       *   respond to user input, and it will appear visually disabled and disabled to accessibility
  - id: live-androidx-material3-material3-material3-slider-lines-2481-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2481
    endLine: 2515
    sha256: c8f88f4f571f600cece209d0095c966adac1e00b7aeb35652a30036cb13d79c9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  )
                  val stopIndicatorOffset =
                      if (isVertical) {
                          Offset(center.x, start + cornerSize)
                      } else if (isRtl) {
                          Offset(size.width - start - cornerSize, center.y)
                      } else {
                          Offset(start + cornerSize, center.y)
                      }
                  drawStopIndicator?.invoke(this, stopIndicatorOffset)
              }
              // inactive track
              var inactiveTrackThreshold = sliderEnd - endGap
              if (!enableCornerShrinking || tickFractions.isNotEmpty()) {
                  inactiveTrackThreshold -= cornerSize
              }
              val adjustedSliderValueStart =
                  if (isCentered) {
                      max(sliderValueEnd, centerAxis)
                  } else {
                      sliderValueEnd
                  }
              if (adjustedSliderValueStart < inactiveTrackThreshold) {
                  val startCornerRadius = if (isRtlHorizontal) cornerSize else insideCornerSize
                  val endCornerRadius = if (isRtlHorizontal) insideCornerSize else cornerSize
                  val start = adjustedSliderValueStart + endGap
                  val end = sliderEnd
                  val inactiveTrackWidth = end - start
                  val trackOffset =
                      if (isVertical) {
                          Offset(0f, start)
                      } else if (isRtl) {
                          Offset(0f, 0f)
                      } else {
                          Offset(start, 0f)
  - id: live-androidx-material3-material3-material3-slider-lines-2516-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2516
    endLine: 2550
    sha256: 97f96fdaffa0c298d7041eaa103bd046ef80066d18dec4fe4d8d25f40a7eac99
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      }
                  val size =
                      if (isVertical) {
                          Size(size.width, inactiveTrackWidth)
                      } else if (isRtl && !isRangeSlider) {
                          Size(size.width - start, size.height)
                      } else {
                          Size(inactiveTrackWidth, size.height)
                      }
                  drawTrackPath(
                      orientation,
                      trackOffset,
                      size,
                      inactiveTrackColor,
                      startCornerRadius,
                      endCornerRadius,
                  )
                  val stopIndicatorOffset =
                      if (isVertical) {
                          Offset(center.x, end - cornerSize)
                      } else if (isRtl) {
                          Offset(cornerSize, center.y)
                      } else {
                          Offset(end - cornerSize, center.y)
                      }
                  drawStopIndicator?.invoke(this, stopIndicatorOffset)
              }
              // active track
              val activeTrackStart =
                  if (isCentered) {
                      adjustedSliderValueEnd + if (adjustedSliderValueEnd < centerAxis) startGap else 0f
                  } else if (isRangeSlider) {
                      sliderValueStart + startGap
                  } else {
                      0f
  - id: live-androidx-material3-material3-material3-slider-lines-2551-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2551
    endLine: 2585
    sha256: f02dc379230bca4773290af032f3c9b491549b9531290627d3e532c310e02209
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }
              val activeTrackEnd =
                  if (isCentered) {
                      adjustedSliderValueStart - if (adjustedSliderValueStart > centerAxis) endGap else 0f
                  } else {
                      sliderValueEnd - endGap
                  }
              val startCornerRadius =
                  if (isRtlHorizontal || isCentered || isRangeSlider) insideCornerSize else cornerSize
              val endCornerRadius =
                  if (isRtlHorizontal && !isCentered && !isRangeSlider) cornerSize else insideCornerSize
              val activeTrackWidth =
                  if (isRtlHorizontal && !isCentered && !isRangeSlider) activeTrackEnd
                  else activeTrackEnd - activeTrackStart

              val activeTrackThreshold =
                  if (!enableCornerShrinking || tickFractions.isNotEmpty()) startCornerRadius else 0f
              if (activeTrackWidth > activeTrackThreshold) {
                  val trackOffset =
                      if (isVertical) {
                          Offset(0f, activeTrackStart)
                      } else if (isRtl) {
                          Offset(size.width - activeTrackEnd, 0f)
                      } else {
                          Offset(activeTrackStart, 0f)
                      }

                  val size =
                      if (isVertical) {
                          Size(size.width, activeTrackWidth)
                      } else if (isRtl && !isCentered && !isRangeSlider) {
                          Size(activeTrackEnd, size.height)
                      } else {
                          Size(activeTrackWidth, size.height)
                      }
  - id: live-androidx-material3-material3-material3-slider-lines-2586-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2586
    endLine: 2620
    sha256: 527fbb25df6061869731b682f8d7a37244930006b50a5dc9923705d53fd21779
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  drawTrackPath(
                      orientation,
                      trackOffset,
                      size,
                      activeTrackColor,
                      startCornerRadius,
                      endCornerRadius,
                  )
              }

              val start = sliderStart + cornerSize
              val end = sliderEnd - cornerSize
              val activeTrack = activeTrackStart..activeTrackEnd
              val tickCenterGap =
                  if (isCentered) {
                      val gap = if (sliderValueEnd > centerAxis) startGap else endGap
                      centerAxis - gap..centerAxis + gap
                  } else {
                      0f..0f
                  }
              val tickStartGap = sliderValueStart - startGap..sliderValueStart + startGap
              val tickEndGap =
                  if (isCentered) {
                      val gap = if (sliderValueEnd > centerAxis) endGap else startGap
                      sliderValueEnd - gap..sliderValueEnd + gap
                  } else {
                      sliderValueEnd - endGap..sliderValueEnd + endGap
                  }
              tickFractions.forEachIndexed { index, tick ->
                  // skip ticks that fall on the stop indicator
                  if (drawStopIndicator != null) {
                      val isStopIndicatorAtStart = (isCentered || isRangeSlider) && index == 0
                      if (isStopIndicatorAtStart || index == tickFractions.size - 1) {
                          return@forEachIndexed
                      }
  - id: live-androidx-material3-material3-material3-slider-lines-2621-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2621
    endLine: 2655
    sha256: 33826474b7558198fa1bdaadb64437c1c378eff73ff2074a97f9cacceb96db3b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }

                  val centerTick = lerp(start, end, tick)
                  // skip ticks that fall on a gap
                  if (
                      (isCentered && centerTick in tickCenterGap) ||
                          (isRangeSlider && centerTick in tickStartGap) ||
                          centerTick in tickEndGap
                  ) {
                      return@forEachIndexed
                  }
                  val offset =
                      if (isVertical) {
                          Offset(center.x, centerTick)
                      } else if (isRtl) {
                          Offset(size.width - centerTick, center.y)
                      } else {
                          Offset(centerTick, center.y)
                      }
                  drawTick(
                      this,
                      offset,
                      if (centerTick in activeTrack) activeTickColor else inactiveTickColor,
                  )
              }
          }

          private fun DrawScope.drawTrackPath(
              orientation: Orientation,
              offset: Offset,
              size: Size,
              color: Color,
              startCornerRadius: Float,
              endCornerRadius: Float,
          ) {
  - id: live-androidx-material3-material3-material3-slider-lines-2656-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2656
    endLine: 2690
    sha256: 794c58380ae8aaf883a4f053a75a0decc1ecd329f1a18145cd35274d0bb6686d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              val startCorner = CornerRadius(startCornerRadius, startCornerRadius)
              val endCorner = CornerRadius(endCornerRadius, endCornerRadius)
              val track =
                  if (orientation == Vertical) {
                      RoundRect(
                          rect = Rect(offset, size = Size(size.width, size.height)),
                          topLeft = startCorner,
                          topRight = startCorner,
                          bottomRight = endCorner,
                          bottomLeft = endCorner,
                      )
                  } else {
                      RoundRect(
                          rect = Rect(offset, size = Size(size.width, size.height)),
                          topLeft = startCorner,
                          topRight = endCorner,
                          bottomRight = endCorner,
                          bottomLeft = startCorner,
                      )
                  }
              trackPath.addRoundRect(track)
              drawPath(trackPath, color)
              trackPath.rewind()
          }

          /**
           * The Default stop indicator.
           *
           * @param offset the coordinate where the indicator is to be drawn.
           * @param size the size of the indicator.
           * @param color the color of the indicator.
           */
          public fun DrawScope.drawStopIndicator(offset: Offset, size: Dp, color: Color) {
              drawCircle(color = color, center = offset, radius = size.toPx() / 2f)
          }
  - id: live-androidx-material3-material3-material3-slider-lines-2691-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2691
    endLine: 2725
    sha256: c75870b9ff4e8516e3814303483753148496cfea6eb36ec4b303d6a55e6605f9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
      
          /** The default size for the stop indicator at the end of the track. */
          public val TrackStopIndicatorSize: Dp = SliderTokens.StopIndicatorSize

          /** The default size for the ticks if steps are greater than 0. */
          public val TickSize: Dp = SliderTokens.StopIndicatorSize

          private val trackPath = Path()
      }

      @Composable
      private fun ThumbContent(
          interactionSource: MutableInteractionSource,
          modifier: Modifier,
          colors: SliderColors,
          enabled: Boolean,
          thumbSize: DpSize,
          isVertical: Boolean,
      ) {
          val interactions = remember { mutableStateListOf<Interaction>() }
          LaunchedEffect(interactionSource) {
              interactionSource.interactions.collect { interaction ->
                  when (interaction) {
                      is FocusInteraction.Focus -> interactions.add(interaction)
                      is FocusInteraction.Unfocus -> interactions.remove(interaction.focus)
                      is PressInteraction.Press -> interactions.add(interaction)
                      is PressInteraction.Release -> interactions.remove(interaction.press)
                      is PressInteraction.Cancel -> interactions.remove(interaction.press)
                      is DragInteraction.Start -> interactions.add(interaction)
                      is DragInteraction.Stop -> interactions.remove(interaction.start)
                      is DragInteraction.Cancel -> interactions.remove(interaction.start)
                  }
              }
          }
  - id: live-androidx-material3-material3-material3-slider-lines-2726-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2726
    endLine: 2760
    sha256: 06ed7c0cda776c5586cb6e68cb40dcea2f7e268dd2543733075b6b6d37642350
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val size =
              if (interactions.isNotEmpty()) {
                  if (isVertical) {
                      thumbSize.copy(height = thumbSize.height / 2)
                  } else {
                      thumbSize.copy(width = thumbSize.width / 2)
                  }
              } else {
                  thumbSize
              }
          Box(
              modifier
                  .size(thumbSize)
                  .hoverable(interactionSource = interactionSource)
                  .pointerHoverIcon(icon = PointerIcon.Hand),
              contentAlignment = Alignment.Center,
          ) {
              Spacer(
                  Modifier.size(size)
                      .background(colors.thumbColor(enabled), SliderTokens.HandleShape.value)
              )
          }
      }

      private fun snapValueToTick(
          current: Float,
          tickFractions: FloatArray,
          minPx: Float,
          maxPx: Float,
      ): Float {
          if (tickFractions.isEmpty()) return current
          val totalSteps = tickFractions.size - 1
          var closestValue = current
          var minDistance = Float.POSITIVE_INFINITY
          for (i in tickFractions.indices) {
  - id: live-androidx-material3-material3-material3-slider-lines-2761-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2761
    endLine: 2795
    sha256: 6936787f412a2ed17ac8ce3897ec06923208304a25bf5831e39a286895fe4809
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              val tickValue =
                  (minPx.toDouble() + (maxPx.toDouble() - minPx.toDouble()) * i / totalSteps).toFloat()
              val distance = abs(tickValue - current)
              if (distance < minDistance) {
                  minDistance = distance
                  closestValue = tickValue
              }
          }
          return closestValue
      }

      private suspend fun AwaitPointerEventScope.awaitSlop(
          id: PointerId,
          type: PointerType,
      ): Pair<PointerInputChange, Float>? {
          var initialDelta = 0f
          val postPointerSlop = { pointerInput: PointerInputChange, offset: Float ->
              pointerInput.consume()
              initialDelta = offset
          }
          val afterSlopResult = awaitHorizontalPointerSlopOrCancellation(id, type, postPointerSlop)
          return if (afterSlopResult != null) afterSlopResult to initialDelta else null
      }

      private fun stepsToTickFractions(steps: Int): FloatArray {
          return if (steps == 0) floatArrayOf() else FloatArray(steps + 2) { it.toFloat() / (steps + 1) }
      }

      // Scale x1 from a1..b1 range to a2..b2 range
      private fun scale(a1: Float, b1: Float, x1: Float, a2: Float, b2: Float) =
          lerp(a2, b2, calcFraction(a1, b1, x1))

      // Calculate the 0..1 fraction that `pos` value represents between `a` and `b`
      private fun calcFraction(a: Float, b: Float, pos: Float) =
          (if (b - a == 0f) 0f else (pos - a) / (b - a)).coerceIn(0f, 1f)
  - id: live-androidx-material3-material3-material3-slider-lines-2796-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2796
    endLine: 2830
    sha256: 65b2a9c1c84b08dbc187321b8840f8dd746477c192ffb4f57baae14dcad4831f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      private fun Modifier.sliderSemantics(
          state: SliderState,
          enabled: Boolean,
          onValueChange: (Float) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
      ): Modifier {
          return semantics {
                  if (!enabled) disabled()
                  if (state.trackRange.start < 0f) {
                      stateDescription = state.value.formatForSemantics()
                  }
                  setProgress(
                      action = { targetValue ->
                          var newValue =
                              targetValue.coerceIn(state.trackRange.start, state.trackRange.endInclusive)
                          val originalVal = newValue
                          val resolvedValue =
                              if (state.steps > 0) {
                                  var distance: Float = newValue
                                  for (i in 0..state.steps + 1) {
                                      val stepValue =
                                          lerp(
                                              state.trackRange.start,
                                              state.trackRange.endInclusive,
                                              i.toFloat() / (state.steps + 1),
                                          )
                                      if (abs(stepValue - originalVal) <= distance) {
                                          distance = abs(stepValue - originalVal)
                                          newValue = stepValue
                                      }
                                  }
                                  newValue
                              } else {
                                  newValue
  - id: live-androidx-material3-material3-material3-slider-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 281
    endLine: 315
    sha256: 5a1244c29572dc250ab143a9a4a373a3c94d00c9c156f02f634e96769aac014d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   services.
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the slider value (use [onValueChange] instead), but rather to know when the user has
       *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
       *   called on every step.
       * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
       *   different states. See [SliderDefaults.colors].
       * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
       *   for this slider. You can create and pass in your own `remember`ed instance to observe
       *   [Interaction]s and customize the appearance / behavior of this slider in different states.
       * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       */
      @Composable
      public fun Slider(
          state: SliderState,
          onValueChange: (Float) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          onValueChangeFinished: (() -> Unit)? = null,
          colors: SliderColors = SliderDefaults.colors(),
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          thumb: @Composable (SliderState) -> Unit = { _ ->
              SliderDefaults.Thumb(
                  interactionSource = interactionSource,
                  colors = colors,
                  enabled = enabled,
              )
          },
          track: @Composable (SliderState) -> Unit = { sliderState ->
              SliderDefaults.Track(colors = colors, enabled = enabled, sliderState = sliderState)
          },
      ) {
  - id: live-androidx-material3-material3-material3-slider-lines-2831-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2831
    endLine: 2865
    sha256: d3c16a2ba0fe2c7e9dc0d378ed2cbeff1c6e86b76f68dd83ae25fabd51e10bbb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              }

                          // This is to keep it consistent with AbsSeekbar.java: return false if no
                          // change from current.
                          if (resolvedValue == state.value) {
                              false
                          } else {
                              onValueChange(resolvedValue)
                              onValueChangeFinished?.invoke()
                              true
                          }
                      }
                  )
                  progressBarRangeInfo =
                      ProgressBarRangeInfo(
                          state.value.coerceIn(state.trackRange.start, state.trackRange.endInclusive),
                          state.trackRange.start..state.trackRange.endInclusive,
                          state.steps,
                      )
              }
              .then(
                  if (state.orientation == Vertical) {
                      IncreaseVerticalSemanticsBounds
                  } else {
                      IncreaseHorizontalSemanticsBounds
                  }
              )
      }

      private fun Modifier.rangeSliderStartThumbSemantics(
          state: RangeSliderState,
          enabled: Boolean,
          onValueChange: (SliderRange) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
      ): Modifier {
  - id: live-androidx-material3-material3-material3-slider-lines-2866-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2866
    endLine: 2900
    sha256: ea6b0aa3edf5d9188513f79c30d483153f99b2d329215cab0d901fdeec3a99eb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          return semantics {
                  val trackRange = state.trackRange.start..state.endValue
                  if (!enabled) disabled()
                  if (state.trackRange.start < 0f) {
                      stateDescription = state.startValue.formatForSemantics()
                  }
                  setProgress(
                      action = { targetValue ->
                          val currentTrackRange = state.trackRange.start..state.endValue
                          var newValue =
                              targetValue.coerceIn(
                                  currentTrackRange.start,
                                  currentTrackRange.endInclusive,
                              )
                          val originalVal = newValue
                          val resolvedValue =
                              if (state.startSteps > 0) {
                                  var distance: Float = newValue
                                  for (i in 0..state.startSteps + 1) {
                                      val stepValue =
                                          lerp(
                                              currentTrackRange.start,
                                              currentTrackRange.endInclusive,
                                              i.toFloat() / (state.startSteps + 1),
                                          )
                                      if (abs(stepValue - originalVal) <= distance) {
                                          distance = abs(stepValue - originalVal)
                                          newValue = stepValue
                                      }
                                  }
                                  newValue
                              } else {
                                  newValue
                              }
  - id: live-androidx-material3-material3-material3-slider-lines-2901-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2901
    endLine: 2935
    sha256: a18fa8e77b39308f3c9753201c3a73b82677088d1025e04ae4db0bef6b5c81ae
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          // This is to keep it consistent with AbsSeekbar.java: return false if no
                          // change from current.
                          if (resolvedValue == state.startValue) {
                              false
                          } else {
                              val resolvedRange = SliderRange(resolvedValue, state.endValue)
                              val activeRange = SliderRange(state.startValue, state.endValue)
                              if (resolvedRange != activeRange) {
                                  onValueChange(resolvedRange)
                              }
                              onValueChangeFinished?.invoke()
                              true
                          }
                      }
                  )
                  progressBarRangeInfo =
                      ProgressBarRangeInfo(
                          state.startValue.coerceIn(trackRange.start, trackRange.endInclusive),
                          trackRange,
                          state.startSteps,
                      )
              }
              .then(IncreaseHorizontalSemanticsBounds)
      }

      private fun Modifier.rangeSliderEndThumbSemantics(
          state: RangeSliderState,
          enabled: Boolean,
          onValueChange: (SliderRange) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
      ): Modifier {
          return semantics {
                  val trackRange = state.startValue..state.trackRange.endInclusive
                  if (!enabled) disabled()
                  if (state.trackRange.start < 0f) {
  - id: live-androidx-material3-material3-material3-slider-lines-2936-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2936
    endLine: 2970
    sha256: 2ca1fb76f629788e9d2a48ba03ec3dc33d339b075fc8dd15b62106c7446b52af
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      stateDescription = state.endValue.formatForSemantics()
                  }
                  setProgress(
                      action = { targetValue ->
                          val currentTrackRange = state.startValue..state.trackRange.endInclusive
                          var newValue =
                              targetValue.coerceIn(
                                  currentTrackRange.start,
                                  currentTrackRange.endInclusive,
                              )
                          val originalVal = newValue
                          val resolvedValue =
                              if (state.endSteps > 0) {
                                  var distance: Float = newValue
                                  for (i in 0..state.endSteps + 1) {
                                      val stepValue =
                                          lerp(
                                              currentTrackRange.start,
                                              currentTrackRange.endInclusive,
                                              i.toFloat() / (state.endSteps + 1),
                                          )
                                      if (abs(stepValue - originalVal) <= distance) {
                                          distance = abs(stepValue - originalVal)
                                          newValue = stepValue
                                      }
                                  }
                                  newValue
                              } else {
                                  newValue
                              }

                          // This is to keep it consistent with AbsSeekbar.java: return false if no
                          // change from current.
                          if (resolvedValue == state.endValue) {
                              false
  - id: live-androidx-material3-material3-material3-slider-lines-2971-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 2971
    endLine: 3005
    sha256: c655ed67783e2115df698b2e4ee6e8063ccc3d1e7e1ecf642cd71dc0edb8dc34
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          } else {
                              val resolvedRange = SliderRange(state.startValue, resolvedValue)
                              val activeRange = SliderRange(state.startValue, state.endValue)
                              if (resolvedRange != activeRange) {
                                  onValueChange(resolvedRange)
                              }
                              onValueChangeFinished?.invoke()
                              true
                          }
                      }
                  )
                  progressBarRangeInfo =
                      ProgressBarRangeInfo(
                          state.endValue.coerceIn(trackRange.start, trackRange.endInclusive),
                          trackRange,
                          state.endSteps,
                      )
              }
              .then(IncreaseHorizontalSemanticsBounds)
      }

      private fun Float.formatForSemantics() = "${(this * 100).roundToInt() / 100f}"

      @Composable
      private fun Modifier.sliderTapModifier(
          state: SliderState,
          interactionSource: MutableInteractionSource,
          enabled: Boolean,
          onValueChange: (Float) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
      ): Modifier {
          if (!enabled) return this
          val currentOnValueChange = rememberUpdatedState(onValueChange)
          val currentOnValueChangeFinished = rememberUpdatedState(onValueChangeFinished)
          return this.pointerInput(state, interactionSource) {
  - id: live-androidx-material3-material3-material3-slider-lines-3006-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3006
    endLine: 3040
    sha256: 3e2ec11248635f2a37da8444fbfb531f2e18722fda645bcdba39e015be564318
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              coroutineScope {
                  detectTapGestures(
                      onPress = { offset ->
                          var press: PressInteraction.Press? = null
                          try {
                              press = PressInteraction.Press(offset)
                              interactionSource.tryEmit(press)
                              state.onPress(offset)
                              val success = tryAwaitRelease()
                              val release =
                                  if (success) {
                                      PressInteraction.Release(press)
                                  } else {
                                      PressInteraction.Cancel(press)
                                  }
                              // Emit the release or cancel interaction
                              interactionSource.tryEmit(release)
                              press = null
                          } finally {
                              press?.let { interactionSource.emit(PressInteraction.Cancel(it)) }
                          }
                      },
                      onTap = {
                          state.dispatchRawDeltaInternal(0f, currentOnValueChange.value)
                          if (!state.isDragging) {
                              currentOnValueChangeFinished.value?.invoke()
                          }
                      },
                  )
              }
          }
      }

      @Composable
      private fun Modifier.rangeSliderPressDragModifier(
  - id: live-androidx-material3-material3-material3-slider-lines-3041-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3041
    endLine: 3075
    sha256: 8166087d440056a9b4cccaf8f787308ce6b5c6c53b477c8e71e293cac448cc18
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          state: RangeSliderState,
          startThumbInteractionSource: MutableInteractionSource,
          endThumbInteractionSource: MutableInteractionSource,
          enabled: Boolean,
          onValueChange: (SliderRange) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
      ): Modifier {
          if (!enabled) return this
          val currentOnValueChange = rememberUpdatedState(onValueChange)
          val currentOnValueChangeFinished = rememberUpdatedState(onValueChangeFinished)
          return this.pointerInput(startThumbInteractionSource, endThumbInteractionSource, state) {
              val rangeSliderLogic =
                  RangeSliderLogic(
                      state,
                      startThumbInteractionSource,
                      endThumbInteractionSource,
                      currentOnValueChange,
                  )
              coroutineScope {
                  awaitEachGesture {
                      var activeDragInteraction: DragInteraction.Start? = null
                      var draggingStart = false
                      var press: PressInteraction.Press? = null

                      try {
                          val down = awaitFirstDown(requireUnconsumed = false)
                          state.updateMinMaxPx()

                          val posX =
                              if (state.isRtl) state.totalWidth - down.position.x else down.position.x
                          val compare = rangeSliderLogic.compareOffsets(posX)

                          draggingStart = if (compare != 0) compare < 0 else state.rawOffsetStart > posX

                          val interactionSource = rangeSliderLogic.activeInteraction(draggingStart)
  - id: live-androidx-material3-material3-material3-slider-lines-3076-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3076
    endLine: 3110
    sha256: 29fba1e01e0ed09e5bf685130e64ec141a614bf5a6a6f9e19d925a7cff884097
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          press = PressInteraction.Press(down.position)
                          press?.let { launch { interactionSource.emit(it) } }

                          var drag: PointerInputChange?
                          var overSlop = Offset.Zero
                          val pointerSlop = viewConfiguration.pointerSlop(down.type)

                          do {
                              drag = awaitPointerEvent().changes.firstOrNull()
                              if (drag != null) {
                                  overSlop += drag.positionChange()
                              }
                          } while (
                              drag != null &&
                                  drag.pressed &&
                                  overSlop.getDistanceSquared() < pointerSlop * pointerSlop
                          )

                          if (drag != null && abs(overSlop.x) > abs(overSlop.y)) {
                              // Consume the change that crossed the slop so that parent containers
                              // (e.g. a horizontalScroll) do not also pick up this gesture as a scroll.
                              drag.consume()

                              // The press is converted to a drag, so we cancel the press interaction
                              press?.let {
                                  launch { interactionSource.emit(PressInteraction.Cancel(it)) }
                              }

                              press = null

                              val shouldUpdateCapturedThumb =
                                  abs(state.rawOffsetEnd - posX) < pointerSlop &&
                                      abs(state.rawOffsetStart - posX) < pointerSlop
                              if (shouldUpdateCapturedThumb) {
                                  val dir = overSlop.x
  - id: live-androidx-material3-material3-material3-slider-lines-3111-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3111
    endLine: 3145
    sha256: 0c1f9152bfb7ed22a27f979d612ff9afd8fb4c3a4036490266f1b43e05315485
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  draggingStart = if (state.isRtl) dir >= 0f else dir < 0f
                              }

                              val dragInteractionSource =
                                  rangeSliderLogic.activeInteraction(draggingStart)
                              val interaction = DragInteraction.Start()
                              activeDragInteraction = interaction
                              launch { dragInteractionSource.emit(interaction) }

                              // Apply the slop from the initial drag detection
                              val initialOffset =
                                  posX - (if (draggingStart) state.rawOffsetStart else state.rawOffsetEnd)
                              val totalDragOffset =
                                  initialOffset + (if (state.isRtl) -overSlop.x else overSlop.x)
                              state.onDrag(draggingStart, totalDragOffset, currentOnValueChange.value)

                              // The main drag block now handles all subsequent movement.
                              state.isDragging = true
                              val success =
                                  horizontalDrag(down.id) { change ->
                                      val deltaX = change.positionChange().x
                                      state.onDrag(
                                          draggingStart,
                                          if (state.isRtl) -deltaX else deltaX,
                                          currentOnValueChange.value,
                                      )
                                      change.consume()
                                  }

                              state.isDragging = false

                              val finishInteraction =
                                  if (success) {
                                      DragInteraction.Stop(interaction)
                                  } else {
  - id: live-androidx-material3-material3-material3-slider-lines-3146-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3146
    endLine: 3180
    sha256: 5565e4ed45dd4a3c365c6f368a0efa05075bb5b69020512569ac7b8e0157330f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                      DragInteraction.Cancel(interaction)
                                  }
                              currentOnValueChangeFinished.value?.invoke()
                              launch { dragInteractionSource.emit(finishInteraction) }
                              activeDragInteraction = null
                          } else if (drag?.pressed == false) {
                              // The press is completed, so emit a release.
                              press?.let {
                                  launch { interactionSource.emit(PressInteraction.Release(it)) }
                              }

                              press = null

                              // Perform the tap action to update the slider value
                              val offset =
                                  posX - if (draggingStart) state.rawOffsetStart else state.rawOffsetEnd
                              state.onDrag(draggingStart, offset, currentOnValueChange.value)
                              currentOnValueChangeFinished.value?.invoke()
                          } else { // Gesture is not a horizontal drag and pointer is still down
                              // (e.g.,
                              // vertical scroll)
                              // Cancel the press to dismiss the ripple and allow scrolling
                              press?.let {
                                  launch { interactionSource.emit(PressInteraction.Cancel(it)) }
                              }
                              press = null
                          }
                      } finally {
                          if (state.isDragging) {
                              // If we were dragging, clean up the state
                              activeDragInteraction?.let {
                                  val interactionSource =
                                      rangeSliderLogic.activeInteraction(draggingStart)
                                  launch { interactionSource.emit(DragInteraction.Cancel(it)) }
                              }
  - id: live-androidx-material3-material3-material3-slider-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 316
    endLine: 350
    sha256: 86e33a19536ff050fd5c617c75034d516e0dba9c1a73f1d4751fdd35c5f05c41
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          require(state.steps >= 0) { "steps should be >= 0" }

          state.orientation = Horizontal
          state.reverseVerticalDirection = false

          SliderImpl(
              state = state,
              modifier = modifier,
              enabled = enabled,
              onValueChange = onValueChange,
              onValueChangeFinished = onValueChangeFinished,
              interactionSource = interactionSource,
              thumb = thumb,
              track = track,
          )
      }

      /**
       * [Material Design slider](https://m3.material.io/components/sliders/overview)
       *
       * Sliders allow users to make selections from a range of values.
       *
       * Sliders reflect a range of values along a bar, from which users may select a single value. They
       * are ideal for adjusting settings such as volume, brightness, or applying image filters.
       *
       * ![Sliders
       * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flqe2zb2b-1.png?alt=media)
       *
       * Slider using custom track and thumb:
       *
       * @sample androidx.compose.material3.samples.SliderWithCustomTrackAndThumbSample
       *
       * Continuous Slider with a centered track:
       *
       * @sample androidx.compose.material3.samples.CenteredSliderSample
  - id: live-androidx-material3-material3-material3-slider-lines-3181-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3181
    endLine: 3215
    sha256: 42f953134fd0dfbe1c1e49421cfccaf2f5e30b7fbcbed46a87d7ee2e2d6fa872
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              currentOnValueChangeFinished.value?.invoke()
                              state.isDragging = false
                          }

                          press?.let {
                              val interactionSource = rangeSliderLogic.activeInteraction(draggingStart)
                              launch { interactionSource.emit(PressInteraction.Cancel(it)) }
                          }
                      }
                  }
              }
          }
      }

      private class RangeSliderLogic(
          val state: RangeSliderState,
          val startThumbInteractionSource: MutableInteractionSource,
          val endThumbInteractionSource: MutableInteractionSource,
          val onValueChange: State<(SliderRange) -> Unit>,
      ) {
          fun activeInteraction(draggingStart: Boolean): MutableInteractionSource =
              if (draggingStart) startThumbInteractionSource else endThumbInteractionSource

          fun compareOffsets(eventX: Float): Int {
              val diffStart = abs(state.rawOffsetStart - eventX)
              val diffEnd = abs(state.rawOffsetEnd - eventX)
              return diffStart.compareTo(diffEnd)
          }

          fun captureThumb(
              draggingStart: Boolean,
              posX: Float,
              interaction: Interaction,
              scope: CoroutineScope,
          ) {
  - id: live-androidx-material3-material3-material3-slider-lines-3216-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3216
    endLine: 3250
    sha256: 2b9efd42b64b0b3e96bfd7002602ef14fadb83fe5ebfe58e00e49a34adcd4dae
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              state.onDrag(
                  draggingStart,
                  posX - if (draggingStart) state.rawOffsetStart else state.rawOffsetEnd,
                  onValueChange.value,
              )
              scope.launch { activeInteraction(draggingStart).emit(interaction) }
          }
      }

      /**
       * Represents the color used by a [Slider] in different states.
       *
       * @param thumbColor thumb color when enabled
       * @param activeTrackColor color of the track in the part that is "active", meaning that the thumb
       *   is ahead of it
       * @param activeTickColor colors to be used to draw tick marks on the active track, if `steps` is
       *   specified
       * @param inactiveTrackColor color of the track in the part that is "inactive", meaning that the
       *   thumb is before it
       * @param inactiveTickColor colors to be used to draw tick marks on the inactive track, if `steps`
       *   are specified on the Slider is specified
       * @param disabledThumbColor thumb colors when disabled
       * @param disabledActiveTrackColor color of the track in the "active" part when the Slider is
       *   disabled
       * @param disabledActiveTickColor colors to be used to draw tick marks on the active track when
       *   Slider is disabled and when `steps` are specified on it
       * @param disabledInactiveTrackColor color of the track in the "inactive" part when the Slider is
       *   disabled
       * @param disabledInactiveTickColor colors to be used to draw tick marks on the inactive part of the
       *   track when Slider is disabled and when `steps` are specified on it
       * @constructor create an instance with arbitrary colors. See [SliderDefaults.colors] for the
       *   default implementation that follows Material specifications.
       */
      @Immutable
      public class SliderColors(
  - id: live-androidx-material3-material3-material3-slider-lines-3251-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3251
    endLine: 3285
    sha256: bc15896efd5e83e5882c0ea614e1ebe9dace7e8acb4fdd5fbf0ceecfcff066d8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public val thumbColor: Color,
          public val activeTrackColor: Color,
          public val activeTickColor: Color,
          public val inactiveTrackColor: Color,
          public val inactiveTickColor: Color,
          public val disabledThumbColor: Color,
          public val disabledActiveTrackColor: Color,
          public val disabledActiveTickColor: Color,
          public val disabledInactiveTrackColor: Color,
          public val disabledInactiveTickColor: Color,
      ) {

          /**
           * Returns a copy of this SelectableChipColors, optionally overriding some of the values. This
           * uses the Color.Unspecified to mean “use the value from the source”
           */
          public fun copy(
              thumbColor: Color = this.thumbColor,
              activeTrackColor: Color = this.activeTrackColor,
              activeTickColor: Color = this.activeTickColor,
              inactiveTrackColor: Color = this.inactiveTrackColor,
              inactiveTickColor: Color = this.inactiveTickColor,
              disabledThumbColor: Color = this.disabledThumbColor,
              disabledActiveTrackColor: Color = this.disabledActiveTrackColor,
              disabledActiveTickColor: Color = this.disabledActiveTickColor,
              disabledInactiveTrackColor: Color = this.disabledInactiveTrackColor,
              disabledInactiveTickColor: Color = this.disabledInactiveTickColor,
          ): SliderColors =
              SliderColors(
                  thumbColor.takeOrElse { this.thumbColor },
                  activeTrackColor.takeOrElse { this.activeTrackColor },
                  activeTickColor.takeOrElse { this.activeTickColor },
                  inactiveTrackColor.takeOrElse { this.inactiveTrackColor },
                  inactiveTickColor.takeOrElse { this.inactiveTickColor },
                  disabledThumbColor.takeOrElse { this.disabledThumbColor },
  - id: live-androidx-material3-material3-material3-slider-lines-3286-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3286
    endLine: 3320
    sha256: 35cc3f2a321835fe95eca2fd5aa8d1ec30e1a1b74a385573d0407fa4a749c1ec
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  disabledActiveTrackColor.takeOrElse { this.disabledActiveTrackColor },
                  disabledActiveTickColor.takeOrElse { this.disabledActiveTickColor },
                  disabledInactiveTrackColor.takeOrElse { this.disabledInactiveTrackColor },
                  disabledInactiveTickColor.takeOrElse { this.disabledInactiveTickColor },
              )

          @Stable
          internal fun thumbColor(enabled: Boolean): Color =
              if (enabled) thumbColor else disabledThumbColor

          @Stable
          internal fun trackColor(enabled: Boolean, active: Boolean): Color =
              if (enabled) {
                  if (active) activeTrackColor else inactiveTrackColor
              } else {
                  if (active) disabledActiveTrackColor else disabledInactiveTrackColor
              }

          @Stable
          internal fun tickColor(enabled: Boolean, active: Boolean): Color =
              if (enabled) {
                  if (active) activeTickColor else inactiveTickColor
              } else {
                  if (active) disabledActiveTickColor else disabledInactiveTickColor
              }

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is SliderColors) return false

              if (thumbColor != other.thumbColor) return false
              if (activeTrackColor != other.activeTrackColor) return false
              if (activeTickColor != other.activeTickColor) return false
              if (inactiveTrackColor != other.inactiveTrackColor) return false
              if (inactiveTickColor != other.inactiveTickColor) return false
  - id: live-androidx-material3-material3-material3-slider-lines-3321-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3321
    endLine: 3355
    sha256: 20634d5e47d861b139b9e7c37952fa04577c8704c7ec1824f47a461b8748b6fd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              if (disabledThumbColor != other.disabledThumbColor) return false
              if (disabledActiveTrackColor != other.disabledActiveTrackColor) return false
              if (disabledActiveTickColor != other.disabledActiveTickColor) return false
              if (disabledInactiveTrackColor != other.disabledInactiveTrackColor) return false
              if (disabledInactiveTickColor != other.disabledInactiveTickColor) return false

              return true
          }

          override fun hashCode(): Int {
              var result = thumbColor.hashCode()
              result = 31 * result + activeTrackColor.hashCode()
              result = 31 * result + activeTickColor.hashCode()
              result = 31 * result + inactiveTrackColor.hashCode()
              result = 31 * result + inactiveTickColor.hashCode()
              result = 31 * result + disabledThumbColor.hashCode()
              result = 31 * result + disabledActiveTrackColor.hashCode()
              result = 31 * result + disabledActiveTickColor.hashCode()
              result = 31 * result + disabledInactiveTrackColor.hashCode()
              result = 31 * result + disabledInactiveTickColor.hashCode()
              return result
          }
      }

      // Internal to be referred to in tests
      internal val TrackHeight
          get() = SliderTokens.InactiveTrackHeight
      internal val ThumbWidth
          get() = SliderTokens.HandleWidth
      private val ThumbHeight
          get() = SliderTokens.HandleHeight
      private val ThumbSize
          get() = DpSize(ThumbWidth, ThumbHeight)
      private val VerticalThumbSize
          get() = DpSize(ThumbHeight, ThumbWidth)
  - id: live-androidx-material3-material3-material3-slider-lines-3356-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3356
    endLine: 3390
    sha256: ac2b52a4309f4822598fe5e7586509edd0c4dfaaeb9073bcea9729b7e202d9e8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private val ThumbTrackGapSize: Dp
          get() = SliderTokens.ActiveHandleLeadingSpace
      private val TrackInsideCornerSize: Dp
          get() = 2.dp

      private enum class SliderComponents {
          THUMB,
          TRACK,
      }

      private enum class RangeSliderComponents {
          ENDTHUMB,
          STARTTHUMB,
          TRACK,
      }

      /**
       * Class that holds information about [Slider]'s and [RangeSlider]'s active track and fractional
       * positions where the discrete ticks should be drawn on the track.
       */
      @Suppress("DEPRECATION")
      @Deprecated("Not necessary with the introduction of Slider state")
      @Stable
      public class SliderPositions(
          initialActiveRange: ClosedFloatingPointRange<Float> = 0f..1f,
          initialTickFractions: FloatArray = floatArrayOf(),
      ) {
          /**
           * [ClosedFloatingPointRange] that indicates the current active range for the start to thumb for
           * a [Slider] and start thumb to end thumb for a [RangeSlider].
           */
          public var activeRange: ClosedFloatingPointRange<Float> by mutableStateOf(initialActiveRange)
              internal set

          /**
  - id: live-androidx-material3-material3-material3-slider-lines-3391-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3391
    endLine: 3425
    sha256: 2eb12a92bff5b82a36d82c2a7c86b13674f91a16566484c4a81f2b8887c55712
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * The discrete points where a tick should be drawn on the track. Each value of tickFractions
           * should be within the range [0f, 1f]. If the track is continuous, then tickFractions will be
           * an empty [FloatArray].
           */
          public var tickFractions: FloatArray by mutableStateOf(initialTickFractions)
              internal set

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other !is SliderPositions) return false

              if (activeRange != other.activeRange) return false
              if (!tickFractions.contentEquals(other.tickFractions)) return false

              return true
          }

          override fun hashCode(): Int {
              var result = activeRange.hashCode()
              result = 31 * result + tickFractions.contentHashCode()
              return result
          }
      }

      /**
       * Class that holds information about [Slider]'s active range.
       *
       * @param value [Float] that indicates the initial position of the thumb. If outside of [trackRange]
       *   provided, value will be coerced to this range.
       * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
       *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
       *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
       *   continuously and allow any value from the range. Must not be negative.
       * @param trackRange range of values that Slider values can take. [value] will be coerced to this
       *   range.
  - id: live-androidx-material3-material3-material3-slider-lines-3426-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3426
    endLine: 3460
    sha256: ebbc350fc94370226cad48869caf2bd6b2119b4e472a4ab340a5ce5100075af1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       */
      @Stable
      public class SliderState
      @RememberInComposition
      public constructor(
          value: Float = 0f,
          @IntRange(from = 0) public val steps: Int = 0,
          public val trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
      ) : DraggableState {

          private var valueState by mutableFloatStateOf(value)

          /** [Float] that indicates the value that the thumb currently is in respect to the track. */
          public var value: Float
              set(newVal) {
                  valueState =
                      if (shouldAutoSnap) {
                          calculateSnappedValue(newVal)
                      } else {
                          newVal
                      }
              }
              get() = valueState

          private fun calculateSnappedValue(newVal: Float): Float {
              val coercedValue = newVal.coerceIn(trackRange.start, trackRange.endInclusive)
              return snapValueToTick(
                  coercedValue,
                  tickFractions,
                  trackRange.start,
                  trackRange.endInclusive,
              )
          }

          override suspend fun drag(
  - id: live-androidx-material3-material3-material3-slider-lines-3461-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3461
    endLine: 3495
    sha256: 35e9a2254864fe505b6462621f47c7b3b06ce73938779695de34f71ac000d2ae
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              dragPriority: MutatePriority,
              block: suspend DragScope.() -> Unit,
          ): Unit = coroutineScope {
              isDragging = true
              try {
                  scrollMutex.mutateWith(dragScope, dragPriority, block)
              } finally {
                  isDragging = false
              }
          }

          override fun dispatchRawDelta(delta: Float) {
              dispatchRawDeltaInternal(delta)
          }

          internal fun dispatchRawDeltaInternal(
              delta: Float,
              onValueChange: ((Float) -> Unit)? = null,
          ) {
              val maxPx: Float
              val minPx: Float
              if (orientation == Vertical) {
                  maxPx = max(totalHeight - thumbHeight / 2f, 0f)
                  minPx = min(thumbHeight / 2f, maxPx)
              } else {
                  maxPx = max(totalWidth - thumbWidth / 2f, 0f)
                  minPx = min(thumbWidth / 2f, maxPx)
              }
              rawOffset = (rawOffset + delta + pressOffset)
              pressOffset = 0f
              val offsetInTrack = rawOffset.coerceIn(minPx, maxPx)
              val scaledUserValue = calculateSnappedValue(scaleToUserValue(minPx, maxPx, offsetInTrack))
              if (scaledUserValue != this.value) {
                  if (onValueChange != null) {
                      onValueChange(scaledUserValue)
  - id: live-androidx-material3-material3-material3-slider-lines-3496-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3496
    endLine: 3530
    sha256: 64e735ea61bee9deea39ef25102844c9588635143b8067716810032181f72bc8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  } else {
                      this.value = scaledUserValue
                  }
              }
          }

          /**
           * Controls the auto-snapping mechanism for slider steps.
           *
           * When `true` (default), any updates to [value] will automatically snap to the nearest tick
           * fraction based on the number of [steps].
           *
           * Disabling auto-snapping (`false`) allows [value] to be set to any continuous value between
           * [trackRange] without snapping. This is particularly useful for programmatic animations,
           * smooth transitions, or custom drag gestures where discrete step snapping is temporarily or
           * permanently undesired.
           *
           * Since this is defined on the state, it can be dynamically toggled during gestures or
           * animations without triggering a full layout recomposition.
           */
          @get:JvmName("shouldAutoSnap") public var shouldAutoSnap: Boolean = true

          internal val tickFractions = stepsToTickFractions(steps)
          private var totalWidth by mutableIntStateOf(0)
          private var totalHeight by mutableIntStateOf(0)
          internal var orientation = Horizontal
          internal var reverseVerticalDirection = false
          internal var isRtl = false
          internal var isFocused by mutableStateOf(false)
          internal var thumbWidth by mutableIntStateOf(0)
          internal var thumbHeight by mutableIntStateOf(0)

          /**
           * The fraction of the track that the thumb currently occupies.
           *
  - id: live-androidx-material3-material3-material3-slider-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 351
    endLine: 385
    sha256: c25596c7bf833ff77f129155a0fc94d62cd81d4dc6af5ef2b435ec6aec0a7bb4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param state [SliderState] which contains the slider's current value.
       * @param modifier the [Modifier] to be applied to this slider
       * @param enabled controls the enabled state of this slider. When `false`, this component will not
       *   respond to user input, and it will appear visually disabled and disabled to accessibility
       *   services.
       * @param onValueChange callback in which value should be updated
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the slider value (use [onValueChange] instead), but rather to know when the user has
       *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
       *   called on every step.
       * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
       *   different states. See [SliderDefaults.colors].
       * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
       *   for this slider. You can create and pass in your own `remember`ed instance to observe
       *   [Interaction]s and customize the appearance / behavior of this slider in different states.
       * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       */
      @Deprecated(message = "Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun Slider(
          state: SliderState,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          onValueChange: ((Float) -> Unit)? = null,
          onValueChangeFinished: (() -> Unit)? = null,
          colors: SliderColors = SliderDefaults.colors(),
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          thumb: @Composable (SliderState) -> Unit = { _ ->
              SliderDefaults.Thumb(
                  interactionSource = interactionSource,
                  colors = colors,
                  enabled = enabled,
  - id: live-androidx-material3-material3-material3-slider-lines-3531-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3531
    endLine: 3565
    sha256: 4e177d2015e396ca3309b68ce2231856b81627e0f0a699486936f0c2baca9062
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * The value is coerced (clamped) to the bounds of [trackRange] before calculating its
           * fractional position (from `0f` to `1f`) on the track.
           */
          @get:FloatRange(from = 0.0, to = 1.0)
          public val coercedValueAsFraction: Float
              get() =
                  calcFraction(
                      trackRange.start,
                      trackRange.endInclusive,
                      value.coerceIn(trackRange.start, trackRange.endInclusive),
                  )

          /**
           * Indicates whether the slider is currently being dragged.
           *
           * This is set to `true` when a drag gesture starts (either via user touch interaction or
           * programmatically via `drag`) and set back to `false` when the gesture completes or is
           * cancelled.
           */
          public var isDragging: Boolean by mutableStateOf(false)
              internal set

          internal fun updateDimensions(newTotalWidth: Int, newTotalHeight: Int) {
              totalWidth = newTotalWidth
              totalHeight = newTotalHeight
          }

          internal fun onPress(pos: Offset) {
              val to =
                  if (orientation == Vertical) {
                      if (reverseVerticalDirection) totalHeight - pos.y else pos.y
                  } else {
                      if (isRtl) totalWidth - pos.x else pos.x
                  }
              pressOffset = to - rawOffset
  - id: live-androidx-material3-material3-material3-slider-lines-3566-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3566
    endLine: 3600
    sha256: 2ed9b5153f8bb38cbf50e7aef2c7f30fa326a65d297ac74a36733b1f7d835372
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }

          private var rawOffset by mutableFloatStateOf(scaleToOffset(0f, 0f, value))
          private var pressOffset by mutableFloatStateOf(0f)
          private val dragScope: DragScope =
              object : DragScope {
                  override fun dragBy(pixels: Float): Unit = dispatchRawDeltaInternal(pixels)
              }

          private val scrollMutex = MutatorMutex()

          private fun scaleToUserValue(minPx: Float, maxPx: Float, offset: Float) =
              scale(minPx, maxPx, offset, trackRange.start, trackRange.endInclusive)

          private fun scaleToOffset(minPx: Float, maxPx: Float, userValue: Float) =
              scale(trackRange.start, trackRange.endInclusive, userValue, minPx, maxPx)

          public companion object {
              /**
               * The default [Saver] implementation for [SliderState].
               *
               * @param steps if positive, specifies the amount of discrete allowable values between the
               *   endpoints of [trackRange].
               * @param trackRange range of values that Slider values can take. [value] will be coerced to
               *   this range.
               */
              public fun Saver(
                  steps: Int,
                  trackRange: ClosedFloatingPointRange<Float>,
              ): Saver<SliderState, *> =
                  listSaver(
                      save = { listOf(it.value) },
                      restore = {
                          SliderState(value = it[0] as Float, steps = steps, trackRange = trackRange)
                      },
  - id: live-androidx-material3-material3-material3-slider-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 36
    endLine: 70
    sha256: 8a758cb2cfb4060312ed1c27c0f7f9f2072d8b40c4c0ac0d903e826f031e4a1c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.foundation.gestures.rememberDraggableState
      import androidx.compose.foundation.hoverable
      import androidx.compose.foundation.indication
      import androidx.compose.foundation.interaction.DragInteraction
      import androidx.compose.foundation.interaction.FocusInteraction
      import androidx.compose.foundation.interaction.Interaction
      import androidx.compose.foundation.interaction.MutableInteractionSource
      import androidx.compose.foundation.interaction.PressInteraction
      import androidx.compose.foundation.interaction.collectIsFocusedAsState
      import androidx.compose.foundation.layout.Box
      import androidx.compose.foundation.layout.Spacer
      import androidx.compose.foundation.layout.fillMaxHeight
      import androidx.compose.foundation.layout.fillMaxWidth
      import androidx.compose.foundation.layout.height
      import androidx.compose.foundation.layout.padding
      import androidx.compose.foundation.layout.requiredSizeIn
      import androidx.compose.foundation.layout.size
      import androidx.compose.foundation.layout.width
      import androidx.compose.foundation.layout.wrapContentHeight
      import androidx.compose.foundation.layout.wrapContentWidth
      import androidx.compose.material3.RangeSliderState.Companion.Saver
      import androidx.compose.material3.SliderState.Companion.Saver
      import androidx.compose.material3.internal.IncreaseHorizontalSemanticsBounds
      import androidx.compose.material3.internal.IncreaseVerticalSemanticsBounds
      import androidx.compose.material3.internal.Strings
      import androidx.compose.material3.internal.awaitHorizontalPointerSlopOrCancellation
      import androidx.compose.material3.internal.getString
      import androidx.compose.material3.internal.pointerSlop
      import androidx.compose.material3.tokens.SliderTokens
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.LaunchedEffect
      import androidx.compose.runtime.Stable
      import androidx.compose.runtime.State
      import androidx.compose.runtime.annotation.RememberInComposition
  - id: live-androidx-material3-material3-material3-slider-lines-3601-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3601
    endLine: 3635
    sha256: 3f7869d883e969cb1444375eb2bcec3c60b5e3813a68ec06bf87313ca431c38f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  )
          }
      }

      /**
       * Creates a [SliderState] that is remembered across compositions.
       *
       * Changes to the provided initial values will **not** result in the state being recreated or
       * changed in any way if it has already been created.
       *
       * @param value [Float] that indicates the initial position of the thumb. If outside of [trackRange]
       *   provided, value will be coerced to this range.
       * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
       *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
       *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
       *   continuously and allow any value from the range. Must not be negative.
       * @param trackRange range of values that Slider values can take. [value] will be coerced to this
       *   range.
       */
      @Composable
      public fun rememberSliderState(
          value: Float = 0f,
          @IntRange(from = 0) steps: Int = 0,
          trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
      ): SliderState {
          return rememberSaveable(saver = SliderState.Saver(steps = steps, trackRange = trackRange)) {
              SliderState(value = value, steps = steps, trackRange = trackRange)
          }
      }

      /**
       * Class that holds information about [RangeSlider]'s active range.
       *
       * @param startValue [Float] that indicates the initial start value of the selected range (for the
       *   start thumb). This represents a specific position on the track and is coerced to the bounds of
  - id: live-androidx-material3-material3-material3-slider-lines-3636-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3636
    endLine: 3670
    sha256: 1aa76e6c82cc65d186016091cdefe7b0b12a518c933a62ed0a3abfb7ce2ddced
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   [trackRange].
       * @param endValue [Float] that indicates the initial end value of the selected range (for the end
       *   thumb). This represents a specific position on the track and is coerced to the bounds of
       *   [trackRange].
       * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
       *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
       *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
       *   continuously and allow any value from the range. Must not be negative.
       * @param trackRange the full range of values that the entire Range Slider track represents. This
       *   defines the absolute boundaries/constraints of the slider (from minimum to maximum), and the
       *   individual thumb values ([startValue] and [endValue]) are coerced to this range.
       */
      @Stable
      public class RangeSliderState
      @RememberInComposition
      public constructor(
          startValue: Float = 0f,
          endValue: Float = 1f,
          @IntRange(from = 0) public val steps: Int = 0,
          public val trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
      ) {

          private val coercedStart = startValue.coerceIn(trackRange)
          private val coercedEnd = endValue.coerceIn(trackRange)
          private var startValueState by mutableFloatStateOf(minOf(coercedStart, coercedEnd))
          private var endValueState by mutableFloatStateOf(maxOf(coercedStart, coercedEnd))

          /** [Float] that indicates the start of the selected range for the [RangeSlider]. */
          public var startValue: Float
              set(newVal) {
                  val coercedValue = newVal.coerceIn(trackRange.start, endValue)
                  val snappedValue =
                      snapValueToTick(
                          coercedValue,
                          tickFractions,
  - id: live-androidx-material3-material3-material3-slider-lines-3671-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3671
    endLine: 3705
    sha256: 65994f42e8930da5b6a797ca5460ed0662340fc8076a111587c0fdd9a7b79fa5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          trackRange.start,
                          trackRange.endInclusive,
                      )
                  startValueState = snappedValue
              }
              get() = startValueState

          /** [Float] that indicates the end of the selected range for the [RangeSlider]. */
          public var endValue: Float
              set(newVal) {
                  val coercedValue = newVal.coerceIn(startValue, trackRange.endInclusive)
                  val snappedValue =
                      snapValueToTick(
                          coercedValue,
                          tickFractions,
                          trackRange.start,
                          trackRange.endInclusive,
                      )
                  endValueState = snappedValue
              }
              get() = endValueState

          internal val tickFractions = stepsToTickFractions(steps)

          internal var startThumbWidth by mutableFloatStateOf(0f)
          internal var startThumbHeight by mutableFloatStateOf(0f)
          internal var endThumbWidth by mutableFloatStateOf(0f)
          internal var endThumbHeight by mutableFloatStateOf(0f)
          internal var totalWidth by mutableIntStateOf(0)
          internal var rawOffsetStart by mutableFloatStateOf(0f)
          internal var rawOffsetEnd by mutableFloatStateOf(0f)
          internal var isDragging by mutableStateOf(false)

          internal var isRtl by mutableStateOf(false)
          internal var isStartFocused by mutableStateOf(false)
  - id: live-androidx-material3-material3-material3-slider-lines-3706-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3706
    endLine: 3740
    sha256: 7d8692bf93403a4d3b5d1c6b7c7c315e5482bbb2e83b941c4592bce6eccdfbd2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          internal var isEndFocused by mutableStateOf(false)

          private var maxPx by mutableFloatStateOf(0f)
          private var minPx by mutableFloatStateOf(0f)

          internal fun onDrag(
              isStart: Boolean,
              offset: Float,
              onValueChange: ((SliderRange) -> Unit)? = null,
          ) {
              val scaledUserValue =
                  if (isStart) {
                      rawOffsetStart = (rawOffsetStart + offset)
                      rawOffsetEnd = scaleToOffset(minPx, maxPx, endValue)
                      val offsetEnd = rawOffsetEnd
                      val offsetStart = rawOffsetStart.coerceIn(minPx, offsetEnd)
                      val userStart =
                          snapValueToTick(
                              scaleToUserValue(minPx, maxPx, offsetStart),
                              tickFractions,
                              trackRange.start,
                              trackRange.endInclusive,
                          )
                      SliderRange(userStart.coerceAtMost(endValue), endValue)
                  } else {
                      rawOffsetEnd = (rawOffsetEnd + offset)
                      rawOffsetStart = scaleToOffset(minPx, maxPx, startValue)
                      val offsetStart = rawOffsetStart
                      val offsetEnd = rawOffsetEnd.coerceIn(offsetStart, maxPx)
                      val userEnd =
                          snapValueToTick(
                              scaleToUserValue(minPx, maxPx, offsetEnd),
                              tickFractions,
                              trackRange.start,
                              trackRange.endInclusive,
  - id: live-androidx-material3-material3-material3-slider-lines-3741-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3741
    endLine: 3775
    sha256: 6b3c15635cefb4b627d0144241afd0fa60a3f05cb2e11474f2954e1a47786194
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          )
                      SliderRange(startValue, userEnd.coerceAtLeast(startValue))
                  }
              if (scaledUserValue != SliderRange(startValue, endValue)) {
                  if (onValueChange != null) {
                      onValueChange(scaledUserValue)
                  } else {
                      this.startValue = scaledUserValue.start
                      this.endValue = scaledUserValue.endInclusive
                  }
              }
          }

          internal val coercedStartValueAsFraction
              get() = calcFraction(trackRange.start, trackRange.endInclusive, startValue)

          internal val coercedEndValueAsFraction
              get() = calcFraction(trackRange.start, trackRange.endInclusive, endValue)

          internal val startSteps
              get() = floor(steps * coercedEndValueAsFraction).toInt()

          internal val endSteps
              get() = floor(steps * (1f - coercedStartValueAsFraction)).toInt()

          // scales offset from within minPx..maxPx to within trackRange.start..trackRange.end
          private fun scaleToUserValue(minPx: Float, maxPx: Float, offset: Float) =
              scale(minPx, maxPx, offset, trackRange.start, trackRange.endInclusive)

          // scales float userValue within trackRange.start..trackRange.end to within minPx..maxPx
          private fun scaleToOffset(minPx: Float, maxPx: Float, userValue: Float) =
              scale(trackRange.start, trackRange.endInclusive, userValue, minPx, maxPx)

          internal fun updateMinMaxPx() {
              val newMaxPx = max(totalWidth - endThumbWidth / 2, 0f)
  - id: live-androidx-material3-material3-material3-slider-lines-3776-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3776
    endLine: 3810
    sha256: 45b507fa064f4322d1022f1abad6176c17fc442b16c1aeba2edac6c2c5ae72a2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              val newMinPx = min(startThumbWidth / 2, newMaxPx)
              if (!isDragging) {
                  minPx = newMinPx
                  maxPx = newMaxPx
                  rawOffsetStart = scaleToOffset(minPx, maxPx, startValue)
                  rawOffsetEnd = scaleToOffset(minPx, maxPx, endValue)
              }
          }

          public companion object {
              /**
               * The default [Saver] implementation for [RangeSliderState].
               *
               * @param steps if positive, specifies the amount of discrete allowable values between the
               *   endpoints of [trackRange].
               * @param trackRange range of values that Range Slider values can take. [startValue] and
               *   [endValue] will be coerced to this range.
               */
              public fun Saver(
                  steps: Int,
                  trackRange: ClosedFloatingPointRange<Float>,
              ): Saver<RangeSliderState, *> =
                  listSaver(
                      save = { listOf(it.startValue, it.endValue) },
                      restore = {
                          RangeSliderState(
                              startValue = it[0] as Float,
                              endValue = it[1] as Float,
                              steps = steps,
                              trackRange = trackRange,
                          )
                      },
                  )
          }
      }
  - id: live-androidx-material3-material3-material3-slider-lines-3811-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3811
    endLine: 3845
    sha256: f28499a21dce59f1048740c7fce6529ecc97368c27c535bb17175ad13255ee92
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * Creates a [RangeSliderState] that is remembered across compositions.
       *
       * Changes to the provided initial values will **not** result in the state being recreated or
       * changed in any way if it has already been created.
       *
       * @param startValue [Float] that indicates the initial start value of the selected range (for the
       *   start thumb). This represents a specific position on the track and is coerced to the bounds of
       *   [trackRange].
       * @param endValue [Float] that indicates the initial end value of the selected range (for the end
       *   thumb). This represents a specific position on the track and is coerced to the bounds of
       *   [trackRange].
       * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
       *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
       *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
       *   continuously and allow any value from the range. Must not be negative.
       * @param trackRange the full range of values that the entire Range Slider track represents. This
       *   defines the absolute boundaries/constraints of the slider (from minimum to maximum), and the
       *   individual thumb values ([startValue] and [endValue]) are coerced to this range.
       */
      @Composable
      public fun rememberRangeSliderState(
          startValue: Float = 0f,
          endValue: Float = 1f,
          @IntRange(from = 0) steps: Int = 0,
          trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
      ): RangeSliderState {
          return rememberSaveable(
              saver = RangeSliderState.Saver(steps = steps, trackRange = trackRange)
          ) {
              RangeSliderState(
                  startValue = startValue,
                  endValue = endValue,
                  steps = steps,
  - id: live-androidx-material3-material3-material3-slider-lines-3846-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3846
    endLine: 3880
    sha256: c8b714d44ad8b7863984e2254255a60a7661fc3c0e1e8d0888e291409405d83b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  trackRange = trackRange,
              )
          }
      }

      /**
       * Immutable float range for [RangeSlider]
       *
       * Used in [RangeSlider] to determine the active track range for the component. The range is as
       * follows: SliderRange.start..SliderRange.endInclusive.
       */
      @Immutable
      @JvmInline
      internal value class SliderRange(val packedValue: Long) {
          /** start of the [SliderRange] */
          @Stable
          val start: Float
              get() {
                  // Explicitly compare against packed values to avoid auto-boxing of Size.Unspecified
                  check(this.packedValue != Unspecified.packedValue) { "SliderRange is unspecified" }
                  return unpackFloat1(packedValue)
              }

          /** End (inclusive) of the [SliderRange] */
          @Stable
          val endInclusive: Float
              get() {
                  // Explicitly compare against packed values to avoid auto-boxing of Size.Unspecified
                  check(this.packedValue != Unspecified.packedValue) { "SliderRange is unspecified" }
                  return unpackFloat2(packedValue)
              }

          companion object {
              /**
               * Represents an unspecified [SliderRange] value, usually a replacement for `null` when a
  - id: live-androidx-material3-material3-material3-slider-lines-386-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 386
    endLine: 420
    sha256: ac8755bfb6504f87a67df37d984de07e3e7d2b40d46d25517bfd77f8a2079f10
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              )
          },
          track: @Composable (SliderState) -> Unit = { sliderState ->
              SliderDefaults.Track(colors = colors, enabled = enabled, sliderState = sliderState)
          },
      ) {
          Slider(
              state = state,
              onValueChange = onValueChange ?: { state.value = it },
              modifier = modifier,
              enabled = enabled,
              onValueChangeFinished = onValueChangeFinished,
              colors = colors,
              interactionSource = interactionSource,
              thumb = thumb,
              track = track,
          )
      }

      /**
       * [Material Design slider](https://m3.material.io/components/sliders/overview)
       *
       * Vertical Sliders allow users to make selections from a range of values.
       *
       * Vertical Sliders reflect a range of values along a vertical bar, from which users may select a
       * single value. They are ideal for adjusting settings such as volume, brightness, or applying image
       * filters.
       *
       * ![Vertical sliders
       * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk1j0t-05.png?alt=media&token=3b884058-21ca-4d72-ba5e-5afdb59fa01e)
       *
       * Vertical Slider:
       *
       * @sample androidx.compose.material3.samples.VerticalSliderSample
       *
  - id: live-androidx-material3-material3-material3-slider-lines-3881-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3881
    endLine: 3915
    sha256: 0bef3ace0b18ba2e5e47e56def4e07fa1be286f75d989d0f465e8d7d771b3f12
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               * primitive value is desired.
               */
              @Stable
              val Unspecified
                  get() = SliderRange(Float.NaN, Float.NaN)
          }

          /** String representation of the [SliderRange] */
          override fun toString() =
              if (isSpecified) {
                  "$start..$endInclusive"
              } else {
                  "FloatRange.Unspecified"
              }
      }

      /**
       * Creates a [SliderRange] from a given start and endInclusive float. It requires endInclusive to
       * be >= start.
       *
       * @param start float that indicates the start of the range
       * @param endInclusive float that indicates the end of the range
       */
      @Stable
      internal fun SliderRange(start: Float, endInclusive: Float): SliderRange {
          val isUnspecified = start.isNaN() && endInclusive.isNaN()

          require(isUnspecified || start <= endInclusive) {
              "start($start) must be <= endInclusive($endInclusive)"
          }
          return SliderRange(packFloats(start, endInclusive))
      }

      /**
       * Creates a [SliderRange] from a given [ClosedFloatingPointRange]. It requires
  - id: live-androidx-material3-material3-material3-slider-lines-3916-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 3916
    endLine: 3941
    sha256: 932509680f9a1a7cd4efe7a8303dc5d8d55c2c4b45352c53351728466634efbd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
       * range.endInclusive >= range.start.
       *
       * @param range the ClosedFloatingPointRange<Float> for the range.
       */
      @Stable
      internal fun SliderRange(range: ClosedFloatingPointRange<Float>): SliderRange {
          val start = range.start
          val endInclusive = range.endInclusive
          val isUnspecified = start.isNaN() && endInclusive.isNaN()
          require(isUnspecified || start <= endInclusive) {
              "ClosedFloatingPointRange<Float>.start($start) must be <= " +
                  "ClosedFloatingPoint.endInclusive($endInclusive)"
          }
          return SliderRange(packFloats(start, endInclusive))
      }

      /** Check for if a given [SliderRange] is not [SliderRange.Unspecified]. */
      @Stable
      internal val SliderRange.isSpecified: Boolean
          get() = packedValue != SliderRange.Unspecified.packedValue

      internal val CornerSizeAlignmentLine = VerticalAlignmentLine(::min)

      private val insetFocusRingPadding
          get() = 4.dp
  - id: live-androidx-material3-material3-material3-slider-lines-421-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 421
    endLine: 454
    sha256: e85bd0fd2b0c26073b1bdee63cc49dedb539f8ff232f04a0a71be396aae2e929
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * Vertical Slider with a centered track:
       *
       * @sample androidx.compose.material3.samples.VerticalCenteredSliderSample
       * @param state [SliderState] which contains the slider's current value.
       * @param onValueChange callback in which value should be updated from the [state] (e.g.
       *   `state.value = it`)
       * @param modifier the [Modifier] to be applied to this slider
       * @param enabled controls the enabled state of this slider. When `false`, this component will not
       *   respond to user input, and it will appear visually disabled and disabled to accessibility
       *   services.
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the slider value (use [onValueChange] instead), but rather to know when the user has
       *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
       *   called on every step.
       * @param topToBottom controls the direction of this slider. When true (default), the slider
       *   progresses from top to bottom (top represents the minimum value and bottom represents the
       *   maximum value). When false, the slider progresses from bottom to top (bottom represents the
       *   minimum value and top represents the maximum value).
       * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
       *   different states. See [SliderDefaults.colors].
       * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
       *   for this slider. You can create and pass in your own `remember`ed instance to observe
       *   [Interaction]s and customize the appearance / behavior of this slider in different states.
       * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       *
       * @material3expressive
       */
      @Composable
      public fun VerticalSlider(
          state: SliderState,
          onValueChange: (Float) -> Unit,
  - id: live-androidx-material3-material3-material3-slider-lines-455-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 455
    endLine: 489
    sha256: b79f3f6f71fb5bea5a098f5baf9bfdf133d059be3e6cfa6cd45ca675126032df
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          onValueChangeFinished: (() -> Unit)? = null,
          topToBottom: Boolean = true,
          colors: SliderColors = SliderDefaults.colors(),
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          thumb: @Composable (SliderState) -> Unit = { _ ->
              SliderDefaults.Thumb(
                  interactionSource = interactionSource,
                  isVertical = true,
                  colors = colors,
                  enabled = enabled,
                  thumbSize = VerticalThumbSize,
              )
          },
          track: @Composable (SliderState) -> Unit = { sliderState ->
              SliderDefaults.Track(
                  colors = colors,
                  enabled = enabled,
                  sliderState = sliderState,
                  trackCornerSize = Dp.Unspecified,
              )
          },
      ) {
          require(state.steps >= 0) { "steps should be >= 0" }

          state.orientation = Vertical
          state.reverseVerticalDirection = !topToBottom

          SliderImpl(
              state = state,
              modifier = modifier,
              enabled = enabled,
              onValueChange = onValueChange,
              onValueChangeFinished = onValueChangeFinished,
  - id: live-androidx-material3-material3-material3-slider-lines-490-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 490
    endLine: 524
    sha256: abde31a1afb44cbffad09a26c7b5ceea436b75eca40158c2f778062fd505e8c5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              interactionSource = interactionSource,
              thumb = thumb,
              track = track,
          )
      }

      /**
       * [Material Design slider](https://m3.material.io/components/sliders/overview)
       *
       * Vertical Sliders allow users to make selections from a range of values.
       *
       * Vertical Sliders reflect a range of values along a vertical bar, from which users may select a
       * single value. They are ideal for adjusting settings such as volume, brightness, or applying image
       * filters.
       *
       * ![Vertical sliders
       * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk1j0t-05.png?alt=media&token=3b884058-21ca-4d72-ba5e-5afdb59fa01e)
       *
       * Vertical Slider:
       *
       * @sample androidx.compose.material3.samples.VerticalSliderSample
       *
       * Vertical Slider with a centered track:
       *
       * @sample androidx.compose.material3.samples.VerticalCenteredSliderSample
       * @param state [SliderState] which contains the slider's current value.
       * @param modifier the [Modifier] to be applied to this slider
       * @param enabled controls the enabled state of this slider. When `false`, this component will not
       *   respond to user input, and it will appear visually disabled and disabled to accessibility
       *   services.
       * @param onValueChange callback in which value should be updated
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the slider value (use [onValueChange] instead), but rather to know when the user has
       *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
       *   called on every step.
  - id: live-androidx-material3-material3-material3-slider-lines-525-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 525
    endLine: 559
    sha256: 2e1a6991cefe4381fc09890133fef5ecb4fb6066ef62cf335e817009a797fd0f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param topToBottom controls the direction of this slider. When true (default), the slider
       *   progresses from top to bottom (top represents the minimum value and bottom represents the
       *   maximum value). When false, the slider progresses from bottom to top (bottom represents the
       *   minimum value and top represents the maximum value).
       * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
       *   different states. See [SliderDefaults.colors].
       * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
       *   for this slider. You can create and pass in your own `remember`ed instance to observe
       *   [Interaction]s and customize the appearance / behavior of this slider in different states.
       * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
       *   lambda receives a [SliderState] which is used to obtain the current active track.
       *
       * @material3expressive
       */
      @Deprecated(message = "Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun VerticalSlider(
          state: SliderState,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          onValueChange: ((Float) -> Unit)? = null,
          onValueChangeFinished: (() -> Unit)? = null,
          topToBottom: Boolean = true,
          colors: SliderColors = SliderDefaults.colors(),
          interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          thumb: @Composable (SliderState) -> Unit = { _ ->
              SliderDefaults.Thumb(
                  interactionSource = interactionSource,
                  isVertical = true,
                  colors = colors,
                  enabled = enabled,
                  thumbSize = VerticalThumbSize,
              )
  - id: live-androidx-material3-material3-material3-slider-lines-560-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 560
    endLine: 594
    sha256: bc6c0e4c786cd0f679339c58ca466c708261833c7ce7420a0b52cb2de82e10cc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          },
          track: @Composable (SliderState) -> Unit = { sliderState ->
              SliderDefaults.Track(
                  colors = colors,
                  enabled = enabled,
                  sliderState = sliderState,
                  trackCornerSize = Dp.Unspecified,
              )
          },
      ) {
          VerticalSlider(
              state = state,
              onValueChange = onValueChange ?: { state.value = it },
              modifier = modifier,
              enabled = enabled,
              onValueChangeFinished = onValueChangeFinished,
              topToBottom = topToBottom,
              colors = colors,
              interactionSource = interactionSource,
              thumb = thumb,
              track = track,
          )
      }

      /**
       * [Material Design range slider](https://m3.material.io/components/sliders/overview)
       *
       * Range Sliders expand upon [Slider] using the same concepts but allow the user to select 2 values.
       *
       * The two values are still bounded by the value range but they also cannot cross each other.
       *
       * Use continuous Range Sliders to allow users to make meaningful selections that don’t require
       * specific values:
       *
       * @sample androidx.compose.material3.samples.RangeSliderSample
  - id: live-androidx-material3-material3-material3-slider-lines-595-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 595
    endLine: 629
    sha256: 126fc85fb3e3a1d1c814ad2958821a3865960ec839f68bbee3610209d8d4eca4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * You can allow the user to choose only between predefined set of values by specifying the amount
       * of steps between min and max values:
       *
       * @sample androidx.compose.material3.samples.StepRangeSliderSample
       * @param value current values of the RangeSlider. If either value is outside of [valueRange]
       *   provided, it will be coerced to this range.
       * @param onValueChange lambda in which values should be updated
       * @param modifier modifiers for the Range Slider layout
       * @param enabled whether or not component is enabled and can we interacted with or not
       * @param valueRange range of values that Range Slider values can take. Passed [value] will be
       *   coerced to this range
       * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
       *   of [valueRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
       *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
       *   continuously and allow any value from the range. Must not be negative.
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the range slider value (use [onValueChange] instead), but rather to know when the user
       *   has completed selecting a new value by ending a drag or a click. For keyboard movements, this
       *   is called on every step.
       * @param colors [SliderColors] that will be used to determine the color of the Range Slider parts
       *   in different state. See [SliderDefaults.colors] to customize.
       */
      @Deprecated(
          message =
              "Use the RangeSlider overload that accepts RangeSliderState, onValueChange, and onValueChangeFinished instead.",
          replaceWith =
              ReplaceWith(
                  "RangeSlider(state = rememberRangeSliderState(value.start, value.endInclusive, steps, trackRange = valueRange), onValueChange = onValueChange, modifier = modifier, enabled = enabled, onValueChangeFinished = onValueChangeFinished, colors = colors)"
              ),
      )
      @Composable
      public fun RangeSlider(
          value: ClosedFloatingPointRange<Float>,
          onValueChange: (ClosedFloatingPointRange<Float>) -> Unit,
  - id: live-androidx-material3-material3-material3-slider-lines-630-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 630
    endLine: 664
    sha256: 70fecdc4fe6796802fc0ef81461ac3ef316bcd9d52f307f1119f4f5b2b64934a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
          @IntRange(from = 0) steps: Int = 0,
          onValueChangeFinished: (() -> Unit)? = null,
          colors: SliderColors = SliderDefaults.colors(),
      ) {
          val startThumbInteractionSource: MutableInteractionSource = remember {
              MutableInteractionSource()
          }
          val endThumbInteractionSource: MutableInteractionSource = remember {
              MutableInteractionSource()
          }

          val state =
              remember(steps, valueRange) {
                  RangeSliderState(value.start, value.endInclusive, steps, valueRange)
              }

          state.startValue = value.start
          state.endValue = value.endInclusive

          RangeSlider(
              state = state,
              onValueChange = onValueChange,
              modifier = modifier,
              enabled = enabled,
              onValueChangeFinished = onValueChangeFinished,
              colors = colors,
              startThumbInteractionSource = startThumbInteractionSource,
              endThumbInteractionSource = endThumbInteractionSource,
              startThumb = {
                  SliderDefaults.Thumb(
                      interactionSource = startThumbInteractionSource,
                      colors = colors,
  - id: live-androidx-material3-material3-material3-slider-lines-665-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 665
    endLine: 699
    sha256: 90392295bbf43d73d77900ecc0b3cfd4cfb96c872191027dd4f76556a8ce739f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      enabled = enabled,
                  )
              },
              endThumb = {
                  SliderDefaults.Thumb(
                      interactionSource = endThumbInteractionSource,
                      colors = colors,
                      enabled = enabled,
                  )
              },
              track = { rangeSliderState ->
                  SliderDefaults.Track(
                      colors = colors,
                      enabled = enabled,
                      rangeSliderState = rangeSliderState,
                  )
              },
          )
      }

      /**
       * [Material Design range slider](https://m3.material.io/components/sliders/overview)
       *
       * Range Sliders expand upon [Slider] using the same concepts but allow the user to select 2 values.
       *
       * The two values are still bounded by the value range but they also cannot cross each other.
       *
       * It uses the provided startThumb for the slider's start thumb and endThumb for the slider's end
       * thumb. It also uses the provided track for the slider's track. If nothing is passed for these
       * parameters, it will use [SliderDefaults.Thumb] and [SliderDefaults.Track] for the thumbs and
       * track.
       *
       * Use continuous Range Sliders to allow users to make meaningful selections that don’t require
       * specific values:
       *
  - id: live-androidx-material3-material3-material3-slider-lines-700-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 700
    endLine: 731
    sha256: 9e0e415e9521e0b195ba59848384f4966e26e185a8521bd3854eb2f81e45cc5e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @sample androidx.compose.material3.samples.RangeSliderSample
       *
       * You can allow the user to choose only between predefined set of values by specifying the amount
       * of steps between min and max values:
       *
       * @sample androidx.compose.material3.samples.StepRangeSliderSample
       *
       * A custom start/end thumb and track can be provided:
       *
       * @sample androidx.compose.material3.samples.RangeSliderWithCustomComponents
       * @param state [RangeSliderState] which contains the current values of the RangeSlider.
       * @param onValueChange callback in which values should be updated from the [state] (e.g.
       *   `state.startValue = it.start` and `state.endValue = it.endInclusive`)
       * @param modifier modifiers for the Range Slider layout
       * @param enabled whether or not component is enabled and can we interacted with or not
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the range slider value (use [onValueChange] instead), but rather to know when the user
       *   has completed selecting a new value by ending a drag or a click. For keyboard movements, this
       *   is called on every step.
       * @param colors [SliderColors] that will be used to determine the color of the Range Slider parts
       *   in different state. See [SliderDefaults.colors] to customize.
       * @param startThumbInteractionSource the [MutableInteractionSource] representing the stream of
       *   [Interaction]s for the start thumb. You can create and pass in your own `remember`ed instance
       *   to observe.
       * @param endThumbInteractionSource the [MutableInteractionSource] representing the stream of
       *   [Interaction]s for the end thumb. You can create and pass in your own `remember`ed instance to
       *   observe.
       * @param startThumb the start thumb to be displayed on the Range Slider. The lambda receives a
       *   [RangeSliderState] which is used to obtain the current active track.
       * @param endThumb the end thumb to be displayed on the Range Slider. The lambda receives a
       *   [RangeSliderState] which is used to obtain the current active track.
       * @param track the track to be displayed on the range slider, it is placed underneath the thumb.
  - id: live-androidx-material3-material3-material3-slider-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 71
    endLine: 105
    sha256: 4effb4296957af1ca702003ddcd43b77031d055d45a7f97fcf7d6c444148f953
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.mutableFloatStateOf
      import androidx.compose.runtime.mutableIntStateOf
      import androidx.compose.runtime.mutableStateListOf
      import androidx.compose.runtime.mutableStateOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.rememberUpdatedState
      import androidx.compose.runtime.saveable.Saver
      import androidx.compose.runtime.saveable.listSaver
      import androidx.compose.runtime.saveable.rememberSaveable
      import androidx.compose.runtime.setValue
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.draw.scale
      import androidx.compose.ui.geometry.CornerRadius
      import androidx.compose.ui.geometry.Offset
      import androidx.compose.ui.geometry.Rect
      import androidx.compose.ui.geometry.RoundRect
      import androidx.compose.ui.geometry.Size
      import androidx.compose.ui.geometry.lerp
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.Path
      import androidx.compose.ui.graphics.PointMode
      import androidx.compose.ui.graphics.StrokeCap
      import androidx.compose.ui.graphics.compositeOver
      import androidx.compose.ui.graphics.drawscope.DrawScope
      import androidx.compose.ui.graphics.takeOrElse
      import androidx.compose.ui.input.key.Key
      import androidx.compose.ui.input.key.KeyEventType
      import androidx.compose.ui.input.key.key
      import androidx.compose.ui.input.key.onKeyEvent
      import androidx.compose.ui.input.key.type
      import androidx.compose.ui.input.pointer.AwaitPointerEventScope
      import androidx.compose.ui.input.pointer.PointerIcon
      import androidx.compose.ui.input.pointer.PointerId
  - id: live-androidx-material3-material3-material3-slider-lines-732-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 732
    endLine: 766
    sha256: d4dc3f4a9ce7e56e2cf99b7ab122d12854654615c2e90e71e2dae8fc61cc38f8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   The lambda receives a [RangeSliderState] which is used to obtain the current active track.
       */
      @Composable
      public fun RangeSlider(
          state: RangeSliderState,
          onValueChange: (ClosedFloatingPointRange<Float>) -> Unit,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
          onValueChangeFinished: (() -> Unit)? = null,
          colors: SliderColors = SliderDefaults.colors(),
          startThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          endThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          startThumb: @Composable (RangeSliderState) -> Unit = {
              SliderDefaults.Thumb(
                  interactionSource = startThumbInteractionSource,
                  colors = colors,
                  enabled = enabled,
              )
          },
          endThumb: @Composable (RangeSliderState) -> Unit = {
              SliderDefaults.Thumb(
                  interactionSource = endThumbInteractionSource,
                  colors = colors,
                  enabled = enabled,
              )
          },
          track: @Composable (RangeSliderState) -> Unit = { rangeSliderState ->
              SliderDefaults.Track(
                  colors = colors,
                  enabled = enabled,
                  rangeSliderState = rangeSliderState,
              )
          },
      ) {
          require(state.steps >= 0) { "steps should be >= 0" }
  - id: live-androidx-material3-material3-material3-slider-lines-767-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 767
    endLine: 801
    sha256: 0f5c24c30fa6b28bff808449f62b6d5588dce16c0a6df62d3a250c8ce9461876
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          RangeSliderImpl(
              modifier = modifier,
              state = state,
              enabled = enabled,
              onValueChange = onValueChange,
              onValueChangeFinished = onValueChangeFinished,
              startThumbInteractionSource = startThumbInteractionSource,
              endThumbInteractionSource = endThumbInteractionSource,
              startThumb = startThumb,
              endThumb = endThumb,
              track = track,
          )
      }

      /**
       * [Material Design range slider](https://m3.material.io/components/sliders/overview)
       *
       * Range Sliders expand upon [Slider] using the same concepts but allow the user to select 2 values.
       *
       * The two values are still bounded by the value range but they also cannot cross each other.
       *
       * It uses the provided startThumb for the slider's start thumb and endThumb for the slider's end
       * thumb. It also uses the provided track for the slider's track. If nothing is passed for these
       * parameters, it will use [SliderDefaults.Thumb] and [SliderDefaults.Track] for the thumbs and
       * track.
       *
       * Use continuous Range Sliders to allow users to make meaningful selections that don’t require
       * specific values:
       *
       * @sample androidx.compose.material3.samples.RangeSliderSample
       *
       * You can allow the user to choose only between predefined set of values by specifying the amount
       * of steps between min and max values:
       *
  - id: live-androidx-material3-material3-material3-slider-lines-802-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 802
    endLine: 835
    sha256: 5b46bdde2c51d358e9ed9238eeb11ad114893d80f51820c044a45bf38a1d24da
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @sample androidx.compose.material3.samples.StepRangeSliderSample
       *
       * A custom start/end thumb and track can be provided:
       *
       * @sample androidx.compose.material3.samples.RangeSliderWithCustomComponents
       * @param state [RangeSliderState] which contains the current values of the RangeSlider.
       * @param modifier modifiers for the Range Slider layout
       * @param enabled whether or not component is enabled and can we interacted with or not
       * @param onValueChange callback in which values should be updated
       * @param onValueChangeFinished called when value change has ended. This should not be used to
       *   update the range slider value (use [onValueChange] instead), but rather to know when the user
       *   has completed selecting a new value by ending a drag or a click. For keyboard movements, this
       *   is called on every step.
       * @param colors [SliderColors] that will be used to determine the color of the Range Slider parts
       *   in different state. See [SliderDefaults.colors] to customize.
       * @param startThumbInteractionSource the [MutableInteractionSource] representing the stream of
       *   [Interaction]s for the start thumb. You can create and pass in your own `remember`ed instance
       *   to observe.
       * @param endThumbInteractionSource the [MutableInteractionSource] representing the stream of
       *   [Interaction]s for the end thumb. You can create and pass in your own `remember`ed instance to
       *   observe.
       * @param startThumb the start thumb to be displayed on the Range Slider. The lambda receives a
       *   [RangeSliderState] which is used to obtain the current active track.
       * @param endThumb the end thumb to be displayed on the Range Slider. The lambda receives a
       *   [RangeSliderState] which is used to obtain the current active track.
       * @param track the track to be displayed on the range slider, it is placed underneath the thumb.
       *   The lambda receives a [RangeSliderState] which is used to obtain the current active track.
       */
      @Deprecated(message = "Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun RangeSlider(
          state: RangeSliderState,
          modifier: Modifier = Modifier,
          enabled: Boolean = true,
  - id: live-androidx-material3-material3-material3-slider-lines-836-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 836
    endLine: 870
    sha256: bc70c911e07f374c414657527265690dbfaadd85a3d607aaf84068b0738d4b5f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          onValueChange: ((ClosedFloatingPointRange<Float>) -> Unit)? = null,
          onValueChangeFinished: (() -> Unit)? = null,
          colors: SliderColors = SliderDefaults.colors(),
          startThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          endThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
          startThumb: @Composable (RangeSliderState) -> Unit = {
              SliderDefaults.Thumb(
                  interactionSource = startThumbInteractionSource,
                  colors = colors,
                  enabled = enabled,
              )
          },
          endThumb: @Composable (RangeSliderState) -> Unit = {
              SliderDefaults.Thumb(
                  interactionSource = endThumbInteractionSource,
                  colors = colors,
                  enabled = enabled,
              )
          },
          track: @Composable (RangeSliderState) -> Unit = { rangeSliderState ->
              SliderDefaults.Track(
                  colors = colors,
                  enabled = enabled,
                  rangeSliderState = rangeSliderState,
              )
          },
      ) {
          RangeSlider(
              state = state,
              onValueChange =
                  onValueChange
                      ?: {
                          state.startValue = it.start
                          state.endValue = it.endInclusive
                      },
  - id: live-androidx-material3-material3-material3-slider-lines-871-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 871
    endLine: 905
    sha256: 2a124f7a7398fc481a9b1a5ad44a8a922c273b75aa33e745f997903e564019b5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              modifier = modifier,
              enabled = enabled,
              onValueChangeFinished = onValueChangeFinished,
              colors = colors,
              startThumbInteractionSource = startThumbInteractionSource,
              endThumbInteractionSource = endThumbInteractionSource,
              startThumb = startThumb,
              endThumb = endThumb,
              track = track,
          )
      }

      @Composable
      private fun SliderImpl(
          modifier: Modifier,
          state: SliderState,
          enabled: Boolean,
          onValueChange: (Float) -> Unit,
          onValueChangeFinished: (() -> Unit)?,
          interactionSource: MutableInteractionSource,
          thumb: @Composable (SliderState) -> Unit,
          track: @Composable (SliderState) -> Unit,
      ) {
          state.isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
          val isFocused by interactionSource.collectIsFocusedAsState()
          state.isFocused = isFocused

          val orientation = state.orientation
          val reverseVerticalDirection = state.reverseVerticalDirection

          val reverseDirection =
              (orientation == Horizontal && state.isRtl) ||
                  (orientation == Vertical && reverseVerticalDirection)
          val press =
              Modifier.sliderTapModifier(
  - id: live-androidx-material3-material3-material3-slider-lines-906-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 906
    endLine: 940
    sha256: f5e463f2eda5ed203a527205cee76de8a697060b5ba6f2284ebe31b6322be6cd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  state = state,
                  interactionSource = interactionSource,
                  enabled = enabled,
                  onValueChange = onValueChange,
                  onValueChangeFinished = onValueChangeFinished,
              )
          val draggableState = rememberDraggableState { delta ->
              state.dispatchRawDeltaInternal(delta, onValueChange)
          }
          val drag =
              Modifier.draggable(
                  orientation = orientation,
                  reverseDirection = reverseDirection,
                  enabled = enabled,
                  interactionSource = interactionSource,
                  onDragStarted = { state.isDragging = true },
                  onDragStopped = {
                      state.isDragging = false
                      onValueChangeFinished?.invoke()
                  },
                  startDragImmediately = state.isDragging,
                  state = draggableState,
              )
          val thumbModifier =
              if (orientation == Vertical) {
                  Modifier.layoutId(SliderComponents.THUMB).wrapContentHeight()
              } else {
                  Modifier.layoutId(SliderComponents.THUMB).wrapContentWidth()
              }

          val isInsetFocusRing =
              LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing

          val focusRingModifier =
              if (isInsetFocusRing) {
  - id: live-androidx-material3-material3-material3-slider-lines-941-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 941
    endLine: 975
    sha256: 16f3c569f61f47a74241070488e21ea99e8310d6fc6cd30e66b94d7345f286b2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  Modifier.indication(
                          interactionSource = interactionSource,
                          indication =
                              ripple(
                                  focusRingShape = SliderTokens.HandleShape.value,
                                  enablePressIndication = false,
                                  enableFocusIndication = true,
                                  enableDragIndication = false,
                                  enableHoverIndication = false,
                              ),
                      )
                      .padding(if (isFocused) insetFocusRingPadding else 0.dp)
              } else {
                  Modifier
              }

          val density = LocalDensity.current

          Layout(
              {
                  Box(
                      modifier =
                          thumbModifier.then(focusRingModifier).onSizeChanged {
                              val padding =
                                  if (isInsetFocusRing && isFocused) {
                                      with(density) { (insetFocusRingPadding * 2).roundToPx() }
                                  } else {
                                      0
                                  }
                              state.thumbWidth = it.width - padding
                              state.thumbHeight = it.height - padding
                          }
                  ) {
                      thumb(state)
                  }
  - id: live-androidx-material3-material3-material3-slider-lines-976-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    revision: 2f114e53e43d9e3a141b2b86fee685db2f8d7e0a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt
    startLine: 976
    endLine: 1010
    sha256: 9ef04f78689677fdc31ebbc3c4f825e813f2a1c3104a4fca03b3722938c65865
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  Box(modifier = Modifier.layoutId(SliderComponents.TRACK)) { track(state) }
              },
              modifier =
                  modifier
                      .minimumInteractiveComponentSize()
                      .requiredSizeIn(
                          minWidth = if (orientation == Vertical) TrackHeight else ThumbWidth,
                          minHeight = if (orientation == Vertical) ThumbWidth else TrackHeight,
                      )
                      .sliderSemantics(
                          state = state,
                          enabled = enabled,
                          onValueChange = onValueChange,
                          onValueChangeFinished = onValueChangeFinished,
                      )
                      .focusable(enabled, interactionSource)
                      .slideOnKeyEvents(
                          enabled,
                          state,
                          reverseDirection,
                          onValueChange,
                          onValueChangeFinished,
                          orientation == Vertical,
                      )
                      .then(press)
                      .then(drag),
          ) { measurables, constraints ->
              val trackPadding =
                  if (isInsetFocusRing && isFocused) insetFocusRingPadding.roundToPx() else 0

              val thumbPlaceable =
                  measurables.fastFirst { it.layoutId == SliderComponents.THUMB }.measure(constraints)

              val trackMeasurable = measurables.fastFirst { it.layoutId == SliderComponents.TRACK }
              val trackPlaceable =
compose:
  id: live-androidx-material3-material3-material3-slider
  artifact: androidx.compose.material3:material3
  fqn: androidx.compose.material3
  sections:
    - id: live-androidx-material3-material3-material3-slider-lines-1
      title: androidx.compose.material3 Slider.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1011
      title: androidx.compose.material3 Slider.kt source (lines 1011–1045)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1011-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1046
      title: androidx.compose.material3 Slider.kt source (lines 1046–1080)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1046-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-106
      title: androidx.compose.material3 Slider.kt source (lines 106–140)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-106-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1081
      title: androidx.compose.material3 Slider.kt source (lines 1081–1115)
      aliases:
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1081-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1116
      title: androidx.compose.material3 Slider.kt source (lines 1116–1150)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1116-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1151
      title: androidx.compose.material3 Slider.kt source (lines 1151–1185)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1151-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1186
      title: androidx.compose.material3 Slider.kt source (lines 1186–1220)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1186-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1221
      title: androidx.compose.material3 Slider.kt source (lines 1221–1255)
      aliases:
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1221-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1256
      title: androidx.compose.material3 Slider.kt source (lines 1256–1290)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1256-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1291
      title: androidx.compose.material3 Slider.kt source (lines 1291–1325)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1291-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1326
      title: androidx.compose.material3 Slider.kt source (lines 1326–1360)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1326-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1361
      title: androidx.compose.material3 Slider.kt source (lines 1361–1395)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1361-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1396
      title: androidx.compose.material3 Slider.kt source (lines 1396–1430)
      aliases:
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1396-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-141
      title: androidx.compose.material3 Slider.kt source (lines 141–175)
      aliases:
        - androidx.compose.material3.SliderDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-141-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1431
      title: androidx.compose.material3 Slider.kt source (lines 1431–1465)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1431-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1466
      title: androidx.compose.material3 Slider.kt source (lines 1466–1500)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1466-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1501
      title: androidx.compose.material3 Slider.kt source (lines 1501–1535)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1501-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1536
      title: androidx.compose.material3 Slider.kt source (lines 1536–1570)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1536-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1571
      title: androidx.compose.material3 Slider.kt source (lines 1571–1605)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1571-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1606
      title: androidx.compose.material3 Slider.kt source (lines 1606–1640)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1606-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1641
      title: androidx.compose.material3 Slider.kt source (lines 1641–1675)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1641-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1676
      title: androidx.compose.material3 Slider.kt source (lines 1676–1710)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1676-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1711
      title: androidx.compose.material3 Slider.kt source (lines 1711–1745)
      aliases:
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1711-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1746
      title: androidx.compose.material3 Slider.kt source (lines 1746–1780)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1746-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-176
      title: androidx.compose.material3 Slider.kt source (lines 176–210)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
        - androidx.compose.material3.rememberSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-176-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1781
      title: androidx.compose.material3 Slider.kt source (lines 1781–1815)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.VerticalSlider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1781-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1816
      title: androidx.compose.material3 Slider.kt source (lines 1816–1850)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderPositions
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1816-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1851
      title: androidx.compose.material3 Slider.kt source (lines 1851–1885)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1851-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1886
      title: androidx.compose.material3 Slider.kt source (lines 1886–1920)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1886-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1921
      title: androidx.compose.material3 Slider.kt source (lines 1921–1955)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.VerticalSlider
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1921-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1956
      title: androidx.compose.material3 Slider.kt source (lines 1956–1990)
      aliases:
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1956-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-1991
      title: androidx.compose.material3 Slider.kt source (lines 1991–2025)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.VerticalSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-1991-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2026
      title: androidx.compose.material3 Slider.kt source (lines 2026–2060)
      aliases:
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2026-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2061
      title: androidx.compose.material3 Slider.kt source (lines 2061–2095)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2061-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2096
      title: androidx.compose.material3 Slider.kt source (lines 2096–2130)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2096-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-211
      title: androidx.compose.material3 Slider.kt source (lines 211–245)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-211-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2131
      title: androidx.compose.material3 Slider.kt source (lines 2131–2165)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2131-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2166
      title: androidx.compose.material3 Slider.kt source (lines 2166–2200)
      aliases:
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2166-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2201
      title: androidx.compose.material3 Slider.kt source (lines 2201–2235)
      aliases:
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2201-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2236
      title: androidx.compose.material3 Slider.kt source (lines 2236–2270)
      aliases:
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2236-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2271
      title: androidx.compose.material3 Slider.kt source (lines 2271–2305)
      aliases:
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2271-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2306
      title: androidx.compose.material3 Slider.kt source (lines 2306–2340)
      aliases:
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2306-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2341
      title: androidx.compose.material3 Slider.kt source (lines 2341–2375)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2341-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2376
      title: androidx.compose.material3 Slider.kt source (lines 2376–2410)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2376-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2411
      title: androidx.compose.material3 Slider.kt source (lines 2411–2445)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2411-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2446
      title: androidx.compose.material3 Slider.kt source (lines 2446–2480)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2446-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-246
      title: androidx.compose.material3 Slider.kt source (lines 246–280)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-246-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2481
      title: androidx.compose.material3 Slider.kt source (lines 2481–2515)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2481-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2516
      title: androidx.compose.material3 Slider.kt source (lines 2516–2550)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2516-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2551
      title: androidx.compose.material3 Slider.kt source (lines 2551–2585)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2551-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2586
      title: androidx.compose.material3 Slider.kt source (lines 2586–2620)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2586-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2621
      title: androidx.compose.material3 Slider.kt source (lines 2621–2655)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2621-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2656
      title: androidx.compose.material3 Slider.kt source (lines 2656–2690)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2656-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2691
      title: androidx.compose.material3 Slider.kt source (lines 2691–2725)
      aliases:
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2691-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2726
      title: androidx.compose.material3 Slider.kt source (lines 2726–2760)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2726-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2761
      title: androidx.compose.material3 Slider.kt source (lines 2761–2795)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2761-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2796
      title: androidx.compose.material3 Slider.kt source (lines 2796–2830)
      aliases:
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2796-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-281
      title: androidx.compose.material3 Slider.kt source (lines 281–315)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-281-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2831
      title: androidx.compose.material3 Slider.kt source (lines 2831–2865)
      aliases:
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2831-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2866
      title: androidx.compose.material3 Slider.kt source (lines 2866–2900)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2866-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2901
      title: androidx.compose.material3 Slider.kt source (lines 2901–2935)
      aliases:
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2901-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2936
      title: androidx.compose.material3 Slider.kt source (lines 2936–2970)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2936-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-2971
      title: androidx.compose.material3 Slider.kt source (lines 2971–3005)
      aliases:
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-2971-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3006
      title: androidx.compose.material3 Slider.kt source (lines 3006–3040)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3006-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3041
      title: androidx.compose.material3 Slider.kt source (lines 3041–3075)
      aliases:
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3041-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3076
      title: androidx.compose.material3 Slider.kt source (lines 3076–3110)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3076-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3111
      title: androidx.compose.material3 Slider.kt source (lines 3111–3145)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3111-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3146
      title: androidx.compose.material3 Slider.kt source (lines 3146–3180)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3146-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-316
      title: androidx.compose.material3 Slider.kt source (lines 316–350)
      aliases:
        - androidx.compose.material3.Slider
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-316-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3181
      title: androidx.compose.material3 Slider.kt source (lines 3181–3215)
      aliases:
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3181-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3216
      title: androidx.compose.material3 Slider.kt source (lines 3216–3250)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3216-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3251
      title: androidx.compose.material3 Slider.kt source (lines 3251–3285)
      aliases:
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3251-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3286
      title: androidx.compose.material3 Slider.kt source (lines 3286–3320)
      aliases:
        - androidx.compose.material3.SliderColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3286-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3321
      title: androidx.compose.material3 Slider.kt source (lines 3321–3355)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3321-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3356
      title: androidx.compose.material3 Slider.kt source (lines 3356–3390)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderPositions
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3356-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3391
      title: androidx.compose.material3 Slider.kt source (lines 3391–3425)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderPositions
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3391-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3426
      title: androidx.compose.material3 Slider.kt source (lines 3426–3460)
      aliases:
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3426-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3461
      title: androidx.compose.material3 Slider.kt source (lines 3461–3495)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3461-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3496
      title: androidx.compose.material3 Slider.kt source (lines 3496–3530)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3496-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-351
      title: androidx.compose.material3 Slider.kt source (lines 351–385)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-351-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3531
      title: androidx.compose.material3 Slider.kt source (lines 3531–3565)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3531-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3566
      title: androidx.compose.material3 Slider.kt source (lines 3566–3600)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3566-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-36
      title: androidx.compose.material3 Slider.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-36-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3601
      title: androidx.compose.material3 Slider.kt source (lines 3601–3635)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderState
        - androidx.compose.material3.rememberSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3601-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3636
      title: androidx.compose.material3 Slider.kt source (lines 3636–3670)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3636-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3671
      title: androidx.compose.material3 Slider.kt source (lines 3671–3705)
      aliases:
        - androidx.compose.material3.RangeSlider
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3671-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3706
      title: androidx.compose.material3 Slider.kt source (lines 3706–3740)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3706-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3741
      title: androidx.compose.material3 Slider.kt source (lines 3741–3775)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3741-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3776
      title: androidx.compose.material3 Slider.kt source (lines 3776–3810)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3776-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3811
      title: androidx.compose.material3 Slider.kt source (lines 3811–3845)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSliderState
        - androidx.compose.material3.rememberRangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3811-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3846
      title: androidx.compose.material3 Slider.kt source (lines 3846–3880)
      aliases:
        - androidx.compose.material3.RangeSlider
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3846-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-386
      title: androidx.compose.material3 Slider.kt source (lines 386–420)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-386-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3881
      title: androidx.compose.material3 Slider.kt source (lines 3881–3915)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3881-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-3916
      title: androidx.compose.material3 Slider.kt source (lines 3916–3941)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-3916-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-421
      title: androidx.compose.material3 Slider.kt source (lines 421–454)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.VerticalSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-421-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-455
      title: androidx.compose.material3 Slider.kt source (lines 455–489)
      aliases:
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-455-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-490
      title: androidx.compose.material3 Slider.kt source (lines 490–524)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-490-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-525
      title: androidx.compose.material3 Slider.kt source (lines 525–559)
      aliases:
        - androidx.compose.material3.VerticalSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-525-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-560
      title: androidx.compose.material3 Slider.kt source (lines 560–594)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.VerticalSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-560-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-595
      title: androidx.compose.material3 Slider.kt source (lines 595–629)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
        - androidx.compose.material3.rememberRangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-595-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-630
      title: androidx.compose.material3 Slider.kt source (lines 630–664)
      aliases:
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-630-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-665
      title: androidx.compose.material3 Slider.kt source (lines 665–699)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-665-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-700
      title: androidx.compose.material3 Slider.kt source (lines 700–731)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-700-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-71
      title: androidx.compose.material3 Slider.kt source (lines 71–105)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-71-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-732
      title: androidx.compose.material3 Slider.kt source (lines 732–766)
      aliases:
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-732-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-767
      title: androidx.compose.material3 Slider.kt source (lines 767–801)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.SliderDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-767-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-802
      title: androidx.compose.material3 Slider.kt source (lines 802–835)
      aliases:
        - androidx.compose.material3.Slider
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-802-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-836
      title: androidx.compose.material3 Slider.kt source (lines 836–870)
      aliases:
        - androidx.compose.material3.RangeSlider
        - androidx.compose.material3.SliderDefaults
        - androidx.compose.material3.SliderColors
        - androidx.compose.material3.RangeSliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-836-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-871
      title: androidx.compose.material3 Slider.kt source (lines 871–905)
      aliases:
        - androidx.compose.material3.SliderState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-871-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-906
      title: androidx.compose.material3 Slider.kt source (lines 906–940)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-906-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-941
      title: androidx.compose.material3 Slider.kt source (lines 941–975)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-941-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-slider-lines-976
      title: androidx.compose.material3 Slider.kt source (lines 976–1010)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-slider-lines-976-source
      relatedIds: []
---

# androidx.compose.material3 Slider.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt

## androidx.compose.material3 Slider.kt source (lines 1–35)

/*
 * Copyright 2022 The Android Open Source Project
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

import androidx.annotation.FloatRange
import androidx.annotation.IntRange
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.MutatePriority
import androidx.compose.foundation.MutatorMutex
import androidx.compose.foundation.background
import androidx.compose.foundation.focusable
import androidx.compose.foundation.gestures.DragScope
import androidx.compose.foundation.gestures.DraggableState
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.Orientation.Horizontal
import androidx.compose.foundation.gestures.Orientation.Vertical
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.horizontalDrag

Sources: [live-androidx-material3-material3-material3-slider-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1011–1045)

            if (orientation == Vertical) {
                trackMeasurable.measure(
                    constraints
                        .offset(vertical = -(thumbPlaceable.height - 2 * trackPadding))
                        .copy(minWidth = 0)
                )
            } else {
                trackMeasurable.measure(
                    constraints
                        .offset(horizontal = -(thumbPlaceable.width - 2 * trackPadding))
                        .copy(minHeight = 0)
                )
            }

        val sliderWidth: Int
        val sliderHeight: Int
        val trackOffsetX: Int
        val trackOffsetY: Int
        val trackCornerSize =
            trackPlaceable[CornerSizeAlignmentLine].let {
                if (it != AlignmentLine.Unspecified) it else 0
            }

        val thumbCoreWidth = thumbPlaceable.width - 2 * trackPadding
        val thumbCoreHeight = thumbPlaceable.height - 2 * trackPadding

        if (orientation == Vertical) {
            sliderWidth = max(trackPlaceable.width, thumbCoreWidth)
            sliderHeight = thumbCoreHeight + trackPlaceable.height
            trackOffsetX = (sliderWidth - trackPlaceable.width) / 2
            trackOffsetY = thumbCoreHeight / 2
        } else {
            sliderWidth = thumbCoreWidth + trackPlaceable.width
            sliderHeight = max(trackPlaceable.height, thumbCoreHeight)
            trackOffsetX = thumbCoreWidth / 2

Sources: [live-androidx-material3-material3-material3-slider-lines-1011-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1046–1080)

            trackOffsetY = (sliderHeight - trackPlaceable.height) / 2
        }

        state.updateDimensions(newTotalWidth = sliderWidth, newTotalHeight = sliderHeight)

        layout(sliderWidth, sliderHeight) {
            val valueAsFraction = state.coercedValueAsFraction
            val isOnFirstOrLastStep =
                valueAsFraction == state.tickFractions.firstOrNull() ||
                    valueAsFraction == state.tickFractions.lastOrNull()

            val thumbOffsetX: Int
            var thumbOffsetY: Int

            if (orientation == Vertical) {
                thumbOffsetX = (sliderWidth - thumbPlaceable.width) / 2
                val fractionOffset =
                    if (state.steps > 0 && !isOnFirstOrLastStep) {
                        ((trackPlaceable.height - trackCornerSize * 2) * valueAsFraction)
                            .roundToInt() + trackCornerSize
                    } else {
                        (trackPlaceable.height * valueAsFraction).roundToInt()
                    }
                thumbOffsetY =
                    if (reverseVerticalDirection) {
                        trackPlaceable.height - fractionOffset
                    } else {
                        fractionOffset
                    }
                thumbOffsetY += trackOffsetY - thumbPlaceable.height / 2
            } else {
                val fractionOffset =
                    if (state.steps > 0 && !isOnFirstOrLastStep) {
                        ((trackPlaceable.width - trackCornerSize * 2) * valueAsFraction)
                            .roundToInt() + trackCornerSize

Sources: [live-androidx-material3-material3-material3-slider-lines-1046-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 106–140)

import androidx.compose.ui.input.pointer.PointerInputChange
import androidx.compose.ui.input.pointer.PointerType
import androidx.compose.ui.input.pointer.pointerHoverIcon
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.positionChange
import androidx.compose.ui.layout.AlignmentLine
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.VerticalAlignmentLine
import androidx.compose.ui.layout.layout
import androidx.compose.ui.layout.layoutId
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.disabled
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.DpSize
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.offset
import androidx.compose.ui.util.fastFirst
import androidx.compose.ui.util.fastMap
import androidx.compose.ui.util.lerp
import androidx.compose.ui.util.packFloats
import androidx.compose.ui.util.unpackFloat1
import androidx.compose.ui.util.unpackFloat2
import kotlin.jvm.JvmInline
import kotlin.jvm.JvmName
import kotlin.math.abs

Sources: [live-androidx-material3-material3-material3-slider-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1081–1115)

                    } else {
                        (trackPlaceable.width * valueAsFraction).roundToInt()
                    }
                thumbOffsetX = fractionOffset + trackOffsetX - thumbPlaceable.width / 2
                thumbOffsetY = (sliderHeight - thumbPlaceable.height) / 2
            }

            trackPlaceable.placeRelative(trackOffsetX, trackOffsetY)
            thumbPlaceable.placeRelative(thumbOffsetX, thumbOffsetY)
        }
    }
}

private fun Modifier.slideOnKeyEvents(
    enabled: Boolean,
    state: SliderState,
    reverseDirection: Boolean,
    onValueChangeState: (Float) -> Unit,
    onValueChangeFinishedState: (() -> Unit)?,
    isVertical: Boolean,
): Modifier {
    require(state.steps >= 0) { "steps should be >= 0" }
    return this.onKeyEvent {
        if (!enabled) return@onKeyEvent false
        val steps = state.steps
        val trackRange = state.trackRange
        val value = state.value
        when (it.type) {
            KeyEventType.KeyDown -> {
                val rangeLength = abs(trackRange.endInclusive - trackRange.start)
                // When steps == 0, it means that a user is not limited by a step length (delta)
                // when using touch or mouse. But it is not possible to adjust the value
                // continuously when using keyboard buttons - the delta has to be discrete.
                // In this case, 1% of the trackRange seems to make sense.
                val actualSteps = if (steps > 0) steps + 1 else 100

Sources: [live-androidx-material3-material3-material3-slider-lines-1081-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1116–1150)

                val delta = rangeLength / actualSteps
                val sign = if (reverseDirection) -1 else 1

                if ((it.key == Key.MoveHome) || (it.key == Key.NumPadMoveHome)) {
                    onValueChangeState(trackRange.start)
                    return@onKeyEvent true
                } else if ((it.key == Key.MoveEnd) || (it.key == Key.NumPadMoveEnd)) {
                    onValueChangeState(trackRange.endInclusive)
                    return@onKeyEvent true
                }
                if (isVertical) {
                    when (it.key) {
                        Key.DirectionUp,
                        Key.NumPadDirectionUp -> {
                            onValueChangeState((value - sign * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        Key.DirectionDown,
                        Key.NumPadDirectionDown -> {
                            onValueChangeState((value + sign * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        Key.PageUp,
                        Key.NumPadPageUp -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState((value - page * sign * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        Key.PageDown,
                        Key.NumPadPageDown -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState((value + page * sign * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        else -> return@onKeyEvent false

Sources: [live-androidx-material3-material3-material3-slider-lines-1116-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1151–1185)

                    }
                } else {
                    when (it.key) {
                        Key.DirectionRight,
                        Key.NumPadDirectionRight -> {
                            onValueChangeState((value + sign * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        Key.DirectionLeft,
                        Key.NumPadDirectionLeft -> {
                            onValueChangeState((value - sign * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        Key.PageUp,
                        Key.NumPadPageUp -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState((value + page * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        Key.PageDown,
                        Key.NumPadPageDown -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState((value - page * delta).coerceIn(trackRange))
                            return@onKeyEvent true
                        }
                        else -> return@onKeyEvent false
                    }
                }
            }

            KeyEventType.KeyUp -> {
                if (isVertical) {
                    when (it.key) {
                        Key.DirectionUp,
                        Key.NumPadDirectionUp,

Sources: [live-androidx-material3-material3-material3-slider-lines-1151-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1186–1220)

                        Key.DirectionDown,
                        Key.NumPadDirectionDown,
                        Key.MoveHome,
                        Key.NumPadMoveHome,
                        Key.MoveEnd,
                        Key.NumPadMoveEnd,
                        Key.PageUp,
                        Key.NumPadPageUp,
                        Key.PageDown,
                        Key.NumPadPageDown -> {
                            onValueChangeFinishedState?.invoke()
                            return@onKeyEvent true
                        }
                        else -> return@onKeyEvent false
                    }
                } else {
                    when (it.key) {
                        Key.DirectionRight,
                        Key.NumPadDirectionRight,
                        Key.DirectionLeft,
                        Key.NumPadDirectionLeft,
                        Key.MoveHome,
                        Key.NumPadMoveHome,
                        Key.MoveEnd,
                        Key.NumPadMoveEnd,
                        Key.PageUp,
                        Key.NumPadPageUp,
                        Key.PageDown,
                        Key.NumPadPageDown -> {
                            onValueChangeFinishedState?.invoke()
                            return@onKeyEvent true
                        }
                        else -> return@onKeyEvent false
                    }
                }

Sources: [live-androidx-material3-material3-material3-slider-lines-1186-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1221–1255)

            }

            else -> return@onKeyEvent false
        }
    }
}

private fun Modifier.rangeSliderOnKeyEvents(
    enabled: Boolean,
    state: RangeSliderState,
    isStartThumb: Boolean,
    reverseDirection: Boolean,
    onValueChangeState: (SliderRange) -> Unit,
    onValueChangeFinishedState: (() -> Unit)?,
): Modifier {
    require(state.steps >= 0) { "steps should be >= 0" }
    return this.onKeyEvent {
        if (!enabled) return@onKeyEvent false
        val steps = state.steps
        val trackRange = state.trackRange
        val valueStart = state.startValue
        val valueEnd = state.endValue
        when (it.type) {
            KeyEventType.KeyDown -> {
                val rangeLength = abs(trackRange.endInclusive - trackRange.start)
                // When steps == 0, it means that a user is not limited by a step length (delta)
                // when using touch or mouse. But it is not possible to adjust the value
                // continuously when using keyboard buttons - the delta has to be discrete.
                // In this case, 1% of the trackRange seems to make sense.
                val actualSteps = if (steps > 0) steps + 1 else 100
                val delta = rangeLength / actualSteps
                val sign = if (reverseDirection) -1 else 1

                if (isStartThumb) {
                    val coerceInRange = trackRange.start..valueEnd

Sources: [live-androidx-material3-material3-material3-slider-lines-1221-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1256–1290)

                    when (it.key) {
                        Key.DirectionRight,
                        Key.NumPadDirectionRight -> {
                            onValueChangeState(
                                SliderRange(
                                    (valueStart + sign * delta).coerceIn(coerceInRange),
                                    valueEnd,
                                )
                            )
                            return@onKeyEvent true
                        }

                        Key.DirectionLeft,
                        Key.NumPadDirectionLeft -> {
                            onValueChangeState(
                                SliderRange(
                                    (valueStart - sign * delta).coerceIn(coerceInRange),
                                    valueEnd,
                                )
                            )
                            return@onKeyEvent true
                        }

                        Key.PageUp,
                        Key.NumPadPageUp -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState(
                                SliderRange(
                                    (valueStart + page * delta).coerceIn(coerceInRange),
                                    valueEnd,
                                )
                            )
                            return@onKeyEvent true
                        }


Sources: [live-androidx-material3-material3-material3-slider-lines-1256-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1291–1325)

                        Key.PageDown,
                        Key.NumPadPageDown -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState(
                                SliderRange(
                                    (valueStart - page * delta).coerceIn(coerceInRange),
                                    valueEnd,
                                )
                            )
                            return@onKeyEvent true
                        }

                        Key.MoveHome,
                        Key.NumPadMoveHome -> {
                            onValueChangeState(SliderRange(trackRange.start, valueEnd))
                            return@onKeyEvent true
                        }

                        Key.MoveEnd,
                        Key.NumPadMoveEnd -> {
                            onValueChangeState(SliderRange(valueEnd, valueEnd))
                            return@onKeyEvent true
                        }

                        else -> return@onKeyEvent false
                    }
                } else {
                    val coerceInRange = valueStart..trackRange.endInclusive
                    when (it.key) {
                        Key.DirectionRight,
                        Key.NumPadDirectionRight -> {
                            onValueChangeState(
                                SliderRange(
                                    valueStart,
                                    (valueEnd + sign * delta).coerceIn(coerceInRange),

Sources: [live-androidx-material3-material3-material3-slider-lines-1291-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1326–1360)

                                )
                            )

                            return@onKeyEvent true
                        }

                        Key.DirectionLeft,
                        Key.NumPadDirectionLeft -> {
                            onValueChangeState(
                                SliderRange(
                                    valueStart,
                                    (valueEnd - sign * delta).coerceIn(coerceInRange),
                                )
                            )

                            return@onKeyEvent true
                        }

                        Key.PageUp,
                        Key.NumPadPageUp -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState(
                                SliderRange(
                                    valueStart,
                                    (valueEnd + page * delta).coerceIn(coerceInRange),
                                )
                            )
                            return@onKeyEvent true
                        }

                        Key.PageDown,
                        Key.NumPadPageDown -> {
                            val page = (actualSteps / 10).coerceIn(1, 10)
                            onValueChangeState(
                                SliderRange(

Sources: [live-androidx-material3-material3-material3-slider-lines-1326-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1361–1395)

                                    valueStart,
                                    (valueEnd - page * delta).coerceIn(coerceInRange),
                                )
                            )
                            return@onKeyEvent true
                        }

                        Key.MoveHome,
                        Key.NumPadMoveHome -> {
                            onValueChangeState(SliderRange(valueStart, valueStart))
                            return@onKeyEvent true
                        }

                        Key.MoveEnd,
                        Key.NumPadMoveEnd -> {
                            onValueChangeState(SliderRange(valueStart, trackRange.endInclusive))
                            return@onKeyEvent true
                        }

                        else -> return@onKeyEvent false
                    }
                }
            }

            KeyEventType.KeyUp -> {
                when (it.key) {
                    Key.DirectionRight,
                    Key.NumPadDirectionRight,
                    Key.DirectionLeft,
                    Key.NumPadDirectionLeft,
                    Key.MoveHome,
                    Key.NumPadMoveHome,
                    Key.MoveEnd,
                    Key.NumPadMoveEnd,
                    Key.PageUp,

Sources: [live-androidx-material3-material3-material3-slider-lines-1361-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1396–1430)

                    Key.NumPadPageUp,
                    Key.PageDown,
                    Key.NumPadPageDown -> {
                        onValueChangeFinishedState?.invoke()
                        return@onKeyEvent true
                    }
                    else -> return@onKeyEvent false
                }
            }

            else -> return@onKeyEvent false
        }
    }
}

@Composable
private fun RangeSliderImpl(
    modifier: Modifier,
    state: RangeSliderState,
    enabled: Boolean,
    onValueChange: (ClosedFloatingPointRange<Float>) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
    startThumbInteractionSource: MutableInteractionSource,
    endThumbInteractionSource: MutableInteractionSource,
    startThumb: @Composable ((RangeSliderState) -> Unit),
    endThumb: @Composable ((RangeSliderState) -> Unit),
    track: @Composable ((RangeSliderState) -> Unit),
) {
    val onRangeValueChange: (SliderRange) -> Unit = { onValueChange(it.start..it.endInclusive) }
    state.isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val isStartFocused by startThumbInteractionSource.collectIsFocusedAsState()
    val isEndFocused by endThumbInteractionSource.collectIsFocusedAsState()
    state.isStartFocused = isStartFocused
    state.isEndFocused = isEndFocused


Sources: [live-androidx-material3-material3-material3-slider-lines-1396-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 141–175)

import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.launch

/**
 * [Material Design slider](https://m3.material.io/components/sliders/overview)
 *
 * Sliders allow users to make selections from a range of values.
 *
 * It uses [SliderDefaults.Thumb] and [SliderDefaults.Track] as the thumb and track.
 *
 * Sliders reflect a range of values along a horizontal bar, from which users may select a single
 * value. They are ideal for adjusting settings such as volume, brightness, or applying image
 * filters.
 *
 * ![Sliders
 * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flqe2zb2b-1.png?alt=media)
 *
 * Use continuous sliders to allow users to make meaningful selections that don’t require a specific
 * value:
 *
 * @sample androidx.compose.material3.samples.SliderSample
 *
 * You can allow the user to choose only between predefined set of values by specifying the amount
 * of steps between min and max values:
 *
 * @sample androidx.compose.material3.samples.StepsSliderSample
 * @param value current value of the slider. If outside of [valueRange] provided, value will be
 *   coerced to this range.
 * @param onValueChange callback in which value should be updated
 * @param modifier the [Modifier] to be applied to this slider

Sources: [live-androidx-material3-material3-material3-slider-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1431–1465)

    val pressDrag =
        Modifier.rangeSliderPressDragModifier(
            state,
            startThumbInteractionSource,
            endThumbInteractionSource,
            enabled,
            onRangeValueChange,
            onValueChangeFinished,
        )

    val startContentDescription = getString(Strings.SliderRangeStart)
    val endContentDescription = getString(Strings.SliderRangeEnd)

    val isInsetFocusRing =
        LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing

    val startThumbFocusRingModifier =
        if (isInsetFocusRing) {
            Modifier.indication(
                    interactionSource = startThumbInteractionSource,
                    indication =
                        ripple(
                            focusRingShape = SliderTokens.HandleShape.value,
                            enablePressIndication = false,
                            enableFocusIndication = true,
                            enableDragIndication = false,
                            enableHoverIndication = false,
                        ),
                )
                .padding(if (isStartFocused) insetFocusRingPadding else 0.dp)
        } else {
            Modifier
        }

    val endThumbFocusRingModifier =

Sources: [live-androidx-material3-material3-material3-slider-lines-1431-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1466–1500)

        if (isInsetFocusRing) {
            Modifier.indication(
                    interactionSource = endThumbInteractionSource,
                    indication =
                        ripple(
                            focusRingShape = SliderTokens.HandleShape.value,
                            enablePressIndication = false,
                            enableFocusIndication = true,
                            enableDragIndication = false,
                            enableHoverIndication = false,
                        ),
                )
                .padding(if (isEndFocused) insetFocusRingPadding else 0.dp)
        } else {
            Modifier
        }

    val density = LocalDensity.current

    Layout(
        {
            Box(
                modifier =
                    Modifier.layoutId(RangeSliderComponents.STARTTHUMB)
                        .then(startThumbFocusRingModifier)
                        .wrapContentWidth()
                        .onSizeChanged {
                            val padding =
                                if (isInsetFocusRing && isStartFocused) {
                                    with(density) { (insetFocusRingPadding * 2).roundToPx() }
                                } else {
                                    0
                                }
                            state.startThumbWidth = (it.width - padding).toFloat()
                            state.startThumbHeight = (it.height - padding).toFloat()

Sources: [live-androidx-material3-material3-material3-slider-lines-1466-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1501–1535)

                        }
                        .rangeSliderStartThumbSemantics(
                            state,
                            enabled,
                            onRangeValueChange,
                            onValueChangeFinished,
                        )
                        .semantics(mergeDescendants = true) {
                            contentDescription = startContentDescription
                        }
                        .rangeSliderOnKeyEvents(
                            enabled,
                            state,
                            true,
                            state.isRtl,
                            onRangeValueChange,
                            onValueChangeFinished,
                        )
                        .focusable(enabled, startThumbInteractionSource)
                        // Thumb content is decorative; clear it so the content description
                        // stays on this adjustable node instead of a separate one.
                        .clearAndSetSemantics {}
            ) {
                startThumb(state)
            }
            Box(
                modifier =
                    Modifier.layoutId(RangeSliderComponents.ENDTHUMB)
                        .then(endThumbFocusRingModifier)
                        .wrapContentWidth()
                        .onSizeChanged {
                            val padding =
                                if (isInsetFocusRing && isEndFocused) {
                                    with(density) { (insetFocusRingPadding * 2).roundToPx() }
                                } else {

Sources: [live-androidx-material3-material3-material3-slider-lines-1501-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1536–1570)

                                    0
                                }
                            state.endThumbWidth = (it.width - padding).toFloat()
                            state.endThumbHeight = (it.height - padding).toFloat()
                        }
                        .rangeSliderEndThumbSemantics(
                            state,
                            enabled,
                            onRangeValueChange,
                            onValueChangeFinished,
                        )
                        .semantics(mergeDescendants = true) {
                            contentDescription = endContentDescription
                        }
                        .rangeSliderOnKeyEvents(
                            enabled,
                            state,
                            false,
                            state.isRtl,
                            onRangeValueChange,
                            onValueChangeFinished,
                        )
                        .focusable(enabled, endThumbInteractionSource)
                        // Thumb content is decorative; clear it so the content description
                        // stays on this adjustable node instead of a separate one.
                        .clearAndSetSemantics {}
            ) {
                endThumb(state)
            }
            Box(modifier = Modifier.layoutId(RangeSliderComponents.TRACK)) { track(state) }
        },
        modifier =
            modifier
                .minimumInteractiveComponentSize()
                .requiredSizeIn(minWidth = ThumbWidth, minHeight = TrackHeight)

Sources: [live-androidx-material3-material3-material3-slider-lines-1536-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1571–1605)

                .then(pressDrag),
    ) { measurables, constraints ->
        val startTrackPadding =
            if (isInsetFocusRing && isStartFocused) insetFocusRingPadding.roundToPx() else 0
        val endTrackPadding =
            if (isInsetFocusRing && isEndFocused) insetFocusRingPadding.roundToPx() else 0

        val startThumbPlaceable =
            measurables
                .fastFirst { it.layoutId == RangeSliderComponents.STARTTHUMB }
                .measure(constraints)

        val endThumbPlaceable =
            measurables
                .fastFirst { it.layoutId == RangeSliderComponents.ENDTHUMB }
                .measure(constraints)

        val trackPlaceable =
            measurables
                .fastFirst { it.layoutId == RangeSliderComponents.TRACK }
                .measure(
                    constraints
                        .offset(
                            horizontal =
                                -(startThumbPlaceable.width - 2 * startTrackPadding +
                                    endThumbPlaceable.width - 2 * endTrackPadding) / 2
                        )
                        .copy(minHeight = 0)
                )

        val sliderWidth =
            trackPlaceable.width +
                (startThumbPlaceable.width - 2 * startTrackPadding + endThumbPlaceable.width -
                    2 * endTrackPadding) / 2
        val sliderHeight =

Sources: [live-androidx-material3-material3-material3-slider-lines-1571-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1606–1640)

            maxOf(
                trackPlaceable.height,
                startThumbPlaceable.height - 2 * startTrackPadding,
                endThumbPlaceable.height - 2 * endTrackPadding,
            )

        state.totalWidth = sliderWidth

        state.updateMinMaxPx()

        val trackOffsetX = startThumbPlaceable.width / 2 - startTrackPadding
        val trackCornerSize =
            trackPlaceable[CornerSizeAlignmentLine].let {
                if (it != AlignmentLine.Unspecified) it else 0
            }

        // When start thumb and end thumb have different widths,
        // we need to add a correction for the centering of the slider.
        val startThumbCoreWidth = startThumbPlaceable.width - 2 * startTrackPadding
        val endThumbCoreWidth = endThumbPlaceable.width - 2 * endTrackPadding
        val endCorrection = (startThumbCoreWidth - endThumbCoreWidth) / 2
        val trackOffsetY = (sliderHeight - trackPlaceable.height) / 2
        val startThumbOffsetY = (sliderHeight - startThumbPlaceable.height) / 2
        val endThumbOffsetY = (sliderHeight - endThumbPlaceable.height) / 2

        layout(sliderWidth, sliderHeight) {
            val startValueAsFraction = state.coercedStartValueAsFraction
            val isStartOnFirstOrLastStep =
                startValueAsFraction == state.tickFractions.firstOrNull() ||
                    startValueAsFraction == state.tickFractions.lastOrNull()
            val endValueAsFraction = state.coercedEndValueAsFraction
            val isEndOnFirstOrLastStep =
                endValueAsFraction == state.tickFractions.firstOrNull() ||
                    endValueAsFraction == state.tickFractions.lastOrNull()


Sources: [live-androidx-material3-material3-material3-slider-lines-1606-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1641–1675)

            val startThumbOffsetX =
                if (state.steps > 0 && !isStartOnFirstOrLastStep) {
                    ((trackPlaceable.width - trackCornerSize * 2) * startValueAsFraction)
                        .roundToInt() + trackCornerSize
                } else {
                    (trackPlaceable.width * startValueAsFraction).roundToInt()
                }
            val endThumbOffsetX =
                if (state.steps > 0 && !isEndOnFirstOrLastStep) {
                    ((trackPlaceable.width - trackCornerSize * 2) * endValueAsFraction +
                            endCorrection)
                        .roundToInt() + trackCornerSize
                } else {
                    (trackPlaceable.width * endValueAsFraction + endCorrection).roundToInt()
                }

            trackPlaceable.placeRelative(trackOffsetX, trackOffsetY)
            startThumbPlaceable.placeRelative(
                startThumbOffsetX - startTrackPadding,
                startThumbOffsetY,
            )
            endThumbPlaceable.placeRelative(endThumbOffsetX - endTrackPadding, endThumbOffsetY)
        }
    }
}

/** Object to hold defaults used by [Slider] */
@Stable
public object SliderDefaults {

    /**
     * Creates a [SliderColors] that represents the different colors used in parts of the [Slider]
     * in different states.
     */
    @Composable public fun colors(): SliderColors = MaterialTheme.colorScheme.defaultSliderColors

Sources: [live-androidx-material3-material3-material3-slider-lines-1641-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1676–1710)


    /**
     * Creates a [SliderColors] that represents the different colors used in parts of the [Slider]
     * in different states.
     *
     * For the name references below the words "active" and "inactive" are used. Active part of the
     * slider is filled with progress, so if slider's progress is 30% out of 100%, left (or right in
     * RTL) 30% of the track will be active, while the rest is inactive.
     *
     * @param thumbColor thumb color when enabled
     * @param activeTrackColor color of the track in the part that is "active", meaning that the
     *   thumb is ahead of it
     * @param activeTickColor colors to be used to draw tick marks on the active track, if `steps`
     *   is specified
     * @param inactiveTrackColor color of the track in the part that is "inactive", meaning that the
     *   thumb is before it
     * @param inactiveTickColor colors to be used to draw tick marks on the inactive track, if
     *   `steps` are specified on the Slider is specified
     * @param disabledThumbColor thumb colors when disabled
     * @param disabledActiveTrackColor color of the track in the "active" part when the Slider is
     *   disabled
     * @param disabledActiveTickColor colors to be used to draw tick marks on the active track when
     *   Slider is disabled and when `steps` are specified on it
     * @param disabledInactiveTrackColor color of the track in the "inactive" part when the Slider
     *   is disabled
     * @param disabledInactiveTickColor colors to be used to draw tick marks on the inactive part of
     *   the track when Slider is disabled and when `steps` are specified on it
     */
    @Composable
    public fun colors(
        thumbColor: Color = Color.Unspecified,
        activeTrackColor: Color = Color.Unspecified,
        activeTickColor: Color = Color.Unspecified,
        inactiveTrackColor: Color = Color.Unspecified,
        inactiveTickColor: Color = Color.Unspecified,

Sources: [live-androidx-material3-material3-material3-slider-lines-1676-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1711–1745)

        disabledThumbColor: Color = Color.Unspecified,
        disabledActiveTrackColor: Color = Color.Unspecified,
        disabledActiveTickColor: Color = Color.Unspecified,
        disabledInactiveTrackColor: Color = Color.Unspecified,
        disabledInactiveTickColor: Color = Color.Unspecified,
    ): SliderColors =
        MaterialTheme.colorScheme.defaultSliderColors.copy(
            thumbColor = thumbColor,
            activeTrackColor = activeTrackColor,
            activeTickColor = activeTickColor,
            inactiveTrackColor = inactiveTrackColor,
            inactiveTickColor = inactiveTickColor,
            disabledThumbColor = disabledThumbColor,
            disabledActiveTrackColor = disabledActiveTrackColor,
            disabledActiveTickColor = disabledActiveTickColor,
            disabledInactiveTrackColor = disabledInactiveTrackColor,
            disabledInactiveTickColor = disabledInactiveTickColor,
        )

    internal val ColorScheme.defaultSliderColors: SliderColors
        get() {
            return defaultSliderColorsCached
                ?: SliderColors(
                        thumbColor = fromToken(SliderTokens.HandleColor),
                        activeTrackColor = fromToken(SliderTokens.ActiveTrackColor),
                        activeTickColor = fromToken(SliderTokens.InactiveTrackColor),
                        inactiveTrackColor = fromToken(SliderTokens.InactiveTrackColor),
                        inactiveTickColor = fromToken(SliderTokens.ActiveTrackColor),
                        disabledThumbColor =
                            fromToken(SliderTokens.DisabledHandleColor)
                                .copy(alpha = SliderTokens.DisabledHandleOpacity)
                                .compositeOver(surface),
                        disabledActiveTrackColor =
                            fromToken(SliderTokens.DisabledActiveTrackColor)
                                .copy(alpha = SliderTokens.DisabledActiveTrackOpacity),

Sources: [live-androidx-material3-material3-material3-slider-lines-1711-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1746–1780)

                        disabledActiveTickColor =
                            fromToken(SliderTokens.DisabledInactiveTrackColor)
                                .copy(alpha = SliderTokens.DisabledInactiveTrackOpacity),
                        disabledInactiveTrackColor =
                            fromToken(SliderTokens.DisabledInactiveTrackColor)
                                .copy(alpha = SliderTokens.DisabledInactiveTrackOpacity),
                        disabledInactiveTickColor =
                            fromToken(SliderTokens.DisabledActiveTrackColor)
                                .copy(alpha = SliderTokens.DisabledActiveTrackOpacity),
                    )
                    .also { defaultSliderColorsCached = it }
        }

    /**
     * The Default thumb for [Slider] and [RangeSlider]
     *
     * @param interactionSource the [MutableInteractionSource] representing the stream of
     *   [Interaction]s for this thumb. You can create and pass in your own `remember`ed instance to
     *   observe
     * @param modifier the [Modifier] to be applied to the thumb.
     * @param colors [SliderColors] that will be used to resolve the colors used for this thumb in
     *   different states. See [SliderDefaults.colors].
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     * @param thumbSize the size of the thumb.
     */
    @Composable
    public fun Thumb(
        interactionSource: MutableInteractionSource,
        modifier: Modifier = Modifier,
        colors: SliderColors = colors(),
        enabled: Boolean = true,
        thumbSize: DpSize = ThumbSize,
    ): Unit =

Sources: [live-androidx-material3-material3-material3-slider-lines-1746-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 176–210)

 * @param enabled controls the enabled state of this slider. When `false`, this component will not
 *   respond to user input, and it will appear visually disabled and disabled to accessibility
 *   services.
 * @param valueRange range of values that this slider can take. The passed [value] will be coerced
 *   to this range.
 * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
 *   of [valueRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
 *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
 *   continuously and allow any value from the range. Must not be negative.
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the slider value (use [onValueChange] instead), but rather to know when the user has
 *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
 *   called on every step.
 * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
 *   different states. See [SliderDefaults.colors].
 * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
 *   for this slider. You can create and pass in your own `remember`ed instance to observe
 *   [Interaction]s and customize the appearance / behavior of this slider in different states.
 */
@Deprecated(
    message =
        "Use the Slider overload that accepts SliderState, onValueChange, and onValueChangeFinished instead.",
    replaceWith =
        ReplaceWith(
            "Slider(state = rememberSliderState(value, steps, trackRange = valueRange), onValueChange = onValueChange, modifier = modifier, enabled = enabled, onValueChangeFinished = onValueChangeFinished, colors = colors, interactionSource = interactionSource)"
        ),
)
@Composable
public fun Slider(
    value: Float,
    onValueChange: (Float) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
    @IntRange(from = 0) steps: Int = 0,

Sources: [live-androidx-material3-material3-material3-slider-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1781–1815)

        Thumb(
            interactionSource = interactionSource,
            modifier = modifier,
            colors = colors,
            enabled = enabled,
            thumbSize = thumbSize,
            isVertical = false,
        )

    /**
     * The Default thumb for [Slider], [VerticalSlider] and [RangeSlider]
     *
     * @param interactionSource the [MutableInteractionSource] representing the stream of
     *   [Interaction]s for this thumb. You can create and pass in your own `remember`ed instance to
     *   observe
     * @param isVertical whether the slider that this thumb is being used in is a [VerticalSlider].
     * @param modifier the [Modifier] to be applied to the thumb.
     * @param colors [SliderColors] that will be used to resolve the colors used for this thumb in
     *   different states. See [SliderDefaults.colors].
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     * @param thumbSize the size of the thumb.
     */
    @Composable
    public fun Thumb(
        interactionSource: MutableInteractionSource,
        isVertical: Boolean,
        modifier: Modifier = Modifier,
        colors: SliderColors = colors(),
        enabled: Boolean = true,
        thumbSize: DpSize = if (isVertical) VerticalThumbSize else ThumbSize,
    ): Unit =
        ThumbContent(
            interactionSource = interactionSource,

Sources: [live-androidx-material3-material3-material3-slider-lines-1781-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1816–1850)

            modifier = modifier,
            colors = colors,
            enabled = enabled,
            thumbSize = thumbSize,
            isVertical = isVertical,
        )

    /**
     * The Default track for [Slider] and [RangeSlider]
     *
     * @param sliderPositions [SliderPositions] which is used to obtain the current active track and
     *   the tick positions if the slider is discrete.
     * @param modifier the [Modifier] to be applied to the track.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     */
    @Suppress("DEPRECATION")
    @Composable
    @Deprecated("Use version that supports slider state")
    public fun Track(
        sliderPositions: SliderPositions,
        modifier: Modifier = Modifier,
        colors: SliderColors = colors(),
        enabled: Boolean = true,
    ) {
        val inactiveTrackColor = colors.trackColor(enabled, active = false)
        val activeTrackColor = colors.trackColor(enabled, active = true)
        val inactiveTickColor = colors.tickColor(enabled, active = false)
        val activeTickColor = colors.tickColor(enabled, active = true)
        Canvas(modifier.fillMaxWidth().height(TrackHeight)) {
            val isRtl = layoutDirection == LayoutDirection.Rtl
            val sliderLeft = Offset(0f, center.y)

Sources: [live-androidx-material3-material3-material3-slider-lines-1816-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1851–1885)

            val sliderRight = Offset(size.width, center.y)
            val sliderStart = if (isRtl) sliderRight else sliderLeft
            val sliderEnd = if (isRtl) sliderLeft else sliderRight
            val tickSize = TickSize.toPx()
            val trackStrokeWidth = TrackHeight.toPx()
            drawLine(inactiveTrackColor, sliderStart, sliderEnd, trackStrokeWidth, StrokeCap.Round)
            val sliderValueEnd =
                Offset(
                    sliderStart.x +
                        (sliderEnd.x - sliderStart.x) * sliderPositions.activeRange.endInclusive,
                    center.y,
                )

            val sliderValueStart =
                Offset(
                    sliderStart.x +
                        (sliderEnd.x - sliderStart.x) * sliderPositions.activeRange.start,
                    center.y,
                )

            drawLine(
                activeTrackColor,
                sliderValueStart,
                sliderValueEnd,
                trackStrokeWidth,
                StrokeCap.Round,
            )
            sliderPositions.tickFractions
                .groupBy {
                    it > sliderPositions.activeRange.endInclusive ||
                        it < sliderPositions.activeRange.start
                }
                .forEach { (outsideFraction, list) ->
                    drawPoints(
                        list.fastMap { Offset(lerp(sliderStart, sliderEnd, it).x, center.y) },

Sources: [live-androidx-material3-material3-material3-slider-lines-1851-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1886–1920)

                        PointMode.Points,
                        (if (outsideFraction) inactiveTickColor else activeTickColor),
                        tickSize,
                        StrokeCap.Round,
                    )
                }
        }
    }

    /**
     * The Default track for [Slider]
     *
     * @param sliderState [SliderState] which is used to obtain the current active track.
     * @param modifier the [Modifier] to be applied to the track.
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param drawStopIndicator lambda that will be called to draw the stop indicator at the end of
     *   the track.
     * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
     * @param thumbTrackGapSize size of the gap between the thumb and the track.
     * @param trackInsideCornerSize size of the corners towards the thumb when a gap is set.
     */
    @Composable
    public fun Track(
        sliderState: SliderState,
        modifier: Modifier = Modifier,
        enabled: Boolean = true,
        colors: SliderColors = colors(),
        drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
            drawStopIndicator(
                offset = it,
                color = colors.trackColor(enabled, active = true),

Sources: [live-androidx-material3-material3-material3-slider-lines-1886-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1921–1955)

                size = TrackStopIndicatorSize,
            )
        },
        drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
            drawStopIndicator(offset = offset, color = color, size = TickSize)
        },
        thumbTrackGapSize: Dp = ThumbTrackGapSize,
        trackInsideCornerSize: Dp = TrackInsideCornerSize,
    ) {
        TrackImpl(
            sliderState = sliderState,
            trackCornerSize = Dp.Unspecified,
            modifier = modifier,
            enabled = enabled,
            colors = colors,
            drawStopIndicator = drawStopIndicator,
            drawTick = drawTick,
            thumbTrackGapSize = thumbTrackGapSize,
            trackInsideCornerSize = trackInsideCornerSize,
            enableCornerShrinking = false,
            isCentered = false,
        )
    }

    /**
     * The Default track for [Slider] and [VerticalSlider]
     *
     * This track has a different corner treatment where the corner size decreases as the thumb gets
     * closer.
     *
     * @param sliderState [SliderState] which is used to obtain the current active track.
     * @param trackCornerSize size of the external corners.
     * @param modifier the [Modifier] to be applied to the track.
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to

Sources: [live-androidx-material3-material3-material3-slider-lines-1921-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1956–1990)

     *   accessibility services.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param drawStopIndicator lambda that will be called to draw the stop indicator at the end of
     *   the track.
     * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
     * @param thumbTrackGapSize size of the gap between the thumb and the track.
     * @param trackInsideCornerSize size of the corners towards the thumb when a gap is set.
     */
    @Composable
    public fun Track(
        sliderState: SliderState,
        trackCornerSize: Dp,
        modifier: Modifier = Modifier,
        enabled: Boolean = true,
        colors: SliderColors = colors(),
        drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
            drawStopIndicator(
                offset = it,
                color = colors.trackColor(enabled, active = true),
                size = TrackStopIndicatorSize,
            )
        },
        drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
            drawStopIndicator(offset = offset, color = color, size = TickSize)
        },
        thumbTrackGapSize: Dp = ThumbTrackGapSize,
        trackInsideCornerSize: Dp = TrackInsideCornerSize,
    ) {
        TrackImpl(
            sliderState = sliderState,
            trackCornerSize = trackCornerSize,
            modifier = modifier,
            enabled = enabled,
            colors = colors,

Sources: [live-androidx-material3-material3-material3-slider-lines-1956-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 1991–2025)

            drawStopIndicator = drawStopIndicator,
            drawTick = drawTick,
            thumbTrackGapSize = thumbTrackGapSize,
            trackInsideCornerSize = trackInsideCornerSize,
            enableCornerShrinking = true,
            isCentered = false,
        )
    }

    /**
     * The Default centered track for [Slider] and [VerticalSlider]
     *
     * This track starts from the center of the slider.
     *
     * @param sliderState [SliderState] which is used to obtain the current active track.
     * @param modifier the [Modifier] to be applied to the track.
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param drawStopIndicator lambda that will be called to draw the stop indicator at the end of
     *   the track.
     * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
     * @param thumbTrackGapSize size of the gap between the thumb and the track.
     * @param trackInsideCornerSize size of the corners towards the thumb when a gap is set.
     * @param trackCornerSize size of the external corners.
     */
    @Composable
    public fun CenteredTrack(
        sliderState: SliderState,
        modifier: Modifier = Modifier,
        enabled: Boolean = true,
        colors: SliderColors = colors(),
        drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {

Sources: [live-androidx-material3-material3-material3-slider-lines-1991-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2026–2060)

            drawStopIndicator(
                offset = it,
                color = colors.trackColor(enabled, active = true),
                size = TrackStopIndicatorSize,
            )
        },
        drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
            drawStopIndicator(offset = offset, color = color, size = TickSize)
        },
        thumbTrackGapSize: Dp = ThumbTrackGapSize,
        trackInsideCornerSize: Dp = TrackInsideCornerSize,
        trackCornerSize: Dp = Dp.Unspecified,
    ) {
        TrackImpl(
            sliderState = sliderState,
            trackCornerSize = trackCornerSize,
            modifier = modifier,
            enabled = enabled,
            colors = colors,
            drawStopIndicator = drawStopIndicator,
            drawTick = drawTick,
            thumbTrackGapSize = thumbTrackGapSize,
            trackInsideCornerSize = trackInsideCornerSize,
            enableCornerShrinking = true,
            isCentered = true,
        )
    }

    @Composable
    private fun TrackImpl(
        sliderState: SliderState,
        trackCornerSize: Dp,
        modifier: Modifier,
        enabled: Boolean,
        colors: SliderColors,

Sources: [live-androidx-material3-material3-material3-slider-lines-2026-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2061–2095)

        drawStopIndicator: (DrawScope.(Offset) -> Unit)?,
        drawTick: DrawScope.(Offset, Color) -> Unit,
        thumbTrackGapSize: Dp,
        trackInsideCornerSize: Dp,
        enableCornerShrinking: Boolean,
        isCentered: Boolean,
    ) {
        val orientation = sliderState.orientation
        val reverseVerticalDirection = sliderState.reverseVerticalDirection
        val inactiveTrackColor = colors.trackColor(enabled = enabled, active = false)
        val activeTrackColor = colors.trackColor(enabled = enabled, active = true)
        val inactiveTickColor = colors.tickColor(enabled = enabled, active = false)
        val activeTickColor = colors.tickColor(enabled = enabled, active = true)
        val isInsetFocusRing =
            LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing
        val focusPadding =
            if (isInsetFocusRing && sliderState.isFocused) insetFocusRingPadding else 0.dp
        Canvas(
            if (orientation == Vertical) {
                    modifier.width(TrackHeight).fillMaxHeight().let {
                        if (reverseVerticalDirection) it.scale(1f, -1f) else it
                    }
                } else {
                    modifier.fillMaxWidth().height(TrackHeight)
                }
                .then(
                    Modifier.layout { measurable, constraints ->
                        val placeable = measurable.measure(constraints)
                        val cornerSize =
                            if (trackCornerSize == Dp.Unspecified) {
                                if (orientation == Vertical) {
                                    placeable.width / 2
                                } else {
                                    placeable.height / 2
                                }

Sources: [live-androidx-material3-material3-material3-slider-lines-2061-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2096–2130)

                            } else {
                                trackCornerSize.roundToPx()
                            }
                        layout(
                            width = placeable.width,
                            height = placeable.height,
                            alignmentLines = mapOf(CornerSizeAlignmentLine to cornerSize),
                        ) {
                            placeable.place(0, 0)
                        }
                    }
                )
        ) {
            val cornerSize: Float =
                if (trackCornerSize == Dp.Unspecified) {
                    if (orientation == Vertical) {
                        size.width / 2
                    } else {
                        size.height / 2
                    }
                } else {
                    trackCornerSize.toPx()
                }
            val isThumbBeforeCenter = sliderState.coercedValueAsFraction < 0.5f
            val isThumbAfterCenter = sliderState.coercedValueAsFraction > 0.5f
            val startThumbWidth =
                if (isCentered && !isThumbAfterCenter) {
                    sliderState.thumbWidth.toDp()
                } else {
                    0.dp
                }
            val startThumbHeight =
                if (isCentered && !isThumbAfterCenter) {
                    sliderState.thumbHeight.toDp()
                } else {

Sources: [live-androidx-material3-material3-material3-slider-lines-2096-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 211–245)

    onValueChangeFinished: (() -> Unit)? = null,
    colors: SliderColors = SliderDefaults.colors(),
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
) {
    val state = remember(steps, valueRange) { SliderState(value, steps, valueRange) }
    state.value = value

    Slider(
        state = state,
        onValueChange = onValueChange,
        modifier = modifier,
        enabled = enabled,
        onValueChangeFinished = onValueChangeFinished,
        colors = colors,
        interactionSource = interactionSource,
        thumb = {
            SliderDefaults.Thumb(
                interactionSource = interactionSource,
                colors = colors,
                enabled = enabled,
            )
        },
        track = { sliderState ->
            SliderDefaults.Track(colors = colors, enabled = enabled, sliderState = sliderState)
        },
    )
}

/**
 * [Material Design slider](https://m3.material.io/components/sliders/overview)
 *
 * Sliders allow users to make selections from a range of values.
 *
 * Sliders reflect a range of values along a bar, from which users may select a single value. They
 * are ideal for adjusting settings such as volume, brightness, or applying image filters.

Sources: [live-androidx-material3-material3-material3-slider-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2131–2165)

                    0.dp
                }
            val endThumbWidth =
                if (isCentered) {
                    if (!isThumbBeforeCenter) sliderState.thumbWidth.toDp() else 0.dp
                } else {
                    sliderState.thumbWidth.toDp()
                }
            val endThumbHeight =
                if (isCentered) {
                    if (!isThumbBeforeCenter) sliderState.thumbHeight.toDp() else 0.dp
                } else {
                    sliderState.thumbHeight.toDp()
                }
            drawTrack(
                tickFractions = sliderState.tickFractions,
                activeRangeStart = 0f,
                activeRangeEnd = sliderState.coercedValueAsFraction,
                inactiveTrackColor = inactiveTrackColor,
                activeTrackColor = activeTrackColor,
                inactiveTickColor = inactiveTickColor,
                activeTickColor = activeTickColor,
                startThumbWidth = startThumbWidth,
                startThumbHeight = startThumbHeight,
                endThumbWidth = endThumbWidth,
                endThumbHeight = endThumbHeight,
                startThumbTrackGapSize = if (isCentered) thumbTrackGapSize + focusPadding else 0.dp,
                endThumbTrackGapSize = thumbTrackGapSize + focusPadding,
                trackInsideCornerSize = trackInsideCornerSize,
                trackCornerSize = cornerSize.toDp(),
                drawStopIndicator = drawStopIndicator,
                drawTick = drawTick,
                isRangeSlider = false,
                enableCornerShrinking = enableCornerShrinking,
                orientation = orientation,

Sources: [live-androidx-material3-material3-material3-slider-lines-2131-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2166–2200)

                isCentered = isCentered,
            )
        }
    }

    /**
     * The Default track for [RangeSlider]
     *
     * @param rangeSliderState [RangeSliderState] which is used to obtain the current active track.
     * @param modifier the [Modifier] to be applied to the track.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     */
    @Deprecated(
        message =
            "Use the overload that takes `drawStopIndicator`, `drawTick`, " +
                "`thumbTrackGapSize` and `trackInsideCornerSize`, see `LegacyRangeSliderSample` " +
                "on how to restore the previous behavior",
        replaceWith =
            ReplaceWith(
                "Track(rangeSliderState, modifier, colors, enabled, drawStopIndicator, " +
                    "drawTick, thumbTrackGapSize, trackInsideCornerSize)"
            ),
        level = DeprecationLevel.HIDDEN,
    )
    @Composable
    public fun Track(
        rangeSliderState: RangeSliderState,
        modifier: Modifier = Modifier,
        colors: SliderColors = colors(),
        enabled: Boolean = true,
    ) {

Sources: [live-androidx-material3-material3-material3-slider-lines-2166-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2201–2235)

        Track(
            rangeSliderState,
            modifier,
            enabled,
            colors,
            thumbTrackGapSize = ThumbTrackGapSize,
            trackInsideCornerSize = TrackInsideCornerSize,
        )
    }

    /**
     * The Default track for [RangeSlider]
     *
     * @param rangeSliderState [RangeSliderState] which is used to obtain the current active track.
     * @param modifier the [Modifier] to be applied to the track.
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param drawStopIndicator lambda that will be called to draw the stop indicator at the
     *   start/end of the track.
     * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
     * @param thumbTrackGapSize size of the gap between the thumbs and the track.
     * @param trackInsideCornerSize size of the corners towards the thumbs when a gap is set.
     */
    @Composable
    public fun Track(
        rangeSliderState: RangeSliderState,
        modifier: Modifier = Modifier,
        enabled: Boolean = true,
        colors: SliderColors = colors(),
        drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
            drawStopIndicator(
                offset = it,

Sources: [live-androidx-material3-material3-material3-slider-lines-2201-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2236–2270)

                color = colors.trackColor(enabled, active = true),
                size = TrackStopIndicatorSize,
            )
        },
        drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
            drawStopIndicator(offset = offset, color = color, size = TickSize)
        },
        thumbTrackGapSize: Dp = ThumbTrackGapSize,
        trackInsideCornerSize: Dp = TrackInsideCornerSize,
    ) {
        TrackImpl(
            rangeSliderState = rangeSliderState,
            trackCornerSize = Dp.Unspecified,
            modifier = modifier,
            enabled = enabled,
            colors = colors,
            drawStopIndicator = drawStopIndicator,
            drawTick = drawTick,
            thumbTrackGapSize = thumbTrackGapSize,
            trackInsideCornerSize = trackInsideCornerSize,
        )
    }

    /**
     * The Default track for [RangeSlider]
     *
     * @param rangeSliderState [RangeSliderState] which is used to obtain the current active track.
     * @param trackCornerSize size of the external corners.
     * @param modifier the [Modifier] to be applied to the track.
     * @param enabled controls the enabled state of this slider. When `false`, this component will
     *   not respond to user input, and it will appear visually disabled and disabled to
     *   accessibility services.
     * @param colors [SliderColors] that will be used to resolve the colors used for this track in
     *   different states. See [SliderDefaults.colors].
     * @param drawStopIndicator lambda that will be called to draw the stop indicator at the

Sources: [live-androidx-material3-material3-material3-slider-lines-2236-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2271–2305)

     *   start/end of the track.
     * @param drawTick lambda that will be called to draw the ticks if steps are greater than 0.
     * @param thumbTrackGapSize size of the gap between the thumbs and the track.
     * @param trackInsideCornerSize size of the corners towards the thumbs when a gap is set.
     */
    @Composable
    public fun Track(
        rangeSliderState: RangeSliderState,
        trackCornerSize: Dp,
        modifier: Modifier = Modifier,
        enabled: Boolean = true,
        colors: SliderColors = colors(),
        drawStopIndicator: (DrawScope.(Offset) -> Unit)? = {
            drawStopIndicator(
                offset = it,
                color = colors.trackColor(enabled, active = true),
                size = TrackStopIndicatorSize,
            )
        },
        drawTick: DrawScope.(Offset, Color) -> Unit = { offset, color ->
            drawStopIndicator(offset = offset, color = color, size = TickSize)
        },
        thumbTrackGapSize: Dp = ThumbTrackGapSize,
        trackInsideCornerSize: Dp = TrackInsideCornerSize,
    ) {
        TrackImpl(
            rangeSliderState = rangeSliderState,
            trackCornerSize = trackCornerSize,
            modifier = modifier,
            enabled = enabled,
            colors = colors,
            drawStopIndicator = drawStopIndicator,
            drawTick = drawTick,
            thumbTrackGapSize = thumbTrackGapSize,
            trackInsideCornerSize = trackInsideCornerSize,

Sources: [live-androidx-material3-material3-material3-slider-lines-2271-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2306–2340)

        )
    }

    @Composable
    private fun TrackImpl(
        rangeSliderState: RangeSliderState,
        trackCornerSize: Dp,
        modifier: Modifier,
        enabled: Boolean,
        colors: SliderColors,
        drawStopIndicator: (DrawScope.(Offset) -> Unit)?,
        drawTick: DrawScope.(Offset, Color) -> Unit,
        thumbTrackGapSize: Dp,
        trackInsideCornerSize: Dp,
    ) {
        val inactiveTrackColor = colors.trackColor(enabled, active = false)
        val activeTrackColor = colors.trackColor(enabled, active = true)
        val inactiveTickColor = colors.tickColor(enabled, active = false)
        val activeTickColor = colors.tickColor(enabled, active = true)
        val isInsetFocusRing =
            LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing
        val startFocusPadding =
            if (isInsetFocusRing && rangeSliderState.isStartFocused) insetFocusRingPadding else 0.dp
        val endFocusPadding =
            if (isInsetFocusRing && rangeSliderState.isEndFocused) insetFocusRingPadding else 0.dp
        Canvas(
            modifier.fillMaxWidth().height(TrackHeight).layout { measurable, constraints ->
                val placeable = measurable.measure(constraints)
                val trackCornerSize = placeable.height / 2
                layout(
                    width = placeable.width,
                    height = placeable.height,
                    alignmentLines = mapOf(CornerSizeAlignmentLine to trackCornerSize),
                ) {
                    placeable.place(0, 0)

Sources: [live-androidx-material3-material3-material3-slider-lines-2306-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2341–2375)

                }
            }
        ) {
            val cornerSize: Float =
                if (trackCornerSize == Dp.Unspecified) {
                    size.height / 2
                } else {
                    trackCornerSize.toPx()
                }
            drawTrack(
                tickFractions = rangeSliderState.tickFractions,
                activeRangeStart = rangeSliderState.coercedStartValueAsFraction,
                activeRangeEnd = rangeSliderState.coercedEndValueAsFraction,
                inactiveTrackColor = inactiveTrackColor,
                activeTrackColor = activeTrackColor,
                inactiveTickColor = inactiveTickColor,
                activeTickColor = activeTickColor,
                startThumbWidth = rangeSliderState.startThumbWidth.toDp(),
                startThumbHeight = rangeSliderState.startThumbHeight.toDp(),
                endThumbWidth = rangeSliderState.endThumbWidth.toDp(),
                endThumbHeight = rangeSliderState.endThumbHeight.toDp(),
                startThumbTrackGapSize = thumbTrackGapSize + startFocusPadding,
                endThumbTrackGapSize = thumbTrackGapSize + endFocusPadding,
                trackInsideCornerSize = trackInsideCornerSize,
                trackCornerSize = cornerSize.toDp(),
                drawStopIndicator = drawStopIndicator,
                drawTick = drawTick,
                isRangeSlider = true,
            )
        }
    }

    private fun DrawScope.drawTrack(
        tickFractions: FloatArray,
        activeRangeStart: Float,

Sources: [live-androidx-material3-material3-material3-slider-lines-2341-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2376–2410)

        activeRangeEnd: Float,
        inactiveTrackColor: Color,
        activeTrackColor: Color,
        inactiveTickColor: Color,
        activeTickColor: Color,
        startThumbWidth: Dp,
        startThumbHeight: Dp,
        endThumbWidth: Dp,
        endThumbHeight: Dp,
        startThumbTrackGapSize: Dp,
        endThumbTrackGapSize: Dp,
        trackInsideCornerSize: Dp,
        trackCornerSize: Dp,
        drawStopIndicator: (DrawScope.(Offset) -> Unit)?,
        drawTick: DrawScope.(Offset, Color) -> Unit,
        isRangeSlider: Boolean,
        enableCornerShrinking: Boolean = false,
        orientation: Orientation = Horizontal,
        isCentered: Boolean = false,
    ) {
        val isVertical = orientation == Vertical
        val isRtl = layoutDirection == LayoutDirection.Rtl
        val isRtlHorizontal = isRtl && !isVertical
        val cornerSize = trackCornerSize.toPx()
        val sliderStart = 0f
        val sliderEnd = if (isVertical) size.height else size.width

        val isStartOnFirstOrLastStep =
            activeRangeStart == tickFractions.firstOrNull() ||
                activeRangeStart == tickFractions.lastOrNull()
        val isEndOnFirstOrLastStep =
            activeRangeEnd == tickFractions.firstOrNull() ||
                activeRangeEnd == tickFractions.lastOrNull()
        val sliderValueEnd =
            if (tickFractions.isNotEmpty() && !isEndOnFirstOrLastStep) {

Sources: [live-androidx-material3-material3-material3-slider-lines-2376-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2411–2445)

                sliderStart +
                    (sliderEnd - sliderStart - cornerSize * 2) * activeRangeEnd +
                    cornerSize
            } else {
                sliderStart + (sliderEnd - sliderStart) * activeRangeEnd
            }
        val sliderValueStart =
            if (tickFractions.isNotEmpty() && !isStartOnFirstOrLastStep) {
                sliderStart +
                    (sliderEnd - sliderStart - cornerSize * 2) * activeRangeStart +
                    cornerSize
            } else {
                sliderStart + (sliderEnd - sliderStart) * activeRangeStart
            }

        val insideCornerSize = trackInsideCornerSize.toPx()
        var startGap = 0f
        var endGap = 0f
        if (isVertical) {
            if (startThumbTrackGapSize > 0.dp) {
                startGap = startThumbHeight.toPx() / 2 + startThumbTrackGapSize.toPx()
            }
            if (endThumbTrackGapSize > 0.dp) {
                endGap = endThumbHeight.toPx() / 2 + endThumbTrackGapSize.toPx()
            }
        } else {
            if (startThumbTrackGapSize > 0.dp) {
                startGap = startThumbWidth.toPx() / 2 + startThumbTrackGapSize.toPx()
            }
            if (endThumbTrackGapSize > 0.dp) {
                endGap = endThumbWidth.toPx() / 2 + endThumbTrackGapSize.toPx()
            }
        }
        val centerAxis = if (isVertical) center.y else center.x


Sources: [live-androidx-material3-material3-material3-slider-lines-2411-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2446–2480)

        // inactive track (centered or range slider)
        var rangeInactiveTrackThreshold = sliderStart + startGap
        if (!enableCornerShrinking || tickFractions.isNotEmpty()) {
            rangeInactiveTrackThreshold += cornerSize
        }
        val adjustedSliderValueEnd =
            if (isCentered) {
                min(sliderValueEnd, centerAxis)
            } else {
                sliderValueStart
            }
        if ((isCentered || isRangeSlider) && adjustedSliderValueEnd > rangeInactiveTrackThreshold) {
            val startCornerRadius = if (isRtlHorizontal) insideCornerSize else cornerSize
            val endCornerRadius = if (isRtlHorizontal) cornerSize else insideCornerSize
            val start = sliderStart
            val end = adjustedSliderValueEnd - startGap
            val trackOffset =
                if (isRtlHorizontal) {
                    Offset(size.width - end, 0f)
                } else {
                    Offset(0f, 0f)
                }
            val trackSize =
                if (isVertical) {
                    Size(size.width, end - start)
                } else {
                    Size(end - start, size.height)
                }
            drawTrackPath(
                orientation,
                trackOffset,
                trackSize,
                inactiveTrackColor,
                startCornerRadius,
                endCornerRadius,

Sources: [live-androidx-material3-material3-material3-slider-lines-2446-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 246–280)

 *
 * ![Sliders
 * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flqe2zb2b-1.png?alt=media)
 *
 * Use continuous sliders to allow users to make meaningful selections that don’t require a specific
 * value:
 *
 * @sample androidx.compose.material3.samples.SliderSample
 *
 * You can allow the user to choose only between predefined set of values by specifying the amount
 * of steps between min and max values:
 *
 * @sample androidx.compose.material3.samples.StepsSliderSample
 *
 * Slider using a custom thumb:
 *
 * @sample androidx.compose.material3.samples.SliderWithCustomThumbSample
 *
 * Slider using custom track and thumb:
 *
 * @sample androidx.compose.material3.samples.SliderWithCustomTrackAndThumbSample
 *
 * Slider using track icons:
 *
 * @sample androidx.compose.material3.samples.SliderWithTrackIconsSample
 *
 * Continuous Slider with a centered track:
 *
 * @sample androidx.compose.material3.samples.CenteredSliderSample
 * @param state [SliderState] which contains the slider's current value.
 * @param onValueChange callback in which value should be updated from the [state] (e.g.
 *   `state.value = it`)
 * @param modifier the [Modifier] to be applied to this slider
 * @param enabled controls the enabled state of this slider. When `false`, this component will not
 *   respond to user input, and it will appear visually disabled and disabled to accessibility

Sources: [live-androidx-material3-material3-material3-slider-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2481–2515)

            )
            val stopIndicatorOffset =
                if (isVertical) {
                    Offset(center.x, start + cornerSize)
                } else if (isRtl) {
                    Offset(size.width - start - cornerSize, center.y)
                } else {
                    Offset(start + cornerSize, center.y)
                }
            drawStopIndicator?.invoke(this, stopIndicatorOffset)
        }
        // inactive track
        var inactiveTrackThreshold = sliderEnd - endGap
        if (!enableCornerShrinking || tickFractions.isNotEmpty()) {
            inactiveTrackThreshold -= cornerSize
        }
        val adjustedSliderValueStart =
            if (isCentered) {
                max(sliderValueEnd, centerAxis)
            } else {
                sliderValueEnd
            }
        if (adjustedSliderValueStart < inactiveTrackThreshold) {
            val startCornerRadius = if (isRtlHorizontal) cornerSize else insideCornerSize
            val endCornerRadius = if (isRtlHorizontal) insideCornerSize else cornerSize
            val start = adjustedSliderValueStart + endGap
            val end = sliderEnd
            val inactiveTrackWidth = end - start
            val trackOffset =
                if (isVertical) {
                    Offset(0f, start)
                } else if (isRtl) {
                    Offset(0f, 0f)
                } else {
                    Offset(start, 0f)

Sources: [live-androidx-material3-material3-material3-slider-lines-2481-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2516–2550)

                }
            val size =
                if (isVertical) {
                    Size(size.width, inactiveTrackWidth)
                } else if (isRtl && !isRangeSlider) {
                    Size(size.width - start, size.height)
                } else {
                    Size(inactiveTrackWidth, size.height)
                }
            drawTrackPath(
                orientation,
                trackOffset,
                size,
                inactiveTrackColor,
                startCornerRadius,
                endCornerRadius,
            )
            val stopIndicatorOffset =
                if (isVertical) {
                    Offset(center.x, end - cornerSize)
                } else if (isRtl) {
                    Offset(cornerSize, center.y)
                } else {
                    Offset(end - cornerSize, center.y)
                }
            drawStopIndicator?.invoke(this, stopIndicatorOffset)
        }
        // active track
        val activeTrackStart =
            if (isCentered) {
                adjustedSliderValueEnd + if (adjustedSliderValueEnd < centerAxis) startGap else 0f
            } else if (isRangeSlider) {
                sliderValueStart + startGap
            } else {
                0f

Sources: [live-androidx-material3-material3-material3-slider-lines-2516-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2551–2585)

            }
        val activeTrackEnd =
            if (isCentered) {
                adjustedSliderValueStart - if (adjustedSliderValueStart > centerAxis) endGap else 0f
            } else {
                sliderValueEnd - endGap
            }
        val startCornerRadius =
            if (isRtlHorizontal || isCentered || isRangeSlider) insideCornerSize else cornerSize
        val endCornerRadius =
            if (isRtlHorizontal && !isCentered && !isRangeSlider) cornerSize else insideCornerSize
        val activeTrackWidth =
            if (isRtlHorizontal && !isCentered && !isRangeSlider) activeTrackEnd
            else activeTrackEnd - activeTrackStart

        val activeTrackThreshold =
            if (!enableCornerShrinking || tickFractions.isNotEmpty()) startCornerRadius else 0f
        if (activeTrackWidth > activeTrackThreshold) {
            val trackOffset =
                if (isVertical) {
                    Offset(0f, activeTrackStart)
                } else if (isRtl) {
                    Offset(size.width - activeTrackEnd, 0f)
                } else {
                    Offset(activeTrackStart, 0f)
                }

            val size =
                if (isVertical) {
                    Size(size.width, activeTrackWidth)
                } else if (isRtl && !isCentered && !isRangeSlider) {
                    Size(activeTrackEnd, size.height)
                } else {
                    Size(activeTrackWidth, size.height)
                }

Sources: [live-androidx-material3-material3-material3-slider-lines-2551-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2586–2620)

            drawTrackPath(
                orientation,
                trackOffset,
                size,
                activeTrackColor,
                startCornerRadius,
                endCornerRadius,
            )
        }

        val start = sliderStart + cornerSize
        val end = sliderEnd - cornerSize
        val activeTrack = activeTrackStart..activeTrackEnd
        val tickCenterGap =
            if (isCentered) {
                val gap = if (sliderValueEnd > centerAxis) startGap else endGap
                centerAxis - gap..centerAxis + gap
            } else {
                0f..0f
            }
        val tickStartGap = sliderValueStart - startGap..sliderValueStart + startGap
        val tickEndGap =
            if (isCentered) {
                val gap = if (sliderValueEnd > centerAxis) endGap else startGap
                sliderValueEnd - gap..sliderValueEnd + gap
            } else {
                sliderValueEnd - endGap..sliderValueEnd + endGap
            }
        tickFractions.forEachIndexed { index, tick ->
            // skip ticks that fall on the stop indicator
            if (drawStopIndicator != null) {
                val isStopIndicatorAtStart = (isCentered || isRangeSlider) && index == 0
                if (isStopIndicatorAtStart || index == tickFractions.size - 1) {
                    return@forEachIndexed
                }

Sources: [live-androidx-material3-material3-material3-slider-lines-2586-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2621–2655)

            }

            val centerTick = lerp(start, end, tick)
            // skip ticks that fall on a gap
            if (
                (isCentered && centerTick in tickCenterGap) ||
                    (isRangeSlider && centerTick in tickStartGap) ||
                    centerTick in tickEndGap
            ) {
                return@forEachIndexed
            }
            val offset =
                if (isVertical) {
                    Offset(center.x, centerTick)
                } else if (isRtl) {
                    Offset(size.width - centerTick, center.y)
                } else {
                    Offset(centerTick, center.y)
                }
            drawTick(
                this,
                offset,
                if (centerTick in activeTrack) activeTickColor else inactiveTickColor,
            )
        }
    }

    private fun DrawScope.drawTrackPath(
        orientation: Orientation,
        offset: Offset,
        size: Size,
        color: Color,
        startCornerRadius: Float,
        endCornerRadius: Float,
    ) {

Sources: [live-androidx-material3-material3-material3-slider-lines-2621-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2656–2690)

        val startCorner = CornerRadius(startCornerRadius, startCornerRadius)
        val endCorner = CornerRadius(endCornerRadius, endCornerRadius)
        val track =
            if (orientation == Vertical) {
                RoundRect(
                    rect = Rect(offset, size = Size(size.width, size.height)),
                    topLeft = startCorner,
                    topRight = startCorner,
                    bottomRight = endCorner,
                    bottomLeft = endCorner,
                )
            } else {
                RoundRect(
                    rect = Rect(offset, size = Size(size.width, size.height)),
                    topLeft = startCorner,
                    topRight = endCorner,
                    bottomRight = endCorner,
                    bottomLeft = startCorner,
                )
            }
        trackPath.addRoundRect(track)
        drawPath(trackPath, color)
        trackPath.rewind()
    }

    /**
     * The Default stop indicator.
     *
     * @param offset the coordinate where the indicator is to be drawn.
     * @param size the size of the indicator.
     * @param color the color of the indicator.
     */
    public fun DrawScope.drawStopIndicator(offset: Offset, size: Dp, color: Color) {
        drawCircle(color = color, center = offset, radius = size.toPx() / 2f)
    }

Sources: [live-androidx-material3-material3-material3-slider-lines-2656-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2691–2725)


    /** The default size for the stop indicator at the end of the track. */
    public val TrackStopIndicatorSize: Dp = SliderTokens.StopIndicatorSize

    /** The default size for the ticks if steps are greater than 0. */
    public val TickSize: Dp = SliderTokens.StopIndicatorSize

    private val trackPath = Path()
}

@Composable
private fun ThumbContent(
    interactionSource: MutableInteractionSource,
    modifier: Modifier,
    colors: SliderColors,
    enabled: Boolean,
    thumbSize: DpSize,
    isVertical: Boolean,
) {
    val interactions = remember { mutableStateListOf<Interaction>() }
    LaunchedEffect(interactionSource) {
        interactionSource.interactions.collect { interaction ->
            when (interaction) {
                is FocusInteraction.Focus -> interactions.add(interaction)
                is FocusInteraction.Unfocus -> interactions.remove(interaction.focus)
                is PressInteraction.Press -> interactions.add(interaction)
                is PressInteraction.Release -> interactions.remove(interaction.press)
                is PressInteraction.Cancel -> interactions.remove(interaction.press)
                is DragInteraction.Start -> interactions.add(interaction)
                is DragInteraction.Stop -> interactions.remove(interaction.start)
                is DragInteraction.Cancel -> interactions.remove(interaction.start)
            }
        }
    }


Sources: [live-androidx-material3-material3-material3-slider-lines-2691-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2726–2760)

    val size =
        if (interactions.isNotEmpty()) {
            if (isVertical) {
                thumbSize.copy(height = thumbSize.height / 2)
            } else {
                thumbSize.copy(width = thumbSize.width / 2)
            }
        } else {
            thumbSize
        }
    Box(
        modifier
            .size(thumbSize)
            .hoverable(interactionSource = interactionSource)
            .pointerHoverIcon(icon = PointerIcon.Hand),
        contentAlignment = Alignment.Center,
    ) {
        Spacer(
            Modifier.size(size)
                .background(colors.thumbColor(enabled), SliderTokens.HandleShape.value)
        )
    }
}

private fun snapValueToTick(
    current: Float,
    tickFractions: FloatArray,
    minPx: Float,
    maxPx: Float,
): Float {
    if (tickFractions.isEmpty()) return current
    val totalSteps = tickFractions.size - 1
    var closestValue = current
    var minDistance = Float.POSITIVE_INFINITY
    for (i in tickFractions.indices) {

Sources: [live-androidx-material3-material3-material3-slider-lines-2726-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2761–2795)

        val tickValue =
            (minPx.toDouble() + (maxPx.toDouble() - minPx.toDouble()) * i / totalSteps).toFloat()
        val distance = abs(tickValue - current)
        if (distance < minDistance) {
            minDistance = distance
            closestValue = tickValue
        }
    }
    return closestValue
}

private suspend fun AwaitPointerEventScope.awaitSlop(
    id: PointerId,
    type: PointerType,
): Pair<PointerInputChange, Float>? {
    var initialDelta = 0f
    val postPointerSlop = { pointerInput: PointerInputChange, offset: Float ->
        pointerInput.consume()
        initialDelta = offset
    }
    val afterSlopResult = awaitHorizontalPointerSlopOrCancellation(id, type, postPointerSlop)
    return if (afterSlopResult != null) afterSlopResult to initialDelta else null
}

private fun stepsToTickFractions(steps: Int): FloatArray {
    return if (steps == 0) floatArrayOf() else FloatArray(steps + 2) { it.toFloat() / (steps + 1) }
}

// Scale x1 from a1..b1 range to a2..b2 range
private fun scale(a1: Float, b1: Float, x1: Float, a2: Float, b2: Float) =
    lerp(a2, b2, calcFraction(a1, b1, x1))

// Calculate the 0..1 fraction that `pos` value represents between `a` and `b`
private fun calcFraction(a: Float, b: Float, pos: Float) =
    (if (b - a == 0f) 0f else (pos - a) / (b - a)).coerceIn(0f, 1f)

Sources: [live-androidx-material3-material3-material3-slider-lines-2761-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2796–2830)


private fun Modifier.sliderSemantics(
    state: SliderState,
    enabled: Boolean,
    onValueChange: (Float) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
): Modifier {
    return semantics {
            if (!enabled) disabled()
            if (state.trackRange.start < 0f) {
                stateDescription = state.value.formatForSemantics()
            }
            setProgress(
                action = { targetValue ->
                    var newValue =
                        targetValue.coerceIn(state.trackRange.start, state.trackRange.endInclusive)
                    val originalVal = newValue
                    val resolvedValue =
                        if (state.steps > 0) {
                            var distance: Float = newValue
                            for (i in 0..state.steps + 1) {
                                val stepValue =
                                    lerp(
                                        state.trackRange.start,
                                        state.trackRange.endInclusive,
                                        i.toFloat() / (state.steps + 1),
                                    )
                                if (abs(stepValue - originalVal) <= distance) {
                                    distance = abs(stepValue - originalVal)
                                    newValue = stepValue
                                }
                            }
                            newValue
                        } else {
                            newValue

Sources: [live-androidx-material3-material3-material3-slider-lines-2796-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 281–315)

 *   services.
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the slider value (use [onValueChange] instead), but rather to know when the user has
 *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
 *   called on every step.
 * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
 *   different states. See [SliderDefaults.colors].
 * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
 *   for this slider. You can create and pass in your own `remember`ed instance to observe
 *   [Interaction]s and customize the appearance / behavior of this slider in different states.
 * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 */
@Composable
public fun Slider(
    state: SliderState,
    onValueChange: (Float) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    onValueChangeFinished: (() -> Unit)? = null,
    colors: SliderColors = SliderDefaults.colors(),
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    thumb: @Composable (SliderState) -> Unit = { _ ->
        SliderDefaults.Thumb(
            interactionSource = interactionSource,
            colors = colors,
            enabled = enabled,
        )
    },
    track: @Composable (SliderState) -> Unit = { sliderState ->
        SliderDefaults.Track(colors = colors, enabled = enabled, sliderState = sliderState)
    },
) {

Sources: [live-androidx-material3-material3-material3-slider-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2831–2865)

                        }

                    // This is to keep it consistent with AbsSeekbar.java: return false if no
                    // change from current.
                    if (resolvedValue == state.value) {
                        false
                    } else {
                        onValueChange(resolvedValue)
                        onValueChangeFinished?.invoke()
                        true
                    }
                }
            )
            progressBarRangeInfo =
                ProgressBarRangeInfo(
                    state.value.coerceIn(state.trackRange.start, state.trackRange.endInclusive),
                    state.trackRange.start..state.trackRange.endInclusive,
                    state.steps,
                )
        }
        .then(
            if (state.orientation == Vertical) {
                IncreaseVerticalSemanticsBounds
            } else {
                IncreaseHorizontalSemanticsBounds
            }
        )
}

private fun Modifier.rangeSliderStartThumbSemantics(
    state: RangeSliderState,
    enabled: Boolean,
    onValueChange: (SliderRange) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
): Modifier {

Sources: [live-androidx-material3-material3-material3-slider-lines-2831-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2866–2900)

    return semantics {
            val trackRange = state.trackRange.start..state.endValue
            if (!enabled) disabled()
            if (state.trackRange.start < 0f) {
                stateDescription = state.startValue.formatForSemantics()
            }
            setProgress(
                action = { targetValue ->
                    val currentTrackRange = state.trackRange.start..state.endValue
                    var newValue =
                        targetValue.coerceIn(
                            currentTrackRange.start,
                            currentTrackRange.endInclusive,
                        )
                    val originalVal = newValue
                    val resolvedValue =
                        if (state.startSteps > 0) {
                            var distance: Float = newValue
                            for (i in 0..state.startSteps + 1) {
                                val stepValue =
                                    lerp(
                                        currentTrackRange.start,
                                        currentTrackRange.endInclusive,
                                        i.toFloat() / (state.startSteps + 1),
                                    )
                                if (abs(stepValue - originalVal) <= distance) {
                                    distance = abs(stepValue - originalVal)
                                    newValue = stepValue
                                }
                            }
                            newValue
                        } else {
                            newValue
                        }


Sources: [live-androidx-material3-material3-material3-slider-lines-2866-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2901–2935)

                    // This is to keep it consistent with AbsSeekbar.java: return false if no
                    // change from current.
                    if (resolvedValue == state.startValue) {
                        false
                    } else {
                        val resolvedRange = SliderRange(resolvedValue, state.endValue)
                        val activeRange = SliderRange(state.startValue, state.endValue)
                        if (resolvedRange != activeRange) {
                            onValueChange(resolvedRange)
                        }
                        onValueChangeFinished?.invoke()
                        true
                    }
                }
            )
            progressBarRangeInfo =
                ProgressBarRangeInfo(
                    state.startValue.coerceIn(trackRange.start, trackRange.endInclusive),
                    trackRange,
                    state.startSteps,
                )
        }
        .then(IncreaseHorizontalSemanticsBounds)
}

private fun Modifier.rangeSliderEndThumbSemantics(
    state: RangeSliderState,
    enabled: Boolean,
    onValueChange: (SliderRange) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
): Modifier {
    return semantics {
            val trackRange = state.startValue..state.trackRange.endInclusive
            if (!enabled) disabled()
            if (state.trackRange.start < 0f) {

Sources: [live-androidx-material3-material3-material3-slider-lines-2901-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2936–2970)

                stateDescription = state.endValue.formatForSemantics()
            }
            setProgress(
                action = { targetValue ->
                    val currentTrackRange = state.startValue..state.trackRange.endInclusive
                    var newValue =
                        targetValue.coerceIn(
                            currentTrackRange.start,
                            currentTrackRange.endInclusive,
                        )
                    val originalVal = newValue
                    val resolvedValue =
                        if (state.endSteps > 0) {
                            var distance: Float = newValue
                            for (i in 0..state.endSteps + 1) {
                                val stepValue =
                                    lerp(
                                        currentTrackRange.start,
                                        currentTrackRange.endInclusive,
                                        i.toFloat() / (state.endSteps + 1),
                                    )
                                if (abs(stepValue - originalVal) <= distance) {
                                    distance = abs(stepValue - originalVal)
                                    newValue = stepValue
                                }
                            }
                            newValue
                        } else {
                            newValue
                        }

                    // This is to keep it consistent with AbsSeekbar.java: return false if no
                    // change from current.
                    if (resolvedValue == state.endValue) {
                        false

Sources: [live-androidx-material3-material3-material3-slider-lines-2936-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 2971–3005)

                    } else {
                        val resolvedRange = SliderRange(state.startValue, resolvedValue)
                        val activeRange = SliderRange(state.startValue, state.endValue)
                        if (resolvedRange != activeRange) {
                            onValueChange(resolvedRange)
                        }
                        onValueChangeFinished?.invoke()
                        true
                    }
                }
            )
            progressBarRangeInfo =
                ProgressBarRangeInfo(
                    state.endValue.coerceIn(trackRange.start, trackRange.endInclusive),
                    trackRange,
                    state.endSteps,
                )
        }
        .then(IncreaseHorizontalSemanticsBounds)
}

private fun Float.formatForSemantics() = "${(this * 100).roundToInt() / 100f}"

@Composable
private fun Modifier.sliderTapModifier(
    state: SliderState,
    interactionSource: MutableInteractionSource,
    enabled: Boolean,
    onValueChange: (Float) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
): Modifier {
    if (!enabled) return this
    val currentOnValueChange = rememberUpdatedState(onValueChange)
    val currentOnValueChangeFinished = rememberUpdatedState(onValueChangeFinished)
    return this.pointerInput(state, interactionSource) {

Sources: [live-androidx-material3-material3-material3-slider-lines-2971-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3006–3040)

        coroutineScope {
            detectTapGestures(
                onPress = { offset ->
                    var press: PressInteraction.Press? = null
                    try {
                        press = PressInteraction.Press(offset)
                        interactionSource.tryEmit(press)
                        state.onPress(offset)
                        val success = tryAwaitRelease()
                        val release =
                            if (success) {
                                PressInteraction.Release(press)
                            } else {
                                PressInteraction.Cancel(press)
                            }
                        // Emit the release or cancel interaction
                        interactionSource.tryEmit(release)
                        press = null
                    } finally {
                        press?.let { interactionSource.emit(PressInteraction.Cancel(it)) }
                    }
                },
                onTap = {
                    state.dispatchRawDeltaInternal(0f, currentOnValueChange.value)
                    if (!state.isDragging) {
                        currentOnValueChangeFinished.value?.invoke()
                    }
                },
            )
        }
    }
}

@Composable
private fun Modifier.rangeSliderPressDragModifier(

Sources: [live-androidx-material3-material3-material3-slider-lines-3006-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3041–3075)

    state: RangeSliderState,
    startThumbInteractionSource: MutableInteractionSource,
    endThumbInteractionSource: MutableInteractionSource,
    enabled: Boolean,
    onValueChange: (SliderRange) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
): Modifier {
    if (!enabled) return this
    val currentOnValueChange = rememberUpdatedState(onValueChange)
    val currentOnValueChangeFinished = rememberUpdatedState(onValueChangeFinished)
    return this.pointerInput(startThumbInteractionSource, endThumbInteractionSource, state) {
        val rangeSliderLogic =
            RangeSliderLogic(
                state,
                startThumbInteractionSource,
                endThumbInteractionSource,
                currentOnValueChange,
            )
        coroutineScope {
            awaitEachGesture {
                var activeDragInteraction: DragInteraction.Start? = null
                var draggingStart = false
                var press: PressInteraction.Press? = null

                try {
                    val down = awaitFirstDown(requireUnconsumed = false)
                    state.updateMinMaxPx()

                    val posX =
                        if (state.isRtl) state.totalWidth - down.position.x else down.position.x
                    val compare = rangeSliderLogic.compareOffsets(posX)

                    draggingStart = if (compare != 0) compare < 0 else state.rawOffsetStart > posX

                    val interactionSource = rangeSliderLogic.activeInteraction(draggingStart)

Sources: [live-androidx-material3-material3-material3-slider-lines-3041-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3076–3110)

                    press = PressInteraction.Press(down.position)
                    press?.let { launch { interactionSource.emit(it) } }

                    var drag: PointerInputChange?
                    var overSlop = Offset.Zero
                    val pointerSlop = viewConfiguration.pointerSlop(down.type)

                    do {
                        drag = awaitPointerEvent().changes.firstOrNull()
                        if (drag != null) {
                            overSlop += drag.positionChange()
                        }
                    } while (
                        drag != null &&
                            drag.pressed &&
                            overSlop.getDistanceSquared() < pointerSlop * pointerSlop
                    )

                    if (drag != null && abs(overSlop.x) > abs(overSlop.y)) {
                        // Consume the change that crossed the slop so that parent containers
                        // (e.g. a horizontalScroll) do not also pick up this gesture as a scroll.
                        drag.consume()

                        // The press is converted to a drag, so we cancel the press interaction
                        press?.let {
                            launch { interactionSource.emit(PressInteraction.Cancel(it)) }
                        }

                        press = null

                        val shouldUpdateCapturedThumb =
                            abs(state.rawOffsetEnd - posX) < pointerSlop &&
                                abs(state.rawOffsetStart - posX) < pointerSlop
                        if (shouldUpdateCapturedThumb) {
                            val dir = overSlop.x

Sources: [live-androidx-material3-material3-material3-slider-lines-3076-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3111–3145)

                            draggingStart = if (state.isRtl) dir >= 0f else dir < 0f
                        }

                        val dragInteractionSource =
                            rangeSliderLogic.activeInteraction(draggingStart)
                        val interaction = DragInteraction.Start()
                        activeDragInteraction = interaction
                        launch { dragInteractionSource.emit(interaction) }

                        // Apply the slop from the initial drag detection
                        val initialOffset =
                            posX - (if (draggingStart) state.rawOffsetStart else state.rawOffsetEnd)
                        val totalDragOffset =
                            initialOffset + (if (state.isRtl) -overSlop.x else overSlop.x)
                        state.onDrag(draggingStart, totalDragOffset, currentOnValueChange.value)

                        // The main drag block now handles all subsequent movement.
                        state.isDragging = true
                        val success =
                            horizontalDrag(down.id) { change ->
                                val deltaX = change.positionChange().x
                                state.onDrag(
                                    draggingStart,
                                    if (state.isRtl) -deltaX else deltaX,
                                    currentOnValueChange.value,
                                )
                                change.consume()
                            }

                        state.isDragging = false

                        val finishInteraction =
                            if (success) {
                                DragInteraction.Stop(interaction)
                            } else {

Sources: [live-androidx-material3-material3-material3-slider-lines-3111-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3146–3180)

                                DragInteraction.Cancel(interaction)
                            }
                        currentOnValueChangeFinished.value?.invoke()
                        launch { dragInteractionSource.emit(finishInteraction) }
                        activeDragInteraction = null
                    } else if (drag?.pressed == false) {
                        // The press is completed, so emit a release.
                        press?.let {
                            launch { interactionSource.emit(PressInteraction.Release(it)) }
                        }

                        press = null

                        // Perform the tap action to update the slider value
                        val offset =
                            posX - if (draggingStart) state.rawOffsetStart else state.rawOffsetEnd
                        state.onDrag(draggingStart, offset, currentOnValueChange.value)
                        currentOnValueChangeFinished.value?.invoke()
                    } else { // Gesture is not a horizontal drag and pointer is still down
                        // (e.g.,
                        // vertical scroll)
                        // Cancel the press to dismiss the ripple and allow scrolling
                        press?.let {
                            launch { interactionSource.emit(PressInteraction.Cancel(it)) }
                        }
                        press = null
                    }
                } finally {
                    if (state.isDragging) {
                        // If we were dragging, clean up the state
                        activeDragInteraction?.let {
                            val interactionSource =
                                rangeSliderLogic.activeInteraction(draggingStart)
                            launch { interactionSource.emit(DragInteraction.Cancel(it)) }
                        }

Sources: [live-androidx-material3-material3-material3-slider-lines-3146-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 316–350)

    require(state.steps >= 0) { "steps should be >= 0" }

    state.orientation = Horizontal
    state.reverseVerticalDirection = false

    SliderImpl(
        state = state,
        modifier = modifier,
        enabled = enabled,
        onValueChange = onValueChange,
        onValueChangeFinished = onValueChangeFinished,
        interactionSource = interactionSource,
        thumb = thumb,
        track = track,
    )
}

/**
 * [Material Design slider](https://m3.material.io/components/sliders/overview)
 *
 * Sliders allow users to make selections from a range of values.
 *
 * Sliders reflect a range of values along a bar, from which users may select a single value. They
 * are ideal for adjusting settings such as volume, brightness, or applying image filters.
 *
 * ![Sliders
 * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flqe2zb2b-1.png?alt=media)
 *
 * Slider using custom track and thumb:
 *
 * @sample androidx.compose.material3.samples.SliderWithCustomTrackAndThumbSample
 *
 * Continuous Slider with a centered track:
 *
 * @sample androidx.compose.material3.samples.CenteredSliderSample

Sources: [live-androidx-material3-material3-material3-slider-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3181–3215)

                        currentOnValueChangeFinished.value?.invoke()
                        state.isDragging = false
                    }

                    press?.let {
                        val interactionSource = rangeSliderLogic.activeInteraction(draggingStart)
                        launch { interactionSource.emit(PressInteraction.Cancel(it)) }
                    }
                }
            }
        }
    }
}

private class RangeSliderLogic(
    val state: RangeSliderState,
    val startThumbInteractionSource: MutableInteractionSource,
    val endThumbInteractionSource: MutableInteractionSource,
    val onValueChange: State<(SliderRange) -> Unit>,
) {
    fun activeInteraction(draggingStart: Boolean): MutableInteractionSource =
        if (draggingStart) startThumbInteractionSource else endThumbInteractionSource

    fun compareOffsets(eventX: Float): Int {
        val diffStart = abs(state.rawOffsetStart - eventX)
        val diffEnd = abs(state.rawOffsetEnd - eventX)
        return diffStart.compareTo(diffEnd)
    }

    fun captureThumb(
        draggingStart: Boolean,
        posX: Float,
        interaction: Interaction,
        scope: CoroutineScope,
    ) {

Sources: [live-androidx-material3-material3-material3-slider-lines-3181-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3216–3250)

        state.onDrag(
            draggingStart,
            posX - if (draggingStart) state.rawOffsetStart else state.rawOffsetEnd,
            onValueChange.value,
        )
        scope.launch { activeInteraction(draggingStart).emit(interaction) }
    }
}

/**
 * Represents the color used by a [Slider] in different states.
 *
 * @param thumbColor thumb color when enabled
 * @param activeTrackColor color of the track in the part that is "active", meaning that the thumb
 *   is ahead of it
 * @param activeTickColor colors to be used to draw tick marks on the active track, if `steps` is
 *   specified
 * @param inactiveTrackColor color of the track in the part that is "inactive", meaning that the
 *   thumb is before it
 * @param inactiveTickColor colors to be used to draw tick marks on the inactive track, if `steps`
 *   are specified on the Slider is specified
 * @param disabledThumbColor thumb colors when disabled
 * @param disabledActiveTrackColor color of the track in the "active" part when the Slider is
 *   disabled
 * @param disabledActiveTickColor colors to be used to draw tick marks on the active track when
 *   Slider is disabled and when `steps` are specified on it
 * @param disabledInactiveTrackColor color of the track in the "inactive" part when the Slider is
 *   disabled
 * @param disabledInactiveTickColor colors to be used to draw tick marks on the inactive part of the
 *   track when Slider is disabled and when `steps` are specified on it
 * @constructor create an instance with arbitrary colors. See [SliderDefaults.colors] for the
 *   default implementation that follows Material specifications.
 */
@Immutable
public class SliderColors(

Sources: [live-androidx-material3-material3-material3-slider-lines-3216-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3251–3285)

    public val thumbColor: Color,
    public val activeTrackColor: Color,
    public val activeTickColor: Color,
    public val inactiveTrackColor: Color,
    public val inactiveTickColor: Color,
    public val disabledThumbColor: Color,
    public val disabledActiveTrackColor: Color,
    public val disabledActiveTickColor: Color,
    public val disabledInactiveTrackColor: Color,
    public val disabledInactiveTickColor: Color,
) {

    /**
     * Returns a copy of this SelectableChipColors, optionally overriding some of the values. This
     * uses the Color.Unspecified to mean “use the value from the source”
     */
    public fun copy(
        thumbColor: Color = this.thumbColor,
        activeTrackColor: Color = this.activeTrackColor,
        activeTickColor: Color = this.activeTickColor,
        inactiveTrackColor: Color = this.inactiveTrackColor,
        inactiveTickColor: Color = this.inactiveTickColor,
        disabledThumbColor: Color = this.disabledThumbColor,
        disabledActiveTrackColor: Color = this.disabledActiveTrackColor,
        disabledActiveTickColor: Color = this.disabledActiveTickColor,
        disabledInactiveTrackColor: Color = this.disabledInactiveTrackColor,
        disabledInactiveTickColor: Color = this.disabledInactiveTickColor,
    ): SliderColors =
        SliderColors(
            thumbColor.takeOrElse { this.thumbColor },
            activeTrackColor.takeOrElse { this.activeTrackColor },
            activeTickColor.takeOrElse { this.activeTickColor },
            inactiveTrackColor.takeOrElse { this.inactiveTrackColor },
            inactiveTickColor.takeOrElse { this.inactiveTickColor },
            disabledThumbColor.takeOrElse { this.disabledThumbColor },

Sources: [live-androidx-material3-material3-material3-slider-lines-3251-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3286–3320)

            disabledActiveTrackColor.takeOrElse { this.disabledActiveTrackColor },
            disabledActiveTickColor.takeOrElse { this.disabledActiveTickColor },
            disabledInactiveTrackColor.takeOrElse { this.disabledInactiveTrackColor },
            disabledInactiveTickColor.takeOrElse { this.disabledInactiveTickColor },
        )

    @Stable
    internal fun thumbColor(enabled: Boolean): Color =
        if (enabled) thumbColor else disabledThumbColor

    @Stable
    internal fun trackColor(enabled: Boolean, active: Boolean): Color =
        if (enabled) {
            if (active) activeTrackColor else inactiveTrackColor
        } else {
            if (active) disabledActiveTrackColor else disabledInactiveTrackColor
        }

    @Stable
    internal fun tickColor(enabled: Boolean, active: Boolean): Color =
        if (enabled) {
            if (active) activeTickColor else inactiveTickColor
        } else {
            if (active) disabledActiveTickColor else disabledInactiveTickColor
        }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is SliderColors) return false

        if (thumbColor != other.thumbColor) return false
        if (activeTrackColor != other.activeTrackColor) return false
        if (activeTickColor != other.activeTickColor) return false
        if (inactiveTrackColor != other.inactiveTrackColor) return false
        if (inactiveTickColor != other.inactiveTickColor) return false

Sources: [live-androidx-material3-material3-material3-slider-lines-3286-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3321–3355)

        if (disabledThumbColor != other.disabledThumbColor) return false
        if (disabledActiveTrackColor != other.disabledActiveTrackColor) return false
        if (disabledActiveTickColor != other.disabledActiveTickColor) return false
        if (disabledInactiveTrackColor != other.disabledInactiveTrackColor) return false
        if (disabledInactiveTickColor != other.disabledInactiveTickColor) return false

        return true
    }

    override fun hashCode(): Int {
        var result = thumbColor.hashCode()
        result = 31 * result + activeTrackColor.hashCode()
        result = 31 * result + activeTickColor.hashCode()
        result = 31 * result + inactiveTrackColor.hashCode()
        result = 31 * result + inactiveTickColor.hashCode()
        result = 31 * result + disabledThumbColor.hashCode()
        result = 31 * result + disabledActiveTrackColor.hashCode()
        result = 31 * result + disabledActiveTickColor.hashCode()
        result = 31 * result + disabledInactiveTrackColor.hashCode()
        result = 31 * result + disabledInactiveTickColor.hashCode()
        return result
    }
}

// Internal to be referred to in tests
internal val TrackHeight
    get() = SliderTokens.InactiveTrackHeight
internal val ThumbWidth
    get() = SliderTokens.HandleWidth
private val ThumbHeight
    get() = SliderTokens.HandleHeight
private val ThumbSize
    get() = DpSize(ThumbWidth, ThumbHeight)
private val VerticalThumbSize
    get() = DpSize(ThumbHeight, ThumbWidth)

Sources: [live-androidx-material3-material3-material3-slider-lines-3321-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3356–3390)

private val ThumbTrackGapSize: Dp
    get() = SliderTokens.ActiveHandleLeadingSpace
private val TrackInsideCornerSize: Dp
    get() = 2.dp

private enum class SliderComponents {
    THUMB,
    TRACK,
}

private enum class RangeSliderComponents {
    ENDTHUMB,
    STARTTHUMB,
    TRACK,
}

/**
 * Class that holds information about [Slider]'s and [RangeSlider]'s active track and fractional
 * positions where the discrete ticks should be drawn on the track.
 */
@Suppress("DEPRECATION")
@Deprecated("Not necessary with the introduction of Slider state")
@Stable
public class SliderPositions(
    initialActiveRange: ClosedFloatingPointRange<Float> = 0f..1f,
    initialTickFractions: FloatArray = floatArrayOf(),
) {
    /**
     * [ClosedFloatingPointRange] that indicates the current active range for the start to thumb for
     * a [Slider] and start thumb to end thumb for a [RangeSlider].
     */
    public var activeRange: ClosedFloatingPointRange<Float> by mutableStateOf(initialActiveRange)
        internal set

    /**

Sources: [live-androidx-material3-material3-material3-slider-lines-3356-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3391–3425)

     * The discrete points where a tick should be drawn on the track. Each value of tickFractions
     * should be within the range [0f, 1f]. If the track is continuous, then tickFractions will be
     * an empty [FloatArray].
     */
    public var tickFractions: FloatArray by mutableStateOf(initialTickFractions)
        internal set

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is SliderPositions) return false

        if (activeRange != other.activeRange) return false
        if (!tickFractions.contentEquals(other.tickFractions)) return false

        return true
    }

    override fun hashCode(): Int {
        var result = activeRange.hashCode()
        result = 31 * result + tickFractions.contentHashCode()
        return result
    }
}

/**
 * Class that holds information about [Slider]'s active range.
 *
 * @param value [Float] that indicates the initial position of the thumb. If outside of [trackRange]
 *   provided, value will be coerced to this range.
 * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
 *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
 *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
 *   continuously and allow any value from the range. Must not be negative.
 * @param trackRange range of values that Slider values can take. [value] will be coerced to this
 *   range.

Sources: [live-androidx-material3-material3-material3-slider-lines-3391-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3426–3460)

 */
@Stable
public class SliderState
@RememberInComposition
public constructor(
    value: Float = 0f,
    @IntRange(from = 0) public val steps: Int = 0,
    public val trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
) : DraggableState {

    private var valueState by mutableFloatStateOf(value)

    /** [Float] that indicates the value that the thumb currently is in respect to the track. */
    public var value: Float
        set(newVal) {
            valueState =
                if (shouldAutoSnap) {
                    calculateSnappedValue(newVal)
                } else {
                    newVal
                }
        }
        get() = valueState

    private fun calculateSnappedValue(newVal: Float): Float {
        val coercedValue = newVal.coerceIn(trackRange.start, trackRange.endInclusive)
        return snapValueToTick(
            coercedValue,
            tickFractions,
            trackRange.start,
            trackRange.endInclusive,
        )
    }

    override suspend fun drag(

Sources: [live-androidx-material3-material3-material3-slider-lines-3426-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3461–3495)

        dragPriority: MutatePriority,
        block: suspend DragScope.() -> Unit,
    ): Unit = coroutineScope {
        isDragging = true
        try {
            scrollMutex.mutateWith(dragScope, dragPriority, block)
        } finally {
            isDragging = false
        }
    }

    override fun dispatchRawDelta(delta: Float) {
        dispatchRawDeltaInternal(delta)
    }

    internal fun dispatchRawDeltaInternal(
        delta: Float,
        onValueChange: ((Float) -> Unit)? = null,
    ) {
        val maxPx: Float
        val minPx: Float
        if (orientation == Vertical) {
            maxPx = max(totalHeight - thumbHeight / 2f, 0f)
            minPx = min(thumbHeight / 2f, maxPx)
        } else {
            maxPx = max(totalWidth - thumbWidth / 2f, 0f)
            minPx = min(thumbWidth / 2f, maxPx)
        }
        rawOffset = (rawOffset + delta + pressOffset)
        pressOffset = 0f
        val offsetInTrack = rawOffset.coerceIn(minPx, maxPx)
        val scaledUserValue = calculateSnappedValue(scaleToUserValue(minPx, maxPx, offsetInTrack))
        if (scaledUserValue != this.value) {
            if (onValueChange != null) {
                onValueChange(scaledUserValue)

Sources: [live-androidx-material3-material3-material3-slider-lines-3461-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3496–3530)

            } else {
                this.value = scaledUserValue
            }
        }
    }

    /**
     * Controls the auto-snapping mechanism for slider steps.
     *
     * When `true` (default), any updates to [value] will automatically snap to the nearest tick
     * fraction based on the number of [steps].
     *
     * Disabling auto-snapping (`false`) allows [value] to be set to any continuous value between
     * [trackRange] without snapping. This is particularly useful for programmatic animations,
     * smooth transitions, or custom drag gestures where discrete step snapping is temporarily or
     * permanently undesired.
     *
     * Since this is defined on the state, it can be dynamically toggled during gestures or
     * animations without triggering a full layout recomposition.
     */
    @get:JvmName("shouldAutoSnap") public var shouldAutoSnap: Boolean = true

    internal val tickFractions = stepsToTickFractions(steps)
    private var totalWidth by mutableIntStateOf(0)
    private var totalHeight by mutableIntStateOf(0)
    internal var orientation = Horizontal
    internal var reverseVerticalDirection = false
    internal var isRtl = false
    internal var isFocused by mutableStateOf(false)
    internal var thumbWidth by mutableIntStateOf(0)
    internal var thumbHeight by mutableIntStateOf(0)

    /**
     * The fraction of the track that the thumb currently occupies.
     *

Sources: [live-androidx-material3-material3-material3-slider-lines-3496-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 351–385)

 * @param state [SliderState] which contains the slider's current value.
 * @param modifier the [Modifier] to be applied to this slider
 * @param enabled controls the enabled state of this slider. When `false`, this component will not
 *   respond to user input, and it will appear visually disabled and disabled to accessibility
 *   services.
 * @param onValueChange callback in which value should be updated
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the slider value (use [onValueChange] instead), but rather to know when the user has
 *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
 *   called on every step.
 * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
 *   different states. See [SliderDefaults.colors].
 * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
 *   for this slider. You can create and pass in your own `remember`ed instance to observe
 *   [Interaction]s and customize the appearance / behavior of this slider in different states.
 * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 */
@Deprecated(message = "Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
@Composable
public fun Slider(
    state: SliderState,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    onValueChange: ((Float) -> Unit)? = null,
    onValueChangeFinished: (() -> Unit)? = null,
    colors: SliderColors = SliderDefaults.colors(),
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    thumb: @Composable (SliderState) -> Unit = { _ ->
        SliderDefaults.Thumb(
            interactionSource = interactionSource,
            colors = colors,
            enabled = enabled,

Sources: [live-androidx-material3-material3-material3-slider-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3531–3565)

     * The value is coerced (clamped) to the bounds of [trackRange] before calculating its
     * fractional position (from `0f` to `1f`) on the track.
     */
    @get:FloatRange(from = 0.0, to = 1.0)
    public val coercedValueAsFraction: Float
        get() =
            calcFraction(
                trackRange.start,
                trackRange.endInclusive,
                value.coerceIn(trackRange.start, trackRange.endInclusive),
            )

    /**
     * Indicates whether the slider is currently being dragged.
     *
     * This is set to `true` when a drag gesture starts (either via user touch interaction or
     * programmatically via `drag`) and set back to `false` when the gesture completes or is
     * cancelled.
     */
    public var isDragging: Boolean by mutableStateOf(false)
        internal set

    internal fun updateDimensions(newTotalWidth: Int, newTotalHeight: Int) {
        totalWidth = newTotalWidth
        totalHeight = newTotalHeight
    }

    internal fun onPress(pos: Offset) {
        val to =
            if (orientation == Vertical) {
                if (reverseVerticalDirection) totalHeight - pos.y else pos.y
            } else {
                if (isRtl) totalWidth - pos.x else pos.x
            }
        pressOffset = to - rawOffset

Sources: [live-androidx-material3-material3-material3-slider-lines-3531-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3566–3600)

    }

    private var rawOffset by mutableFloatStateOf(scaleToOffset(0f, 0f, value))
    private var pressOffset by mutableFloatStateOf(0f)
    private val dragScope: DragScope =
        object : DragScope {
            override fun dragBy(pixels: Float): Unit = dispatchRawDeltaInternal(pixels)
        }

    private val scrollMutex = MutatorMutex()

    private fun scaleToUserValue(minPx: Float, maxPx: Float, offset: Float) =
        scale(minPx, maxPx, offset, trackRange.start, trackRange.endInclusive)

    private fun scaleToOffset(minPx: Float, maxPx: Float, userValue: Float) =
        scale(trackRange.start, trackRange.endInclusive, userValue, minPx, maxPx)

    public companion object {
        /**
         * The default [Saver] implementation for [SliderState].
         *
         * @param steps if positive, specifies the amount of discrete allowable values between the
         *   endpoints of [trackRange].
         * @param trackRange range of values that Slider values can take. [value] will be coerced to
         *   this range.
         */
        public fun Saver(
            steps: Int,
            trackRange: ClosedFloatingPointRange<Float>,
        ): Saver<SliderState, *> =
            listSaver(
                save = { listOf(it.value) },
                restore = {
                    SliderState(value = it[0] as Float, steps = steps, trackRange = trackRange)
                },

Sources: [live-androidx-material3-material3-material3-slider-lines-3566-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 36–70)

import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.indication
import androidx.compose.foundation.interaction.DragInteraction
import androidx.compose.foundation.interaction.FocusInteraction
import androidx.compose.foundation.interaction.Interaction
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.PressInteraction
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.requiredSizeIn
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentHeight
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.material3.RangeSliderState.Companion.Saver
import androidx.compose.material3.SliderState.Companion.Saver
import androidx.compose.material3.internal.IncreaseHorizontalSemanticsBounds
import androidx.compose.material3.internal.IncreaseVerticalSemanticsBounds
import androidx.compose.material3.internal.Strings
import androidx.compose.material3.internal.awaitHorizontalPointerSlopOrCancellation
import androidx.compose.material3.internal.getString
import androidx.compose.material3.internal.pointerSlop
import androidx.compose.material3.tokens.SliderTokens
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.Stable
import androidx.compose.runtime.State
import androidx.compose.runtime.annotation.RememberInComposition

Sources: [live-androidx-material3-material3-material3-slider-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3601–3635)

            )
    }
}

/**
 * Creates a [SliderState] that is remembered across compositions.
 *
 * Changes to the provided initial values will **not** result in the state being recreated or
 * changed in any way if it has already been created.
 *
 * @param value [Float] that indicates the initial position of the thumb. If outside of [trackRange]
 *   provided, value will be coerced to this range.
 * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
 *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
 *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
 *   continuously and allow any value from the range. Must not be negative.
 * @param trackRange range of values that Slider values can take. [value] will be coerced to this
 *   range.
 */
@Composable
public fun rememberSliderState(
    value: Float = 0f,
    @IntRange(from = 0) steps: Int = 0,
    trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
): SliderState {
    return rememberSaveable(saver = SliderState.Saver(steps = steps, trackRange = trackRange)) {
        SliderState(value = value, steps = steps, trackRange = trackRange)
    }
}

/**
 * Class that holds information about [RangeSlider]'s active range.
 *
 * @param startValue [Float] that indicates the initial start value of the selected range (for the
 *   start thumb). This represents a specific position on the track and is coerced to the bounds of

Sources: [live-androidx-material3-material3-material3-slider-lines-3601-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3636–3670)

 *   [trackRange].
 * @param endValue [Float] that indicates the initial end value of the selected range (for the end
 *   thumb). This represents a specific position on the track and is coerced to the bounds of
 *   [trackRange].
 * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
 *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
 *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
 *   continuously and allow any value from the range. Must not be negative.
 * @param trackRange the full range of values that the entire Range Slider track represents. This
 *   defines the absolute boundaries/constraints of the slider (from minimum to maximum), and the
 *   individual thumb values ([startValue] and [endValue]) are coerced to this range.
 */
@Stable
public class RangeSliderState
@RememberInComposition
public constructor(
    startValue: Float = 0f,
    endValue: Float = 1f,
    @IntRange(from = 0) public val steps: Int = 0,
    public val trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
) {

    private val coercedStart = startValue.coerceIn(trackRange)
    private val coercedEnd = endValue.coerceIn(trackRange)
    private var startValueState by mutableFloatStateOf(minOf(coercedStart, coercedEnd))
    private var endValueState by mutableFloatStateOf(maxOf(coercedStart, coercedEnd))

    /** [Float] that indicates the start of the selected range for the [RangeSlider]. */
    public var startValue: Float
        set(newVal) {
            val coercedValue = newVal.coerceIn(trackRange.start, endValue)
            val snappedValue =
                snapValueToTick(
                    coercedValue,
                    tickFractions,

Sources: [live-androidx-material3-material3-material3-slider-lines-3636-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3671–3705)

                    trackRange.start,
                    trackRange.endInclusive,
                )
            startValueState = snappedValue
        }
        get() = startValueState

    /** [Float] that indicates the end of the selected range for the [RangeSlider]. */
    public var endValue: Float
        set(newVal) {
            val coercedValue = newVal.coerceIn(startValue, trackRange.endInclusive)
            val snappedValue =
                snapValueToTick(
                    coercedValue,
                    tickFractions,
                    trackRange.start,
                    trackRange.endInclusive,
                )
            endValueState = snappedValue
        }
        get() = endValueState

    internal val tickFractions = stepsToTickFractions(steps)

    internal var startThumbWidth by mutableFloatStateOf(0f)
    internal var startThumbHeight by mutableFloatStateOf(0f)
    internal var endThumbWidth by mutableFloatStateOf(0f)
    internal var endThumbHeight by mutableFloatStateOf(0f)
    internal var totalWidth by mutableIntStateOf(0)
    internal var rawOffsetStart by mutableFloatStateOf(0f)
    internal var rawOffsetEnd by mutableFloatStateOf(0f)
    internal var isDragging by mutableStateOf(false)

    internal var isRtl by mutableStateOf(false)
    internal var isStartFocused by mutableStateOf(false)

Sources: [live-androidx-material3-material3-material3-slider-lines-3671-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3706–3740)

    internal var isEndFocused by mutableStateOf(false)

    private var maxPx by mutableFloatStateOf(0f)
    private var minPx by mutableFloatStateOf(0f)

    internal fun onDrag(
        isStart: Boolean,
        offset: Float,
        onValueChange: ((SliderRange) -> Unit)? = null,
    ) {
        val scaledUserValue =
            if (isStart) {
                rawOffsetStart = (rawOffsetStart + offset)
                rawOffsetEnd = scaleToOffset(minPx, maxPx, endValue)
                val offsetEnd = rawOffsetEnd
                val offsetStart = rawOffsetStart.coerceIn(minPx, offsetEnd)
                val userStart =
                    snapValueToTick(
                        scaleToUserValue(minPx, maxPx, offsetStart),
                        tickFractions,
                        trackRange.start,
                        trackRange.endInclusive,
                    )
                SliderRange(userStart.coerceAtMost(endValue), endValue)
            } else {
                rawOffsetEnd = (rawOffsetEnd + offset)
                rawOffsetStart = scaleToOffset(minPx, maxPx, startValue)
                val offsetStart = rawOffsetStart
                val offsetEnd = rawOffsetEnd.coerceIn(offsetStart, maxPx)
                val userEnd =
                    snapValueToTick(
                        scaleToUserValue(minPx, maxPx, offsetEnd),
                        tickFractions,
                        trackRange.start,
                        trackRange.endInclusive,

Sources: [live-androidx-material3-material3-material3-slider-lines-3706-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3741–3775)

                    )
                SliderRange(startValue, userEnd.coerceAtLeast(startValue))
            }
        if (scaledUserValue != SliderRange(startValue, endValue)) {
            if (onValueChange != null) {
                onValueChange(scaledUserValue)
            } else {
                this.startValue = scaledUserValue.start
                this.endValue = scaledUserValue.endInclusive
            }
        }
    }

    internal val coercedStartValueAsFraction
        get() = calcFraction(trackRange.start, trackRange.endInclusive, startValue)

    internal val coercedEndValueAsFraction
        get() = calcFraction(trackRange.start, trackRange.endInclusive, endValue)

    internal val startSteps
        get() = floor(steps * coercedEndValueAsFraction).toInt()

    internal val endSteps
        get() = floor(steps * (1f - coercedStartValueAsFraction)).toInt()

    // scales offset from within minPx..maxPx to within trackRange.start..trackRange.end
    private fun scaleToUserValue(minPx: Float, maxPx: Float, offset: Float) =
        scale(minPx, maxPx, offset, trackRange.start, trackRange.endInclusive)

    // scales float userValue within trackRange.start..trackRange.end to within minPx..maxPx
    private fun scaleToOffset(minPx: Float, maxPx: Float, userValue: Float) =
        scale(trackRange.start, trackRange.endInclusive, userValue, minPx, maxPx)

    internal fun updateMinMaxPx() {
        val newMaxPx = max(totalWidth - endThumbWidth / 2, 0f)

Sources: [live-androidx-material3-material3-material3-slider-lines-3741-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3776–3810)

        val newMinPx = min(startThumbWidth / 2, newMaxPx)
        if (!isDragging) {
            minPx = newMinPx
            maxPx = newMaxPx
            rawOffsetStart = scaleToOffset(minPx, maxPx, startValue)
            rawOffsetEnd = scaleToOffset(minPx, maxPx, endValue)
        }
    }

    public companion object {
        /**
         * The default [Saver] implementation for [RangeSliderState].
         *
         * @param steps if positive, specifies the amount of discrete allowable values between the
         *   endpoints of [trackRange].
         * @param trackRange range of values that Range Slider values can take. [startValue] and
         *   [endValue] will be coerced to this range.
         */
        public fun Saver(
            steps: Int,
            trackRange: ClosedFloatingPointRange<Float>,
        ): Saver<RangeSliderState, *> =
            listSaver(
                save = { listOf(it.startValue, it.endValue) },
                restore = {
                    RangeSliderState(
                        startValue = it[0] as Float,
                        endValue = it[1] as Float,
                        steps = steps,
                        trackRange = trackRange,
                    )
                },
            )
    }
}

Sources: [live-androidx-material3-material3-material3-slider-lines-3776-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3811–3845)


/**
 * Creates a [RangeSliderState] that is remembered across compositions.
 *
 * Changes to the provided initial values will **not** result in the state being recreated or
 * changed in any way if it has already been created.
 *
 * @param startValue [Float] that indicates the initial start value of the selected range (for the
 *   start thumb). This represents a specific position on the track and is coerced to the bounds of
 *   [trackRange].
 * @param endValue [Float] that indicates the initial end value of the selected range (for the end
 *   thumb). This represents a specific position on the track and is coerced to the bounds of
 *   [trackRange].
 * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
 *   of [trackRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
 *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
 *   continuously and allow any value from the range. Must not be negative.
 * @param trackRange the full range of values that the entire Range Slider track represents. This
 *   defines the absolute boundaries/constraints of the slider (from minimum to maximum), and the
 *   individual thumb values ([startValue] and [endValue]) are coerced to this range.
 */
@Composable
public fun rememberRangeSliderState(
    startValue: Float = 0f,
    endValue: Float = 1f,
    @IntRange(from = 0) steps: Int = 0,
    trackRange: ClosedFloatingPointRange<Float> = 0f..1f,
): RangeSliderState {
    return rememberSaveable(
        saver = RangeSliderState.Saver(steps = steps, trackRange = trackRange)
    ) {
        RangeSliderState(
            startValue = startValue,
            endValue = endValue,
            steps = steps,

Sources: [live-androidx-material3-material3-material3-slider-lines-3811-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3846–3880)

            trackRange = trackRange,
        )
    }
}

/**
 * Immutable float range for [RangeSlider]
 *
 * Used in [RangeSlider] to determine the active track range for the component. The range is as
 * follows: SliderRange.start..SliderRange.endInclusive.
 */
@Immutable
@JvmInline
internal value class SliderRange(val packedValue: Long) {
    /** start of the [SliderRange] */
    @Stable
    val start: Float
        get() {
            // Explicitly compare against packed values to avoid auto-boxing of Size.Unspecified
            check(this.packedValue != Unspecified.packedValue) { "SliderRange is unspecified" }
            return unpackFloat1(packedValue)
        }

    /** End (inclusive) of the [SliderRange] */
    @Stable
    val endInclusive: Float
        get() {
            // Explicitly compare against packed values to avoid auto-boxing of Size.Unspecified
            check(this.packedValue != Unspecified.packedValue) { "SliderRange is unspecified" }
            return unpackFloat2(packedValue)
        }

    companion object {
        /**
         * Represents an unspecified [SliderRange] value, usually a replacement for `null` when a

Sources: [live-androidx-material3-material3-material3-slider-lines-3846-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 386–420)

        )
    },
    track: @Composable (SliderState) -> Unit = { sliderState ->
        SliderDefaults.Track(colors = colors, enabled = enabled, sliderState = sliderState)
    },
) {
    Slider(
        state = state,
        onValueChange = onValueChange ?: { state.value = it },
        modifier = modifier,
        enabled = enabled,
        onValueChangeFinished = onValueChangeFinished,
        colors = colors,
        interactionSource = interactionSource,
        thumb = thumb,
        track = track,
    )
}

/**
 * [Material Design slider](https://m3.material.io/components/sliders/overview)
 *
 * Vertical Sliders allow users to make selections from a range of values.
 *
 * Vertical Sliders reflect a range of values along a vertical bar, from which users may select a
 * single value. They are ideal for adjusting settings such as volume, brightness, or applying image
 * filters.
 *
 * ![Vertical sliders
 * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk1j0t-05.png?alt=media&token=3b884058-21ca-4d72-ba5e-5afdb59fa01e)
 *
 * Vertical Slider:
 *
 * @sample androidx.compose.material3.samples.VerticalSliderSample
 *

Sources: [live-androidx-material3-material3-material3-slider-lines-386-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3881–3915)

         * primitive value is desired.
         */
        @Stable
        val Unspecified
            get() = SliderRange(Float.NaN, Float.NaN)
    }

    /** String representation of the [SliderRange] */
    override fun toString() =
        if (isSpecified) {
            "$start..$endInclusive"
        } else {
            "FloatRange.Unspecified"
        }
}

/**
 * Creates a [SliderRange] from a given start and endInclusive float. It requires endInclusive to
 * be >= start.
 *
 * @param start float that indicates the start of the range
 * @param endInclusive float that indicates the end of the range
 */
@Stable
internal fun SliderRange(start: Float, endInclusive: Float): SliderRange {
    val isUnspecified = start.isNaN() && endInclusive.isNaN()

    require(isUnspecified || start <= endInclusive) {
        "start($start) must be <= endInclusive($endInclusive)"
    }
    return SliderRange(packFloats(start, endInclusive))
}

/**
 * Creates a [SliderRange] from a given [ClosedFloatingPointRange]. It requires

Sources: [live-androidx-material3-material3-material3-slider-lines-3881-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 3916–3941)

 * range.endInclusive >= range.start.
 *
 * @param range the ClosedFloatingPointRange<Float> for the range.
 */
@Stable
internal fun SliderRange(range: ClosedFloatingPointRange<Float>): SliderRange {
    val start = range.start
    val endInclusive = range.endInclusive
    val isUnspecified = start.isNaN() && endInclusive.isNaN()
    require(isUnspecified || start <= endInclusive) {
        "ClosedFloatingPointRange<Float>.start($start) must be <= " +
            "ClosedFloatingPoint.endInclusive($endInclusive)"
    }
    return SliderRange(packFloats(start, endInclusive))
}

/** Check for if a given [SliderRange] is not [SliderRange.Unspecified]. */
@Stable
internal val SliderRange.isSpecified: Boolean
    get() = packedValue != SliderRange.Unspecified.packedValue

internal val CornerSizeAlignmentLine = VerticalAlignmentLine(::min)

private val insetFocusRingPadding
    get() = 4.dp


Sources: [live-androidx-material3-material3-material3-slider-lines-3916-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 421–454)

 * Vertical Slider with a centered track:
 *
 * @sample androidx.compose.material3.samples.VerticalCenteredSliderSample
 * @param state [SliderState] which contains the slider's current value.
 * @param onValueChange callback in which value should be updated from the [state] (e.g.
 *   `state.value = it`)
 * @param modifier the [Modifier] to be applied to this slider
 * @param enabled controls the enabled state of this slider. When `false`, this component will not
 *   respond to user input, and it will appear visually disabled and disabled to accessibility
 *   services.
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the slider value (use [onValueChange] instead), but rather to know when the user has
 *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
 *   called on every step.
 * @param topToBottom controls the direction of this slider. When true (default), the slider
 *   progresses from top to bottom (top represents the minimum value and bottom represents the
 *   maximum value). When false, the slider progresses from bottom to top (bottom represents the
 *   minimum value and top represents the maximum value).
 * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
 *   different states. See [SliderDefaults.colors].
 * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
 *   for this slider. You can create and pass in your own `remember`ed instance to observe
 *   [Interaction]s and customize the appearance / behavior of this slider in different states.
 * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 *
 * @material3expressive
 */
@Composable
public fun VerticalSlider(
    state: SliderState,
    onValueChange: (Float) -> Unit,

Sources: [live-androidx-material3-material3-material3-slider-lines-421-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 455–489)

    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    onValueChangeFinished: (() -> Unit)? = null,
    topToBottom: Boolean = true,
    colors: SliderColors = SliderDefaults.colors(),
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    thumb: @Composable (SliderState) -> Unit = { _ ->
        SliderDefaults.Thumb(
            interactionSource = interactionSource,
            isVertical = true,
            colors = colors,
            enabled = enabled,
            thumbSize = VerticalThumbSize,
        )
    },
    track: @Composable (SliderState) -> Unit = { sliderState ->
        SliderDefaults.Track(
            colors = colors,
            enabled = enabled,
            sliderState = sliderState,
            trackCornerSize = Dp.Unspecified,
        )
    },
) {
    require(state.steps >= 0) { "steps should be >= 0" }

    state.orientation = Vertical
    state.reverseVerticalDirection = !topToBottom

    SliderImpl(
        state = state,
        modifier = modifier,
        enabled = enabled,
        onValueChange = onValueChange,
        onValueChangeFinished = onValueChangeFinished,

Sources: [live-androidx-material3-material3-material3-slider-lines-455-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 490–524)

        interactionSource = interactionSource,
        thumb = thumb,
        track = track,
    )
}

/**
 * [Material Design slider](https://m3.material.io/components/sliders/overview)
 *
 * Vertical Sliders allow users to make selections from a range of values.
 *
 * Vertical Sliders reflect a range of values along a vertical bar, from which users may select a
 * single value. They are ideal for adjusting settings such as volume, brightness, or applying image
 * filters.
 *
 * ![Vertical sliders
 * image](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm7lk1j0t-05.png?alt=media&token=3b884058-21ca-4d72-ba5e-5afdb59fa01e)
 *
 * Vertical Slider:
 *
 * @sample androidx.compose.material3.samples.VerticalSliderSample
 *
 * Vertical Slider with a centered track:
 *
 * @sample androidx.compose.material3.samples.VerticalCenteredSliderSample
 * @param state [SliderState] which contains the slider's current value.
 * @param modifier the [Modifier] to be applied to this slider
 * @param enabled controls the enabled state of this slider. When `false`, this component will not
 *   respond to user input, and it will appear visually disabled and disabled to accessibility
 *   services.
 * @param onValueChange callback in which value should be updated
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the slider value (use [onValueChange] instead), but rather to know when the user has
 *   completed selecting a new value by ending a drag or a click. For keyboard movements, this is
 *   called on every step.

Sources: [live-androidx-material3-material3-material3-slider-lines-490-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 525–559)

 * @param topToBottom controls the direction of this slider. When true (default), the slider
 *   progresses from top to bottom (top represents the minimum value and bottom represents the
 *   maximum value). When false, the slider progresses from bottom to top (bottom represents the
 *   minimum value and top represents the maximum value).
 * @param colors [SliderColors] that will be used to resolve the colors used for this slider in
 *   different states. See [SliderDefaults.colors].
 * @param interactionSource the [MutableInteractionSource] representing the stream of [Interaction]s
 *   for this slider. You can create and pass in your own `remember`ed instance to observe
 *   [Interaction]s and customize the appearance / behavior of this slider in different states.
 * @param thumb the thumb to be displayed on the slider, it is placed on top of the track. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 * @param track the track to be displayed on the slider, it is placed underneath the thumb. The
 *   lambda receives a [SliderState] which is used to obtain the current active track.
 *
 * @material3expressive
 */
@Deprecated(message = "Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
@Composable
public fun VerticalSlider(
    state: SliderState,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    onValueChange: ((Float) -> Unit)? = null,
    onValueChangeFinished: (() -> Unit)? = null,
    topToBottom: Boolean = true,
    colors: SliderColors = SliderDefaults.colors(),
    interactionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    thumb: @Composable (SliderState) -> Unit = { _ ->
        SliderDefaults.Thumb(
            interactionSource = interactionSource,
            isVertical = true,
            colors = colors,
            enabled = enabled,
            thumbSize = VerticalThumbSize,
        )

Sources: [live-androidx-material3-material3-material3-slider-lines-525-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 560–594)

    },
    track: @Composable (SliderState) -> Unit = { sliderState ->
        SliderDefaults.Track(
            colors = colors,
            enabled = enabled,
            sliderState = sliderState,
            trackCornerSize = Dp.Unspecified,
        )
    },
) {
    VerticalSlider(
        state = state,
        onValueChange = onValueChange ?: { state.value = it },
        modifier = modifier,
        enabled = enabled,
        onValueChangeFinished = onValueChangeFinished,
        topToBottom = topToBottom,
        colors = colors,
        interactionSource = interactionSource,
        thumb = thumb,
        track = track,
    )
}

/**
 * [Material Design range slider](https://m3.material.io/components/sliders/overview)
 *
 * Range Sliders expand upon [Slider] using the same concepts but allow the user to select 2 values.
 *
 * The two values are still bounded by the value range but they also cannot cross each other.
 *
 * Use continuous Range Sliders to allow users to make meaningful selections that don’t require
 * specific values:
 *
 * @sample androidx.compose.material3.samples.RangeSliderSample

Sources: [live-androidx-material3-material3-material3-slider-lines-560-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 595–629)

 *
 * You can allow the user to choose only between predefined set of values by specifying the amount
 * of steps between min and max values:
 *
 * @sample androidx.compose.material3.samples.StepRangeSliderSample
 * @param value current values of the RangeSlider. If either value is outside of [valueRange]
 *   provided, it will be coerced to this range.
 * @param onValueChange lambda in which values should be updated
 * @param modifier modifiers for the Range Slider layout
 * @param enabled whether or not component is enabled and can we interacted with or not
 * @param valueRange range of values that Range Slider values can take. Passed [value] will be
 *   coerced to this range
 * @param steps if positive, specifies the amount of discrete allowable values between the endpoints
 *   of [valueRange]. For example, a range from 0 to 10 with 4 [steps] allows 4 values evenly
 *   distributed between 0 and 10 (i.e., 2, 4, 6, 8). If [steps] is 0, the slider will behave
 *   continuously and allow any value from the range. Must not be negative.
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the range slider value (use [onValueChange] instead), but rather to know when the user
 *   has completed selecting a new value by ending a drag or a click. For keyboard movements, this
 *   is called on every step.
 * @param colors [SliderColors] that will be used to determine the color of the Range Slider parts
 *   in different state. See [SliderDefaults.colors] to customize.
 */
@Deprecated(
    message =
        "Use the RangeSlider overload that accepts RangeSliderState, onValueChange, and onValueChangeFinished instead.",
    replaceWith =
        ReplaceWith(
            "RangeSlider(state = rememberRangeSliderState(value.start, value.endInclusive, steps, trackRange = valueRange), onValueChange = onValueChange, modifier = modifier, enabled = enabled, onValueChangeFinished = onValueChangeFinished, colors = colors)"
        ),
)
@Composable
public fun RangeSlider(
    value: ClosedFloatingPointRange<Float>,
    onValueChange: (ClosedFloatingPointRange<Float>) -> Unit,

Sources: [live-androidx-material3-material3-material3-slider-lines-595-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 630–664)

    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
    @IntRange(from = 0) steps: Int = 0,
    onValueChangeFinished: (() -> Unit)? = null,
    colors: SliderColors = SliderDefaults.colors(),
) {
    val startThumbInteractionSource: MutableInteractionSource = remember {
        MutableInteractionSource()
    }
    val endThumbInteractionSource: MutableInteractionSource = remember {
        MutableInteractionSource()
    }

    val state =
        remember(steps, valueRange) {
            RangeSliderState(value.start, value.endInclusive, steps, valueRange)
        }

    state.startValue = value.start
    state.endValue = value.endInclusive

    RangeSlider(
        state = state,
        onValueChange = onValueChange,
        modifier = modifier,
        enabled = enabled,
        onValueChangeFinished = onValueChangeFinished,
        colors = colors,
        startThumbInteractionSource = startThumbInteractionSource,
        endThumbInteractionSource = endThumbInteractionSource,
        startThumb = {
            SliderDefaults.Thumb(
                interactionSource = startThumbInteractionSource,
                colors = colors,

Sources: [live-androidx-material3-material3-material3-slider-lines-630-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 665–699)

                enabled = enabled,
            )
        },
        endThumb = {
            SliderDefaults.Thumb(
                interactionSource = endThumbInteractionSource,
                colors = colors,
                enabled = enabled,
            )
        },
        track = { rangeSliderState ->
            SliderDefaults.Track(
                colors = colors,
                enabled = enabled,
                rangeSliderState = rangeSliderState,
            )
        },
    )
}

/**
 * [Material Design range slider](https://m3.material.io/components/sliders/overview)
 *
 * Range Sliders expand upon [Slider] using the same concepts but allow the user to select 2 values.
 *
 * The two values are still bounded by the value range but they also cannot cross each other.
 *
 * It uses the provided startThumb for the slider's start thumb and endThumb for the slider's end
 * thumb. It also uses the provided track for the slider's track. If nothing is passed for these
 * parameters, it will use [SliderDefaults.Thumb] and [SliderDefaults.Track] for the thumbs and
 * track.
 *
 * Use continuous Range Sliders to allow users to make meaningful selections that don’t require
 * specific values:
 *

Sources: [live-androidx-material3-material3-material3-slider-lines-665-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 700–731)

 * @sample androidx.compose.material3.samples.RangeSliderSample
 *
 * You can allow the user to choose only between predefined set of values by specifying the amount
 * of steps between min and max values:
 *
 * @sample androidx.compose.material3.samples.StepRangeSliderSample
 *
 * A custom start/end thumb and track can be provided:
 *
 * @sample androidx.compose.material3.samples.RangeSliderWithCustomComponents
 * @param state [RangeSliderState] which contains the current values of the RangeSlider.
 * @param onValueChange callback in which values should be updated from the [state] (e.g.
 *   `state.startValue = it.start` and `state.endValue = it.endInclusive`)
 * @param modifier modifiers for the Range Slider layout
 * @param enabled whether or not component is enabled and can we interacted with or not
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the range slider value (use [onValueChange] instead), but rather to know when the user
 *   has completed selecting a new value by ending a drag or a click. For keyboard movements, this
 *   is called on every step.
 * @param colors [SliderColors] that will be used to determine the color of the Range Slider parts
 *   in different state. See [SliderDefaults.colors] to customize.
 * @param startThumbInteractionSource the [MutableInteractionSource] representing the stream of
 *   [Interaction]s for the start thumb. You can create and pass in your own `remember`ed instance
 *   to observe.
 * @param endThumbInteractionSource the [MutableInteractionSource] representing the stream of
 *   [Interaction]s for the end thumb. You can create and pass in your own `remember`ed instance to
 *   observe.
 * @param startThumb the start thumb to be displayed on the Range Slider. The lambda receives a
 *   [RangeSliderState] which is used to obtain the current active track.
 * @param endThumb the end thumb to be displayed on the Range Slider. The lambda receives a
 *   [RangeSliderState] which is used to obtain the current active track.
 * @param track the track to be displayed on the range slider, it is placed underneath the thumb.

Sources: [live-androidx-material3-material3-material3-slider-lines-700-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 71–105)

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.geometry.lerp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PointMode
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.takeOrElse
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.input.pointer.AwaitPointerEventScope
import androidx.compose.ui.input.pointer.PointerIcon
import androidx.compose.ui.input.pointer.PointerId

Sources: [live-androidx-material3-material3-material3-slider-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 732–766)

 *   The lambda receives a [RangeSliderState] which is used to obtain the current active track.
 */
@Composable
public fun RangeSlider(
    state: RangeSliderState,
    onValueChange: (ClosedFloatingPointRange<Float>) -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    onValueChangeFinished: (() -> Unit)? = null,
    colors: SliderColors = SliderDefaults.colors(),
    startThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    endThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    startThumb: @Composable (RangeSliderState) -> Unit = {
        SliderDefaults.Thumb(
            interactionSource = startThumbInteractionSource,
            colors = colors,
            enabled = enabled,
        )
    },
    endThumb: @Composable (RangeSliderState) -> Unit = {
        SliderDefaults.Thumb(
            interactionSource = endThumbInteractionSource,
            colors = colors,
            enabled = enabled,
        )
    },
    track: @Composable (RangeSliderState) -> Unit = { rangeSliderState ->
        SliderDefaults.Track(
            colors = colors,
            enabled = enabled,
            rangeSliderState = rangeSliderState,
        )
    },
) {
    require(state.steps >= 0) { "steps should be >= 0" }

Sources: [live-androidx-material3-material3-material3-slider-lines-732-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 767–801)


    RangeSliderImpl(
        modifier = modifier,
        state = state,
        enabled = enabled,
        onValueChange = onValueChange,
        onValueChangeFinished = onValueChangeFinished,
        startThumbInteractionSource = startThumbInteractionSource,
        endThumbInteractionSource = endThumbInteractionSource,
        startThumb = startThumb,
        endThumb = endThumb,
        track = track,
    )
}

/**
 * [Material Design range slider](https://m3.material.io/components/sliders/overview)
 *
 * Range Sliders expand upon [Slider] using the same concepts but allow the user to select 2 values.
 *
 * The two values are still bounded by the value range but they also cannot cross each other.
 *
 * It uses the provided startThumb for the slider's start thumb and endThumb for the slider's end
 * thumb. It also uses the provided track for the slider's track. If nothing is passed for these
 * parameters, it will use [SliderDefaults.Thumb] and [SliderDefaults.Track] for the thumbs and
 * track.
 *
 * Use continuous Range Sliders to allow users to make meaningful selections that don’t require
 * specific values:
 *
 * @sample androidx.compose.material3.samples.RangeSliderSample
 *
 * You can allow the user to choose only between predefined set of values by specifying the amount
 * of steps between min and max values:
 *

Sources: [live-androidx-material3-material3-material3-slider-lines-767-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 802–835)

 * @sample androidx.compose.material3.samples.StepRangeSliderSample
 *
 * A custom start/end thumb and track can be provided:
 *
 * @sample androidx.compose.material3.samples.RangeSliderWithCustomComponents
 * @param state [RangeSliderState] which contains the current values of the RangeSlider.
 * @param modifier modifiers for the Range Slider layout
 * @param enabled whether or not component is enabled and can we interacted with or not
 * @param onValueChange callback in which values should be updated
 * @param onValueChangeFinished called when value change has ended. This should not be used to
 *   update the range slider value (use [onValueChange] instead), but rather to know when the user
 *   has completed selecting a new value by ending a drag or a click. For keyboard movements, this
 *   is called on every step.
 * @param colors [SliderColors] that will be used to determine the color of the Range Slider parts
 *   in different state. See [SliderDefaults.colors] to customize.
 * @param startThumbInteractionSource the [MutableInteractionSource] representing the stream of
 *   [Interaction]s for the start thumb. You can create and pass in your own `remember`ed instance
 *   to observe.
 * @param endThumbInteractionSource the [MutableInteractionSource] representing the stream of
 *   [Interaction]s for the end thumb. You can create and pass in your own `remember`ed instance to
 *   observe.
 * @param startThumb the start thumb to be displayed on the Range Slider. The lambda receives a
 *   [RangeSliderState] which is used to obtain the current active track.
 * @param endThumb the end thumb to be displayed on the Range Slider. The lambda receives a
 *   [RangeSliderState] which is used to obtain the current active track.
 * @param track the track to be displayed on the range slider, it is placed underneath the thumb.
 *   The lambda receives a [RangeSliderState] which is used to obtain the current active track.
 */
@Deprecated(message = "Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
@Composable
public fun RangeSlider(
    state: RangeSliderState,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,

Sources: [live-androidx-material3-material3-material3-slider-lines-802-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 836–870)

    onValueChange: ((ClosedFloatingPointRange<Float>) -> Unit)? = null,
    onValueChangeFinished: (() -> Unit)? = null,
    colors: SliderColors = SliderDefaults.colors(),
    startThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    endThumbInteractionSource: MutableInteractionSource = remember { MutableInteractionSource() },
    startThumb: @Composable (RangeSliderState) -> Unit = {
        SliderDefaults.Thumb(
            interactionSource = startThumbInteractionSource,
            colors = colors,
            enabled = enabled,
        )
    },
    endThumb: @Composable (RangeSliderState) -> Unit = {
        SliderDefaults.Thumb(
            interactionSource = endThumbInteractionSource,
            colors = colors,
            enabled = enabled,
        )
    },
    track: @Composable (RangeSliderState) -> Unit = { rangeSliderState ->
        SliderDefaults.Track(
            colors = colors,
            enabled = enabled,
            rangeSliderState = rangeSliderState,
        )
    },
) {
    RangeSlider(
        state = state,
        onValueChange =
            onValueChange
                ?: {
                    state.startValue = it.start
                    state.endValue = it.endInclusive
                },

Sources: [live-androidx-material3-material3-material3-slider-lines-836-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 871–905)

        modifier = modifier,
        enabled = enabled,
        onValueChangeFinished = onValueChangeFinished,
        colors = colors,
        startThumbInteractionSource = startThumbInteractionSource,
        endThumbInteractionSource = endThumbInteractionSource,
        startThumb = startThumb,
        endThumb = endThumb,
        track = track,
    )
}

@Composable
private fun SliderImpl(
    modifier: Modifier,
    state: SliderState,
    enabled: Boolean,
    onValueChange: (Float) -> Unit,
    onValueChangeFinished: (() -> Unit)?,
    interactionSource: MutableInteractionSource,
    thumb: @Composable (SliderState) -> Unit,
    track: @Composable (SliderState) -> Unit,
) {
    state.isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val isFocused by interactionSource.collectIsFocusedAsState()
    state.isFocused = isFocused

    val orientation = state.orientation
    val reverseVerticalDirection = state.reverseVerticalDirection

    val reverseDirection =
        (orientation == Horizontal && state.isRtl) ||
            (orientation == Vertical && reverseVerticalDirection)
    val press =
        Modifier.sliderTapModifier(

Sources: [live-androidx-material3-material3-material3-slider-lines-871-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 906–940)

            state = state,
            interactionSource = interactionSource,
            enabled = enabled,
            onValueChange = onValueChange,
            onValueChangeFinished = onValueChangeFinished,
        )
    val draggableState = rememberDraggableState { delta ->
        state.dispatchRawDeltaInternal(delta, onValueChange)
    }
    val drag =
        Modifier.draggable(
            orientation = orientation,
            reverseDirection = reverseDirection,
            enabled = enabled,
            interactionSource = interactionSource,
            onDragStarted = { state.isDragging = true },
            onDragStopped = {
                state.isDragging = false
                onValueChangeFinished?.invoke()
            },
            startDragImmediately = state.isDragging,
            state = draggableState,
        )
    val thumbModifier =
        if (orientation == Vertical) {
            Modifier.layoutId(SliderComponents.THUMB).wrapContentHeight()
        } else {
            Modifier.layoutId(SliderComponents.THUMB).wrapContentWidth()
        }

    val isInsetFocusRing =
        LocalRippleThemeConfiguration.current.focus is RippleThemeConfiguration.Focus.InsetRing

    val focusRingModifier =
        if (isInsetFocusRing) {

Sources: [live-androidx-material3-material3-material3-slider-lines-906-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 941–975)

            Modifier.indication(
                    interactionSource = interactionSource,
                    indication =
                        ripple(
                            focusRingShape = SliderTokens.HandleShape.value,
                            enablePressIndication = false,
                            enableFocusIndication = true,
                            enableDragIndication = false,
                            enableHoverIndication = false,
                        ),
                )
                .padding(if (isFocused) insetFocusRingPadding else 0.dp)
        } else {
            Modifier
        }

    val density = LocalDensity.current

    Layout(
        {
            Box(
                modifier =
                    thumbModifier.then(focusRingModifier).onSizeChanged {
                        val padding =
                            if (isInsetFocusRing && isFocused) {
                                with(density) { (insetFocusRingPadding * 2).roundToPx() }
                            } else {
                                0
                            }
                        state.thumbWidth = it.width - padding
                        state.thumbHeight = it.height - padding
                    }
            ) {
                thumb(state)
            }

Sources: [live-androidx-material3-material3-material3-slider-lines-941-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)

## androidx.compose.material3 Slider.kt source (lines 976–1010)

            Box(modifier = Modifier.layoutId(SliderComponents.TRACK)) { track(state) }
        },
        modifier =
            modifier
                .minimumInteractiveComponentSize()
                .requiredSizeIn(
                    minWidth = if (orientation == Vertical) TrackHeight else ThumbWidth,
                    minHeight = if (orientation == Vertical) ThumbWidth else TrackHeight,
                )
                .sliderSemantics(
                    state = state,
                    enabled = enabled,
                    onValueChange = onValueChange,
                    onValueChangeFinished = onValueChangeFinished,
                )
                .focusable(enabled, interactionSource)
                .slideOnKeyEvents(
                    enabled,
                    state,
                    reverseDirection,
                    onValueChange,
                    onValueChangeFinished,
                    orientation == Vertical,
                )
                .then(press)
                .then(drag),
    ) { measurables, constraints ->
        val trackPadding =
            if (isInsetFocusRing && isFocused) insetFocusRingPadding.roundToPx() else 0

        val thumbPlaceable =
            measurables.fastFirst { it.layoutId == SliderComponents.THUMB }.measure(constraints)

        val trackMeasurable = measurables.fastFirst { it.layoutId == SliderComponents.TRACK }
        val trackPlaceable =

Sources: [live-androidx-material3-material3-material3-slider-lines-976-source](https://android.googlesource.com/platform/frameworks/support/+/2f114e53e43d9e3a141b2b86fee685db2f8d7e0a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt)
