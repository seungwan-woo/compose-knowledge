---
type: reference
title: androidx.compose.ui.input.pointer PointerEvent.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1
    endLine: 35
    sha256: 3dc64fa345ab9f659e1a6963639042be565d75258565c73fa97a4e547da08927
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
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

      @file:Suppress("NOTHING_TO_INLINE", "KotlinRedundantDiagnosticSuppress")

      package androidx.compose.ui.input.pointer

      import androidx.compose.runtime.Immutable
      import androidx.compose.ui.ExperimentalComposeUiApi
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.geometry.Offset
      import androidx.compose.ui.geometry.Size
      import androidx.compose.ui.internal.JvmDefaultWithCompatibility
      import androidx.compose.ui.layout.LayoutCoordinates
      import androidx.compose.ui.unit.IntSize

      /** A [Modifier.Element] that can interact with pointer input. */
      @JvmDefaultWithCompatibility
      public interface PointerInputModifier : Modifier.Element {
          public val pointerInputFilter: PointerInputFilter
      }
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1012-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1012
    endLine: 1046
    sha256: 2690bb6003db4aa044fb3a200d80dab01dffe459a8a0532bfb671f363e09d355
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              uptimeMillis: Long,
              position: Offset,
          ) : this(
              uptimeMillis = uptimeMillis,
              position = position,
              scaleFactor = 1f,
              panOffset = Offset.Zero,
          )

          internal constructor(
              uptimeMillis: Long,
              position: Offset,
              scaleFactor: Float,
              panOffset: Offset,
              originalEventPosition: Offset,
          ) : this(uptimeMillis, position, scaleFactor, panOffset) {
              this.originalEventPosition = originalEventPosition
          }

          public override fun toString(): String {
              return "HistoricalChange(uptimeMillis=$uptimeMillis, " +
                  "position=$position, " +
                  "scaleFactor=$scaleFactor, " +
                  "panOffset=$panOffset)"
          }
      }

      /**
       * An ID for a given pointer.
       *
       * @param value The actual value of the id.
       */
      @kotlin.jvm.JvmInline public value class PointerId(public val value: Long)

      /**
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1047-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1047
    endLine: 1081
    sha256: 84d4b03f5e919b069d99a6ee51f2ed629488c345c2a2690f4f245aa93a6ddbca
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * Describes what aspects of a change has been consumed.
       *
       * @param positionChange True if a position change in this event has been consumed.
       * @param downChange True if a change to down or up has been consumed.
       */
      @Deprecated("Use PointerInputChange.isConsumed and PointerInputChange.consume() instead")
      public class ConsumedData(positionChange: Boolean = false, downChange: Boolean = false) {
          private var change: PointerInputChange? = null

          internal constructor(
              change: PointerInputChange
          ) : this(change.positionChange, change.downChange) {
              this.change = change
          }

          @Suppress("GetterSetterNames")
          @get:Suppress("GetterSetterNames")
          @Deprecated(
              "Partial consumption was deprecated. Use PointerEvent.isConsumed " +
                  "and PointerEvent.consume() instead."
          )
          public var positionChange: Boolean = positionChange
              get() = change?.consumedDelegate?.positionChange ?: (change?.positionChange ?: field)
              set(value) {
                  change?.consumedDelegate?.positionChange = value
                  change?.positionChange = value
                  field = value
              }

          @Suppress("GetterSetterNames")
          @get:Suppress("GetterSetterNames")
          @Deprecated(
              "Partial consumption was deprecated. Use PointerEvent.isConsumed " +
                  "and PointerEvent.consume() instead."
          )
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 106
    endLine: 140
    sha256: 7e36ef74872c1b506ef204dce8060753ce26c89355de65e3874c7874c1715c12
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /** Describes a pointer input change event that has occurred at a particular point in time. */
      public expect class PointerEvent
      internal constructor(
          changes: List<PointerInputChange>,
          internalPointerEvent: InternalPointerEvent?,
      ) {
          /** @param changes The changes. */
          public constructor(changes: List<PointerInputChange>)

          /** The changes. */
          public val changes: List<PointerInputChange>

          /** The state of buttons (e.g. mouse or stylus buttons) during this event. */
          public val buttons: PointerButtons

          /** The state of modifier keys during this event. */
          public val keyboardModifiers: PointerKeyboardModifiers

          /** The primary reason the [PointerEvent] was sent. */
          public var type: PointerEventType
              internal set
      }

      /** Contains the state of pointer buttons (e.g. mouse and stylus buttons). */
      @kotlin.jvm.JvmInline public value class PointerButtons(internal val packedValue: Int = 0)

      /**
       * `true` when the primary button (left mouse button) is pressed or `false` when it isn't pressed.
       */
      public expect val PointerButtons.isPrimaryPressed: Boolean

      /**
       * `true` when the secondary button (right mouse button) is pressed or `false` when it isn't
       * pressed.
       */
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1082-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1082
    endLine: 1116
    sha256: 0e22f4edab1a09f8d4991182321df02f6dd36ce373808997877fa400bd8b339a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public var downChange: Boolean = downChange
              get() = change?.consumedDelegate?.downChange ?: (change?.downChange ?: field)
              set(value) {
                  change?.consumedDelegate?.downChange = value
                  change?.downChange = value
                  field = value
              }
      }

      /**
       * The enumeration of passes where [PointerInputChange] traverses up and down the UI tree.
       *
       * [PointerInputChange]s traverse throw the hierarchy in the following passes:
       * 1. [Initial]: Down the tree from ancestor to descendant.
       * 2. [Main]: Up the tree from descendant to ancestor.
       * 3. [Final]: Down the tree from ancestor to descendant.
       *
       * These passes serve the following purposes:
       * 1. Initial: Allows ancestors to consume aspects of [PointerInputChange] before descendants. This
       *    is where, for example, a scroller may block buttons from getting tapped by other fingers once
       *    scrolling has started.
       * 2. Main: The primary pass where gesture filters should react to and consume aspects of
       *    [PointerInputChange]s. This is the primary path where descendants will interact with
       *    [PointerInputChange]s before parents. This allows for buttons to respond to a tap before a
       *    container of the bottom to respond to a tap.
       * 3. Final: This pass is where children can learn what aspects of [PointerInputChange]s were
       *    consumed by parents during the [Main] pass. For example, this is how a button determines that
       *    it should no longer respond to fingers lifting off of it because a parent scroller has
       *    consumed movement in a [PointerInputChange].
       */
      public enum class PointerEventPass {
          Initial,
          Main,
          Final,
      }
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1117-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1117
    endLine: 1151
    sha256: 3a2daee06380286e98782a6487ae1002cef7adac9356c1ba414a3bd8857a127a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * True if this [PointerInputChange] represents a pointer coming in contact with the screen and that
       * change has not been consumed.
       */
      public fun PointerInputChange.changedToDown(): Boolean = !isConsumed && !previousPressed && pressed

      /**
       * True if this [PointerInputChange] represents a pointer coming in contact with the screen, whether
       * or not that change has been consumed.
       */
      public fun PointerInputChange.changedToDownIgnoreConsumed(): Boolean = !previousPressed && pressed

      /**
       * True if this [PointerInputChange] represents a pointer breaking contact with the screen and that
       * change has not been consumed.
       */
      public fun PointerInputChange.changedToUp(): Boolean = !isConsumed && previousPressed && !pressed

      /**
       * True if this [PointerInputChange] represents a pointer breaking contact with the screen, whether
       * or not that change has been consumed.
       */
      public fun PointerInputChange.changedToUpIgnoreConsumed(): Boolean = previousPressed && !pressed

      /**
       * True if this [PointerInputChange] represents a pointer moving on the screen and some of that
       * movement has not been consumed.
       */
      public fun PointerInputChange.positionChanged(): Boolean =
          this.positionChangeInternal(false) != Offset.Zero

      /**
       * True if this [PointerInputChange] represents a pointer moving on the screen ignoring how much of
       * that movement may have been consumed.
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1152-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1152
    endLine: 1186
    sha256: 986aa592dfe671660ca1bc9e5146c3dfde335727a17c4abdac760e76438d8265
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       */
      public fun PointerInputChange.positionChangedIgnoreConsumed(): Boolean =
          this.positionChangeInternal(true) != Offset.Zero

      /**
       * The distance that the pointer has moved on the screen minus any distance that has been consumed.
       */
      public fun PointerInputChange.positionChange(): Offset = this.positionChangeInternal(false)

      /**
       * The distance that the pointer has moved on the screen, ignoring the fact that it might have been
       * consumed.
       */
      public fun PointerInputChange.positionChangeIgnoreConsumed(): Offset =
          this.positionChangeInternal(true)

      private fun PointerInputChange.positionChangeInternal(ignoreConsumed: Boolean = false): Offset {
          val previousPosition = previousPosition
          val currentPosition = position

          val offset = currentPosition - previousPosition

          return if (!ignoreConsumed && isConsumed) Offset.Zero else offset
      }

      /** True if this [PointerInputChange]'s movement has been consumed. */
      @Deprecated(
          "Partial consumption has been deprecated. Use isConsumed instead",
          replaceWith = ReplaceWith("isConsumed"),
      )
      public fun PointerInputChange.positionChangeConsumed(): Boolean = isConsumed

      /** True if any aspect of this [PointerInputChange] has been consumed. */
      @Deprecated(
          "Partial consumption has been deprecated. Use isConsumed instead",
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1187-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1187
    endLine: 1221
    sha256: fd47d65263a187099b75245045e16380089c0e90eca9df63b926f18a91b83234
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          replaceWith = ReplaceWith("isConsumed"),
      )
      public fun PointerInputChange.anyChangeConsumed(): Boolean = isConsumed

      /**
       * Consume the up or down change of this [PointerInputChange] if there is an up or down change to
       * consume.
       */
      @Deprecated(
          "Partial consumption has been deprecated. Use consume() instead.",
          replaceWith = ReplaceWith("if (pressed != previousPressed) consume()"),
      )
      public fun PointerInputChange.consumeDownChange() {
          if (pressed != previousPressed) {
              consume()
          }
      }

      /** Consume position change if there is any */
      @Deprecated(
          "Partial consumption has been deprecated. Use consume() instead.",
          replaceWith = ReplaceWith("if (positionChange() != Offset.Zero) consume()"),
      )
      public fun PointerInputChange.consumePositionChange() {
          if (positionChange() != Offset.Zero) {
              consume()
          }
      }

      /** Consumes all changes associated with the [PointerInputChange] */
      @Deprecated("Use consume() instead", replaceWith = ReplaceWith("consume()"))
      public fun PointerInputChange.consumeAllChanges() {
          consume()
      }
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1222-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1222
    endLine: 1256
    sha256: 4327a8330614957881fbc2452c18c292370f9a17553803f58bf680652e4a0cc6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /**
       * Returns `true` if the pointer has moved outside of the region of `(0, 0, size.width,
       * size.height)` or `false` if the current pointer is up or it is inside the given bounds.
       */
      @Deprecated(
          message = "Use isOutOfBounds() that supports minimum touch target",
          replaceWith = ReplaceWith("this.isOutOfBounds(size, extendedTouchPadding)"),
      )
      public fun PointerInputChange.isOutOfBounds(size: IntSize): Boolean {
          val position = position
          val x = position.x
          val y = position.y
          val width = size.width
          val height = size.height
          // Branch-less
          return (x < 0f) or (x > width) or (y < 0f) or (y > height)
      }

      /**
       * Returns `true` if the pointer has moved outside of the pointer region. For Touch events, this is
       * `(-extendedTouchPadding.width, -extendedTouchPadding.height, size.width +
       * extendedTouchPadding.width, size.height + extendedTouchPadding.height)` and for other events,
       * this is `(0, 0, size.width, size.height)`. Returns`false` if the current pointer is up or it is
       * inside the pointer region.
       */
      public fun PointerInputChange.isOutOfBounds(size: IntSize, extendedTouchPadding: Size): Boolean {
          // Set to 1 when the pointer type is touch, 0 otherwise
          // No-op at the CPU level
          val isTouch = (type == PointerType.Touch).toInt()

          val position = position
          val x = position.x
          val y = position.y

          // Set extentX to 0 when the pointer type is *not* touch
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1257-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 1257
    endLine: 1269
    sha256: d3e56cc60a4443417bf73f72e06d9571f193318a3f83441226cd933a089cb73e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          val extentX = extendedTouchPadding.width * isTouch
          val maxX = size.width + extentX

          // Set extentY to 0 when the pointer type is *not* touch
          val extentY = extendedTouchPadding.height * isTouch
          val maxY = size.height + extentY

          // Don't branch
          return (x < -extentX) or (x > maxX) or (y < -extentY) or (y > maxY)
      }

      private inline fun Boolean.toInt() = if (this) 1 else 0
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 141
    endLine: 175
    sha256: b59f40bd2581439747e9150a7184b4ec1afd132ef4d7f44a44998cf356e0075f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      public expect val PointerButtons.isSecondaryPressed: Boolean

      /**
       * `true` when the tertiary button (middle mouse button) is pressed or `false` when it isn't
       * pressed.
       */
      public expect val PointerButtons.isTertiaryPressed: Boolean

      /**
       * `true` when the back button (mouse back button) is pressed or `false` when it isn't pressed or
       * there is no mouse button assigned to "back."
       */
      public expect val PointerButtons.isBackPressed: Boolean

      /**
       * `true` when the forward button (mouse forward button) is pressed or `false` when it isn't pressed
       * or there is no button assigned to "forward."
       */
      public expect val PointerButtons.isForwardPressed: Boolean

      /**
       * Returns `true` when the button at [buttonIndex] is pressed and `false` when it isn't pressed.
       * This method can handle buttons that haven't been assigned a designated purpose like
       * [isPrimaryPressed] and [isSecondaryPressed].
       */
      public expect fun PointerButtons.isPressed(buttonIndex: Int): Boolean

      /** Returns `true` if any button is pressed or `false` if all buttons are released. */
      public expect val PointerButtons.areAnyPressed: Boolean

      /**
       * Returns the index of first button pressed as used in [isPressed] or `-1` if no button is pressed.
       */
      public expect fun PointerButtons.indexOfFirstPressed(): Int
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 176
    endLine: 210
    sha256: 9dbc5031621fe75e151dd768b3939e990f0e619df1262677dc77e581a4fb98ab
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      /**
       * Returns the index of last button pressed as used in [isPressed] or `-1` if no button is pressed.
       */
      public expect fun PointerButtons.indexOfLastPressed(): Int

      /**
       * Contains the state of modifier keys, such as Shift, Control, and Alt, as well as the state of the
       * lock keys, such as Caps Lock and Num Lock.
       */
      @kotlin.jvm.JvmInline public value class PointerKeyboardModifiers(internal val packedValue: Int = 0)

      /** `true` when the Control key is pressed. */
      public expect val PointerKeyboardModifiers.isCtrlPressed: Boolean

      /**
       * `true` when the Meta key is pressed. This is commonly associated with the Windows or Command key
       * on some keyboards.
       */
      public expect val PointerKeyboardModifiers.isMetaPressed: Boolean

      /**
       * `true` when the Alt key is pressed. This is commonly associated with the Option key on some
       * keyboards.
       */
      public expect val PointerKeyboardModifiers.isAltPressed: Boolean

      /** `true` when the AltGraph key is pressed. */
      public expect val PointerKeyboardModifiers.isAltGraphPressed: Boolean

      /** `true` when the Sym key is pressed. */
      public expect val PointerKeyboardModifiers.isSymPressed: Boolean

      /** `true` when the Shift key is pressed. */
      public expect val PointerKeyboardModifiers.isShiftPressed: Boolean
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 211
    endLine: 245
    sha256: 688242d4317898c950133ed8a23122464b373c83d40208642ef61d27c89be45b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /** `true` when the Function key is pressed. */
      public expect val PointerKeyboardModifiers.isFunctionPressed: Boolean

      /** `true` when the keyboard's Caps Lock is on. */
      public expect val PointerKeyboardModifiers.isCapsLockOn: Boolean

      /** `true` when the keyboard's Scroll Lock is on. */
      public expect val PointerKeyboardModifiers.isScrollLockOn: Boolean

      /** `true` when the keyboard's Num Lock is on. */
      public expect val PointerKeyboardModifiers.isNumLockOn: Boolean

      /** The device type that produces a [PointerInputChange], such as a mouse or stylus. */
      @kotlin.jvm.JvmInline
      public value class PointerType private constructor(private val value: Int) {

          public override fun toString(): String =
              when (value) {
                  1 -> "Touch"
                  2 -> "Mouse"
                  3 -> "Stylus"
                  4 -> "Eraser"
                  else -> "Unknown"
              }

          public companion object {
              /** An unknown device type or the device type isn't relevant. */
              public val Unknown: PointerType
                  get() = PointerType(0)

              /** Touch (finger) input. */
              public val Touch: PointerType
                  get() = PointerType(1)

              /** A mouse pointer. */
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 246
    endLine: 280
    sha256: 306f46ac0e5311fe444390e04a180089bc9097240d0b5511e32d20c9d4d89b65
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              public val Mouse: PointerType
                  get() = PointerType(2)

              /** A stylus. */
              public val Stylus: PointerType
                  get() = PointerType(3)

              /** An eraser or an inverted stylus. */
              public val Eraser: PointerType
                  get() = PointerType(4)
          }
      }

      /** Indicates the primary reason that the [PointerEvent] was sent. */
      @kotlin.jvm.JvmInline
      public value class PointerEventType private constructor(internal val value: Int) {
          public companion object {
              /** An unknown reason for the event. */
              public val Unknown: PointerEventType
                  get() = PointerEventType(0)

              /** A button on the device was pressed or a new pointer was detected. */
              public val Press: PointerEventType
                  get() = PointerEventType(1)

              /** A button on the device was released or a pointer was raised. */
              public val Release: PointerEventType
                  get() = PointerEventType(2)

              /** The cursor or one or more touch pointers was moved. */
              public val Move: PointerEventType
                  get() = PointerEventType(3)

              /**
               * The cursor has entered the input region. This will only be sent after the cursor is
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 281
    endLine: 315
    sha256: 9b706ae599db00080403c7486bf75729964d59a11f59ddce6a649550abf3ccfb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               * hovering when in the input region.
               *
               * For example, the user's cursor is outside the input region and presses the button prior
               * to entering the input region. The [Enter] event will be sent when the button is released
               * inside the input region.
               */
              public val Enter: PointerEventType
                  get() = PointerEventType(4)

              /**
               * A cursor device or elevated stylus exited the input region. This will only follow an
               * [Enter] event, so if a cursor with the button pressed enters and exits region, neither
               * [Enter] nor [Exit] will be sent for the input region. However, if a cursor enters the
               * input region, then a button is pressed, then the cursor exits and reenters, [Enter],
               * [Exit], and [Enter] will be received.
               */
              public val Exit: PointerEventType
                  get() = PointerEventType(5)

              /**
               * A scroll event was sent. This can happen, for example, due to a mouse scroll wheel. This
               * event indicates that the [PointerInputChange.scrollDelta]'s [Offset] is non-zero.
               */
              public val Scroll: PointerEventType
                  get() = PointerEventType(6)

              /**
               * A scale started. This can happen, for example, due to a trackpad gesture recognized by
               * the platform. Such a gesture will start with an event of [ScaleStart], followed by some
               * number of [ScaleChange]s, and finally a [ScaleEnd].
               */
              public val ScaleStart: PointerEventType
                  get() = PointerEventType(7)

              /**
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 316
    endLine: 350
    sha256: 4f47f4c8219bda09602957eadff03679c3dbd4763ed8be806afb74dc1b31ef55
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
               * An intermediate scale move. This can happen, for example, due to a trackpad gesture
               * recognized by the platform. This event indicates that the
               * [PointerInputChange.scaleFactor]'s [Offset] may be different from 1.
               */
              public val ScaleChange: PointerEventType
                  get() = PointerEventType(8)

              /**
               * A scale ended. This can happen, for example, due to a trackpad gesture recognized by the
               * platform.
               */
              public val ScaleEnd: PointerEventType
                  get() = PointerEventType(9)

              /**
               * A pan started. This can happen, for example, due to a trackpad gesture recognized by the
               * platform. Such a gesture will start with an event type of [PanStart], followed by some
               * number of [PanMove]s, and finally a [PanEnd]
               */
              public val PanStart: PointerEventType
                  get() = PointerEventType(10)

              /**
               * An intermediate pan move. This can happen, for example, due to a trackpad gesture
               * recognized by the platform. This event indicates that the
               * [PointerInputChange.panOffset]'s [Offset] may be non-zero.
               */
              public val PanMove: PointerEventType
                  get() = PointerEventType(11)

              /** A pan ended. This can happen, for example, due to a trackpad gesture. */
              public val PanEnd: PointerEventType
                  get() = PointerEventType(12)
          }
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 351
    endLine: 385
    sha256: d9dda032cf7c4d7230e911738589b3b2cff0e923ad7b0310b3949d8747736085
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public override fun toString(): String =
              when (this) {
                  Press -> "Press"
                  Release -> "Release"
                  Move -> "Move"
                  Enter -> "Enter"
                  Exit -> "Exit"
                  Scroll -> "Scroll"
                  ScaleStart -> "ScaleStart"
                  ScaleChange -> "ScaleChange"
                  ScaleEnd -> "ScaleFinish"
                  PanStart -> "PanStart"
                  PanMove -> "Pan"
                  PanEnd -> "PanEnd"
                  else -> "Unknown"
              }
      }

      /**
       * Describes a change that has occurred for a particular pointer, as well as how much of the change
       * has been consumed (meaning, used by a node in the UI).
       *
       * The [position] represents the position of the pointer relative to the element that this
       * [PointerInputChange] is being dispatched to.
       *
       * Note 1: A [PointerEvent]'s [PointerEventType] is the cause of an event and the associated
       * [PointerInputChange]'s properties reflecting that. Most of those are exclusive, in other words, a
       * Press/Release [PointerEventType] will not cause a [scrollDelta] change and a Scroll
       * [PointerEventType] will not cause a pressed or [previousPressed] change. However, either a a
       * Scroll or a Press/Release may contain a position change in its [PointerInputChange]s. (You can
       * imagine one finger moving while another is lifted up.)
       *
       * Examples of [PointerEventType] and the associated [PointerInputChange] property changes:
       * - Press -> press will change (position may change) but scroll delta will not.
       * - Release -> press will change (position may change) but scroll delta will not.
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 36
    endLine: 70
    sha256: c848924068b374595b6ef1d019048acae10c64503ac85fa5dcbb58f07c548fdb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /**
       * A [PointerInputFilter] represents a single entity that receives [PointerInputChange]s),
       * interprets them, and consumes the aspects of the changes that it is react to such that other
       * [PointerInputFilter]s don't also react to them.
       */
      public abstract class PointerInputFilter {

          /**
           * Invoked when pointers that previously hit this [PointerInputFilter] have changed. It is
           * expected that any [PointerInputChange]s that are used during this event and should not be
           * considered valid to be used in other filters should be marked as consumed by calling
           * [PointerInputChange.consume].
           *
           * @param pointerEvent The list of [PointerInputChange]s with positions relative to this
           *   [PointerInputFilter].
           * @param pass The [PointerEventPass] in which this function is being called.
           * @param bounds The width and height associated with this [PointerInputFilter].
           * @see PointerInputChange
           * @see PointerEventPass
           */
          public abstract fun onPointerEvent(
              pointerEvent: PointerEvent,
              pass: PointerEventPass,
              bounds: IntSize,
          )

          /**
           * Invoked to notify the handler that no more calls to [PointerInputFilter] will be made, until
           * at least new pointers exist. This can occur for a few reasons:
           * 1. Android dispatches `ACTION_CANCEL` to Compose.
           * 2. This [PointerInputFilter] is no longer associated with a
           *    [androidx.compose.ui.node.LayoutNode].
           * 3. This [PointerInputFilter]'s associated [androidx.compose.ui.node.LayoutNode] is no longer
           *    in the composition tree.
           */
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-386-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 386
    endLine: 416
    sha256: 6527d71e8ab67a100c32d6eceef51ee8b2c70d76035392de3e1273792e5a11d5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * - Move -> position will change but press and scroll delta will not.
       * - Scroll -> scroll delta will change (position may change) but press will not.
       *
       * Note 2: The [position] values can be outside the actual bounds of the element itself meaning the
       * numbers can be negative or larger than the element bounds.
       *
       * The [previousPosition] represents the position of the pointer offset to the current position of
       * the pointer relative to the screen.
       *
       * This means that [position] and [previousPosition] can always be used to understand how much a
       * pointer has moved relative to an element, even if that element is moving along with the changes
       * to the pointer. For example, if a pointer touches a 1x1 pixel box in the middle, [position] will
       * report a position of (0, 0) when dispatched to it. If the next event moves x position 5 pixels,
       * [position] will report (5, 0) and [previousPosition] will report (0, 0). If the box moves all 5
       * pixels, and the next event represents the pointer moving along the x axis for 5 more pixels,
       * [position] will again report (5, 0) and [previousPosition] will report (0, 0).
       *
       * @param id The unique id of the pointer associated with this [PointerInputChange].
       * @param uptimeMillis The time of the current pointer event, in milliseconds. The start (`0`) time
       *   is platform-dependent
       * @param position The [Offset] of the current pointer event, relative to the containing element
       *   (values can be negative or larger than the element bounds).
       * @param pressed `true` if the pointer event is considered "pressed." For example, finger touching
       *   the screen or a mouse button is pressed [pressed] would be `true`.
       * @param pressure The pressure of the of the pointer event
       * @param previousUptimeMillis The [uptimeMillis] of the previous pointer event
       * @param previousPosition The [Offset] of the previous pointer event, offset to the [position] and
       *   relative to the containing element.
       * @param previousPressed `true` if the pointer event was considered "pressed." For example , if a
       *   finger was touching the screen or a mouse button was pressed, [previousPressed] would be
       *   `true`.
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-417-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 417
    endLine: 451
    sha256: fa88c4c43668590986c6958b7dd42fc81a52594b082e13abb91f74647fc80933
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param isInitiallyConsumed whether the change was consumed from the start or not. This value can
       *   change over time as change is propagated through the pointer handlers. To query the actual
       *   status of the change use [isConsumed]
       * @param type The device type that produced the event, such as [mouse][PointerType.Mouse], or
       *   [touch][PointerType.Touch].
       * @param scrollDelta The change in scroll position along the horizontal and vertical axes. Note
       *   that this value is platform-dependent and is not normalized to pixel coordinates:
       *     - **Desktop & Android**: Measured in platform-specific mouse wheel tick units.
       *     - **Web**: Raw delta values directly from the browser's `WheelEvent`.
       *     - **iOS**: Native scroll gesture delta.
       *
       *   Also consider handling [panOffset], which represents trackpad scroll gestures.
       *
       * @param scaleFactor A multiplicative scale factor indicating the amount of scale to perform as
       *   part of this pointer input change. A value of `1f` indicates no scale, a value less than `1f`
       *   indicates a scale down, commonly causing a zoom out, and a value greater than `1f` indicates a
       *   scale up, commonly causing a zoom in.
       * @param panOffset An [Offset] in pixel coordinates indicating an amount of panning. Also consider
       *   handling [scrollDelta], which represents a similar action from mouse wheels.
       */
      @Immutable
      public class PointerInputChange(
          public val id: PointerId,
          public val uptimeMillis: Long,
          public val position: Offset,
          public val pressed: Boolean,
          public val pressure: Float,
          public val previousUptimeMillis: Long,
          public val previousPosition: Offset,
          public val previousPressed: Boolean,
          isInitiallyConsumed: Boolean,
          public val type: PointerType = PointerType.Touch,
          public val scrollDelta: Offset = Offset.Zero,
          public val scaleFactor: Float = 1f,
          public val panOffset: Offset = Offset.Zero,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-452-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 452
    endLine: 486
    sha256: 8e74db665914d13bdc3e96c2b4a8bc3d9f42a4def27fb6a68494c7b51d47270e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      ) {
          public constructor(
              id: PointerId,
              uptimeMillis: Long,
              position: Offset,
              pressed: Boolean,
              previousUptimeMillis: Long,
              previousPosition: Offset,
              previousPressed: Boolean,
              isInitiallyConsumed: Boolean,
              type: PointerType = PointerType.Touch,
              scrollDelta: Offset = Offset.Zero,
              scaleFactor: Float = 1f,
              panOffset: Offset = Offset.Zero,
          ) : this(
              id = id,
              uptimeMillis = uptimeMillis,
              position = position,
              pressed = pressed,
              pressure = 1.0f,
              previousUptimeMillis = previousUptimeMillis,
              previousPosition = previousPosition,
              previousPressed = previousPressed,
              isInitiallyConsumed = isInitiallyConsumed,
              type = type,
              scrollDelta = scrollDelta,
              scaleFactor = scaleFactor,
              panOffset = panOffset,
          )

          @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
          public constructor(
              id: PointerId,
              uptimeMillis: Long,
              position: Offset,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-487-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 487
    endLine: 521
    sha256: 43885dd6e81f90437d18ea72462f3e32c48f27c9ac264789a54831bf2a29ede1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              pressed: Boolean,
              pressure: Float,
              previousUptimeMillis: Long,
              previousPosition: Offset,
              previousPressed: Boolean,
              isInitiallyConsumed: Boolean,
              type: PointerType = PointerType.Touch,
              scrollDelta: Offset = Offset.Zero,
          ) : this(
              id = id,
              uptimeMillis = uptimeMillis,
              position = position,
              pressed = pressed,
              pressure = pressure,
              previousUptimeMillis = previousUptimeMillis,
              previousPosition = previousPosition,
              previousPressed = previousPressed,
              isInitiallyConsumed = isInitiallyConsumed,
              type = type,
              scrollDelta = scrollDelta,
          )

          @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
          public constructor(
              id: PointerId,
              uptimeMillis: Long,
              position: Offset,
              pressed: Boolean,
              previousUptimeMillis: Long,
              previousPosition: Offset,
              previousPressed: Boolean,
              isInitiallyConsumed: Boolean,
              type: PointerType = PointerType.Touch,
              scrollDelta: Offset = Offset.Zero,
          ) : this(
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-522-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 522
    endLine: 556
    sha256: 6770ed40c75167975d69bab012536665f244e16b3ec7abee66e7956cdab494a1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              id = id,
              uptimeMillis = uptimeMillis,
              position = position,
              pressed = pressed,
              previousUptimeMillis = previousUptimeMillis,
              previousPosition = previousPosition,
              previousPressed = previousPressed,
              isInitiallyConsumed = isInitiallyConsumed,
              type = type,
              scrollDelta = scrollDelta,
          )

          @Deprecated(
              level = DeprecationLevel.HIDDEN,
              replaceWith =
                  ReplaceWith(
                      "this(id, uptimeMillis, position, pressed, previousUptimeMillis," +
                          " previousPosition, previousPressed," +
                          " consumed.downChange || consumed.positionChange, type, Offset.Zero)"
                  ),
              message = "Use another constructor with `scrollDelta` and without `ConsumedData` instead",
          )
          @Suppress("DEPRECATION")
          public constructor(
              id: PointerId,
              uptimeMillis: Long,
              position: Offset,
              pressed: Boolean,
              previousUptimeMillis: Long,
              previousPosition: Offset,
              previousPressed: Boolean,
              consumed: ConsumedData,
              type: PointerType = PointerType.Touch,
          ) : this(
              id,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-557-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 557
    endLine: 591
    sha256: 6c8757e8f9d799095707a451486622587a55e141f9134c22637447620d68c31f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              uptimeMillis,
              position,
              pressed,
              pressure = 1.0f,
              previousUptimeMillis,
              previousPosition,
              previousPressed,
              consumed.downChange || consumed.positionChange,
              type,
              Offset.Zero,
          )

          internal constructor(
              id: PointerId,
              uptimeMillis: Long,
              position: Offset,
              pressed: Boolean,
              pressure: Float,
              previousUptimeMillis: Long,
              previousPosition: Offset,
              previousPressed: Boolean,
              isInitiallyConsumed: Boolean,
              type: PointerType,
              historical: List<HistoricalChange>,
              scrollDelta: Offset,
              scaleFactor: Float,
              panOffset: Offset,
              originalEventPosition: Offset,
          ) : this(
              id = id,
              uptimeMillis = uptimeMillis,
              position = position,
              pressed = pressed,
              pressure = pressure,
              previousUptimeMillis = previousUptimeMillis,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-592-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 592
    endLine: 626
    sha256: 975457a778e0bb40079f1d957a14e3828429818fad900b63e7cbaf3cbc1dad19
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              previousPosition = previousPosition,
              previousPressed = previousPressed,
              isInitiallyConsumed = isInitiallyConsumed,
              type = type,
              scrollDelta = scrollDelta,
              scaleFactor = scaleFactor,
              panOffset = panOffset,
          ) {
              _historical = historical
              this.originalEventPosition = originalEventPosition
          }

          /**
           * Optional high-frequency pointer moves in between the last two dispatched events. Can be used
           * for extra accuracy when input rate exceeds framerate.
           */
          // With these experimental annotations, the API can be either cleanly removed or
          // stabilized. It doesn't appear in current.txt; and in experimental_current.txt,
          // it has the same effect as a primary constructor val.
          public val historical: List<HistoricalChange>
              get() = _historical ?: listOf()

          private var _historical: List<HistoricalChange>? = null

          internal var originalEventPosition: Offset = Offset.Zero

          /**
           * Indicates whether the change was consumed or not. Note that the change must be consumed in
           * full as there's no partial consumption system provided.
           */
          public val isConsumed: Boolean
              get() = consumedDelegate?.isConsumed ?: (downChange || positionChange)

          internal var downChange = isInitiallyConsumed
          internal var positionChange = isInitiallyConsumed
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-627-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 627
    endLine: 661
    sha256: 36c914db82a609e3148096393934089575bb9e4739f5823778611d89d0f80ac2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          // Used by shallow copies (see [copy]) to share the consumed state across pointer input changes
          internal var consumedDelegate: PointerInputChange? = null

          /**
           * Consume change event, claiming all the corresponding change info to the caller. This is
           * usually needed when, button, when being clicked, consumed the "up" event so no other parents
           * of this button could consume this "up" again.
           *
           * "Consumption" is just an indication of the claim and each pointer input handler
           * implementation must manually check this flag to respect it.
           */
          public fun consume() {
              if (consumedDelegate == null) {
                  downChange = true
                  positionChange = true
              } else {
                  consumedDelegate?.consume()
              }
          }

          @Suppress("DEPRECATION") private var _consumed: ConsumedData? = null

          @Deprecated("use isConsumed and consume() pair of methods instead")
          @Suppress("DEPRECATION")
          public val consumed: ConsumedData
              get() {
                  if (_consumed == null) {
                      _consumed = ConsumedData(this)
                  }
                  return _consumed!!
              }

          @Deprecated(
              level = DeprecationLevel.HIDDEN,
              replaceWith =
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-662-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 662
    endLine: 696
    sha256: ba89ad87159652bdad8c9c75c72ee441d1088301b848e3bdc6d4ba55e07ff6ee
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  ReplaceWith(
                      "copy(id,currentTime, currentPosition, currentPressed, previousTime," +
                          "previousPosition, previousPressed, consumed, type, this.scrollDelta)"
                  ),
              message = "Use another copy() method with scrollDelta parameter instead",
          )
          @Suppress("DEPRECATION")
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
              currentPressed: Boolean = this.pressed,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              consumed: ConsumedData = this.consumed,
              type: PointerType = this.type,
          ): PointerInputChange =
              PointerInputChange(
                      id = id,
                      uptimeMillis = currentTime,
                      position = currentPosition,
                      pressed = currentPressed,
                      pressure = this.pressure,
                      previousUptimeMillis = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
                      isInitiallyConsumed = consumed.downChange || consumed.positionChange,
                      type = type,
                      historical = this.historical,
                      scrollDelta = this.scrollDelta,
                      scaleFactor = this.scaleFactor,
                      panOffset = this.panOffset,
                      originalEventPosition = this.originalEventPosition,
                  )
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-697-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 697
    endLine: 731
    sha256: 981a4f0fa1fad5cd552c57f2a321b670f2c49f08d9587a6bf50f10adbf954460
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  .also {
                      // This method makes a deep copy, copy the consumed state directly without setting
                      // the consumed delegate, which is used for shallow copies.
                      it.positionChange = this.positionChange
                      it.downChange = this.downChange
                  }

          /**
           * Make a shallow copy of the [PointerInputChange]
           *
           * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
           * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
           * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
           * is not possible. Consider creating a new [PointerInputChange]
           */
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
              currentPressed: Boolean = this.pressed,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              type: PointerType = this.type,
              scrollDelta: Offset = this.scrollDelta,
          ): PointerInputChange =
              copy(
                      id = id,
                      currentTime = currentTime,
                      currentPosition = currentPosition,
                      currentPressed = currentPressed,
                      pressure = this.pressure,
                      previousTime = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 71
    endLine: 105
    sha256: 3c45a9b98cb3725fe34a2e8ac88f37340ed801cee06013545d946b763147196d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          public abstract fun onCancel()

          internal var layoutCoordinates: LayoutCoordinates? = null

          /** The layout size assigned to this [PointerInputFilter]. */
          public val size: IntSize
              get() = layoutCoordinates?.size ?: IntSize.Zero

          internal var isAttached: Boolean = false

          /**
           * Intercept pointer input that children receive even if the pointer is out of bounds.
           *
           * If `true`, and a child has been moved out of this layout and receives an event, this will
           * receive that event. If `false`, a child receiving pointer input outside of the bounds of this
           * layout will not trigger any events in this.
           */
          public open val interceptOutOfBoundsChildEvents: Boolean
              get() = false

          /**
           * If `false`, then this [PointerInputFilter] will not allow siblings under it to respond to
           * events. If `true`, this will have the first chance to respond and the next sibling under will
           * then get a chance to respond as well. This trigger acts at the Layout level, so if any
           * [PointerInputFilter]s on a Layout has [shareWithSiblings] set to `true` then the Layout will
           * share with siblings.
           *
           * Setting this true everywhere or high in the UI tree can negatively impact performance.
           * Therefore, use it sparingly and only at the nearest shared parent of the two target UI
           * elements.
           */
          public open val shareWithSiblings: Boolean
              get() = false
      }
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-732-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 732
    endLine: 766
    sha256: 16a183175915f5ee97cbac5f000a3d2438dfc075f1f1eb992c6e47b097724c1a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      type = type,
                      historical = this.historical,
                      scrollDelta = scrollDelta,
                  )
                  .also {
                      // This method makes a shallow copy, copy the delegate to share the consumed state
                      // across instances. The local consumed state is irrelevant since we won't look at
                      // it, meaning there's no need to copy positionChange and downChange.
                      it.consumedDelegate = this.consumedDelegate ?: this
                  }

          @Suppress("DEPRECATION")
          @Deprecated(
              "Partial consumption has been deprecated. Use copy() instead without `consumed` " +
                  "parameter to create a shallow copy or a constructor to create a new " +
                  "PointerInputChange",
              replaceWith =
                  ReplaceWith(
                      "copy(id, currentTime, currentPosition, currentPressed, previousTime, " +
                          "previousPosition, previousPressed, type, scrollDelta)"
                  ),
          )
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
              currentPressed: Boolean = this.pressed,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              consumed: ConsumedData,
              type: PointerType = this.type,
              scrollDelta: Offset = this.scrollDelta,
          ): PointerInputChange =
              PointerInputChange(
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-767-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 767
    endLine: 801
    sha256: 316b03b089ececdb34d06798dfa978705880af77528adf7de3e87dd1f622f444
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      id = id,
                      uptimeMillis = currentTime,
                      position = currentPosition,
                      pressed = currentPressed,
                      pressure = this.pressure,
                      previousUptimeMillis = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
                      isInitiallyConsumed = consumed.downChange || consumed.positionChange,
                      type = type,
                      historical = this.historical,
                      scrollDelta = scrollDelta,
                      scaleFactor = this.scaleFactor,
                      panOffset = this.panOffset,
                      originalEventPosition = this.originalEventPosition,
                  )
                  .also {
                      // This method makes a deep copy, copy the consumed state directly without setting
                      // the consumed delegate, which is used for shallow copies.
                      it.positionChange = this.positionChange
                      it.downChange = this.downChange
                  }

          /**
           * Make a shallow copy of the [PointerInputChange]
           *
           * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
           * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
           * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
           * is not possible. Consider creating a new [PointerInputChange].
           */
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-802-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 802
    endLine: 836
    sha256: 1ebf92d195eae6e6af4e06af97aca8118609e4cc7d0721edb8aa744b0625be5a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              currentPressed: Boolean = this.pressed,
              pressure: Float = this.pressure,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              type: PointerType = this.type,
              scrollDelta: Offset = this.scrollDelta,
          ): PointerInputChange =
              PointerInputChange(
                      id = id,
                      uptimeMillis = currentTime,
                      position = currentPosition,
                      pressed = currentPressed,
                      pressure = pressure,
                      previousUptimeMillis = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
                      isInitiallyConsumed = false, // doesn't matter, we will copy the consumed booleans
                      type = type,
                      historical = this.historical,
                      scrollDelta = scrollDelta,
                      scaleFactor = this.scaleFactor,
                      panOffset = this.panOffset,
                      originalEventPosition = this.originalEventPosition,
                  )
                  .also {
                      // This method makes a shallow copy, copy the delegate to share the consumed state
                      // across instances. The local consumed state is irrelevant since we won't look at
                      // it, meaning there's no need to copy positionChange and downChange.
                      it.consumedDelegate = this.consumedDelegate ?: this
                  }

          /**
           * Make a shallow copy of the [PointerInputChange]
           *
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-837-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 837
    endLine: 871
    sha256: 0cd80f20a19cb18a51060b3234597c319de8208bdbab7f3bb5f973e2c344a5e9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
           * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
           * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
           * is not possible. Consider creating a new [PointerInputChange].
           */
          @ExperimentalComposeUiApi
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
              currentPressed: Boolean = this.pressed,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              type: PointerType = this.type,
              historical: List<HistoricalChange>,
              scrollDelta: Offset = this.scrollDelta,
          ): PointerInputChange =
              copy(
                      id = id,
                      currentTime = currentTime,
                      currentPosition = currentPosition,
                      currentPressed = currentPressed,
                      pressure = this.pressure,
                      previousTime = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
                      type = type,
                      historical = historical,
                      scrollDelta = scrollDelta,
                  )
                  .also {
                      // This method makes a shallow copy, copy the delegate to share the consumed state
                      // across instances. The local consumed state is irrelevant since we won't look at
                      // it, meaning there's no need to copy positionChange and downChange.
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-872-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 872
    endLine: 906
    sha256: 61cffa801df5a023af7908f1d3d4a981b15db8aa53de49052c835b4ab85f8921
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      it.consumedDelegate = this.consumedDelegate ?: this
                  }

          /**
           * Make a shallow copy of the [PointerInputChange]
           *
           * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
           * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
           * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
           * is not possible. Consider creating a new [PointerInputChange].
           */
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
              currentPressed: Boolean = this.pressed,
              pressure: Float = this.pressure,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              type: PointerType = this.type,
              historical: List<HistoricalChange> = this.historical,
              scrollDelta: Offset = this.scrollDelta,
          ): PointerInputChange =
              PointerInputChange(
                      id = id,
                      uptimeMillis = currentTime,
                      position = currentPosition,
                      pressed = currentPressed,
                      pressure = pressure,
                      previousUptimeMillis = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
                      isInitiallyConsumed = false, // doesn't matter, we will copy the consumed booleans
                      type = type,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-907-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 907
    endLine: 941
    sha256: cc96060befad156883ff8c5839be73598be524c9fef04194704e4e15a09c9da4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      historical = historical,
                      scrollDelta = scrollDelta,
                      scaleFactor = this.scaleFactor,
                      panOffset = this.panOffset,
                      originalEventPosition = this.originalEventPosition,
                  )
                  .also {
                      // This method makes a shallow copy, copy the delegate to share the consumed state
                      // across instances. The local consumed state is irrelevant since we won't look at
                      // it, meaning there's no need to copy positionChange and downChange.
                      it.consumedDelegate = this.consumedDelegate ?: this
                  }

          /**
           * Make a shallow copy of the [PointerInputChange]
           *
           * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
           * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
           * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
           * is not possible. Consider creating a new [PointerInputChange].
           */
          public fun copy(
              id: PointerId = this.id,
              currentTime: Long = this.uptimeMillis,
              currentPosition: Offset = this.position,
              currentPressed: Boolean = this.pressed,
              pressure: Float = this.pressure,
              previousTime: Long = this.previousUptimeMillis,
              previousPosition: Offset = this.previousPosition,
              previousPressed: Boolean = this.previousPressed,
              type: PointerType = this.type,
              historical: List<HistoricalChange> = this.historical,
              scrollDelta: Offset = this.scrollDelta,
              scaleFactor: Float = this.scaleFactor,
              panOffset: Offset = this.panOffset,
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-942-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 942
    endLine: 976
    sha256: 197a37008dd53b4144cf8de8bce70cd4ea844ba57c310666231fb0a8562cc2ce
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          ): PointerInputChange =
              PointerInputChange(
                      id = id,
                      uptimeMillis = currentTime,
                      position = currentPosition,
                      pressed = currentPressed,
                      pressure = pressure,
                      previousUptimeMillis = previousTime,
                      previousPosition = previousPosition,
                      previousPressed = previousPressed,
                      isInitiallyConsumed = false, // doesn't matter, we will copy the consumed booleans
                      type = type,
                      historical = historical,
                      scrollDelta = scrollDelta,
                      scaleFactor = scaleFactor,
                      panOffset = panOffset,
                      originalEventPosition = this.originalEventPosition,
                  )
                  .also {
                      // This method makes a shallow copy, copy the delegate to share the consumed state
                      // across instances. The local consumed state is irrelevant since we won't look at
                      // it, meaning there's no need to copy positionChange and downChange.
                      it.consumedDelegate = this.consumedDelegate ?: this
                  }

          override fun toString(): String {
              return "PointerInputChange(id=$id, " +
                  "uptimeMillis=$uptimeMillis, " +
                  "position=$position, " +
                  "pressed=$pressed, " +
                  "pressure=$pressure, " +
                  "previousUptimeMillis=$previousUptimeMillis, " +
                  "previousPosition=$previousPosition, " +
                  "previousPressed=$previousPressed, " +
                  "isConsumed=$isConsumed, " +
  - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-977-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt
    startLine: 977
    endLine: 1011
    sha256: 74041a089b538961d096cd05246538e5b2e4192d73bbe9900545240f8be89de8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  "type=$type, " +
                  "historical=$historical, " +
                  "scrollDelta=$scrollDelta, " +
                  "scaleFactor=$scaleFactor, " +
                  "panOffset=$panOffset)"
          }
      }

      /**
       * Data structure for "historical" pointer moves.
       *
       * Optional high-frequency pointer moves in between the last two dispatched events: can be used for
       * extra accuracy when input rate exceeds framerate.
       *
       * @param uptimeMillis The time of the historical pointer event, in milliseconds. In between the
       *   current and previous pointer event times.
       * @param position The [Offset] of the historical pointer event, relative to the containing element.
       * @param scaleFactor A multiplicative scale factor indicating the amount of scale to perform as
       *   part of this pointer input change. A value of `1f` indicates no scale, a value less than `1f`
       *   indicates a scale down, commonly causing a zoom out, and a value greater than `1f` indicates a
       *   scale up, commonly causing a zoom in.
       * @param panOffset An [Offset] in pixel coordinates indicating an amount of scrolling.
       */
      @Immutable
      public class HistoricalChange(
          public val uptimeMillis: Long,
          public val position: Offset,
          public val scaleFactor: Float = 1f,
          public val panOffset: Offset = Offset.Zero,
      ) {
          internal var originalEventPosition: Offset = Offset.Zero
              private set

          @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
          public constructor(
compose:
  id: live-androidx-ui-ui-ui-input-pointer-pointerevent
  artifact: androidx.compose.ui:ui
  fqn: androidx.compose.ui.input.pointer
  sections:
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1–35)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputModifier
        - androidx.compose.ui.input.pointer.PointerInputFilter
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1012
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1012–1046)
      aliases:
        - androidx.compose.ui.input.pointer.HistoricalChange
        - androidx.compose.ui.input.pointer.PointerId
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1012-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1047
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1047–1081)
      aliases:
        - androidx.compose.ui.input.pointer.PointerEvent
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.ConsumedData
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1047-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-106
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 106–140)
      aliases:
        - androidx.compose.ui.input.pointer.PointerEvent
        - androidx.compose.ui.input.pointer.PointerButtons
        - androidx.compose.ui.input.pointer.isPrimaryPressed
        - androidx.compose.ui.input.pointer.PointerKeyboardModifiers
        - androidx.compose.ui.input.pointer.PointerEventType
        - androidx.compose.ui.input.pointer.PointerInputChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-106-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1082
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1082–1116)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerEventPass
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1082-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1117
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1117–1151)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.changedToDown
        - androidx.compose.ui.input.pointer.changedToDownIgnoreConsumed
        - androidx.compose.ui.input.pointer.changedToUp
        - androidx.compose.ui.input.pointer.changedToUpIgnoreConsumed
        - androidx.compose.ui.input.pointer.positionChanged
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1117-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1152
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1152–1186)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.positionChangedIgnoreConsumed
        - androidx.compose.ui.input.pointer.positionChange
        - androidx.compose.ui.input.pointer.positionChangeIgnoreConsumed
        - androidx.compose.ui.input.pointer.positionChangeConsumed
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1152-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1187
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1187–1221)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.positionChange
        - androidx.compose.ui.input.pointer.anyChangeConsumed
        - androidx.compose.ui.input.pointer.consumeDownChange
        - androidx.compose.ui.input.pointer.consumePositionChange
        - androidx.compose.ui.input.pointer.consumeAllChanges
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1187-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1222
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1222–1256)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.isOutOfBounds
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1222-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1257
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1257–1269)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1257-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-141
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 141–175)
      aliases:
        - androidx.compose.ui.input.pointer.PointerButtons
        - androidx.compose.ui.input.pointer.isPrimaryPressed
        - androidx.compose.ui.input.pointer.isSecondaryPressed
        - androidx.compose.ui.input.pointer.isTertiaryPressed
        - androidx.compose.ui.input.pointer.isBackPressed
        - androidx.compose.ui.input.pointer.isForwardPressed
        - androidx.compose.ui.input.pointer.isPressed
        - androidx.compose.ui.input.pointer.areAnyPressed
        - androidx.compose.ui.input.pointer.indexOfFirstPressed
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-141-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-176
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 176–210)
      aliases:
        - androidx.compose.ui.input.pointer.PointerButtons
        - androidx.compose.ui.input.pointer.isPressed
        - androidx.compose.ui.input.pointer.indexOfLastPressed
        - androidx.compose.ui.input.pointer.PointerKeyboardModifiers
        - androidx.compose.ui.input.pointer.isCtrlPressed
        - androidx.compose.ui.input.pointer.isMetaPressed
        - androidx.compose.ui.input.pointer.isAltPressed
        - androidx.compose.ui.input.pointer.isAltGraphPressed
        - androidx.compose.ui.input.pointer.isSymPressed
        - androidx.compose.ui.input.pointer.isShiftPressed
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-176-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-211
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 211–245)
      aliases:
        - androidx.compose.ui.input.pointer.PointerKeyboardModifiers
        - androidx.compose.ui.input.pointer.isFunctionPressed
        - androidx.compose.ui.input.pointer.isCapsLockOn
        - androidx.compose.ui.input.pointer.isScrollLockOn
        - androidx.compose.ui.input.pointer.isNumLockOn
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-211-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-246
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 246–280)
      aliases:
        - androidx.compose.ui.input.pointer.PointerEvent
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerEventType
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-246-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-281
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 281–315)
      aliases:
        - androidx.compose.ui.input.pointer.PointerEventType
        - androidx.compose.ui.input.pointer.PointerInputChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-281-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-316
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 316–350)
      aliases:
        - androidx.compose.ui.input.pointer.PointerEventType
        - androidx.compose.ui.input.pointer.PointerInputChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-316-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-351
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 351–385)
      aliases:
        - androidx.compose.ui.input.pointer.PointerEvent
        - androidx.compose.ui.input.pointer.PointerEventType
        - androidx.compose.ui.input.pointer.PointerInputChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-351-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-36
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 36–70)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputFilter
        - androidx.compose.ui.input.pointer.PointerEvent
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerEventPass
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-36-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-386
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 386–416)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-386-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-417
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 417–451)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerId
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-417-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-452
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 452–486)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerId
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-452-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-487
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 487–521)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerId
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-487-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-522
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 522–556)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.ConsumedData
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-522-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-557
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 557–591)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.HistoricalChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-557-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-592
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 592–626)
      aliases:
        - androidx.compose.ui.input.pointer.HistoricalChange
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-592-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-627
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 627–661)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.ConsumedData
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-627-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-662
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 662–696)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.ConsumedData
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-662-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-697
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 697–731)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-697-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-71
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 71–105)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputFilter
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-71-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-732
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 732–766)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.ConsumedData
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-732-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-767
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 767–801)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-767-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-802
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 802–836)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-802-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-837
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 837–871)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.HistoricalChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-837-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-872
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 872–906)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.HistoricalChange
        - androidx.compose.ui.input.pointer.PointerId
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-872-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-907
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 907–941)
      aliases:
        - androidx.compose.ui.input.pointer.PointerType
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.HistoricalChange
        - androidx.compose.ui.input.pointer.PointerId
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-907-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-942
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 942–976)
      aliases:
        - androidx.compose.ui.input.pointer.PointerInputChange
        - androidx.compose.ui.input.pointer.positionChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-942-source
      relatedIds: []
    - id: live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-977
      title: androidx.compose.ui.input.pointer PointerEvent.kt source (lines 977–1011)
      aliases:
        - androidx.compose.ui.input.pointer.HistoricalChange
      requires:
        - artifact: androidx.compose.ui:ui
          version: null
      sourceIds:
        - live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-977-source
      relatedIds: []
---

# androidx.compose.ui.input.pointer PointerEvent.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1–35)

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

@file:Suppress("NOTHING_TO_INLINE", "KotlinRedundantDiagnosticSuppress")

package androidx.compose.ui.input.pointer

import androidx.compose.runtime.Immutable
import androidx.compose.ui.ExperimentalComposeUiApi
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.internal.JvmDefaultWithCompatibility
import androidx.compose.ui.layout.LayoutCoordinates
import androidx.compose.ui.unit.IntSize

/** A [Modifier.Element] that can interact with pointer input. */
@JvmDefaultWithCompatibility
public interface PointerInputModifier : Modifier.Element {
    public val pointerInputFilter: PointerInputFilter
}


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1012–1046)

        uptimeMillis: Long,
        position: Offset,
    ) : this(
        uptimeMillis = uptimeMillis,
        position = position,
        scaleFactor = 1f,
        panOffset = Offset.Zero,
    )

    internal constructor(
        uptimeMillis: Long,
        position: Offset,
        scaleFactor: Float,
        panOffset: Offset,
        originalEventPosition: Offset,
    ) : this(uptimeMillis, position, scaleFactor, panOffset) {
        this.originalEventPosition = originalEventPosition
    }

    public override fun toString(): String {
        return "HistoricalChange(uptimeMillis=$uptimeMillis, " +
            "position=$position, " +
            "scaleFactor=$scaleFactor, " +
            "panOffset=$panOffset)"
    }
}

/**
 * An ID for a given pointer.
 *
 * @param value The actual value of the id.
 */
@kotlin.jvm.JvmInline public value class PointerId(public val value: Long)

/**

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1012-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1047–1081)

 * Describes what aspects of a change has been consumed.
 *
 * @param positionChange True if a position change in this event has been consumed.
 * @param downChange True if a change to down or up has been consumed.
 */
@Deprecated("Use PointerInputChange.isConsumed and PointerInputChange.consume() instead")
public class ConsumedData(positionChange: Boolean = false, downChange: Boolean = false) {
    private var change: PointerInputChange? = null

    internal constructor(
        change: PointerInputChange
    ) : this(change.positionChange, change.downChange) {
        this.change = change
    }

    @Suppress("GetterSetterNames")
    @get:Suppress("GetterSetterNames")
    @Deprecated(
        "Partial consumption was deprecated. Use PointerEvent.isConsumed " +
            "and PointerEvent.consume() instead."
    )
    public var positionChange: Boolean = positionChange
        get() = change?.consumedDelegate?.positionChange ?: (change?.positionChange ?: field)
        set(value) {
            change?.consumedDelegate?.positionChange = value
            change?.positionChange = value
            field = value
        }

    @Suppress("GetterSetterNames")
    @get:Suppress("GetterSetterNames")
    @Deprecated(
        "Partial consumption was deprecated. Use PointerEvent.isConsumed " +
            "and PointerEvent.consume() instead."
    )

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1047-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 106–140)

/** Describes a pointer input change event that has occurred at a particular point in time. */
public expect class PointerEvent
internal constructor(
    changes: List<PointerInputChange>,
    internalPointerEvent: InternalPointerEvent?,
) {
    /** @param changes The changes. */
    public constructor(changes: List<PointerInputChange>)

    /** The changes. */
    public val changes: List<PointerInputChange>

    /** The state of buttons (e.g. mouse or stylus buttons) during this event. */
    public val buttons: PointerButtons

    /** The state of modifier keys during this event. */
    public val keyboardModifiers: PointerKeyboardModifiers

    /** The primary reason the [PointerEvent] was sent. */
    public var type: PointerEventType
        internal set
}

/** Contains the state of pointer buttons (e.g. mouse and stylus buttons). */
@kotlin.jvm.JvmInline public value class PointerButtons(internal val packedValue: Int = 0)

/**
 * `true` when the primary button (left mouse button) is pressed or `false` when it isn't pressed.
 */
public expect val PointerButtons.isPrimaryPressed: Boolean

/**
 * `true` when the secondary button (right mouse button) is pressed or `false` when it isn't
 * pressed.
 */

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1082–1116)

    public var downChange: Boolean = downChange
        get() = change?.consumedDelegate?.downChange ?: (change?.downChange ?: field)
        set(value) {
            change?.consumedDelegate?.downChange = value
            change?.downChange = value
            field = value
        }
}

/**
 * The enumeration of passes where [PointerInputChange] traverses up and down the UI tree.
 *
 * [PointerInputChange]s traverse throw the hierarchy in the following passes:
 * 1. [Initial]: Down the tree from ancestor to descendant.
 * 2. [Main]: Up the tree from descendant to ancestor.
 * 3. [Final]: Down the tree from ancestor to descendant.
 *
 * These passes serve the following purposes:
 * 1. Initial: Allows ancestors to consume aspects of [PointerInputChange] before descendants. This
 *    is where, for example, a scroller may block buttons from getting tapped by other fingers once
 *    scrolling has started.
 * 2. Main: The primary pass where gesture filters should react to and consume aspects of
 *    [PointerInputChange]s. This is the primary path where descendants will interact with
 *    [PointerInputChange]s before parents. This allows for buttons to respond to a tap before a
 *    container of the bottom to respond to a tap.
 * 3. Final: This pass is where children can learn what aspects of [PointerInputChange]s were
 *    consumed by parents during the [Main] pass. For example, this is how a button determines that
 *    it should no longer respond to fingers lifting off of it because a parent scroller has
 *    consumed movement in a [PointerInputChange].
 */
public enum class PointerEventPass {
    Initial,
    Main,
    Final,
}

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1082-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1117–1151)


/**
 * True if this [PointerInputChange] represents a pointer coming in contact with the screen and that
 * change has not been consumed.
 */
public fun PointerInputChange.changedToDown(): Boolean = !isConsumed && !previousPressed && pressed

/**
 * True if this [PointerInputChange] represents a pointer coming in contact with the screen, whether
 * or not that change has been consumed.
 */
public fun PointerInputChange.changedToDownIgnoreConsumed(): Boolean = !previousPressed && pressed

/**
 * True if this [PointerInputChange] represents a pointer breaking contact with the screen and that
 * change has not been consumed.
 */
public fun PointerInputChange.changedToUp(): Boolean = !isConsumed && previousPressed && !pressed

/**
 * True if this [PointerInputChange] represents a pointer breaking contact with the screen, whether
 * or not that change has been consumed.
 */
public fun PointerInputChange.changedToUpIgnoreConsumed(): Boolean = previousPressed && !pressed

/**
 * True if this [PointerInputChange] represents a pointer moving on the screen and some of that
 * movement has not been consumed.
 */
public fun PointerInputChange.positionChanged(): Boolean =
    this.positionChangeInternal(false) != Offset.Zero

/**
 * True if this [PointerInputChange] represents a pointer moving on the screen ignoring how much of
 * that movement may have been consumed.

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1117-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1152–1186)

 */
public fun PointerInputChange.positionChangedIgnoreConsumed(): Boolean =
    this.positionChangeInternal(true) != Offset.Zero

/**
 * The distance that the pointer has moved on the screen minus any distance that has been consumed.
 */
public fun PointerInputChange.positionChange(): Offset = this.positionChangeInternal(false)

/**
 * The distance that the pointer has moved on the screen, ignoring the fact that it might have been
 * consumed.
 */
public fun PointerInputChange.positionChangeIgnoreConsumed(): Offset =
    this.positionChangeInternal(true)

private fun PointerInputChange.positionChangeInternal(ignoreConsumed: Boolean = false): Offset {
    val previousPosition = previousPosition
    val currentPosition = position

    val offset = currentPosition - previousPosition

    return if (!ignoreConsumed && isConsumed) Offset.Zero else offset
}

/** True if this [PointerInputChange]'s movement has been consumed. */
@Deprecated(
    "Partial consumption has been deprecated. Use isConsumed instead",
    replaceWith = ReplaceWith("isConsumed"),
)
public fun PointerInputChange.positionChangeConsumed(): Boolean = isConsumed

/** True if any aspect of this [PointerInputChange] has been consumed. */
@Deprecated(
    "Partial consumption has been deprecated. Use isConsumed instead",

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1152-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1187–1221)

    replaceWith = ReplaceWith("isConsumed"),
)
public fun PointerInputChange.anyChangeConsumed(): Boolean = isConsumed

/**
 * Consume the up or down change of this [PointerInputChange] if there is an up or down change to
 * consume.
 */
@Deprecated(
    "Partial consumption has been deprecated. Use consume() instead.",
    replaceWith = ReplaceWith("if (pressed != previousPressed) consume()"),
)
public fun PointerInputChange.consumeDownChange() {
    if (pressed != previousPressed) {
        consume()
    }
}

/** Consume position change if there is any */
@Deprecated(
    "Partial consumption has been deprecated. Use consume() instead.",
    replaceWith = ReplaceWith("if (positionChange() != Offset.Zero) consume()"),
)
public fun PointerInputChange.consumePositionChange() {
    if (positionChange() != Offset.Zero) {
        consume()
    }
}

/** Consumes all changes associated with the [PointerInputChange] */
@Deprecated("Use consume() instead", replaceWith = ReplaceWith("consume()"))
public fun PointerInputChange.consumeAllChanges() {
    consume()
}


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1187-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1222–1256)

/**
 * Returns `true` if the pointer has moved outside of the region of `(0, 0, size.width,
 * size.height)` or `false` if the current pointer is up or it is inside the given bounds.
 */
@Deprecated(
    message = "Use isOutOfBounds() that supports minimum touch target",
    replaceWith = ReplaceWith("this.isOutOfBounds(size, extendedTouchPadding)"),
)
public fun PointerInputChange.isOutOfBounds(size: IntSize): Boolean {
    val position = position
    val x = position.x
    val y = position.y
    val width = size.width
    val height = size.height
    // Branch-less
    return (x < 0f) or (x > width) or (y < 0f) or (y > height)
}

/**
 * Returns `true` if the pointer has moved outside of the pointer region. For Touch events, this is
 * `(-extendedTouchPadding.width, -extendedTouchPadding.height, size.width +
 * extendedTouchPadding.width, size.height + extendedTouchPadding.height)` and for other events,
 * this is `(0, 0, size.width, size.height)`. Returns`false` if the current pointer is up or it is
 * inside the pointer region.
 */
public fun PointerInputChange.isOutOfBounds(size: IntSize, extendedTouchPadding: Size): Boolean {
    // Set to 1 when the pointer type is touch, 0 otherwise
    // No-op at the CPU level
    val isTouch = (type == PointerType.Touch).toInt()

    val position = position
    val x = position.x
    val y = position.y

    // Set extentX to 0 when the pointer type is *not* touch

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1222-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 1257–1269)

    val extentX = extendedTouchPadding.width * isTouch
    val maxX = size.width + extentX

    // Set extentY to 0 when the pointer type is *not* touch
    val extentY = extendedTouchPadding.height * isTouch
    val maxY = size.height + extentY

    // Don't branch
    return (x < -extentX) or (x > maxX) or (y < -extentY) or (y > maxY)
}

private inline fun Boolean.toInt() = if (this) 1 else 0


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-1257-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 141–175)

public expect val PointerButtons.isSecondaryPressed: Boolean

/**
 * `true` when the tertiary button (middle mouse button) is pressed or `false` when it isn't
 * pressed.
 */
public expect val PointerButtons.isTertiaryPressed: Boolean

/**
 * `true` when the back button (mouse back button) is pressed or `false` when it isn't pressed or
 * there is no mouse button assigned to "back."
 */
public expect val PointerButtons.isBackPressed: Boolean

/**
 * `true` when the forward button (mouse forward button) is pressed or `false` when it isn't pressed
 * or there is no button assigned to "forward."
 */
public expect val PointerButtons.isForwardPressed: Boolean

/**
 * Returns `true` when the button at [buttonIndex] is pressed and `false` when it isn't pressed.
 * This method can handle buttons that haven't been assigned a designated purpose like
 * [isPrimaryPressed] and [isSecondaryPressed].
 */
public expect fun PointerButtons.isPressed(buttonIndex: Int): Boolean

/** Returns `true` if any button is pressed or `false` if all buttons are released. */
public expect val PointerButtons.areAnyPressed: Boolean

/**
 * Returns the index of first button pressed as used in [isPressed] or `-1` if no button is pressed.
 */
public expect fun PointerButtons.indexOfFirstPressed(): Int


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 176–210)

/**
 * Returns the index of last button pressed as used in [isPressed] or `-1` if no button is pressed.
 */
public expect fun PointerButtons.indexOfLastPressed(): Int

/**
 * Contains the state of modifier keys, such as Shift, Control, and Alt, as well as the state of the
 * lock keys, such as Caps Lock and Num Lock.
 */
@kotlin.jvm.JvmInline public value class PointerKeyboardModifiers(internal val packedValue: Int = 0)

/** `true` when the Control key is pressed. */
public expect val PointerKeyboardModifiers.isCtrlPressed: Boolean

/**
 * `true` when the Meta key is pressed. This is commonly associated with the Windows or Command key
 * on some keyboards.
 */
public expect val PointerKeyboardModifiers.isMetaPressed: Boolean

/**
 * `true` when the Alt key is pressed. This is commonly associated with the Option key on some
 * keyboards.
 */
public expect val PointerKeyboardModifiers.isAltPressed: Boolean

/** `true` when the AltGraph key is pressed. */
public expect val PointerKeyboardModifiers.isAltGraphPressed: Boolean

/** `true` when the Sym key is pressed. */
public expect val PointerKeyboardModifiers.isSymPressed: Boolean

/** `true` when the Shift key is pressed. */
public expect val PointerKeyboardModifiers.isShiftPressed: Boolean


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 211–245)

/** `true` when the Function key is pressed. */
public expect val PointerKeyboardModifiers.isFunctionPressed: Boolean

/** `true` when the keyboard's Caps Lock is on. */
public expect val PointerKeyboardModifiers.isCapsLockOn: Boolean

/** `true` when the keyboard's Scroll Lock is on. */
public expect val PointerKeyboardModifiers.isScrollLockOn: Boolean

/** `true` when the keyboard's Num Lock is on. */
public expect val PointerKeyboardModifiers.isNumLockOn: Boolean

/** The device type that produces a [PointerInputChange], such as a mouse or stylus. */
@kotlin.jvm.JvmInline
public value class PointerType private constructor(private val value: Int) {

    public override fun toString(): String =
        when (value) {
            1 -> "Touch"
            2 -> "Mouse"
            3 -> "Stylus"
            4 -> "Eraser"
            else -> "Unknown"
        }

    public companion object {
        /** An unknown device type or the device type isn't relevant. */
        public val Unknown: PointerType
            get() = PointerType(0)

        /** Touch (finger) input. */
        public val Touch: PointerType
            get() = PointerType(1)

        /** A mouse pointer. */

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 246–280)

        public val Mouse: PointerType
            get() = PointerType(2)

        /** A stylus. */
        public val Stylus: PointerType
            get() = PointerType(3)

        /** An eraser or an inverted stylus. */
        public val Eraser: PointerType
            get() = PointerType(4)
    }
}

/** Indicates the primary reason that the [PointerEvent] was sent. */
@kotlin.jvm.JvmInline
public value class PointerEventType private constructor(internal val value: Int) {
    public companion object {
        /** An unknown reason for the event. */
        public val Unknown: PointerEventType
            get() = PointerEventType(0)

        /** A button on the device was pressed or a new pointer was detected. */
        public val Press: PointerEventType
            get() = PointerEventType(1)

        /** A button on the device was released or a pointer was raised. */
        public val Release: PointerEventType
            get() = PointerEventType(2)

        /** The cursor or one or more touch pointers was moved. */
        public val Move: PointerEventType
            get() = PointerEventType(3)

        /**
         * The cursor has entered the input region. This will only be sent after the cursor is

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 281–315)

         * hovering when in the input region.
         *
         * For example, the user's cursor is outside the input region and presses the button prior
         * to entering the input region. The [Enter] event will be sent when the button is released
         * inside the input region.
         */
        public val Enter: PointerEventType
            get() = PointerEventType(4)

        /**
         * A cursor device or elevated stylus exited the input region. This will only follow an
         * [Enter] event, so if a cursor with the button pressed enters and exits region, neither
         * [Enter] nor [Exit] will be sent for the input region. However, if a cursor enters the
         * input region, then a button is pressed, then the cursor exits and reenters, [Enter],
         * [Exit], and [Enter] will be received.
         */
        public val Exit: PointerEventType
            get() = PointerEventType(5)

        /**
         * A scroll event was sent. This can happen, for example, due to a mouse scroll wheel. This
         * event indicates that the [PointerInputChange.scrollDelta]'s [Offset] is non-zero.
         */
        public val Scroll: PointerEventType
            get() = PointerEventType(6)

        /**
         * A scale started. This can happen, for example, due to a trackpad gesture recognized by
         * the platform. Such a gesture will start with an event of [ScaleStart], followed by some
         * number of [ScaleChange]s, and finally a [ScaleEnd].
         */
        public val ScaleStart: PointerEventType
            get() = PointerEventType(7)

        /**

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 316–350)

         * An intermediate scale move. This can happen, for example, due to a trackpad gesture
         * recognized by the platform. This event indicates that the
         * [PointerInputChange.scaleFactor]'s [Offset] may be different from 1.
         */
        public val ScaleChange: PointerEventType
            get() = PointerEventType(8)

        /**
         * A scale ended. This can happen, for example, due to a trackpad gesture recognized by the
         * platform.
         */
        public val ScaleEnd: PointerEventType
            get() = PointerEventType(9)

        /**
         * A pan started. This can happen, for example, due to a trackpad gesture recognized by the
         * platform. Such a gesture will start with an event type of [PanStart], followed by some
         * number of [PanMove]s, and finally a [PanEnd]
         */
        public val PanStart: PointerEventType
            get() = PointerEventType(10)

        /**
         * An intermediate pan move. This can happen, for example, due to a trackpad gesture
         * recognized by the platform. This event indicates that the
         * [PointerInputChange.panOffset]'s [Offset] may be non-zero.
         */
        public val PanMove: PointerEventType
            get() = PointerEventType(11)

        /** A pan ended. This can happen, for example, due to a trackpad gesture. */
        public val PanEnd: PointerEventType
            get() = PointerEventType(12)
    }


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 351–385)

    public override fun toString(): String =
        when (this) {
            Press -> "Press"
            Release -> "Release"
            Move -> "Move"
            Enter -> "Enter"
            Exit -> "Exit"
            Scroll -> "Scroll"
            ScaleStart -> "ScaleStart"
            ScaleChange -> "ScaleChange"
            ScaleEnd -> "ScaleFinish"
            PanStart -> "PanStart"
            PanMove -> "Pan"
            PanEnd -> "PanEnd"
            else -> "Unknown"
        }
}

/**
 * Describes a change that has occurred for a particular pointer, as well as how much of the change
 * has been consumed (meaning, used by a node in the UI).
 *
 * The [position] represents the position of the pointer relative to the element that this
 * [PointerInputChange] is being dispatched to.
 *
 * Note 1: A [PointerEvent]'s [PointerEventType] is the cause of an event and the associated
 * [PointerInputChange]'s properties reflecting that. Most of those are exclusive, in other words, a
 * Press/Release [PointerEventType] will not cause a [scrollDelta] change and a Scroll
 * [PointerEventType] will not cause a pressed or [previousPressed] change. However, either a a
 * Scroll or a Press/Release may contain a position change in its [PointerInputChange]s. (You can
 * imagine one finger moving while another is lifted up.)
 *
 * Examples of [PointerEventType] and the associated [PointerInputChange] property changes:
 * - Press -> press will change (position may change) but scroll delta will not.
 * - Release -> press will change (position may change) but scroll delta will not.

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 36–70)

/**
 * A [PointerInputFilter] represents a single entity that receives [PointerInputChange]s),
 * interprets them, and consumes the aspects of the changes that it is react to such that other
 * [PointerInputFilter]s don't also react to them.
 */
public abstract class PointerInputFilter {

    /**
     * Invoked when pointers that previously hit this [PointerInputFilter] have changed. It is
     * expected that any [PointerInputChange]s that are used during this event and should not be
     * considered valid to be used in other filters should be marked as consumed by calling
     * [PointerInputChange.consume].
     *
     * @param pointerEvent The list of [PointerInputChange]s with positions relative to this
     *   [PointerInputFilter].
     * @param pass The [PointerEventPass] in which this function is being called.
     * @param bounds The width and height associated with this [PointerInputFilter].
     * @see PointerInputChange
     * @see PointerEventPass
     */
    public abstract fun onPointerEvent(
        pointerEvent: PointerEvent,
        pass: PointerEventPass,
        bounds: IntSize,
    )

    /**
     * Invoked to notify the handler that no more calls to [PointerInputFilter] will be made, until
     * at least new pointers exist. This can occur for a few reasons:
     * 1. Android dispatches `ACTION_CANCEL` to Compose.
     * 2. This [PointerInputFilter] is no longer associated with a
     *    [androidx.compose.ui.node.LayoutNode].
     * 3. This [PointerInputFilter]'s associated [androidx.compose.ui.node.LayoutNode] is no longer
     *    in the composition tree.
     */

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 386–416)

 * - Move -> position will change but press and scroll delta will not.
 * - Scroll -> scroll delta will change (position may change) but press will not.
 *
 * Note 2: The [position] values can be outside the actual bounds of the element itself meaning the
 * numbers can be negative or larger than the element bounds.
 *
 * The [previousPosition] represents the position of the pointer offset to the current position of
 * the pointer relative to the screen.
 *
 * This means that [position] and [previousPosition] can always be used to understand how much a
 * pointer has moved relative to an element, even if that element is moving along with the changes
 * to the pointer. For example, if a pointer touches a 1x1 pixel box in the middle, [position] will
 * report a position of (0, 0) when dispatched to it. If the next event moves x position 5 pixels,
 * [position] will report (5, 0) and [previousPosition] will report (0, 0). If the box moves all 5
 * pixels, and the next event represents the pointer moving along the x axis for 5 more pixels,
 * [position] will again report (5, 0) and [previousPosition] will report (0, 0).
 *
 * @param id The unique id of the pointer associated with this [PointerInputChange].
 * @param uptimeMillis The time of the current pointer event, in milliseconds. The start (`0`) time
 *   is platform-dependent
 * @param position The [Offset] of the current pointer event, relative to the containing element
 *   (values can be negative or larger than the element bounds).
 * @param pressed `true` if the pointer event is considered "pressed." For example, finger touching
 *   the screen or a mouse button is pressed [pressed] would be `true`.
 * @param pressure The pressure of the of the pointer event
 * @param previousUptimeMillis The [uptimeMillis] of the previous pointer event
 * @param previousPosition The [Offset] of the previous pointer event, offset to the [position] and
 *   relative to the containing element.
 * @param previousPressed `true` if the pointer event was considered "pressed." For example , if a
 *   finger was touching the screen or a mouse button was pressed, [previousPressed] would be
 *   `true`.

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-386-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 417–451)

 * @param isInitiallyConsumed whether the change was consumed from the start or not. This value can
 *   change over time as change is propagated through the pointer handlers. To query the actual
 *   status of the change use [isConsumed]
 * @param type The device type that produced the event, such as [mouse][PointerType.Mouse], or
 *   [touch][PointerType.Touch].
 * @param scrollDelta The change in scroll position along the horizontal and vertical axes. Note
 *   that this value is platform-dependent and is not normalized to pixel coordinates:
 *     - **Desktop & Android**: Measured in platform-specific mouse wheel tick units.
 *     - **Web**: Raw delta values directly from the browser's `WheelEvent`.
 *     - **iOS**: Native scroll gesture delta.
 *
 *   Also consider handling [panOffset], which represents trackpad scroll gestures.
 *
 * @param scaleFactor A multiplicative scale factor indicating the amount of scale to perform as
 *   part of this pointer input change. A value of `1f` indicates no scale, a value less than `1f`
 *   indicates a scale down, commonly causing a zoom out, and a value greater than `1f` indicates a
 *   scale up, commonly causing a zoom in.
 * @param panOffset An [Offset] in pixel coordinates indicating an amount of panning. Also consider
 *   handling [scrollDelta], which represents a similar action from mouse wheels.
 */
@Immutable
public class PointerInputChange(
    public val id: PointerId,
    public val uptimeMillis: Long,
    public val position: Offset,
    public val pressed: Boolean,
    public val pressure: Float,
    public val previousUptimeMillis: Long,
    public val previousPosition: Offset,
    public val previousPressed: Boolean,
    isInitiallyConsumed: Boolean,
    public val type: PointerType = PointerType.Touch,
    public val scrollDelta: Offset = Offset.Zero,
    public val scaleFactor: Float = 1f,
    public val panOffset: Offset = Offset.Zero,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-417-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 452–486)

) {
    public constructor(
        id: PointerId,
        uptimeMillis: Long,
        position: Offset,
        pressed: Boolean,
        previousUptimeMillis: Long,
        previousPosition: Offset,
        previousPressed: Boolean,
        isInitiallyConsumed: Boolean,
        type: PointerType = PointerType.Touch,
        scrollDelta: Offset = Offset.Zero,
        scaleFactor: Float = 1f,
        panOffset: Offset = Offset.Zero,
    ) : this(
        id = id,
        uptimeMillis = uptimeMillis,
        position = position,
        pressed = pressed,
        pressure = 1.0f,
        previousUptimeMillis = previousUptimeMillis,
        previousPosition = previousPosition,
        previousPressed = previousPressed,
        isInitiallyConsumed = isInitiallyConsumed,
        type = type,
        scrollDelta = scrollDelta,
        scaleFactor = scaleFactor,
        panOffset = panOffset,
    )

    @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
    public constructor(
        id: PointerId,
        uptimeMillis: Long,
        position: Offset,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-452-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 487–521)

        pressed: Boolean,
        pressure: Float,
        previousUptimeMillis: Long,
        previousPosition: Offset,
        previousPressed: Boolean,
        isInitiallyConsumed: Boolean,
        type: PointerType = PointerType.Touch,
        scrollDelta: Offset = Offset.Zero,
    ) : this(
        id = id,
        uptimeMillis = uptimeMillis,
        position = position,
        pressed = pressed,
        pressure = pressure,
        previousUptimeMillis = previousUptimeMillis,
        previousPosition = previousPosition,
        previousPressed = previousPressed,
        isInitiallyConsumed = isInitiallyConsumed,
        type = type,
        scrollDelta = scrollDelta,
    )

    @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
    public constructor(
        id: PointerId,
        uptimeMillis: Long,
        position: Offset,
        pressed: Boolean,
        previousUptimeMillis: Long,
        previousPosition: Offset,
        previousPressed: Boolean,
        isInitiallyConsumed: Boolean,
        type: PointerType = PointerType.Touch,
        scrollDelta: Offset = Offset.Zero,
    ) : this(

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-487-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 522–556)

        id = id,
        uptimeMillis = uptimeMillis,
        position = position,
        pressed = pressed,
        previousUptimeMillis = previousUptimeMillis,
        previousPosition = previousPosition,
        previousPressed = previousPressed,
        isInitiallyConsumed = isInitiallyConsumed,
        type = type,
        scrollDelta = scrollDelta,
    )

    @Deprecated(
        level = DeprecationLevel.HIDDEN,
        replaceWith =
            ReplaceWith(
                "this(id, uptimeMillis, position, pressed, previousUptimeMillis," +
                    " previousPosition, previousPressed," +
                    " consumed.downChange || consumed.positionChange, type, Offset.Zero)"
            ),
        message = "Use another constructor with `scrollDelta` and without `ConsumedData` instead",
    )
    @Suppress("DEPRECATION")
    public constructor(
        id: PointerId,
        uptimeMillis: Long,
        position: Offset,
        pressed: Boolean,
        previousUptimeMillis: Long,
        previousPosition: Offset,
        previousPressed: Boolean,
        consumed: ConsumedData,
        type: PointerType = PointerType.Touch,
    ) : this(
        id,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-522-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 557–591)

        uptimeMillis,
        position,
        pressed,
        pressure = 1.0f,
        previousUptimeMillis,
        previousPosition,
        previousPressed,
        consumed.downChange || consumed.positionChange,
        type,
        Offset.Zero,
    )

    internal constructor(
        id: PointerId,
        uptimeMillis: Long,
        position: Offset,
        pressed: Boolean,
        pressure: Float,
        previousUptimeMillis: Long,
        previousPosition: Offset,
        previousPressed: Boolean,
        isInitiallyConsumed: Boolean,
        type: PointerType,
        historical: List<HistoricalChange>,
        scrollDelta: Offset,
        scaleFactor: Float,
        panOffset: Offset,
        originalEventPosition: Offset,
    ) : this(
        id = id,
        uptimeMillis = uptimeMillis,
        position = position,
        pressed = pressed,
        pressure = pressure,
        previousUptimeMillis = previousUptimeMillis,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-557-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 592–626)

        previousPosition = previousPosition,
        previousPressed = previousPressed,
        isInitiallyConsumed = isInitiallyConsumed,
        type = type,
        scrollDelta = scrollDelta,
        scaleFactor = scaleFactor,
        panOffset = panOffset,
    ) {
        _historical = historical
        this.originalEventPosition = originalEventPosition
    }

    /**
     * Optional high-frequency pointer moves in between the last two dispatched events. Can be used
     * for extra accuracy when input rate exceeds framerate.
     */
    // With these experimental annotations, the API can be either cleanly removed or
    // stabilized. It doesn't appear in current.txt; and in experimental_current.txt,
    // it has the same effect as a primary constructor val.
    public val historical: List<HistoricalChange>
        get() = _historical ?: listOf()

    private var _historical: List<HistoricalChange>? = null

    internal var originalEventPosition: Offset = Offset.Zero

    /**
     * Indicates whether the change was consumed or not. Note that the change must be consumed in
     * full as there's no partial consumption system provided.
     */
    public val isConsumed: Boolean
        get() = consumedDelegate?.isConsumed ?: (downChange || positionChange)

    internal var downChange = isInitiallyConsumed
    internal var positionChange = isInitiallyConsumed

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-592-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 627–661)

    // Used by shallow copies (see [copy]) to share the consumed state across pointer input changes
    internal var consumedDelegate: PointerInputChange? = null

    /**
     * Consume change event, claiming all the corresponding change info to the caller. This is
     * usually needed when, button, when being clicked, consumed the "up" event so no other parents
     * of this button could consume this "up" again.
     *
     * "Consumption" is just an indication of the claim and each pointer input handler
     * implementation must manually check this flag to respect it.
     */
    public fun consume() {
        if (consumedDelegate == null) {
            downChange = true
            positionChange = true
        } else {
            consumedDelegate?.consume()
        }
    }

    @Suppress("DEPRECATION") private var _consumed: ConsumedData? = null

    @Deprecated("use isConsumed and consume() pair of methods instead")
    @Suppress("DEPRECATION")
    public val consumed: ConsumedData
        get() {
            if (_consumed == null) {
                _consumed = ConsumedData(this)
            }
            return _consumed!!
        }

    @Deprecated(
        level = DeprecationLevel.HIDDEN,
        replaceWith =

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-627-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 662–696)

            ReplaceWith(
                "copy(id,currentTime, currentPosition, currentPressed, previousTime," +
                    "previousPosition, previousPressed, consumed, type, this.scrollDelta)"
            ),
        message = "Use another copy() method with scrollDelta parameter instead",
    )
    @Suppress("DEPRECATION")
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,
        currentPressed: Boolean = this.pressed,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        consumed: ConsumedData = this.consumed,
        type: PointerType = this.type,
    ): PointerInputChange =
        PointerInputChange(
                id = id,
                uptimeMillis = currentTime,
                position = currentPosition,
                pressed = currentPressed,
                pressure = this.pressure,
                previousUptimeMillis = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,
                isInitiallyConsumed = consumed.downChange || consumed.positionChange,
                type = type,
                historical = this.historical,
                scrollDelta = this.scrollDelta,
                scaleFactor = this.scaleFactor,
                panOffset = this.panOffset,
                originalEventPosition = this.originalEventPosition,
            )

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-662-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 697–731)

            .also {
                // This method makes a deep copy, copy the consumed state directly without setting
                // the consumed delegate, which is used for shallow copies.
                it.positionChange = this.positionChange
                it.downChange = this.downChange
            }

    /**
     * Make a shallow copy of the [PointerInputChange]
     *
     * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
     * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
     * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
     * is not possible. Consider creating a new [PointerInputChange]
     */
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,
        currentPressed: Boolean = this.pressed,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        type: PointerType = this.type,
        scrollDelta: Offset = this.scrollDelta,
    ): PointerInputChange =
        copy(
                id = id,
                currentTime = currentTime,
                currentPosition = currentPosition,
                currentPressed = currentPressed,
                pressure = this.pressure,
                previousTime = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-697-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 71–105)

    public abstract fun onCancel()

    internal var layoutCoordinates: LayoutCoordinates? = null

    /** The layout size assigned to this [PointerInputFilter]. */
    public val size: IntSize
        get() = layoutCoordinates?.size ?: IntSize.Zero

    internal var isAttached: Boolean = false

    /**
     * Intercept pointer input that children receive even if the pointer is out of bounds.
     *
     * If `true`, and a child has been moved out of this layout and receives an event, this will
     * receive that event. If `false`, a child receiving pointer input outside of the bounds of this
     * layout will not trigger any events in this.
     */
    public open val interceptOutOfBoundsChildEvents: Boolean
        get() = false

    /**
     * If `false`, then this [PointerInputFilter] will not allow siblings under it to respond to
     * events. If `true`, this will have the first chance to respond and the next sibling under will
     * then get a chance to respond as well. This trigger acts at the Layout level, so if any
     * [PointerInputFilter]s on a Layout has [shareWithSiblings] set to `true` then the Layout will
     * share with siblings.
     *
     * Setting this true everywhere or high in the UI tree can negatively impact performance.
     * Therefore, use it sparingly and only at the nearest shared parent of the two target UI
     * elements.
     */
    public open val shareWithSiblings: Boolean
        get() = false
}


Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 732–766)

                type = type,
                historical = this.historical,
                scrollDelta = scrollDelta,
            )
            .also {
                // This method makes a shallow copy, copy the delegate to share the consumed state
                // across instances. The local consumed state is irrelevant since we won't look at
                // it, meaning there's no need to copy positionChange and downChange.
                it.consumedDelegate = this.consumedDelegate ?: this
            }

    @Suppress("DEPRECATION")
    @Deprecated(
        "Partial consumption has been deprecated. Use copy() instead without `consumed` " +
            "parameter to create a shallow copy or a constructor to create a new " +
            "PointerInputChange",
        replaceWith =
            ReplaceWith(
                "copy(id, currentTime, currentPosition, currentPressed, previousTime, " +
                    "previousPosition, previousPressed, type, scrollDelta)"
            ),
    )
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,
        currentPressed: Boolean = this.pressed,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        consumed: ConsumedData,
        type: PointerType = this.type,
        scrollDelta: Offset = this.scrollDelta,
    ): PointerInputChange =
        PointerInputChange(

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-732-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 767–801)

                id = id,
                uptimeMillis = currentTime,
                position = currentPosition,
                pressed = currentPressed,
                pressure = this.pressure,
                previousUptimeMillis = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,
                isInitiallyConsumed = consumed.downChange || consumed.positionChange,
                type = type,
                historical = this.historical,
                scrollDelta = scrollDelta,
                scaleFactor = this.scaleFactor,
                panOffset = this.panOffset,
                originalEventPosition = this.originalEventPosition,
            )
            .also {
                // This method makes a deep copy, copy the consumed state directly without setting
                // the consumed delegate, which is used for shallow copies.
                it.positionChange = this.positionChange
                it.downChange = this.downChange
            }

    /**
     * Make a shallow copy of the [PointerInputChange]
     *
     * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
     * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
     * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
     * is not possible. Consider creating a new [PointerInputChange].
     */
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-767-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 802–836)

        currentPressed: Boolean = this.pressed,
        pressure: Float = this.pressure,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        type: PointerType = this.type,
        scrollDelta: Offset = this.scrollDelta,
    ): PointerInputChange =
        PointerInputChange(
                id = id,
                uptimeMillis = currentTime,
                position = currentPosition,
                pressed = currentPressed,
                pressure = pressure,
                previousUptimeMillis = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,
                isInitiallyConsumed = false, // doesn't matter, we will copy the consumed booleans
                type = type,
                historical = this.historical,
                scrollDelta = scrollDelta,
                scaleFactor = this.scaleFactor,
                panOffset = this.panOffset,
                originalEventPosition = this.originalEventPosition,
            )
            .also {
                // This method makes a shallow copy, copy the delegate to share the consumed state
                // across instances. The local consumed state is irrelevant since we won't look at
                // it, meaning there's no need to copy positionChange and downChange.
                it.consumedDelegate = this.consumedDelegate ?: this
            }

    /**
     * Make a shallow copy of the [PointerInputChange]
     *

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-802-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 837–871)

     * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
     * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
     * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
     * is not possible. Consider creating a new [PointerInputChange].
     */
    @ExperimentalComposeUiApi
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,
        currentPressed: Boolean = this.pressed,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        type: PointerType = this.type,
        historical: List<HistoricalChange>,
        scrollDelta: Offset = this.scrollDelta,
    ): PointerInputChange =
        copy(
                id = id,
                currentTime = currentTime,
                currentPosition = currentPosition,
                currentPressed = currentPressed,
                pressure = this.pressure,
                previousTime = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,
                type = type,
                historical = historical,
                scrollDelta = scrollDelta,
            )
            .also {
                // This method makes a shallow copy, copy the delegate to share the consumed state
                // across instances. The local consumed state is irrelevant since we won't look at
                // it, meaning there's no need to copy positionChange and downChange.

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-837-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 872–906)

                it.consumedDelegate = this.consumedDelegate ?: this
            }

    /**
     * Make a shallow copy of the [PointerInputChange]
     *
     * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
     * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
     * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
     * is not possible. Consider creating a new [PointerInputChange].
     */
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,
        currentPressed: Boolean = this.pressed,
        pressure: Float = this.pressure,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        type: PointerType = this.type,
        historical: List<HistoricalChange> = this.historical,
        scrollDelta: Offset = this.scrollDelta,
    ): PointerInputChange =
        PointerInputChange(
                id = id,
                uptimeMillis = currentTime,
                position = currentPosition,
                pressed = currentPressed,
                pressure = pressure,
                previousUptimeMillis = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,
                isInitiallyConsumed = false, // doesn't matter, we will copy the consumed booleans
                type = type,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-872-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 907–941)

                historical = historical,
                scrollDelta = scrollDelta,
                scaleFactor = this.scaleFactor,
                panOffset = this.panOffset,
                originalEventPosition = this.originalEventPosition,
            )
            .also {
                // This method makes a shallow copy, copy the delegate to share the consumed state
                // across instances. The local consumed state is irrelevant since we won't look at
                // it, meaning there's no need to copy positionChange and downChange.
                it.consumedDelegate = this.consumedDelegate ?: this
            }

    /**
     * Make a shallow copy of the [PointerInputChange]
     *
     * **NOTE:** Due to the need of the inner contract of the [PointerInputChange], this method
     * performs a shallow copy of the [PointerInputChange]. Any [consume] call between any of the
     * copies will consume any other copy automatically. Therefore, copy with the new [isConsumed]
     * is not possible. Consider creating a new [PointerInputChange].
     */
    public fun copy(
        id: PointerId = this.id,
        currentTime: Long = this.uptimeMillis,
        currentPosition: Offset = this.position,
        currentPressed: Boolean = this.pressed,
        pressure: Float = this.pressure,
        previousTime: Long = this.previousUptimeMillis,
        previousPosition: Offset = this.previousPosition,
        previousPressed: Boolean = this.previousPressed,
        type: PointerType = this.type,
        historical: List<HistoricalChange> = this.historical,
        scrollDelta: Offset = this.scrollDelta,
        scaleFactor: Float = this.scaleFactor,
        panOffset: Offset = this.panOffset,

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-907-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 942–976)

    ): PointerInputChange =
        PointerInputChange(
                id = id,
                uptimeMillis = currentTime,
                position = currentPosition,
                pressed = currentPressed,
                pressure = pressure,
                previousUptimeMillis = previousTime,
                previousPosition = previousPosition,
                previousPressed = previousPressed,
                isInitiallyConsumed = false, // doesn't matter, we will copy the consumed booleans
                type = type,
                historical = historical,
                scrollDelta = scrollDelta,
                scaleFactor = scaleFactor,
                panOffset = panOffset,
                originalEventPosition = this.originalEventPosition,
            )
            .also {
                // This method makes a shallow copy, copy the delegate to share the consumed state
                // across instances. The local consumed state is irrelevant since we won't look at
                // it, meaning there's no need to copy positionChange and downChange.
                it.consumedDelegate = this.consumedDelegate ?: this
            }

    override fun toString(): String {
        return "PointerInputChange(id=$id, " +
            "uptimeMillis=$uptimeMillis, " +
            "position=$position, " +
            "pressed=$pressed, " +
            "pressure=$pressure, " +
            "previousUptimeMillis=$previousUptimeMillis, " +
            "previousPosition=$previousPosition, " +
            "previousPressed=$previousPressed, " +
            "isConsumed=$isConsumed, " +

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-942-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)

## androidx.compose.ui.input.pointer PointerEvent.kt source (lines 977–1011)

            "type=$type, " +
            "historical=$historical, " +
            "scrollDelta=$scrollDelta, " +
            "scaleFactor=$scaleFactor, " +
            "panOffset=$panOffset)"
    }
}

/**
 * Data structure for "historical" pointer moves.
 *
 * Optional high-frequency pointer moves in between the last two dispatched events: can be used for
 * extra accuracy when input rate exceeds framerate.
 *
 * @param uptimeMillis The time of the historical pointer event, in milliseconds. In between the
 *   current and previous pointer event times.
 * @param position The [Offset] of the historical pointer event, relative to the containing element.
 * @param scaleFactor A multiplicative scale factor indicating the amount of scale to perform as
 *   part of this pointer input change. A value of `1f` indicates no scale, a value less than `1f`
 *   indicates a scale down, commonly causing a zoom out, and a value greater than `1f` indicates a
 *   scale up, commonly causing a zoom in.
 * @param panOffset An [Offset] in pixel coordinates indicating an amount of scrolling.
 */
@Immutable
public class HistoricalChange(
    public val uptimeMillis: Long,
    public val position: Offset,
    public val scaleFactor: Float = 1f,
    public val panOffset: Offset = Offset.Zero,
) {
    internal var originalEventPosition: Offset = Offset.Zero
        private set

    @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
    public constructor(

Sources: [live-androidx-ui-ui-ui-input-pointer-pointerevent-lines-977-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui/src/commonMain/kotlin/androidx/compose/ui/input/pointer/PointerEvent.kt)
