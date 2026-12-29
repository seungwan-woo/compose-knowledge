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
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1016
    endLine: 1050
    sha256: 3bf341517a9e3cb05eece7082946f10f6bc9e1d0a4abd9b18fa4bb38d0e7f444
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              disabledTextColor: Color,
              disabledLeadingIconColor: Color,
              disabledTrailingIconColor: Color,
              containerColor: Color,
              disabledContainerColor: Color,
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
           * the [Color.Unspecified] to mean “use the value from the source”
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
  - id: live-androidx-menu-lines-1051-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1051
    endLine: 1085
    sha256: 849c679417ba872028816bfb2bf7409b1c92ff238f6177e722a7b43158c27771
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  textColor = textColor,
                  leadingIconColor = leadingIconColor,
                  trailingIconColor = trailingIconColor,
                  disabledTextColor = disabledTextColor,
                  disabledLeadingIconColor = disabledLeadingIconColor,
                  disabledTrailingIconColor = disabledTrailingIconColor,
              )

          /**
           * Returns a copy of this [MenuItemColors], optionally overriding some of the values. This uses
           * the [Color.Unspecified] to mean “use the value from the source”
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
  - id: live-androidx-menu-lines-1086-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1086
    endLine: 1120
    sha256: 589221ff22a573365cdb814dde0b0a7040a9405913c6f1b952b5a8cf35cd9f56
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              )

          /**
           * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
           * the [Color.Unspecified] to mean “use the value from the source”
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
  - id: live-androidx-menu-lines-1121-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1121
    endLine: 1155
    sha256: ff9b4e72ff7e93560dd650ca6aa369cf555b5eb94f1fff5cb20d775a970bf977
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          /**
           * Represents the text color for a menu item, depending on its [enabled] state.
           *
           * @param enabled whether the menu item is enabled
           */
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
  - id: live-androidx-menu-lines-1156-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1156
    endLine: 1190
    sha256: 434f4abd75ec311d3032d9c7d477f12bddf14fba8aec88cdcc91a1579c315552
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          @Stable
          internal fun containerColor(enabled: Boolean): Color {
              return if (enabled) containerColor else disabledContainerColor
          }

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
  - id: live-androidx-menu-lines-1191-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1191
    endLine: 1225
    sha256: 9bb25a53db20804a38e5528eea2bedfae6af61bbf0f4f4043d0fd5f2e7bfef23
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * Represents the text, icon, and container colors used in a selectable [DropdownMenuItem] at
       * different states.
       *
       * When the item is disabled, disabled colors take priority over selected colors.
       *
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
  - id: live-androidx-menu-lines-1226-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1226
    endLine: 1260
    sha256: 5431f3b9818643571d454b96507d8df82570547cec7d735a254f54b621023071
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public val selectedTextColor: Color,
          public val selectedContainerColor: Color,
          public val selectedLeadingIconColor: Color,
          public val selectedTrailingContentColor: Color,
      ) {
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
  - id: live-androidx-menu-lines-1261-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1261
    endLine: 1295
    sha256: b5f3cd348c599d113ef723fbbed3121478c7e122a5ff22c59badc65694f21272
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              trailingContentColor: Color = this.trailingContentColor,
              disabledTextColor: Color = this.disabledTextColor,
              disabledContainerColor: Color = this.disabledContainerColor,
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
  - id: live-androidx-menu-lines-1296-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1296
    endLine: 1330
    sha256: e5fe4ae1b888fef80275d06f5b3c4f878ca52fd455fc9424d3bfbc63174b281c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @param enabled whether the menu item is enabled
           * @param selected whether the menu item is selected
           */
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
  - id: live-androidx-menu-lines-1331-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1331
    endLine: 1365
    sha256: e024e0a5fed3bffd798dbc17edc30464ef403fe49202e3ce647dfe21b7bcedc6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          /**
           * Represents the trailing content color for a selectable menu item, depending on its [enabled]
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
  - id: live-androidx-menu-lines-1366-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1366
    endLine: 1400
    sha256: 58a0aea5e34701e4c55760ac5b8c0b098cf47685bc9a5b778440437d7c48821a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }
              } else {
                  disabledContainerColor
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
  - id: live-androidx-menu-lines-1401-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1401
    endLine: 1435
    sha256: 68b6c1c642f4c4f0d6a2568a2b493714d885c7607f3d362ae5806e8b20948134
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              result = 31 * result + selectedTextColor.hashCode()
              result = 31 * result + selectedContainerColor.hashCode()
              result = 31 * result + selectedLeadingIconColor.hashCode()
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
          /** Returns a copy of this [MenuItemShapes], optionally overriding some of the values. */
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
  - id: live-androidx-menu-lines-1436-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: bbf94b294788974f0712fe76f3ba0860da8a07cd
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1436
    endLine: 1470
    sha256: 593830f6b02d1678520a77d83a15f6829d739ae3a71b19956600d8d8794b9b5d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          override fun hashCode(): Int {
              var result = shape.hashCode()
              result = 31 * result + selectedShape.hashCode()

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
          /** Returns a copy of this [MenuGroupShapes], optionally overriding some of the values. */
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
  - id: live-androidx-menu-lines-1471-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1471
    endLine: 1505
    sha256: d531223eaf432b66cf92abe4a42b8f69d3c609c21317f753d74cf139139af272
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          override fun hashCode(): Int {
              var result = shape.hashCode()
              result = 31 * result + inactiveShape.hashCode()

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
  - id: live-androidx-menu-lines-1506-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1506
    endLine: 1540
    sha256: 16a20fdca1a193871c8985841c54f36cc21e36e111366f0a91047b533d7229da
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       */
      @Immutable
      public class MenuAnchorPosition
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
  - id: live-androidx-menu-lines-1541-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1541
    endLine: 1575
    sha256: ab5a107cd83b76016e534063fb559840da09a6258142dfac40d680c4831a22ca
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              listOf(
                                  bottomToAnchorTop,
                                  topToAnchorBottom,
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
  - id: live-androidx-menu-lines-1576-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1576
    endLine: 1610
    sha256: 89a8bc9b7c2f0ba3e641acf6b6fcc2911332c228e77442f73250068f29ebc8f5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-1611-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1611
    endLine: 1645
    sha256: d6b7351cb80620335965cd1476acc779254e3115146a36354037b2854010bc99
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-1646-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1646
    endLine: 1680
    sha256: d337c4d4ebde2642f8fff798a8686d8d9962285c2a29e4b3202438003b155e69
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               *
               * This strategy positions the menu on the right side regardless of the layout direction.
               */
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
  - id: live-androidx-menu-lines-1681-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1681
    endLine: 1715
    sha256: a5cac5bb809a73b85276ddc5c13b78de270731e4902660bfb39114d896bad0b4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              menuSize.height,
                          )
                      },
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
  - id: live-androidx-menu-lines-1716-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1716
    endLine: 1750
    sha256: 62798fb13541f7ccdfee6192e7cf2c5f2a66b8131e1e76b91c512eb0e61c99e8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-1751-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1751
    endLine: 1785
    sha256: 7ab014dc4a476b3b77584a726535efd007210df4cf16e32d431b6c178d0fd801
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-1786-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1786
    endLine: 1820
    sha256: c877bc4ca167cb0a849d34c1787ee66d15dc66cae6470a35944fcfa206a2d700
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }
      }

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
  - id: live-androidx-menu-lines-1821-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1821
    endLine: 1855
    sha256: 0ea4e395d6db37e8121d49b0e904dfc04ac3446456da3777abb415a1a13b29e4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          shape: Shape,
          containerColor: Color,
          tonalElevation: Dp,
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
  - id: live-androidx-menu-lines-1856-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1856
    endLine: 1890
    sha256: ae30a7ff8221fb8ba140002aca564648d71bf31cb20dbcd580818f79e0d2b13d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      this.transformOrigin = transformOrigin()
                  },
              shape = shape,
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
  - id: live-androidx-menu-lines-1891-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1891
    endLine: 1925
    sha256: 082058deea22e97a9767289c6f7996918da21716c9a259545c4fa6c0dbeee2cc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val alpha by
              transition.animateFloat(transitionSpec = { alphaAnimationSpec }) { expanded ->
                  if (expanded) ExpandedAlphaTarget else ClosedAlphaTarget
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
  - id: live-androidx-menu-lines-1926-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1926
    endLine: 1960
    sha256: 5bc43170b2fedce881bc3cce8165d75bf296a9778e541acf35116e13de5d87c5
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
  - id: live-androidx-menu-lines-1961-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1961
    endLine: 1995
    sha256: 3be56de97eee31fca53e3ed9514d63d2ba15b62d76e6d8b6c368b5d9857aad0b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          trailingContent: @Composable (() -> Unit)?,
          enabled: Boolean,
          colors: SelectableMenuItemColors,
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
  - id: live-androidx-menu-lines-1996-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 1996
    endLine: 2030
    sha256: 1feee7a99c40f855679d828114e7ff442449bd5a4f5135a1cb9dae7d50566a2f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          supportingText: @Composable (() -> Unit)?,
          leadingIcon: @Composable (() -> Unit)?,
          selectedLeadingIcon: @Composable (() -> Unit)?,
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
  - id: live-androidx-menu-lines-2031-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2031
    endLine: 2065
    sha256: ee771395b203568c13731879825722cc31b94a96fd9e35bffa959edc49d44aad
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      hasTrailingIcon = hasTrailingContent,
                  )
              } else {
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
  - id: live-androidx-menu-lines-2066-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2066
    endLine: 2100
    sha256: 76347419c346c57d1af76aeacabfb1cb4b32067dddb01ceb20468436c70b055b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                              rawColor
                                          }
                                      drawRect(color = color)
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
  - id: live-androidx-menu-lines-2101-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2101
    endLine: 2135
    sha256: 469b453e580fa17b3988e9d1c95d55504f621196b8172ac2970335634fbdf8f3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                          WrappedLeadingIcon { leadingIcon() }
                                      }
                                  } else {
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
  - id: live-androidx-menu-lines-2136-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2136
    endLine: 2170
    sha256: 1fbe4ebbec141c964673a659471de1f278e17eee83397e26b90cc97328546cba
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                          minWidth = SegmentedMenuTokens.ItemTrailingIconSize
                                      ),
                                  contentAlignment = Alignment.Center,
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
  - id: live-androidx-menu-lines-2171-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2171
    endLine: 2205
    sha256: 1921269d02e3e4d4631b4167a6abf7c6515476ed4647fa635203ed584bd2eedc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }
      }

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
  - id: live-androidx-menu-lines-2206-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2206
    endLine: 2240
    sha256: 861221a039f1106545fde351374e622ae2760072368e8620918ecd4b8c46dcbb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      )
                      .fillMaxWidth()
                      // Preferred min and max width used during the intrinsic measurement.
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
  - id: live-androidx-menu-lines-2241-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2241
    endLine: 2275
    sha256: ddb3f026bb40071a0bc74b2b9b122bb25323727485ee04a2930a56011948e28f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                      } else {
                                          0.dp
                                      },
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
  - id: live-androidx-menu-lines-2276-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2276
    endLine: 2310
    sha256: 5d58f13e046e1fc12400cc7beecb3b26d637dee1b0e0f1acf6eab3e5b3a2f5ed
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              when {
                  menuBounds.top >= anchorBounds.bottom -> 0f
                  menuBounds.bottom <= anchorBounds.top -> 1f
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
  - id: live-androidx-menu-lines-2311-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2311
    endLine: 2345
    sha256: 714e9684ea88588e4e9e7d5baf08fcaf8ee51b9a031f8640ce5fdc22a585a1e2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private fun shapeByInteraction(
          shapes: MenuItemShapes,
          selected: Boolean,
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
  - id: live-androidx-menu-lines-2346-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2346
    endLine: 2380
    sha256: 702840eae38e5a7827042e818c56ad69a52c7567aa777d03a7b95fb0efdbfe14
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                  shapes.shape
              }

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
  - id: live-androidx-menu-lines-2381-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2381
    endLine: 2415
    sha256: 651daa0ef8854f42c50bf7afd007a632971ac6dc89cbbe146b1703a330aed73f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          constructor(spacing: Dp) : this(spacing, spacing)

          constructor(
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
  - id: live-androidx-menu-lines-2416-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2416
    endLine: 2450
    sha256: d006250ce14a26dd6cf33ff152436e025e63ecee3c8902b75e1c3a3afbadb1bd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      }

      internal val MenuHorizontalMargin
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
  - id: live-androidx-menu-lines-2451-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 2451
    endLine: 2452
    sha256: 6f57f445a8f4adb1e835fcdee2bc28ee72370e3da938bef8340480309612bf44
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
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
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 491
    endLine: 525
    sha256: 7d96a004cb343f496568ecc5afe99d06a4c8ed4eb7e96e81863dec7593c2baae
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
       * @param checked whether this menu item is currently checked.
       * @param onCheckedChange called when this menu item is clicked, with the new checked state.
       * @param text text of the menu item.
       * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item. The
       *   shape of this item is determined by the value of [checked]. The shapes provided should be
       *   determined by the number of items in the group or menu as well as the item's position in the
       *   menu. Please use [MenuDefaults.leadingItemShape] for the first item in a list,
       *   [MenuDefaults.middleItemShape] for the middle items in a list, and
       *   [MenuDefaults.trailingItemShape] for the last item in a list.
       * @param modifier the [Modifier] to be applied to this menu item.
  - id: live-androidx-menu-lines-526-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 526
    endLine: 560
    sha256: 2176c2d55bdaa564a8200753264e55a051aed9c54d2a3184f9ff1866da9bba0b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
       * @param horizontalArrangement the horizontal arrangement of the menu item's children.
       * @param contentPadding the padding applied to the content of this menu item.
       * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
       *   emitting [Interaction]s for this menu item.
       *
       * @material3expressive
       */
      @Deprecated(
          message = "Use CheckableDropdownMenuItem instead.",
          replaceWith =
              ReplaceWith(
                  "CheckableDropdownMenuItem(checked = checked, onCheckedChange = onCheckedChange, text = text, shapes = shapes, modifier = modifier, leadingIcon = leadingIcon, checkedLeadingIcon = checkedLeadingIcon, trailingContent = trailingContent, supportingText = supportingText, enabled = enabled, colors = colors, horizontalArrangement = horizontalArrangement, contentPadding = contentPadding, interactionSource = interactionSource)"
              ),
          level = DeprecationLevel.HIDDEN,
      )
      @ExperimentalMaterial3ExpressiveApi
      @JvmName("DropdownMenuItemChecked")
      @Composable
      public fun DropdownMenuItem(
          checked: Boolean,
          onCheckedChange: (Boolean) -> Unit,
          text: @Composable () -> Unit,
          shapes: MenuItemShapes,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
  - id: live-androidx-menu-lines-561-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 561
    endLine: 595
    sha256: 59c68c22de02f0567610d86c3a129f46c5ba92758789c8c2478155ac00be5051
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-596-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 596
    endLine: 630
    sha256: 5676f27ee74256a64db7b677a82ca4c3ade4401fe74c4f5293410e5833044616
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-631-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 631
    endLine: 665
    sha256: 455ab3bb3d2567af6baecdd89623ed9855cb7f64d565950875b2f572d611b7a4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-666-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 666
    endLine: 700
    sha256: 8f68707476959eaddfc3c2ce8e35bad6c7a2ab77190add8a9509125e21deb93d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-menu-lines-701-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 701
    endLine: 735
    sha256: 6707d4aa3700e2322521f5bd82eafbc09a1da88dfc56aac0b5f0cd3be4724b21
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 736
    endLine: 770
    sha256: c285d72338ab9b714560468bfc4cd81b6f8b429040c6fc166dcb52e1d40c694a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
       *   menu. Please use [MenuDefaults.leadingItemShape] for the first item in a list,
       *   [MenuDefaults.middleItemShape] for the middle items in a list, and
       *   [MenuDefaults.trailingItemShape] for the last item in a list.
       * @param modifier the [Modifier] to be applied to this menu item.
       * @param leadingIcon optional leading icon to be displayed when the item is unselected.
       * @param selectedLeadingIcon optional leading icon to be displayed when the item is selected.
       * @param trailingContent optional trailing content to be displayed at the end of the item's text.
  - id: live-androidx-menu-lines-771-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 771
    endLine: 805
    sha256: 765510bf239b78c3112788a3e3c3d8e2cbb035fbbc5466e3385bc0e96f386913
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
      @Deprecated(
          message = "Use SelectableDropdownMenuItem instead.",
          replaceWith =
              ReplaceWith(
                  "SelectableDropdownMenuItem(selected = selected, onClick = onClick, text = text, shapes = shapes, modifier = modifier, leadingIcon = leadingIcon, selectedLeadingIcon = selectedLeadingIcon, trailingContent = trailingContent, supportingText = supportingText, enabled = enabled, colors = colors, horizontalArrangement = horizontalArrangement, contentPadding = contentPadding, interactionSource = interactionSource)"
              ),
          level = DeprecationLevel.HIDDEN,
      )
      @ExperimentalMaterial3ExpressiveApi
      @JvmName("DropdownMenuItemSelected")
      @Composable
      public fun DropdownMenuItem(
          selected: Boolean,
          onClick: () -> Unit,
          text: @Composable () -> Unit,
          shapes: MenuItemShapes,
          modifier: Modifier = Modifier,
          leadingIcon: @Composable (() -> Unit)? = null,
          selectedLeadingIcon: @Composable (() -> Unit)? = null,
          trailingContent: @Composable (() -> Unit)? = null,
          supportingText: @Composable (() -> Unit)? = null,
  - id: live-androidx-menu-lines-806-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 806
    endLine: 840
    sha256: b7e3d0a6fef3ba140dc6dd114fe51c751068e74c21523caaba328db700c81260
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          enabled: Boolean = true,
          colors: SelectableMenuItemColors = MenuDefaults.selectableItemColors(),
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
  - id: live-androidx-menu-lines-841-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 841
    endLine: 875
    sha256: d4be5142a8f0029ad96d08820a486755137eca881aad622bfaee7c487673ba07
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * ![Dropdown menu
       * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
       *
       * Example usage:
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
  - id: live-androidx-menu-lines-876-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 876
    endLine: 910
    sha256: 8f5ba0db869a8b0498061b4db99fc84de9e9c20e70be83c93ae33a022f3ff34d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          selectedLeadingIcon: @Composable (() -> Unit)? = null,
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
  - id: live-androidx-menu-lines-911-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 911
    endLine: 945
    sha256: 56ce9e5c662145388beba8186c1a65919ae43a86c59cbb18d47aa58455a065ef
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param trailingIconColor the trailing icon color of this [DropdownMenuItem] when enabled and
       *   unselected / unchecked.
       * @param disabledTextColor the text color of this [DropdownMenuItem] when not enabled
       * @param disabledLeadingIconColor the leading icon color of this [DropdownMenuItem] when not
       *   enabled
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
  - id: live-androidx-menu-lines-946-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 946
    endLine: 980
    sha256: 210d430ae167b81d5f8658795e0edccd1708df9a8af699ac11da1d309adc72db
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public val selectedTextColor: Color
              get() = textColor

          /** The leading icon color of this menu item when enabled and selected. */
          @Deprecated("Use SelectableMenuItemColors instead.")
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
  - id: live-androidx-menu-lines-981-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    revision: d319c55594ff1604ca85a1e85cb608a26c34c792
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt
    startLine: 981
    endLine: 1015
    sha256: 96dfc3664141246d9fc9db6539f92d27562df674f2f8fc8ddc3dc9537c2c94ab
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          ) {
              this.containerColor = containerColor
              this.disabledContainerColor = disabledContainerColor
          }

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
      title: Material 3 Menu source (lines 1051–1085)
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
    - id: live-androidx-menu-lines-1086
      title: Material 3 Menu source (lines 1086–1120)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1086-source
      relatedIds: []
    - id: live-androidx-menu-lines-1121
      title: Material 3 Menu source (lines 1121–1155)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1121-source
      relatedIds: []
    - id: live-androidx-menu-lines-1156
      title: Material 3 Menu source (lines 1156–1190)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1156-source
      relatedIds: []
    - id: live-androidx-menu-lines-1191
      title: Material 3 Menu source (lines 1191–1225)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1191-source
      relatedIds: []
    - id: live-androidx-menu-lines-1226
      title: Material 3 Menu source (lines 1226–1260)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1226-source
      relatedIds: []
    - id: live-androidx-menu-lines-1261
      title: Material 3 Menu source (lines 1261–1295)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1261-source
      relatedIds: []
    - id: live-androidx-menu-lines-1296
      title: Material 3 Menu source (lines 1296–1330)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1296-source
      relatedIds: []
    - id: live-androidx-menu-lines-1331
      title: Material 3 Menu source (lines 1331–1365)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1331-source
      relatedIds: []
    - id: live-androidx-menu-lines-1366
      title: Material 3 Menu source (lines 1366–1400)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1366-source
      relatedIds: []
    - id: live-androidx-menu-lines-1401
      title: Material 3 Menu source (lines 1401–1435)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1401-source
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
    - id: live-androidx-menu-lines-1436
      title: Material 3 Menu source (lines 1436–1470)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1436-source
      relatedIds: []
    - id: live-androidx-menu-lines-1471
      title: Material 3 Menu source (lines 1471–1505)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1471-source
      relatedIds: []
    - id: live-androidx-menu-lines-1506
      title: Material 3 Menu source (lines 1506–1540)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1506-source
      relatedIds: []
    - id: live-androidx-menu-lines-1541
      title: Material 3 Menu source (lines 1541–1575)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1541-source
      relatedIds: []
    - id: live-androidx-menu-lines-1576
      title: Material 3 Menu source (lines 1576–1610)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1576-source
      relatedIds: []
    - id: live-androidx-menu-lines-1611
      title: Material 3 Menu source (lines 1611–1645)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1611-source
      relatedIds: []
    - id: live-androidx-menu-lines-1646
      title: Material 3 Menu source (lines 1646–1680)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1646-source
      relatedIds: []
    - id: live-androidx-menu-lines-1681
      title: Material 3 Menu source (lines 1681–1715)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1681-source
      relatedIds: []
    - id: live-androidx-menu-lines-1716
      title: Material 3 Menu source (lines 1716–1750)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1716-source
      relatedIds: []
    - id: live-androidx-menu-lines-1751
      title: Material 3 Menu source (lines 1751–1785)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1751-source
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
    - id: live-androidx-menu-lines-1786
      title: Material 3 Menu source (lines 1786–1820)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1786-source
      relatedIds: []
    - id: live-androidx-menu-lines-1821
      title: Material 3 Menu source (lines 1821–1855)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1821-source
      relatedIds: []
    - id: live-androidx-menu-lines-1856
      title: Material 3 Menu source (lines 1856–1890)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1856-source
      relatedIds: []
    - id: live-androidx-menu-lines-1891
      title: Material 3 Menu source (lines 1891–1925)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1891-source
      relatedIds: []
    - id: live-androidx-menu-lines-1926
      title: Material 3 Menu source (lines 1926–1960)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1926-source
      relatedIds: []
    - id: live-androidx-menu-lines-1961
      title: Material 3 Menu source (lines 1961–1995)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1961-source
      relatedIds: []
    - id: live-androidx-menu-lines-1996
      title: Material 3 Menu source (lines 1996–2030)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-1996-source
      relatedIds: []
    - id: live-androidx-menu-lines-2031
      title: Material 3 Menu source (lines 2031–2065)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2031-source
      relatedIds: []
    - id: live-androidx-menu-lines-2066
      title: Material 3 Menu source (lines 2066–2100)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2066-source
      relatedIds: []
    - id: live-androidx-menu-lines-2101
      title: Material 3 Menu source (lines 2101–2135)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2101-source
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
    - id: live-androidx-menu-lines-2136
      title: Material 3 Menu source (lines 2136–2170)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2136-source
      relatedIds: []
    - id: live-androidx-menu-lines-2171
      title: Material 3 Menu source (lines 2171–2205)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2171-source
      relatedIds: []
    - id: live-androidx-menu-lines-2206
      title: Material 3 Menu source (lines 2206–2240)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2206-source
      relatedIds: []
    - id: live-androidx-menu-lines-2241
      title: Material 3 Menu source (lines 2241–2275)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2241-source
      relatedIds: []
    - id: live-androidx-menu-lines-2276
      title: Material 3 Menu source (lines 2276–2310)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2276-source
      relatedIds: []
    - id: live-androidx-menu-lines-2311
      title: Material 3 Menu source (lines 2311–2345)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2311-source
      relatedIds: []
    - id: live-androidx-menu-lines-2346
      title: Material 3 Menu source (lines 2346–2380)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2346-source
      relatedIds: []
    - id: live-androidx-menu-lines-2381
      title: Material 3 Menu source (lines 2381–2415)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2381-source
      relatedIds: []
    - id: live-androidx-menu-lines-2416
      title: Material 3 Menu source (lines 2416–2450)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2416-source
      relatedIds: []
    - id: live-androidx-menu-lines-2451
      title: Material 3 Menu source (lines 2451–2452)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-menu-lines-2451-source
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

        disabledTextColor: Color,
        disabledLeadingIconColor: Color,
        disabledTrailingIconColor: Color,
        containerColor: Color,
        disabledContainerColor: Color,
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
     * the [Color.Unspecified] to mean “use the value from the source”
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

Sources: [live-androidx-menu-lines-1016-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1051–1085)

            textColor = textColor,
            leadingIconColor = leadingIconColor,
            trailingIconColor = trailingIconColor,
            disabledTextColor = disabledTextColor,
            disabledLeadingIconColor = disabledLeadingIconColor,
            disabledTrailingIconColor = disabledTrailingIconColor,
        )

    /**
     * Returns a copy of this [MenuItemColors], optionally overriding some of the values. This uses
     * the [Color.Unspecified] to mean “use the value from the source”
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

Sources: [live-androidx-menu-lines-1051-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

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

## Material 3 Menu source (lines 1086–1120)

        )

    /**
     * Returns a copy of this MenuItemColors, optionally overriding some of the values. This uses
     * the [Color.Unspecified] to mean “use the value from the source”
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


Sources: [live-androidx-menu-lines-1086-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1121–1155)

    /**
     * Represents the text color for a menu item, depending on its [enabled] state.
     *
     * @param enabled whether the menu item is enabled
     */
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

Sources: [live-androidx-menu-lines-1121-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1156–1190)

    @Stable
    internal fun containerColor(enabled: Boolean): Color {
        return if (enabled) containerColor else disabledContainerColor
    }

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

Sources: [live-androidx-menu-lines-1156-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1191–1225)

 * Represents the text, icon, and container colors used in a selectable [DropdownMenuItem] at
 * different states.
 *
 * When the item is disabled, disabled colors take priority over selected colors.
 *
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

Sources: [live-androidx-menu-lines-1191-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1226–1260)

    public val selectedTextColor: Color,
    public val selectedContainerColor: Color,
    public val selectedLeadingIconColor: Color,
    public val selectedTrailingContentColor: Color,
) {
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

Sources: [live-androidx-menu-lines-1226-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1261–1295)

        trailingContentColor: Color = this.trailingContentColor,
        disabledTextColor: Color = this.disabledTextColor,
        disabledContainerColor: Color = this.disabledContainerColor,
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

Sources: [live-androidx-menu-lines-1261-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1296–1330)

     * @param enabled whether the menu item is enabled
     * @param selected whether the menu item is selected
     */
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

Sources: [live-androidx-menu-lines-1296-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1331–1365)


    /**
     * Represents the trailing content color for a selectable menu item, depending on its [enabled]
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

Sources: [live-androidx-menu-lines-1331-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1366–1400)

            }
        } else {
            disabledContainerColor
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

Sources: [live-androidx-menu-lines-1366-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1401–1435)

        result = 31 * result + selectedTextColor.hashCode()
        result = 31 * result + selectedContainerColor.hashCode()
        result = 31 * result + selectedLeadingIconColor.hashCode()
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
    /** Returns a copy of this [MenuItemShapes], optionally overriding some of the values. */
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


Sources: [live-androidx-menu-lines-1401-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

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

## Material 3 Menu source (lines 1436–1470)

    override fun hashCode(): Int {
        var result = shape.hashCode()
        result = 31 * result + selectedShape.hashCode()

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
    /** Returns a copy of this [MenuGroupShapes], optionally overriding some of the values. */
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


Sources: [live-androidx-menu-lines-1436-source](https://android.googlesource.com/platform/frameworks/support/+/bbf94b294788974f0712fe76f3ba0860da8a07cd/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1471–1505)

    override fun hashCode(): Int {
        var result = shape.hashCode()
        result = 31 * result + inactiveShape.hashCode()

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

Sources: [live-androidx-menu-lines-1471-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1506–1540)

 */
@Immutable
public class MenuAnchorPosition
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

Sources: [live-androidx-menu-lines-1506-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1541–1575)

                        listOf(
                            bottomToAnchorTop,
                            topToAnchorBottom,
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

Sources: [live-androidx-menu-lines-1541-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1576–1610)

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

Sources: [live-androidx-menu-lines-1576-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1611–1645)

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

Sources: [live-androidx-menu-lines-1611-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1646–1680)

         *
         * This strategy positions the menu on the right side regardless of the layout direction.
         */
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

Sources: [live-androidx-menu-lines-1646-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1681–1715)

                        menuSize.height,
                    )
                },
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

Sources: [live-androidx-menu-lines-1681-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1716–1750)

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

Sources: [live-androidx-menu-lines-1716-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1751–1785)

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

Sources: [live-androidx-menu-lines-1751-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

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

## Material 3 Menu source (lines 1786–1820)

    }
}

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

Sources: [live-androidx-menu-lines-1786-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1821–1855)

    shape: Shape,
    containerColor: Color,
    tonalElevation: Dp,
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

Sources: [live-androidx-menu-lines-1821-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1856–1890)

                this.transformOrigin = transformOrigin()
            },
        shape = shape,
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

Sources: [live-androidx-menu-lines-1856-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1891–1925)

    val alpha by
        transition.animateFloat(transitionSpec = { alphaAnimationSpec }) { expanded ->
            if (expanded) ExpandedAlphaTarget else ClosedAlphaTarget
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

Sources: [live-androidx-menu-lines-1891-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1926–1960)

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

Sources: [live-androidx-menu-lines-1926-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1961–1995)

    trailingContent: @Composable (() -> Unit)?,
    enabled: Boolean,
    colors: SelectableMenuItemColors,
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

Sources: [live-androidx-menu-lines-1961-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 1996–2030)

    supportingText: @Composable (() -> Unit)?,
    leadingIcon: @Composable (() -> Unit)?,
    selectedLeadingIcon: @Composable (() -> Unit)?,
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

Sources: [live-androidx-menu-lines-1996-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2031–2065)

                hasTrailingIcon = hasTrailingContent,
            )
        } else {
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

Sources: [live-androidx-menu-lines-2031-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2066–2100)

                                        rawColor
                                    }
                                drawRect(color = color)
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

Sources: [live-androidx-menu-lines-2066-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2101–2135)

                                    WrappedLeadingIcon { leadingIcon() }
                                }
                            } else {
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

Sources: [live-androidx-menu-lines-2101-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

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

## Material 3 Menu source (lines 2136–2170)

                                    minWidth = SegmentedMenuTokens.ItemTrailingIconSize
                                ),
                            contentAlignment = Alignment.Center,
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

Sources: [live-androidx-menu-lines-2136-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2171–2205)

    }
}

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

Sources: [live-androidx-menu-lines-2171-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2206–2240)

                )
                .fillMaxWidth()
                // Preferred min and max width used during the intrinsic measurement.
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

Sources: [live-androidx-menu-lines-2206-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2241–2275)

                                } else {
                                    0.dp
                                },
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

Sources: [live-androidx-menu-lines-2241-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2276–2310)

        when {
            menuBounds.top >= anchorBounds.bottom -> 0f
            menuBounds.bottom <= anchorBounds.top -> 1f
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

Sources: [live-androidx-menu-lines-2276-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2311–2345)

private fun shapeByInteraction(
    shapes: MenuItemShapes,
    selected: Boolean,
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

Sources: [live-androidx-menu-lines-2311-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2346–2380)

            shapes.shape
        }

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


Sources: [live-androidx-menu-lines-2346-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2381–2415)

    constructor(spacing: Dp) : this(spacing, spacing)

    constructor(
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

Sources: [live-androidx-menu-lines-2381-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2416–2450)

}

internal val MenuHorizontalMargin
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

Sources: [live-androidx-menu-lines-2416-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 2451–2452)

internal const val ClosedAlphaTarget = 0f


Sources: [live-androidx-menu-lines-2451-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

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
 * @param checked whether this menu item is currently checked.
 * @param onCheckedChange called when this menu item is clicked, with the new checked state.
 * @param text text of the menu item.
 * @param shapes [MenuItemShapes] that will be used to resolve the shapes for this menu item. The
 *   shape of this item is determined by the value of [checked]. The shapes provided should be
 *   determined by the number of items in the group or menu as well as the item's position in the
 *   menu. Please use [MenuDefaults.leadingItemShape] for the first item in a list,
 *   [MenuDefaults.middleItemShape] for the middle items in a list, and
 *   [MenuDefaults.trailingItemShape] for the last item in a list.
 * @param modifier the [Modifier] to be applied to this menu item.

Sources: [live-androidx-menu-lines-491-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 526–560)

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
 * @param horizontalArrangement the horizontal arrangement of the menu item's children.
 * @param contentPadding the padding applied to the content of this menu item.
 * @param interactionSource an optional hoisted [MutableInteractionSource] for observing and
 *   emitting [Interaction]s for this menu item.
 *
 * @material3expressive
 */
@Deprecated(
    message = "Use CheckableDropdownMenuItem instead.",
    replaceWith =
        ReplaceWith(
            "CheckableDropdownMenuItem(checked = checked, onCheckedChange = onCheckedChange, text = text, shapes = shapes, modifier = modifier, leadingIcon = leadingIcon, checkedLeadingIcon = checkedLeadingIcon, trailingContent = trailingContent, supportingText = supportingText, enabled = enabled, colors = colors, horizontalArrangement = horizontalArrangement, contentPadding = contentPadding, interactionSource = interactionSource)"
        ),
    level = DeprecationLevel.HIDDEN,
)
@ExperimentalMaterial3ExpressiveApi
@JvmName("DropdownMenuItemChecked")
@Composable
public fun DropdownMenuItem(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    text: @Composable () -> Unit,
    shapes: MenuItemShapes,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,

Sources: [live-androidx-menu-lines-526-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 561–595)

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

Sources: [live-androidx-menu-lines-561-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 596–630)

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

Sources: [live-androidx-menu-lines-596-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 631–665)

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

Sources: [live-androidx-menu-lines-631-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 666–700)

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

Sources: [live-androidx-menu-lines-666-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 701–735)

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

Sources: [live-androidx-menu-lines-701-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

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
 *   menu. Please use [MenuDefaults.leadingItemShape] for the first item in a list,
 *   [MenuDefaults.middleItemShape] for the middle items in a list, and
 *   [MenuDefaults.trailingItemShape] for the last item in a list.
 * @param modifier the [Modifier] to be applied to this menu item.
 * @param leadingIcon optional leading icon to be displayed when the item is unselected.
 * @param selectedLeadingIcon optional leading icon to be displayed when the item is selected.
 * @param trailingContent optional trailing content to be displayed at the end of the item's text.

Sources: [live-androidx-menu-lines-736-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 771–805)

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
@Deprecated(
    message = "Use SelectableDropdownMenuItem instead.",
    replaceWith =
        ReplaceWith(
            "SelectableDropdownMenuItem(selected = selected, onClick = onClick, text = text, shapes = shapes, modifier = modifier, leadingIcon = leadingIcon, selectedLeadingIcon = selectedLeadingIcon, trailingContent = trailingContent, supportingText = supportingText, enabled = enabled, colors = colors, horizontalArrangement = horizontalArrangement, contentPadding = contentPadding, interactionSource = interactionSource)"
        ),
    level = DeprecationLevel.HIDDEN,
)
@ExperimentalMaterial3ExpressiveApi
@JvmName("DropdownMenuItemSelected")
@Composable
public fun DropdownMenuItem(
    selected: Boolean,
    onClick: () -> Unit,
    text: @Composable () -> Unit,
    shapes: MenuItemShapes,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable (() -> Unit)? = null,
    selectedLeadingIcon: @Composable (() -> Unit)? = null,
    trailingContent: @Composable (() -> Unit)? = null,
    supportingText: @Composable (() -> Unit)? = null,

Sources: [live-androidx-menu-lines-771-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 806–840)

    enabled: Boolean = true,
    colors: SelectableMenuItemColors = MenuDefaults.selectableItemColors(),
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

Sources: [live-androidx-menu-lines-806-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 841–875)

 *
 * ![Dropdown menu
 * image](https://developer.android.com/images/reference/androidx/compose/material3/exposed-dropdown-menu-selectable-items.png)
 *
 * Example usage:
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

Sources: [live-androidx-menu-lines-841-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 876–910)

    selectedLeadingIcon: @Composable (() -> Unit)? = null,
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

Sources: [live-androidx-menu-lines-876-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 911–945)

 * @param trailingIconColor the trailing icon color of this [DropdownMenuItem] when enabled and
 *   unselected / unchecked.
 * @param disabledTextColor the text color of this [DropdownMenuItem] when not enabled
 * @param disabledLeadingIconColor the leading icon color of this [DropdownMenuItem] when not
 *   enabled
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

Sources: [live-androidx-menu-lines-911-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 946–980)

    public val selectedTextColor: Color
        get() = textColor

    /** The leading icon color of this menu item when enabled and selected. */
    @Deprecated("Use SelectableMenuItemColors instead.")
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

Sources: [live-androidx-menu-lines-946-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)

## Material 3 Menu source (lines 981–1015)

    ) {
        this.containerColor = containerColor
        this.disabledContainerColor = disabledContainerColor
    }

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

Sources: [live-androidx-menu-lines-981-source](https://android.googlesource.com/platform/frameworks/support/+/d319c55594ff1604ca85a1e85cb608a26c34c792/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt)
