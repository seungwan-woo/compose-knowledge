---
type: reference
title: Material 3 Menu source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-menu-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/85adb4710d1b88293d5b912df1c6104e6fe38c41/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 85adb4710d1b88293d5b912df1c6104e6fe38c41
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1
    endLine: 35
    sha256: 060eece250498370688d14eb3e88027c34dfe249bf38ad1f13e707b0cadd0dd1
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

      import androidx.collection.IntList
      import androidx.compose.animation.AnimatedVisibility
      import androidx.compose.animation.animateColorAsState
      import androidx.compose.animation.core.FiniteAnimationSpec
      import androidx.compose.animation.core.MutableTransitionState
      import androidx.compose.animation.core.animateFloat
      import androidx.compose.animation.core.updateTransition
      import androidx.compose.animation.expandHorizontally
      import androidx.compose.animation.fadeIn
      import androidx.compose.animation.fadeOut
      import androidx.compose.animation.shrinkHorizontally
      import androidx.compose.foundation.BorderStroke
      import androidx.compose.foundation.ScrollState
      import androidx.compose.foundation.clickable
      import androidx.compose.foundation.hoverable
      import androidx.compose.foundation.interaction.Interaction
      import androidx.compose.foundation.interaction.MutableInteractionSource
  - id: live-androidx-menu-lines-1016-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1016
    endLine: 1050
    sha256: 1051efa5f7635bbda6a1159ac4857a87505a0508e18cd680cdff07253a38de8a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param textColor the text color of this menu item when enabled and unselected
       * @param containerColor the container color of this menu item when enabled and unselected
       * @param leadingIconColor the leading icon color of this menu item when enabled and unselected
       * @param trailingContentColor the trailing content color of this menu item when enabled and
       *   unselected
       * @param disabledTextColor the text color of this menu item when not enabled; takes priority if the
       *   item is both selected and disabled
       * @param disabledContainerColor the container color of this menu item when not enabled; takes
       *   priority if the item is both selected and disabled
       * @param disabledLeadingIconColor the leading icon color of this menu item when not enabled; takes
       *   priority if the item is both selected and disabled
       * @param disabledTrailingContentColor the trailing content color of this menu item when not
       *   enabled; takes priority if the item is both selected and disabled
       * @param selectedTextColor the text color of this menu item when enabled and selected
       * @param selectedContainerColor the container color of this menu item when enabled and selected
       * @param selectedLeadingIconColor the leading icon color of this menu item when enabled and
       *   selected
       * @param selectedTrailingContentColor the trailing content color of this menu item when enabled and
       *   selected
       */
      @Immutable
      public class SelectableMenuItemColors(
          public val textColor: Color,
          public val containerColor: Color,
          public val leadingIconColor: Color,
          public val trailingContentColor: Color,
          public val disabledTextColor: Color,
          public val disabledContainerColor: Color,
          public val disabledLeadingIconColor: Color,
          public val disabledTrailingContentColor: Color,
          public val selectedTextColor: Color,
          public val selectedContainerColor: Color,
          public val selectedLeadingIconColor: Color,
          public val selectedTrailingContentColor: Color,
      ) {
  - id: live-androidx-menu-lines-1051-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1051
    endLine: 1083
    sha256: be0456d47ca5e3c6a82f236d53b66a4cd6fc0b04ca70886a2627a47304bf97a4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          /**
           * Returns a copy of this [SelectableMenuItemColors], optionally overriding some of the values.
           * This uses [Color.Unspecified] to mean “use the value from the source”.
           *
           * When the item is disabled, disabled colors take priority over selected colors.
           *
           * @param textColor the text color of this menu item when enabled and unselected
           * @param containerColor the container color of this menu item when enabled and unselected
           * @param leadingIconColor the leading icon color of this menu item when enabled and unselected
           * @param trailingContentColor the trailing content color of this menu item when enabled and
           *   unselected
           * @param disabledTextColor the text color of this menu item when not enabled; takes priority if
           *   the item is both selected and disabled
           * @param disabledContainerColor the container color of this menu item when not enabled; takes
           *   priority if the item is both selected and disabled
           * @param disabledLeadingIconColor the leading icon color of this menu item when not enabled;
           *   takes priority if the item is both selected and disabled
           * @param disabledTrailingContentColor the trailing content color of this menu item when not
           *   enabled; takes priority if the item is both selected and disabled
           * @param selectedTextColor the text color of this menu item when enabled and selected
           * @param selectedContainerColor the container color of this menu item when enabled and selected
           * @param selectedLeadingIconColor the leading icon color of this menu item when enabled and
           *   selected
           * @param selectedTrailingContentColor the trailing content color of this menu item when enabled
           *   and selected
           */
          public fun copy(
              textColor: Color = this.textColor,
              containerColor: Color = this.containerColor,
              leadingIconColor: Color = this.leadingIconColor,
              trailingContentColor: Color = this.trailingContentColor,
              disabledTextColor: Color = this.disabledTextColor,
              disabledContainerColor: Color = this.disabledContainerColor,
  - id: live-androidx-menu-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 106
    endLine: 140
    sha256: bc29b69a015d6a63005f22126b4f21eb97b7bb35445dfdb5db4a31696321fc5d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/menu.png)
       *
       * A [DropdownMenu] behaves similarly to a [Popup], and will use the position of the parent layout
       * to position itself on screen. Commonly a [DropdownMenu] will be placed in a [Box] with a sibling
       * that will be used as the 'anchor'. Note that a [DropdownMenu] by itself will not take up any
       * space in a layout, as the menu is displayed in a separate window, on top of other content.
       *
       * The [content] of a [DropdownMenu] will typically be [DropdownMenuItem]s, as well as custom
       * content. Using [DropdownMenuItem]s will result in a menu that matches the Material specification
       * for menus. Also note that the [content] is placed inside a scrollable [Column], so using a
       * [androidx.compose.foundation.lazy.LazyColumn] as the root layout inside [content] is unsupported.
       *
       * [onDismissRequest] will be called when the menu should close - for example when there is a tap
       * outside the menu, or when the back key is pressed.
       *
       * [DropdownMenu] changes its positioning depending on the available space, always trying to be
       * fully visible. Depending on layout direction, first it will try to align its start to the start
       * of its parent, then its end to the end of its parent, and then to the edge of the window.
       * Vertically, it will try to align its top to the bottom of its parent, then its bottom to top of
       * its parent, and then to the edge of the window.
       *
       * An [offset] can be provided to adjust the positioning of the menu for cases when the layout
       * bounds of its parent do not coincide with its visual bounds.
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.MenuSample
  - id: live-androidx-menu-lines-1084-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1084
    endLine: 1118
    sha256: 3622cf732130e9369676bd0f51474eab46a63267bb1f65ef8a5b5ceffb258cc8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
              disabledTrailingContentColor: Color = this.disabledTrailingContentColor,
              selectedTextColor: Color = this.selectedTextColor,
              selectedContainerColor: Color = this.selectedContainerColor,
              selectedLeadingIconColor: Color = this.selectedLeadingIconColor,
              selectedTrailingContentColor: Color = this.selectedTrailingContentColor,
          ): SelectableMenuItemColors =
              SelectableMenuItemColors(
                  textColor = textColor.takeOrElse { this.textColor },
                  containerColor = containerColor.takeOrElse { this.containerColor },
                  leadingIconColor = leadingIconColor.takeOrElse { this.leadingIconColor },
                  trailingContentColor = trailingContentColor.takeOrElse { this.trailingContentColor },
                  disabledTextColor = disabledTextColor.takeOrElse { this.disabledTextColor },
                  disabledContainerColor =
                      disabledContainerColor.takeOrElse { this.disabledContainerColor },
                  disabledLeadingIconColor =
                      disabledLeadingIconColor.takeOrElse { this.disabledLeadingIconColor },
                  disabledTrailingContentColor =
                      disabledTrailingContentColor.takeOrElse { this.disabledTrailingContentColor },
                  selectedTextColor = selectedTextColor.takeOrElse { this.selectedTextColor },
                  selectedContainerColor =
                      selectedContainerColor.takeOrElse { this.selectedContainerColor },
                  selectedLeadingIconColor =
                      selectedLeadingIconColor.takeOrElse { this.selectedLeadingIconColor },
                  selectedTrailingContentColor =
                      selectedTrailingContentColor.takeOrElse { this.selectedTrailingContentColor },
              )

          /**
           * Represents the text color for a selectable menu item, depending on its [enabled] and
           * [selected] state.
           *
           * @param enabled whether the menu item is enabled
           * @param selected whether the menu item is selected
           */
  - id: live-androidx-menu-lines-1119-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1119
    endLine: 1153
    sha256: 2190956e79cfbe0da459ded15b87ab26ad0587ce571001f6e24ecdb53c1d097d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          @Stable
          internal fun textColor(enabled: Boolean, selected: Boolean): Color {
              return if (enabled) {
                  if (selected) {
                      selectedTextColor
                  } else {
                      textColor
                  }
              } else {
                  disabledTextColor
              }
          }

          /**
           * Represents the leading icon color for a selectable menu item, depending on its [enabled] and
           * [selected] state.
           *
           * @param enabled whether the menu item is enabled
           * @param selected whether the menu item is selected
           */
          @Stable
          internal fun leadingIconColor(enabled: Boolean, selected: Boolean): Color {
              return if (enabled) {
                  if (selected) {
                      selectedLeadingIconColor
                  } else {
                      leadingIconColor
                  }
              } else {
                  disabledLeadingIconColor
              }
          }

          /**
           * Represents the trailing content color for a selectable menu item, depending on its [enabled]
  - id: live-androidx-menu-lines-1154-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1154
    endLine: 1188
    sha256: 60e67f5050353e8195742ad212b0ed0a389e01752f81f90e3f4f481a706540cd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * and [selected] state.
           *
           * @param enabled whether the menu item is enabled
           * @param selected whether the menu item is selected
           */
          @Stable
          internal fun trailingContentColor(enabled: Boolean, selected: Boolean): Color {
              return if (enabled) {
                  if (selected) {
                      selectedTrailingContentColor
                  } else {
                      trailingContentColor
                  }
              } else {
                  disabledTrailingContentColor
              }
          }

          /**
           * Represents the container color for a selectable menu item, depending on its [enabled] and
           * [selected] state.
           *
           * @param enabled whether the menu item is enabled
           * @param selected whether the menu item is selected
           */
          @Stable
          internal fun containerColor(enabled: Boolean, selected: Boolean): Color {
              return if (enabled) {
                  if (selected) {
                      selectedContainerColor
                  } else {
                      containerColor
                  }
              } else {
                  disabledContainerColor
  - id: live-androidx-menu-lines-1189-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1189
    endLine: 1223
    sha256: 120a9139c278d7c78a8492f5807eaa04db44bfe58f797847941142c5f5789fd1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              }
          }

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is SelectableMenuItemColors) return false

              if (textColor != other.textColor) return false
              if (containerColor != other.containerColor) return false
              if (leadingIconColor != other.leadingIconColor) return false
              if (trailingContentColor != other.trailingContentColor) return false
              if (disabledTextColor != other.disabledTextColor) return false
              if (disabledContainerColor != other.disabledContainerColor) return false
              if (disabledLeadingIconColor != other.disabledLeadingIconColor) return false
              if (disabledTrailingContentColor != other.disabledTrailingContentColor) return false
              if (selectedTextColor != other.selectedTextColor) return false
              if (selectedContainerColor != other.selectedContainerColor) return false
              if (selectedLeadingIconColor != other.selectedLeadingIconColor) return false
              if (selectedTrailingContentColor != other.selectedTrailingContentColor) return false

              return true
          }

          override fun hashCode(): Int {
              var result = textColor.hashCode()
              result = 31 * result + containerColor.hashCode()
              result = 31 * result + leadingIconColor.hashCode()
              result = 31 * result + trailingContentColor.hashCode()
              result = 31 * result + disabledTextColor.hashCode()
              result = 31 * result + disabledContainerColor.hashCode()
              result = 31 * result + disabledLeadingIconColor.hashCode()
              result = 31 * result + disabledTrailingContentColor.hashCode()
              result = 31 * result + selectedTextColor.hashCode()
              result = 31 * result + selectedContainerColor.hashCode()
              result = 31 * result + selectedLeadingIconColor.hashCode()
  - id: live-androidx-menu-lines-1224-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1224
    endLine: 1258
    sha256: d78d1e83d9d72b79ed704b6ce60fbbb6cc58084c9e992da243daa1b3662fa7ec
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              result = 31 * result + selectedTrailingContentColor.hashCode()
              return result
          }
      }

      /**
       * Represents the shapes used for a [DropdownMenuItem] in its various states.
       *
       * @param shape the [Shape] to use when the item is unselected.
       * @param selectedShape the [Shape] to use when the item is selected.
       */
      @Immutable
      public class MenuItemShapes(public val shape: Shape, public val selectedShape: Shape) {
          /** Returns a copy of this MenuItemShapes, optionally overriding some of the values. */
          public fun copy(
              shape: Shape? = this.shape,
              selectedShape: Shape? = this.selectedShape,
          ): MenuItemShapes =
              MenuItemShapes(
                  shape = shape.takeOrElse { this.shape },
                  selectedShape = selectedShape.takeOrElse { this.selectedShape },
              )

          internal fun Shape?.takeOrElse(block: () -> Shape): Shape = this ?: block()

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is MenuItemShapes) return false

              return shape == other.shape && selectedShape == other.selectedShape
          }

          override fun hashCode(): Int {
              var result = shape.hashCode()
              result = 31 * result + selectedShape.hashCode()
  - id: live-androidx-menu-lines-1259-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1259
    endLine: 1293
    sha256: 09b972dce92bff9dd69caee9c10176012f79dfd6e3e8bf65018acb92ce021d53
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
              return result
          }
      }

      /**
       * Represents the shapes used for a [DropdownMenuGroup].
       *
       * @param shape the default [Shape] to use for the group.
       * @param inactiveShape the [Shape] to use when the group has stop being hovered.
       */
      @Immutable
      public class MenuGroupShapes(public val shape: Shape, public val inactiveShape: Shape) {
          /** Returns a copy of this MenuGroupShapes, optionally overriding some of the values. */
          public fun copy(
              shape: Shape? = this.shape,
              inactiveShape: Shape? = this.inactiveShape,
          ): MenuGroupShapes =
              MenuGroupShapes(
                  shape = shape.takeOrElse { this.shape },
                  inactiveShape = inactiveShape.takeOrElse { this.inactiveShape },
              )

          internal fun Shape?.takeOrElse(block: () -> Shape): Shape = this ?: block()

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is MenuGroupShapes) return false

              return shape == other.shape && inactiveShape == other.inactiveShape
          }

          override fun hashCode(): Int {
              var result = shape.hashCode()
              result = 31 * result + inactiveShape.hashCode()
  - id: live-androidx-menu-lines-1294-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1294
    endLine: 1328
    sha256: a876dd676f46013a96f0059f8db6dd302f8d0bd8b4c7d27a5e9a8adf1fdc3eaf
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
              return result
          }
      }

      /**
       * Provides context for calculating candidate menu positioning coordinates relative to window
       * bounds.
       */
      public interface MenuPositionScope {
          /** The bounds of the anchor relative to window layout bounds. */
          public val anchorBounds: IntRect
          /** The overall size of the hosting window. */
          public val windowSize: IntSize
          /** The calculated dimensions of the menu popup. */
          public val menuSize: IntSize
          /** The current active layout direction (LTR or RTL). */
          public val layoutDirection: LayoutDirection
      }

      internal class MenuPositionScopeImpl(
          override val anchorBounds: IntRect,
          override val windowSize: IntSize,
          override val menuSize: IntSize,
          override val layoutDirection: LayoutDirection,
      ) : MenuPositionScope

      /**
       * Class that determines the position of a menu relative to its anchor.
       *
       * This allows selecting between standard positioning strategies (such as [Above], [Below], [Start],
       * [End], [Left], [Right]) or providing a [Custom] implementation for complex positioning logic.
       */
      @Immutable
      public class MenuAnchorPosition
  - id: live-androidx-menu-lines-1329-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1329
    endLine: 1363
    sha256: 2b012344c321e1a965aa32e11fd8df75ae1ea55953370b09aed3cc61c688f255
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private constructor(
          internal val xCandidates: MenuPositionScope.() -> IntList,
          internal val yCandidates: MenuPositionScope.() -> IntList,
      ) {
          public companion object {
              /**
               * Position the menu above its anchor.
               *
               * The menu's bottom edge is aligned with the anchor's top edge by default. If there is
               * insufficient space, alternative positions (such as below the anchor) will be attempted.
               */
              public val Above: MenuAnchorPosition =
                  MenuAnchorPosition(
                      xCandidates = {
                          MenuPosition.xValuesFromCandidates(
                              listOf(
                                  startToAnchorStart,
                                  endToAnchorEnd,
                                  if (anchorBounds.center.x < windowSize.width / 2) {
                                      leftToWindowLeft
                                  } else {
                                      rightToWindowRight
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.width,
                              layoutDirection,
                          )
                      },
                      yCandidates = {
                          MenuPosition.yValuesFromCandidates(
                              listOf(
                                  bottomToAnchorTop,
                                  topToAnchorBottom,
  - id: live-androidx-menu-lines-1364-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1364
    endLine: 1398
    sha256: 7dab12e8e83d9b0af17c79d6dae1e914e73c339b95363e704d009e3e58028896
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  centerToAnchorTop,
                                  if (anchorBounds.center.y < windowSize.height / 2) {
                                      topToWindowTop
                                  } else {
                                      bottomToWindowBottom
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.height,
                          )
                      },
                  )

              /**
               * Position the menu below its anchor.
               *
               * The menu's top edge is aligned with the anchor's bottom edge by default. If there is
               * insufficient space, alternative positions (such as above the anchor) will be attempted.
               */
              public val Below: MenuAnchorPosition =
                  MenuAnchorPosition(
                      xCandidates = {
                          MenuPosition.xValuesFromCandidates(
                              listOf(
                                  startToAnchorStart,
                                  endToAnchorEnd,
                                  if (anchorBounds.center.x < windowSize.width / 2) {
                                      leftToWindowLeft
                                  } else {
                                      rightToWindowRight
                                  },
                              ),
                              anchorBounds,
                              windowSize,
  - id: live-androidx-menu-lines-1399-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1399
    endLine: 1433
    sha256: 911369d82ad0e4cc8c875bfe35548526d12aaa79a502e5d85ca81a47bb2f71c7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              menuSize.width,
                              layoutDirection,
                          )
                      },
                      yCandidates = {
                          MenuPosition.yValuesFromCandidates(
                              listOf(
                                  topToAnchorBottom,
                                  bottomToAnchorTop,
                                  centerToAnchorTop,
                                  if (anchorBounds.center.y < windowSize.height / 2) {
                                      topToWindowTop
                                  } else {
                                      bottomToWindowBottom
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.height,
                          )
                      },
                  )

              /**
               * Position the menu to the left of its anchor.
               *
               * This strategy positions the menu on the left side regardless of the layout direction.
               */
              public val Left: MenuAnchorPosition =
                  MenuAnchorPosition(
                      xCandidates = {
                          MenuPosition.xValuesFromCandidates(
                              listOf(
                                  endToAnchorStart,
                                  startToAnchorEnd,
  - id: live-androidx-menu-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 141
    endLine: 175
    sha256: 378daa6e6de8dc75cabfb3a2f2087afc822ce3fde09924c5d65dd067fc56d43b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * Example usage with a [ScrollState] to control the menu items scroll position:
       *
       * @sample androidx.compose.material3.samples.MenuWithScrollStateSample
       * @param expanded whether the menu is expanded or not
       * @param onDismissRequest called when the user requests to dismiss the menu, such as by tapping
       *   outside the menu's bounds
       * @param modifier [Modifier] to be applied to the menu's content
       * @param offset [DpOffset] from the original position of the menu. The offset respects the
       *   [androidx.compose.ui.unit.LayoutDirection], so the offset's x position will be added in LTR and
       *   subtracted in RTL.
       * @param scrollState a [ScrollState] to used by the menu's content for items vertical scrolling
       * @param properties [PopupProperties] for further customization of this popup's behavior
       * @param shape the shape of the menu
       * @param containerColor the container color of the menu
       * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
       *   overlay is applied on top of the container. A higher tonal elevation value will result in a
       *   darker color in light theme and lighter color in dark theme. See also: [Surface].
       * @param shadowElevation the elevation for the shadow below the menu
       * @param border the border to draw around the container of the menu. Pass `null` for no border.
       * @param content the content of this dropdown menu, typically a [DropdownMenuItem]
       */
      @Composable
      public expect fun DropdownMenu(
          expanded: Boolean,
          onDismissRequest: () -> Unit,
          modifier: Modifier = Modifier,
          offset: DpOffset = DpOffset(0.dp, 0.dp),
          scrollState: ScrollState = rememberScrollState(),
          properties: PopupProperties = MenuDefaults.DefaultMenuProperties,
          shape: Shape = MenuDefaults.shape,
          containerColor: Color = MenuDefaults.containerColor,
          tonalElevation: Dp = MenuDefaults.TonalElevation,
          shadowElevation: Dp = MenuDefaults.ShadowElevation,
          border: BorderStroke? = null,
  - id: live-androidx-menu-lines-1434-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1434
    endLine: 1468
    sha256: c58672e8a6ac790407c69a9712395e5a8b6eb940ef431698f871ad39fb9dd617
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  if (anchorBounds.center.x < windowSize.width / 2) {
                                      leftToWindowLeft
                                  } else {
                                      rightToWindowRight
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.width,
                              layoutDirection,
                          )
                      },
                      yCandidates = {
                          MenuPosition.yValuesFromCandidates(
                              listOf(
                                  topToAnchorTop,
                                  bottomToAnchorBottom,
                                  if (anchorBounds.center.y < windowSize.height / 2) {
                                      topToWindowTop
                                  } else {
                                      bottomToWindowBottom
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.height,
                          )
                      },
                  )

              /**
               * Position the menu to the right of its anchor.
               *
               * This strategy positions the menu on the right side regardless of the layout direction.
               */
  - id: live-androidx-menu-lines-1469-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1469
    endLine: 1503
    sha256: da428aeb8fbf70de874ac2d72f9eaa05cd5f4a7a6211a13d39600323545956ec
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              public val Right: MenuAnchorPosition =
                  MenuAnchorPosition(
                      xCandidates = {
                          MenuPosition.xValuesFromCandidates(
                              listOf(
                                  startToAnchorEnd,
                                  endToAnchorStart,
                                  if (anchorBounds.center.x < windowSize.width / 2) {
                                      leftToWindowLeft
                                  } else {
                                      rightToWindowRight
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.width,
                              layoutDirection,
                          )
                      },
                      yCandidates = {
                          MenuPosition.yValuesFromCandidates(
                              listOf(
                                  topToAnchorTop,
                                  bottomToAnchorBottom,
                                  if (anchorBounds.center.y < windowSize.height / 2) {
                                      topToWindowTop
                                  } else {
                                      bottomToWindowBottom
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.height,
                          )
                      },
  - id: live-androidx-menu-lines-1504-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1504
    endLine: 1538
    sha256: fc0f484e3fb3ee9958a6d642e8c071527eefd4bd3752b924d101e358d9659757
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  )

              /**
               * Position the menu to the start of its anchor.
               *
               * In LTR layouts, this positions the menu on the left side of the anchor. In RTL layouts,
               * this positions the menu on the right side of the anchor.
               */
              public val Start: MenuAnchorPosition =
                  MenuAnchorPosition(
                      xCandidates = {
                          MenuPosition.xValuesFromCandidates(
                              listOf(
                                  endToAnchorStart,
                                  startToAnchorEnd,
                                  if (anchorBounds.center.x < windowSize.width / 2) {
                                      leftToWindowLeft
                                  } else {
                                      rightToWindowRight
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.width,
                              layoutDirection,
                          )
                      },
                      yCandidates = {
                          MenuPosition.yValuesFromCandidates(
                              listOf(
                                  topToAnchorTop,
                                  bottomToAnchorBottom,
                                  if (anchorBounds.center.y < windowSize.height / 2) {
                                      topToWindowTop
                                  } else {
  - id: live-androidx-menu-lines-1539-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1539
    endLine: 1573
    sha256: 7c663109775a6e32cf45f7ab332b07344dad6aa7f20329196fca39d73129a910
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                      bottomToWindowBottom
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.height,
                          )
                      },
                  )

              /**
               * Position the menu to the end of its anchor.
               *
               * In LTR layouts, this positions the menu on the right side of the anchor. In RTL layouts,
               * this positions the menu on the left side of the anchor.
               */
              public val End: MenuAnchorPosition =
                  MenuAnchorPosition(
                      xCandidates = {
                          MenuPosition.xValuesFromCandidates(
                              listOf(
                                  startToAnchorEnd,
                                  endToAnchorStart,
                                  if (anchorBounds.center.x < windowSize.width / 2) {
                                      leftToWindowLeft
                                  } else {
                                      rightToWindowRight
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.width,
                              layoutDirection,
                          )
                      },
  - id: live-androidx-menu-lines-1574-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1574
    endLine: 1608
    sha256: 931a94f25b0519146e9b230b77271fb9db58d59b663cf48ab080e2caa379bace
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                      yCandidates = {
                          MenuPosition.yValuesFromCandidates(
                              listOf(
                                  topToAnchorTop,
                                  bottomToAnchorBottom,
                                  if (anchorBounds.center.y < windowSize.height / 2) {
                                      topToWindowTop
                                  } else {
                                      bottomToWindowBottom
                                  },
                              ),
                              anchorBounds,
                              windowSize,
                              menuSize.height,
                          )
                      },
                  )

              /**
               * Create a custom positioning strategy by providing lambda functions for calculating
               * candidate positions for the x and y axes. Note that candidate positioning coordinates are
               * calculated relative to the window bounds.
               *
               * @param xCandidates Lambda that determines the list of candidate x coordinates for the
               *   menu relative to the window bounds.
               * @param yCandidates Lambda that determines the list of candidate y coordinates for the
               *   menu relative to the window bounds.
               */
              public fun Custom(
                  xCandidates: MenuPositionScope.() -> IntList,
                  yCandidates: MenuPositionScope.() -> IntList,
              ): MenuAnchorPosition = MenuAnchorPosition(xCandidates, yCandidates)
          }
      }
  - id: live-androidx-menu-lines-1609-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1609
    endLine: 1643
    sha256: 12a6fdeb36cf31811872bb64b49a587fa1f974a17fd9239223329ba319e83230
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /**
       * [PopupPositionProvider] that communicates the [TransformOrigin] to dropdown menu's
       * implementation.
       */
      public interface DropdownMenuPopupPositionProvider : PopupPositionProvider {
          /**
           * The calculated [TransformOrigin] of the dropdown menu popup relative to its anchor.
           *
           * This origin is used to animate (e.g. scale) the menu from the correct point relative to where
           * the menu is positioned.
           */
          public val transformOrigin: TransformOrigin
      }

      /**
       * The implementation of the popup. This allows desktop versions to listen to key events and
       * communicate it to their popup.
       */
      @Composable
      internal expect fun DropdownMenuPopupImpl(
          onDismissRequest: () -> Unit,
          popupPositionProvider: DropdownMenuPopupPositionProvider,
          properties: PopupProperties,
          content: @Composable () -> Unit,
      )

      @Composable
      internal fun DropdownMenuContent(
          modifier: Modifier,
          expandedState: MutableTransitionState<Boolean>,
          transformOrigin: () -> TransformOrigin,
          scrollState: ScrollState,
          shape: Shape,
          containerColor: Color,
          tonalElevation: Dp,
  - id: live-androidx-menu-lines-1644-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1644
    endLine: 1678
    sha256: 5e44f7f04a86d6aba79798d1aa79e03139c9e82a90767adcbe1217041b140eb8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          shadowElevation: Dp,
          border: BorderStroke?,
          content: @Composable ColumnScope.() -> Unit,
      ) {
          // Menu open/close animation.
          @Suppress("DEPRECATION") val transition = updateTransition(expandedState, "DropDownMenu")
          // TODO Load the motionScheme tokens from the component tokens file
          val scaleAnimationSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
          val alphaAnimationSpec = MotionSchemeKeyTokens.FastEffects.value<Float>()
          val scale by
              transition.animateFloat(transitionSpec = { scaleAnimationSpec }) { expanded ->
                  if (expanded) ExpandedScaleTarget else ClosedScaleTarget
              }

          val alpha by
              transition.animateFloat(transitionSpec = { alphaAnimationSpec }) { expanded ->
                  if (expanded) ExpandedAlphaTarget else ClosedAlphaTarget
              }

          val isInspecting = LocalInspectionMode.current
          Surface(
              modifier =
                  Modifier.graphicsLayer {
                      scaleX =
                          if (!isInspecting) scale
                          else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                      scaleY =
                          if (!isInspecting) scale
                          else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                      this.alpha =
                          if (!isInspecting) alpha
                          else if (expandedState.targetState) ExpandedAlphaTarget else ClosedAlphaTarget
                      this.transformOrigin = transformOrigin()
                  },
              shape = shape,
  - id: live-androidx-menu-lines-1679-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1679
    endLine: 1713
    sha256: d62c5b2ad8b2c7954d8b8a4afdc700fb26906d180619aa36845d53367b06ea0e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              color = containerColor,
              tonalElevation = tonalElevation,
              shadowElevation = shadowElevation,
              border = border,
          ) {
              Column(
                  modifier =
                      modifier
                          .padding(vertical = DropdownMenuVerticalPadding)
                          .width(IntrinsicSize.Max)
                          .verticalScroll(scrollState),
                  content = content,
              )
          }
      }

      @Composable
      internal fun DropdownMenuPopupContent(
          modifier: Modifier,
          expandedState: MutableTransitionState<Boolean>,
          transformOrigin: () -> TransformOrigin,
          content: @Composable ColumnScope.() -> Unit,
      ) {
          // Menu open/close animation.
          @Suppress("DEPRECATION") val transition = updateTransition(expandedState, "DropDownMenu")
          // TODO Load the motionScheme tokens from the component tokens file
          val scaleAnimationSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
          val alphaAnimationSpec = MotionSchemeKeyTokens.FastEffects.value<Float>()
          val scale by
              transition.animateFloat(transitionSpec = { scaleAnimationSpec }) { expanded ->
                  if (expanded) ExpandedScaleTarget else ClosedScaleTarget
              }
          val alpha by
              transition.animateFloat(transitionSpec = { alphaAnimationSpec }) { expanded ->
                  if (expanded) ExpandedAlphaTarget else ClosedAlphaTarget
  - id: live-androidx-menu-lines-1714-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1714
    endLine: 1748
    sha256: 9d58ff77ed61c36e6b245cd849108435f693bb8d120de12d62d8c65d197e6eb9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              }
          val isInspecting = LocalInspectionMode.current
          Column(
              modifier =
                  modifier.width(IntrinsicSize.Max).graphicsLayer {
                      scaleX =
                          if (!isInspecting) scale
                          else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                      scaleY =
                          if (!isInspecting) scale
                          else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                      this.alpha =
                          if (!isInspecting) alpha
                          else if (expandedState.targetState) ExpandedAlphaTarget else ClosedAlphaTarget
                      this.transformOrigin = transformOrigin()
                  },
              content = content,
          )
      }

      @Composable
      internal fun DropdownMenuItemContent(
          selected: Boolean?,
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          modifier: Modifier,
          supportingText: @Composable (() -> Unit)?,
          leadingIcon: @Composable (() -> Unit)?,
          selectedLeadingIcon: @Composable (() -> Unit)?,
          trailingContent: @Composable (() -> Unit)?,
          enabled: Boolean,
          colors: MenuItemColors,
          shapes: MenuItemShapes,
          horizontalArrangement: Arrangement.Horizontal,
          contentPadding: PaddingValues,
  - id: live-androidx-menu-lines-1749-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1749
    endLine: 1783
    sha256: 235de74c4ae46aa0899454f4d63cb88324add8b756e9de7cf2108ceaab4943fa
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          interactionSource: MutableInteractionSource?,
      ) {
          DropdownMenuItemContent(
              selected = selected,
              onClick = onClick,
              text = text,
              modifier = modifier,
              supportingText = supportingText,
              leadingIcon = leadingIcon,
              selectedLeadingIcon = selectedLeadingIcon,
              trailingContent = trailingContent,
              enabled = enabled,
              containerColor = colors.containerColor(enabled),
              leadingIconColor = colors.leadingIconColor(enabled),
              textColor = colors.textColor(enabled),
              trailingContentColor = colors.trailingIconColor(enabled),
              shapes = shapes,
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      @Composable
      internal fun DropdownMenuItemContent(
          selected: Boolean,
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          modifier: Modifier,
          supportingText: @Composable (() -> Unit)?,
          leadingIcon: @Composable (() -> Unit)?,
          selectedLeadingIcon: @Composable (() -> Unit)?,
          trailingContent: @Composable (() -> Unit)?,
          enabled: Boolean,
          colors: SelectableMenuItemColors,
  - id: live-androidx-menu-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 176
    endLine: 210
    sha256: 69b82aa8ae5da2e2c5cf8513dbc1435d5fb9ee560786bfa908b5ac53d525de4a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          content: @Composable ColumnScope.() -> Unit,
      )

      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * A [Popup] that provides the foundation for building a custom menu.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * This composable provides the [Popup] and layout behavior for a menu. This is useful for building
       * custom menus that require different content arrangements or styling than the default
       * [DropdownMenu].
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.GroupedMenuSample
       *
       * Example usage of cascading menus:
       *
       * @sample androidx.compose.material3.samples.MenuWithCascadingMenusSample
       * @param expanded whether the menu is expanded or not.
       * @param onDismissRequest called when the user requests to dismiss the menu, such as by tapping
       *   outside the menu's bounds.
       * @param modifier [Modifier] to be applied to the menu's content.
       * @param popupPositionProvider [DropdownMenuPopupPositionProvider] to be used to position the menu.
       * @param properties [PopupProperties] for further customization of this popup's behavior.
       * @param content the content of this dropdown menu.
       *
       * @material3expressive
       */
      @Composable
      public fun DropdownMenuPopup(
          expanded: Boolean,
  - id: live-androidx-menu-lines-1784-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1784
    endLine: 1818
    sha256: 47944ab313748c01b7521b3c8016337f72f7a1db8782dab4e580f0c059d160b9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          shapes: MenuItemShapes,
          horizontalArrangement: Arrangement.Horizontal,
          contentPadding: PaddingValues,
          interactionSource: MutableInteractionSource?,
      ) {
          DropdownMenuItemContent(
              selected = selected,
              onClick = onClick,
              text = text,
              modifier = modifier,
              supportingText = supportingText,
              leadingIcon = leadingIcon,
              selectedLeadingIcon = selectedLeadingIcon,
              trailingContent = trailingContent,
              enabled = enabled,
              containerColor = colors.containerColor(enabled, selected),
              leadingIconColor = colors.leadingIconColor(enabled, selected),
              textColor = colors.textColor(enabled, selected),
              trailingContentColor = colors.trailingContentColor(enabled, selected),
              shapes = shapes,
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      @Composable
      private fun DropdownMenuItemContent(
          selected: Boolean?,
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          modifier: Modifier,
          supportingText: @Composable (() -> Unit)?,
          leadingIcon: @Composable (() -> Unit)?,
          selectedLeadingIcon: @Composable (() -> Unit)?,
  - id: live-androidx-menu-lines-1819-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1819
    endLine: 1853
    sha256: b3acc9e1ce73f95121243e74fec59f743b12f925e71d9ac25412f2b872960983
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          trailingContent: @Composable (() -> Unit)?,
          enabled: Boolean,
          containerColor: Color,
          leadingIconColor: Color,
          textColor: Color,
          trailingContentColor: Color,
          shapes: MenuItemShapes,
          horizontalArrangement: Arrangement.Horizontal,
          contentPadding: PaddingValues,
          interactionSource: MutableInteractionSource?,
      ) {
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          val isSelected = selected == true

          // TODO Load the motionScheme tokens from the component tokens file
          val expandAndShrinkSpec = MotionSchemeKeyTokens.FastSpatial.value<IntSize>()
          val fadeInAndOutSpec = MotionSchemeKeyTokens.FastEffects.value<Float>()
          val morphSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
          val colorAnimationSpec = MotionSchemeKeyTokens.FastEffects.value<Color>()

          val animatedContainerColorState =
              animateColorAsState(targetValue = containerColor, animationSpec = colorAnimationSpec)
          val itemShape = shapeByInteraction(shapes, isSelected, morphSpec)

          val hasLeadingIcon = leadingIcon != null || selectedLeadingIcon != null
          val hasTrailingContent = trailingContent != null

          val horizontalArrangement =
              if (horizontalArrangement is MenuArrangement) {
                  MenuDefaults.itemHorizontalArrangement(
                      hasLeadingIcon = hasLeadingIcon,
                      hasTrailingIcon = hasTrailingContent,
                  )
              } else {
  - id: live-androidx-menu-lines-1854-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1854
    endLine: 1888
    sha256: 800f2130fbe8e21624044abd738db5566ea3da67feafbc7af2fb68ddbacf142e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  horizontalArrangement
              }

          val absoluteElevation = LocalAbsoluteTonalElevation.current
          val tonalElevationEnabled = LocalTonalElevationEnabled.current
          val colorScheme = MaterialTheme.colorScheme

          val surfaceModifier =
              modifier
                  .fillMaxWidth()
                  .padding(
                      if (supportingText != null) {
                          DropdownMenuSelectableItemWithSupportTexPadding
                      } else {
                          DropdownMenuSelectableItemPadding
                      }
                  )
          val content: @Composable () -> Unit = {
              // TODO replace with token
              ProvideTextStyle(MaterialTheme.typography.labelLarge) {
                  Row(
                      modifier =
                          Modifier
                              // Read in the draw phase, so the selection color transition doesn't
                              // recompose this item. Surface clips the rect to itemShape.
                              .drawBehind {
                                  val rawColor = animatedContainerColorState.value
                                  if (rawColor != Color.Unspecified) {
                                      val color =
                                          if (rawColor == colorScheme.surface && tonalElevationEnabled) {
                                              colorScheme.surfaceColorAtElevation(absoluteElevation)
                                          } else {
                                              rawColor
                                          }
                                      drawRect(color = color)
  - id: live-androidx-menu-lines-1889-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1889
    endLine: 1923
    sha256: c1e8b06f7350a68d98c93803be51bc46a59e276e15dc0237069c2ab7b65d1e66
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  }
                              }
                              .sizeIn(
                                  minWidth = DropdownMenuItemDefaultMinWidth,
                                  maxWidth = DropdownMenuItemDefaultMaxWidth,
                                  minHeight = SegmentedMenuTokens.Item,
                              )
                              .padding(contentPadding),
                      horizontalArrangement = horizontalArrangement,
                      verticalAlignment = Alignment.CenterVertically,
                  ) {
                      if (hasLeadingIcon) {
                          CompositionLocalProvider(LocalContentColor provides leadingIconColor) {
                              Box(contentAlignment = Alignment.Center) {
                                  if (selectedLeadingIcon != null) {
                                      if (leadingIcon == null) {
                                          androidx.compose.animation.AnimatedVisibility(
                                              visible = isSelected,
                                              enter =
                                                  expandHorizontally(
                                                      animationSpec = expandAndShrinkSpec
                                                  ) + fadeIn(animationSpec = fadeInAndOutSpec),
                                              exit =
                                                  shrinkHorizontally(
                                                      animationSpec = expandAndShrinkSpec
                                                  ) + fadeOut(animationSpec = fadeInAndOutSpec),
                                          ) {
                                              WrappedLeadingIcon { selectedLeadingIcon() }
                                          }
                                      } else if (isSelected) {
                                          WrappedLeadingIcon { selectedLeadingIcon() }
                                      } else {
                                          WrappedLeadingIcon { leadingIcon() }
                                      }
                                  } else {
  - id: live-androidx-menu-lines-1924-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1924
    endLine: 1958
    sha256: 7ef5afc6780799513ca541da96e60564e449a3666ca646745af2b0ae60736693
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                      WrappedLeadingIcon { leadingIcon!!.invoke() }
                                  }
                              }
                          }
                      }

                      CompositionLocalProvider(LocalContentColor provides textColor) {
                          // Weighted so that the text is measured after the leading icon and trailing
                          // content, and is constrained to the space they leave. `fill = false` keeps the
                          // text at its natural width when it fits, so custom [horizontalArrangement]s
                          // still have free space to distribute.
                          Box(
                              modifier = Modifier.weight(1f, fill = false),
                              contentAlignment = Alignment.CenterStart,
                          ) {
                              if (supportingText != null) {
                                  LabelWithSupportingText(
                                      supportingText = supportingText,
                                      modifier = Modifier,
                                      content = text,
                                  )
                              } else {
                                  text()
                              }
                          }
                      }

                      if (hasTrailingContent) {
                          CompositionLocalProvider(LocalContentColor provides trailingContentColor) {
                              Box(
                                  modifier =
                                      Modifier.defaultMinSize(
                                          minWidth = SegmentedMenuTokens.ItemTrailingIconSize
                                      ),
                                  contentAlignment = Alignment.Center,
  - id: live-androidx-menu-lines-1959-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1959
    endLine: 1993
    sha256: 4e80793638c3658f9a471f0f89e32a40aa4533211e7ef28f18b1c8ac20cedff0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                              ) {
                                  trailingContent()
                              }
                          }
                      }
                  }
              }
          }

          if (selected != null) {
              Surface(
                  selected = selected,
                  onClick = onClick,
                  modifier = surfaceModifier,
                  enabled = enabled,
                  shape = itemShape,
                  color = Color.Transparent,
                  contentColor = contentColorFor(containerColor),
                  interactionSource = interactionSource,
                  content = content,
              )
          } else {
              Surface(
                  onClick = onClick,
                  modifier = surfaceModifier,
                  enabled = enabled,
                  shape = itemShape,
                  color = Color.Transparent,
                  contentColor = contentColorFor(containerColor),
                  interactionSource = interactionSource,
                  content = content,
              )
          }
      }
  - id: live-androidx-menu-lines-1994-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1994
    endLine: 2028
    sha256: 7db2bd1a2e53d3e96dcc6e9c9f15a314f1b4d66509376bef2e739c18967cee38
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      internal val MenuItemShapes.hasRoundedCornerShapes: Boolean
          get() = shape is RoundedCornerShape && selectedShape is RoundedCornerShape

      internal val MenuGroupShapes.hasRoundedCornerShapes: Boolean
          get() = shape is RoundedCornerShape && inactiveShape is RoundedCornerShape

      internal val MenuItemShapes.hasCornerBasedShapes: Boolean
          get() = shape is CornerBasedShape && selectedShape is CornerBasedShape

      internal val MenuGroupShapes.hasCornerBasedShapes: Boolean
          get() = shape is CornerBasedShape && inactiveShape is CornerBasedShape

      @Composable
      internal fun DropdownMenuItemContent(
          text: @Composable () -> Unit,
          onClick: () -> Unit,
          modifier: Modifier,
          leadingIcon: @Composable (() -> Unit)?,
          trailingIcon: @Composable (() -> Unit)?,
          enabled: Boolean,
          colors: MenuItemColors,
          contentPadding: PaddingValues,
          interactionSource: MutableInteractionSource?,
      ) {
          Row(
              modifier =
                  modifier
                      .clickable(
                          enabled = enabled,
                          onClick = onClick,
                          interactionSource = interactionSource,
                          indication = ripple(true),
                      )
                      .fillMaxWidth()
                      // Preferred min and max width used during the intrinsic measurement.
  - id: live-androidx-menu-lines-2029-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2029
    endLine: 2063
    sha256: 1a6f980eef542e3bc9990777f507750ac29f60ee9d8ff1d54158c47a3d52c540
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      .sizeIn(
                          minWidth = DropdownMenuItemDefaultMinWidth,
                          maxWidth = DropdownMenuItemDefaultMaxWidth,
                          minHeight = MenuListItemContainerHeight,
                      )
                      .padding(contentPadding),
              verticalAlignment = Alignment.CenterVertically,
          ) {
              // TODO(b/271818892): Align menu list item style with general list item style.
              ProvideTextStyle(MaterialTheme.typography.labelLarge) {
                  if (leadingIcon != null) {
                      CompositionLocalProvider(
                          LocalContentColor provides colors.leadingIconColor(enabled)
                      ) {
                          Box(Modifier.defaultMinSize(minWidth = ListTokens.ItemLeadingIconSize)) {
                              leadingIcon()
                          }
                      }
                  }
                  CompositionLocalProvider(LocalContentColor provides colors.textColor(enabled)) {
                      Box(
                          Modifier.weight(1f)
                              .padding(
                                  start =
                                      if (leadingIcon != null) {
                                          DropdownMenuItemHorizontalPadding
                                      } else {
                                          0.dp
                                      },
                                  end =
                                      if (trailingIcon != null) {
                                          DropdownMenuItemHorizontalPadding
                                      } else {
                                          0.dp
                                      },
  - id: live-androidx-menu-lines-2064-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2064
    endLine: 2098
    sha256: f56757b9283d71fa88f9171782a5ab264b796be712afe2a180350b5ab3abb461
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              )
                      ) {
                          text()
                      }
                  }
                  if (trailingIcon != null) {
                      CompositionLocalProvider(
                          LocalContentColor provides colors.trailingIconColor(enabled)
                      ) {
                          Box(Modifier.defaultMinSize(minWidth = ListTokens.ItemTrailingIconSize)) {
                              trailingIcon()
                          }
                      }
                  }
              }
          }
      }

      internal fun calculateTransformOrigin(anchorBounds: IntRect, menuBounds: IntRect): TransformOrigin {
          val pivotX =
              when {
                  menuBounds.left >= anchorBounds.right -> 0f
                  menuBounds.right <= anchorBounds.left -> 1f
                  menuBounds.width == 0 -> 0f
                  else -> {
                      val intersectionCenter =
                          (max(anchorBounds.left, menuBounds.left) +
                              min(anchorBounds.right, menuBounds.right)) / 2
                      (intersectionCenter - menuBounds.left).toFloat() / menuBounds.width
                  }
              }
          val pivotY =
              when {
                  menuBounds.top >= anchorBounds.bottom -> 0f
                  menuBounds.bottom <= anchorBounds.top -> 1f
  - id: live-androidx-menu-lines-2099-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2099
    endLine: 2133
    sha256: 39ca578e6c147637fe06ddc82d0808f18a1525f77703430de092965394092e3e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  menuBounds.height == 0 -> 0f
                  else -> {
                      val intersectionCenter =
                          (max(anchorBounds.top, menuBounds.top) +
                              min(anchorBounds.bottom, menuBounds.bottom)) / 2
                      (intersectionCenter - menuBounds.top).toFloat() / menuBounds.height
                  }
              }
          return TransformOrigin(pivotX, pivotY)
      }

      /**
       * [Column] of a label and its supporting text. Used in a [DropdownMenuItem]'s text parameter when a
       * supporting text is desired.
       *
       * @param supportingText the supporting text of the label.
       * @param content the content of the label.
       */
      @Composable
      private fun LabelWithSupportingText(
          supportingText: @Composable () -> Unit,
          modifier: Modifier,
          content: @Composable () -> Unit,
      ) {
          // TODO replace the typography with token when available
          Column(modifier = modifier) {
              ProvideTextStyle(MaterialTheme.typography.labelLarge, content = content)
              ProvideTextStyle(MaterialTheme.typography.bodyMedium, content = supportingText)
          }
      }

      @Composable
      private fun shapeByInteraction(
          shapes: MenuItemShapes,
          selected: Boolean,
  - id: live-androidx-menu-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 211
    endLine: 245
    sha256: 0e309c65258d49203d8677ca6fa8e3984033e4d2bf5130fc2f63ceca6591e86c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          onDismissRequest: () -> Unit,
          modifier: Modifier = Modifier,
          popupPositionProvider: DropdownMenuPopupPositionProvider =
              MenuDefaults.rememberDropdownMenuPopupPositionProvider(MenuAnchorPosition.Below),
          properties: PopupProperties = MenuDefaults.DefaultMenuProperties,
          content: @Composable ColumnScope.() -> Unit,
      ) {
          val expandedState = remember { MutableTransitionState(false) }
          expandedState.targetState = expanded
          if (expandedState.currentState || expandedState.targetState) {
              DropdownMenuPopupImpl(
                  onDismissRequest = onDismissRequest,
                  popupPositionProvider = popupPositionProvider,
                  properties = properties,
                  content = {
                      DropdownMenuPopupContent(
                          modifier = modifier,
                          expandedState = expandedState,
                          transformOrigin = { popupPositionProvider.transformOrigin },
                          content = content,
                      )
                  },
              )
          }
      }

      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * A composable for creating a visually distinct group within a [DropdownMenuPopup].
       *
       * This component adds additional styling to [content]. It's used to group related menu items.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
  - id: live-androidx-menu-lines-2134-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2134
    endLine: 2168
    sha256: 6d942d3c9898890b192d4995082d84be3a422f85ed7d5dfdf6664f4e404fb689
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          animationSpec: FiniteAnimationSpec<Float>,
      ): Shape {
          val shape =
              if (selected) {
                  shapes.selectedShape
              } else {
                  shapes.shape
              }

          if (shapes.hasRoundedCornerShapes)
              return key(shapes.shape, shapes.selectedShape) {
                  rememberAnimatedShape(shape as RoundedCornerShape, animationSpec)
              }
          else if (shapes.hasCornerBasedShapes)
              return key(shapes.shape, shapes.selectedShape) {
                  rememberAnimatedShape(shape as CornerBasedShape, animationSpec)
              }

          return shape
      }

      @Composable
      private fun shapeByInteraction(
          shapes: MenuGroupShapes,
          hasBeenHovered: Boolean,
          hovered: Boolean,
          animationSpec: FiniteAnimationSpec<Float>,
      ): Shape {
          val shape =
              if (hasBeenHovered && !hovered) {
                  shapes.inactiveShape
              } else {
                  shapes.shape
              }
  - id: live-androidx-menu-lines-2169-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2169
    endLine: 2203
    sha256: b85116bd4cba2a5f2a1491ce00820393cda352784916ede11c34cb379f2de81c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          if (shapes.hasRoundedCornerShapes)
              return key(shapes.shape, shapes.inactiveShape) {
                  rememberAnimatedShape(shape as RoundedCornerShape, animationSpec)
              }
          else if (shapes.hasCornerBasedShapes)
              return key(shapes.shape, shapes.inactiveShape) {
                  rememberAnimatedShape(shape as CornerBasedShape, animationSpec)
              }

          return shape
      }

      @Composable
      private fun WrappedLeadingIcon(content: @Composable BoxScope.() -> Unit) {
          Box(
              modifier = Modifier.defaultMinSize(minWidth = SegmentedMenuTokens.ItemLeadingIconSize),
              content = content,
          )
      }

      // Size defaults.
      internal val MenuVerticalMargin
          get() = 48.dp

      internal class MenuArrangement(
          val leadingSpacing: Dp,
          val trailingSpacing: Dp,
          val hasLeadingIcon: Boolean = true,
          val hasTrailingIcon: Boolean = true,
      ) : Arrangement.Horizontal {
          override val spacing = (leadingSpacing + trailingSpacing) / 2

          constructor(spacing: Dp) : this(spacing, spacing)

          constructor(
  - id: live-androidx-menu-lines-2204-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2204
    endLine: 2238
    sha256: 838199ce3920179fde92540fb97c030758bf34d4265368765a949c48da5f203d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              spacing: Dp,
              hasLeadingIcon: Boolean,
              hasTrailingIcon: Boolean,
          ) : this(spacing, spacing, hasLeadingIcon, hasTrailingIcon)

          override fun Density.arrange(
              totalSize: Int,
              sizes: IntArray,
              layoutDirection: LayoutDirection,
              outPositions: IntArray,
          ) {
              if (sizes.isEmpty()) return
              val spacing1Px = leadingSpacing.roundToPx()

              sizes.forEachIndexed { index, size ->
                  val currentX =
                      when {
                          index == 0 -> 0
                          index == 1 && hasLeadingIcon -> sizes[0] + spacing1Px
                          index == 1 && !hasLeadingIcon && hasTrailingIcon -> totalSize - size
                          index == 2 -> totalSize - size
                          else -> 0
                      }

                  outPositions[index] =
                      if (layoutDirection == LayoutDirection.Ltr) {
                          currentX
                      } else {
                          totalSize - currentX - size
                      }
              }
          }
      }

      internal val MenuHorizontalMargin
  - id: live-androidx-menu-lines-2239-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2239
    endLine: 2272
    sha256: e342fb37fed7356c2d7ea38df428049bcec888509ab940e612af516eff0bc9c9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          get() = 8.dp
      private val MenuListItemContainerHeight
          get() = 48.dp
      internal val DropdownMenuItemHorizontalPadding
          get() = 12.dp
      internal val DropdownMenuGroupVerticalPadding
          get() = 2.dp

      private val DropdownMenuSelectableItemPadding = PaddingValues(horizontal = 4.dp)
      private val DropdownMenuSelectableItemWithSupportTexPadding =
          PaddingValues(horizontal = 4.dp, vertical = 2.dp)
      private val DropdownMenuIconTextPadding =
          if (shouldUsePrecisionPointerComponentSizing.value) 12.dp else 8.dp
      internal val DropdownMenuVerticalPadding
          get() = 8.dp
      internal val DropdownMenuItemDefaultMinWidth
          get() = 112.dp
      internal val DropdownMenuItemDefaultMaxWidth
          get() = 280.dp

      internal val DropdownMenuGroupDefaultMinHeight
          get() = 32.dp

      private const val LeadingIconLayoutId = "leadingIcon"
      private const val TextLayoutId = "text"
      private const val TrailingIconLayoutId = "trailingIcon"
      private const val GhostLeadingIconLayoutId = "ghostLeadingIcon"

      // Menu open/close animation.
      internal const val ExpandedScaleTarget = 1f
      internal const val ClosedScaleTarget = 0.8f
      internal const val ExpandedAlphaTarget = 1f
      internal const val ClosedAlphaTarget = 0f
  - id: live-androidx-menu-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 246
    endLine: 280
    sha256: fd2e2db7904935555e9e7718816dda4f50abddf0cb3f451ddf12f0537da706e8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.GroupedMenuSample
       *
       * Example usage of cascading menus:
       *
       * @sample androidx.compose.material3.samples.MenuWithCascadingMenusSample
       * @param shapes the [MenuGroupShapes] of the menu group. The shapes provided should be determined
       *   by the number of groups in the menu as well as the group's position in the menu. There is a
       *   convenience function that can be used to easily determine the shape to be used at
       *   [MenuDefaults.groupShape]
       * @param modifier [Modifier] to be applied to this menu group.
       * @param containerColor the container color of the menu group. There are two predefined container
       *   colors at [MenuDefaults.groupStandardContainerColor] and
       *   [MenuDefaults.groupVibrantContainerColor] which you can use.
       * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
       *   overlay is applied on top of the container. A higher tonal elevation value will result in a
       *   darker color in light theme and lighter color in dark theme. See also: [Surface].
       * @param shadowElevation the elevation for the shadow below the menu group.
       * @param border the border to draw around the container of the menu group.
       * @param contentPadding the padding applied to the content of this menu group.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu group. This is currently only used for hover
       *   interactions.
       * @param content the content of this menu group, typically [DropdownMenuItem]s.
       *
       * @material3expressive
       */
      @Composable
      public fun DropdownMenuGroup(
          shapes: MenuGroupShapes,
          modifier: Modifier = Modifier,
          containerColor: Color = MenuDefaults.groupStandardContainerColor,
          tonalElevation: Dp = MenuDefaults.TonalElevation,
  - id: live-androidx-menu-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 281
    endLine: 315
    sha256: 38b261717b096724375bb94ec421ec4fc4dc20cd9a80d277b898aed0662653ff
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          shadowElevation: Dp = MenuDefaults.ShadowElevation,
          border: BorderStroke? = null,
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuGroupContentPadding,
          interactionSource: MutableInteractionSource? = null,
          content: @Composable ColumnScope.() -> Unit,
      ) {
          @Suppress("NAME_SHADOWING")
          val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
          val hovered by interactionSource.collectIsHoveredAsState()
          var hasBeenHovered by remember { mutableStateOf(false) }
          if (hovered) {
              hasBeenHovered = true
          }

          val morphSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
          val groupShape = shapeByInteraction(shapes, hasBeenHovered, hovered, morphSpec)

          Surface(
              modifier = Modifier.hoverable(interactionSource = interactionSource),
              shape = groupShape,
              color = containerColor,
              tonalElevation = tonalElevation,
              shadowElevation = shadowElevation,
              border = border,
          ) {
              Column(modifier = modifier.padding(contentPadding), content = content)
          }
      }

      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
  - id: live-androidx-menu-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 316
    endLine: 350
    sha256: 3901620f1840f96fe3fef525de33c5e4c076d12cebefce998313e9d3e3dfc4f4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/menu.png)
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.MenuSample
       * @param text text of the menu item
       * @param onClick called when this menu item is clicked
       * @param modifier the [Modifier] to be applied to this menu item
       * @param leadingIcon optional leading icon to be displayed at the beginning of the item's text
       * @param trailingIcon optional trailing icon to be displayed at the end of the item's text. This
       *   trailing icon slot can also accept [Text] to indicate a keyboard shortcut.
       * @param enabled controls the enabled state of this menu item. When `false`, this component will
       *   not respond to user input, and it will appear visually disabled and disabled to accessibility
       *   services.
       * @param colors [MenuItemColors] that will be used to resolve the colors used for this menu item in
       *   different states. See [MenuDefaults.itemColors].
       * @param contentPadding the padding applied to the content of this menu item
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item. You can use this to change the menu item's
       *   appearance or preview the menu item in different states. Note that if `null` is provided,
       *   interactions will still happen internally.
       */
      @Composable
      public expect fun DropdownMenuItem(
          text: @Composable () -> Unit,
          onClick: () -> Unit,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          enabled: Boolean = true,
          colors: MenuItemColors = MenuDefaults.itemColors(),
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuItemContentPadding,
          interactionSource: MutableInteractionSource? = null,
      )
  - id: live-androidx-menu-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 351
    endLine: 385
    sha256: 841ae442b34aaa2ff45827ffab3620ecd1496a3edc101872f3707d7f2df20635
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.GroupedMenuSample
       * @param onClick called when this menu item is clicked
       * @param text text of the menu item.
       * @param shape [Shape] of this menu item. The shapes provided should be determined by the number of
       *   items in the group or menu as well as the item's position in the menu. Please use
       *   [MenuDefaults.leadingItemShape] for the first item in a list, [MenuDefaults.middleItemShape]
       *   for the middle items in a list, and [MenuDefaults.trailingItemShape] for the last item in a
       *   list.
       * @param modifier the [Modifier] to be applied to this menu item.
       * @param leadingIcon optional leading icon to be displayed when the item is unchecked.
       * @param trailingContent optional trailing content to be displayed at the end of the item's text.
       * @param supportingText optional supporting text of the menu item.
       * @param enabled controls the enabled state of this menu item. When `false`, this component will
       *   not respond to user input.
       * @param colors [MenuItemColors] that will be used to resolve the colors for this menu item. Please
       *   see [MenuDefaults.itemColors].
       * @param horizontalArrangement the horizontal arrangement of the menu item's children.
       * @param contentPadding the padding applied to the content of this menu item.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item.
       *
       * @material3expressive
       */
  - id: live-androidx-menu-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/85adb4710d1b88293d5b912df1c6104e6fe38c41/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 85adb4710d1b88293d5b912df1c6104e6fe38c41
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 36
    endLine: 70
    sha256: 966316cbe5d2af0a45576aa1fb8b8a5459873545753a10c4002b1bd45034cea3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.foundation.interaction.collectIsHoveredAsState
      import androidx.compose.foundation.layout.Arrangement
      import androidx.compose.foundation.layout.Box
      import androidx.compose.foundation.layout.BoxScope
      import androidx.compose.foundation.layout.Column
      import androidx.compose.foundation.layout.ColumnScope
      import androidx.compose.foundation.layout.IntrinsicSize
      import androidx.compose.foundation.layout.PaddingValues
      import androidx.compose.foundation.layout.Row
      import androidx.compose.foundation.layout.defaultMinSize
      import androidx.compose.foundation.layout.fillMaxWidth
      import androidx.compose.foundation.layout.padding
      import androidx.compose.foundation.layout.sizeIn
      import androidx.compose.foundation.layout.width
      import androidx.compose.foundation.rememberScrollState
      import androidx.compose.foundation.shape.CornerBasedShape
      import androidx.compose.foundation.shape.RoundedCornerShape
      import androidx.compose.foundation.verticalScroll
      import androidx.compose.material3.internal.MenuPosition
      import androidx.compose.material3.internal.MenuPosition.bottomToAnchorBottom
      import androidx.compose.material3.internal.MenuPosition.bottomToAnchorTop
      import androidx.compose.material3.internal.MenuPosition.bottomToWindowBottom
      import androidx.compose.material3.internal.MenuPosition.centerToAnchorTop
      import androidx.compose.material3.internal.MenuPosition.endToAnchorEnd
      import androidx.compose.material3.internal.MenuPosition.endToAnchorStart
      import androidx.compose.material3.internal.MenuPosition.leftToWindowLeft
      import androidx.compose.material3.internal.MenuPosition.rightToWindowRight
      import androidx.compose.material3.internal.MenuPosition.startToAnchorEnd
      import androidx.compose.material3.internal.MenuPosition.startToAnchorStart
      import androidx.compose.material3.internal.MenuPosition.topToAnchorBottom
      import androidx.compose.material3.internal.MenuPosition.topToAnchorTop
      import androidx.compose.material3.internal.MenuPosition.topToWindowTop
      import androidx.compose.material3.internal.rememberAnimatedShape
      import androidx.compose.material3.tokens.ListTokens
      import androidx.compose.material3.tokens.MotionSchemeKeyTokens
  - id: live-androidx-menu-lines-386-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 386
    endLine: 420
    sha256: 76d621e8ce174aa5ca546c42e7e25957d605e0244d956ebecf9993ef6dfac295
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      @Composable
      public fun DropdownMenuItem(
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          shape: Shape,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          trailingContent: @Composable (() -> Unit)? = null,
          supportingText: @Composable (() -> Unit)? = null,
          enabled: Boolean = true,
          colors: MenuItemColors = MenuDefaults.itemColors(),
          horizontalArrangement: Arrangement.Horizontal =
              MenuDefaults.DropdownMenuItemHorizontalArrangement,
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
          interactionSource: MutableInteractionSource? = null,
      ) {
          DropdownMenuItemContent(
              text = text,
              selected = null,
              onClick = onClick,
              modifier = modifier.semantics { role = Role.Button },
              supportingText = supportingText,
              leadingIcon = leadingIcon,
              trailingContent = trailingContent,
              selectedLeadingIcon = null,
              enabled = enabled,
              colors = colors,
              shapes = MenuDefaults.itemShapes(shape = shape),
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      /**
  - id: live-androidx-menu-lines-421-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 421
    endLine: 455
    sha256: 7734fa18eb61b37bfbd2a14f0f644bd4cb0c2f9d8ab247293f97fc8a6dc1790b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
       * A menu item that changes its styling depending on the [checked] state.
       *
       * This composable is suitable for menu items that represent an on/off setting, behaving like a
       * checkbox or switch within the menu.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.GroupedMenuSample
       * @param checked whether this menu item is currently checked.
       * @param onCheckedChange called when this menu item is clicked, with the new checked state.
       * @param text text of the menu item.
       * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item. The
       *   shape of this item is determined by the value of [checked]. The shapes provided should be
       *   determined by the number of items in the group or menu as well as the item's position in the
       *   menu. There is a convenience function that can be used to easily determine the shape to be used
       *   at [MenuDefaults.itemShape]
       * @param modifier the [Modifier] to be applied to this menu item.
       * @param leadingIcon optional leading icon to be displayed when the item is unchecked.
       * @param checkedLeadingIcon optional leading icon to be displayed when the item is checked.
       * @param trailingContent optional trailing content to be displayed at the end of the item's text.
       * @param supportingText optional supporting text of the menu item.
       * @param enabled controls the enabled state of this menu item. When `false`, this component will
       *   not respond to user input.
       * @param colors [SelectableMenuItemColors] that will be used to resolve the colors for this menu
       *   item. There are two predefined [SelectableMenuItemColors] at
       *   [MenuDefaults.selectableItemColors] and [MenuDefaults.selectableItemVibrantColors] which you
       *   can use or modify.
  - id: live-androidx-menu-lines-456-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 456
    endLine: 490
    sha256: a7491599f3879fdc6c2bac388588c29a2864150a05901c8d9dfb80fd21990a60
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param horizontalArrangement the horizontal arrangement of the menu item's children.
       * @param contentPadding the padding applied to the content of this menu item.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item.
       *
       * @material3expressive
       */
      @Composable
      public fun CheckableDropdownMenuItem(
          checked: Boolean,
          onCheckedChange: (Boolean) -> Unit,
          text: @Composable () -> Unit,
          shapes: MenuItemShapes,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          checkedLeadingIcon: @Composable (() -> Unit)? = null,
          trailingContent: @Composable (() -> Unit)? = null,
          supportingText: @Composable (() -> Unit)? = null,
          enabled: Boolean = true,
          colors: SelectableMenuItemColors = MenuDefaults.selectableItemColors(),
          horizontalArrangement: Arrangement.Horizontal =
              MenuDefaults.DropdownMenuItemHorizontalArrangement,
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
          interactionSource: MutableInteractionSource? = null,
      ) {
          DropdownMenuItemContent(
              text = text,
              selected = checked,
              onClick = { onCheckedChange(!checked) },
              modifier = modifier.semantics { role = Role.Checkbox },
              supportingText = supportingText,
              leadingIcon = leadingIcon,
              trailingContent = trailingContent,
              selectedLeadingIcon = checkedLeadingIcon,
              enabled = enabled,
  - id: live-androidx-menu-lines-491-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 491
    endLine: 525
    sha256: b42bde7a5e87bbdffd1c25b0c5a6daa300d55ea87b0c646db96566c484f44006
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              colors = colors,
              shapes = shapes,
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
       * A menu item that changes its styling depending on the [checked] state.
       *
       * This composable is suitable for menu items that represent an on/off setting, behaving like a
       * checkbox or switch within the menu.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.GroupedMenuSample
       * @param checked whether this menu item is currently checked
       * @param onCheckedChange called when this menu item is clicked, with the new checked state
       * @param text text of the menu item
       * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item
       * @param modifier the [Modifier] to be applied to this menu item
       * @param leadingIcon optional leading icon to be displayed when the item is unchecked
       * @param checkedLeadingIcon optional leading icon to be displayed when the item is checked
       * @param trailingIcon optional trailing icon to be displayed at the end of the item's text
       * @param supportingText optional supporting text of the menu item
       * @param enabled controls the enabled state of this menu item
  - id: live-androidx-menu-lines-526-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 526
    endLine: 560
    sha256: 9a0de4ce98aa05c761752cd4b4bf63fd8913361fdfe21ab240a6983cbdb7daee
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param colors [MenuItemColors] that will be used to resolve the colors for this menu item
       * @param horizontalArrangement the horizontal arrangement of the menu item's children
       * @param contentPadding the padding applied to the content of this menu item
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item
       *
       * @material3expressive
       */
      @Deprecated("Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
      @JvmName("DropdownMenuItem")
      @Composable
      public fun DropdownMenuItemLegacy(
          checked: Boolean,
          onCheckedChange: (Boolean) -> Unit,
          text: @Composable () -> Unit,
          shapes: MenuItemShapes,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          checkedLeadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          supportingText: @Composable (() -> Unit)? = null,
          enabled: Boolean = true,
          colors: MenuItemColors = MenuDefaults.selectableItemColorsLegacy(),
          horizontalArrangement: Arrangement.Horizontal =
              MenuDefaults.DropdownMenuItemHorizontalArrangement,
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
          interactionSource: MutableInteractionSource? = null,
      ) {
          DropdownMenuItemContent(
              text = text,
              selected = checked,
              onClick = { onCheckedChange(!checked) },
              modifier = modifier.semantics { role = Role.Checkbox },
              supportingText = supportingText,
              leadingIcon = leadingIcon,
  - id: live-androidx-menu-lines-561-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 561
    endLine: 595
    sha256: 6488a234e8352a5d745760b417e462dc08eb3744caa040dae654ddac744bd805
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              trailingContent = trailingIcon,
              selectedLeadingIcon = checkedLeadingIcon,
              enabled = enabled,
              colors = colors,
              shapes = shapes,
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
       * A menu item that changes its styling depending on the [selected] state.
       *
       * This composable is suitable for menu items that represent an on/off setting, behaving like a
       * radio button within the menu.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * Example usage:
       *
       * @sample androidx.compose.material3.samples.ExposedDropdownMenuSample
       * @param selected whether this menu item is currently selected.
       * @param onClick called when this menu item is clicked.
       * @param text text of the menu item.
       * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item. The
       *   shape of this item is determined by the value of [selected]. The shapes provided should be
       *   determined by the number of items in the group or menu as well as the item's position in the
       *   menu. There is a convenience function that can be used to easily determine the shape to be used
  - id: live-androidx-menu-lines-596-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 596
    endLine: 630
    sha256: c861c14129e5859c3ced7cad3646ac9e3ae036fe226ee24816a5b536e29b0253
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   at [MenuDefaults.itemShape]
       * @param modifier the [Modifier] to be applied to this menu item.
       * @param leadingIcon optional leading icon to be displayed when the item is unchecked.
       * @param selectedLeadingIcon optional leading icon to be displayed when the item is selected.
       * @param trailingContent optional trailing content to be displayed at the end of the item's text.
       * @param supportingText optional supporting text of the menu item.
       * @param enabled controls the enabled state of this menu item. When `false`, this component will
       *   not respond to user input.
       * @param colors [SelectableMenuItemColors] that will be used to resolve the colors for this menu
       *   item. There are two predefined [SelectableMenuItemColors] at
       *   [MenuDefaults.selectableItemColors] and [MenuDefaults.selectableItemVibrantColors] which you
       *   can use or modify.
       * @param horizontalArrangement the horizontal arrangement of the menu item's children.
       * @param contentPadding the padding applied to the content of this menu item.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item.
       *
       * @material3expressive
       */
      @Composable
      public fun SelectableDropdownMenuItem(
          selected: Boolean,
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          shapes: MenuItemShapes,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          selectedLeadingIcon: @Composable (() -> Unit)? = null,
          trailingContent: @Composable (() -> Unit)? = null,
          supportingText: @Composable (() -> Unit)? = null,
          enabled: Boolean = true,
          colors: SelectableMenuItemColors = MenuDefaults.selectableItemColors(),
          horizontalArrangement: Arrangement.Horizontal =
              MenuDefaults.DropdownMenuItemHorizontalArrangement,
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
  - id: live-androidx-menu-lines-631-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 631
    endLine: 665
    sha256: f32d0cc3d103d7e201dda1b0ce83c6f36f620c45805775ab3ebe9506a868b98f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          interactionSource: MutableInteractionSource? = null,
      ) {
          DropdownMenuItemContent(
              text = text,
              selected = selected,
              onClick = onClick,
              modifier = modifier.semantics { role = Role.RadioButton },
              supportingText = supportingText,
              leadingIcon = leadingIcon,
              trailingContent = trailingContent,
              selectedLeadingIcon = selectedLeadingIcon,
              enabled = enabled,
              colors = colors,
              shapes = shapes,
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      /**
       * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
       *
       * Menus display a list of choices on a temporary surface. They appear when users interact with a
       * button, action, or other control.
       *
       * A menu item that changes its styling depending on the [selected] state.
       *
       * This composable is suitable for menu items that represent an on/off setting, behaving like a
       * radio button within the menu.
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * Example usage:
  - id: live-androidx-menu-lines-666-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 666
    endLine: 700
    sha256: 7dad6810eba0bd72b95b4e409824e643c0166514831575fa99c66f9e2c185074
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * @sample androidx.compose.material3.samples.ExposedDropdownMenuSample
       * @param selected whether this menu item is currently selected
       * @param onClick called when this menu item is clicked
       * @param text text of the menu item
       * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item
       * @param modifier the [Modifier] to be applied to this menu item
       * @param leadingIcon optional leading icon to be displayed when the item is unchecked
       * @param selectedLeadingIcon optional leading icon to be displayed when the item is selected
       * @param trailingIcon optional trailing icon to be displayed at the end of the item's text
       * @param supportingText optional supporting text of the menu item
       * @param enabled controls the enabled state of this menu item
       * @param colors [MenuItemColors] that will be used to resolve the colors for this menu item
       * @param horizontalArrangement the horizontal arrangement of the menu item's children
       * @param contentPadding the padding applied to the content of this menu item
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item
       *
       * @material3expressive
       */
      @Deprecated("Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
      @JvmName("DropdownMenuItem")
      @Composable
      public fun DropdownMenuItemLegacy(
          selected: Boolean,
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          shapes: MenuItemShapes,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          selectedLeadingIcon: @Composable (() -> Unit)? = null,
          trailingIcon: @Composable (() -> Unit)? = null,
          supportingText: @Composable (() -> Unit)? = null,
          enabled: Boolean = true,
          colors: MenuItemColors = MenuDefaults.selectableItemColorsLegacy(),
  - id: live-androidx-menu-lines-701-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 701
    endLine: 735
    sha256: 0b0221e3df9081b6e6c25f452522a736fca6c2e8fa169fcd4442200f0dd6c1b2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          horizontalArrangement: Arrangement.Horizontal =
              MenuDefaults.DropdownMenuItemHorizontalArrangement,
          contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
          interactionSource: MutableInteractionSource? = null,
      ) {
          DropdownMenuItemContent(
              text = text,
              selected = selected,
              onClick = onClick,
              modifier = modifier.semantics { role = Role.RadioButton },
              supportingText = supportingText,
              leadingIcon = leadingIcon,
              trailingContent = trailingIcon,
              selectedLeadingIcon = selectedLeadingIcon,
              enabled = enabled,
              colors = colors,
              shapes = shapes,
              horizontalArrangement = horizontalArrangement,
              contentPadding = contentPadding,
              interactionSource = interactionSource,
          )
      }

      /**
       * Represents the text and icon colors used in a menu item at different states.
       *
       * @param textColor the text color of this [DropdownMenuItem] when enabled and unselected /
       *   unchecked.
       * @param leadingIconColor the leading icon color of this [DropdownMenuItem] when enabled and
       *   unselected / unchecked.
       * @param trailingIconColor the trailing icon color of this [DropdownMenuItem] when enabled and
       *   unselected / unchecked.
       * @param disabledTextColor the text color of this [DropdownMenuItem] when not enabled
       * @param disabledLeadingIconColor the leading icon color of this [DropdownMenuItem] when not
       *   enabled
  - id: live-androidx-menu-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 71
    endLine: 105
    sha256: 900c63922563f3716413e8bf3faebde4ee8e08c7705cf4abdfb341037fd0126b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.material3.tokens.SegmentedMenuTokens
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.CompositionLocalProvider
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.Stable
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.key
      import androidx.compose.runtime.mutableStateOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.setValue
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.draw.drawBehind
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.Shape
      import androidx.compose.ui.graphics.TransformOrigin
      import androidx.compose.ui.graphics.graphicsLayer
      import androidx.compose.ui.graphics.takeOrElse
      import androidx.compose.ui.platform.LocalInspectionMode
      import androidx.compose.ui.semantics.Role
      import androidx.compose.ui.semantics.role
      import androidx.compose.ui.semantics.semantics
      import androidx.compose.ui.unit.Density
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.DpOffset
      import androidx.compose.ui.unit.IntRect
      import androidx.compose.ui.unit.IntSize
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.unit.dp
      import androidx.compose.ui.window.Popup
      import androidx.compose.ui.window.PopupPositionProvider
      import androidx.compose.ui.window.PopupProperties
      import kotlin.jvm.JvmName
      import kotlin.math.max
      import kotlin.math.min
  - id: live-androidx-menu-lines-736-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 736
    endLine: 770
    sha256: 4d4d65326c5b9338d4b41fd23f832cc4119bddc25bb59f00b27ae6e7528a9b7e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param disabledTrailingIconColor the trailing icon color of this [DropdownMenuItem] when not
       *   enabled
       * @constructor create an instance with arbitrary colors. See [MenuDefaults.itemColors] for the
       *   default colors used in a [DropdownMenuItem].
       */
      @Immutable
      public class MenuItemColors(
          public val textColor: Color,
          public val leadingIconColor: Color,
          public val trailingIconColor: Color,
          public val disabledTextColor: Color,
          public val disabledLeadingIconColor: Color,
          public val disabledTrailingIconColor: Color,
      ) {

          /** The container color of this menu item when enabled. */
          public var containerColor: Color = Color.Transparent
              internal set

          /** The container color of this menu item when not enabled. */
          public var disabledContainerColor: Color = Color.Transparent
              internal set

          /** The container color of this menu item when enabled and selected. */
          @Deprecated("Use SelectableMenuItemColors instead.")
          public val selectedContainerColor: Color
              get() = containerColor

          /** The text color of this menu item when enabled and selected. */
          @Deprecated("Use SelectableMenuItemColors instead.")
          public val selectedTextColor: Color
              get() = textColor

          /** The leading icon color of this menu item when enabled and selected. */
          @Deprecated("Use SelectableMenuItemColors instead.")
  - id: live-androidx-menu-lines-771-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 771
    endLine: 805
    sha256: ced7e93e33d0f0eecd09abcf0b292dc7dd095ef194120feade7f024082b11e4f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          public val selectedLeadingIconColor: Color
              get() = leadingIconColor

          /** The trailing icon color of this menu item when enabled and selected. */
          @Deprecated("Use SelectableMenuItemColors instead.")
          public val selectedTrailingIconColor: Color
              get() = trailingIconColor

          /** The trailing content color of this menu item when enabled and selected. */
          @Deprecated("Use SelectableMenuItemColors instead.")
          public val selectedTrailingContentColor: Color
              get() = trailingIconColor

          // Secondary constructor to initialize all 8 properties
          public constructor(
              textColor: Color,
              leadingIconColor: Color,
              trailingIconColor: Color,
              disabledTextColor: Color,
              disabledLeadingIconColor: Color,
              disabledTrailingIconColor: Color,
              containerColor: Color,
              disabledContainerColor: Color,
          ) : this(
              textColor = textColor,
              leadingIconColor = leadingIconColor,
              trailingIconColor = trailingIconColor,
              disabledTextColor = disabledTextColor,
              disabledLeadingIconColor = disabledLeadingIconColor,
              disabledTrailingIconColor = disabledTrailingIconColor,
          ) {
              this.containerColor = containerColor
              this.disabledContainerColor = disabledContainerColor
          }
  - id: live-androidx-menu-lines-806-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 806
    endLine: 840
    sha256: 249b1d177825661d0c932e1ce3e464c53d28f055aba71bd3a9f1014bb41734cf
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          @Deprecated(
              "MenuItemColors no longer supports selected colors. Use SelectableMenuItemColors instead."
          )
          public constructor(
              textColor: Color = Color.Unspecified,
              leadingIconColor: Color = Color.Unspecified,
              trailingIconColor: Color = Color.Unspecified,
              disabledTextColor: Color = Color.Unspecified,
              disabledLeadingIconColor: Color = Color.Unspecified,
              disabledTrailingIconColor: Color = Color.Unspecified,
              selectedTextColor: Color = Color.Unspecified,
              selectedContainerColor: Color = Color.Unspecified,
              selectedLeadingIconColor: Color = Color.Unspecified,
              selectedTrailingIconColor: Color = Color.Unspecified,
          ) : this(
              textColor = textColor,
              leadingIconColor = leadingIconColor,
              trailingIconColor = trailingIconColor,
              disabledTextColor = disabledTextColor,
              disabledLeadingIconColor = disabledLeadingIconColor,
              disabledTrailingIconColor = disabledTrailingIconColor,
          )

          @Deprecated(
              "MenuItemColors no longer supports selected colors. Use SelectableMenuItemColors instead."
          )
          public constructor(
              textColor: Color,
              leadingIconColor: Color,
              trailingIconColor: Color,
              disabledTextColor: Color,
              disabledLeadingIconColor: Color,
              disabledTrailingIconColor: Color,
              containerColor: Color,
              disabledContainerColor: Color,
  - id: live-androidx-menu-lines-841-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 841
    endLine: 875
    sha256: 3f2d4b5a237ef6cce356a989137853aecddfcd21e8cffa5bcc0667640ca0c80e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              selectedTextColor: Color,
              selectedContainerColor: Color,
              selectedLeadingIconColor: Color,
              selectedTrailingIconColor: Color,
          ) : this(
              textColor = textColor,
              leadingIconColor = leadingIconColor,
              trailingIconColor = trailingIconColor,
              disabledTextColor = disabledTextColor,
              disabledLeadingIconColor = disabledLeadingIconColor,
              disabledTrailingIconColor = disabledTrailingIconColor,
              containerColor = containerColor,
              disabledContainerColor = disabledContainerColor,
          )

          /**
           * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
           * the Color.Unspecified to mean “use the value from the source”
           */
          @JvmName("copy-tNS2XkQ")
          @Deprecated("Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
          public fun copy(
              textColor: Color = this.textColor,
              leadingIconColor: Color = this.leadingIconColor,
              trailingIconColor: Color = this.trailingIconColor,
              disabledTextColor: Color = this.disabledTextColor,
              disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
              disabledTrailingIconColor: Color = this.disabledTrailingIconColor,
          ): MenuItemColors =
              copy(
                  textColor = textColor,
                  leadingIconColor = leadingIconColor,
                  trailingIconColor = trailingIconColor,
                  disabledTextColor = disabledTextColor,
                  disabledLeadingIconColor = disabledLeadingIconColor,
  - id: live-androidx-menu-lines-876-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 876
    endLine: 910
    sha256: c8ded6c5c7846d2e35bb84f3a25ee7a90a7141b2b0772aa78549ee24f1099999
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  disabledTrailingIconColor = disabledTrailingIconColor,
              )

          /**
           * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
           * the Color.Unspecified to mean “use the value from the source”
           */
          @JvmName("copyNew")
          public fun copy(
              textColor: Color = this.textColor,
              containerColor: Color = this.containerColor,
              leadingIconColor: Color = this.leadingIconColor,
              trailingIconColor: Color = this.trailingIconColor,
              disabledTextColor: Color = this.disabledTextColor,
              disabledContainerColor: Color = this.disabledContainerColor,
              disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
              disabledTrailingIconColor: Color = this.disabledTrailingIconColor,
          ): MenuItemColors =
              MenuItemColors(
                  textColor = textColor.takeOrElse { this.textColor },
                  leadingIconColor = leadingIconColor.takeOrElse { this.leadingIconColor },
                  trailingIconColor = trailingIconColor.takeOrElse { this.trailingIconColor },
                  disabledTextColor = disabledTextColor.takeOrElse { this.disabledTextColor },
                  disabledLeadingIconColor =
                      disabledLeadingIconColor.takeOrElse { this.disabledLeadingIconColor },
                  disabledTrailingIconColor =
                      disabledTrailingIconColor.takeOrElse { this.disabledTrailingIconColor },
                  containerColor = containerColor.takeOrElse { this.containerColor },
                  disabledContainerColor =
                      disabledContainerColor.takeOrElse { this.disabledContainerColor },
              )

          /**
           * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
           * the Color.Unspecified to mean “use the value from the source”
  - id: live-androidx-menu-lines-911-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 911
    endLine: 945
    sha256: 3c476fe57a74b47185778644aa8ecf6febc33be5b4a50a6f420bd3e0c0dc2613
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           */
          @JvmName("copySelectable")
          @Deprecated(
              "MenuItemColors no longer supports selected colors. Use SelectableMenuItemColors instead."
          )
          public fun copy(
              textColor: Color = this.textColor,
              containerColor: Color = this.containerColor,
              leadingIconColor: Color = this.leadingIconColor,
              trailingIconColor: Color = this.trailingIconColor,
              disabledTextColor: Color = this.disabledTextColor,
              disabledContainerColor: Color = this.disabledContainerColor,
              disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
              disabledTrailingIconColor: Color = this.disabledTrailingIconColor,
              selectedTextColor: Color = Color.Unspecified,
              selectedContainerColor: Color = Color.Unspecified,
              selectedLeadingIconColor: Color = Color.Unspecified,
              selectedTrailingIconColor: Color = Color.Unspecified,
          ): MenuItemColors =
              copy(
                  textColor = textColor,
                  containerColor = containerColor,
                  leadingIconColor = leadingIconColor,
                  trailingIconColor = trailingIconColor,
                  disabledTextColor = disabledTextColor,
                  disabledContainerColor = disabledContainerColor,
                  disabledLeadingIconColor = disabledLeadingIconColor,
                  disabledTrailingIconColor = disabledTrailingIconColor,
              )

          /**
           * Represents the text color for a menu item, depending on its [enabled] state.
           *
           * @param enabled whether the menu item is enabled
           */
  - id: live-androidx-menu-lines-946-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 946
    endLine: 980
    sha256: 1d9f4bb95c2bf7641f66345de3de6308a9b5e9d710301bc453e9a5100fd0c602
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          @Stable
          internal fun textColor(enabled: Boolean): Color {
              return if (enabled) textColor else disabledTextColor
          }

          /**
           * Represents the leading icon color for a menu item, depending on its [enabled] state.
           *
           * @param enabled whether the menu item is enabled
           */
          @Stable
          internal fun leadingIconColor(enabled: Boolean): Color {
              return if (enabled) leadingIconColor else disabledLeadingIconColor
          }

          /**
           * Represents the trailing icon color for a menu item, depending on its [enabled] state.
           *
           * @param enabled whether the menu item is enabled
           */
          @Stable
          internal fun trailingIconColor(enabled: Boolean): Color {
              return if (enabled) trailingIconColor else disabledTrailingIconColor
          }

          /**
           * Represents the container color for a menu item, depending on its [enabled] state.
           *
           * @param enabled whether the menu item is enabled.
           */
          @Stable
          internal fun containerColor(enabled: Boolean): Color {
              return if (enabled) containerColor else disabledContainerColor
          }
  - id: live-androidx-menu-lines-981-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: c483d3743d6c57198a1f82d242d37b8038d294a2
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 981
    endLine: 1015
    sha256: f1da5a6511e4d37f39a13054b0a98985251d2b7629939d58a0a75ed663db9a83
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is MenuItemColors) return false

              if (textColor != other.textColor) return false
              if (containerColor != other.containerColor) return false
              if (leadingIconColor != other.leadingIconColor) return false
              if (trailingIconColor != other.trailingIconColor) return false
              if (disabledTextColor != other.disabledTextColor) return false
              if (disabledLeadingIconColor != other.disabledLeadingIconColor) return false
              if (disabledTrailingIconColor != other.disabledTrailingIconColor) return false
              if (disabledContainerColor != other.disabledContainerColor) return false

              return true
          }

          override fun hashCode(): Int {
              var result = textColor.hashCode()
              result = 31 * result + containerColor.hashCode()
              result = 31 * result + leadingIconColor.hashCode()
              result = 31 * result + trailingIconColor.hashCode()
              result = 31 * result + disabledTextColor.hashCode()
              result = 31 * result + disabledLeadingIconColor.hashCode()
              result = 31 * result + disabledTrailingIconColor.hashCode()
              result = 31 * result + disabledContainerColor.hashCode()
              return result
          }
      }

      /**
       * Represents the text, icon, and container colors used in a selectable [DropdownMenuItem] at
       * different states.
       *
       * When the item is disabled, disabled colors take priority over selected colors.
       *
compose:
  id: live-androidx-menu
  artifact: androidx.compose.material3:material3
  fqn: androidx.compose.material3.DropdownMenu
  sections:
    - id: live-androidx-menu-lines-1
      title: Material 3 Menu source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1-source
      relatedIds: []
    - id: live-androidx-menu-lines-1016
      title: Material 3 Menu source (lines 1016–1050)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1016-source
      relatedIds: []
    - id: live-androidx-menu-lines-1051
      title: Material 3 Menu source (lines 1051–1083)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1051-source
      relatedIds: []
    - id: live-androidx-menu-lines-106
      title: Material 3 Menu source (lines 106–140)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-106-source
      relatedIds: []
    - id: live-androidx-menu-lines-1084
      title: Material 3 Menu source (lines 1084–1118)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1084-source
      relatedIds: []
    - id: live-androidx-menu-lines-1119
      title: Material 3 Menu source (lines 1119–1153)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1119-source
      relatedIds: []
    - id: live-androidx-menu-lines-1154
      title: Material 3 Menu source (lines 1154–1188)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1154-source
      relatedIds: []
    - id: live-androidx-menu-lines-1189
      title: Material 3 Menu source (lines 1189–1223)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1189-source
      relatedIds: []
    - id: live-androidx-menu-lines-1224
      title: Material 3 Menu source (lines 1224–1258)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1224-source
      relatedIds: []
    - id: live-androidx-menu-lines-1259
      title: Material 3 Menu source (lines 1259–1293)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1259-source
      relatedIds: []
    - id: live-androidx-menu-lines-1294
      title: Material 3 Menu source (lines 1294–1328)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1294-source
      relatedIds: []
    - id: live-androidx-menu-lines-1329
      title: Material 3 Menu source (lines 1329–1363)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1329-source
      relatedIds: []
    - id: live-androidx-menu-lines-1364
      title: Material 3 Menu source (lines 1364–1398)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1364-source
      relatedIds: []
    - id: live-androidx-menu-lines-1399
      title: Material 3 Menu source (lines 1399–1433)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1399-source
      relatedIds: []
    - id: live-androidx-menu-lines-141
      title: Material 3 Menu source (lines 141–175)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-141-source
      relatedIds: []
    - id: live-androidx-menu-lines-1434
      title: Material 3 Menu source (lines 1434–1468)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1434-source
      relatedIds: []
    - id: live-androidx-menu-lines-1469
      title: Material 3 Menu source (lines 1469–1503)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1469-source
      relatedIds: []
    - id: live-androidx-menu-lines-1504
      title: Material 3 Menu source (lines 1504–1538)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1504-source
      relatedIds: []
    - id: live-androidx-menu-lines-1539
      title: Material 3 Menu source (lines 1539–1573)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1539-source
      relatedIds: []
    - id: live-androidx-menu-lines-1574
      title: Material 3 Menu source (lines 1574–1608)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1574-source
      relatedIds: []
    - id: live-androidx-menu-lines-1609
      title: Material 3 Menu source (lines 1609–1643)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1609-source
      relatedIds: []
    - id: live-androidx-menu-lines-1644
      title: Material 3 Menu source (lines 1644–1678)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1644-source
      relatedIds: []
    - id: live-androidx-menu-lines-1679
      title: Material 3 Menu source (lines 1679–1713)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1679-source
      relatedIds: []
    - id: live-androidx-menu-lines-1714
      title: Material 3 Menu source (lines 1714–1748)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1714-source
      relatedIds: []
    - id: live-androidx-menu-lines-1749
      title: Material 3 Menu source (lines 1749–1783)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1749-source
      relatedIds: []
    - id: live-androidx-menu-lines-176
      title: Material 3 Menu source (lines 176–210)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-176-source
      relatedIds: []
    - id: live-androidx-menu-lines-1784
      title: Material 3 Menu source (lines 1784–1818)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1784-source
      relatedIds: []
    - id: live-androidx-menu-lines-1819
      title: Material 3 Menu source (lines 1819–1853)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1819-source
      relatedIds: []
    - id: live-androidx-menu-lines-1854
      title: Material 3 Menu source (lines 1854–1888)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1854-source
      relatedIds: []
    - id: live-androidx-menu-lines-1889
      title: Material 3 Menu source (lines 1889–1923)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1889-source
      relatedIds: []
    - id: live-androidx-menu-lines-1924
      title: Material 3 Menu source (lines 1924–1958)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1924-source
      relatedIds: []
    - id: live-androidx-menu-lines-1959
      title: Material 3 Menu source (lines 1959–1993)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1959-source
      relatedIds: []
    - id: live-androidx-menu-lines-1994
      title: Material 3 Menu source (lines 1994–2028)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1994-source
      relatedIds: []
    - id: live-androidx-menu-lines-2029
      title: Material 3 Menu source (lines 2029–2063)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2029-source
      relatedIds: []
    - id: live-androidx-menu-lines-2064
      title: Material 3 Menu source (lines 2064–2098)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2064-source
      relatedIds: []
    - id: live-androidx-menu-lines-2099
      title: Material 3 Menu source (lines 2099–2133)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2099-source
      relatedIds: []
    - id: live-androidx-menu-lines-211
      title: Material 3 Menu source (lines 211–245)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-211-source
      relatedIds: []
    - id: live-androidx-menu-lines-2134
      title: Material 3 Menu source (lines 2134–2168)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2134-source
      relatedIds: []
    - id: live-androidx-menu-lines-2169
      title: Material 3 Menu source (lines 2169–2203)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2169-source
      relatedIds: []
    - id: live-androidx-menu-lines-2204
      title: Material 3 Menu source (lines 2204–2238)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2204-source
      relatedIds: []
    - id: live-androidx-menu-lines-2239
      title: Material 3 Menu source (lines 2239–2272)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2239-source
      relatedIds: []
    - id: live-androidx-menu-lines-246
      title: Material 3 Menu source (lines 246–280)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-246-source
      relatedIds: []
    - id: live-androidx-menu-lines-281
      title: Material 3 Menu source (lines 281–315)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-281-source
      relatedIds: []
    - id: live-androidx-menu-lines-316
      title: Material 3 Menu source (lines 316–350)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-316-source
      relatedIds: []
    - id: live-androidx-menu-lines-351
      title: Material 3 Menu source (lines 351–385)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-351-source
      relatedIds: []
    - id: live-androidx-menu-lines-36
      title: Material 3 Menu source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-36-source
      relatedIds: []
    - id: live-androidx-menu-lines-386
      title: Material 3 Menu source (lines 386–420)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-386-source
      relatedIds: []
    - id: live-androidx-menu-lines-421
      title: Material 3 Menu source (lines 421–455)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-421-source
      relatedIds: []
    - id: live-androidx-menu-lines-456
      title: Material 3 Menu source (lines 456–490)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-456-source
      relatedIds: []
    - id: live-androidx-menu-lines-491
      title: Material 3 Menu source (lines 491–525)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-491-source
      relatedIds: []
    - id: live-androidx-menu-lines-526
      title: Material 3 Menu source (lines 526–560)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-526-source
      relatedIds: []
    - id: live-androidx-menu-lines-561
      title: Material 3 Menu source (lines 561–595)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-561-source
      relatedIds: []
    - id: live-androidx-menu-lines-596
      title: Material 3 Menu source (lines 596–630)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-596-source
      relatedIds: []
    - id: live-androidx-menu-lines-631
      title: Material 3 Menu source (lines 631–665)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-631-source
      relatedIds: []
    - id: live-androidx-menu-lines-666
      title: Material 3 Menu source (lines 666–700)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-666-source
      relatedIds: []
    - id: live-androidx-menu-lines-701
      title: Material 3 Menu source (lines 701–735)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-701-source
      relatedIds: []
    - id: live-androidx-menu-lines-71
      title: Material 3 Menu source (lines 71–105)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-71-source
      relatedIds: []
    - id: live-androidx-menu-lines-736
      title: Material 3 Menu source (lines 736–770)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-736-source
      relatedIds: []
    - id: live-androidx-menu-lines-771
      title: Material 3 Menu source (lines 771–805)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-771-source
      relatedIds: []
    - id: live-androidx-menu-lines-806
      title: Material 3 Menu source (lines 806–840)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-806-source
      relatedIds: []
    - id: live-androidx-menu-lines-841
      title: Material 3 Menu source (lines 841–875)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-841-source
      relatedIds: []
    - id: live-androidx-menu-lines-876
      title: Material 3 Menu source (lines 876–910)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-876-source
      relatedIds: []
    - id: live-androidx-menu-lines-911
      title: Material 3 Menu source (lines 911–945)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-911-source
      relatedIds: []
    - id: live-androidx-menu-lines-946
      title: Material 3 Menu source (lines 946–980)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-946-source
      relatedIds: []
    - id: live-androidx-menu-lines-981
      title: Material 3 Menu source (lines 981–1015)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-981-source
      relatedIds: []
---

# Material 3 Menu source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt

## Material 3 Menu source (lines 1–35)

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

import androidx.collection.IntList
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.FiniteAnimationSpec
import androidx.compose.animation.core.MutableTransitionState
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.updateTransition
import androidx.compose.animation.expandHorizontally
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkHorizontally
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.clickable
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.Interaction
import androidx.compose.foundation.interaction.MutableInteractionSource

Sources: [live-androidx-menu-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/85adb4710d1b88293d5b912df1c6104e6fe38c41/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1016–1050)

 * @param textColor the text color of this menu item when enabled and unselected
 * @param containerColor the container color of this menu item when enabled and unselected
 * @param leadingIconColor the leading icon color of this menu item when enabled and unselected
 * @param trailingContentColor the trailing content color of this menu item when enabled and
 *   unselected
 * @param disabledTextColor the text color of this menu item when not enabled; takes priority if the
 *   item is both selected and disabled
 * @param disabledContainerColor the container color of this menu item when not enabled; takes
 *   priority if the item is both selected and disabled
 * @param disabledLeadingIconColor the leading icon color of this menu item when not enabled; takes
 *   priority if the item is both selected and disabled
 * @param disabledTrailingContentColor the trailing content color of this menu item when not
 *   enabled; takes priority if the item is both selected and disabled
 * @param selectedTextColor the text color of this menu item when enabled and selected
 * @param selectedContainerColor the container color of this menu item when enabled and selected
 * @param selectedLeadingIconColor the leading icon color of this menu item when enabled and
 *   selected
 * @param selectedTrailingContentColor the trailing content color of this menu item when enabled and
 *   selected
 */
@Immutable
public class SelectableMenuItemColors(
    public val textColor: Color,
    public val containerColor: Color,
    public val leadingIconColor: Color,
    public val trailingContentColor: Color,
    public val disabledTextColor: Color,
    public val disabledContainerColor: Color,
    public val disabledLeadingIconColor: Color,
    public val disabledTrailingContentColor: Color,
    public val selectedTextColor: Color,
    public val selectedContainerColor: Color,
    public val selectedLeadingIconColor: Color,
    public val selectedTrailingContentColor: Color,
) {

Sources: [live-androidx-menu-lines-1016-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1051–1083)

    /**
     * Returns a copy of this [SelectableMenuItemColors], optionally overriding some of the values.
     * This uses [Color.Unspecified] to mean “use the value from the source”.
     *
     * When the item is disabled, disabled colors take priority over selected colors.
     *
     * @param textColor the text color of this menu item when enabled and unselected
     * @param containerColor the container color of this menu item when enabled and unselected
     * @param leadingIconColor the leading icon color of this menu item when enabled and unselected
     * @param trailingContentColor the trailing content color of this menu item when enabled and
     *   unselected
     * @param disabledTextColor the text color of this menu item when not enabled; takes priority if
     *   the item is both selected and disabled
     * @param disabledContainerColor the container color of this menu item when not enabled; takes
     *   priority if the item is both selected and disabled
     * @param disabledLeadingIconColor the leading icon color of this menu item when not enabled;
     *   takes priority if the item is both selected and disabled
     * @param disabledTrailingContentColor the trailing content color of this menu item when not
     *   enabled; takes priority if the item is both selected and disabled
     * @param selectedTextColor the text color of this menu item when enabled and selected
     * @param selectedContainerColor the container color of this menu item when enabled and selected
     * @param selectedLeadingIconColor the leading icon color of this menu item when enabled and
     *   selected
     * @param selectedTrailingContentColor the trailing content color of this menu item when enabled
     *   and selected
     */
    public fun copy(
        textColor: Color = this.textColor,
        containerColor: Color = this.containerColor,
        leadingIconColor: Color = this.leadingIconColor,
        trailingContentColor: Color = this.trailingContentColor,
        disabledTextColor: Color = this.disabledTextColor,
        disabledContainerColor: Color = this.disabledContainerColor,

Sources: [live-androidx-menu-lines-1051-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 106–140)


/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/menu.png)
 *
 * A [DropdownMenu] behaves similarly to a [Popup], and will use the position of the parent layout
 * to position itself on screen. Commonly a [DropdownMenu] will be placed in a [Box] with a sibling
 * that will be used as the 'anchor'. Note that a [DropdownMenu] by itself will not take up any
 * space in a layout, as the menu is displayed in a separate window, on top of other content.
 *
 * The [content] of a [DropdownMenu] will typically be [DropdownMenuItem]s, as well as custom
 * content. Using [DropdownMenuItem]s will result in a menu that matches the Material specification
 * for menus. Also note that the [content] is placed inside a scrollable [Column], so using a
 * [androidx.compose.foundation.lazy.LazyColumn] as the root layout inside [content] is unsupported.
 *
 * [onDismissRequest] will be called when the menu should close - for example when there is a tap
 * outside the menu, or when the back key is pressed.
 *
 * [DropdownMenu] changes its positioning depending on the available space, always trying to be
 * fully visible. Depending on layout direction, first it will try to align its start to the start
 * of its parent, then its end to the end of its parent, and then to the edge of the window.
 * Vertically, it will try to align its top to the bottom of its parent, then its bottom to top of
 * its parent, and then to the edge of the window.
 *
 * An [offset] can be provided to adjust the positioning of the menu for cases when the layout
 * bounds of its parent do not coincide with its visual bounds.
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.MenuSample

Sources: [live-androidx-menu-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1084–1118)

        disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
        disabledTrailingContentColor: Color = this.disabledTrailingContentColor,
        selectedTextColor: Color = this.selectedTextColor,
        selectedContainerColor: Color = this.selectedContainerColor,
        selectedLeadingIconColor: Color = this.selectedLeadingIconColor,
        selectedTrailingContentColor: Color = this.selectedTrailingContentColor,
    ): SelectableMenuItemColors =
        SelectableMenuItemColors(
            textColor = textColor.takeOrElse { this.textColor },
            containerColor = containerColor.takeOrElse { this.containerColor },
            leadingIconColor = leadingIconColor.takeOrElse { this.leadingIconColor },
            trailingContentColor = trailingContentColor.takeOrElse { this.trailingContentColor },
            disabledTextColor = disabledTextColor.takeOrElse { this.disabledTextColor },
            disabledContainerColor =
                disabledContainerColor.takeOrElse { this.disabledContainerColor },
            disabledLeadingIconColor =
                disabledLeadingIconColor.takeOrElse { this.disabledLeadingIconColor },
            disabledTrailingContentColor =
                disabledTrailingContentColor.takeOrElse { this.disabledTrailingContentColor },
            selectedTextColor = selectedTextColor.takeOrElse { this.selectedTextColor },
            selectedContainerColor =
                selectedContainerColor.takeOrElse { this.selectedContainerColor },
            selectedLeadingIconColor =
                selectedLeadingIconColor.takeOrElse { this.selectedLeadingIconColor },
            selectedTrailingContentColor =
                selectedTrailingContentColor.takeOrElse { this.selectedTrailingContentColor },
        )

    /**
     * Represents the text color for a selectable menu item, depending on its [enabled] and
     * [selected] state.
     *
     * @param enabled whether the menu item is enabled
     * @param selected whether the menu item is selected
     */

Sources: [live-androidx-menu-lines-1084-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1119–1153)

    @Stable
    internal fun textColor(enabled: Boolean, selected: Boolean): Color {
        return if (enabled) {
            if (selected) {
                selectedTextColor
            } else {
                textColor
            }
        } else {
            disabledTextColor
        }
    }

    /**
     * Represents the leading icon color for a selectable menu item, depending on its [enabled] and
     * [selected] state.
     *
     * @param enabled whether the menu item is enabled
     * @param selected whether the menu item is selected
     */
    @Stable
    internal fun leadingIconColor(enabled: Boolean, selected: Boolean): Color {
        return if (enabled) {
            if (selected) {
                selectedLeadingIconColor
            } else {
                leadingIconColor
            }
        } else {
            disabledLeadingIconColor
        }
    }

    /**
     * Represents the trailing content color for a selectable menu item, depending on its [enabled]

Sources: [live-androidx-menu-lines-1119-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1154–1188)

     * and [selected] state.
     *
     * @param enabled whether the menu item is enabled
     * @param selected whether the menu item is selected
     */
    @Stable
    internal fun trailingContentColor(enabled: Boolean, selected: Boolean): Color {
        return if (enabled) {
            if (selected) {
                selectedTrailingContentColor
            } else {
                trailingContentColor
            }
        } else {
            disabledTrailingContentColor
        }
    }

    /**
     * Represents the container color for a selectable menu item, depending on its [enabled] and
     * [selected] state.
     *
     * @param enabled whether the menu item is enabled
     * @param selected whether the menu item is selected
     */
    @Stable
    internal fun containerColor(enabled: Boolean, selected: Boolean): Color {
        return if (enabled) {
            if (selected) {
                selectedContainerColor
            } else {
                containerColor
            }
        } else {
            disabledContainerColor

Sources: [live-androidx-menu-lines-1154-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1189–1223)

        }
    }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is SelectableMenuItemColors) return false

        if (textColor != other.textColor) return false
        if (containerColor != other.containerColor) return false
        if (leadingIconColor != other.leadingIconColor) return false
        if (trailingContentColor != other.trailingContentColor) return false
        if (disabledTextColor != other.disabledTextColor) return false
        if (disabledContainerColor != other.disabledContainerColor) return false
        if (disabledLeadingIconColor != other.disabledLeadingIconColor) return false
        if (disabledTrailingContentColor != other.disabledTrailingContentColor) return false
        if (selectedTextColor != other.selectedTextColor) return false
        if (selectedContainerColor != other.selectedContainerColor) return false
        if (selectedLeadingIconColor != other.selectedLeadingIconColor) return false
        if (selectedTrailingContentColor != other.selectedTrailingContentColor) return false

        return true
    }

    override fun hashCode(): Int {
        var result = textColor.hashCode()
        result = 31 * result + containerColor.hashCode()
        result = 31 * result + leadingIconColor.hashCode()
        result = 31 * result + trailingContentColor.hashCode()
        result = 31 * result + disabledTextColor.hashCode()
        result = 31 * result + disabledContainerColor.hashCode()
        result = 31 * result + disabledLeadingIconColor.hashCode()
        result = 31 * result + disabledTrailingContentColor.hashCode()
        result = 31 * result + selectedTextColor.hashCode()
        result = 31 * result + selectedContainerColor.hashCode()
        result = 31 * result + selectedLeadingIconColor.hashCode()

Sources: [live-androidx-menu-lines-1189-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1224–1258)

        result = 31 * result + selectedTrailingContentColor.hashCode()
        return result
    }
}

/**
 * Represents the shapes used for a [DropdownMenuItem] in its various states.
 *
 * @param shape the [Shape] to use when the item is unselected.
 * @param selectedShape the [Shape] to use when the item is selected.
 */
@Immutable
public class MenuItemShapes(public val shape: Shape, public val selectedShape: Shape) {
    /** Returns a copy of this MenuItemShapes, optionally overriding some of the values. */
    public fun copy(
        shape: Shape? = this.shape,
        selectedShape: Shape? = this.selectedShape,
    ): MenuItemShapes =
        MenuItemShapes(
            shape = shape.takeOrElse { this.shape },
            selectedShape = selectedShape.takeOrElse { this.selectedShape },
        )

    internal fun Shape?.takeOrElse(block: () -> Shape): Shape = this ?: block()

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is MenuItemShapes) return false

        return shape == other.shape && selectedShape == other.selectedShape
    }

    override fun hashCode(): Int {
        var result = shape.hashCode()
        result = 31 * result + selectedShape.hashCode()

Sources: [live-androidx-menu-lines-1224-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1259–1293)


        return result
    }
}

/**
 * Represents the shapes used for a [DropdownMenuGroup].
 *
 * @param shape the default [Shape] to use for the group.
 * @param inactiveShape the [Shape] to use when the group has stop being hovered.
 */
@Immutable
public class MenuGroupShapes(public val shape: Shape, public val inactiveShape: Shape) {
    /** Returns a copy of this MenuGroupShapes, optionally overriding some of the values. */
    public fun copy(
        shape: Shape? = this.shape,
        inactiveShape: Shape? = this.inactiveShape,
    ): MenuGroupShapes =
        MenuGroupShapes(
            shape = shape.takeOrElse { this.shape },
            inactiveShape = inactiveShape.takeOrElse { this.inactiveShape },
        )

    internal fun Shape?.takeOrElse(block: () -> Shape): Shape = this ?: block()

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is MenuGroupShapes) return false

        return shape == other.shape && inactiveShape == other.inactiveShape
    }

    override fun hashCode(): Int {
        var result = shape.hashCode()
        result = 31 * result + inactiveShape.hashCode()

Sources: [live-androidx-menu-lines-1259-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1294–1328)


        return result
    }
}

/**
 * Provides context for calculating candidate menu positioning coordinates relative to window
 * bounds.
 */
public interface MenuPositionScope {
    /** The bounds of the anchor relative to window layout bounds. */
    public val anchorBounds: IntRect
    /** The overall size of the hosting window. */
    public val windowSize: IntSize
    /** The calculated dimensions of the menu popup. */
    public val menuSize: IntSize
    /** The current active layout direction (LTR or RTL). */
    public val layoutDirection: LayoutDirection
}

internal class MenuPositionScopeImpl(
    override val anchorBounds: IntRect,
    override val windowSize: IntSize,
    override val menuSize: IntSize,
    override val layoutDirection: LayoutDirection,
) : MenuPositionScope

/**
 * Class that determines the position of a menu relative to its anchor.
 *
 * This allows selecting between standard positioning strategies (such as [Above], [Below], [Start],
 * [End], [Left], [Right]) or providing a [Custom] implementation for complex positioning logic.
 */
@Immutable
public class MenuAnchorPosition

Sources: [live-androidx-menu-lines-1294-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1329–1363)

private constructor(
    internal val xCandidates: MenuPositionScope.() -> IntList,
    internal val yCandidates: MenuPositionScope.() -> IntList,
) {
    public companion object {
        /**
         * Position the menu above its anchor.
         *
         * The menu's bottom edge is aligned with the anchor's top edge by default. If there is
         * insufficient space, alternative positions (such as below the anchor) will be attempted.
         */
        public val Above: MenuAnchorPosition =
            MenuAnchorPosition(
                xCandidates = {
                    MenuPosition.xValuesFromCandidates(
                        listOf(
                            startToAnchorStart,
                            endToAnchorEnd,
                            if (anchorBounds.center.x < windowSize.width / 2) {
                                leftToWindowLeft
                            } else {
                                rightToWindowRight
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.width,
                        layoutDirection,
                    )
                },
                yCandidates = {
                    MenuPosition.yValuesFromCandidates(
                        listOf(
                            bottomToAnchorTop,
                            topToAnchorBottom,

Sources: [live-androidx-menu-lines-1329-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1364–1398)

                            centerToAnchorTop,
                            if (anchorBounds.center.y < windowSize.height / 2) {
                                topToWindowTop
                            } else {
                                bottomToWindowBottom
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.height,
                    )
                },
            )

        /**
         * Position the menu below its anchor.
         *
         * The menu's top edge is aligned with the anchor's bottom edge by default. If there is
         * insufficient space, alternative positions (such as above the anchor) will be attempted.
         */
        public val Below: MenuAnchorPosition =
            MenuAnchorPosition(
                xCandidates = {
                    MenuPosition.xValuesFromCandidates(
                        listOf(
                            startToAnchorStart,
                            endToAnchorEnd,
                            if (anchorBounds.center.x < windowSize.width / 2) {
                                leftToWindowLeft
                            } else {
                                rightToWindowRight
                            },
                        ),
                        anchorBounds,
                        windowSize,

Sources: [live-androidx-menu-lines-1364-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1399–1433)

                        menuSize.width,
                        layoutDirection,
                    )
                },
                yCandidates = {
                    MenuPosition.yValuesFromCandidates(
                        listOf(
                            topToAnchorBottom,
                            bottomToAnchorTop,
                            centerToAnchorTop,
                            if (anchorBounds.center.y < windowSize.height / 2) {
                                topToWindowTop
                            } else {
                                bottomToWindowBottom
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.height,
                    )
                },
            )

        /**
         * Position the menu to the left of its anchor.
         *
         * This strategy positions the menu on the left side regardless of the layout direction.
         */
        public val Left: MenuAnchorPosition =
            MenuAnchorPosition(
                xCandidates = {
                    MenuPosition.xValuesFromCandidates(
                        listOf(
                            endToAnchorStart,
                            startToAnchorEnd,

Sources: [live-androidx-menu-lines-1399-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 141–175)

 *
 * Example usage with a [ScrollState] to control the menu items scroll position:
 *
 * @sample androidx.compose.material3.samples.MenuWithScrollStateSample
 * @param expanded whether the menu is expanded or not
 * @param onDismissRequest called when the user requests to dismiss the menu, such as by tapping
 *   outside the menu's bounds
 * @param modifier [Modifier] to be applied to the menu's content
 * @param offset [DpOffset] from the original position of the menu. The offset respects the
 *   [androidx.compose.ui.unit.LayoutDirection], so the offset's x position will be added in LTR and
 *   subtracted in RTL.
 * @param scrollState a [ScrollState] to used by the menu's content for items vertical scrolling
 * @param properties [PopupProperties] for further customization of this popup's behavior
 * @param shape the shape of the menu
 * @param containerColor the container color of the menu
 * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
 *   overlay is applied on top of the container. A higher tonal elevation value will result in a
 *   darker color in light theme and lighter color in dark theme. See also: [Surface].
 * @param shadowElevation the elevation for the shadow below the menu
 * @param border the border to draw around the container of the menu. Pass `null` for no border.
 * @param content the content of this dropdown menu, typically a [DropdownMenuItem]
 */
@Composable
public expect fun DropdownMenu(
    expanded: Boolean,
    onDismissRequest: () -> Unit,
    modifier: Modifier = Modifier,
    offset: DpOffset = DpOffset(0.dp, 0.dp),
    scrollState: ScrollState = rememberScrollState(),
    properties: PopupProperties = MenuDefaults.DefaultMenuProperties,
    shape: Shape = MenuDefaults.shape,
    containerColor: Color = MenuDefaults.containerColor,
    tonalElevation: Dp = MenuDefaults.TonalElevation,
    shadowElevation: Dp = MenuDefaults.ShadowElevation,
    border: BorderStroke? = null,

Sources: [live-androidx-menu-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1434–1468)

                            if (anchorBounds.center.x < windowSize.width / 2) {
                                leftToWindowLeft
                            } else {
                                rightToWindowRight
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.width,
                        layoutDirection,
                    )
                },
                yCandidates = {
                    MenuPosition.yValuesFromCandidates(
                        listOf(
                            topToAnchorTop,
                            bottomToAnchorBottom,
                            if (anchorBounds.center.y < windowSize.height / 2) {
                                topToWindowTop
                            } else {
                                bottomToWindowBottom
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.height,
                    )
                },
            )

        /**
         * Position the menu to the right of its anchor.
         *
         * This strategy positions the menu on the right side regardless of the layout direction.
         */

Sources: [live-androidx-menu-lines-1434-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1469–1503)

        public val Right: MenuAnchorPosition =
            MenuAnchorPosition(
                xCandidates = {
                    MenuPosition.xValuesFromCandidates(
                        listOf(
                            startToAnchorEnd,
                            endToAnchorStart,
                            if (anchorBounds.center.x < windowSize.width / 2) {
                                leftToWindowLeft
                            } else {
                                rightToWindowRight
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.width,
                        layoutDirection,
                    )
                },
                yCandidates = {
                    MenuPosition.yValuesFromCandidates(
                        listOf(
                            topToAnchorTop,
                            bottomToAnchorBottom,
                            if (anchorBounds.center.y < windowSize.height / 2) {
                                topToWindowTop
                            } else {
                                bottomToWindowBottom
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.height,
                    )
                },

Sources: [live-androidx-menu-lines-1469-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1504–1538)

            )

        /**
         * Position the menu to the start of its anchor.
         *
         * In LTR layouts, this positions the menu on the left side of the anchor. In RTL layouts,
         * this positions the menu on the right side of the anchor.
         */
        public val Start: MenuAnchorPosition =
            MenuAnchorPosition(
                xCandidates = {
                    MenuPosition.xValuesFromCandidates(
                        listOf(
                            endToAnchorStart,
                            startToAnchorEnd,
                            if (anchorBounds.center.x < windowSize.width / 2) {
                                leftToWindowLeft
                            } else {
                                rightToWindowRight
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.width,
                        layoutDirection,
                    )
                },
                yCandidates = {
                    MenuPosition.yValuesFromCandidates(
                        listOf(
                            topToAnchorTop,
                            bottomToAnchorBottom,
                            if (anchorBounds.center.y < windowSize.height / 2) {
                                topToWindowTop
                            } else {

Sources: [live-androidx-menu-lines-1504-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1539–1573)

                                bottomToWindowBottom
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.height,
                    )
                },
            )

        /**
         * Position the menu to the end of its anchor.
         *
         * In LTR layouts, this positions the menu on the right side of the anchor. In RTL layouts,
         * this positions the menu on the left side of the anchor.
         */
        public val End: MenuAnchorPosition =
            MenuAnchorPosition(
                xCandidates = {
                    MenuPosition.xValuesFromCandidates(
                        listOf(
                            startToAnchorEnd,
                            endToAnchorStart,
                            if (anchorBounds.center.x < windowSize.width / 2) {
                                leftToWindowLeft
                            } else {
                                rightToWindowRight
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.width,
                        layoutDirection,
                    )
                },

Sources: [live-androidx-menu-lines-1539-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1574–1608)

                yCandidates = {
                    MenuPosition.yValuesFromCandidates(
                        listOf(
                            topToAnchorTop,
                            bottomToAnchorBottom,
                            if (anchorBounds.center.y < windowSize.height / 2) {
                                topToWindowTop
                            } else {
                                bottomToWindowBottom
                            },
                        ),
                        anchorBounds,
                        windowSize,
                        menuSize.height,
                    )
                },
            )

        /**
         * Create a custom positioning strategy by providing lambda functions for calculating
         * candidate positions for the x and y axes. Note that candidate positioning coordinates are
         * calculated relative to the window bounds.
         *
         * @param xCandidates Lambda that determines the list of candidate x coordinates for the
         *   menu relative to the window bounds.
         * @param yCandidates Lambda that determines the list of candidate y coordinates for the
         *   menu relative to the window bounds.
         */
        public fun Custom(
            xCandidates: MenuPositionScope.() -> IntList,
            yCandidates: MenuPositionScope.() -> IntList,
        ): MenuAnchorPosition = MenuAnchorPosition(xCandidates, yCandidates)
    }
}


Sources: [live-androidx-menu-lines-1574-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1609–1643)

/**
 * [PopupPositionProvider] that communicates the [TransformOrigin] to dropdown menu's
 * implementation.
 */
public interface DropdownMenuPopupPositionProvider : PopupPositionProvider {
    /**
     * The calculated [TransformOrigin] of the dropdown menu popup relative to its anchor.
     *
     * This origin is used to animate (e.g. scale) the menu from the correct point relative to where
     * the menu is positioned.
     */
    public val transformOrigin: TransformOrigin
}

/**
 * The implementation of the popup. This allows desktop versions to listen to key events and
 * communicate it to their popup.
 */
@Composable
internal expect fun DropdownMenuPopupImpl(
    onDismissRequest: () -> Unit,
    popupPositionProvider: DropdownMenuPopupPositionProvider,
    properties: PopupProperties,
    content: @Composable () -> Unit,
)

@Composable
internal fun DropdownMenuContent(
    modifier: Modifier,
    expandedState: MutableTransitionState<Boolean>,
    transformOrigin: () -> TransformOrigin,
    scrollState: ScrollState,
    shape: Shape,
    containerColor: Color,
    tonalElevation: Dp,

Sources: [live-androidx-menu-lines-1609-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1644–1678)

    shadowElevation: Dp,
    border: BorderStroke?,
    content: @Composable ColumnScope.() -> Unit,
) {
    // Menu open/close animation.
    @Suppress("DEPRECATION") val transition = updateTransition(expandedState, "DropDownMenu")
    // TODO Load the motionScheme tokens from the component tokens file
    val scaleAnimationSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
    val alphaAnimationSpec = MotionSchemeKeyTokens.FastEffects.value<Float>()
    val scale by
        transition.animateFloat(transitionSpec = { scaleAnimationSpec }) { expanded ->
            if (expanded) ExpandedScaleTarget else ClosedScaleTarget
        }

    val alpha by
        transition.animateFloat(transitionSpec = { alphaAnimationSpec }) { expanded ->
            if (expanded) ExpandedAlphaTarget else ClosedAlphaTarget
        }

    val isInspecting = LocalInspectionMode.current
    Surface(
        modifier =
            Modifier.graphicsLayer {
                scaleX =
                    if (!isInspecting) scale
                    else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                scaleY =
                    if (!isInspecting) scale
                    else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                this.alpha =
                    if (!isInspecting) alpha
                    else if (expandedState.targetState) ExpandedAlphaTarget else ClosedAlphaTarget
                this.transformOrigin = transformOrigin()
            },
        shape = shape,

Sources: [live-androidx-menu-lines-1644-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1679–1713)

        color = containerColor,
        tonalElevation = tonalElevation,
        shadowElevation = shadowElevation,
        border = border,
    ) {
        Column(
            modifier =
                modifier
                    .padding(vertical = DropdownMenuVerticalPadding)
                    .width(IntrinsicSize.Max)
                    .verticalScroll(scrollState),
            content = content,
        )
    }
}

@Composable
internal fun DropdownMenuPopupContent(
    modifier: Modifier,
    expandedState: MutableTransitionState<Boolean>,
    transformOrigin: () -> TransformOrigin,
    content: @Composable ColumnScope.() -> Unit,
) {
    // Menu open/close animation.
    @Suppress("DEPRECATION") val transition = updateTransition(expandedState, "DropDownMenu")
    // TODO Load the motionScheme tokens from the component tokens file
    val scaleAnimationSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
    val alphaAnimationSpec = MotionSchemeKeyTokens.FastEffects.value<Float>()
    val scale by
        transition.animateFloat(transitionSpec = { scaleAnimationSpec }) { expanded ->
            if (expanded) ExpandedScaleTarget else ClosedScaleTarget
        }
    val alpha by
        transition.animateFloat(transitionSpec = { alphaAnimationSpec }) { expanded ->
            if (expanded) ExpandedAlphaTarget else ClosedAlphaTarget

Sources: [live-androidx-menu-lines-1679-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1714–1748)

        }
    val isInspecting = LocalInspectionMode.current
    Column(
        modifier =
            modifier.width(IntrinsicSize.Max).graphicsLayer {
                scaleX =
                    if (!isInspecting) scale
                    else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                scaleY =
                    if (!isInspecting) scale
                    else if (expandedState.targetState) ExpandedScaleTarget else ClosedScaleTarget
                this.alpha =
                    if (!isInspecting) alpha
                    else if (expandedState.targetState) ExpandedAlphaTarget else ClosedAlphaTarget
                this.transformOrigin = transformOrigin()
            },
        content = content,
    )
}

@Composable
internal fun DropdownMenuItemContent(
    selected: Boolean?,
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    modifier: Modifier,
    supportingText: @Composable (() -> Unit)?,
    leadingIcon: @Composable (() -> Unit)?,
    selectedLeadingIcon: @Composable (() -> Unit)?,
    trailingContent: @Composable (() -> Unit)?,
    enabled: Boolean,
    colors: MenuItemColors,
    shapes: MenuItemShapes,
    horizontalArrangement: Arrangement.Horizontal,
    contentPadding: PaddingValues,

Sources: [live-androidx-menu-lines-1714-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1749–1783)

    interactionSource: MutableInteractionSource?,
) {
    DropdownMenuItemContent(
        selected = selected,
        onClick = onClick,
        text = text,
        modifier = modifier,
        supportingText = supportingText,
        leadingIcon = leadingIcon,
        selectedLeadingIcon = selectedLeadingIcon,
        trailingContent = trailingContent,
        enabled = enabled,
        containerColor = colors.containerColor(enabled),
        leadingIconColor = colors.leadingIconColor(enabled),
        textColor = colors.textColor(enabled),
        trailingContentColor = colors.trailingIconColor(enabled),
        shapes = shapes,
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

@Composable
internal fun DropdownMenuItemContent(
    selected: Boolean,
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    modifier: Modifier,
    supportingText: @Composable (() -> Unit)?,
    leadingIcon: @Composable (() -> Unit)?,
    selectedLeadingIcon: @Composable (() -> Unit)?,
    trailingContent: @Composable (() -> Unit)?,
    enabled: Boolean,
    colors: SelectableMenuItemColors,

Sources: [live-androidx-menu-lines-1749-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 176–210)

    content: @Composable ColumnScope.() -> Unit,
)

/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * A [Popup] that provides the foundation for building a custom menu.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * This composable provides the [Popup] and layout behavior for a menu. This is useful for building
 * custom menus that require different content arrangements or styling than the default
 * [DropdownMenu].
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.GroupedMenuSample
 *
 * Example usage of cascading menus:
 *
 * @sample androidx.compose.material3.samples.MenuWithCascadingMenusSample
 * @param expanded whether the menu is expanded or not.
 * @param onDismissRequest called when the user requests to dismiss the menu, such as by tapping
 *   outside the menu's bounds.
 * @param modifier [Modifier] to be applied to the menu's content.
 * @param popupPositionProvider [DropdownMenuPopupPositionProvider] to be used to position the menu.
 * @param properties [PopupProperties] for further customization of this popup's behavior.
 * @param content the content of this dropdown menu.
 *
 * @material3expressive
 */
@Composable
public fun DropdownMenuPopup(
    expanded: Boolean,

Sources: [live-androidx-menu-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1784–1818)

    shapes: MenuItemShapes,
    horizontalArrangement: Arrangement.Horizontal,
    contentPadding: PaddingValues,
    interactionSource: MutableInteractionSource?,
) {
    DropdownMenuItemContent(
        selected = selected,
        onClick = onClick,
        text = text,
        modifier = modifier,
        supportingText = supportingText,
        leadingIcon = leadingIcon,
        selectedLeadingIcon = selectedLeadingIcon,
        trailingContent = trailingContent,
        enabled = enabled,
        containerColor = colors.containerColor(enabled, selected),
        leadingIconColor = colors.leadingIconColor(enabled, selected),
        textColor = colors.textColor(enabled, selected),
        trailingContentColor = colors.trailingContentColor(enabled, selected),
        shapes = shapes,
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

@Composable
private fun DropdownMenuItemContent(
    selected: Boolean?,
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    modifier: Modifier,
    supportingText: @Composable (() -> Unit)?,
    leadingIcon: @Composable (() -> Unit)?,
    selectedLeadingIcon: @Composable (() -> Unit)?,

Sources: [live-androidx-menu-lines-1784-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1819–1853)

    trailingContent: @Composable (() -> Unit)?,
    enabled: Boolean,
    containerColor: Color,
    leadingIconColor: Color,
    textColor: Color,
    trailingContentColor: Color,
    shapes: MenuItemShapes,
    horizontalArrangement: Arrangement.Horizontal,
    contentPadding: PaddingValues,
    interactionSource: MutableInteractionSource?,
) {
    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    val isSelected = selected == true

    // TODO Load the motionScheme tokens from the component tokens file
    val expandAndShrinkSpec = MotionSchemeKeyTokens.FastSpatial.value<IntSize>()
    val fadeInAndOutSpec = MotionSchemeKeyTokens.FastEffects.value<Float>()
    val morphSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
    val colorAnimationSpec = MotionSchemeKeyTokens.FastEffects.value<Color>()

    val animatedContainerColorState =
        animateColorAsState(targetValue = containerColor, animationSpec = colorAnimationSpec)
    val itemShape = shapeByInteraction(shapes, isSelected, morphSpec)

    val hasLeadingIcon = leadingIcon != null || selectedLeadingIcon != null
    val hasTrailingContent = trailingContent != null

    val horizontalArrangement =
        if (horizontalArrangement is MenuArrangement) {
            MenuDefaults.itemHorizontalArrangement(
                hasLeadingIcon = hasLeadingIcon,
                hasTrailingIcon = hasTrailingContent,
            )
        } else {

Sources: [live-androidx-menu-lines-1819-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1854–1888)

            horizontalArrangement
        }

    val absoluteElevation = LocalAbsoluteTonalElevation.current
    val tonalElevationEnabled = LocalTonalElevationEnabled.current
    val colorScheme = MaterialTheme.colorScheme

    val surfaceModifier =
        modifier
            .fillMaxWidth()
            .padding(
                if (supportingText != null) {
                    DropdownMenuSelectableItemWithSupportTexPadding
                } else {
                    DropdownMenuSelectableItemPadding
                }
            )
    val content: @Composable () -> Unit = {
        // TODO replace with token
        ProvideTextStyle(MaterialTheme.typography.labelLarge) {
            Row(
                modifier =
                    Modifier
                        // Read in the draw phase, so the selection color transition doesn't
                        // recompose this item. Surface clips the rect to itemShape.
                        .drawBehind {
                            val rawColor = animatedContainerColorState.value
                            if (rawColor != Color.Unspecified) {
                                val color =
                                    if (rawColor == colorScheme.surface && tonalElevationEnabled) {
                                        colorScheme.surfaceColorAtElevation(absoluteElevation)
                                    } else {
                                        rawColor
                                    }
                                drawRect(color = color)

Sources: [live-androidx-menu-lines-1854-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1889–1923)

                            }
                        }
                        .sizeIn(
                            minWidth = DropdownMenuItemDefaultMinWidth,
                            maxWidth = DropdownMenuItemDefaultMaxWidth,
                            minHeight = SegmentedMenuTokens.Item,
                        )
                        .padding(contentPadding),
                horizontalArrangement = horizontalArrangement,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (hasLeadingIcon) {
                    CompositionLocalProvider(LocalContentColor provides leadingIconColor) {
                        Box(contentAlignment = Alignment.Center) {
                            if (selectedLeadingIcon != null) {
                                if (leadingIcon == null) {
                                    androidx.compose.animation.AnimatedVisibility(
                                        visible = isSelected,
                                        enter =
                                            expandHorizontally(
                                                animationSpec = expandAndShrinkSpec
                                            ) + fadeIn(animationSpec = fadeInAndOutSpec),
                                        exit =
                                            shrinkHorizontally(
                                                animationSpec = expandAndShrinkSpec
                                            ) + fadeOut(animationSpec = fadeInAndOutSpec),
                                    ) {
                                        WrappedLeadingIcon { selectedLeadingIcon() }
                                    }
                                } else if (isSelected) {
                                    WrappedLeadingIcon { selectedLeadingIcon() }
                                } else {
                                    WrappedLeadingIcon { leadingIcon() }
                                }
                            } else {

Sources: [live-androidx-menu-lines-1889-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1924–1958)

                                WrappedLeadingIcon { leadingIcon!!.invoke() }
                            }
                        }
                    }
                }

                CompositionLocalProvider(LocalContentColor provides textColor) {
                    // Weighted so that the text is measured after the leading icon and trailing
                    // content, and is constrained to the space they leave. `fill = false` keeps the
                    // text at its natural width when it fits, so custom [horizontalArrangement]s
                    // still have free space to distribute.
                    Box(
                        modifier = Modifier.weight(1f, fill = false),
                        contentAlignment = Alignment.CenterStart,
                    ) {
                        if (supportingText != null) {
                            LabelWithSupportingText(
                                supportingText = supportingText,
                                modifier = Modifier,
                                content = text,
                            )
                        } else {
                            text()
                        }
                    }
                }

                if (hasTrailingContent) {
                    CompositionLocalProvider(LocalContentColor provides trailingContentColor) {
                        Box(
                            modifier =
                                Modifier.defaultMinSize(
                                    minWidth = SegmentedMenuTokens.ItemTrailingIconSize
                                ),
                            contentAlignment = Alignment.Center,

Sources: [live-androidx-menu-lines-1924-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1959–1993)

                        ) {
                            trailingContent()
                        }
                    }
                }
            }
        }
    }

    if (selected != null) {
        Surface(
            selected = selected,
            onClick = onClick,
            modifier = surfaceModifier,
            enabled = enabled,
            shape = itemShape,
            color = Color.Transparent,
            contentColor = contentColorFor(containerColor),
            interactionSource = interactionSource,
            content = content,
        )
    } else {
        Surface(
            onClick = onClick,
            modifier = surfaceModifier,
            enabled = enabled,
            shape = itemShape,
            color = Color.Transparent,
            contentColor = contentColorFor(containerColor),
            interactionSource = interactionSource,
            content = content,
        )
    }
}


Sources: [live-androidx-menu-lines-1959-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1994–2028)

internal val MenuItemShapes.hasRoundedCornerShapes: Boolean
    get() = shape is RoundedCornerShape && selectedShape is RoundedCornerShape

internal val MenuGroupShapes.hasRoundedCornerShapes: Boolean
    get() = shape is RoundedCornerShape && inactiveShape is RoundedCornerShape

internal val MenuItemShapes.hasCornerBasedShapes: Boolean
    get() = shape is CornerBasedShape && selectedShape is CornerBasedShape

internal val MenuGroupShapes.hasCornerBasedShapes: Boolean
    get() = shape is CornerBasedShape && inactiveShape is CornerBasedShape

@Composable
internal fun DropdownMenuItemContent(
    text: @Composable () -> Unit,
    onClick: () -> Unit,
    modifier: Modifier,
    leadingIcon: @Composable (() -> Unit)?,
    trailingIcon: @Composable (() -> Unit)?,
    enabled: Boolean,
    colors: MenuItemColors,
    contentPadding: PaddingValues,
    interactionSource: MutableInteractionSource?,
) {
    Row(
        modifier =
            modifier
                .clickable(
                    enabled = enabled,
                    onClick = onClick,
                    interactionSource = interactionSource,
                    indication = ripple(true),
                )
                .fillMaxWidth()
                // Preferred min and max width used during the intrinsic measurement.

Sources: [live-androidx-menu-lines-1994-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2029–2063)

                .sizeIn(
                    minWidth = DropdownMenuItemDefaultMinWidth,
                    maxWidth = DropdownMenuItemDefaultMaxWidth,
                    minHeight = MenuListItemContainerHeight,
                )
                .padding(contentPadding),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        // TODO(b/271818892): Align menu list item style with general list item style.
        ProvideTextStyle(MaterialTheme.typography.labelLarge) {
            if (leadingIcon != null) {
                CompositionLocalProvider(
                    LocalContentColor provides colors.leadingIconColor(enabled)
                ) {
                    Box(Modifier.defaultMinSize(minWidth = ListTokens.ItemLeadingIconSize)) {
                        leadingIcon()
                    }
                }
            }
            CompositionLocalProvider(LocalContentColor provides colors.textColor(enabled)) {
                Box(
                    Modifier.weight(1f)
                        .padding(
                            start =
                                if (leadingIcon != null) {
                                    DropdownMenuItemHorizontalPadding
                                } else {
                                    0.dp
                                },
                            end =
                                if (trailingIcon != null) {
                                    DropdownMenuItemHorizontalPadding
                                } else {
                                    0.dp
                                },

Sources: [live-androidx-menu-lines-2029-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2064–2098)

                        )
                ) {
                    text()
                }
            }
            if (trailingIcon != null) {
                CompositionLocalProvider(
                    LocalContentColor provides colors.trailingIconColor(enabled)
                ) {
                    Box(Modifier.defaultMinSize(minWidth = ListTokens.ItemTrailingIconSize)) {
                        trailingIcon()
                    }
                }
            }
        }
    }
}

internal fun calculateTransformOrigin(anchorBounds: IntRect, menuBounds: IntRect): TransformOrigin {
    val pivotX =
        when {
            menuBounds.left >= anchorBounds.right -> 0f
            menuBounds.right <= anchorBounds.left -> 1f
            menuBounds.width == 0 -> 0f
            else -> {
                val intersectionCenter =
                    (max(anchorBounds.left, menuBounds.left) +
                        min(anchorBounds.right, menuBounds.right)) / 2
                (intersectionCenter - menuBounds.left).toFloat() / menuBounds.width
            }
        }
    val pivotY =
        when {
            menuBounds.top >= anchorBounds.bottom -> 0f
            menuBounds.bottom <= anchorBounds.top -> 1f

Sources: [live-androidx-menu-lines-2064-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2099–2133)

            menuBounds.height == 0 -> 0f
            else -> {
                val intersectionCenter =
                    (max(anchorBounds.top, menuBounds.top) +
                        min(anchorBounds.bottom, menuBounds.bottom)) / 2
                (intersectionCenter - menuBounds.top).toFloat() / menuBounds.height
            }
        }
    return TransformOrigin(pivotX, pivotY)
}

/**
 * [Column] of a label and its supporting text. Used in a [DropdownMenuItem]'s text parameter when a
 * supporting text is desired.
 *
 * @param supportingText the supporting text of the label.
 * @param content the content of the label.
 */
@Composable
private fun LabelWithSupportingText(
    supportingText: @Composable () -> Unit,
    modifier: Modifier,
    content: @Composable () -> Unit,
) {
    // TODO replace the typography with token when available
    Column(modifier = modifier) {
        ProvideTextStyle(MaterialTheme.typography.labelLarge, content = content)
        ProvideTextStyle(MaterialTheme.typography.bodyMedium, content = supportingText)
    }
}

@Composable
private fun shapeByInteraction(
    shapes: MenuItemShapes,
    selected: Boolean,

Sources: [live-androidx-menu-lines-2099-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 211–245)

    onDismissRequest: () -> Unit,
    modifier: Modifier = Modifier,
    popupPositionProvider: DropdownMenuPopupPositionProvider =
        MenuDefaults.rememberDropdownMenuPopupPositionProvider(MenuAnchorPosition.Below),
    properties: PopupProperties = MenuDefaults.DefaultMenuProperties,
    content: @Composable ColumnScope.() -> Unit,
) {
    val expandedState = remember { MutableTransitionState(false) }
    expandedState.targetState = expanded
    if (expandedState.currentState || expandedState.targetState) {
        DropdownMenuPopupImpl(
            onDismissRequest = onDismissRequest,
            popupPositionProvider = popupPositionProvider,
            properties = properties,
            content = {
                DropdownMenuPopupContent(
                    modifier = modifier,
                    expandedState = expandedState,
                    transformOrigin = { popupPositionProvider.transformOrigin },
                    content = content,
                )
            },
        )
    }
}

/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * A composable for creating a visually distinct group within a [DropdownMenuPopup].
 *
 * This component adds additional styling to [content]. It's used to group related menu items.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)

Sources: [live-androidx-menu-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2134–2168)

    animationSpec: FiniteAnimationSpec<Float>,
): Shape {
    val shape =
        if (selected) {
            shapes.selectedShape
        } else {
            shapes.shape
        }

    if (shapes.hasRoundedCornerShapes)
        return key(shapes.shape, shapes.selectedShape) {
            rememberAnimatedShape(shape as RoundedCornerShape, animationSpec)
        }
    else if (shapes.hasCornerBasedShapes)
        return key(shapes.shape, shapes.selectedShape) {
            rememberAnimatedShape(shape as CornerBasedShape, animationSpec)
        }

    return shape
}

@Composable
private fun shapeByInteraction(
    shapes: MenuGroupShapes,
    hasBeenHovered: Boolean,
    hovered: Boolean,
    animationSpec: FiniteAnimationSpec<Float>,
): Shape {
    val shape =
        if (hasBeenHovered && !hovered) {
            shapes.inactiveShape
        } else {
            shapes.shape
        }


Sources: [live-androidx-menu-lines-2134-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2169–2203)

    if (shapes.hasRoundedCornerShapes)
        return key(shapes.shape, shapes.inactiveShape) {
            rememberAnimatedShape(shape as RoundedCornerShape, animationSpec)
        }
    else if (shapes.hasCornerBasedShapes)
        return key(shapes.shape, shapes.inactiveShape) {
            rememberAnimatedShape(shape as CornerBasedShape, animationSpec)
        }

    return shape
}

@Composable
private fun WrappedLeadingIcon(content: @Composable BoxScope.() -> Unit) {
    Box(
        modifier = Modifier.defaultMinSize(minWidth = SegmentedMenuTokens.ItemLeadingIconSize),
        content = content,
    )
}

// Size defaults.
internal val MenuVerticalMargin
    get() = 48.dp

internal class MenuArrangement(
    val leadingSpacing: Dp,
    val trailingSpacing: Dp,
    val hasLeadingIcon: Boolean = true,
    val hasTrailingIcon: Boolean = true,
) : Arrangement.Horizontal {
    override val spacing = (leadingSpacing + trailingSpacing) / 2

    constructor(spacing: Dp) : this(spacing, spacing)

    constructor(

Sources: [live-androidx-menu-lines-2169-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2204–2238)

        spacing: Dp,
        hasLeadingIcon: Boolean,
        hasTrailingIcon: Boolean,
    ) : this(spacing, spacing, hasLeadingIcon, hasTrailingIcon)

    override fun Density.arrange(
        totalSize: Int,
        sizes: IntArray,
        layoutDirection: LayoutDirection,
        outPositions: IntArray,
    ) {
        if (sizes.isEmpty()) return
        val spacing1Px = leadingSpacing.roundToPx()

        sizes.forEachIndexed { index, size ->
            val currentX =
                when {
                    index == 0 -> 0
                    index == 1 && hasLeadingIcon -> sizes[0] + spacing1Px
                    index == 1 && !hasLeadingIcon && hasTrailingIcon -> totalSize - size
                    index == 2 -> totalSize - size
                    else -> 0
                }

            outPositions[index] =
                if (layoutDirection == LayoutDirection.Ltr) {
                    currentX
                } else {
                    totalSize - currentX - size
                }
        }
    }
}

internal val MenuHorizontalMargin

Sources: [live-androidx-menu-lines-2204-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2239–2272)

    get() = 8.dp
private val MenuListItemContainerHeight
    get() = 48.dp
internal val DropdownMenuItemHorizontalPadding
    get() = 12.dp
internal val DropdownMenuGroupVerticalPadding
    get() = 2.dp

private val DropdownMenuSelectableItemPadding = PaddingValues(horizontal = 4.dp)
private val DropdownMenuSelectableItemWithSupportTexPadding =
    PaddingValues(horizontal = 4.dp, vertical = 2.dp)
private val DropdownMenuIconTextPadding =
    if (shouldUsePrecisionPointerComponentSizing.value) 12.dp else 8.dp
internal val DropdownMenuVerticalPadding
    get() = 8.dp
internal val DropdownMenuItemDefaultMinWidth
    get() = 112.dp
internal val DropdownMenuItemDefaultMaxWidth
    get() = 280.dp

internal val DropdownMenuGroupDefaultMinHeight
    get() = 32.dp

private const val LeadingIconLayoutId = "leadingIcon"
private const val TextLayoutId = "text"
private const val TrailingIconLayoutId = "trailingIcon"
private const val GhostLeadingIconLayoutId = "ghostLeadingIcon"

// Menu open/close animation.
internal const val ExpandedScaleTarget = 1f
internal const val ClosedScaleTarget = 0.8f
internal const val ExpandedAlphaTarget = 1f
internal const val ClosedAlphaTarget = 0f


Sources: [live-androidx-menu-lines-2239-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 246–280)

 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.GroupedMenuSample
 *
 * Example usage of cascading menus:
 *
 * @sample androidx.compose.material3.samples.MenuWithCascadingMenusSample
 * @param shapes the [MenuGroupShapes] of the menu group. The shapes provided should be determined
 *   by the number of groups in the menu as well as the group's position in the menu. There is a
 *   convenience function that can be used to easily determine the shape to be used at
 *   [MenuDefaults.groupShape]
 * @param modifier [Modifier] to be applied to this menu group.
 * @param containerColor the container color of the menu group. There are two predefined container
 *   colors at [MenuDefaults.groupStandardContainerColor] and
 *   [MenuDefaults.groupVibrantContainerColor] which you can use.
 * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
 *   overlay is applied on top of the container. A higher tonal elevation value will result in a
 *   darker color in light theme and lighter color in dark theme. See also: [Surface].
 * @param shadowElevation the elevation for the shadow below the menu group.
 * @param border the border to draw around the container of the menu group.
 * @param contentPadding the padding applied to the content of this menu group.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu group. This is currently only used for hover
 *   interactions.
 * @param content the content of this menu group, typically [DropdownMenuItem]s.
 *
 * @material3expressive
 */
@Composable
public fun DropdownMenuGroup(
    shapes: MenuGroupShapes,
    modifier: Modifier = Modifier,
    containerColor: Color = MenuDefaults.groupStandardContainerColor,
    tonalElevation: Dp = MenuDefaults.TonalElevation,

Sources: [live-androidx-menu-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 281–315)

    shadowElevation: Dp = MenuDefaults.ShadowElevation,
    border: BorderStroke? = null,
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuGroupContentPadding,
    interactionSource: MutableInteractionSource? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    @Suppress("NAME_SHADOWING")
    val interactionSource = interactionSource ?: remember { MutableInteractionSource() }
    val hovered by interactionSource.collectIsHoveredAsState()
    var hasBeenHovered by remember { mutableStateOf(false) }
    if (hovered) {
        hasBeenHovered = true
    }

    val morphSpec = MotionSchemeKeyTokens.FastSpatial.value<Float>()
    val groupShape = shapeByInteraction(shapes, hasBeenHovered, hovered, morphSpec)

    Surface(
        modifier = Modifier.hoverable(interactionSource = interactionSource),
        shape = groupShape,
        color = containerColor,
        tonalElevation = tonalElevation,
        shadowElevation = shadowElevation,
        border = border,
    ) {
        Column(modifier = modifier.padding(contentPadding), content = content)
    }
}

/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *

Sources: [live-androidx-menu-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 316–350)

 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/menu.png)
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.MenuSample
 * @param text text of the menu item
 * @param onClick called when this menu item is clicked
 * @param modifier the [Modifier] to be applied to this menu item
 * @param leadingIcon optional leading icon to be displayed at the beginning of the item's text
 * @param trailingIcon optional trailing icon to be displayed at the end of the item's text. This
 *   trailing icon slot can also accept [Text] to indicate a keyboard shortcut.
 * @param enabled controls the enabled state of this menu item. When `false`, this component will
 *   not respond to user input, and it will appear visually disabled and disabled to accessibility
 *   services.
 * @param colors [MenuItemColors] that will be used to resolve the colors used for this menu item in
 *   different states. See [MenuDefaults.itemColors].
 * @param contentPadding the padding applied to the content of this menu item
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item. You can use this to change the menu item's
 *   appearance or preview the menu item in different states. Note that if `null` is provided,
 *   interactions will still happen internally.
 */
@Composable
public expect fun DropdownMenuItem(
    text: @Composable () -> Unit,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    enabled: Boolean = true,
    colors: MenuItemColors = MenuDefaults.itemColors(),
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuItemContentPadding,
    interactionSource: MutableInteractionSource? = null,
)

Sources: [live-androidx-menu-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 351–385)


/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.GroupedMenuSample
 * @param onClick called when this menu item is clicked
 * @param text text of the menu item.
 * @param shape [Shape] of this menu item. The shapes provided should be determined by the number of
 *   items in the group or menu as well as the item's position in the menu. Please use
 *   [MenuDefaults.leadingItemShape] for the first item in a list, [MenuDefaults.middleItemShape]
 *   for the middle items in a list, and [MenuDefaults.trailingItemShape] for the last item in a
 *   list.
 * @param modifier the [Modifier] to be applied to this menu item.
 * @param leadingIcon optional leading icon to be displayed when the item is unchecked.
 * @param trailingContent optional trailing content to be displayed at the end of the item's text.
 * @param supportingText optional supporting text of the menu item.
 * @param enabled controls the enabled state of this menu item. When `false`, this component will
 *   not respond to user input.
 * @param colors [MenuItemColors] that will be used to resolve the colors for this menu item. Please
 *   see [MenuDefaults.itemColors].
 * @param horizontalArrangement the horizontal arrangement of the menu item's children.
 * @param contentPadding the padding applied to the content of this menu item.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item.
 *
 * @material3expressive
 */

Sources: [live-androidx-menu-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 36–70)

import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.sizeIn
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CornerBasedShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.internal.MenuPosition
import androidx.compose.material3.internal.MenuPosition.bottomToAnchorBottom
import androidx.compose.material3.internal.MenuPosition.bottomToAnchorTop
import androidx.compose.material3.internal.MenuPosition.bottomToWindowBottom
import androidx.compose.material3.internal.MenuPosition.centerToAnchorTop
import androidx.compose.material3.internal.MenuPosition.endToAnchorEnd
import androidx.compose.material3.internal.MenuPosition.endToAnchorStart
import androidx.compose.material3.internal.MenuPosition.leftToWindowLeft
import androidx.compose.material3.internal.MenuPosition.rightToWindowRight
import androidx.compose.material3.internal.MenuPosition.startToAnchorEnd
import androidx.compose.material3.internal.MenuPosition.startToAnchorStart
import androidx.compose.material3.internal.MenuPosition.topToAnchorBottom
import androidx.compose.material3.internal.MenuPosition.topToAnchorTop
import androidx.compose.material3.internal.MenuPosition.topToWindowTop
import androidx.compose.material3.internal.rememberAnimatedShape
import androidx.compose.material3.tokens.ListTokens
import androidx.compose.material3.tokens.MotionSchemeKeyTokens

Sources: [live-androidx-menu-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/85adb4710d1b88293d5b912df1c6104e6fe38c41/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 386–420)

@Composable
public fun DropdownMenuItem(
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    shape: Shape,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    trailingContent: @Composable (() -> Unit)? = null,
    supportingText: @Composable (() -> Unit)? = null,
    enabled: Boolean = true,
    colors: MenuItemColors = MenuDefaults.itemColors(),
    horizontalArrangement: Arrangement.Horizontal =
        MenuDefaults.DropdownMenuItemHorizontalArrangement,
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
    interactionSource: MutableInteractionSource? = null,
) {
    DropdownMenuItemContent(
        text = text,
        selected = null,
        onClick = onClick,
        modifier = modifier.semantics { role = Role.Button },
        supportingText = supportingText,
        leadingIcon = leadingIcon,
        trailingContent = trailingContent,
        selectedLeadingIcon = null,
        enabled = enabled,
        colors = colors,
        shapes = MenuDefaults.itemShapes(shape = shape),
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

/**

Sources: [live-androidx-menu-lines-386-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 421–455)

 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *
 * A menu item that changes its styling depending on the [checked] state.
 *
 * This composable is suitable for menu items that represent an on/off setting, behaving like a
 * checkbox or switch within the menu.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.GroupedMenuSample
 * @param checked whether this menu item is currently checked.
 * @param onCheckedChange called when this menu item is clicked, with the new checked state.
 * @param text text of the menu item.
 * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item. The
 *   shape of this item is determined by the value of [checked]. The shapes provided should be
 *   determined by the number of items in the group or menu as well as the item's position in the
 *   menu. There is a convenience function that can be used to easily determine the shape to be used
 *   at [MenuDefaults.itemShape]
 * @param modifier the [Modifier] to be applied to this menu item.
 * @param leadingIcon optional leading icon to be displayed when the item is unchecked.
 * @param checkedLeadingIcon optional leading icon to be displayed when the item is checked.
 * @param trailingContent optional trailing content to be displayed at the end of the item's text.
 * @param supportingText optional supporting text of the menu item.
 * @param enabled controls the enabled state of this menu item. When `false`, this component will
 *   not respond to user input.
 * @param colors [SelectableMenuItemColors] that will be used to resolve the colors for this menu
 *   item. There are two predefined [SelectableMenuItemColors] at
 *   [MenuDefaults.selectableItemColors] and [MenuDefaults.selectableItemVibrantColors] which you
 *   can use or modify.

Sources: [live-androidx-menu-lines-421-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 456–490)

 * @param horizontalArrangement the horizontal arrangement of the menu item's children.
 * @param contentPadding the padding applied to the content of this menu item.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item.
 *
 * @material3expressive
 */
@Composable
public fun CheckableDropdownMenuItem(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    text: @Composable () -> Unit,
    shapes: MenuItemShapes,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    checkedLeadingIcon: @Composable (() -> Unit)? = null,
    trailingContent: @Composable (() -> Unit)? = null,
    supportingText: @Composable (() -> Unit)? = null,
    enabled: Boolean = true,
    colors: SelectableMenuItemColors = MenuDefaults.selectableItemColors(),
    horizontalArrangement: Arrangement.Horizontal =
        MenuDefaults.DropdownMenuItemHorizontalArrangement,
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
    interactionSource: MutableInteractionSource? = null,
) {
    DropdownMenuItemContent(
        text = text,
        selected = checked,
        onClick = { onCheckedChange(!checked) },
        modifier = modifier.semantics { role = Role.Checkbox },
        supportingText = supportingText,
        leadingIcon = leadingIcon,
        trailingContent = trailingContent,
        selectedLeadingIcon = checkedLeadingIcon,
        enabled = enabled,

Sources: [live-androidx-menu-lines-456-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 491–525)

        colors = colors,
        shapes = shapes,
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *
 * A menu item that changes its styling depending on the [checked] state.
 *
 * This composable is suitable for menu items that represent an on/off setting, behaving like a
 * checkbox or switch within the menu.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.GroupedMenuSample
 * @param checked whether this menu item is currently checked
 * @param onCheckedChange called when this menu item is clicked, with the new checked state
 * @param text text of the menu item
 * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item
 * @param modifier the [Modifier] to be applied to this menu item
 * @param leadingIcon optional leading icon to be displayed when the item is unchecked
 * @param checkedLeadingIcon optional leading icon to be displayed when the item is checked
 * @param trailingIcon optional trailing icon to be displayed at the end of the item's text
 * @param supportingText optional supporting text of the menu item
 * @param enabled controls the enabled state of this menu item

Sources: [live-androidx-menu-lines-491-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 526–560)

 * @param colors [MenuItemColors] that will be used to resolve the colors for this menu item
 * @param horizontalArrangement the horizontal arrangement of the menu item's children
 * @param contentPadding the padding applied to the content of this menu item
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item
 *
 * @material3expressive
 */
@Deprecated("Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
@JvmName("DropdownMenuItem")
@Composable
public fun DropdownMenuItemLegacy(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    text: @Composable () -> Unit,
    shapes: MenuItemShapes,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    checkedLeadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    supportingText: @Composable (() -> Unit)? = null,
    enabled: Boolean = true,
    colors: MenuItemColors = MenuDefaults.selectableItemColorsLegacy(),
    horizontalArrangement: Arrangement.Horizontal =
        MenuDefaults.DropdownMenuItemHorizontalArrangement,
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
    interactionSource: MutableInteractionSource? = null,
) {
    DropdownMenuItemContent(
        text = text,
        selected = checked,
        onClick = { onCheckedChange(!checked) },
        modifier = modifier.semantics { role = Role.Checkbox },
        supportingText = supportingText,
        leadingIcon = leadingIcon,

Sources: [live-androidx-menu-lines-526-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 561–595)

        trailingContent = trailingIcon,
        selectedLeadingIcon = checkedLeadingIcon,
        enabled = enabled,
        colors = colors,
        shapes = shapes,
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *
 * A menu item that changes its styling depending on the [selected] state.
 *
 * This composable is suitable for menu items that represent an on/off setting, behaving like a
 * radio button within the menu.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * Example usage:
 *
 * @sample androidx.compose.material3.samples.ExposedDropdownMenuSample
 * @param selected whether this menu item is currently selected.
 * @param onClick called when this menu item is clicked.
 * @param text text of the menu item.
 * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item. The
 *   shape of this item is determined by the value of [selected]. The shapes provided should be
 *   determined by the number of items in the group or menu as well as the item's position in the
 *   menu. There is a convenience function that can be used to easily determine the shape to be used

Sources: [live-androidx-menu-lines-561-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 596–630)

 *   at [MenuDefaults.itemShape]
 * @param modifier the [Modifier] to be applied to this menu item.
 * @param leadingIcon optional leading icon to be displayed when the item is unchecked.
 * @param selectedLeadingIcon optional leading icon to be displayed when the item is selected.
 * @param trailingContent optional trailing content to be displayed at the end of the item's text.
 * @param supportingText optional supporting text of the menu item.
 * @param enabled controls the enabled state of this menu item. When `false`, this component will
 *   not respond to user input.
 * @param colors [SelectableMenuItemColors] that will be used to resolve the colors for this menu
 *   item. There are two predefined [SelectableMenuItemColors] at
 *   [MenuDefaults.selectableItemColors] and [MenuDefaults.selectableItemVibrantColors] which you
 *   can use or modify.
 * @param horizontalArrangement the horizontal arrangement of the menu item's children.
 * @param contentPadding the padding applied to the content of this menu item.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item.
 *
 * @material3expressive
 */
@Composable
public fun SelectableDropdownMenuItem(
    selected: Boolean,
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    shapes: MenuItemShapes,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    selectedLeadingIcon: @Composable (() -> Unit)? = null,
    trailingContent: @Composable (() -> Unit)? = null,
    supportingText: @Composable (() -> Unit)? = null,
    enabled: Boolean = true,
    colors: SelectableMenuItemColors = MenuDefaults.selectableItemColors(),
    horizontalArrangement: Arrangement.Horizontal =
        MenuDefaults.DropdownMenuItemHorizontalArrangement,
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,

Sources: [live-androidx-menu-lines-596-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 631–665)

    interactionSource: MutableInteractionSource? = null,
) {
    DropdownMenuItemContent(
        text = text,
        selected = selected,
        onClick = onClick,
        modifier = modifier.semantics { role = Role.RadioButton },
        supportingText = supportingText,
        leadingIcon = leadingIcon,
        trailingContent = trailingContent,
        selectedLeadingIcon = selectedLeadingIcon,
        enabled = enabled,
        colors = colors,
        shapes = shapes,
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

/**
 * [Material Design dropdown menu](https://m3.material.io/components/menus/overview)
 *
 * Menus display a list of choices on a temporary surface. They appear when users interact with a
 * button, action, or other control.
 *
 * A menu item that changes its styling depending on the [selected] state.
 *
 * This composable is suitable for menu items that represent an on/off setting, behaving like a
 * radio button within the menu.
 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * Example usage:

Sources: [live-androidx-menu-lines-631-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 666–700)

 *
 * @sample androidx.compose.material3.samples.ExposedDropdownMenuSample
 * @param selected whether this menu item is currently selected
 * @param onClick called when this menu item is clicked
 * @param text text of the menu item
 * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item
 * @param modifier the [Modifier] to be applied to this menu item
 * @param leadingIcon optional leading icon to be displayed when the item is unchecked
 * @param selectedLeadingIcon optional leading icon to be displayed when the item is selected
 * @param trailingIcon optional trailing icon to be displayed at the end of the item's text
 * @param supportingText optional supporting text of the menu item
 * @param enabled controls the enabled state of this menu item
 * @param colors [MenuItemColors] that will be used to resolve the colors for this menu item
 * @param horizontalArrangement the horizontal arrangement of the menu item's children
 * @param contentPadding the padding applied to the content of this menu item
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item
 *
 * @material3expressive
 */
@Deprecated("Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
@JvmName("DropdownMenuItem")
@Composable
public fun DropdownMenuItemLegacy(
    selected: Boolean,
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    shapes: MenuItemShapes,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    selectedLeadingIcon: @Composable (() -> Unit)? = null,
    trailingIcon: @Composable (() -> Unit)? = null,
    supportingText: @Composable (() -> Unit)? = null,
    enabled: Boolean = true,
    colors: MenuItemColors = MenuDefaults.selectableItemColorsLegacy(),

Sources: [live-androidx-menu-lines-666-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 701–735)

    horizontalArrangement: Arrangement.Horizontal =
        MenuDefaults.DropdownMenuItemHorizontalArrangement,
    contentPadding: PaddingValues = MenuDefaults.DropdownMenuSelectableItemContentPadding,
    interactionSource: MutableInteractionSource? = null,
) {
    DropdownMenuItemContent(
        text = text,
        selected = selected,
        onClick = onClick,
        modifier = modifier.semantics { role = Role.RadioButton },
        supportingText = supportingText,
        leadingIcon = leadingIcon,
        trailingContent = trailingIcon,
        selectedLeadingIcon = selectedLeadingIcon,
        enabled = enabled,
        colors = colors,
        shapes = shapes,
        horizontalArrangement = horizontalArrangement,
        contentPadding = contentPadding,
        interactionSource = interactionSource,
    )
}

/**
 * Represents the text and icon colors used in a menu item at different states.
 *
 * @param textColor the text color of this [DropdownMenuItem] when enabled and unselected /
 *   unchecked.
 * @param leadingIconColor the leading icon color of this [DropdownMenuItem] when enabled and
 *   unselected / unchecked.
 * @param trailingIconColor the trailing icon color of this [DropdownMenuItem] when enabled and
 *   unselected / unchecked.
 * @param disabledTextColor the text color of this [DropdownMenuItem] when not enabled
 * @param disabledLeadingIconColor the leading icon color of this [DropdownMenuItem] when not
 *   enabled

Sources: [live-androidx-menu-lines-701-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 71–105)

import androidx.compose.material3.tokens.SegmentedMenuTokens
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.takeOrElse
import androidx.compose.ui.platform.LocalInspectionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.DpOffset
import androidx.compose.ui.unit.IntRect
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupPositionProvider
import androidx.compose.ui.window.PopupProperties
import kotlin.jvm.JvmName
import kotlin.math.max
import kotlin.math.min

Sources: [live-androidx-menu-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 736–770)

 * @param disabledTrailingIconColor the trailing icon color of this [DropdownMenuItem] when not
 *   enabled
 * @constructor create an instance with arbitrary colors. See [MenuDefaults.itemColors] for the
 *   default colors used in a [DropdownMenuItem].
 */
@Immutable
public class MenuItemColors(
    public val textColor: Color,
    public val leadingIconColor: Color,
    public val trailingIconColor: Color,
    public val disabledTextColor: Color,
    public val disabledLeadingIconColor: Color,
    public val disabledTrailingIconColor: Color,
) {

    /** The container color of this menu item when enabled. */
    public var containerColor: Color = Color.Transparent
        internal set

    /** The container color of this menu item when not enabled. */
    public var disabledContainerColor: Color = Color.Transparent
        internal set

    /** The container color of this menu item when enabled and selected. */
    @Deprecated("Use SelectableMenuItemColors instead.")
    public val selectedContainerColor: Color
        get() = containerColor

    /** The text color of this menu item when enabled and selected. */
    @Deprecated("Use SelectableMenuItemColors instead.")
    public val selectedTextColor: Color
        get() = textColor

    /** The leading icon color of this menu item when enabled and selected. */
    @Deprecated("Use SelectableMenuItemColors instead.")

Sources: [live-androidx-menu-lines-736-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 771–805)

    public val selectedLeadingIconColor: Color
        get() = leadingIconColor

    /** The trailing icon color of this menu item when enabled and selected. */
    @Deprecated("Use SelectableMenuItemColors instead.")
    public val selectedTrailingIconColor: Color
        get() = trailingIconColor

    /** The trailing content color of this menu item when enabled and selected. */
    @Deprecated("Use SelectableMenuItemColors instead.")
    public val selectedTrailingContentColor: Color
        get() = trailingIconColor

    // Secondary constructor to initialize all 8 properties
    public constructor(
        textColor: Color,
        leadingIconColor: Color,
        trailingIconColor: Color,
        disabledTextColor: Color,
        disabledLeadingIconColor: Color,
        disabledTrailingIconColor: Color,
        containerColor: Color,
        disabledContainerColor: Color,
    ) : this(
        textColor = textColor,
        leadingIconColor = leadingIconColor,
        trailingIconColor = trailingIconColor,
        disabledTextColor = disabledTextColor,
        disabledLeadingIconColor = disabledLeadingIconColor,
        disabledTrailingIconColor = disabledTrailingIconColor,
    ) {
        this.containerColor = containerColor
        this.disabledContainerColor = disabledContainerColor
    }


Sources: [live-androidx-menu-lines-771-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 806–840)

    @Deprecated(
        "MenuItemColors no longer supports selected colors. Use SelectableMenuItemColors instead."
    )
    public constructor(
        textColor: Color = Color.Unspecified,
        leadingIconColor: Color = Color.Unspecified,
        trailingIconColor: Color = Color.Unspecified,
        disabledTextColor: Color = Color.Unspecified,
        disabledLeadingIconColor: Color = Color.Unspecified,
        disabledTrailingIconColor: Color = Color.Unspecified,
        selectedTextColor: Color = Color.Unspecified,
        selectedContainerColor: Color = Color.Unspecified,
        selectedLeadingIconColor: Color = Color.Unspecified,
        selectedTrailingIconColor: Color = Color.Unspecified,
    ) : this(
        textColor = textColor,
        leadingIconColor = leadingIconColor,
        trailingIconColor = trailingIconColor,
        disabledTextColor = disabledTextColor,
        disabledLeadingIconColor = disabledLeadingIconColor,
        disabledTrailingIconColor = disabledTrailingIconColor,
    )

    @Deprecated(
        "MenuItemColors no longer supports selected colors. Use SelectableMenuItemColors instead."
    )
    public constructor(
        textColor: Color,
        leadingIconColor: Color,
        trailingIconColor: Color,
        disabledTextColor: Color,
        disabledLeadingIconColor: Color,
        disabledTrailingIconColor: Color,
        containerColor: Color,
        disabledContainerColor: Color,

Sources: [live-androidx-menu-lines-806-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 841–875)

        selectedTextColor: Color,
        selectedContainerColor: Color,
        selectedLeadingIconColor: Color,
        selectedTrailingIconColor: Color,
    ) : this(
        textColor = textColor,
        leadingIconColor = leadingIconColor,
        trailingIconColor = trailingIconColor,
        disabledTextColor = disabledTextColor,
        disabledLeadingIconColor = disabledLeadingIconColor,
        disabledTrailingIconColor = disabledTrailingIconColor,
        containerColor = containerColor,
        disabledContainerColor = disabledContainerColor,
    )

    /**
     * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
     * the Color.Unspecified to mean “use the value from the source”
     */
    @JvmName("copy-tNS2XkQ")
    @Deprecated("Maintained for binary compatibility.", level = DeprecationLevel.HIDDEN)
    public fun copy(
        textColor: Color = this.textColor,
        leadingIconColor: Color = this.leadingIconColor,
        trailingIconColor: Color = this.trailingIconColor,
        disabledTextColor: Color = this.disabledTextColor,
        disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
        disabledTrailingIconColor: Color = this.disabledTrailingIconColor,
    ): MenuItemColors =
        copy(
            textColor = textColor,
            leadingIconColor = leadingIconColor,
            trailingIconColor = trailingIconColor,
            disabledTextColor = disabledTextColor,
            disabledLeadingIconColor = disabledLeadingIconColor,

Sources: [live-androidx-menu-lines-841-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 876–910)

            disabledTrailingIconColor = disabledTrailingIconColor,
        )

    /**
     * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
     * the Color.Unspecified to mean “use the value from the source”
     */
    @JvmName("copyNew")
    public fun copy(
        textColor: Color = this.textColor,
        containerColor: Color = this.containerColor,
        leadingIconColor: Color = this.leadingIconColor,
        trailingIconColor: Color = this.trailingIconColor,
        disabledTextColor: Color = this.disabledTextColor,
        disabledContainerColor: Color = this.disabledContainerColor,
        disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
        disabledTrailingIconColor: Color = this.disabledTrailingIconColor,
    ): MenuItemColors =
        MenuItemColors(
            textColor = textColor.takeOrElse { this.textColor },
            leadingIconColor = leadingIconColor.takeOrElse { this.leadingIconColor },
            trailingIconColor = trailingIconColor.takeOrElse { this.trailingIconColor },
            disabledTextColor = disabledTextColor.takeOrElse { this.disabledTextColor },
            disabledLeadingIconColor =
                disabledLeadingIconColor.takeOrElse { this.disabledLeadingIconColor },
            disabledTrailingIconColor =
                disabledTrailingIconColor.takeOrElse { this.disabledTrailingIconColor },
            containerColor = containerColor.takeOrElse { this.containerColor },
            disabledContainerColor =
                disabledContainerColor.takeOrElse { this.disabledContainerColor },
        )

    /**
     * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
     * the Color.Unspecified to mean “use the value from the source”

Sources: [live-androidx-menu-lines-876-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 911–945)

     */
    @JvmName("copySelectable")
    @Deprecated(
        "MenuItemColors no longer supports selected colors. Use SelectableMenuItemColors instead."
    )
    public fun copy(
        textColor: Color = this.textColor,
        containerColor: Color = this.containerColor,
        leadingIconColor: Color = this.leadingIconColor,
        trailingIconColor: Color = this.trailingIconColor,
        disabledTextColor: Color = this.disabledTextColor,
        disabledContainerColor: Color = this.disabledContainerColor,
        disabledLeadingIconColor: Color = this.disabledLeadingIconColor,
        disabledTrailingIconColor: Color = this.disabledTrailingIconColor,
        selectedTextColor: Color = Color.Unspecified,
        selectedContainerColor: Color = Color.Unspecified,
        selectedLeadingIconColor: Color = Color.Unspecified,
        selectedTrailingIconColor: Color = Color.Unspecified,
    ): MenuItemColors =
        copy(
            textColor = textColor,
            containerColor = containerColor,
            leadingIconColor = leadingIconColor,
            trailingIconColor = trailingIconColor,
            disabledTextColor = disabledTextColor,
            disabledContainerColor = disabledContainerColor,
            disabledLeadingIconColor = disabledLeadingIconColor,
            disabledTrailingIconColor = disabledTrailingIconColor,
        )

    /**
     * Represents the text color for a menu item, depending on its [enabled] state.
     *
     * @param enabled whether the menu item is enabled
     */

Sources: [live-androidx-menu-lines-911-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 946–980)

    @Stable
    internal fun textColor(enabled: Boolean): Color {
        return if (enabled) textColor else disabledTextColor
    }

    /**
     * Represents the leading icon color for a menu item, depending on its [enabled] state.
     *
     * @param enabled whether the menu item is enabled
     */
    @Stable
    internal fun leadingIconColor(enabled: Boolean): Color {
        return if (enabled) leadingIconColor else disabledLeadingIconColor
    }

    /**
     * Represents the trailing icon color for a menu item, depending on its [enabled] state.
     *
     * @param enabled whether the menu item is enabled
     */
    @Stable
    internal fun trailingIconColor(enabled: Boolean): Color {
        return if (enabled) trailingIconColor else disabledTrailingIconColor
    }

    /**
     * Represents the container color for a menu item, depending on its [enabled] state.
     *
     * @param enabled whether the menu item is enabled.
     */
    @Stable
    internal fun containerColor(enabled: Boolean): Color {
        return if (enabled) containerColor else disabledContainerColor
    }


Sources: [live-androidx-menu-lines-946-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 981–1015)

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is MenuItemColors) return false

        if (textColor != other.textColor) return false
        if (containerColor != other.containerColor) return false
        if (leadingIconColor != other.leadingIconColor) return false
        if (trailingIconColor != other.trailingIconColor) return false
        if (disabledTextColor != other.disabledTextColor) return false
        if (disabledLeadingIconColor != other.disabledLeadingIconColor) return false
        if (disabledTrailingIconColor != other.disabledTrailingIconColor) return false
        if (disabledContainerColor != other.disabledContainerColor) return false

        return true
    }

    override fun hashCode(): Int {
        var result = textColor.hashCode()
        result = 31 * result + containerColor.hashCode()
        result = 31 * result + leadingIconColor.hashCode()
        result = 31 * result + trailingIconColor.hashCode()
        result = 31 * result + disabledTextColor.hashCode()
        result = 31 * result + disabledLeadingIconColor.hashCode()
        result = 31 * result + disabledTrailingIconColor.hashCode()
        result = 31 * result + disabledContainerColor.hashCode()
        return result
    }
}

/**
 * Represents the text, icon, and container colors used in a selectable [DropdownMenuItem] at
 * different states.
 *
 * When the item is disabled, disabled colors take priority over selected colors.
 *

Sources: [live-androidx-menu-lines-981-source](https://android.googlesource.com/platform/frameworks/support/+/c483d3743d6c57198a1f82d242d37b8038d294a2/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)
