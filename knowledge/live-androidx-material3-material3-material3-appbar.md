---
type: reference
title: androidx.compose.material3 AppBar.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material3-material3-material3-appbar-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1
    endLine: 35
    sha256: c60c71da3ccf9d77958b5bf6d600ee915ee3575b22d83e97e4471218f1b00573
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
      import androidx.compose.animation.core.AnimationSpec
      import androidx.compose.animation.core.AnimationState
      import androidx.compose.animation.core.CubicBezierEasing
      import androidx.compose.animation.core.DecayAnimationSpec
      import androidx.compose.animation.core.FastOutLinearInEasing
      import androidx.compose.animation.core.animateDecay
      import androidx.compose.animation.core.animateTo
      import androidx.compose.animation.rememberSplineBasedDecay
      import androidx.compose.foundation.gestures.Orientation
      import androidx.compose.foundation.gestures.ScrollableState
      import androidx.compose.foundation.gestures.draggable
      import androidx.compose.foundation.gestures.rememberDraggableState
      import androidx.compose.foundation.layout.Arrangement
      import androidx.compose.foundation.layout.Box
      import androidx.compose.foundation.layout.Column
      import androidx.compose.foundation.layout.PaddingValues
  - id: live-androidx-material3-material3-material3-appbar-lines-1003-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1003
    endLine: 1037
    sha256: 1df8359b6797ce860a4a46d99959e694dce9df00688f82f9886c9d8f7ce00d13
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * Also see [NavigationBar].
       *
       * @param actions the icon content of this BottomAppBar. The default layout here is a [Row], so
       *   content inside will be placed horizontally.
       * @param modifier the [Modifier] to be applied to this BottomAppBar
       * @param floatingActionButton optional floating action button at the end of this BottomAppBar
       * @param containerColor the color used for the background of this BottomAppBar. Use
       *   [Color.Transparent] to have no color.
       * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
       *   the matching content color for [containerColor], or to the current [LocalContentColor] if
       *   [containerColor] is not a color from the theme.
       * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
       *   overlay is applied on top of the container. A higher tonal elevation value will result in a
       *   darker color in light theme and lighter color in dark theme. See also: [Surface].
       * @param contentPadding the padding applied to the content of this BottomAppBar
       * @param windowInsets a window insets that app bar will respect.
       */
      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BottomAppBar(
          actions: @Composable RowScope.() -> Unit,
          modifier: Modifier = Modifier,
          floatingActionButton: @Composable (() -> Unit)? = null,
          containerColor: Color = BottomAppBarDefaults.containerColor,
          contentColor: Color = contentColorFor(containerColor),
          tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
          contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
          windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
      ): Unit =
          BottomAppBar(
              actions = actions,
              modifier = modifier,
              floatingActionButton = floatingActionButton,
              containerColor = containerColor,
              contentColor = contentColor,
  - id: live-androidx-material3-material3-material3-appbar-lines-1038-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1038
    endLine: 1072
    sha256: e26e03bed7ccb7a1adc8fbe0edcec98f931842e7f4d3fdd8c6c33eb8141d1f41
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              tonalElevation = tonalElevation,
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              scrollBehavior = null,
          )

      /**
       * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
       *
       * A bottom app bar displays navigation and key actions at the bottom of small screens.
       *
       * ![Bottom app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
       *
       * @sample androidx.compose.material3.samples.SimpleBottomAppBar
       *
       * It can optionally display a [FloatingActionButton] embedded at the end of the [BottomAppBar].
       *
       * @sample androidx.compose.material3.samples.BottomAppBarWithFAB
       *
       * A bottom app bar that uses a [BottomAppBarScrollBehavior] to customize its nested scrolling
       * behavior when working in conjunction with scrolling content looks like:
       *
       * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBar
       *
       * Also see [NavigationBar].
       *
       * @param actions the icon content of this [BottomAppBar]. The default layout here is a [Row], so
       *   content inside will be placed horizontally.
       * @param modifier the [Modifier] to be applied to this [BottomAppBar]
       * @param floatingActionButton optional floating action button at the end of this [BottomAppBar]
       * @param containerColor the color used for the background of this [BottomAppBar]. Use
       *   [Color.Transparent] to have no color.
       * @param contentColor the preferred color for content inside this [BottomAppBar]. Defaults to
       *   either the matching content color for [containerColor], or to the current [LocalContentColor]
  - id: live-androidx-material3-material3-material3-appbar-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 106
    endLine: 140
    sha256: 3dc3eb8c50f578668ffd12612ea22eb33d6d02815bcd229e8df89d0dffb0c69a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.platform.InspectorInfo
      import androidx.compose.ui.platform.LocalDensity
      import androidx.compose.ui.semantics.clearAndSetSemantics
      import androidx.compose.ui.semantics.isTraversalGroup
      import androidx.compose.ui.semantics.semantics
      import androidx.compose.ui.text.TextStyle
      import androidx.compose.ui.unit.Constraints
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.unit.Velocity
      import androidx.compose.ui.unit.dp
      import androidx.compose.ui.unit.isFinite
      import androidx.compose.ui.unit.isSpecified
      import androidx.compose.ui.util.fastFirst
      import androidx.compose.ui.util.fastMaxOfOrNull
      import androidx.compose.ui.util.fastSumBy
      import kotlin.math.abs
      import kotlin.math.absoluteValue
      import kotlin.math.max
      import kotlin.math.roundToInt

      /**
       * [Material Design small top app bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * This small TopAppBar has slots for a title, navigation icon, and actions.
       *
       * ![Small top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/small-top-app-bar.png)
       *
       * A simple top app bar looks like:
       *
       * @sample androidx.compose.material3.samples.SimpleTopAppBar
       *
  - id: live-androidx-material3-material3-material3-appbar-lines-1073-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1073
    endLine: 1107
    sha256: 1140e36956388e90fc23f259f5fc2a4e50c535a0e86272d72ab26f6c0b23120c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   if [containerColor] is not a color from the theme.
       * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
       *   overlay is applied on top of the container. A higher tonal elevation value will result in a
       *   darker color in light theme and lighter color in dark theme. See also: [Surface].
       * @param contentPadding the padding applied to the content of this [BottomAppBar]
       * @param windowInsets a window insets that app bar will respect.
       * @param scrollBehavior a [BottomAppBarScrollBehavior] which holds various offset values that will
       *   be applied by this bottom app bar to set up its height. A scroll behavior is designed to work
       *   in conjunction with a scrolled content to change the bottom app bar appearance as the content
       *   scrolls. Note that the bottom app bar will not react to scrolling in case a touch exploration
       *   service (e.g., TalkBack) is active. See [BottomAppBarScrollBehavior.nestedScrollConnection].
       */
      @Composable
      public fun BottomAppBar(
          actions: @Composable RowScope.() -> Unit,
          modifier: Modifier = Modifier,
          floatingActionButton: @Composable (() -> Unit)? = null,
          containerColor: Color = BottomAppBarDefaults.containerColor,
          contentColor: Color = contentColorFor(containerColor),
          tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
          contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
          windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
          scrollBehavior: BottomAppBarScrollBehavior? = null,
      ): Unit =
          BottomAppBar(
              modifier = modifier,
              containerColor = containerColor,
              contentColor = contentColor,
              tonalElevation = tonalElevation,
              windowInsets = windowInsets,
              contentPadding = contentPadding,
              scrollBehavior = scrollBehavior,
          ) {
              Row(
                  modifier = Modifier.weight(1f),
  - id: live-androidx-material3-material3-material3-appbar-lines-1108-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1108
    endLine: 1142
    sha256: 8c839806d3dba53316bec3ecc593c5759d4273ffb2e98e87accfb2777691fb13
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  horizontalArrangement = Arrangement.Start,
                  verticalAlignment = Alignment.CenterVertically,
                  content = actions,
              )
              if (floatingActionButton != null) {
                  Box(
                      Modifier.fillMaxHeight()
                          .padding(top = FABVerticalPadding, end = FABHorizontalPadding),
                      contentAlignment = Alignment.TopStart,
                  ) {
                      floatingActionButton()
                  }
              }
          }

      /**
       * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
       *
       * A bottom app bar displays navigation and key actions at the bottom of small screens.
       *
       * ![Bottom app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
       *
       * If you are interested in displaying a [FloatingActionButton], consider using another overload.
       *
       * Also see [NavigationBar].
       *
       * @param modifier the [Modifier] to be applied to this BottomAppBar
       * @param containerColor the color used for the background of this BottomAppBar. Use
       *   [Color.Transparent] to have no color.
       * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
       *   the matching content color for [containerColor], or to the current [LocalContentColor] if
       *   [containerColor] is not a color from the theme.
       * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
       *   overlay is applied on top of the container. A higher tonal elevation value will result in a
  - id: live-androidx-material3-material3-material3-appbar-lines-1143-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1143
    endLine: 1177
    sha256: 37766e6b748285d72ed4737299b4707793c5fe63f8ab89906586d648c53146ff
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   darker color in light theme and lighter color in dark theme. See also: [Surface].
       * @param contentPadding the padding applied to the content of this BottomAppBar
       * @param windowInsets a window insets that app bar will respect.
       * @param content the content of this BottomAppBar. The default layout here is a [Row], so content
       *   inside will be placed horizontally.
       */
      @Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun BottomAppBar(
          modifier: Modifier = Modifier,
          containerColor: Color = BottomAppBarDefaults.containerColor,
          contentColor: Color = contentColorFor(containerColor),
          tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
          contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
          windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
          content: @Composable RowScope.() -> Unit,
      ): Unit =
          BottomAppBar(
              modifier = modifier,
              containerColor = containerColor,
              contentColor = contentColor,
              tonalElevation = tonalElevation,
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              scrollBehavior = null,
              content = content,
          )

      /**
       * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
       *
       * A bottom app bar displays navigation and key actions at the bottom of small screens.
       *
       * ![Bottom app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
  - id: live-androidx-material3-material3-material3-appbar-lines-1178-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1178
    endLine: 1212
    sha256: b3c6d273c602c302470e359a44358914b7f95d0d5e7598022920f9589128f4c8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * If you are interested in displaying a [FloatingActionButton], consider using another overload.
       *
       * Also see [NavigationBar].
       *
       * @param modifier the [Modifier] to be applied to this BottomAppBar
       * @param containerColor the color used for the background of this BottomAppBar. Use
       *   [Color.Transparent] to have no color.
       * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
       *   the matching content color for [containerColor], or to the current [LocalContentColor] if
       *   [containerColor] is not a color from the theme.
       * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
       *   overlay is applied on top of the container. A higher tonal elevation value will result in a
       *   darker color in light theme and lighter color in dark theme. See also: [Surface].
       * @param contentPadding the padding applied to the content of this BottomAppBar
       * @param windowInsets a window insets that app bar will respect.
       * @param scrollBehavior a [BottomAppBarScrollBehavior] which holds various offset values that will
       *   be applied by this bottom app bar to set up its height. A scroll behavior is designed to work
       *   in conjunction with a scrolled content to change the bottom app bar appearance as the content
       *   scrolls. Note that the bottom app bar will not react to scrolling in case a touch exploration
       *   service (e.g., TalkBack) is active. See [BottomAppBarScrollBehavior.nestedScrollConnection].
       * @param content the content of this BottomAppBar. The default layout here is a [Row], so content
       *   inside will be placed horizontally.
       */
      @Composable
      public fun BottomAppBar(
          modifier: Modifier = Modifier,
          containerColor: Color = BottomAppBarDefaults.containerColor,
          contentColor: Color = contentColorFor(containerColor),
          tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
          contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
          windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
          scrollBehavior: BottomAppBarScrollBehavior? = null,
          content: @Composable RowScope.() -> Unit,
      ) {
  - id: live-androidx-material3-material3-material3-appbar-lines-1213-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1213
    endLine: 1247
    sha256: aa50a0efddff068d003ab508cf64e22c6b0a01cb41d98f0bf75f99d331112de3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          BottomAppBarLayout(
              containerHeight = BottomAppBarTokens.ContainerHeight,
              horizontalArrangement = Arrangement.Start,
              modifier = modifier,
              containerColor = containerColor,
              contentColor = contentColor,
              tonalElevation = tonalElevation,
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              scrollBehavior = scrollBehavior,
              content = content,
          )
      }

      // TODO missing image of the flexible bottom app bar.
      /**
       * [Material Design flexible bottom app
       * bar](https://m3.material.io/components/bottom-app-bar/overview)
       *
       * A flexible bottom app bar displays navigation and key actions at the bottom of small screens.
       *
       * This variation of the Bottom app bar has a [horizontalArrangement] parameter for controlling the
       * way the content is arranged. Also, it allows more flexibility in controlling the bar's expanded
       * height with an [expandedHeight] value.
       *
       * If you are interested in displaying a [FloatingActionButton], consider using another overload
       * that takes a [FloatingActionButton] parameter.
       *
       * Also see [NavigationBar].
       *
       * A flexible bottom app bar can be configured with a [horizontalArrangement], and can optionally
       * use a [BottomAppBarScrollBehavior] to collapse or expand on scroll:
       *
       * A bottom app bar with an actions row that automatically handles overflow when items do not fit:
       *
  - id: live-androidx-material3-material3-material3-appbar-lines-1248-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1248
    endLine: 1282
    sha256: 78e7a2433a25fc378a750a2d3baa5761caf2921599777746ff6473102d0edfa2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @sample androidx.compose.material3.samples.BottomAppBarWithOverflow
       *
       * A bottom app bar collapsing on scroll, with items spaced around:
       *
       * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarSpacedAround
       *
       * A bottom app bar collapsing on scroll, with items spaced between:
       *
       * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarSpacedBetween
       *
       * A bottom app bar collapsing on scroll, with items spaced evenly:
       *
       * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarSpacedEvenly
       *
       * A bottom app bar collapsing on scroll, with items in a fixed arrangement:
       *
       * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarFixed
       *
       * A bottom app bar collapsing on scroll, with items in a fixed arrangement and a custom color:
       *
       * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarFixedVibrant
       * @param modifier the [Modifier] to be applied to this BottomAppBar
       * @param containerColor the color used for the background of this BottomAppBar. Use
       *   [Color.Transparent] to have no color.
       * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
       *   the matching content color for [containerColor], or to the current [LocalContentColor] if
       *   [containerColor] is not a color from the theme.
       * @param contentPadding the padding applied to the content of this BottomAppBar
       * @param horizontalArrangement the horizontal arrangement of the content inside this BottomAppBar
       * @param expandedHeight the height of this bottom bar when fully expanded, or its minimum expanded
       *   height when [maxExpandedHeight] allows growth beyond this value. This height includes
       *   [contentPadding] and excludes [windowInsets] (which are added on top of the bar height). If a
       *   [scrollBehavior] is provided, the bar collapses and expands based on scrolling. This [Dp] value
       *   must be specified, finite, and greater than zero; otherwise,
       *   [BottomAppBarDefaults.FlexibleBottomAppBarHeight] is used.
  - id: live-androidx-material3-material3-material3-appbar-lines-1283-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1283
    endLine: 1314
    sha256: d4dc92f5d90a926cb749f85fde133c31d739c80510a3830bc664af640b809c5a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param windowInsets a window insets that app bar will respect.
       * @param scrollBehavior a [BottomAppBarScrollBehavior] which holds various offset values that will
       *   be applied by this bottom app bar to set up its height. A scroll behavior is designed to work
       *   in conjunction with a scrolled content to change the bottom app bar appearance as the content
       *   scrolls. Note that the bottom app bar will not react to scrolling in case a touch exploration
       *   service (e.g., TalkBack) is active. See [BottomAppBarScrollBehavior.nestedScrollConnection].
       * @param maxExpandedHeight the maximum height this bottom bar can grow to when expanded to fit its
       *   content (for example, under large font scaling). Like [expandedHeight], this height includes
       *   [contentPadding] and excludes [windowInsets]. Defaults to the resolved [expandedHeight],
       *   keeping the bar at a fixed height. Pass [Dp.Unspecified] or [Dp.Infinity] to allow unbounded
       *   content-driven growth above the resolved [expandedHeight]. Non-positive values or values less
       *   than the resolved [expandedHeight] are coerced to the resolved [expandedHeight]. Note that when
       *   [maxExpandedHeight] allows growth, children using
       *   [androidx.compose.foundation.layout.fillMaxHeight] (including [VerticalDivider]) will stretch
       *   up to [maxExpandedHeight], or fill all available screen height when unbounded, unless given an
       *   explicit height.
       * @param content the content of this BottomAppBar. The default layout here is a [Row], so content
       *   inside will be placed horizontally.
       *
       * @material3expressive
       */
      @Composable
      public fun FlexibleBottomAppBar(
          modifier: Modifier = Modifier,
          containerColor: Color = BottomAppBarDefaults.containerColor,
          contentColor: Color = contentColorFor(containerColor),
          contentPadding: PaddingValues = BottomAppBarDefaults.FlexibleContentPadding,
          horizontalArrangement: Arrangement.Horizontal =
              BottomAppBarDefaults.FlexibleHorizontalArrangement,
          expandedHeight: Dp = BottomAppBarDefaults.FlexibleBottomAppBarHeight,
          windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
          scrollBehavior: BottomAppBarScrollBehavior? = null,
  - id: live-androidx-material3-material3-material3-appbar-lines-1315-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1315
    endLine: 1349
    sha256: af240fbffbaf8bbbfd47c49ca1382408dc0e1e70b93c507c633671cd1afaa152
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          maxExpandedHeight: Dp =
              if (expandedHeight.isFinite && expandedHeight.isSpecified && expandedHeight > 0.dp) {
                  expandedHeight
              } else {
                  BottomAppBarDefaults.FlexibleBottomAppBarHeight
              },
          content: @Composable RowScope.() -> Unit,
      ) {
          val minContainerHeight =
              if (expandedHeight.isFinite && expandedHeight.isSpecified && expandedHeight > 0.dp) {
                  expandedHeight
              } else {
                  BottomAppBarDefaults.FlexibleBottomAppBarHeight
              }
          val maxContainerHeight =
              when {
                  maxExpandedHeight == Dp.Unspecified || maxExpandedHeight == Dp.Infinity -> Dp.Infinity
                  maxExpandedHeight.isFinite && maxExpandedHeight > 0.dp ->
                      maxExpandedHeight.coerceAtLeast(minContainerHeight)
                  else -> minContainerHeight
              }
          BottomAppBarLayout(
              containerHeight = minContainerHeight,
              maxContainerHeight = maxContainerHeight,
              horizontalArrangement = horizontalArrangement,
              modifier = modifier,
              containerColor = containerColor,
              contentColor = contentColor,
              tonalElevation = AppBarTokens.ContainerElevation,
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              scrollBehavior = scrollBehavior,
              content = content,
          )
      }
  - id: live-androidx-material3-material3-material3-appbar-lines-1350-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1350
    endLine: 1384
    sha256: 7458f9fd976285154b7b2a2da6be15ac6ec70b1337811888e379f83c89f5093a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      @Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
      @Composable
      public fun FlexibleBottomAppBar(
          modifier: Modifier = Modifier,
          containerColor: Color = BottomAppBarDefaults.containerColor,
          contentColor: Color = contentColorFor(containerColor),
          contentPadding: PaddingValues = BottomAppBarDefaults.FlexibleContentPadding,
          horizontalArrangement: Arrangement.Horizontal =
              BottomAppBarDefaults.FlexibleHorizontalArrangement,
          expandedHeight: Dp = BottomAppBarDefaults.FlexibleBottomAppBarHeight,
          windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
          scrollBehavior: BottomAppBarScrollBehavior? = null,
          content: @Composable RowScope.() -> Unit,
      ): Unit =
          FlexibleBottomAppBar(
              modifier = modifier,
              containerColor = containerColor,
              contentColor = contentColor,
              contentPadding = contentPadding,
              horizontalArrangement = horizontalArrangement,
              expandedHeight = expandedHeight,
              windowInsets = windowInsets,
              scrollBehavior = scrollBehavior,
              content = content,
          )

      @Composable
      private fun BottomAppBarLayout(
          containerHeight: Dp,
          horizontalArrangement: Arrangement.Horizontal,
          modifier: Modifier = Modifier,
          containerColor: Color,
          contentColor: Color,
          tonalElevation: Dp,
  - id: live-androidx-material3-material3-material3-appbar-lines-1385-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1385
    endLine: 1419
    sha256: 94774ae031cc2db7a1241070c5a53d4500da3118e98ae20beacfa6092b1678f1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          contentPadding: PaddingValues,
          windowInsets: WindowInsets,
          scrollBehavior: BottomAppBarScrollBehavior?,
          maxContainerHeight: Dp = containerHeight,
          content: @Composable RowScope.() -> Unit,
      ) {
          val touchExplorationServiceEnabled by rememberTouchExplorationService()
          val activeScrollBehavior = if (!touchExplorationServiceEnabled) scrollBehavior else null
          // Set up support for resizing the bottom app bar when vertically dragging the bar itself.
          val appBarDragModifier =
              if (activeScrollBehavior != null && !activeScrollBehavior.isPinned) {
                  Modifier.draggable(
                      orientation = Orientation.Vertical,
                      state =
                          rememberDraggableState { delta ->
                              activeScrollBehavior.state.heightOffset -= delta
                          },
                      onDragStopped = { velocity ->
                          settleAppBarBottom(
                              activeScrollBehavior.state,
                              velocity,
                              activeScrollBehavior.flingAnimationSpec,
                              activeScrollBehavior.snapAnimationSpec,
                          )
                      },
                  )
              } else {
                  Modifier
              }

          val heightModifier =
              if (maxContainerHeight == containerHeight) {
                  Modifier.height(containerHeight)
              } else {
                  Modifier.heightIn(
  - id: live-androidx-material3-material3-material3-appbar-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 141
    endLine: 175
    sha256: 8afeffcde81ee0a7fc31cfe9042a6d616f113bc50647aba39a69a66bfa90a807
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * A top app bar that uses a [PinnedScrollBehavior] to change its container color when content is
       * scrolled under it looks like:
       *
       * @sample androidx.compose.material3.samples.PinnedTopAppBar
       *
       * A top app bar that uses an [EnterAlwaysScrollBehavior] to collapse and expand as content is
       * scrolled looks like:
       *
       * @sample androidx.compose.material3.samples.EnterAlwaysTopAppBar
       * @param title the title to be displayed in the top app bar
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
       *   to collapse or expand, this value will represent the maximum height that the bar will be
       *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
       *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       */
      @Deprecated(
          message = "Deprecated in favor of TopAppBar with contentPadding parameter",
          level = DeprecationLevel.HIDDEN,
      )
      @OptIn(ExperimentalMaterial3Api::class)
      @Composable
      public fun TopAppBar(
          title: @Composable () -> Unit,
  - id: live-androidx-material3-material3-material3-appbar-lines-1420-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1420
    endLine: 1454
    sha256: 395181979e8647195be5ba26362a54e7d7e21f07edce07150abd423b7a6c8e69
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                      min = containerHeight,
                      max = if (maxContainerHeight.isFinite) maxContainerHeight else Dp.Unspecified,
                  )
              }

          val scrollModifier =
              if (activeScrollBehavior != null) {
                  BottomAppBarScrollBehaviorElement(activeScrollBehavior.state)
              } else {
                  Modifier
              }

          // Compose a Surface with a Row content.
          // The height of the app bar is determined by subtracting the bar's height offset from its
          // measured height.
          Surface(
              color = containerColor,
              contentColor = contentColor,
              tonalElevation = tonalElevation,
              // TODO(b/209583788): Consider adding a shape parameter if updated design guidance allows
              shape = BottomAppBarTokens.ContainerShape.value,
              modifier = modifier.then(scrollModifier).then(appBarDragModifier),
          ) {
              Row(
                  Modifier.fillMaxWidth()
                      .windowInsetsPadding(windowInsets)
                      .then(heightModifier)
                      .padding(contentPadding),
                  horizontalArrangement = horizontalArrangement,
                  verticalAlignment = Alignment.CenterVertically,
                  content = content,
              )
          }
      }
  - id: live-androidx-material3-material3-material3-appbar-lines-1455-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1455
    endLine: 1489
    sha256: 31633fcddcd9b302b327951fef48e3174efe766006ac27f9ee4d57fc08a39247
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private class BottomAppBarScrollBehaviorElement(private val state: BottomAppBarState) :
          ModifierNodeElement<BottomAppBarScrollBehaviorNode>() {

          override fun create(): BottomAppBarScrollBehaviorNode = BottomAppBarScrollBehaviorNode(state)

          override fun update(node: BottomAppBarScrollBehaviorNode) {
              node.state = state
          }

          override fun InspectorInfo.inspectableProperties() {
              name = "bottomAppBarScrollBehavior"
              properties["state"] = state
          }

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other !is BottomAppBarScrollBehaviorElement) return false
              return state == other.state
          }

          override fun hashCode(): Int = state.hashCode()
      }

      private class BottomAppBarScrollBehaviorNode(var state: BottomAppBarState) :
          LayoutModifierNode, Modifier.Node() {

          override fun MeasureScope.measure(
              measurable: Measurable,
              constraints: Constraints,
          ): MeasureResult {
              val placeable = measurable.measure(constraints)

              // Sets the app bar's height offset limit to collapse the entire bar's height when
              // content is scrolled. When height changes dynamically, preserve a fully collapsed bar
              // and clamp heightOffset within [heightOffsetLimit, 0f].
  - id: live-androidx-material3-material3-material3-appbar-lines-1490-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1490
    endLine: 1524
    sha256: e4f6a691b08f3a5b40b5c09026874787e13bae1155d3960348f253234b05afde
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              if (!isLookingAhead) {
                  Snapshot.withoutReadObservation {
                      val newLimit = if (placeable.height == 0) 0f else -placeable.height.toFloat()
                      val oldLimit = state.heightOffsetLimit
                      if (oldLimit != newLimit) {
                          val currentOffset = state.heightOffset
                          val wasCollapsed =
                              oldLimit < 0f && oldLimit != -Float.MAX_VALUE && currentOffset <= oldLimit
                          state.heightOffsetLimit = newLimit
                          val updatedOffset = state.heightOffset
                          if (wasCollapsed) {
                              if (updatedOffset != newLimit) {
                                  state.heightOffset = newLimit
                              }
                          } else if (!updatedOffset.isNaN()) {
                              val clampedOffset = updatedOffset.coerceIn(newLimit, 0f)
                              if (clampedOffset != updatedOffset) {
                                  state.heightOffset = clampedOffset
                              }
                          }
                      }
                  }
              }

              val layoutHeight = (placeable.height + state.heightOffset).coerceAtLeast(0f).roundToInt()
              return layout(placeable.width, layoutHeight) { placeable.place(0, 0) }
          }

          override fun IntrinsicMeasureScope.minIntrinsicWidth(
              measurable: IntrinsicMeasurable,
              height: Int,
          ): Int = measurable.minIntrinsicWidth(height)

          override fun IntrinsicMeasureScope.maxIntrinsicWidth(
              measurable: IntrinsicMeasurable,
  - id: live-androidx-material3-material3-material3-appbar-lines-1525-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1525
    endLine: 1559
    sha256: ff4f50cc1a10ef74fd27747a8c6570f89666099ed023377d68931456929b07c0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              height: Int,
          ): Int = measurable.maxIntrinsicWidth(height)

          override fun IntrinsicMeasureScope.minIntrinsicHeight(
              measurable: IntrinsicMeasurable,
              width: Int,
          ): Int = measurable.minIntrinsicHeight(width)

          override fun IntrinsicMeasureScope.maxIntrinsicHeight(
              measurable: IntrinsicMeasurable,
              width: Int,
          ): Int = measurable.maxIntrinsicHeight(width)
      }

      /**
       * A [TopAppBarScrollBehavior] defines how an app bar should behave when the content under it is
       * scrolled.
       *
       * @see [TopAppBarDefaults.pinnedScrollBehavior]
       * @see [TopAppBarDefaults.enterAlwaysScrollBehavior]
       * @see [TopAppBarDefaults.exitUntilCollapsedScrollBehavior]
       */
      @Stable
      public interface TopAppBarScrollBehavior {

          /**
           * A [TopAppBarState] that is attached to this behavior and is read and updated when scrolling
           * happens.
           */
          public val state: TopAppBarState

          /**
           * Indicates whether the top app bar is pinned.
           *
           * A pinned app bar will stay fixed in place when content is scrolled and will not react to any
  - id: live-androidx-material3-material3-material3-appbar-lines-1560-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1560
    endLine: 1594
    sha256: 0f3195a30eae17332f326d0a38b2f5b7053abfd3849c65605ab048fc4873a33f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * drag gestures.
           */
          public val isPinned: Boolean

          /**
           * An optional [AnimationSpec] that defines how the top app bar snaps to either fully collapsed
           * or fully extended state when a fling or a drag scrolled it into an intermediate position. If
           * `null` is provided, the app bar will not snap and will remain in its current state.
           */
          public val snapAnimationSpec: AnimationSpec<Float>?

          /**
           * An optional [DecayAnimationSpec] that defines how to fling the top app bar when the user
           * flings the app bar itself, or the scrollable content. If `null` is provided, the app bar will
           * not continue to animate its height based on the scroll velocity.
           */
          public val flingAnimationSpec: DecayAnimationSpec<Float>?

          /**
           * A [NestedScrollConnection] that should be attached to a
           * [androidx.compose.ui.input.nestedscroll.nestedScroll] in order to keep track of the scroll
           * events.
           */
          public val nestedScrollConnection: NestedScrollConnection
      }

      /** Contains default values used for the top app bar implementations. */
      public object TopAppBarDefaults {

          /**
           * Creates a [TopAppBarColors] for small [TopAppBar]. The default implementation animates
           * between the provided colors according to the Material Design specification.
           */
          @Composable
          public fun topAppBarColors(): TopAppBarColors = MaterialTheme.colorScheme.defaultTopAppBarColors
  - id: live-androidx-material3-material3-material3-appbar-lines-1595-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1595
    endLine: 1629
    sha256: c15d57c3d71fae6b6582e41ab687493c07c00844941555df3959ebc447bb75c1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          /**
           * Creates a [TopAppBarColors] for small [TopAppBar]. The default implementation animates
           * between the provided colors according to the Material Design specification.
           *
           * @param containerColor the container color
           * @param scrolledContainerColor the container color when content is scrolled behind it
           * @param navigationIconContentColor the content color used for the navigation icon
           * @param titleContentColor the content color used for the title
           * @param actionIconContentColor the content color used for actions
           * @param subtitleContentColor the content color used for the subtitle
           * @return the resulting [TopAppBarColors] used for the top app bar
           */
          @Composable
          public fun topAppBarColors(
              containerColor: Color = Color.Unspecified,
              scrolledContainerColor: Color = Color.Unspecified,
              navigationIconContentColor: Color = Color.Unspecified,
              titleContentColor: Color = Color.Unspecified,
              actionIconContentColor: Color = Color.Unspecified,
              subtitleContentColor: Color = Color.Unspecified,
          ): TopAppBarColors =
              MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
                  containerColor,
                  scrolledContainerColor,
                  navigationIconContentColor,
                  titleContentColor,
                  actionIconContentColor,
                  subtitleContentColor,
              )

          /**
           * Creates a [TopAppBarColors] for small [TopAppBar]. The default implementation animates
           * between the provided colors according to the Material Design specification.
           *
  - id: live-androidx-material3-material3-material3-appbar-lines-1630-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1630
    endLine: 1664
    sha256: 7ddcf92f3574eb50ff68795173811ead66bba0b1d03fec20acbef271a77e26f3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @param containerColor the container color
           * @param scrolledContainerColor the container color when content is scrolled behind it
           * @param navigationIconContentColor the content color used for the navigation icon
           * @param titleContentColor the content color used for the title
           * @param actionIconContentColor the content color used for actions
           * @return the resulting [TopAppBarColors] used for the top app bar
           */
          @Deprecated(
              "Maintained for binary compatibility in favor of topAppBarColors with subtitleContentColor",
              level = DeprecationLevel.HIDDEN,
          )
          @Composable
          public fun topAppBarColors(
              containerColor: Color = Color.Unspecified,
              scrolledContainerColor: Color = Color.Unspecified,
              navigationIconContentColor: Color = Color.Unspecified,
              titleContentColor: Color = Color.Unspecified,
              actionIconContentColor: Color = Color.Unspecified,
          ): TopAppBarColors =
              topAppBarColors(
                  containerColor = containerColor,
                  scrolledContainerColor = scrolledContainerColor,
                  navigationIconContentColor = navigationIconContentColor,
                  titleContentColor = titleContentColor,
                  actionIconContentColor = actionIconContentColor,
                  subtitleContentColor = titleContentColor,
              )

          internal val ColorScheme.defaultTopAppBarColors: TopAppBarColors
              get() {
                  return defaultTopAppBarColorsCached
                      ?: TopAppBarColors(
                              containerColor = fromToken(AppBarTokens.ContainerColor),
                              scrolledContainerColor = fromToken(AppBarTokens.OnScrollContainerColor),
                              navigationIconContentColor = fromToken(AppBarTokens.LeadingIconColor),
  - id: live-androidx-material3-material3-material3-appbar-lines-1665-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1665
    endLine: 1699
    sha256: a559ee6ca505141b24b7890527551c79c994e93adee5435287afe55974503dd5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              titleContentColor = fromToken(AppBarTokens.TitleColor),
                              actionIconContentColor = fromToken(AppBarTokens.TrailingIconColor),
                              subtitleContentColor = fromToken(AppBarTokens.SubtitleColor),
                          )
                          .also { defaultTopAppBarColorsCached = it }
              }

          /** Default padding used for [TopAppBar] content */
          public val ContentPadding: PaddingValues = PaddingValues(all = 0.dp)

          /** Default insets to be used and consumed by the top app bars */
          public val windowInsets: WindowInsets
              @Composable
              get() =
                  WindowInsets.systemBarsForVisualComponents.only(
                      WindowInsetsSides.Horizontal + WindowInsetsSides.Top
                  )

          /**
           * Default [AnimationSpec] that defines how the top app bar snaps to either fully collapsed or
           * fully extended state when a fling or a drag scrolled it into an intermediate position.
           */
          public val snapAnimationSpec: AnimationSpec<Float>
              @Composable get() = MotionSchemeKeyTokens.DefaultEffects.value()

          /**
           * Default [DecayAnimationSpec] that defines how to fling the top app bar when the user flings
           * the app bar itself, or the scrollable content.
           */
          public val flingAnimationSpec: DecayAnimationSpec<Float>
              @Composable get() = rememberSplineBasedDecay()

          /**
           * Creates a [TopAppBarColors] for [CenterAlignedTopAppBar]s. The default implementation
           * animates between the provided colors according to the Material Design specification.
  - id: live-androidx-material3-material3-material3-appbar-lines-1700-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1700
    endLine: 1734
    sha256: 5c7d4a8beb022b488ec8d25e596133f14324691774d750d834fe52d6308ea3a5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           */
          @Deprecated(
              "Use topAppBarColors instead",
              replaceWith = ReplaceWith("topAppBarColors()"),
              DeprecationLevel.WARNING,
          )
          @Composable
          public fun centerAlignedTopAppBarColors(): TopAppBarColors =
              MaterialTheme.colorScheme.defaultTopAppBarColors

          /**
           * Creates a [TopAppBarColors] for [CenterAlignedTopAppBar]s. The default implementation
           * animates between the provided colors according to the Material Design specification.
           *
           * @param containerColor the container color
           * @param scrolledContainerColor the container color when content is scrolled behind it
           * @param navigationIconContentColor the content color used for the navigation icon
           * @param titleContentColor the content color used for the title
           * @param actionIconContentColor the content color used for actions
           * @return the resulting [TopAppBarColors] used for the top app bar
           */
          @Deprecated(
              "Use topAppBarColors instead",
              replaceWith =
                  ReplaceWith(
                      "topAppBarColors(containerColor, scrolledContainerColor, " +
                          "navigationIconContentColor, titleContentColor, actionIconContentColor)"
                  ),
              DeprecationLevel.WARNING,
          )
          @Composable
          public fun centerAlignedTopAppBarColors(
              containerColor: Color = Color.Unspecified,
              scrolledContainerColor: Color = Color.Unspecified,
              navigationIconContentColor: Color = Color.Unspecified,
  - id: live-androidx-material3-material3-material3-appbar-lines-1735-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1735
    endLine: 1769
    sha256: f50976fc659db1c618336857cb9a7e14e91aac6058034cd250710ee3b229d240
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              titleContentColor: Color = Color.Unspecified,
              actionIconContentColor: Color = Color.Unspecified,
          ): TopAppBarColors =
              MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
                  containerColor,
                  scrolledContainerColor,
                  navigationIconContentColor,
                  titleContentColor,
                  actionIconContentColor,
              )

          /**
           * Creates a [TopAppBarColors] for [MediumTopAppBar]s. The default implementation interpolates
           * between the provided colors as the top app bar scrolls according to the Material Design
           * specification.
           */
          @Deprecated(
              "Use topAppBarColors instead",
              replaceWith = ReplaceWith("topAppBarColors()"),
              DeprecationLevel.WARNING,
          )
          @Composable
          public fun mediumTopAppBarColors(): TopAppBarColors =
              MaterialTheme.colorScheme.defaultTopAppBarColors

          /**
           * Creates a [TopAppBarColors] for [MediumTopAppBar]s. The default implementation interpolates
           * between the provided colors as the top app bar scrolls according to the Material Design
           * specification.
           *
           * @param containerColor the container color
           * @param scrolledContainerColor the container color when content is scrolled behind it
           * @param navigationIconContentColor the content color used for the navigation icon
           * @param titleContentColor the content color used for the title
           * @param actionIconContentColor the content color used for actions
  - id: live-androidx-material3-material3-material3-appbar-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 176
    endLine: 210
    sha256: 2b3a8176fd3544648773390f2146c044d8fa6b8037d14c75e659de2a8e7209ce
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ): Unit =
          TopAppBar(
              title = title,
              modifier = modifier,
              navigationIcon = navigationIcon,
              actions = actions,
              expandedHeight = expandedHeight,
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
              contentPadding = TopAppBarDefaults.ContentPadding,
          )

      /**
       * [Material Design small top app bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * This small [TopAppBar] has slots for a title, navigation icon, and actions.
       *
       * ![Small top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/small-top-app-bar.png)
       *
       * A top app bar looks like:
       *
       * @sample androidx.compose.material3.samples.SimpleTopAppBar
       *
       * A top app bar that uses a [PinnedScrollBehavior] to change its container color when content is
  - id: live-androidx-material3-material3-material3-appbar-lines-1770-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1770
    endLine: 1804
    sha256: 59b58a84cd3b78a59cd1a39ab7fa75bbff4f4532b7b3f9d8bfb51e16b500ee41
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @return the resulting [TopAppBarColors] used for the top app bar
           */
          @Deprecated(
              "Use topAppBarColors instead",
              replaceWith =
                  ReplaceWith(
                      "topAppBarColors(containerColor, scrolledContainerColor, " +
                          "navigationIconContentColor, titleContentColor, actionIconContentColor)"
                  ),
              DeprecationLevel.WARNING,
          )
          @Composable
          public fun mediumTopAppBarColors(
              containerColor: Color = Color.Unspecified,
              scrolledContainerColor: Color = Color.Unspecified,
              navigationIconContentColor: Color = Color.Unspecified,
              titleContentColor: Color = Color.Unspecified,
              actionIconContentColor: Color = Color.Unspecified,
          ): TopAppBarColors =
              MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
                  containerColor,
                  scrolledContainerColor,
                  navigationIconContentColor,
                  titleContentColor,
                  actionIconContentColor,
              )

          /**
           * Creates a [TopAppBarColors] for [LargeTopAppBar]s. The default implementation interpolates
           * between the provided colors as the top app bar scrolls according to the Material Design
           * specification.
           */
          @Deprecated(
              "Use topAppBarColors instead",
              replaceWith = ReplaceWith("topAppBarColors()"),
  - id: live-androidx-material3-material3-material3-appbar-lines-1805-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1805
    endLine: 1839
    sha256: 9c5cb03b01203ca90f4af2c423fec01f6d8bf8098578407f5fc538c0157b1f8a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              DeprecationLevel.WARNING,
          )
          @Composable
          public fun largeTopAppBarColors(): TopAppBarColors =
              MaterialTheme.colorScheme.defaultTopAppBarColors

          /**
           * Creates a [TopAppBarColors] for [LargeTopAppBar]s. The default implementation interpolates
           * between the provided colors as the top app bar scrolls according to the Material Design
           * specification.
           *
           * @param containerColor the container color
           * @param scrolledContainerColor the container color when content is scrolled behind it
           * @param navigationIconContentColor the content color used for the navigation icon
           * @param titleContentColor the content color used for the title
           * @param actionIconContentColor the content color used for actions
           * @return the resulting [TopAppBarColors] used for the top app bar
           */
          @Deprecated(
              "Use topAppBarColors instead",
              replaceWith =
                  ReplaceWith(
                      "topAppBarColors(containerColor, scrolledContainerColor, " +
                          "navigationIconContentColor, titleContentColor, actionIconContentColor)"
                  ),
              DeprecationLevel.WARNING,
          )
          @Composable
          public fun largeTopAppBarColors(
              containerColor: Color = Color.Unspecified,
              scrolledContainerColor: Color = Color.Unspecified,
              navigationIconContentColor: Color = Color.Unspecified,
              titleContentColor: Color = Color.Unspecified,
              actionIconContentColor: Color = Color.Unspecified,
          ): TopAppBarColors =
  - id: live-androidx-material3-material3-material3-appbar-lines-1840-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1840
    endLine: 1874
    sha256: 338ad8335083bc94ccf72cf1bd301bb2592c7dfb48b7de88ce8f27cd586be8ba
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
                  containerColor,
                  scrolledContainerColor,
                  navigationIconContentColor,
                  titleContentColor,
                  actionIconContentColor,
              )

          /**
           * Returns a pinned [TopAppBarScrollBehavior] that tracks nested-scroll callbacks and updates
           * its [TopAppBarState.contentOffset] accordingly. Note: If your layout utilizes `reverseLayout`
           * or `reverseScrolling`, please use the overload that takes a [ScrollableState] parameter.
           *
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   pinned [TopAppBarScrollBehavior]
           */
          @Composable
          public fun pinnedScrollBehavior(
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
          ): TopAppBarScrollBehavior =
              remember(state, canScroll) { PinnedScrollBehavior(state = state, canScroll = canScroll) }

          /**
           * Returns a pinned [TopAppBarScrollBehavior] that tracks nested-scroll callbacks and updates
           * its [TopAppBarState.contentOffset] accordingly.
           *
           * This overload is intended for use cases where the scroll state is represented by a
           * [ScrollableState] (e.g. `LazyVerticalGrid`). It automatically determines if the content is at
           * the start by observing the scroll position of the provided [ScrollableState].
           *
  - id: live-androidx-material3-material3-material3-appbar-lines-1875-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1875
    endLine: 1909
    sha256: 30f6c9cb09693d40c10e770d54a3b0b499029e60ceddd9243d9e4834689c3af2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * A sample for a pinned small [TopAppBar] that is scrolled with a reversed [LazyVerticalGrid]:
           *
           * @sample androidx.compose.material3.samples.PinnedTopAppBarWithReversedLazyGrid
           *
           * A sample for a pinned small [TopAppBar] that is scrolled with a pre-scrolled [LazyColumn]:
           *
           * @sample androidx.compose.material3.samples.PinnedTopAppBarWithPreScrolledLazyColumn
           * @param scrollableState the [ScrollableState] of the scrollable container, used to determine
           *   if the content is at the start
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   pinned [TopAppBarScrollBehavior]
           */
          @Composable
          public fun pinnedScrollBehavior(
              scrollableState: ScrollableState,
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
          ): TopAppBarScrollBehavior {
              return remember(scrollableState, state, canScroll) {
                  PinnedScrollBehavior(
                      state = state,
                      canScroll = canScroll,
                      isScrollingContentAtStart = {
                          (scrollableState.scrollIndicatorState?.scrollOffset ?: 0) == 0
                      },
                  )
              }
          }

          /**
           * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
  - id: live-androidx-material3-material3-material3-appbar-lines-1910-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1910
    endLine: 1944
    sha256: 6501d277bfd2e5bd8e15a5f9c411b8945944bc3e552b3d92ebf266042375e0e1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
           * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
           * immediately appear when the content is pulled down. Note: If your layout utilizes
           * `reverseLayout` or `reverseScrolling`, please use the overload that takes a [ScrollableState]
           * parameter.
           *
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   [TopAppBarScrollBehavior]
           * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
           *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
           *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
           *   in its current state.
           * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
           *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
           *   provided, the app bar will not continue to animate its height based on the scroll velocity.
           */
          @Composable
          public fun enterAlwaysScrollBehavior(
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
              snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
              flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
          ): TopAppBarScrollBehavior =
              remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
                  EnterAlwaysScrollBehavior(
                      state = state,
                      snapAnimationSpec = snapAnimationSpec,
                      flingAnimationSpec = flingAnimationSpec,
                      canScroll = canScroll,
                  )
              }
  - id: live-androidx-material3-material3-material3-appbar-lines-1945-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1945
    endLine: 1979
    sha256: 8e04637e331c8790d527cb1f284f94bb1c446ba09bef621b499b9c2987a12826
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          /**
           * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
           * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
           * immediately appear when the content is pulled down.
           *
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   [EnterAlwaysScrollBehavior]
           * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
           *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
           *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
           *   in its current state.
           * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
           *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
           *   provided, the app bar will not continue to animate its height based on the scroll velocity.
           * @param reverseLayout indicates that this behavior is applied to a scrollable content that has
           *   a reversed direction of scrolling and layout
           */
          @Deprecated(
              message =
                  "Please use the enterAlwaysScrollBehavior() function that takes a scrollableState parameter.",
              replaceWith =
                  ReplaceWith(
                      "enterAlwaysScrollBehavior(scrollableState, state, canScroll, snapAnimationSpec, flingAnimationSpec)"
                  ),
              level = DeprecationLevel.WARNING,
          )
          @Composable
          public fun enterAlwaysScrollBehavior(
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
              snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
  - id: live-androidx-material3-material3-material3-appbar-lines-1980-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 1980
    endLine: 2014
    sha256: 5ee76d80f22eadc55c85c3d96f66810709f24376758913d8d422b274df3a5a37
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
              reverseLayout: Boolean = false,
          ): TopAppBarScrollBehavior =
              remember(state, canScroll, snapAnimationSpec, flingAnimationSpec, reverseLayout) {
                  LegacyEnterAlwaysScrollBehavior(
                      state = state,
                      snapAnimationSpec = snapAnimationSpec,
                      flingAnimationSpec = flingAnimationSpec,
                      canScroll = canScroll,
                      reverseLayout = reverseLayout,
                  )
              }

          /**
           * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
           * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
           * immediately appear when the content is pulled down.
           *
           * This overload is intended for use cases that are not covered by the standard overloads, such
           * as when a custom `isScrollingContentAtStart` state needs to be determined for custom or
           * complex layouts (e.g. `LazyVerticalGrid` with `reverseLayout = true`).
           *
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   [TopAppBarScrollBehavior]
           * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
           *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
           *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
           *   in its current state.
           * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
           *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
           *   provided, the app bar will not continue to animate its height based on the scroll velocity.
  - id: live-androidx-material3-material3-material3-appbar-lines-2015-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2015
    endLine: 2049
    sha256: 2f66a4ceb82071a3a064868a495e9734689e3d7339bd7530b4355b256db10668
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @param isScrollingContentAtStart A callback that returns true when the scrollable is at the
           *   origin of its content. Handles reversed layouts to ensure "start" always refers to the
           *   first logical item.
           */
          @Deprecated(
              message =
                  "Please use the enterAlwaysScrollBehavior function that takes a ScrollableState parameter.",
              level = DeprecationLevel.WARNING,
          )
          @Composable
          public fun enterAlwaysScrollBehavior(
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
              snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
              flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
              isScrollingContentAtStart: () -> Boolean = { true },
          ): TopAppBarScrollBehavior =
              remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
                  EnterAlwaysScrollBehavior(
                      state = state,
                      snapAnimationSpec = snapAnimationSpec,
                      flingAnimationSpec = flingAnimationSpec,
                      canScroll = canScroll,
                      isScrollingContentAtStart = isScrollingContentAtStart,
                  )
              }

          /**
           * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
           * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
           * immediately appear when the content is pulled down.
           *
           * This overload is intended for use cases with scrollable containers (such as [LazyColumn], a
           * [Column] with `verticalScroll`, or any other container that implements [ScrollableState])
           * when the content is pre-scrolled or uses `reverseLayout`/`reverseScrolling`, as it correctly
  - id: live-androidx-material3-material3-material3-appbar-lines-2050-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2050
    endLine: 2084
    sha256: 94dc64e1f8402cd73f8d1f08600e81966a2ac423e59c75da80b5b3e9fc0f793b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * handles [TopAppBar] color transitions for these specific scroll states.
           *
           * An enter always top app bar with reverse scrolling looks like:
           *
           * @sample androidx.compose.material3.samples.EnterAlwaysTopAppBarWithReverseScrolling
           *
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * @param scrollableState the [ScrollableState] of the scrollable container, used to determine
           *   if the content is at the start
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   [TopAppBarScrollBehavior]
           * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
           *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
           *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
           *   in its current state.
           * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
           *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
           *   provided, the app bar will not continue to animate its height based on the scroll velocity.
           */
          @Composable
          public fun enterAlwaysScrollBehavior(
              scrollableState: ScrollableState,
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
              snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
              flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
          ): TopAppBarScrollBehavior {
              return remember(scrollableState, state, canScroll, snapAnimationSpec, flingAnimationSpec) {
                  EnterAlwaysScrollBehavior(
                      state = state,
                      snapAnimationSpec = snapAnimationSpec,
                      flingAnimationSpec = flingAnimationSpec,
  - id: live-androidx-material3-material3-material3-appbar-lines-2085-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2085
    endLine: 2119
    sha256: d675ce40e152d4984b4206fc3900e6b6ff0ae50c25c997c370c6ab337b093b31
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      canScroll = canScroll,
                      isScrollingContentAtStart = {
                          (scrollableState.scrollIndicatorState?.scrollOffset ?: 0) == 0
                      },
                  )
              }
          }

          /**
           * Returns a [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and
           * height of the top app bar.
           *
           * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse
           * when the nested content is pulled up, and will expand back the collapsed area when the
           * content is pulled all the way down.
           *
           * The returned [TopAppBarScrollBehavior] is remembered across compositions.
           *
           * A sample for a [MediumTopAppBar] with [exitUntilCollapsedScrollBehavior]:
           *
           * @sample androidx.compose.material3.samples.ExitUntilCollapsedMediumTopAppBar
           * @param state the state object to be used to control or observe the top app bar's scroll
           *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   [ExitUntilCollapsedScrollBehavior]
           * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
           *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
           *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
           *   in its current state.
           * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
           *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
           *   provided, the app bar will not continue to animate its height based on the scroll velocity.
           */
          @Composable
          public fun exitUntilCollapsedScrollBehavior(
  - id: live-androidx-material3-material3-material3-appbar-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 211
    endLine: 245
    sha256: 1ddf91253a80121a6b0f72f268fb1d65af759f8c9c3d0b915b1504cb00330c81
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * scrolled under it looks like:
       *
       * @sample androidx.compose.material3.samples.PinnedTopAppBar
       *
       * A top app bar that uses an [EnterAlwaysScrollBehavior] to collapse and expand as content is
       * scrolled looks like:
       *
       * @sample androidx.compose.material3.samples.EnterAlwaysTopAppBar
       * @param title the title to be displayed in the top app bar
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
       *   to collapse or expand, this value will represent the maximum height that the bar will be
       *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
       *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @param contentPadding the padding applied to the content of this [TopAppBar].
       */
      @Composable
      public fun TopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
  - id: live-androidx-material3-material3-material3-appbar-lines-2120-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2120
    endLine: 2154
    sha256: 5fd4bb7313358b5df6cb5e8ba9257df5040ad348fb9c5e4d2b2c802c3269b995
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              state: TopAppBarState = rememberTopAppBarState(),
              canScroll: () -> Boolean = { true },
              snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
              flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
          ): TopAppBarScrollBehavior =
              remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
                  ExitUntilCollapsedScrollBehavior(
                      state = state,
                      snapAnimationSpec = snapAnimationSpec,
                      flingAnimationSpec = flingAnimationSpec,
                      canScroll = canScroll,
                  )
              }

          /** The default expanded height of a [TopAppBar] and the [CenterAlignedTopAppBar]. */
          public val TopAppBarExpandedHeight: Dp = AppBarSmallTokens.ContainerHeight

          /** The default height of a [MediumTopAppBar] when collapsed by a [TopAppBarScrollBehavior]. */
          public val MediumAppBarCollapsedHeight: Dp = AppBarSmallTokens.ContainerHeight

          /** The default expanded height of a [MediumTopAppBar]. */
          public val MediumAppBarExpandedHeight: Dp = AppBarMediumTokens.ContainerHeight

          /** The default expanded height of a [MediumFlexibleTopAppBar] without subtitle. */
          public val MediumFlexibleAppBarWithoutSubtitleExpandedHeight: Dp =
              AppBarMediumFlexibleTokens.ContainerHeight

          /** The default expanded height of a [MediumFlexibleTopAppBar] with subtitle. */
          public val MediumFlexibleAppBarWithSubtitleExpandedHeight: Dp =
              AppBarMediumFlexibleTokens.LargeContainerHeight

          /** The default height of a [LargeTopAppBar] when collapsed by a [TopAppBarScrollBehavior]. */
          public val LargeAppBarCollapsedHeight: Dp = AppBarSmallTokens.ContainerHeight

          /** The default expanded height of a [LargeTopAppBar]. */
  - id: live-androidx-material3-material3-material3-appbar-lines-2155-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2155
    endLine: 2189
    sha256: cdc2e5596f0f8d1b6a97668bdaab68e89df6c9eb7eb743a985b6a8be0b9937ce
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public val LargeAppBarExpandedHeight: Dp = AppBarLargeTokens.ContainerHeight

          /** The default expanded height of a [LargeFlexibleTopAppBar] without subtitle. */
          public val LargeFlexibleAppBarWithoutSubtitleExpandedHeight: Dp =
              AppBarLargeFlexibleTokens.ContainerHeight

          /** The default expanded height of a [LargeFlexibleTopAppBar] with subtitle. */
          public val LargeFlexibleAppBarWithSubtitleExpandedHeight: Dp =
              AppBarLargeFlexibleTokens.LargeContainerHeight
      }

      /**
       * Creates a [TopAppBarState] that is remembered across compositions.
       *
       * @param initialHeightOffsetLimit the initial value for [TopAppBarState.heightOffsetLimit], which
       *   represents the pixel limit that a top app bar is allowed to collapse when the scrollable
       *   content is scrolled
       * @param initialHeightOffset the initial value for [TopAppBarState.heightOffset]. The initial
       *   offset height offset should be between zero and [initialHeightOffsetLimit].
       * @param initialContentOffset the initial value for [TopAppBarState.contentOffset]
       */
      @Composable
      public fun rememberTopAppBarState(
          initialHeightOffsetLimit: Float = -Float.MAX_VALUE,
          initialHeightOffset: Float = 0f,
          initialContentOffset: Float = 0f,
      ): TopAppBarState {
          return rememberSaveable(saver = TopAppBarState.Saver) {
              TopAppBarState(initialHeightOffsetLimit, initialHeightOffset, initialContentOffset)
          }
      }

      /**
       * A state object that can be hoisted to control and observe the top app bar state. The state is
       * read and updated by a [TopAppBarScrollBehavior] implementation.
  - id: live-androidx-material3-material3-material3-appbar-lines-2190-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2190
    endLine: 2224
    sha256: 77c1f190c5ed1ffc1fab1ef9ed147ff72dee320cfabd170deceaef1605fdcee2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
       *
       * In most cases, this state will be created via [rememberTopAppBarState].
       *
       * @param initialHeightOffsetLimit the initial value for [TopAppBarState.heightOffsetLimit]
       * @param initialHeightOffset the initial value for [TopAppBarState.heightOffset]
       * @param initialContentOffset the initial value for [TopAppBarState.contentOffset]
       */
      @Stable
      public class TopAppBarState(
          initialHeightOffsetLimit: Float,
          initialHeightOffset: Float,
          initialContentOffset: Float,
      ) {

          /**
           * The top app bar's height offset limit in pixels, which represents the limit that a top app
           * bar is allowed to collapse to.
           *
           * Use this limit to coerce the [heightOffset] value when it's updated.
           */
          public var heightOffsetLimit: Float = initialHeightOffsetLimit

          /**
           * The top app bar's current height offset in pixels. This height offset is applied to the fixed
           * height of the app bar to control the displayed height when content is being scrolled.
           *
           * Updates to the [heightOffset] value are coerced between zero and [heightOffsetLimit].
           */
          public var heightOffset: Float
              get() = _heightOffset.floatValue
              set(newOffset) {
                  _heightOffset.floatValue =
                      newOffset.coerceIn(minimumValue = heightOffsetLimit, maximumValue = 0f)
              }
  - id: live-androidx-material3-material3-material3-appbar-lines-2225-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2225
    endLine: 2259
    sha256: bf89ffc97ca721e37ab95f51d9e559d82425f508c8161aa49b9d5647e15c852b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          /**
           * The total offset of the content scrolled under the top app bar.
           *
           * The content offset is used to compute the [overlappedFraction], which can later be read by an
           * implementation.
           *
           * This value is updated by a [TopAppBarScrollBehavior] whenever a nested scroll connection
           * consumes scroll events. A common implementation would update the value to be the sum of all
           * [NestedScrollConnection.onPostScroll] `consumed.y` values.
           */
          public var contentOffset: Float by mutableFloatStateOf(initialContentOffset)

          /**
           * Determines if the content is currently at the starting scroll position. This is used to
           * calculate the [overlappedFraction] for the app bar's visual state.
           */
          internal var isScrollingContentAtStart: () -> Boolean = { true }

          /**
           * A value that represents the collapsed height percentage of the app bar.
           *
           * A `0.0` represents a fully expanded bar, and `1.0` represents a fully collapsed bar (computed
           * as [heightOffset] / [heightOffsetLimit]).
           */
          public val collapsedFraction: Float
              get() =
                  if (heightOffsetLimit != 0f) {
                      heightOffset / heightOffsetLimit
                  } else {
                      0f
                  }

          /**
           * A value that represents the percentage of the app bar area that is overlapping with the
           * content scrolled behind it.
  - id: live-androidx-material3-material3-material3-appbar-lines-2260-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2260
    endLine: 2294
    sha256: 9a3cd36a25f9d66eeb1dc3857dac195fb8888adea753c7d4a78a4f1a131961da
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *
           * A `0.0` indicates that the app bar does not overlap any content, while `1.0` indicates that
           * the entire visible app bar area overlaps the scrolled content.
           */
          public val overlappedFraction: Float
              get() =
                  if (!isScrollingContentAtStart() && contentOffset == 0f) {
                      1f
                  } else if (heightOffsetLimit != 0f) {
                      1 -
                          ((heightOffsetLimit + contentOffset.absoluteValue).coerceIn(
                              minimumValue = heightOffsetLimit,
                              maximumValue = 0f,
                          ) / heightOffsetLimit)
                  } else {
                      0f
                  }

          public companion object {
              /** The default [Saver] implementation for [TopAppBarState]. */
              public val Saver: Saver<TopAppBarState, *> =
                  listSaver(
                      save = { listOf(it.heightOffsetLimit, it.heightOffset, it.contentOffset) },
                      restore = {
                          TopAppBarState(
                              initialHeightOffsetLimit = it[0],
                              initialHeightOffset = it[1],
                              initialContentOffset = it[2],
                          )
                      },
                  )
          }

          private var _heightOffset = mutableFloatStateOf(initialHeightOffset)
      }
  - id: live-androidx-material3-material3-material3-appbar-lines-2295-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2295
    endLine: 2329
    sha256: b6b22823a8de2081657223a5ac257160b3d971a2846063cd08424ca8c507dc37
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * Represents the colors used by a top app bar in different states. This implementation animates the
       * container color according to the top app bar scroll state. It does not animate the leading,
       * headline, or trailing colors.
       *
       * @param containerColor the color used for the background of this [TopAppBar]. Use
       *   [Color.Transparent] to have no color.
       * @param scrolledContainerColor the container color when content is scrolled behind it
       * @param navigationIconContentColor the content color used for the navigation icon
       * @param titleContentColor the content color used for the title
       * @param actionIconContentColor the content color used for actions
       * @param subtitleContentColor the content color used for a subtitle
       * @constructor create an instance with arbitrary colors, see [TopAppBarColors] for a factory method
       *   using the default material3 spec
       */
      @Stable
      public class TopAppBarColors(
          public val containerColor: Color,
          public val scrolledContainerColor: Color,
          public val navigationIconContentColor: Color,
          public val titleContentColor: Color,
          public val actionIconContentColor: Color,
          public val subtitleContentColor: Color,
      ) {
          @Deprecated(
              "Use the TopAppBarColors constructor with subtitleContentColor",
              replaceWith =
                  ReplaceWith(
                      "TopAppBarColors(containerColor, scrolledContainerColor," +
                          "navigationIconContentColor, titleContentColor, actionIconContentColor, " +
                          "subtitleContentColor)"
                  ),
              DeprecationLevel.WARNING,
          )
  - id: live-androidx-material3-material3-material3-appbar-lines-2330-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2330
    endLine: 2364
    sha256: d15f516e88d354912e51fa88c12142cf29ed605bbdf22d0356a18c3580ffcb43
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          public constructor(
              containerColor: Color,
              scrolledContainerColor: Color,
              navigationIconContentColor: Color,
              titleContentColor: Color,
              actionIconContentColor: Color,
          ) : this(
              containerColor = containerColor,
              scrolledContainerColor = scrolledContainerColor,
              navigationIconContentColor = navigationIconContentColor,
              titleContentColor = titleContentColor,
              actionIconContentColor = actionIconContentColor,
              subtitleContentColor = titleContentColor,
          )

          /**
           * Returns a copy of this [TopAppBarColors], optionally overriding some of the values. This uses
           * the [Color.Unspecified] to mean “use the value from the source”
           */
          public fun copy(
              containerColor: Color = this.containerColor,
              scrolledContainerColor: Color = this.scrolledContainerColor,
              navigationIconContentColor: Color = this.navigationIconContentColor,
              titleContentColor: Color = this.titleContentColor,
              actionIconContentColor: Color = this.actionIconContentColor,
              subtitleContentColor: Color = this.subtitleContentColor,
          ): TopAppBarColors =
              TopAppBarColors(
                  containerColor.takeOrElse { this.containerColor },
                  scrolledContainerColor.takeOrElse { this.scrolledContainerColor },
                  navigationIconContentColor.takeOrElse { this.navigationIconContentColor },
                  titleContentColor.takeOrElse { this.titleContentColor },
                  actionIconContentColor.takeOrElse { this.actionIconContentColor },
                  subtitleContentColor.takeOrElse { this.subtitleContentColor },
              )
  - id: live-androidx-material3-material3-material3-appbar-lines-2365-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2365
    endLine: 2399
    sha256: 888ad95112e0481696afac84d0fae437404da93a86189ee37b8166695a6d0cd4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          /**
           * Represents the container color used for the top app bar.
           *
           * A [colorTransitionFraction] provides a percentage value that can be used to generate a color.
           * Usually, an app bar implementation will pass in a [colorTransitionFraction] read from the
           * [TopAppBarState.collapsedFraction] or the [TopAppBarState.overlappedFraction].
           *
           * @param colorTransitionFraction a `0.0` to `1.0` value that represents a color transition
           *   percentage
           */
          @Stable
          internal fun containerColor(colorTransitionFraction: Float): Color {
              return lerp(
                  containerColor,
                  scrolledContainerColor,
                  FastOutLinearInEasing.transform(colorTransitionFraction),
              )
          }

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other == null || other !is TopAppBarColors) return false

              if (containerColor != other.containerColor) return false
              if (scrolledContainerColor != other.scrolledContainerColor) return false
              if (navigationIconContentColor != other.navigationIconContentColor) return false
              if (titleContentColor != other.titleContentColor) return false
              if (actionIconContentColor != other.actionIconContentColor) return false
              if (subtitleContentColor != other.subtitleContentColor) return false

              return true
          }

          override fun hashCode(): Int {
  - id: live-androidx-material3-material3-material3-appbar-lines-2400-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2400
    endLine: 2434
    sha256: 0be55f2b6301e53e3f7df7dd6b918442265718d21129923b74f646775bd19e0b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              var result = containerColor.hashCode()
              result = 31 * result + scrolledContainerColor.hashCode()
              result = 31 * result + navigationIconContentColor.hashCode()
              result = 31 * result + titleContentColor.hashCode()
              result = 31 * result + actionIconContentColor.hashCode()
              result = 31 * result + subtitleContentColor.hashCode()

              return result
          }
      }

      /**
       * A [BottomAppBarScrollBehavior] defines how a bottom app bar should behave when the content under
       * it is scrolled.
       *
       * @see [BottomAppBarDefaults.exitAlwaysScrollBehavior]
       */
      @Stable
      public interface BottomAppBarScrollBehavior {

          /**
           * A [BottomAppBarState] that is attached to this behavior and is read and updated when
           * scrolling happens.
           */
          public val state: BottomAppBarState

          /**
           * Indicates whether the bottom app bar is pinned.
           *
           * A pinned app bar will stay fixed in place when content is scrolled and will not react to any
           * drag gestures.
           */
          public val isPinned: Boolean

          /**
  - id: live-androidx-material3-material3-material3-appbar-lines-2435-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2435
    endLine: 2469
    sha256: 2a9a791603a0d36355b7429aabb12ca941c91a0c21cfed2e3ad8b446ad42b7b8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * An optional [AnimationSpec] that defines how the bottom app bar snaps to either fully
           * collapsed or fully extended state when a fling or a drag scrolled it into an intermediate
           * position.
           */
          public val snapAnimationSpec: AnimationSpec<Float>?

          /**
           * An optional [DecayAnimationSpec] that defines how to fling the bottom app bar when the user
           * flings the app bar itself, or the scrollable content.
           */
          public val flingAnimationSpec: DecayAnimationSpec<Float>?

          /**
           * A [NestedScrollConnection] that should be attached to a
           * [androidx.compose.ui.input.nestedscroll.nestedScroll] in order to keep track of the scroll
           * events.
           */
          public val nestedScrollConnection: NestedScrollConnection
      }

      /** Contains default values used for the bottom app bar implementations. */
      public object BottomAppBarDefaults {

          /** Default color used for [BottomAppBar] container */
          public val containerColor: Color
              @Composable get() = BottomAppBarTokens.ContainerColor.value

          /** Default elevation used for [BottomAppBar] */
          public val ContainerElevation: Dp = 0.dp

          /**
           * Default padding used for [BottomAppBar] when content are default size (24dp) icons in
           * [IconButton] that meet the minimum touch target (48.dp).
           */
          public val ContentPadding: PaddingValues =
  - id: live-androidx-material3-material3-material3-appbar-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 246
    endLine: 280
    sha256: 3f40b763bf4a3c8028c83c0596282cad2c4a82b81e55bf657d479fc914b08d4e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
          contentPadding: PaddingValues = TopAppBarDefaults.ContentPadding,
      ): Unit =
          SingleRowTopAppBar(
              modifier = modifier,
              title = title,
              titleTextStyle = AppBarSmallTokens.TitleFont.value,
              subtitle = null,
              subtitleTextStyle = TextStyle.Default,
              titleHorizontalAlignment = Alignment.Start,
              navigationIcon = navigationIcon,
              actions = actions,
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      TopAppBarDefaults.TopAppBarExpandedHeight
                  } else {
                      expandedHeight
                  },
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design center-aligned small top app
       * bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * This small top app bar has a header title that is horizontally aligned to the center.
       *
       * ![Center-aligned top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/center-aligned-top-app-bar.png)
  - id: live-androidx-material3-material3-material3-appbar-lines-2470-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2470
    endLine: 2504
    sha256: abe49ad78f5bbd2b832f0f5e18d9b7f5a4bd3bb1cf9b8d4b2bb1feb01e1e9c8b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              PaddingValues(
                  start = BottomAppBarHorizontalPadding,
                  top = BottomAppBarVerticalPadding,
                  end = BottomAppBarHorizontalPadding,
              )

          /** Default insets that will be used and consumed by [BottomAppBar]. */
          public val windowInsets: WindowInsets
              @Composable
              get() {
                  return WindowInsets.systemBarsForVisualComponents.only(
                      WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom
                  )
              }

          /** The color of a [BottomAppBar]'s [FloatingActionButton] */
          public val bottomAppBarFabColor: Color
              @Composable get() = FabSecondaryContainerTokens.ContainerColor.value

          /** Default padding used for [FlexibleBottomAppBar]. */
          public val FlexibleContentPadding: PaddingValues =
              PaddingValues(
                  start = DockedToolbarTokens.ContainerLeadingSpace,
                  end = DockedToolbarTokens.ContainerTrailingSpace,
              )

          /**
           * Default height of a flexible [FlexibleBottomAppBar]. The height here represents the height of
           * the bottom app bar in its expanded state.
           */
          public val FlexibleBottomAppBarHeight: Dp = DockedToolbarTokens.ContainerHeight

          /** A default [Arrangement] that will be used to space a [FlexibleBottomAppBar]'s content. */
          public val FlexibleHorizontalArrangement: Arrangement.Horizontal = Arrangement.SpaceBetween
  - id: live-androidx-material3-material3-material3-appbar-lines-2505-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2505
    endLine: 2539
    sha256: dcf8d02423fb86ec21b2564fa9d741318cb019193b824ef4075600c31fe13c77
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          /**
           * An [Arrangement] that will be used to space [FlexibleBottomAppBar]'s with a fixed spacing.
           */
          public val FlexibleFixedHorizontalArrangement: Arrangement.Horizontal =
              Arrangement.spacedBy(DockedToolbarTokens.ContainerMaxSpacing, Alignment.CenterHorizontally)

          /**
           * Default [AnimationSpec] that defines how the bottom app bar snaps to either fully collapsed
           * or fully extended state when a fling or a drag scrolled it into an intermediate position.
           */
          public val snapAnimationSpec: AnimationSpec<Float>
              @Composable get() = MotionSchemeKeyTokens.FastSpatial.value()

          /**
           * Default [DecayAnimationSpec] that defines how to fling the bottom app bar when the user
           * flings the app bar itself, or the scrollable content.
           */
          public val flingAnimationSpec: DecayAnimationSpec<Float>
              @Composable get() = rememberSplineBasedDecay()

          /**
           * Returns a [BottomAppBarScrollBehavior]. A bottom app bar that is set up with this
           * [BottomAppBarScrollBehavior] will immediately collapse when the content is pulled up, and
           * will immediately appear when the content is pulled down. Note: Scroll behavior is
           * automatically disabled when a touch exploration service (e.g. TalkBack) is active to preserve
           * accessibility.
           *
           * The returned [BottomAppBarScrollBehavior] is remembered across compositions.
           *
           * @param state the state object to be used to control or observe the bottom app bar's scroll
           *   state. See [rememberBottomAppBarState] for a state that is remembered across compositions.
           * @param canScroll a callback used to determine whether scroll events are to be handled by this
           *   [ExitAlwaysScrollBehavior]
           * @param snapAnimationSpec an optional [AnimationSpec] that defines how the bottom app bar
           *   snaps to either fully collapsed or fully extended state when a fling or a drag scrolled it
  - id: live-androidx-material3-material3-material3-appbar-lines-2540-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2540
    endLine: 2574
    sha256: ea6453e3331db4d43c387db6750ca5f42155e3cff7e482805e6175ec5a8f949a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *   into an intermediate position. If `null` is provided, the app bar will not snap and will
           *   remain in its current state.
           * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the
           *   bottom app bar when the user flings the app bar itself, or the scrollable content. If
           *   `null` is provided, the app bar will not continue to animate its height based on the scroll
           *   velocity.
           */
          @Composable
          public fun exitAlwaysScrollBehavior(
              state: BottomAppBarState = rememberBottomAppBarState(),
              canScroll: () -> Boolean = { true },
              snapAnimationSpec: AnimationSpec<Float>? = BottomAppBarDefaults.snapAnimationSpec,
              flingAnimationSpec: DecayAnimationSpec<Float>? = BottomAppBarDefaults.flingAnimationSpec,
          ): BottomAppBarScrollBehavior =
              remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
                  ExitAlwaysScrollBehavior(
                      state = state,
                      snapAnimationSpec = snapAnimationSpec,
                      flingAnimationSpec = flingAnimationSpec,
                      canScroll = canScroll,
                  )
              }
      }

      /**
       * Creates a [BottomAppBarState] that is remembered across compositions.
       *
       * @param initialHeightOffsetLimit the initial value for [BottomAppBarState.heightOffsetLimit],
       *   which represents the pixel limit that a bottom app bar is allowed to collapse when the
       *   scrollable content is scrolled
       * @param initialHeightOffset the initial value for [BottomAppBarState.heightOffset]. The initial
       *   offset height offset should be between zero and [initialHeightOffsetLimit].
       * @param initialContentOffset the initial value for [BottomAppBarState.contentOffset]
       */
      @Composable
  - id: live-androidx-material3-material3-material3-appbar-lines-2575-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2575
    endLine: 2609
    sha256: 1b5c5018a1439e4038c60cd868eb6a4a9a298d691fdd120c3a13e416887edfc3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      public fun rememberBottomAppBarState(
          initialHeightOffsetLimit: Float = -Float.MAX_VALUE,
          initialHeightOffset: Float = 0f,
          initialContentOffset: Float = 0f,
      ): BottomAppBarState {
          return rememberSaveable(saver = BottomAppBarState.Saver) {
              BottomAppBarState(initialHeightOffsetLimit, initialHeightOffset, initialContentOffset)
          }
      }

      /**
       * A state object that can be hoisted to control and observe the bottom app bar state. The state is
       * read and updated by a [BottomAppBarScrollBehavior] implementation.
       *
       * In most cases, this state will be created via [rememberBottomAppBarState].
       */
      @Stable
      public interface BottomAppBarState {

          /**
           * The bottom app bar's height offset limit in pixels, which represents the limit that a bottom
           * app bar is allowed to collapse to.
           *
           * Use this limit to coerce the [heightOffset] value when it's updated. Implementations should
           * also coerce [heightOffset] into the range `[heightOffsetLimit, 0f]` when updating
           * [heightOffsetLimit] to a non-positive value.
           */
          public var heightOffsetLimit: Float

          /**
           * The bottom app bar's current height offset in pixels. This height offset is applied to the
           * measured expanded height of the app bar to control the displayed height when content is being
           * scrolled.
           *
           * Updates to the [heightOffset] value are coerced between zero and [heightOffsetLimit].
  - id: live-androidx-material3-material3-material3-appbar-lines-2610-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2610
    endLine: 2644
    sha256: 3c72eaad7a7e5eead33ff28779cd0c374dff24fe8ae21b294e3811f8226e3fa8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           */
          public var heightOffset: Float

          /**
           * The total offset of the content scrolled under the bottom app bar.
           *
           * This value is updated by a [BottomAppBarScrollBehavior] whenever a nested scroll connection
           * consumes scroll events. A common implementation would update the value to be the sum of all
           * [NestedScrollConnection.onPostScroll] `consumed.y` values.
           */
          public var contentOffset: Float

          /**
           * A value that represents the collapsed height percentage of the app bar.
           *
           * A `0.0` represents a fully expanded bar, and `1.0` represents a fully collapsed bar (computed
           * as [heightOffset] / [heightOffsetLimit]).
           */
          public val collapsedFraction: Float

          public companion object {
              /** The default [Saver] implementation for [BottomAppBarState]. */
              public val Saver: Saver<BottomAppBarState, *> =
                  listSaver(
                      save = { listOf(it.heightOffsetLimit, it.heightOffset, it.contentOffset) },
                      restore = {
                          BottomAppBarState(
                              initialHeightOffsetLimit = it[0],
                              initialHeightOffset = it[1],
                              initialContentOffset = it[2],
                          )
                      },
                  )
          }
      }
  - id: live-androidx-material3-material3-material3-appbar-lines-2645-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2645
    endLine: 2679
    sha256: 211418d8dbdd88728915b1a3a86cac93bad96b13069924a8c5df06d84be64b24
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * Creates a [BottomAppBarState].
       *
       * @param initialHeightOffsetLimit the initial value for [BottomAppBarState.heightOffsetLimit],
       *   which represents the pixel limit that a bottom app bar is allowed to collapse when the
       *   scrollable content is scrolled
       * @param initialHeightOffset the initial value for [BottomAppBarState.heightOffset]. The initial
       *   offset height offset should be between zero and [initialHeightOffsetLimit].
       * @param initialContentOffset the initial value for [BottomAppBarState.contentOffset]
       */
      public fun BottomAppBarState(
          initialHeightOffsetLimit: Float = -Float.MAX_VALUE,
          initialHeightOffset: Float = 0f,
          initialContentOffset: Float = 0f,
      ): BottomAppBarState =
          BottomAppBarStateImpl(initialHeightOffsetLimit, initialHeightOffset, initialContentOffset)

      @Stable
      private class BottomAppBarStateImpl(
          initialHeightOffsetLimit: Float,
          initialHeightOffset: Float,
          initialContentOffset: Float,
      ) : BottomAppBarState {

          private val _heightOffsetLimit = mutableFloatStateOf(initialHeightOffsetLimit)
          override var heightOffsetLimit: Float
              get() = _heightOffsetLimit.floatValue
              set(newLimit) {
                  _heightOffsetLimit.floatValue = newLimit
                  if (newLimit <= 0f) {
                      val currentOffset = Snapshot.withoutReadObservation { _heightOffset.floatValue }
                      if (!currentOffset.isNaN()) {
                          val coerced = currentOffset.coerceIn(minimumValue = newLimit, maximumValue = 0f)
                          if (coerced != currentOffset) {
  - id: live-androidx-material3-material3-material3-appbar-lines-2680-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2680
    endLine: 2714
    sha256: fdb5c054a8881876a914eef8be2d625a735e00c2eb2cf19a76c0ef7d9183db2a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              _heightOffset.floatValue = coerced
                          }
                      }
                  }
              }

          override var heightOffset: Float
              get() = _heightOffset.floatValue
              set(newOffset) {
                  _heightOffset.floatValue =
                      newOffset.coerceIn(minimumValue = heightOffsetLimit, maximumValue = 0f)
              }

          override var contentOffset by mutableFloatStateOf(initialContentOffset)

          override val collapsedFraction: Float
              get() =
                  if (heightOffsetLimit != 0f) {
                      heightOffset / heightOffsetLimit
                  } else {
                      0f
                  }

          private var _heightOffset = mutableFloatStateOf(initialHeightOffset)
      }

      /**
       * A [BottomAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a
       * bottom app bar.
       *
       * A bottom app bar that is set up with this [BottomAppBarScrollBehavior] will immediately collapse
       * when the nested content is pulled up, and will immediately appear when the content is pulled
       * down.
       *
       * @param state a [BottomAppBarState]
  - id: live-androidx-material3-material3-material3-appbar-lines-2715-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2715
    endLine: 2749
    sha256: 5f6d9c5459ce9ca6abcf318a5ac39e5b85fde93416b6231a357f56f1bff2819b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param snapAnimationSpec an optional [AnimationSpec] that defines how the bottom app bar snaps to
       *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
       *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
       *   current state.
       * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the bottom
       *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
       *   provided, the app bar will not continue to animate its height based on the scroll velocity.
       * @param canScroll a callback used to determine whether scroll events are to be handled by this
       *   [ExitAlwaysScrollBehavior]
       */
      private class ExitAlwaysScrollBehavior(
          override val state: BottomAppBarState,
          override val snapAnimationSpec: AnimationSpec<Float>?,
          override val flingAnimationSpec: DecayAnimationSpec<Float>?,
          val canScroll: () -> Boolean = { true },
      ) : BottomAppBarScrollBehavior {
          override val isPinned: Boolean = false
          override var nestedScrollConnection =
              object : NestedScrollConnection {
                  override fun onPostScroll(
                      consumed: Offset,
                      available: Offset,
                      source: NestedScrollSource,
                  ): Offset {
                      if (!canScroll()) return Offset.Zero
                      state.contentOffset += consumed.y
                      state.heightOffset = state.heightOffset + consumed.y
                      return Offset.Zero
                  }

                  override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                      if (
                          available.y > 0f &&
                              (state.heightOffset == 0f || state.heightOffset == state.heightOffsetLimit)
                      ) {
  - id: live-androidx-material3-material3-material3-appbar-lines-2750-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2750
    endLine: 2784
    sha256: ca0afca79fe50d4c119fae4132d9756e786e88728a6cebd285d5789035b87eb0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          // Reset the total content offset to zero when scrolling all the way down.
                          // This will eliminate some float precision inaccuracies.
                          state.contentOffset = 0f
                      }
                      val superConsumed = super.onPostFling(consumed, available)
                      return superConsumed +
                          settleAppBarBottom(state, available.y, flingAnimationSpec, snapAnimationSpec)
                  }
              }
      }

      /**
       * Settles the app bar by flinging, in case the given velocity is greater than zero, and snapping
       * after the fling settles.
       */
      private suspend fun settleAppBarBottom(
          state: BottomAppBarState,
          velocity: Float,
          flingAnimationSpec: DecayAnimationSpec<Float>?,
          snapAnimationSpec: AnimationSpec<Float>?,
      ): Velocity {
          // Check if the app bar is completely collapsed/expanded. If so, no need to settle the app bar,
          // and just return Zero Velocity.
          // Note that we don't check for 0f due to float precision with the collapsedFraction
          // calculation.
          if (state.collapsedFraction < 0.01f || state.collapsedFraction == 1f) {
              return Velocity.Zero
          }
          var remainingVelocity = velocity
          // In case there is an initial velocity that was left after a previous user fling, animate to
          // continue the motion to expand or collapse the app bar.
          if (flingAnimationSpec != null && abs(velocity) > 1f) {
              var lastValue = 0f
              AnimationState(initialValue = 0f, initialVelocity = velocity).animateDecay(
                  flingAnimationSpec
  - id: live-androidx-material3-material3-material3-appbar-lines-2785-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2785
    endLine: 2819
    sha256: e58e76ad6dcbac394e62ab7f5aa532b7b3146e3ea3ec6e0d1baab88336e5cc28
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              ) {
                  val delta = value - lastValue
                  val initialHeightOffset = state.heightOffset
                  state.heightOffset = initialHeightOffset + delta
                  val consumed = abs(initialHeightOffset - state.heightOffset)
                  lastValue = value
                  remainingVelocity = this.velocity
                  // avoid rounding errors and stop if anything is unconsumed
                  if (abs(delta - consumed) > 0.5f) this.cancelAnimation()
              }
          }
          // Snap if animation specs were provided.
          if (snapAnimationSpec != null) {
              if (state.heightOffset < 0 && state.heightOffset > state.heightOffsetLimit) {
                  AnimationState(initialValue = state.heightOffset).animateTo(
                      if (state.collapsedFraction < 0.5f) {
                          0f
                      } else {
                          state.heightOffsetLimit
                      },
                      animationSpec = snapAnimationSpec,
                  ) {
                      state.heightOffset = value
                  }
              }
          }

          return Velocity(0f, remainingVelocity)
      }

      // Padding minus IconButton's min touch target expansion
      private val BottomAppBarHorizontalPadding = 16.dp - 12.dp
      internal val BottomAppBarVerticalPadding = 16.dp - 12.dp

      // Padding minus content padding
  - id: live-androidx-material3-material3-material3-appbar-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 281
    endLine: 315
    sha256: 2d903f6d4db37352acd1333603349cf6e3dc18ae0580113c9fba579c64752eea
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * This CenterAlignedTopAppBar has slots for a title, navigation icon, and actions.
       *
       * A center aligned top app bar that uses a [TopAppBarScrollBehavior] to customize its nested
       * scrolling behavior when working in conjunction with scrolling content looks like:
       *
       * @sample androidx.compose.material3.samples.SimpleCenterAlignedTopAppBar
       * @param title the title to be displayed in the top app bar
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
       *   to collapse or expand, this value will represent the maximum height that the bar will be
       *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
       *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       */
      @Deprecated(
          message = "Deprecated in favor of CenterAlignedTopAppBar with contentPadding parameter",
          level = DeprecationLevel.HIDDEN,
      )
      @OptIn(ExperimentalMaterial3Api::class)
      @Composable
      public fun CenterAlignedTopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
  - id: live-androidx-material3-material3-material3-appbar-lines-2820-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2820
    endLine: 2854
    sha256: 510ac570b23a40fa957779dc0f2d2962251842515ce8bfe55cad1f216c416c36
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      private val FABHorizontalPadding = 16.dp - BottomAppBarHorizontalPadding
      private val FABVerticalPadding = 12.dp - BottomAppBarVerticalPadding

      /**
       * A single-row top app bar that is designed to be called by the small and center aligned top app
       * bar composables.
       *
       * This SingleRowTopAppBar has slots for a title, subtitle, navigation icon, and actions.
       */
      @Composable
      private fun SingleRowTopAppBar(
          modifier: Modifier = Modifier,
          title: @Composable () -> Unit,
          titleTextStyle: TextStyle,
          subtitle: (@Composable () -> Unit)?,
          subtitleTextStyle: TextStyle,
          titleHorizontalAlignment: Alignment.Horizontal,
          navigationIcon: @Composable () -> Unit,
          actions: @Composable RowScope.() -> Unit,
          expandedHeight: Dp,
          contentPadding: PaddingValues,
          windowInsets: WindowInsets,
          colors: TopAppBarColors,
          scrollBehavior: TopAppBarScrollBehavior?,
      ) {
          require(expandedHeight.isSpecified && expandedHeight.isFinite) {
              "The expandedHeight is expected to be specified and finite"
          }

          // Obtain the container color from the TopAppBarColors using the `overlapFraction`. This
          // ensures that the colors will adjust whether the app bar behavior is pinned or scrolled.
          // This may potentially animate or interpolate a transition between the container-color and
          // the container's scrolled-color according to the app bar's scroll state.
          val targetColor by
              remember(colors, scrollBehavior) {
  - id: live-androidx-material3-material3-material3-appbar-lines-2855-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2855
    endLine: 2889
    sha256: b683ec594d747c7e3c7994432e43e5a77ac4363e74d45520ccd253b69f5b64e5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  derivedStateOf {
                      val overlappingFraction = scrollBehavior?.state?.overlappedFraction ?: 0f
                      colors.containerColor(if (overlappingFraction > 0.01f) 1f else 0f)
                  }
              }
          // TODO: Load the motionScheme tokens from the component tokens file
          val appBarContainerColor =
              animateColorAsState(
                  targetColor,
                  animationSpec = MotionSchemeKeyTokens.DefaultEffects.value(),
              )

          // Wrap the given actions in a Row.
          val actionsRow =
              @Composable {
                  Row(
                      horizontalArrangement = Arrangement.End,
                      verticalAlignment = Alignment.CenterVertically,
                      content = actions,
                  )
              }

          // Set up support for resizing the top app bar when vertically dragging the bar itself.
          val appBarDragModifier =
              if (scrollBehavior != null && !scrollBehavior.isPinned) {
                  Modifier.draggable(
                      orientation = Orientation.Vertical,
                      state =
                          rememberDraggableState { delta -> scrollBehavior.state.heightOffset += delta },
                      onDragStopped = { velocity ->
                          settleAppBar(
                              scrollBehavior.state,
                              velocity,
                              scrollBehavior.flingAnimationSpec,
                              scrollBehavior.snapAnimationSpec,
  - id: live-androidx-material3-material3-material3-appbar-lines-2890-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2890
    endLine: 2924
    sha256: ef67c617042c1e7f18a828d357d977dad2d54ac52c689d167516ea454add2868
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          )
                      },
                  )
              } else {
                  Modifier
              }

          // Compose a Surface with a TopAppBarLayout content.
          // The surface's background color is animated as specified above.
          // The height of the app bar is determined by subtracting the bar's height offset from the
          // app bar's defined constant height value (i.e. the ContainerHeight token).
          Box(
              modifier =
                  modifier
                      .then(appBarDragModifier)
                      .drawBehind {
                          val color = appBarContainerColor.value
                          if (color != Color.Unspecified) {
                              drawRect(color = color)
                          }
                      }
                      .semantics { isTraversalGroup = true }
                      .pointerInput(Unit) {}
          ) {
              TopAppBarLayout(
                  modifier =
                      Modifier.windowInsetsPadding(windowInsets)
                          // clip after padding so we don't show the title over the inset area
                          .clipToBounds()
                          .adjustHeightOffsetLimit(scrollBehavior),
                  scrolledOffset = { scrollBehavior?.state?.heightOffset ?: 0f },
                  navigationIconContentColor = colors.navigationIconContentColor,
                  titleContentColor = colors.titleContentColor,
                  actionIconContentColor = colors.actionIconContentColor,
                  subtitleContentColor = colors.subtitleContentColor,
  - id: live-androidx-material3-material3-material3-appbar-lines-2925-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2925
    endLine: 2959
    sha256: 68cd7e443276b5639d3ad756dc1a17a53870c04a526b61997b73e4008476c97c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  title = title,
                  titleTextStyle = titleTextStyle,
                  subtitle = subtitle,
                  subtitleTextStyle = subtitleTextStyle,
                  titleAlpha = { 1f },
                  titleVerticalArrangement = Arrangement.Center,
                  titleHorizontalAlignment = titleHorizontalAlignment,
                  titleBottomPadding = 0,
                  hideTitleSemantics = false,
                  navigationIcon = navigationIcon,
                  actions = actionsRow,
                  height = expandedHeight,
                  contentPadding = contentPadding,
              )
          }
      }

      /**
       * A two-rows top app bar that is designed to be called by the Large and Medium top app bar
       * composables.
       */
      @Composable
      private fun TwoRowsTopAppBar(
          modifier: Modifier = Modifier,
          title: @Composable () -> Unit,
          titleTextStyle: TextStyle,
          titleBottomPadding: Dp,
          smallTitle: @Composable () -> Unit,
          smallTitleTextStyle: TextStyle,
          subtitle: (@Composable () -> Unit)?,
          subtitleTextStyle: TextStyle,
          smallSubtitle: (@Composable () -> Unit)?,
          smallSubtitleTextStyle: TextStyle,
          titleHorizontalAlignment: Alignment.Horizontal,
          navigationIcon: @Composable () -> Unit,
  - id: live-androidx-material3-material3-material3-appbar-lines-2960-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2960
    endLine: 2994
    sha256: ed1f1cef862a43e0f2d8ebf568eccd4c88b833e14b50858451ebc0c5e5347bd4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          actions: @Composable RowScope.() -> Unit,
          collapsedHeight: Dp,
          expandedHeight: Dp,
          windowInsets: WindowInsets,
          colors: TopAppBarColors,
          scrollBehavior: TopAppBarScrollBehavior?,
      ) {
          require(collapsedHeight.isSpecified && collapsedHeight.isFinite) {
              "The collapsedHeight is expected to be specified and finite"
          }
          require(expandedHeight.isSpecified && expandedHeight.isFinite) {
              "The expandedHeight is expected to be specified and finite"
          }
          require(expandedHeight >= collapsedHeight) {
              "The expandedHeight is expected to be greater or equal to the collapsedHeight"
          }
          val titleBottomPaddingPx = with(LocalDensity.current) { titleBottomPadding.roundToPx() }

          // Obtain the container Color from the TopAppBarColors using the `collapsedFraction`, as the
          // bottom part of this TwoRowsTopAppBar changes color at the same rate the app bar expands
          // or collapse.
          // This will potentially animate or interpolate a transition between the container color and
          // the container's scrolled color according to the app bar's scroll state.
          val colorTransitionFraction = { scrollBehavior?.state?.collapsedFraction ?: 0f }
          val appBarContainerColor = { colors.containerColor(colorTransitionFraction()) }

          // Wrap the given actions in a Row.
          val actionsRow =
              @Composable {
                  Row(
                      horizontalArrangement = Arrangement.End,
                      verticalAlignment = Alignment.CenterVertically,
                      content = actions,
                  )
              }
  - id: live-androidx-material3-material3-material3-appbar-lines-2995-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 2995
    endLine: 3029
    sha256: 842ac7e98b48d0a1e03a03a0ba9557fded10e025722498f16e12e617b1c68ee7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val topTitleAlpha = { TopTitleAlphaEasing.transform(colorTransitionFraction()) }
          val bottomTitleAlpha = { 1f - colorTransitionFraction() }
          // Hide the top row title semantics when its alpha value goes below 0.5 threshold.
          // Hide the bottom row title semantics when the top title semantics are active.
          val hideTopRowSemantics by
              remember(colorTransitionFraction) { derivedStateOf { colorTransitionFraction() < 0.5f } }
          val hideBottomRowSemantics = !hideTopRowSemantics

          // Set up support for resizing the top app bar when vertically dragging the bar itself.
          val appBarDragModifier =
              if (scrollBehavior != null && !scrollBehavior.isPinned) {
                  Modifier.draggable(
                      orientation = Orientation.Vertical,
                      state =
                          rememberDraggableState { delta -> scrollBehavior.state.heightOffset += delta },
                      onDragStopped = { velocity ->
                          settleAppBar(
                              scrollBehavior.state,
                              velocity,
                              scrollBehavior.flingAnimationSpec,
                              scrollBehavior.snapAnimationSpec,
                          )
                      },
                  )
              } else {
                  Modifier
              }

          Box(
              modifier =
                  modifier
                      .then(appBarDragModifier)
                      .drawBehind { drawRect(color = appBarContainerColor()) }
                      .semantics { isTraversalGroup = true }
                      .pointerInput(Unit) {}
  - id: live-androidx-material3-material3-material3-appbar-lines-3030-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3030
    endLine: 3064
    sha256: 6512ef7b72c5ce6d55eca1df2c12f94066776790dad1e2baa09273262ec0629b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          ) {
              Column {
                  TopAppBarLayout(
                      modifier =
                          Modifier.windowInsetsPadding(windowInsets)
                              // clip after padding so we don't show the title over the inset area
                              .clipToBounds(),
                      scrolledOffset = { 0f },
                      navigationIconContentColor = colors.navigationIconContentColor,
                      titleContentColor = colors.titleContentColor,
                      actionIconContentColor = colors.actionIconContentColor,
                      subtitleContentColor = colors.subtitleContentColor,
                      title = smallTitle,
                      titleTextStyle = smallTitleTextStyle,
                      subtitle = smallSubtitle,
                      subtitleTextStyle = smallSubtitleTextStyle,
                      titleAlpha = topTitleAlpha,
                      titleVerticalArrangement = Arrangement.Center,
                      titleHorizontalAlignment = titleHorizontalAlignment,
                      titleBottomPadding = 0,
                      hideTitleSemantics = hideTopRowSemantics,
                      navigationIcon = navigationIcon,
                      actions = actionsRow,
                      height = collapsedHeight,
                      contentPadding = TopAppBarDefaults.ContentPadding,
                  )
                  TopAppBarLayout(
                      modifier =
                          Modifier
                              // only apply the horizontal sides of the window insets padding, since
                              // the top padding will always be applied by the layout above
                              .windowInsetsPadding(windowInsets.only(WindowInsetsSides.Horizontal))
                              .clipToBounds()
                              .adjustHeightOffsetLimit(scrollBehavior),
                      scrolledOffset = { scrollBehavior?.state?.heightOffset ?: 0f },
  - id: live-androidx-material3-material3-material3-appbar-lines-3065-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3065
    endLine: 3099
    sha256: 906447d2dfac5d5203abe95a5fe9ef706814b5568bd63522c5e07300e593eb7a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      navigationIconContentColor = colors.navigationIconContentColor,
                      titleContentColor = colors.titleContentColor,
                      actionIconContentColor = colors.actionIconContentColor,
                      subtitleContentColor = colors.subtitleContentColor,
                      title = title,
                      titleTextStyle = titleTextStyle,
                      subtitle = subtitle,
                      subtitleTextStyle = subtitleTextStyle,
                      titleAlpha = bottomTitleAlpha,
                      titleVerticalArrangement = Arrangement.Bottom,
                      titleHorizontalAlignment = titleHorizontalAlignment,
                      titleBottomPadding = titleBottomPaddingPx,
                      hideTitleSemantics = hideBottomRowSemantics,
                      navigationIcon = {},
                      actions = {},
                      height = expandedHeight - collapsedHeight,
                      contentPadding = TopAppBarDefaults.ContentPadding,
                  )
              }
          }
      }

      private fun Modifier.adjustHeightOffsetLimit(scrollBehavior: TopAppBarScrollBehavior?) =
          scrollBehavior?.state?.let {
              onSizeChanged { size ->
                  val offset = size.height.toFloat() - it.heightOffset
                  it.heightOffsetLimit = -offset
              }
          } ?: this

      /**
       * The base [Layout] for all top app bars. This function lays out a top app bar navigation icon
       * (leading icon), a title (header), and action icons (trailing icons). Note that the navigation and
       * the actions are optional.
       *
  - id: live-androidx-material3-material3-material3-appbar-lines-3100-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3100
    endLine: 3134
    sha256: 7c4531aa1b81e77be12bcdee3fc6b06c9dc26a84e1e3cb2646a559635f94892c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param modifier a [Modifier]
       * @param scrolledOffset a [FloatProducer] that provides the app bar offset in pixels (note that
       *   when the app bar is scrolled, the lambda will output negative values)
       * @param navigationIconContentColor the content color that will be applied via a
       *   [LocalContentColor] when composing the navigation icon
       * @param titleContentColor the color that will be applied via a [LocalContentColor] when composing
       *   the title
       * @param subtitleContentColor the color that will be applied via a [LocalContentColor] when
       *   composing the subtitle
       * @param actionIconContentColor the content color that will be applied via a [LocalContentColor]
       *   when composing the action icons
       * @param title the top app bar title (header)
       * @param titleTextStyle the title's text style
       * @param titleAlpha the title's alpha
       * @param titleVerticalArrangement the title's vertical arrangement
       * @param titleHorizontalAlignment the title's horizontal alignment
       * @param titleBottomPadding the title's bottom padding
       * @param hideTitleSemantics hides the title node from the semantic tree. Apply this boolean when
       *   this layout is part of a [TwoRowsTopAppBar] to hide the title's semantics from accessibility
       *   services. This is needed to avoid having multiple titles visible to accessibility services at
       *   the same time, when animating between collapsed / expanded states.
       * @param navigationIcon a navigation icon [Composable]
       * @param actions actions [Composable]
       * @param height this app bar's requested height
       * @param contentPadding the padding applied to the content of this TopAppBar.
       */
      @Composable
      private fun TopAppBarLayout(
          modifier: Modifier,
          scrolledOffset: FloatProducer,
          navigationIconContentColor: Color,
          titleContentColor: Color,
          subtitleContentColor: Color,
          actionIconContentColor: Color,
          title: @Composable () -> Unit,
  - id: live-androidx-material3-material3-material3-appbar-lines-3135-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3135
    endLine: 3169
    sha256: 930a5b834e1c957ea99407ec2dd3ef00aefc2c44afec0108e9d118141677ed6b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          titleTextStyle: TextStyle,
          subtitle: (@Composable () -> Unit)?,
          subtitleTextStyle: TextStyle,
          titleAlpha: () -> Float,
          titleVerticalArrangement: Arrangement.Vertical,
          titleHorizontalAlignment: Alignment.Horizontal,
          titleBottomPadding: Int,
          hideTitleSemantics: Boolean,
          navigationIcon: @Composable () -> Unit,
          actions: @Composable () -> Unit,
          height: Dp,
          contentPadding: PaddingValues,
      ) {
          Layout(
              {
                  Box(Modifier.layoutId("navigationIcon").padding(start = TopAppBarHorizontalPadding)) {
                      CompositionLocalProvider(
                          LocalContentColor provides navigationIconContentColor,
                          content = navigationIcon,
                      )
                  }
                  if (subtitle != null) {
                      Column(
                          modifier =
                              Modifier.layoutId("title")
                                  .padding(horizontal = TopAppBarHorizontalPadding)
                                  .then(
                                      if (hideTitleSemantics) {
                                          Modifier.clearAndSetSemantics {}
                                      } else {
                                          Modifier.semantics { isTraversalGroup = true }
                                      }
                                  )
                                  .graphicsLayer { alpha = titleAlpha() },
                          horizontalAlignment = titleHorizontalAlignment,
  - id: live-androidx-material3-material3-material3-appbar-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 316
    endLine: 350
    sha256: e6044a661ac036f22ed85ef16dbac5384ec100bb859b7ee28903f83e0b107f31
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          actions: @Composable RowScope.() -> Unit = {},
          expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ): Unit =
          CenterAlignedTopAppBar(
              title = title,
              modifier = modifier,
              navigationIcon = navigationIcon,
              actions = actions,
              expandedHeight = expandedHeight,
              contentPadding = TopAppBarDefaults.ContentPadding,
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design center-aligned small top app
       * bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * This small top app bar has a header title that is horizontally aligned to the center.
       *
       * ![Center-aligned top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/center-aligned-top-app-bar.png)
       *
       * This [CenterAlignedTopAppBar] has slots for a title, navigation icon, and actions.
       *
       * A center aligned top app bar that uses a [TopAppBarScrollBehavior] to customize its nested
       * scrolling behavior when working in conjunction with scrolling content looks like:
       *
       * @sample androidx.compose.material3.samples.SimpleCenterAlignedTopAppBar
  - id: live-androidx-material3-material3-material3-appbar-lines-3170-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3170
    endLine: 3204
    sha256: 6ee455321b6618c27d0fc371f14ca86e655b91561a864a5c0a434708b95112be
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      ) {
                          ProvideContentColorTextStyle(
                              contentColor = titleContentColor,
                              textStyle = titleTextStyle,
                              content = title,
                          )
                          ProvideContentColorTextStyle(
                              contentColor = subtitleContentColor,
                              textStyle = subtitleTextStyle,
                              content = subtitle,
                          )
                      }
                  } else { // TODO(b/352770398): Workaround to maintain compatibility
                      Box(
                          modifier =
                              Modifier.layoutId("title")
                                  .padding(horizontal = TopAppBarHorizontalPadding)
                                  .then(
                                      if (hideTitleSemantics) Modifier.clearAndSetSemantics {}
                                      else Modifier
                                  )
                                  .graphicsLayer { alpha = titleAlpha() }
                      ) {
                          ProvideContentColorTextStyle(
                              contentColor = titleContentColor,
                              textStyle = titleTextStyle,
                              content = title,
                          )
                      }
                  }
                  Box(Modifier.layoutId("actionIcons").padding(end = TopAppBarHorizontalPadding)) {
                      CompositionLocalProvider(
                          LocalContentColor provides actionIconContentColor,
                          content = actions,
                      )
  - id: live-androidx-material3-material3-material3-appbar-lines-3205-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3205
    endLine: 3239
    sha256: dfd8f4b9bb25bbd57c5100cd653c971eeb50ede6c307dd8d418854d8e20584d7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }
              },
              modifier = modifier,
              measurePolicy =
                  remember(
                      scrolledOffset,
                      titleVerticalArrangement,
                      titleHorizontalAlignment,
                      titleBottomPadding,
                      height,
                  ) {
                      TopAppBarMeasurePolicy(
                          scrolledOffset,
                          titleVerticalArrangement,
                          titleHorizontalAlignment,
                          titleBottomPadding,
                          height,
                          contentPadding,
                      )
                  },
          )
      }

      private class TopAppBarMeasurePolicy(
          val scrolledOffset: FloatProducer,
          val titleVerticalArrangement: Arrangement.Vertical,
          val titleHorizontalAlignment: Alignment.Horizontal,
          val titleBottomPadding: Int,
          val height: Dp,
          val contentPadding: PaddingValues,
      ) : MeasurePolicy {
          override fun MeasureScope.measure(
              measurables: List<Measurable>,
              constraints: Constraints,
          ): MeasureResult {
  - id: live-androidx-material3-material3-material3-appbar-lines-3240-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3240
    endLine: 3274
    sha256: fa8adafdfaf931d28041c3724dc0f06c62ac7ff8a8c4226cfc5d9d6a7cd4a7da
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              val navigationIconPlaceable =
                  measurables
                      .fastFirst { it.layoutId == "navigationIcon" }
                      .measure(constraints.copy(minWidth = 0))
              val actionIconsPlaceable =
                  measurables
                      .fastFirst { it.layoutId == "actionIcons" }
                      .measure(constraints.copy(minWidth = 0))
              val startPaddingPx = contentPadding.calculateStartPadding(layoutDirection)
              val endPaddingPx = contentPadding.calculateEndPadding(layoutDirection)
              val titleStartSpace = max(TopAppBarTitleInset.roundToPx(), navigationIconPlaceable.width)
              val maxTitleWidth =
                  if (constraints.maxWidth == Constraints.Infinity) {
                      constraints.maxWidth
                  } else {
                      (constraints.maxWidth -
                              titleStartSpace -
                              actionIconsPlaceable.width -
                              startPaddingPx.roundToPx() -
                              endPaddingPx.roundToPx())
                          .coerceAtLeast(0)
                  }
              val titlePlaceable =
                  measurables
                      .fastFirst { it.layoutId == "title" }
                      .measure(constraints.copy(minWidth = 0, maxWidth = maxTitleWidth))

              // Locate the title's baseline.
              val titleBaseline =
                  if (titlePlaceable[LastBaseline] != AlignmentLine.Unspecified) {
                      titlePlaceable[LastBaseline]
                  } else {
                      0
                  }
  - id: live-androidx-material3-material3-material3-appbar-lines-3275-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3275
    endLine: 3309
    sha256: b3701a6a01b78b7c9e89170d6a8e4acaa4931897e1cb142676f46e4b59c7d491
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              // Subtract the scrolledOffset from the maxHeight. The scrolledOffset is expected to be
              // equal or smaller than zero.
              val scrolledOffsetValue = scrolledOffset()
              val heightOffset = if (scrolledOffsetValue.isNaN()) 0 else scrolledOffsetValue.roundToInt()
              val topPaddingPx = contentPadding.calculateTopPadding().roundToPx()
              val bottomPaddingPx = contentPadding.calculateBottomPadding().roundToPx()
              val maxLayoutHeight =
                  max(height.roundToPx(), titlePlaceable.height) + topPaddingPx + bottomPaddingPx
              val layoutHeight =
                  if (constraints.maxHeight == Constraints.Infinity) {
                      maxLayoutHeight
                  } else {
                      (maxLayoutHeight + heightOffset).coerceAtLeast(0)
                  }

              return placeTopAppBar(
                  constraints,
                  layoutHeight,
                  maxLayoutHeight,
                  navigationIconPlaceable,
                  titlePlaceable,
                  actionIconsPlaceable,
                  titleBaseline,
                  contentPadding,
              )
          }

          override fun IntrinsicMeasureScope.minIntrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
          ) = measurables.fastSumBy { it.minIntrinsicWidth(height) }

          override fun IntrinsicMeasureScope.minIntrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
  - id: live-androidx-material3-material3-material3-appbar-lines-3310-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3310
    endLine: 3344
    sha256: 21dc980706786a3a0d6dcad47ac0af032b25bebdc277164ccf0316172d07369a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          ): Int {
              return max(
                  height.roundToPx(),
                  measurables.fastMaxOfOrNull { it.minIntrinsicHeight(width) } ?: 0,
              )
          }

          override fun IntrinsicMeasureScope.maxIntrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
          ) = measurables.fastSumBy { it.maxIntrinsicWidth(height) }

          override fun IntrinsicMeasureScope.maxIntrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
          ): Int {
              return max(
                  height.roundToPx(),
                  measurables.fastMaxOfOrNull { it.maxIntrinsicHeight(width) } ?: 0,
              )
          }

          private fun MeasureScope.placeTopAppBar(
              constraints: Constraints,
              layoutHeight: Int,
              maxLayoutHeight: Int,
              navigationIconPlaceable: Placeable,
              titlePlaceable: Placeable,
              actionIconsPlaceable: Placeable,
              titleBaseline: Int,
              contentPadding: PaddingValues,
          ): MeasureResult {
              val topPadding = contentPadding.calculateTopPadding().roundToPx()
              val bottomPadding = contentPadding.calculateBottomPadding().roundToPx()
              val startPadding = contentPadding.calculateStartPadding(layoutDirection).roundToPx()
  - id: live-androidx-material3-material3-material3-appbar-lines-3345-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3345
    endLine: 3379
    sha256: d8a39496a8d09e20b376cb2d8e8d4c7b0db80e97b5b81b5217adbd079c0bcfb3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              val endPadding = contentPadding.calculateEndPadding(layoutDirection).roundToPx()
              val contentHeight = layoutHeight + topPadding - bottomPadding
              return layout(constraints.maxWidth, layoutHeight) {
                  // Navigation icon
                  navigationIconPlaceable.placeRelative(
                      x = startPadding,
                      y = (contentHeight - navigationIconPlaceable.height) / 2,
                  )

                  titlePlaceable.let {
                      val start = max(TopAppBarTitleInset.roundToPx(), navigationIconPlaceable.width)
                      val end = actionIconsPlaceable.width

                      // Align using the maxWidth. We will adjust the position later according to the
                      // start and end. This is done to ensure that a center alignment is still maintained
                      // when the start and end have different widths. Note that the title is centered
                      // relative to the entire app bar width, and not just centered between the
                      // navigation icon and the actions.
                      var titleX =
                          titleHorizontalAlignment.align(
                              size = titlePlaceable.width,
                              space = constraints.maxWidth,
                              // Using Ltr as we call placeRelative later on.
                              layoutDirection = LayoutDirection.Ltr,
                          )
                      // Reposition the title based on the start and the end (i.e. the navigation and
                      // action widths).
                      if (titleX < start) {
                          titleX += startPadding + (start - titleX)
                      } else if (titleX + titlePlaceable.width > constraints.maxWidth - end) {
                          titleX +=
                              startPadding +
                                  ((constraints.maxWidth - end) - (titleX + titlePlaceable.width))
                      }
  - id: live-androidx-material3-material3-material3-appbar-lines-3380-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3380
    endLine: 3414
    sha256: 174304c14e745b2766f9f46335846bab1cb0878cd9fc905a396256e63bd69840
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                      // The titleVerticalArrangement is always one of Center or Bottom.
                      val titleY =
                          when (titleVerticalArrangement) {
                              Arrangement.Center -> (contentHeight - titlePlaceable.height) / 2
                              // Apply bottom padding from the title's baseline only when the Arrangement
                              // is "Bottom".
                              Arrangement.Bottom ->
                                  if (titleBottomPadding == 0) {
                                      contentHeight - titlePlaceable.height
                                  } else {
                                      // Calculate the actual padding from the bottom of the title, taking
                                      // into account its baseline.
                                      val paddingFromBottom =
                                          titleBottomPadding - (titlePlaceable.height - titleBaseline)
                                      // Adjust the bottom padding to a smaller number if there is no room
                                      // to fit the title.
                                      val heightWithPadding = paddingFromBottom + titlePlaceable.height
                                      val adjustedBottomPadding =
                                          if (heightWithPadding > maxLayoutHeight) {
                                              paddingFromBottom - (heightWithPadding - maxLayoutHeight)
                                          } else {
                                              paddingFromBottom
                                          }

                                      contentHeight -
                                          titlePlaceable.height -
                                          max(0, adjustedBottomPadding)
                                  }
                              // Arrangement.Top
                              else -> 0
                          }

                      it.placeRelative(titleX, titleY)
                  }
  - id: live-androidx-material3-material3-material3-appbar-lines-3415-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3415
    endLine: 3449
    sha256: 758aca4f29b8a5be8eb1ba637697a554042026c49147eca3f6a421a9db1e15da
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  // Action icons
                  actionIconsPlaceable.placeRelative(
                      x = constraints.maxWidth - actionIconsPlaceable.width - endPadding,
                      y = (contentHeight - actionIconsPlaceable.height) / 2,
                  )
              }
          }
      }

      /**
       * Returns a [TopAppBarScrollBehavior] that only adjusts its content offset, without adjusting any
       * properties that affect the height of a top app bar.
       *
       * @param state a [TopAppBarState]
       * @param canScroll a callback used to determine whether scroll events are to be handled by this
       *   [PinnedScrollBehavior]
       */
      private class PinnedScrollBehavior(
          override val state: TopAppBarState,
          val canScroll: () -> Boolean = { true },
          isScrollingContentAtStart: (() -> Boolean)? = null,
      ) : TopAppBarScrollBehavior {

          init {
              if (isScrollingContentAtStart != null) {
                  state.isScrollingContentAtStart = isScrollingContentAtStart
              }
          }

          override val isPinned: Boolean = true
          override val snapAnimationSpec: AnimationSpec<Float>? = null
          override val flingAnimationSpec: DecayAnimationSpec<Float>? = null
          override var nestedScrollConnection =
              object : NestedScrollConnection {
                  override fun onPostScroll(
  - id: live-androidx-material3-material3-material3-appbar-lines-3450-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3450
    endLine: 3484
    sha256: 778da886eb7694f2edef596a0ff72f789cd51249ff4dd751cb573bda68d8d789
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      consumed: Offset,
                      available: Offset,
                      source: NestedScrollSource,
                  ): Offset {
                      if (!canScroll()) return Offset.Zero
                      state.contentOffset += consumed.y
                      return Offset.Zero
                  }

                  override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                      if (available.y > 0f) {
                          // Reset the total content offset to zero when scrolling all the way down.
                          // This will eliminate some float precision inaccuracies.
                          state.contentOffset = 0f
                      }
                      return super.onPostFling(consumed, available)
                  }
              }
      }

      /**
       * A [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a top
       * app bar.
       *
       * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse when
       * the nested content is pulled up, and will immediately appear when the content is pulled down.
       *
       * @param state a [TopAppBarState]
       * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps to
       *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
       *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
       *   current state.
       * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top app
       *   bar when the user flings the app bar itself, or the scrollable content. If `null` is provided,
       *   the app bar will not continue to animate its height based on the scroll velocity.
  - id: live-androidx-material3-material3-material3-appbar-lines-3485-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3485
    endLine: 3519
    sha256: 69f6c08f18a937ed10bc1aa12c59570704f6549bf9c57e44c067bca7e07f7031
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param canScroll a callback used to determine whether scroll events are to be handled by this
       *   [EnterAlwaysScrollBehavior]
       * @param reverseLayout indicates that this behavior is applied to a scrollable content that has a
       *   reversed direction of scrolling and layout
       */
      private class LegacyEnterAlwaysScrollBehavior(
          override val state: TopAppBarState,
          override val snapAnimationSpec: AnimationSpec<Float>?,
          override val flingAnimationSpec: DecayAnimationSpec<Float>?,
          val canScroll: () -> Boolean = { true },
          val reverseLayout: Boolean = false,
      ) : TopAppBarScrollBehavior {
          override val isPinned: Boolean = false
          override var nestedScrollConnection =
              object : NestedScrollConnection {
                  override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                      if (!canScroll()) return Offset.Zero
                      val prevHeightOffset = state.heightOffset
                      state.heightOffset += available.y
                      // The state's heightOffset is coerce in a minimum value of heightOffsetLimit and a
                      // maximum value 0f, so we check if its value was actually changed after the
                      // available.y was added to it in order to tell if the top app bar is currently
                      // collapsing or expanding.
                      // Note that when the content was set with a revered layout, we always return a
                      // zero offset.
                      return if (!reverseLayout && prevHeightOffset != state.heightOffset) {
                          // We're in the middle of top app bar collapse or expand.
                          // Consume only the scroll on the Y axis.
                          available.copy(x = 0f)
                      } else {
                          Offset.Zero
                      }
                  }

                  override fun onPostScroll(
  - id: live-androidx-material3-material3-material3-appbar-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 351
    endLine: 384
    sha256: cc48093f58f185734352337c151c1dc2702f45cba74d67d7d1157934cc408e67
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param title the title to be displayed in the top app bar
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
       *   to collapse or expand, this value will represent the maximum height that the bar will be
       *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
       *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @param contentPadding the padding applied to the content of this TopAppBar.
       */
      @Composable
      public fun CenterAlignedTopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
          contentPadding: PaddingValues = TopAppBarDefaults.ContentPadding,
      ): Unit =
          SingleRowTopAppBar(
              modifier = modifier,
              title = title,
  - id: live-androidx-material3-material3-material3-appbar-lines-3520-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3520
    endLine: 3554
    sha256: 59b5f7502ded698af56606aca6e76f65b6b9e3f9442c3e496cc313e3dffa9bd9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      consumed: Offset,
                      available: Offset,
                      source: NestedScrollSource,
                  ): Offset {
                      if (!canScroll()) return Offset.Zero
                      state.contentOffset += consumed.y
                      if (!reverseLayout) state.heightOffset += consumed.y
                      return Offset.Zero
                  }

                  override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                      if (
                          available.y > 0f &&
                              (state.heightOffset == 0f || state.heightOffset == state.heightOffsetLimit)
                      ) {
                          // Reset the total content offset to zero when scrolling all the way down.
                          // This will eliminate some float precision inaccuracies.
                          state.contentOffset = 0f
                      }
                      val superConsumed = super.onPostFling(consumed, available)
                      return superConsumed +
                          settleAppBar(state, available.y, flingAnimationSpec, snapAnimationSpec)
                  }
              }
      }

      /**
       * A [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a top
       * app bar.
       *
       * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse when
       * the nested content is pulled up, and will expand back the collapsed area when the content is
       * pulled all the way down.
       *
       * @param state a [TopAppBarState]
  - id: live-androidx-material3-material3-material3-appbar-lines-3555-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3555
    endLine: 3589
    sha256: 4a00d9ea8a160453579b41246b684e6b4da06c2a22990f397587c793057ae38f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps to
       *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
       *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
       *   current state.
       * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top app
       *   bar when the user flings the app bar itself, or the scrollable content. If `null` is provided,
       *   the app bar will not continue to animate its height based on the scroll velocity.
       * @param canScroll a callback used to determine whether scroll events are to be handled by this
       *   [EnterAlwaysScrollBehavior]
       */
      private class EnterAlwaysScrollBehavior(
          override val state: TopAppBarState,
          override val snapAnimationSpec: AnimationSpec<Float>?,
          override val flingAnimationSpec: DecayAnimationSpec<Float>?,
          val canScroll: () -> Boolean = { true },
          isScrollingContentAtStart: (() -> Boolean)? = null,
      ) : TopAppBarScrollBehavior {

          init {
              if (isScrollingContentAtStart != null) {
                  state.isScrollingContentAtStart = isScrollingContentAtStart
              }
          }

          override val isPinned: Boolean = false
          override var nestedScrollConnection =
              object : NestedScrollConnection {
                  override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                      if (!canScroll()) return Offset.Zero
                      val prevHeightOffset = state.heightOffset
                      state.heightOffset += available.y
                      // The state's heightOffset is coerce in a minimum value of heightOffsetLimit and a
                      // maximum value 0f, so we check if its value was actually changed after the
                      // available.y was added to it in order to tell if the top app bar is currently
                      // collapsing or expanding.
  - id: live-androidx-material3-material3-material3-appbar-lines-3590-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3590
    endLine: 3624
    sha256: 4f42fbcb19f2b3392784318b38b07ea84b660d5717bec028d4e025f6d9b325de
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      return if (prevHeightOffset != state.heightOffset) {
                          // We're in the middle of top app bar collapse or expand.
                          // Consume only the scroll on the Y axis.
                          available.copy(x = 0f)
                      } else {
                          Offset.Zero
                      }
                  }

                  override fun onPostScroll(
                      consumed: Offset,
                      available: Offset,
                      source: NestedScrollSource,
                  ): Offset {
                      if (!canScroll()) return Offset.Zero
                      state.contentOffset += consumed.y
                      return Offset.Zero
                  }

                  override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                      if (available.y > 0f) {
                          // Reset the total content offset to zero when scrolling all the way down.
                          // This will eliminate some float precision inaccuracies.
                          state.contentOffset = 0f
                      }
                      val superConsumed = super.onPostFling(consumed, available)
                      return superConsumed +
                          settleAppBar(state, available.y, flingAnimationSpec, snapAnimationSpec)
                  }
              }
      }

      /**
       * A [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a top
       * app bar.
  - id: live-androidx-material3-material3-material3-appbar-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 36
    endLine: 70
    sha256: fb8c5a10dddb52c2c69a276ff8b16e92961551a3fb6e1e513c16657ee4b15229
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.foundation.layout.Row
      import androidx.compose.foundation.layout.RowScope
      import androidx.compose.foundation.layout.WindowInsets
      import androidx.compose.foundation.layout.WindowInsetsSides
      import androidx.compose.foundation.layout.calculateEndPadding
      import androidx.compose.foundation.layout.calculateStartPadding
      import androidx.compose.foundation.layout.fillMaxHeight
      import androidx.compose.foundation.layout.fillMaxWidth
      import androidx.compose.foundation.layout.height
      import androidx.compose.foundation.layout.heightIn
      import androidx.compose.foundation.layout.only
      import androidx.compose.foundation.layout.padding
      import androidx.compose.foundation.layout.windowInsetsPadding
      import androidx.compose.foundation.lazy.LazyColumn
      import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
      import androidx.compose.material3.BottomAppBarState.Companion.Saver
      import androidx.compose.material3.TopAppBarState.Companion.Saver
      import androidx.compose.material3.internal.FloatProducer
      import androidx.compose.material3.internal.ProvideContentColorTextStyle
      import androidx.compose.material3.internal.rememberAccessibilityServiceState
      import androidx.compose.material3.internal.systemBarsForVisualComponents
      import androidx.compose.material3.tokens.AppBarLargeFlexibleTokens
      import androidx.compose.material3.tokens.AppBarLargeTokens
      import androidx.compose.material3.tokens.AppBarMediumFlexibleTokens
      import androidx.compose.material3.tokens.AppBarMediumTokens
      import androidx.compose.material3.tokens.AppBarSmallTokens
      import androidx.compose.material3.tokens.AppBarTokens
      import androidx.compose.material3.tokens.BottomAppBarTokens
      import androidx.compose.material3.tokens.DockedToolbarTokens
      import androidx.compose.material3.tokens.FabSecondaryContainerTokens
      import androidx.compose.material3.tokens.MotionSchemeKeyTokens
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.CompositionLocalProvider
      import androidx.compose.runtime.Stable
      import androidx.compose.runtime.State
  - id: live-androidx-material3-material3-material3-appbar-lines-3625-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3625
    endLine: 3659
    sha256: 0beaaf704766321ecc7eda98dc64a5980d0a48fe349cf0e61dfeb17a3743aa33
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse when
       * the nested content is pulled up, and will expand back the collapsed area when the content is
       * pulled all the way down.
       *
       * @param state a [TopAppBarState]
       * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps to
       *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
       *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
       *   current state.
       * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top app
       *   bar when the user flings the app bar itself, or the scrollable content. If `null` is provided,
       *   the app bar will not continue to animate its height based on the scroll velocity.
       * @param canScroll a callback used to determine whether scroll events are to be handled by this
       *   [ExitUntilCollapsedScrollBehavior]
       */
      private class ExitUntilCollapsedScrollBehavior(
          override val state: TopAppBarState,
          override val snapAnimationSpec: AnimationSpec<Float>?,
          override val flingAnimationSpec: DecayAnimationSpec<Float>?,
          val canScroll: () -> Boolean = { true },
      ) : TopAppBarScrollBehavior {
          override val isPinned: Boolean = false
          override var nestedScrollConnection =
              object : NestedScrollConnection {
                  override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                      // Don't intercept if scrolling down.
                      if (!canScroll() || available.y > 0f) return Offset.Zero

                      val prevHeightOffset = state.heightOffset
                      state.heightOffset = state.heightOffset + available.y
                      return if (prevHeightOffset != state.heightOffset) {
                          // We're in the middle of top app bar collapse or expand.
                          // Consume only the scroll on the Y axis.
                          available.copy(x = 0f)
  - id: live-androidx-material3-material3-material3-appbar-lines-3660-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3660
    endLine: 3694
    sha256: b293abf08c65d71e44c97690be1d38ec05d1bf42db97661d8fe39c2754e354a1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      } else {
                          Offset.Zero
                      }
                  }

                  override fun onPostScroll(
                      consumed: Offset,
                      available: Offset,
                      source: NestedScrollSource,
                  ): Offset {
                      if (!canScroll()) return Offset.Zero
                      state.contentOffset += consumed.y

                      if (available.y < 0f || consumed.y < 0f) {
                          // When scrolling up, just update the state's height offset.
                          val oldHeightOffset = state.heightOffset
                          state.heightOffset = state.heightOffset + consumed.y
                          return Offset(0f, state.heightOffset - oldHeightOffset)
                      }

                      if (available.y > 0f) {
                          // Adjust the height offset in case the consumed delta Y is less than what was
                          // recorded as available delta Y in the pre-scroll.
                          val oldHeightOffset = state.heightOffset
                          state.heightOffset = state.heightOffset + available.y
                          return Offset(0f, state.heightOffset - oldHeightOffset)
                      }
                      return Offset.Zero
                  }

                  override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                      if (available.y > 0) {
                          // Reset the total content offset to zero when scrolling all the way down. This
                          // will eliminate some float precision inaccuracies.
                          state.contentOffset = 0f
  - id: live-androidx-material3-material3-material3-appbar-lines-3695-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3695
    endLine: 3729
    sha256: bc334ce68978aa39301a57dba45bb9f1386bde0fcd350a9fe566e4b6184bd585
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      }
                      val superConsumed = super.onPostFling(consumed, available)
                      return superConsumed +
                          settleAppBar(state, available.y, flingAnimationSpec, snapAnimationSpec)
                  }
              }
      }

      /**
       * Settles the app bar by flinging, in case the given velocity is greater than zero, and snapping
       * after the fling settles.
       */
      private suspend fun settleAppBar(
          state: TopAppBarState,
          velocity: Float,
          flingAnimationSpec: DecayAnimationSpec<Float>?,
          snapAnimationSpec: AnimationSpec<Float>?,
      ): Velocity {
          // Check if the app bar is completely collapsed/expanded. If so, no need to settle the app bar,
          // and just return Zero Velocity.
          // Note that we don't check for 0f due to float precision with the collapsedFraction
          // calculation.
          if (state.collapsedFraction < 0.01f || state.collapsedFraction == 1f) {
              return Velocity.Zero
          }
          var remainingVelocity = velocity
          // In case there is an initial velocity that was left after a previous user fling, animate to
          // continue the motion to expand or collapse the app bar.
          if (flingAnimationSpec != null && abs(velocity) > 1f) {
              var lastValue = 0f
              AnimationState(initialValue = 0f, initialVelocity = velocity).animateDecay(
                  flingAnimationSpec
              ) {
                  val delta = value - lastValue
                  val initialHeightOffset = state.heightOffset
  - id: live-androidx-material3-material3-material3-appbar-lines-3730-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3730
    endLine: 3764
    sha256: 2d1910ad8024ed2e770f9927c2ff5197206ae54719a80aba547d5551111d9f37
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  state.heightOffset = initialHeightOffset + delta
                  val consumed = abs(initialHeightOffset - state.heightOffset)
                  lastValue = value
                  remainingVelocity = this.velocity
                  // avoid rounding errors and stop if anything is unconsumed
                  if (abs(delta - consumed) > 0.5f) this.cancelAnimation()
              }
          }
          // Snap if animation specs were provided.
          if (snapAnimationSpec != null) {
              if (state.heightOffset < 0 && state.heightOffset > state.heightOffsetLimit) {
                  AnimationState(initialValue = state.heightOffset).animateTo(
                      if (state.collapsedFraction < 0.5f) {
                          0f
                      } else {
                          state.heightOffsetLimit
                      },
                      animationSpec = snapAnimationSpec,
                  ) {
                      state.heightOffset = value
                  }
              }
          }

          return Velocity(0f, remainingVelocity)
      }

      /** Returns the current accessibility touch exploration service [State]. */
      @Composable
      private fun rememberTouchExplorationService() =
          rememberAccessibilityServiceState(
              listenToTouchExplorationState = true,
              listenToSwitchAccessState = false,
              listenToVoiceAccessState = false,
          )
  - id: live-androidx-material3-material3-material3-appbar-lines-3765-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 3765
    endLine: 3781
    sha256: 7591d335aa5203c350cba0efb624d12b0c5e799a3c75916318044b4d86300ec5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      
      // An easing function used to compute the alpha value that is applied to the top title part of a
      // Medium or Large app bar.
      /*@VisibleForTesting*/
      internal val TopTitleAlphaEasing = CubicBezierEasing(.8f, 0f, .8f, .15f)

      private val MediumTitleBottomPadding
          get() = 24.dp
      private val LargeTitleBottomPadding
          get() = 28.dp
      private val TopAppBarHorizontalPadding
          get() = 4.dp

      // A title inset when the App-Bar is a Medium or Large one. Also used to size a spacer when the
      // navigation icon is missing.
      private val TopAppBarTitleInset = 16.dp - TopAppBarHorizontalPadding
  - id: live-androidx-material3-material3-material3-appbar-lines-385-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 385
    endLine: 419
    sha256: f843384681d47ef58cc1753002bf67ea1906317a802bf307f2ff2bf973beeced
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              titleTextStyle = AppBarSmallTokens.TitleFont.value,
              subtitle = null,
              subtitleTextStyle = TextStyle.Default,
              titleHorizontalAlignment = Alignment.CenterHorizontally,
              navigationIcon = navigationIcon,
              actions = actions,
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      TopAppBarDefaults.TopAppBarExpandedHeight
                  } else {
                      expandedHeight
                  },
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design small top app bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * This small [TopAppBar] has slots for a title, subtitle, navigation icon, and actions.
       *
       * ![Small top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/small-top-app-bar.png)
       *
       * A top app bar that uses a [PinnedScrollBehavior] to change its container color when content is
       * scrolled under it looks like:
       *
       * @sample androidx.compose.material3.samples.SimpleTopAppBarWithSubtitle
       *
       * A top app bar with a centered title and subtitle looks like:
       *
  - id: live-androidx-material3-material3-material3-appbar-lines-420-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 420
    endLine: 452
    sha256: 3cbc9ee717d1416fae395ec051a817c1bbdb148451c074ed3f9d8cd2a5681377
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @sample androidx.compose.material3.samples.SimpleTopAppBarWithSubtitleAndCenterAligned
       * @param title the title to be displayed in the top app bar
       * @param subtitle the subtitle to be displayed in the top app bar
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
       * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
       *   to collapse or expand, this value will represent the maximum height that the bar will be
       *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
       *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @param contentPadding the padding applied to the content of this [TopAppBar].
       *
       * @material3expressive
       */
      @Composable
      public fun TopAppBar(
          title: @Composable () -> Unit,
          subtitle: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
          expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
  - id: live-androidx-material3-material3-material3-appbar-lines-453-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 453
    endLine: 487
    sha256: 52c3de6ff84156095ae702801098164d571d0d76654e8a79390ec5ac16e17d5e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
          contentPadding: PaddingValues = TopAppBarDefaults.ContentPadding,
      ): Unit =
          SingleRowTopAppBar(
              modifier = modifier,
              title = title,
              titleTextStyle = AppBarSmallTokens.TitleFont.value,
              subtitle = subtitle,
              subtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
              titleHorizontalAlignment = titleHorizontalAlignment,
              navigationIcon = navigationIcon,
              actions = actions,
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      TopAppBarDefaults.TopAppBarExpandedHeight
                  } else {
                      expandedHeight
                  },
              contentPadding = contentPadding,
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design medium top app bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * ![Medium top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/medium-top-app-bar.png)
       *
       * This [MediumTopAppBar] has slots for a title, navigation icon, and actions. In its default
  - id: live-androidx-material3-material3-material3-appbar-lines-488-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 488
    endLine: 515
    sha256: 2c5c5232a8a0fb011e549f5bf1e95bbd326d0b284b8df9b05c98841bc1e63640
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * expanded state, the title is displayed in a second row under the navigation and actions.
       *
       * A medium top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and expand as
       * content is scrolled looks like:
       *
       * @sample androidx.compose.material3.samples.ExitUntilCollapsedMediumTopAppBar
       * @param title the title to be displayed in the top app bar. This title will be used in the app
       *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
       *   smaller sized [TextStyle]
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
       *   value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.MediumAppBarCollapsedHeight].
       * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
       *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
       *   will be allowed to expand. The expanded height is expected to be greater or equal to the
       *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
       *   this value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.MediumAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
  - id: live-androidx-material3-material3-material3-appbar-lines-516-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 516
    endLine: 550
    sha256: ab11478a2193d71ca0eb31931d3185c215808211a63eb1f9ac5a5deeebcd2fe9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @throws IllegalArgumentException if the provided [expandedHeight] is smaller than the
       *   [collapsedHeight]
       */
      @Composable
      public fun MediumTopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          collapsedHeight: Dp = TopAppBarDefaults.MediumAppBarCollapsedHeight,
          expandedHeight: Dp = TopAppBarDefaults.MediumAppBarExpandedHeight,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ): Unit =
          TwoRowsTopAppBar(
              modifier = modifier,
              title = title,
              titleTextStyle = AppBarMediumTokens.TitleFont.value,
              smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
              titleBottomPadding = MediumTitleBottomPadding,
              smallTitle = title,
              subtitle = null,
              subtitleTextStyle = TextStyle.Default,
              smallSubtitle = null,
              smallSubtitleTextStyle = TextStyle.Default,
              titleHorizontalAlignment = Alignment.Start,
              navigationIcon = navigationIcon,
              actions = actions,
              collapsedHeight =
                  if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                      TopAppBarDefaults.MediumAppBarCollapsedHeight
                  } else {
  - id: live-androidx-material3-material3-material3-appbar-lines-551-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 551
    endLine: 585
    sha256: 5e4cc8cc576df7112027a57468f9a4c374102b285989bbcc338ecd45b632df23
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      collapsedHeight
                  },
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      TopAppBarDefaults.MediumAppBarExpandedHeight
                  } else {
                      expandedHeight
                  },
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design medium flexible top app
       * bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * ![Medium top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/medium-top-app-bar.png)
       *
       * (Note: The image above shows the standard [MediumTopAppBar] layout, which is visually identical
       * to this bar when no subtitle is provided.)
       *
       * This `MediumFlexibleTopAppBar` has slots for a title, subtitle, navigation icon, and actions. In
       * its default expanded state, the title and subtitle are displayed in a second row under the
       * navigation and actions.
       *
       * A medium flexible top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and
       * expand as content is scrolled looks like:
       *
       * @sample androidx.compose.material3.samples.ExitUntilCollapsedMediumFlexibleTopAppBar
       *
       * A medium flexible top app bar with a centered title and subtitle looks like:
  - id: live-androidx-material3-material3-material3-appbar-lines-586-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 586
    endLine: 612
    sha256: 754ddd491a99d9a45b2d688952bc3da42b81df2263baa65860bb88719274bd25
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * @sample androidx.compose.material3.samples.MediumFlexibleTopAppBarWithSubtitleAndCenterAligned
       * @param title the title to be displayed in the top app bar. This title will be used in the app
       *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
       *   smaller sized [TextStyle]
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param subtitle optional subtitle to be displayed in the top app bar. This subtitle will be used
       *   in the app bar's expanded and collapsed states
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
       * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
       *   value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.MediumAppBarCollapsedHeight].
       * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
       *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
       *   will be allowed to expand. The expanded height is expected to be greater or equal to the
       *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
       *   this value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight] or
       *   [TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
  - id: live-androidx-material3-material3-material3-appbar-lines-613-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 613
    endLine: 647
    sha256: ea69cbaf19224f9b6086b9e36e8ddaa581acaf48fb07e20573bada9d5b24705d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @throws IllegalArgumentException if the provided [expandedHeight] is smaller than the
       *   [collapsedHeight]
       *
       * @material3expressive
       */
      @Composable
      public fun MediumFlexibleTopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          subtitle: (@Composable () -> Unit)? = null,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
          collapsedHeight: Dp = TopAppBarDefaults.MediumAppBarCollapsedHeight,
          expandedHeight: Dp =
              if (subtitle != null) {
                  TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight
              } else {
                  TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight
              },
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ): Unit =
          TwoRowsTopAppBar(
              modifier = modifier,
              title = title,
              titleTextStyle = AppBarMediumFlexibleTokens.TitleFont.value,
              smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
              titleBottomPadding = MediumTitleBottomPadding,
              smallTitle = title,
              subtitle = subtitle ?: {},
  - id: live-androidx-material3-material3-material3-appbar-lines-648-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 648
    endLine: 682
    sha256: c912771822f7f5bd15ff6aaf4ad24ede4609fe1c5f829ecf19d0a92db153d410
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              subtitleTextStyle = AppBarMediumFlexibleTokens.SubtitleFont.value,
              smallSubtitle = subtitle ?: {},
              smallSubtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
              titleHorizontalAlignment = titleHorizontalAlignment,
              navigationIcon = navigationIcon,
              actions = actions,
              collapsedHeight =
                  if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                      TopAppBarDefaults.MediumAppBarCollapsedHeight
                  } else {
                      collapsedHeight
                  },
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      if (subtitle != null) {
                          TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight
                      } else {
                          TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight
                      }
                  } else {
                      expandedHeight
                  },
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design large top app bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * ![Large top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/large-top-app-bar.png)
       *
  - id: live-androidx-material3-material3-material3-appbar-lines-683-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 683
    endLine: 710
    sha256: 821ec47f71dba1cf0cf36552ac78381b769cf3cb4f373eac0ec81d5083a52f22
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * This [LargeTopAppBar] has slots for a title, navigation icon, and actions. In its default
       * expanded state, the title is displayed in a second row under the navigation and actions.
       *
       * A large top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and expand as
       * content is scrolled looks like:
       *
       * @sample androidx.compose.material3.samples.ExitUntilCollapsedLargeTopAppBar
       * @param title the title to be displayed in the top app bar. This title will be used in the app
       *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
       *   smaller sized [TextStyle]
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
       *   value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.LargeAppBarCollapsedHeight].
       * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
       *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
       *   will be allowed to expand. The expanded height is expected to be greater or equal to the
       *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
       *   this value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.LargeAppBarExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
  - id: live-androidx-material3-material3-material3-appbar-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 71
    endLine: 105
    sha256: a8b2b2a7421237af174ec23d0fc8f57e90902a78f88d10f0bea53df9b477c9b5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.derivedStateOf
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.mutableFloatStateOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.saveable.Saver
      import androidx.compose.runtime.saveable.listSaver
      import androidx.compose.runtime.saveable.rememberSaveable
      import androidx.compose.runtime.setValue
      import androidx.compose.runtime.snapshots.Snapshot
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.draw.clipToBounds
      import androidx.compose.ui.draw.drawBehind
      import androidx.compose.ui.geometry.Offset
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.graphicsLayer
      import androidx.compose.ui.graphics.lerp
      import androidx.compose.ui.graphics.takeOrElse
      import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
      import androidx.compose.ui.input.nestedscroll.NestedScrollSource
      import androidx.compose.ui.input.pointer.pointerInput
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
      import androidx.compose.ui.layout.onSizeChanged
      import androidx.compose.ui.node.LayoutModifierNode
      import androidx.compose.ui.node.ModifierNodeElement
  - id: live-androidx-material3-material3-material3-appbar-lines-711-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 711
    endLine: 745
    sha256: ba11a1b7c637856db0043ffd5ce69b1884fefe11df41f4b867b82cf006082b9f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @throws IllegalArgumentException if the provided [expandedHeight] is smaller to the
       *   [collapsedHeight]
       */
      @Composable
      public fun LargeTopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          collapsedHeight: Dp = TopAppBarDefaults.LargeAppBarCollapsedHeight,
          expandedHeight: Dp = TopAppBarDefaults.LargeAppBarExpandedHeight,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ): Unit =
          TwoRowsTopAppBar(
              title = title,
              titleTextStyle = AppBarLargeTokens.TitleFont.value,
              smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
              titleBottomPadding = LargeTitleBottomPadding,
              smallTitle = title,
              modifier = modifier,
              subtitle = null,
              subtitleTextStyle = TextStyle.Default,
              smallSubtitle = null,
              smallSubtitleTextStyle = TextStyle.Default,
              titleHorizontalAlignment = Alignment.Start,
              navigationIcon = navigationIcon,
              actions = actions,
              collapsedHeight =
                  if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                      TopAppBarDefaults.LargeAppBarCollapsedHeight
  - id: live-androidx-material3-material3-material3-appbar-lines-746-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 746
    endLine: 780
    sha256: 64479daf0fdf5e9d10109c0ca26f4a22ee54b1c1dbfb6ea5b0e2b44c6acb10d2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  } else {
                      collapsedHeight
                  },
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      TopAppBarDefaults.LargeAppBarExpandedHeight
                  } else {
                      expandedHeight
                  },
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * [Material Design large flexible top app
       * bar](https://m3.material.io/components/top-app-bar/overview)
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * ![Large top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/large-top-app-bar.png)
       *
       * (Note: The image above shows the standard [LargeTopAppBar] layout, which is visually identical to
       * this bar when no subtitle is provided.)
       *
       * This `LargeFlexibleTopAppBar` has slots for a title, subtitle, navigation icon, and actions. In
       * its default expanded state, the title and subtitle are displayed in a second row under the
       * navigation and actions.
       *
       * A large flexible top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and
       * expand as content is scrolled looks like:
       *
       * @sample androidx.compose.material3.samples.ExitUntilCollapsedLargeFlexibleTopAppBar
       *
  - id: live-androidx-material3-material3-material3-appbar-lines-781-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 781
    endLine: 807
    sha256: 0cd7548572c2fa1566cbec68c63cf728031341a6e0b2c2a1358782d7b2b9697d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * A large flexible top app bar with a centered title and subtitle looks like:
       *
       * @sample androidx.compose.material3.samples.LargeFlexibleTopAppBarWithSubtitleAndCenterAligned
       * @param title the title to be displayed in the top app bar. This title will be used in the app
       *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
       *   smaller sized [TextStyle]
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param subtitle an optional subtitle to be displayed in the top app bar. This subtitle will be
       *   used in the app bar's expanded and collapsed states.
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
       * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
       *   value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.LargeAppBarCollapsedHeight].
       * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
       *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
       *   will be allowed to expand. The expanded height is expected to be greater or equal to the
       *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
       *   this value must be specified and finite, otherwise it will be ignored and replaced with
       *   [TopAppBarDefaults.LargeFlexibleAppBarWithSubtitleExpandedHeight] or
       *   [TopAppBarDefaults.LargeFlexibleAppBarWithoutSubtitleExpandedHeight].
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
  - id: live-androidx-material3-material3-material3-appbar-lines-808-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 808
    endLine: 842
    sha256: 722db1444e309514547e4d4d66c770c99f84b85cd3abd662bc30d26f95e6fccd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @throws IllegalArgumentException if the provided [expandedHeight] is smaller to the
       *   [collapsedHeight]
       *
       * @material3expressive
       */
      @Composable
      public fun LargeFlexibleTopAppBar(
          title: @Composable () -> Unit,
          modifier: Modifier = Modifier,
          subtitle: (@Composable () -> Unit)? = null,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
          collapsedHeight: Dp = TopAppBarDefaults.LargeAppBarCollapsedHeight,
          expandedHeight: Dp =
              if (subtitle != null) {
                  TopAppBarDefaults.LargeFlexibleAppBarWithSubtitleExpandedHeight
              } else {
                  TopAppBarDefaults.LargeFlexibleAppBarWithoutSubtitleExpandedHeight
              },
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ): Unit =
          TwoRowsTopAppBar(
              title = title,
              titleTextStyle = AppBarLargeFlexibleTokens.TitleFont.value,
              smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
              titleBottomPadding = LargeTitleBottomPadding,
              smallTitle = title,
              modifier = modifier,
  - id: live-androidx-material3-material3-material3-appbar-lines-843-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 843
    endLine: 877
    sha256: 619ca10ecbe115ac9919283c441b4428047a172dcd164b61affd08d602dcdac1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              subtitle = subtitle ?: {},
              subtitleTextStyle = AppBarLargeFlexibleTokens.SubtitleFont.value,
              smallSubtitle = subtitle ?: {},
              smallSubtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
              titleHorizontalAlignment = titleHorizontalAlignment,
              navigationIcon = navigationIcon,
              actions = actions,
              collapsedHeight =
                  if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                      TopAppBarDefaults.LargeAppBarCollapsedHeight
                  } else {
                      collapsedHeight
                  },
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      if (subtitle != null) {
                          TopAppBarDefaults.LargeFlexibleAppBarWithSubtitleExpandedHeight
                      } else {
                          TopAppBarDefaults.LargeFlexibleAppBarWithoutSubtitleExpandedHeight
                      }
                  } else {
                      expandedHeight
                  },
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )

      /**
       * A basic two-rows Material Design top app bar.
       *
       * Top app bars display information and actions at the top of a screen.
       *
       * ![Two rows top app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/medium-top-app-bar.png)
  - id: live-androidx-material3-material3-material3-appbar-lines-878-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 878
    endLine: 907
    sha256: 386ade179f6e4148b0fcebddfc971ca40e96651ebe249000be4bcb09f74dc02d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * (Note: The image above shows the standard [MediumTopAppBar] layout, which is visually identical
       * to this bar when no subtitle is provided.)
       *
       * This two-rows top app bar has slots for titles and subtitles, navigation icon, and actions. In
       * its default expanded state, the expanded title and subtitle are displayed in a second row under
       * the navigation and actions.
       *
       * By default, the two-rows top app bar will apply the [MediumFlexibleTopAppBar] text styles to the
       * expanded and collapsed titles and subtitles. You may override that by applying your own style to
       * the content you provide in the [title] and [subtitle] slots.
       *
       * A two-rows top app bar that uses a [scrollBehavior] to customize its nested scrolling behavior
       * when working in conjunction with scrolling content looks like:
       *
       * @sample androidx.compose.material3.samples.CustomTwoRowsTopAppBar
       * @param title a lambda for providing a title to be displayed in the top app bar in collapsed and
       *   expanded states. By default, the [MediumFlexibleTopAppBar] title [TextStyle]s are applied to
       *   the Composition (a medium-flexible-app-bar style when `expanded` is `true`, and a small-app-bar
       *   style when `expanded` is `false`), and you may override them on the provided component or by
       *   wrapping it with a composition local. Note that unlike the large or medium top app bars, the
       *   `TwoRowsTopAppBar` does not append bottom padding to the expanded title Composable by default.
       *   Padding should be applied directly to the provided expanded title, or to the [subtitle] that
       *   appears below it.
       * @param modifier the [Modifier] to be applied to this top app bar
       * @param subtitle a lambda for providing an optional subtitle to be displayed in the top app bar in
       *   collapsed and expanded states. By default, the [MediumFlexibleTopAppBar] subtitle [TextStyle]s
       *   are applied to the Composition (a medium-flexible-app-bar style when `expanded` is `true`, and
       *   a small-app-bar style when `expanded` is `false`), and you may override them on the provided
       *   component or by wrapping it with a composition local.
  - id: live-androidx-material3-material3-material3-appbar-lines-908-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 908
    endLine: 932
    sha256: ba5dbe28e7be85d2494a527cc77ab0e2c41e38d4b5b54e2a93657940752004c8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
       *   typically be an [IconButton] or [IconToggleButton].
       * @param actions the actions displayed at the end of the top app bar. This should typically be
       *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
       * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
       * @param collapsedHeight the app bar's height in its collapsed state. Note that this value might be
       *   adjusted to support displaying larger fonts. In case the provided value is [Dp.Unspecified] or
       *   [Dp.Infinity], the height will default to [TopAppBarDefaults.MediumAppBarCollapsedHeight].
       * @param expandedHeight this app bar's height in its expanded state. When a specified
       *   [scrollBehavior] causes the app bar to collapse or expand, this value will represent the total
       *   height that the app-bar will expand to. The expanded height is expected to be greater or equal
       *   to the [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise.
       *   Note that this value might be adjusted to support displaying larger fonts. In case the provided
       *   value is [Dp.Unspecified] or [Dp.Infinity], the height will default to
       *   [TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight] when a [subtitle] is
       *   provided, or to [TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight] when it's
       *   not.
       * @param windowInsets a window insets that app bar will respect.
       * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
       *   in different states. See [TopAppBarDefaults.topAppBarColors].
       * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
       *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
       *   work in conjunction with a scrolled content to change the top app bar appearance as the content
       *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
       * @throws IllegalArgumentException if the provided [expandedHeight] is smaller to the
  - id: live-androidx-material3-material3-material3-appbar-lines-933-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 933
    endLine: 967
    sha256: 6cfaf9ff059f38ae8faef02f8509f3d1a7f550ff221606dde27d1571ee348b65
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   [collapsedHeight]
       *
       * @material3expressive
       */
      @Composable
      public fun TwoRowsTopAppBar(
          title: @Composable (expanded: Boolean) -> Unit,
          modifier: Modifier = Modifier,
          subtitle: (@Composable (expanded: Boolean) -> Unit)? = null,
          navigationIcon: @Composable () -> Unit = {},
          actions: @Composable RowScope.() -> Unit = {},
          titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
          collapsedHeight: Dp = Dp.Unspecified,
          expandedHeight: Dp = Dp.Unspecified,
          windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
          colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
          scrollBehavior: TopAppBarScrollBehavior? = null,
      ) {
          TwoRowsTopAppBar(
              title = { title(true) },
              titleTextStyle = AppBarMediumFlexibleTokens.TitleFont.value,
              smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
              titleBottomPadding = 0.dp,
              smallTitle = { title(false) },
              modifier = modifier,
              subtitle = { subtitle?.invoke(true) },
              subtitleTextStyle = AppBarMediumFlexibleTokens.SubtitleFont.value,
              smallSubtitle = { subtitle?.invoke(false) },
              smallSubtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
              titleHorizontalAlignment = titleHorizontalAlignment,
              navigationIcon = navigationIcon,
              actions = actions,
              collapsedHeight =
                  if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                      // Default to the medium app-bar collapsed height
  - id: live-androidx-material3-material3-material3-appbar-lines-968-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    revision: 48e6a78a172214bea84c1f036e4194a84e8c8c1f
    path: compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt
    startLine: 968
    endLine: 1002
    sha256: 81bf9f41483c5b2c3fc60003386095c99eaa851e2c2727adfca9a4175525a876
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      TopAppBarDefaults.MediumAppBarCollapsedHeight
                  } else {
                      collapsedHeight
                  },
              expandedHeight =
                  if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                      // Default to the medium app-bar expanded height
                      if (subtitle != null) {
                          TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight
                      } else {
                          TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight
                      }
                  } else {
                      expandedHeight
                  },
              windowInsets = windowInsets,
              colors = colors,
              scrollBehavior = scrollBehavior,
          )
      }

      /**
       * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
       *
       * A bottom app bar displays navigation and key actions at the bottom of small screens.
       *
       * ![Bottom app bar
       * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
       *
       * @sample androidx.compose.material3.samples.SimpleBottomAppBar
       *
       * It can optionally display a [FloatingActionButton] embedded at the end of the BottomAppBar.
       *
       * @sample androidx.compose.material3.samples.BottomAppBarWithFAB
       *
compose:
  id: live-androidx-material3-material3-material3-appbar
  artifact: androidx.compose.material3:material3
  fqn: androidx.compose.material3
  sections:
    - id: live-androidx-material3-material3-material3-appbar-lines-1
      title: androidx.compose.material3 AppBar.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1003
      title: androidx.compose.material3 AppBar.kt source (lines 1003–1037)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1003-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1038
      title: androidx.compose.material3 AppBar.kt source (lines 1038–1072)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarScrollBehavior
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1038-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-106
      title: androidx.compose.material3 AppBar.kt source (lines 106–140)
      aliases:
        - androidx.compose.material3.TopAppBar
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-106-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1073
      title: androidx.compose.material3 AppBar.kt source (lines 1073–1107)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1073-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1108
      title: androidx.compose.material3 AppBar.kt source (lines 1108–1142)
      aliases:
        - androidx.compose.material3.BottomAppBar
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1108-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1143
      title: androidx.compose.material3 AppBar.kt source (lines 1143–1177)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1143-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1178
      title: androidx.compose.material3 AppBar.kt source (lines 1178–1212)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1178-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1213
      title: androidx.compose.material3 AppBar.kt source (lines 1213–1247)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1213-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1248
      title: androidx.compose.material3 AppBar.kt source (lines 1248–1282)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1248-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1283
      title: androidx.compose.material3 AppBar.kt source (lines 1283–1314)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.FlexibleBottomAppBar
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1283-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1315
      title: androidx.compose.material3 AppBar.kt source (lines 1315–1349)
      aliases:
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1315-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1350
      title: androidx.compose.material3 AppBar.kt source (lines 1350–1384)
      aliases:
        - androidx.compose.material3.FlexibleBottomAppBar
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1350-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1385
      title: androidx.compose.material3 AppBar.kt source (lines 1385–1419)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1385-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-141
      title: androidx.compose.material3 AppBar.kt source (lines 141–175)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-141-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1420
      title: androidx.compose.material3 AppBar.kt source (lines 1420–1454)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1420-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1455
      title: androidx.compose.material3 AppBar.kt source (lines 1455–1489)
      aliases:
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1455-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1490
      title: androidx.compose.material3 AppBar.kt source (lines 1490–1524)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1490-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1525
      title: androidx.compose.material3 AppBar.kt source (lines 1525–1559)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1525-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1560
      title: androidx.compose.material3 AppBar.kt source (lines 1560–1594)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1560-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1595
      title: androidx.compose.material3 AppBar.kt source (lines 1595–1629)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1595-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1630
      title: androidx.compose.material3 AppBar.kt source (lines 1630–1664)
      aliases:
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1630-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1665
      title: androidx.compose.material3 AppBar.kt source (lines 1665–1699)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.CenterAlignedTopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1665-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1700
      title: androidx.compose.material3 AppBar.kt source (lines 1700–1734)
      aliases:
        - androidx.compose.material3.CenterAlignedTopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1700-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1735
      title: androidx.compose.material3 AppBar.kt source (lines 1735–1769)
      aliases:
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1735-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-176
      title: androidx.compose.material3 AppBar.kt source (lines 176–210)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-176-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1770
      title: androidx.compose.material3 AppBar.kt source (lines 1770–1804)
      aliases:
        - androidx.compose.material3.LargeTopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1770-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1805
      title: androidx.compose.material3 AppBar.kt source (lines 1805–1839)
      aliases:
        - androidx.compose.material3.LargeTopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1805-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1840
      title: androidx.compose.material3 AppBar.kt source (lines 1840–1874)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1840-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1875
      title: androidx.compose.material3 AppBar.kt source (lines 1875–1909)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1875-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1910
      title: androidx.compose.material3 AppBar.kt source (lines 1910–1944)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1910-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1945
      title: androidx.compose.material3 AppBar.kt source (lines 1945–1979)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1945-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-1980
      title: androidx.compose.material3 AppBar.kt source (lines 1980–2014)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.rememberTopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-1980-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2015
      title: androidx.compose.material3 AppBar.kt source (lines 2015–2049)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2015-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2050
      title: androidx.compose.material3 AppBar.kt source (lines 2050–2084)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2050-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2085
      title: androidx.compose.material3 AppBar.kt source (lines 2085–2119)
      aliases:
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.rememberTopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2085-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-211
      title: androidx.compose.material3 AppBar.kt source (lines 211–245)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-211-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2120
      title: androidx.compose.material3 AppBar.kt source (lines 2120–2154)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.CenterAlignedTopAppBar
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.MediumFlexibleTopAppBar
        - androidx.compose.material3.LargeTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2120-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2155
      title: androidx.compose.material3 AppBar.kt source (lines 2155–2189)
      aliases:
        - androidx.compose.material3.LargeFlexibleTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2155-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2190
      title: androidx.compose.material3 AppBar.kt source (lines 2190–2224)
      aliases:
        - androidx.compose.material3.rememberTopAppBarState
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2190-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2225
      title: androidx.compose.material3 AppBar.kt source (lines 2225–2259)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2225-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2260
      title: androidx.compose.material3 AppBar.kt source (lines 2260–2294)
      aliases:
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2260-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2295
      title: androidx.compose.material3 AppBar.kt source (lines 2295–2329)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2295-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2330
      title: androidx.compose.material3 AppBar.kt source (lines 2330–2364)
      aliases:
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2330-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2365
      title: androidx.compose.material3 AppBar.kt source (lines 2365–2399)
      aliases:
        - androidx.compose.material3.TopAppBarState
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2365-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2400
      title: androidx.compose.material3 AppBar.kt source (lines 2400–2434)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarDefaults
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2400-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2435
      title: androidx.compose.material3 AppBar.kt source (lines 2435–2469)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.BottomAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2435-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-246
      title: androidx.compose.material3 AppBar.kt source (lines 246–280)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-246-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2470
      title: androidx.compose.material3 AppBar.kt source (lines 2470–2504)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.FlexibleBottomAppBar
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2470-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2505
      title: androidx.compose.material3 AppBar.kt source (lines 2505–2539)
      aliases:
        - androidx.compose.material3.FlexibleBottomAppBar
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.rememberBottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2505-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2540
      title: androidx.compose.material3 AppBar.kt source (lines 2540–2574)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarDefaults
        - androidx.compose.material3.rememberBottomAppBarState
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2540-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2575
      title: androidx.compose.material3 AppBar.kt source (lines 2575–2609)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.rememberBottomAppBarState
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2575-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2610
      title: androidx.compose.material3 AppBar.kt source (lines 2610–2644)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2610-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2645
      title: androidx.compose.material3 AppBar.kt source (lines 2645–2679)
      aliases:
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2645-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2680
      title: androidx.compose.material3 AppBar.kt source (lines 2680–2714)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2680-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2715
      title: androidx.compose.material3 AppBar.kt source (lines 2715–2749)
      aliases:
        - androidx.compose.material3.BottomAppBarScrollBehavior
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2715-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2750
      title: androidx.compose.material3 AppBar.kt source (lines 2750–2784)
      aliases:
        - androidx.compose.material3.BottomAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2750-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2785
      title: androidx.compose.material3 AppBar.kt source (lines 2785–2819)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2785-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-281
      title: androidx.compose.material3 AppBar.kt source (lines 281–315)
      aliases:
        - androidx.compose.material3.CenterAlignedTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-281-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2820
      title: androidx.compose.material3 AppBar.kt source (lines 2820–2854)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2820-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2855
      title: androidx.compose.material3 AppBar.kt source (lines 2855–2889)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2855-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2890
      title: androidx.compose.material3 AppBar.kt source (lines 2890–2924)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2890-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2925
      title: androidx.compose.material3 AppBar.kt source (lines 2925–2959)
      aliases:
        - androidx.compose.material3.TwoRowsTopAppBar
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2925-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2960
      title: androidx.compose.material3 AppBar.kt source (lines 2960–2994)
      aliases:
        - androidx.compose.material3.TwoRowsTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2960-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-2995
      title: androidx.compose.material3 AppBar.kt source (lines 2995–3029)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-2995-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3030
      title: androidx.compose.material3 AppBar.kt source (lines 3030–3064)
      aliases:
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3030-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3065
      title: androidx.compose.material3 AppBar.kt source (lines 3065–3099)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3065-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3100
      title: androidx.compose.material3 AppBar.kt source (lines 3100–3134)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TwoRowsTopAppBar
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3100-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3135
      title: androidx.compose.material3 AppBar.kt source (lines 3135–3169)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3135-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-316
      title: androidx.compose.material3 AppBar.kt source (lines 316–350)
      aliases:
        - androidx.compose.material3.CenterAlignedTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-316-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3170
      title: androidx.compose.material3 AppBar.kt source (lines 3170–3204)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3170-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3205
      title: androidx.compose.material3 AppBar.kt source (lines 3205–3239)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3205-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3240
      title: androidx.compose.material3 AppBar.kt source (lines 3240–3274)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3240-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3275
      title: androidx.compose.material3 AppBar.kt source (lines 3275–3309)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3275-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3310
      title: androidx.compose.material3 AppBar.kt source (lines 3310–3344)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3310-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3345
      title: androidx.compose.material3 AppBar.kt source (lines 3345–3379)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3345-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3380
      title: androidx.compose.material3 AppBar.kt source (lines 3380–3414)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3380-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3415
      title: androidx.compose.material3 AppBar.kt source (lines 3415–3449)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3415-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3450
      title: androidx.compose.material3 AppBar.kt source (lines 3450–3484)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3450-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3485
      title: androidx.compose.material3 AppBar.kt source (lines 3485–3519)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3485-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-351
      title: androidx.compose.material3 AppBar.kt source (lines 351–384)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.CenterAlignedTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-351-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3520
      title: androidx.compose.material3 AppBar.kt source (lines 3520–3554)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3520-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3555
      title: androidx.compose.material3 AppBar.kt source (lines 3555–3589)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3555-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3590
      title: androidx.compose.material3 AppBar.kt source (lines 3590–3624)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3590-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-36
      title: androidx.compose.material3 AppBar.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-36-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3625
      title: androidx.compose.material3 AppBar.kt source (lines 3625–3659)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3625-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3660
      title: androidx.compose.material3 AppBar.kt source (lines 3660–3694)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3660-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3695
      title: androidx.compose.material3 AppBar.kt source (lines 3695–3729)
      aliases:
        - androidx.compose.material3.TopAppBarState
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3695-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3730
      title: androidx.compose.material3 AppBar.kt source (lines 3730–3764)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3730-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-3765
      title: androidx.compose.material3 AppBar.kt source (lines 3765–3781)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-3765-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-385
      title: androidx.compose.material3 AppBar.kt source (lines 385–419)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-385-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-420
      title: androidx.compose.material3 AppBar.kt source (lines 420–452)
      aliases:
        - androidx.compose.material3.TopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-420-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-453
      title: androidx.compose.material3 AppBar.kt source (lines 453–487)
      aliases:
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-453-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-488
      title: androidx.compose.material3 AppBar.kt source (lines 488–515)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-488-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-516
      title: androidx.compose.material3 AppBar.kt source (lines 516–550)
      aliases:
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.TwoRowsTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-516-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-551
      title: androidx.compose.material3 AppBar.kt source (lines 551–585)
      aliases:
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.MediumFlexibleTopAppBar
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-551-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-586
      title: androidx.compose.material3 AppBar.kt source (lines 586–612)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-586-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-613
      title: androidx.compose.material3 AppBar.kt source (lines 613–647)
      aliases:
        - androidx.compose.material3.MediumFlexibleTopAppBar
        - androidx.compose.material3.TwoRowsTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-613-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-648
      title: androidx.compose.material3 AppBar.kt source (lines 648–682)
      aliases:
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-648-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-683
      title: androidx.compose.material3 AppBar.kt source (lines 683–710)
      aliases:
        - androidx.compose.material3.LargeTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-683-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-71
      title: androidx.compose.material3 AppBar.kt source (lines 71–105)
      aliases: []
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-71-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-711
      title: androidx.compose.material3 AppBar.kt source (lines 711–745)
      aliases:
        - androidx.compose.material3.LargeTopAppBar
        - androidx.compose.material3.TwoRowsTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-711-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-746
      title: androidx.compose.material3 AppBar.kt source (lines 746–780)
      aliases:
        - androidx.compose.material3.LargeTopAppBar
        - androidx.compose.material3.LargeFlexibleTopAppBar
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-746-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-781
      title: androidx.compose.material3 AppBar.kt source (lines 781–807)
      aliases:
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-781-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-808
      title: androidx.compose.material3 AppBar.kt source (lines 808–842)
      aliases:
        - androidx.compose.material3.LargeFlexibleTopAppBar
        - androidx.compose.material3.TwoRowsTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-808-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-843
      title: androidx.compose.material3 AppBar.kt source (lines 843–877)
      aliases:
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-843-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-878
      title: androidx.compose.material3 AppBar.kt source (lines 878–907)
      aliases:
        - androidx.compose.material3.MediumTopAppBar
        - androidx.compose.material3.MediumFlexibleTopAppBar
        - androidx.compose.material3.TwoRowsTopAppBar
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-878-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-908
      title: androidx.compose.material3 AppBar.kt source (lines 908–932)
      aliases:
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-908-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-933
      title: androidx.compose.material3 AppBar.kt source (lines 933–967)
      aliases:
        - androidx.compose.material3.TwoRowsTopAppBar
        - androidx.compose.material3.TopAppBarScrollBehavior
        - androidx.compose.material3.TopAppBarDefaults
        - androidx.compose.material3.TopAppBarColors
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-933-source
      relatedIds: []
    - id: live-androidx-material3-material3-material3-appbar-lines-968
      title: androidx.compose.material3 AppBar.kt source (lines 968–1002)
      aliases:
        - androidx.compose.material3.BottomAppBar
        - androidx.compose.material3.TopAppBarDefaults
      requires:
        - artifact: androidx.compose.material3:material3
          version: null
      sourceIds:
        - live-androidx-material3-material3-material3-appbar-lines-968-source
      relatedIds: []
---

# androidx.compose.material3 AppBar.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt

## androidx.compose.material3 AppBar.kt source (lines 1–35)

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
import androidx.compose.animation.core.AnimationSpec
import androidx.compose.animation.core.AnimationState
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.DecayAnimationSpec
import androidx.compose.animation.core.FastOutLinearInEasing
import androidx.compose.animation.core.animateDecay
import androidx.compose.animation.core.animateTo
import androidx.compose.animation.rememberSplineBasedDecay
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.ScrollableState
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues

Sources: [live-androidx-material3-material3-material3-appbar-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1003–1037)

 * Also see [NavigationBar].
 *
 * @param actions the icon content of this BottomAppBar. The default layout here is a [Row], so
 *   content inside will be placed horizontally.
 * @param modifier the [Modifier] to be applied to this BottomAppBar
 * @param floatingActionButton optional floating action button at the end of this BottomAppBar
 * @param containerColor the color used for the background of this BottomAppBar. Use
 *   [Color.Transparent] to have no color.
 * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
 *   the matching content color for [containerColor], or to the current [LocalContentColor] if
 *   [containerColor] is not a color from the theme.
 * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
 *   overlay is applied on top of the container. A higher tonal elevation value will result in a
 *   darker color in light theme and lighter color in dark theme. See also: [Surface].
 * @param contentPadding the padding applied to the content of this BottomAppBar
 * @param windowInsets a window insets that app bar will respect.
 */
@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BottomAppBar(
    actions: @Composable RowScope.() -> Unit,
    modifier: Modifier = Modifier,
    floatingActionButton: @Composable (() -> Unit)? = null,
    containerColor: Color = BottomAppBarDefaults.containerColor,
    contentColor: Color = contentColorFor(containerColor),
    tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
    contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
    windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
): Unit =
    BottomAppBar(
        actions = actions,
        modifier = modifier,
        floatingActionButton = floatingActionButton,
        containerColor = containerColor,
        contentColor = contentColor,

Sources: [live-androidx-material3-material3-material3-appbar-lines-1003-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1038–1072)

        tonalElevation = tonalElevation,
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        scrollBehavior = null,
    )

/**
 * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
 *
 * A bottom app bar displays navigation and key actions at the bottom of small screens.
 *
 * ![Bottom app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
 *
 * @sample androidx.compose.material3.samples.SimpleBottomAppBar
 *
 * It can optionally display a [FloatingActionButton] embedded at the end of the [BottomAppBar].
 *
 * @sample androidx.compose.material3.samples.BottomAppBarWithFAB
 *
 * A bottom app bar that uses a [BottomAppBarScrollBehavior] to customize its nested scrolling
 * behavior when working in conjunction with scrolling content looks like:
 *
 * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBar
 *
 * Also see [NavigationBar].
 *
 * @param actions the icon content of this [BottomAppBar]. The default layout here is a [Row], so
 *   content inside will be placed horizontally.
 * @param modifier the [Modifier] to be applied to this [BottomAppBar]
 * @param floatingActionButton optional floating action button at the end of this [BottomAppBar]
 * @param containerColor the color used for the background of this [BottomAppBar]. Use
 *   [Color.Transparent] to have no color.
 * @param contentColor the preferred color for content inside this [BottomAppBar]. Defaults to
 *   either the matching content color for [containerColor], or to the current [LocalContentColor]

Sources: [live-androidx-material3-material3-material3-appbar-lines-1038-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 106–140)

import androidx.compose.ui.platform.InspectorInfo
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.isTraversalGroup
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.isFinite
import androidx.compose.ui.unit.isSpecified
import androidx.compose.ui.util.fastFirst
import androidx.compose.ui.util.fastMaxOfOrNull
import androidx.compose.ui.util.fastSumBy
import kotlin.math.abs
import kotlin.math.absoluteValue
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * [Material Design small top app bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * This small TopAppBar has slots for a title, navigation icon, and actions.
 *
 * ![Small top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/small-top-app-bar.png)
 *
 * A simple top app bar looks like:
 *
 * @sample androidx.compose.material3.samples.SimpleTopAppBar
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1073–1107)

 *   if [containerColor] is not a color from the theme.
 * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
 *   overlay is applied on top of the container. A higher tonal elevation value will result in a
 *   darker color in light theme and lighter color in dark theme. See also: [Surface].
 * @param contentPadding the padding applied to the content of this [BottomAppBar]
 * @param windowInsets a window insets that app bar will respect.
 * @param scrollBehavior a [BottomAppBarScrollBehavior] which holds various offset values that will
 *   be applied by this bottom app bar to set up its height. A scroll behavior is designed to work
 *   in conjunction with a scrolled content to change the bottom app bar appearance as the content
 *   scrolls. Note that the bottom app bar will not react to scrolling in case a touch exploration
 *   service (e.g., TalkBack) is active. See [BottomAppBarScrollBehavior.nestedScrollConnection].
 */
@Composable
public fun BottomAppBar(
    actions: @Composable RowScope.() -> Unit,
    modifier: Modifier = Modifier,
    floatingActionButton: @Composable (() -> Unit)? = null,
    containerColor: Color = BottomAppBarDefaults.containerColor,
    contentColor: Color = contentColorFor(containerColor),
    tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
    contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
    windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
    scrollBehavior: BottomAppBarScrollBehavior? = null,
): Unit =
    BottomAppBar(
        modifier = modifier,
        containerColor = containerColor,
        contentColor = contentColor,
        tonalElevation = tonalElevation,
        windowInsets = windowInsets,
        contentPadding = contentPadding,
        scrollBehavior = scrollBehavior,
    ) {
        Row(
            modifier = Modifier.weight(1f),

Sources: [live-androidx-material3-material3-material3-appbar-lines-1073-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1108–1142)

            horizontalArrangement = Arrangement.Start,
            verticalAlignment = Alignment.CenterVertically,
            content = actions,
        )
        if (floatingActionButton != null) {
            Box(
                Modifier.fillMaxHeight()
                    .padding(top = FABVerticalPadding, end = FABHorizontalPadding),
                contentAlignment = Alignment.TopStart,
            ) {
                floatingActionButton()
            }
        }
    }

/**
 * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
 *
 * A bottom app bar displays navigation and key actions at the bottom of small screens.
 *
 * ![Bottom app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
 *
 * If you are interested in displaying a [FloatingActionButton], consider using another overload.
 *
 * Also see [NavigationBar].
 *
 * @param modifier the [Modifier] to be applied to this BottomAppBar
 * @param containerColor the color used for the background of this BottomAppBar. Use
 *   [Color.Transparent] to have no color.
 * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
 *   the matching content color for [containerColor], or to the current [LocalContentColor] if
 *   [containerColor] is not a color from the theme.
 * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
 *   overlay is applied on top of the container. A higher tonal elevation value will result in a

Sources: [live-androidx-material3-material3-material3-appbar-lines-1108-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1143–1177)

 *   darker color in light theme and lighter color in dark theme. See also: [Surface].
 * @param contentPadding the padding applied to the content of this BottomAppBar
 * @param windowInsets a window insets that app bar will respect.
 * @param content the content of this BottomAppBar. The default layout here is a [Row], so content
 *   inside will be placed horizontally.
 */
@Deprecated("Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun BottomAppBar(
    modifier: Modifier = Modifier,
    containerColor: Color = BottomAppBarDefaults.containerColor,
    contentColor: Color = contentColorFor(containerColor),
    tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
    contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
    windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
    content: @Composable RowScope.() -> Unit,
): Unit =
    BottomAppBar(
        modifier = modifier,
        containerColor = containerColor,
        contentColor = contentColor,
        tonalElevation = tonalElevation,
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        scrollBehavior = null,
        content = content,
    )

/**
 * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
 *
 * A bottom app bar displays navigation and key actions at the bottom of small screens.
 *
 * ![Bottom app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)

Sources: [live-androidx-material3-material3-material3-appbar-lines-1143-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1178–1212)

 *
 * If you are interested in displaying a [FloatingActionButton], consider using another overload.
 *
 * Also see [NavigationBar].
 *
 * @param modifier the [Modifier] to be applied to this BottomAppBar
 * @param containerColor the color used for the background of this BottomAppBar. Use
 *   [Color.Transparent] to have no color.
 * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
 *   the matching content color for [containerColor], or to the current [LocalContentColor] if
 *   [containerColor] is not a color from the theme.
 * @param tonalElevation when [containerColor] is [ColorScheme.surface], a translucent primary color
 *   overlay is applied on top of the container. A higher tonal elevation value will result in a
 *   darker color in light theme and lighter color in dark theme. See also: [Surface].
 * @param contentPadding the padding applied to the content of this BottomAppBar
 * @param windowInsets a window insets that app bar will respect.
 * @param scrollBehavior a [BottomAppBarScrollBehavior] which holds various offset values that will
 *   be applied by this bottom app bar to set up its height. A scroll behavior is designed to work
 *   in conjunction with a scrolled content to change the bottom app bar appearance as the content
 *   scrolls. Note that the bottom app bar will not react to scrolling in case a touch exploration
 *   service (e.g., TalkBack) is active. See [BottomAppBarScrollBehavior.nestedScrollConnection].
 * @param content the content of this BottomAppBar. The default layout here is a [Row], so content
 *   inside will be placed horizontally.
 */
@Composable
public fun BottomAppBar(
    modifier: Modifier = Modifier,
    containerColor: Color = BottomAppBarDefaults.containerColor,
    contentColor: Color = contentColorFor(containerColor),
    tonalElevation: Dp = BottomAppBarDefaults.ContainerElevation,
    contentPadding: PaddingValues = BottomAppBarDefaults.ContentPadding,
    windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
    scrollBehavior: BottomAppBarScrollBehavior? = null,
    content: @Composable RowScope.() -> Unit,
) {

Sources: [live-androidx-material3-material3-material3-appbar-lines-1178-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1213–1247)

    BottomAppBarLayout(
        containerHeight = BottomAppBarTokens.ContainerHeight,
        horizontalArrangement = Arrangement.Start,
        modifier = modifier,
        containerColor = containerColor,
        contentColor = contentColor,
        tonalElevation = tonalElevation,
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        scrollBehavior = scrollBehavior,
        content = content,
    )
}

// TODO missing image of the flexible bottom app bar.
/**
 * [Material Design flexible bottom app
 * bar](https://m3.material.io/components/bottom-app-bar/overview)
 *
 * A flexible bottom app bar displays navigation and key actions at the bottom of small screens.
 *
 * This variation of the Bottom app bar has a [horizontalArrangement] parameter for controlling the
 * way the content is arranged. Also, it allows more flexibility in controlling the bar's expanded
 * height with an [expandedHeight] value.
 *
 * If you are interested in displaying a [FloatingActionButton], consider using another overload
 * that takes a [FloatingActionButton] parameter.
 *
 * Also see [NavigationBar].
 *
 * A flexible bottom app bar can be configured with a [horizontalArrangement], and can optionally
 * use a [BottomAppBarScrollBehavior] to collapse or expand on scroll:
 *
 * A bottom app bar with an actions row that automatically handles overflow when items do not fit:
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-1213-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1248–1282)

 * @sample androidx.compose.material3.samples.BottomAppBarWithOverflow
 *
 * A bottom app bar collapsing on scroll, with items spaced around:
 *
 * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarSpacedAround
 *
 * A bottom app bar collapsing on scroll, with items spaced between:
 *
 * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarSpacedBetween
 *
 * A bottom app bar collapsing on scroll, with items spaced evenly:
 *
 * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarSpacedEvenly
 *
 * A bottom app bar collapsing on scroll, with items in a fixed arrangement:
 *
 * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarFixed
 *
 * A bottom app bar collapsing on scroll, with items in a fixed arrangement and a custom color:
 *
 * @sample androidx.compose.material3.samples.ExitAlwaysBottomAppBarFixedVibrant
 * @param modifier the [Modifier] to be applied to this BottomAppBar
 * @param containerColor the color used for the background of this BottomAppBar. Use
 *   [Color.Transparent] to have no color.
 * @param contentColor the preferred color for content inside this BottomAppBar. Defaults to either
 *   the matching content color for [containerColor], or to the current [LocalContentColor] if
 *   [containerColor] is not a color from the theme.
 * @param contentPadding the padding applied to the content of this BottomAppBar
 * @param horizontalArrangement the horizontal arrangement of the content inside this BottomAppBar
 * @param expandedHeight the height of this bottom bar when fully expanded, or its minimum expanded
 *   height when [maxExpandedHeight] allows growth beyond this value. This height includes
 *   [contentPadding] and excludes [windowInsets] (which are added on top of the bar height). If a
 *   [scrollBehavior] is provided, the bar collapses and expands based on scrolling. This [Dp] value
 *   must be specified, finite, and greater than zero; otherwise,
 *   [BottomAppBarDefaults.FlexibleBottomAppBarHeight] is used.

Sources: [live-androidx-material3-material3-material3-appbar-lines-1248-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1283–1314)

 * @param windowInsets a window insets that app bar will respect.
 * @param scrollBehavior a [BottomAppBarScrollBehavior] which holds various offset values that will
 *   be applied by this bottom app bar to set up its height. A scroll behavior is designed to work
 *   in conjunction with a scrolled content to change the bottom app bar appearance as the content
 *   scrolls. Note that the bottom app bar will not react to scrolling in case a touch exploration
 *   service (e.g., TalkBack) is active. See [BottomAppBarScrollBehavior.nestedScrollConnection].
 * @param maxExpandedHeight the maximum height this bottom bar can grow to when expanded to fit its
 *   content (for example, under large font scaling). Like [expandedHeight], this height includes
 *   [contentPadding] and excludes [windowInsets]. Defaults to the resolved [expandedHeight],
 *   keeping the bar at a fixed height. Pass [Dp.Unspecified] or [Dp.Infinity] to allow unbounded
 *   content-driven growth above the resolved [expandedHeight]. Non-positive values or values less
 *   than the resolved [expandedHeight] are coerced to the resolved [expandedHeight]. Note that when
 *   [maxExpandedHeight] allows growth, children using
 *   [androidx.compose.foundation.layout.fillMaxHeight] (including [VerticalDivider]) will stretch
 *   up to [maxExpandedHeight], or fill all available screen height when unbounded, unless given an
 *   explicit height.
 * @param content the content of this BottomAppBar. The default layout here is a [Row], so content
 *   inside will be placed horizontally.
 *
 * @material3expressive
 */
@Composable
public fun FlexibleBottomAppBar(
    modifier: Modifier = Modifier,
    containerColor: Color = BottomAppBarDefaults.containerColor,
    contentColor: Color = contentColorFor(containerColor),
    contentPadding: PaddingValues = BottomAppBarDefaults.FlexibleContentPadding,
    horizontalArrangement: Arrangement.Horizontal =
        BottomAppBarDefaults.FlexibleHorizontalArrangement,
    expandedHeight: Dp = BottomAppBarDefaults.FlexibleBottomAppBarHeight,
    windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
    scrollBehavior: BottomAppBarScrollBehavior? = null,

Sources: [live-androidx-material3-material3-material3-appbar-lines-1283-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1315–1349)

    maxExpandedHeight: Dp =
        if (expandedHeight.isFinite && expandedHeight.isSpecified && expandedHeight > 0.dp) {
            expandedHeight
        } else {
            BottomAppBarDefaults.FlexibleBottomAppBarHeight
        },
    content: @Composable RowScope.() -> Unit,
) {
    val minContainerHeight =
        if (expandedHeight.isFinite && expandedHeight.isSpecified && expandedHeight > 0.dp) {
            expandedHeight
        } else {
            BottomAppBarDefaults.FlexibleBottomAppBarHeight
        }
    val maxContainerHeight =
        when {
            maxExpandedHeight == Dp.Unspecified || maxExpandedHeight == Dp.Infinity -> Dp.Infinity
            maxExpandedHeight.isFinite && maxExpandedHeight > 0.dp ->
                maxExpandedHeight.coerceAtLeast(minContainerHeight)
            else -> minContainerHeight
        }
    BottomAppBarLayout(
        containerHeight = minContainerHeight,
        maxContainerHeight = maxContainerHeight,
        horizontalArrangement = horizontalArrangement,
        modifier = modifier,
        containerColor = containerColor,
        contentColor = contentColor,
        tonalElevation = AppBarTokens.ContainerElevation,
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        scrollBehavior = scrollBehavior,
        content = content,
    )
}

Sources: [live-androidx-material3-material3-material3-appbar-lines-1315-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1350–1384)


@Deprecated(message = "Maintained for binary compatibility", level = DeprecationLevel.HIDDEN)
@Composable
public fun FlexibleBottomAppBar(
    modifier: Modifier = Modifier,
    containerColor: Color = BottomAppBarDefaults.containerColor,
    contentColor: Color = contentColorFor(containerColor),
    contentPadding: PaddingValues = BottomAppBarDefaults.FlexibleContentPadding,
    horizontalArrangement: Arrangement.Horizontal =
        BottomAppBarDefaults.FlexibleHorizontalArrangement,
    expandedHeight: Dp = BottomAppBarDefaults.FlexibleBottomAppBarHeight,
    windowInsets: WindowInsets = BottomAppBarDefaults.windowInsets,
    scrollBehavior: BottomAppBarScrollBehavior? = null,
    content: @Composable RowScope.() -> Unit,
): Unit =
    FlexibleBottomAppBar(
        modifier = modifier,
        containerColor = containerColor,
        contentColor = contentColor,
        contentPadding = contentPadding,
        horizontalArrangement = horizontalArrangement,
        expandedHeight = expandedHeight,
        windowInsets = windowInsets,
        scrollBehavior = scrollBehavior,
        content = content,
    )

@Composable
private fun BottomAppBarLayout(
    containerHeight: Dp,
    horizontalArrangement: Arrangement.Horizontal,
    modifier: Modifier = Modifier,
    containerColor: Color,
    contentColor: Color,
    tonalElevation: Dp,

Sources: [live-androidx-material3-material3-material3-appbar-lines-1350-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1385–1419)

    contentPadding: PaddingValues,
    windowInsets: WindowInsets,
    scrollBehavior: BottomAppBarScrollBehavior?,
    maxContainerHeight: Dp = containerHeight,
    content: @Composable RowScope.() -> Unit,
) {
    val touchExplorationServiceEnabled by rememberTouchExplorationService()
    val activeScrollBehavior = if (!touchExplorationServiceEnabled) scrollBehavior else null
    // Set up support for resizing the bottom app bar when vertically dragging the bar itself.
    val appBarDragModifier =
        if (activeScrollBehavior != null && !activeScrollBehavior.isPinned) {
            Modifier.draggable(
                orientation = Orientation.Vertical,
                state =
                    rememberDraggableState { delta ->
                        activeScrollBehavior.state.heightOffset -= delta
                    },
                onDragStopped = { velocity ->
                    settleAppBarBottom(
                        activeScrollBehavior.state,
                        velocity,
                        activeScrollBehavior.flingAnimationSpec,
                        activeScrollBehavior.snapAnimationSpec,
                    )
                },
            )
        } else {
            Modifier
        }

    val heightModifier =
        if (maxContainerHeight == containerHeight) {
            Modifier.height(containerHeight)
        } else {
            Modifier.heightIn(

Sources: [live-androidx-material3-material3-material3-appbar-lines-1385-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 141–175)

 * A top app bar that uses a [PinnedScrollBehavior] to change its container color when content is
 * scrolled under it looks like:
 *
 * @sample androidx.compose.material3.samples.PinnedTopAppBar
 *
 * A top app bar that uses an [EnterAlwaysScrollBehavior] to collapse and expand as content is
 * scrolled looks like:
 *
 * @sample androidx.compose.material3.samples.EnterAlwaysTopAppBar
 * @param title the title to be displayed in the top app bar
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
 *   to collapse or expand, this value will represent the maximum height that the bar will be
 *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
 *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 */
@Deprecated(
    message = "Deprecated in favor of TopAppBar with contentPadding parameter",
    level = DeprecationLevel.HIDDEN,
)
@OptIn(ExperimentalMaterial3Api::class)
@Composable
public fun TopAppBar(
    title: @Composable () -> Unit,

Sources: [live-androidx-material3-material3-material3-appbar-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1420–1454)

                min = containerHeight,
                max = if (maxContainerHeight.isFinite) maxContainerHeight else Dp.Unspecified,
            )
        }

    val scrollModifier =
        if (activeScrollBehavior != null) {
            BottomAppBarScrollBehaviorElement(activeScrollBehavior.state)
        } else {
            Modifier
        }

    // Compose a Surface with a Row content.
    // The height of the app bar is determined by subtracting the bar's height offset from its
    // measured height.
    Surface(
        color = containerColor,
        contentColor = contentColor,
        tonalElevation = tonalElevation,
        // TODO(b/209583788): Consider adding a shape parameter if updated design guidance allows
        shape = BottomAppBarTokens.ContainerShape.value,
        modifier = modifier.then(scrollModifier).then(appBarDragModifier),
    ) {
        Row(
            Modifier.fillMaxWidth()
                .windowInsetsPadding(windowInsets)
                .then(heightModifier)
                .padding(contentPadding),
            horizontalArrangement = horizontalArrangement,
            verticalAlignment = Alignment.CenterVertically,
            content = content,
        )
    }
}


Sources: [live-androidx-material3-material3-material3-appbar-lines-1420-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1455–1489)

private class BottomAppBarScrollBehaviorElement(private val state: BottomAppBarState) :
    ModifierNodeElement<BottomAppBarScrollBehaviorNode>() {

    override fun create(): BottomAppBarScrollBehaviorNode = BottomAppBarScrollBehaviorNode(state)

    override fun update(node: BottomAppBarScrollBehaviorNode) {
        node.state = state
    }

    override fun InspectorInfo.inspectableProperties() {
        name = "bottomAppBarScrollBehavior"
        properties["state"] = state
    }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is BottomAppBarScrollBehaviorElement) return false
        return state == other.state
    }

    override fun hashCode(): Int = state.hashCode()
}

private class BottomAppBarScrollBehaviorNode(var state: BottomAppBarState) :
    LayoutModifierNode, Modifier.Node() {

    override fun MeasureScope.measure(
        measurable: Measurable,
        constraints: Constraints,
    ): MeasureResult {
        val placeable = measurable.measure(constraints)

        // Sets the app bar's height offset limit to collapse the entire bar's height when
        // content is scrolled. When height changes dynamically, preserve a fully collapsed bar
        // and clamp heightOffset within [heightOffsetLimit, 0f].

Sources: [live-androidx-material3-material3-material3-appbar-lines-1455-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1490–1524)

        if (!isLookingAhead) {
            Snapshot.withoutReadObservation {
                val newLimit = if (placeable.height == 0) 0f else -placeable.height.toFloat()
                val oldLimit = state.heightOffsetLimit
                if (oldLimit != newLimit) {
                    val currentOffset = state.heightOffset
                    val wasCollapsed =
                        oldLimit < 0f && oldLimit != -Float.MAX_VALUE && currentOffset <= oldLimit
                    state.heightOffsetLimit = newLimit
                    val updatedOffset = state.heightOffset
                    if (wasCollapsed) {
                        if (updatedOffset != newLimit) {
                            state.heightOffset = newLimit
                        }
                    } else if (!updatedOffset.isNaN()) {
                        val clampedOffset = updatedOffset.coerceIn(newLimit, 0f)
                        if (clampedOffset != updatedOffset) {
                            state.heightOffset = clampedOffset
                        }
                    }
                }
            }
        }

        val layoutHeight = (placeable.height + state.heightOffset).coerceAtLeast(0f).roundToInt()
        return layout(placeable.width, layoutHeight) { placeable.place(0, 0) }
    }

    override fun IntrinsicMeasureScope.minIntrinsicWidth(
        measurable: IntrinsicMeasurable,
        height: Int,
    ): Int = measurable.minIntrinsicWidth(height)

    override fun IntrinsicMeasureScope.maxIntrinsicWidth(
        measurable: IntrinsicMeasurable,

Sources: [live-androidx-material3-material3-material3-appbar-lines-1490-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1525–1559)

        height: Int,
    ): Int = measurable.maxIntrinsicWidth(height)

    override fun IntrinsicMeasureScope.minIntrinsicHeight(
        measurable: IntrinsicMeasurable,
        width: Int,
    ): Int = measurable.minIntrinsicHeight(width)

    override fun IntrinsicMeasureScope.maxIntrinsicHeight(
        measurable: IntrinsicMeasurable,
        width: Int,
    ): Int = measurable.maxIntrinsicHeight(width)
}

/**
 * A [TopAppBarScrollBehavior] defines how an app bar should behave when the content under it is
 * scrolled.
 *
 * @see [TopAppBarDefaults.pinnedScrollBehavior]
 * @see [TopAppBarDefaults.enterAlwaysScrollBehavior]
 * @see [TopAppBarDefaults.exitUntilCollapsedScrollBehavior]
 */
@Stable
public interface TopAppBarScrollBehavior {

    /**
     * A [TopAppBarState] that is attached to this behavior and is read and updated when scrolling
     * happens.
     */
    public val state: TopAppBarState

    /**
     * Indicates whether the top app bar is pinned.
     *
     * A pinned app bar will stay fixed in place when content is scrolled and will not react to any

Sources: [live-androidx-material3-material3-material3-appbar-lines-1525-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1560–1594)

     * drag gestures.
     */
    public val isPinned: Boolean

    /**
     * An optional [AnimationSpec] that defines how the top app bar snaps to either fully collapsed
     * or fully extended state when a fling or a drag scrolled it into an intermediate position. If
     * `null` is provided, the app bar will not snap and will remain in its current state.
     */
    public val snapAnimationSpec: AnimationSpec<Float>?

    /**
     * An optional [DecayAnimationSpec] that defines how to fling the top app bar when the user
     * flings the app bar itself, or the scrollable content. If `null` is provided, the app bar will
     * not continue to animate its height based on the scroll velocity.
     */
    public val flingAnimationSpec: DecayAnimationSpec<Float>?

    /**
     * A [NestedScrollConnection] that should be attached to a
     * [androidx.compose.ui.input.nestedscroll.nestedScroll] in order to keep track of the scroll
     * events.
     */
    public val nestedScrollConnection: NestedScrollConnection
}

/** Contains default values used for the top app bar implementations. */
public object TopAppBarDefaults {

    /**
     * Creates a [TopAppBarColors] for small [TopAppBar]. The default implementation animates
     * between the provided colors according to the Material Design specification.
     */
    @Composable
    public fun topAppBarColors(): TopAppBarColors = MaterialTheme.colorScheme.defaultTopAppBarColors

Sources: [live-androidx-material3-material3-material3-appbar-lines-1560-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1595–1629)


    /**
     * Creates a [TopAppBarColors] for small [TopAppBar]. The default implementation animates
     * between the provided colors according to the Material Design specification.
     *
     * @param containerColor the container color
     * @param scrolledContainerColor the container color when content is scrolled behind it
     * @param navigationIconContentColor the content color used for the navigation icon
     * @param titleContentColor the content color used for the title
     * @param actionIconContentColor the content color used for actions
     * @param subtitleContentColor the content color used for the subtitle
     * @return the resulting [TopAppBarColors] used for the top app bar
     */
    @Composable
    public fun topAppBarColors(
        containerColor: Color = Color.Unspecified,
        scrolledContainerColor: Color = Color.Unspecified,
        navigationIconContentColor: Color = Color.Unspecified,
        titleContentColor: Color = Color.Unspecified,
        actionIconContentColor: Color = Color.Unspecified,
        subtitleContentColor: Color = Color.Unspecified,
    ): TopAppBarColors =
        MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
            containerColor,
            scrolledContainerColor,
            navigationIconContentColor,
            titleContentColor,
            actionIconContentColor,
            subtitleContentColor,
        )

    /**
     * Creates a [TopAppBarColors] for small [TopAppBar]. The default implementation animates
     * between the provided colors according to the Material Design specification.
     *

Sources: [live-androidx-material3-material3-material3-appbar-lines-1595-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1630–1664)

     * @param containerColor the container color
     * @param scrolledContainerColor the container color when content is scrolled behind it
     * @param navigationIconContentColor the content color used for the navigation icon
     * @param titleContentColor the content color used for the title
     * @param actionIconContentColor the content color used for actions
     * @return the resulting [TopAppBarColors] used for the top app bar
     */
    @Deprecated(
        "Maintained for binary compatibility in favor of topAppBarColors with subtitleContentColor",
        level = DeprecationLevel.HIDDEN,
    )
    @Composable
    public fun topAppBarColors(
        containerColor: Color = Color.Unspecified,
        scrolledContainerColor: Color = Color.Unspecified,
        navigationIconContentColor: Color = Color.Unspecified,
        titleContentColor: Color = Color.Unspecified,
        actionIconContentColor: Color = Color.Unspecified,
    ): TopAppBarColors =
        topAppBarColors(
            containerColor = containerColor,
            scrolledContainerColor = scrolledContainerColor,
            navigationIconContentColor = navigationIconContentColor,
            titleContentColor = titleContentColor,
            actionIconContentColor = actionIconContentColor,
            subtitleContentColor = titleContentColor,
        )

    internal val ColorScheme.defaultTopAppBarColors: TopAppBarColors
        get() {
            return defaultTopAppBarColorsCached
                ?: TopAppBarColors(
                        containerColor = fromToken(AppBarTokens.ContainerColor),
                        scrolledContainerColor = fromToken(AppBarTokens.OnScrollContainerColor),
                        navigationIconContentColor = fromToken(AppBarTokens.LeadingIconColor),

Sources: [live-androidx-material3-material3-material3-appbar-lines-1630-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1665–1699)

                        titleContentColor = fromToken(AppBarTokens.TitleColor),
                        actionIconContentColor = fromToken(AppBarTokens.TrailingIconColor),
                        subtitleContentColor = fromToken(AppBarTokens.SubtitleColor),
                    )
                    .also { defaultTopAppBarColorsCached = it }
        }

    /** Default padding used for [TopAppBar] content */
    public val ContentPadding: PaddingValues = PaddingValues(all = 0.dp)

    /** Default insets to be used and consumed by the top app bars */
    public val windowInsets: WindowInsets
        @Composable
        get() =
            WindowInsets.systemBarsForVisualComponents.only(
                WindowInsetsSides.Horizontal + WindowInsetsSides.Top
            )

    /**
     * Default [AnimationSpec] that defines how the top app bar snaps to either fully collapsed or
     * fully extended state when a fling or a drag scrolled it into an intermediate position.
     */
    public val snapAnimationSpec: AnimationSpec<Float>
        @Composable get() = MotionSchemeKeyTokens.DefaultEffects.value()

    /**
     * Default [DecayAnimationSpec] that defines how to fling the top app bar when the user flings
     * the app bar itself, or the scrollable content.
     */
    public val flingAnimationSpec: DecayAnimationSpec<Float>
        @Composable get() = rememberSplineBasedDecay()

    /**
     * Creates a [TopAppBarColors] for [CenterAlignedTopAppBar]s. The default implementation
     * animates between the provided colors according to the Material Design specification.

Sources: [live-androidx-material3-material3-material3-appbar-lines-1665-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1700–1734)

     */
    @Deprecated(
        "Use topAppBarColors instead",
        replaceWith = ReplaceWith("topAppBarColors()"),
        DeprecationLevel.WARNING,
    )
    @Composable
    public fun centerAlignedTopAppBarColors(): TopAppBarColors =
        MaterialTheme.colorScheme.defaultTopAppBarColors

    /**
     * Creates a [TopAppBarColors] for [CenterAlignedTopAppBar]s. The default implementation
     * animates between the provided colors according to the Material Design specification.
     *
     * @param containerColor the container color
     * @param scrolledContainerColor the container color when content is scrolled behind it
     * @param navigationIconContentColor the content color used for the navigation icon
     * @param titleContentColor the content color used for the title
     * @param actionIconContentColor the content color used for actions
     * @return the resulting [TopAppBarColors] used for the top app bar
     */
    @Deprecated(
        "Use topAppBarColors instead",
        replaceWith =
            ReplaceWith(
                "topAppBarColors(containerColor, scrolledContainerColor, " +
                    "navigationIconContentColor, titleContentColor, actionIconContentColor)"
            ),
        DeprecationLevel.WARNING,
    )
    @Composable
    public fun centerAlignedTopAppBarColors(
        containerColor: Color = Color.Unspecified,
        scrolledContainerColor: Color = Color.Unspecified,
        navigationIconContentColor: Color = Color.Unspecified,

Sources: [live-androidx-material3-material3-material3-appbar-lines-1700-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1735–1769)

        titleContentColor: Color = Color.Unspecified,
        actionIconContentColor: Color = Color.Unspecified,
    ): TopAppBarColors =
        MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
            containerColor,
            scrolledContainerColor,
            navigationIconContentColor,
            titleContentColor,
            actionIconContentColor,
        )

    /**
     * Creates a [TopAppBarColors] for [MediumTopAppBar]s. The default implementation interpolates
     * between the provided colors as the top app bar scrolls according to the Material Design
     * specification.
     */
    @Deprecated(
        "Use topAppBarColors instead",
        replaceWith = ReplaceWith("topAppBarColors()"),
        DeprecationLevel.WARNING,
    )
    @Composable
    public fun mediumTopAppBarColors(): TopAppBarColors =
        MaterialTheme.colorScheme.defaultTopAppBarColors

    /**
     * Creates a [TopAppBarColors] for [MediumTopAppBar]s. The default implementation interpolates
     * between the provided colors as the top app bar scrolls according to the Material Design
     * specification.
     *
     * @param containerColor the container color
     * @param scrolledContainerColor the container color when content is scrolled behind it
     * @param navigationIconContentColor the content color used for the navigation icon
     * @param titleContentColor the content color used for the title
     * @param actionIconContentColor the content color used for actions

Sources: [live-androidx-material3-material3-material3-appbar-lines-1735-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 176–210)

    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
): Unit =
    TopAppBar(
        title = title,
        modifier = modifier,
        navigationIcon = navigationIcon,
        actions = actions,
        expandedHeight = expandedHeight,
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
        contentPadding = TopAppBarDefaults.ContentPadding,
    )

/**
 * [Material Design small top app bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * This small [TopAppBar] has slots for a title, navigation icon, and actions.
 *
 * ![Small top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/small-top-app-bar.png)
 *
 * A top app bar looks like:
 *
 * @sample androidx.compose.material3.samples.SimpleTopAppBar
 *
 * A top app bar that uses a [PinnedScrollBehavior] to change its container color when content is

Sources: [live-androidx-material3-material3-material3-appbar-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1770–1804)

     * @return the resulting [TopAppBarColors] used for the top app bar
     */
    @Deprecated(
        "Use topAppBarColors instead",
        replaceWith =
            ReplaceWith(
                "topAppBarColors(containerColor, scrolledContainerColor, " +
                    "navigationIconContentColor, titleContentColor, actionIconContentColor)"
            ),
        DeprecationLevel.WARNING,
    )
    @Composable
    public fun mediumTopAppBarColors(
        containerColor: Color = Color.Unspecified,
        scrolledContainerColor: Color = Color.Unspecified,
        navigationIconContentColor: Color = Color.Unspecified,
        titleContentColor: Color = Color.Unspecified,
        actionIconContentColor: Color = Color.Unspecified,
    ): TopAppBarColors =
        MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
            containerColor,
            scrolledContainerColor,
            navigationIconContentColor,
            titleContentColor,
            actionIconContentColor,
        )

    /**
     * Creates a [TopAppBarColors] for [LargeTopAppBar]s. The default implementation interpolates
     * between the provided colors as the top app bar scrolls according to the Material Design
     * specification.
     */
    @Deprecated(
        "Use topAppBarColors instead",
        replaceWith = ReplaceWith("topAppBarColors()"),

Sources: [live-androidx-material3-material3-material3-appbar-lines-1770-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1805–1839)

        DeprecationLevel.WARNING,
    )
    @Composable
    public fun largeTopAppBarColors(): TopAppBarColors =
        MaterialTheme.colorScheme.defaultTopAppBarColors

    /**
     * Creates a [TopAppBarColors] for [LargeTopAppBar]s. The default implementation interpolates
     * between the provided colors as the top app bar scrolls according to the Material Design
     * specification.
     *
     * @param containerColor the container color
     * @param scrolledContainerColor the container color when content is scrolled behind it
     * @param navigationIconContentColor the content color used for the navigation icon
     * @param titleContentColor the content color used for the title
     * @param actionIconContentColor the content color used for actions
     * @return the resulting [TopAppBarColors] used for the top app bar
     */
    @Deprecated(
        "Use topAppBarColors instead",
        replaceWith =
            ReplaceWith(
                "topAppBarColors(containerColor, scrolledContainerColor, " +
                    "navigationIconContentColor, titleContentColor, actionIconContentColor)"
            ),
        DeprecationLevel.WARNING,
    )
    @Composable
    public fun largeTopAppBarColors(
        containerColor: Color = Color.Unspecified,
        scrolledContainerColor: Color = Color.Unspecified,
        navigationIconContentColor: Color = Color.Unspecified,
        titleContentColor: Color = Color.Unspecified,
        actionIconContentColor: Color = Color.Unspecified,
    ): TopAppBarColors =

Sources: [live-androidx-material3-material3-material3-appbar-lines-1805-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1840–1874)

        MaterialTheme.colorScheme.defaultTopAppBarColors.copy(
            containerColor,
            scrolledContainerColor,
            navigationIconContentColor,
            titleContentColor,
            actionIconContentColor,
        )

    /**
     * Returns a pinned [TopAppBarScrollBehavior] that tracks nested-scroll callbacks and updates
     * its [TopAppBarState.contentOffset] accordingly. Note: If your layout utilizes `reverseLayout`
     * or `reverseScrolling`, please use the overload that takes a [ScrollableState] parameter.
     *
     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   pinned [TopAppBarScrollBehavior]
     */
    @Composable
    public fun pinnedScrollBehavior(
        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
    ): TopAppBarScrollBehavior =
        remember(state, canScroll) { PinnedScrollBehavior(state = state, canScroll = canScroll) }

    /**
     * Returns a pinned [TopAppBarScrollBehavior] that tracks nested-scroll callbacks and updates
     * its [TopAppBarState.contentOffset] accordingly.
     *
     * This overload is intended for use cases where the scroll state is represented by a
     * [ScrollableState] (e.g. `LazyVerticalGrid`). It automatically determines if the content is at
     * the start by observing the scroll position of the provided [ScrollableState].
     *

Sources: [live-androidx-material3-material3-material3-appbar-lines-1840-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1875–1909)

     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * A sample for a pinned small [TopAppBar] that is scrolled with a reversed [LazyVerticalGrid]:
     *
     * @sample androidx.compose.material3.samples.PinnedTopAppBarWithReversedLazyGrid
     *
     * A sample for a pinned small [TopAppBar] that is scrolled with a pre-scrolled [LazyColumn]:
     *
     * @sample androidx.compose.material3.samples.PinnedTopAppBarWithPreScrolledLazyColumn
     * @param scrollableState the [ScrollableState] of the scrollable container, used to determine
     *   if the content is at the start
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   pinned [TopAppBarScrollBehavior]
     */
    @Composable
    public fun pinnedScrollBehavior(
        scrollableState: ScrollableState,
        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
    ): TopAppBarScrollBehavior {
        return remember(scrollableState, state, canScroll) {
            PinnedScrollBehavior(
                state = state,
                canScroll = canScroll,
                isScrollingContentAtStart = {
                    (scrollableState.scrollIndicatorState?.scrollOffset ?: 0) == 0
                },
            )
        }
    }

    /**
     * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this

Sources: [live-androidx-material3-material3-material3-appbar-lines-1875-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1910–1944)

     * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
     * immediately appear when the content is pulled down. Note: If your layout utilizes
     * `reverseLayout` or `reverseScrolling`, please use the overload that takes a [ScrollableState]
     * parameter.
     *
     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   [TopAppBarScrollBehavior]
     * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
     *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
     *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
     *   in its current state.
     * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
     *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
     *   provided, the app bar will not continue to animate its height based on the scroll velocity.
     */
    @Composable
    public fun enterAlwaysScrollBehavior(
        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
        snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
        flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
    ): TopAppBarScrollBehavior =
        remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
            EnterAlwaysScrollBehavior(
                state = state,
                snapAnimationSpec = snapAnimationSpec,
                flingAnimationSpec = flingAnimationSpec,
                canScroll = canScroll,
            )
        }


Sources: [live-androidx-material3-material3-material3-appbar-lines-1910-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1945–1979)

    /**
     * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
     * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
     * immediately appear when the content is pulled down.
     *
     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   [EnterAlwaysScrollBehavior]
     * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
     *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
     *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
     *   in its current state.
     * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
     *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
     *   provided, the app bar will not continue to animate its height based on the scroll velocity.
     * @param reverseLayout indicates that this behavior is applied to a scrollable content that has
     *   a reversed direction of scrolling and layout
     */
    @Deprecated(
        message =
            "Please use the enterAlwaysScrollBehavior() function that takes a scrollableState parameter.",
        replaceWith =
            ReplaceWith(
                "enterAlwaysScrollBehavior(scrollableState, state, canScroll, snapAnimationSpec, flingAnimationSpec)"
            ),
        level = DeprecationLevel.WARNING,
    )
    @Composable
    public fun enterAlwaysScrollBehavior(
        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
        snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,

Sources: [live-androidx-material3-material3-material3-appbar-lines-1945-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 1980–2014)

        flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
        reverseLayout: Boolean = false,
    ): TopAppBarScrollBehavior =
        remember(state, canScroll, snapAnimationSpec, flingAnimationSpec, reverseLayout) {
            LegacyEnterAlwaysScrollBehavior(
                state = state,
                snapAnimationSpec = snapAnimationSpec,
                flingAnimationSpec = flingAnimationSpec,
                canScroll = canScroll,
                reverseLayout = reverseLayout,
            )
        }

    /**
     * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
     * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
     * immediately appear when the content is pulled down.
     *
     * This overload is intended for use cases that are not covered by the standard overloads, such
     * as when a custom `isScrollingContentAtStart` state needs to be determined for custom or
     * complex layouts (e.g. `LazyVerticalGrid` with `reverseLayout = true`).
     *
     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   [TopAppBarScrollBehavior]
     * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
     *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
     *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
     *   in its current state.
     * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
     *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
     *   provided, the app bar will not continue to animate its height based on the scroll velocity.

Sources: [live-androidx-material3-material3-material3-appbar-lines-1980-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2015–2049)

     * @param isScrollingContentAtStart A callback that returns true when the scrollable is at the
     *   origin of its content. Handles reversed layouts to ensure "start" always refers to the
     *   first logical item.
     */
    @Deprecated(
        message =
            "Please use the enterAlwaysScrollBehavior function that takes a ScrollableState parameter.",
        level = DeprecationLevel.WARNING,
    )
    @Composable
    public fun enterAlwaysScrollBehavior(
        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
        snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
        flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
        isScrollingContentAtStart: () -> Boolean = { true },
    ): TopAppBarScrollBehavior =
        remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
            EnterAlwaysScrollBehavior(
                state = state,
                snapAnimationSpec = snapAnimationSpec,
                flingAnimationSpec = flingAnimationSpec,
                canScroll = canScroll,
                isScrollingContentAtStart = isScrollingContentAtStart,
            )
        }

    /**
     * Returns a [TopAppBarScrollBehavior]. A top app bar that is set up with this
     * [TopAppBarScrollBehavior] will immediately collapse when the content is pulled up, and will
     * immediately appear when the content is pulled down.
     *
     * This overload is intended for use cases with scrollable containers (such as [LazyColumn], a
     * [Column] with `verticalScroll`, or any other container that implements [ScrollableState])
     * when the content is pre-scrolled or uses `reverseLayout`/`reverseScrolling`, as it correctly

Sources: [live-androidx-material3-material3-material3-appbar-lines-2015-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2050–2084)

     * handles [TopAppBar] color transitions for these specific scroll states.
     *
     * An enter always top app bar with reverse scrolling looks like:
     *
     * @sample androidx.compose.material3.samples.EnterAlwaysTopAppBarWithReverseScrolling
     *
     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * @param scrollableState the [ScrollableState] of the scrollable container, used to determine
     *   if the content is at the start
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   [TopAppBarScrollBehavior]
     * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
     *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
     *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
     *   in its current state.
     * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
     *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
     *   provided, the app bar will not continue to animate its height based on the scroll velocity.
     */
    @Composable
    public fun enterAlwaysScrollBehavior(
        scrollableState: ScrollableState,
        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
        snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
        flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
    ): TopAppBarScrollBehavior {
        return remember(scrollableState, state, canScroll, snapAnimationSpec, flingAnimationSpec) {
            EnterAlwaysScrollBehavior(
                state = state,
                snapAnimationSpec = snapAnimationSpec,
                flingAnimationSpec = flingAnimationSpec,

Sources: [live-androidx-material3-material3-material3-appbar-lines-2050-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2085–2119)

                canScroll = canScroll,
                isScrollingContentAtStart = {
                    (scrollableState.scrollIndicatorState?.scrollOffset ?: 0) == 0
                },
            )
        }
    }

    /**
     * Returns a [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and
     * height of the top app bar.
     *
     * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse
     * when the nested content is pulled up, and will expand back the collapsed area when the
     * content is pulled all the way down.
     *
     * The returned [TopAppBarScrollBehavior] is remembered across compositions.
     *
     * A sample for a [MediumTopAppBar] with [exitUntilCollapsedScrollBehavior]:
     *
     * @sample androidx.compose.material3.samples.ExitUntilCollapsedMediumTopAppBar
     * @param state the state object to be used to control or observe the top app bar's scroll
     *   state. See [rememberTopAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   [ExitUntilCollapsedScrollBehavior]
     * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps
     *   to either fully collapsed or fully extended state when a fling or a drag scrolled it into
     *   an intermediate position. If `null` is provided, the app bar will not snap and will remain
     *   in its current state.
     * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top
     *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
     *   provided, the app bar will not continue to animate its height based on the scroll velocity.
     */
    @Composable
    public fun exitUntilCollapsedScrollBehavior(

Sources: [live-androidx-material3-material3-material3-appbar-lines-2085-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 211–245)

 * scrolled under it looks like:
 *
 * @sample androidx.compose.material3.samples.PinnedTopAppBar
 *
 * A top app bar that uses an [EnterAlwaysScrollBehavior] to collapse and expand as content is
 * scrolled looks like:
 *
 * @sample androidx.compose.material3.samples.EnterAlwaysTopAppBar
 * @param title the title to be displayed in the top app bar
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
 *   to collapse or expand, this value will represent the maximum height that the bar will be
 *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
 *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @param contentPadding the padding applied to the content of this [TopAppBar].
 */
@Composable
public fun TopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,

Sources: [live-androidx-material3-material3-material3-appbar-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2120–2154)

        state: TopAppBarState = rememberTopAppBarState(),
        canScroll: () -> Boolean = { true },
        snapAnimationSpec: AnimationSpec<Float>? = TopAppBarDefaults.snapAnimationSpec,
        flingAnimationSpec: DecayAnimationSpec<Float>? = TopAppBarDefaults.flingAnimationSpec,
    ): TopAppBarScrollBehavior =
        remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
            ExitUntilCollapsedScrollBehavior(
                state = state,
                snapAnimationSpec = snapAnimationSpec,
                flingAnimationSpec = flingAnimationSpec,
                canScroll = canScroll,
            )
        }

    /** The default expanded height of a [TopAppBar] and the [CenterAlignedTopAppBar]. */
    public val TopAppBarExpandedHeight: Dp = AppBarSmallTokens.ContainerHeight

    /** The default height of a [MediumTopAppBar] when collapsed by a [TopAppBarScrollBehavior]. */
    public val MediumAppBarCollapsedHeight: Dp = AppBarSmallTokens.ContainerHeight

    /** The default expanded height of a [MediumTopAppBar]. */
    public val MediumAppBarExpandedHeight: Dp = AppBarMediumTokens.ContainerHeight

    /** The default expanded height of a [MediumFlexibleTopAppBar] without subtitle. */
    public val MediumFlexibleAppBarWithoutSubtitleExpandedHeight: Dp =
        AppBarMediumFlexibleTokens.ContainerHeight

    /** The default expanded height of a [MediumFlexibleTopAppBar] with subtitle. */
    public val MediumFlexibleAppBarWithSubtitleExpandedHeight: Dp =
        AppBarMediumFlexibleTokens.LargeContainerHeight

    /** The default height of a [LargeTopAppBar] when collapsed by a [TopAppBarScrollBehavior]. */
    public val LargeAppBarCollapsedHeight: Dp = AppBarSmallTokens.ContainerHeight

    /** The default expanded height of a [LargeTopAppBar]. */

Sources: [live-androidx-material3-material3-material3-appbar-lines-2120-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2155–2189)

    public val LargeAppBarExpandedHeight: Dp = AppBarLargeTokens.ContainerHeight

    /** The default expanded height of a [LargeFlexibleTopAppBar] without subtitle. */
    public val LargeFlexibleAppBarWithoutSubtitleExpandedHeight: Dp =
        AppBarLargeFlexibleTokens.ContainerHeight

    /** The default expanded height of a [LargeFlexibleTopAppBar] with subtitle. */
    public val LargeFlexibleAppBarWithSubtitleExpandedHeight: Dp =
        AppBarLargeFlexibleTokens.LargeContainerHeight
}

/**
 * Creates a [TopAppBarState] that is remembered across compositions.
 *
 * @param initialHeightOffsetLimit the initial value for [TopAppBarState.heightOffsetLimit], which
 *   represents the pixel limit that a top app bar is allowed to collapse when the scrollable
 *   content is scrolled
 * @param initialHeightOffset the initial value for [TopAppBarState.heightOffset]. The initial
 *   offset height offset should be between zero and [initialHeightOffsetLimit].
 * @param initialContentOffset the initial value for [TopAppBarState.contentOffset]
 */
@Composable
public fun rememberTopAppBarState(
    initialHeightOffsetLimit: Float = -Float.MAX_VALUE,
    initialHeightOffset: Float = 0f,
    initialContentOffset: Float = 0f,
): TopAppBarState {
    return rememberSaveable(saver = TopAppBarState.Saver) {
        TopAppBarState(initialHeightOffsetLimit, initialHeightOffset, initialContentOffset)
    }
}

/**
 * A state object that can be hoisted to control and observe the top app bar state. The state is
 * read and updated by a [TopAppBarScrollBehavior] implementation.

Sources: [live-androidx-material3-material3-material3-appbar-lines-2155-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2190–2224)

 *
 * In most cases, this state will be created via [rememberTopAppBarState].
 *
 * @param initialHeightOffsetLimit the initial value for [TopAppBarState.heightOffsetLimit]
 * @param initialHeightOffset the initial value for [TopAppBarState.heightOffset]
 * @param initialContentOffset the initial value for [TopAppBarState.contentOffset]
 */
@Stable
public class TopAppBarState(
    initialHeightOffsetLimit: Float,
    initialHeightOffset: Float,
    initialContentOffset: Float,
) {

    /**
     * The top app bar's height offset limit in pixels, which represents the limit that a top app
     * bar is allowed to collapse to.
     *
     * Use this limit to coerce the [heightOffset] value when it's updated.
     */
    public var heightOffsetLimit: Float = initialHeightOffsetLimit

    /**
     * The top app bar's current height offset in pixels. This height offset is applied to the fixed
     * height of the app bar to control the displayed height when content is being scrolled.
     *
     * Updates to the [heightOffset] value are coerced between zero and [heightOffsetLimit].
     */
    public var heightOffset: Float
        get() = _heightOffset.floatValue
        set(newOffset) {
            _heightOffset.floatValue =
                newOffset.coerceIn(minimumValue = heightOffsetLimit, maximumValue = 0f)
        }


Sources: [live-androidx-material3-material3-material3-appbar-lines-2190-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2225–2259)

    /**
     * The total offset of the content scrolled under the top app bar.
     *
     * The content offset is used to compute the [overlappedFraction], which can later be read by an
     * implementation.
     *
     * This value is updated by a [TopAppBarScrollBehavior] whenever a nested scroll connection
     * consumes scroll events. A common implementation would update the value to be the sum of all
     * [NestedScrollConnection.onPostScroll] `consumed.y` values.
     */
    public var contentOffset: Float by mutableFloatStateOf(initialContentOffset)

    /**
     * Determines if the content is currently at the starting scroll position. This is used to
     * calculate the [overlappedFraction] for the app bar's visual state.
     */
    internal var isScrollingContentAtStart: () -> Boolean = { true }

    /**
     * A value that represents the collapsed height percentage of the app bar.
     *
     * A `0.0` represents a fully expanded bar, and `1.0` represents a fully collapsed bar (computed
     * as [heightOffset] / [heightOffsetLimit]).
     */
    public val collapsedFraction: Float
        get() =
            if (heightOffsetLimit != 0f) {
                heightOffset / heightOffsetLimit
            } else {
                0f
            }

    /**
     * A value that represents the percentage of the app bar area that is overlapping with the
     * content scrolled behind it.

Sources: [live-androidx-material3-material3-material3-appbar-lines-2225-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2260–2294)

     *
     * A `0.0` indicates that the app bar does not overlap any content, while `1.0` indicates that
     * the entire visible app bar area overlaps the scrolled content.
     */
    public val overlappedFraction: Float
        get() =
            if (!isScrollingContentAtStart() && contentOffset == 0f) {
                1f
            } else if (heightOffsetLimit != 0f) {
                1 -
                    ((heightOffsetLimit + contentOffset.absoluteValue).coerceIn(
                        minimumValue = heightOffsetLimit,
                        maximumValue = 0f,
                    ) / heightOffsetLimit)
            } else {
                0f
            }

    public companion object {
        /** The default [Saver] implementation for [TopAppBarState]. */
        public val Saver: Saver<TopAppBarState, *> =
            listSaver(
                save = { listOf(it.heightOffsetLimit, it.heightOffset, it.contentOffset) },
                restore = {
                    TopAppBarState(
                        initialHeightOffsetLimit = it[0],
                        initialHeightOffset = it[1],
                        initialContentOffset = it[2],
                    )
                },
            )
    }

    private var _heightOffset = mutableFloatStateOf(initialHeightOffset)
}

Sources: [live-androidx-material3-material3-material3-appbar-lines-2260-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2295–2329)


/**
 * Represents the colors used by a top app bar in different states. This implementation animates the
 * container color according to the top app bar scroll state. It does not animate the leading,
 * headline, or trailing colors.
 *
 * @param containerColor the color used for the background of this [TopAppBar]. Use
 *   [Color.Transparent] to have no color.
 * @param scrolledContainerColor the container color when content is scrolled behind it
 * @param navigationIconContentColor the content color used for the navigation icon
 * @param titleContentColor the content color used for the title
 * @param actionIconContentColor the content color used for actions
 * @param subtitleContentColor the content color used for a subtitle
 * @constructor create an instance with arbitrary colors, see [TopAppBarColors] for a factory method
 *   using the default material3 spec
 */
@Stable
public class TopAppBarColors(
    public val containerColor: Color,
    public val scrolledContainerColor: Color,
    public val navigationIconContentColor: Color,
    public val titleContentColor: Color,
    public val actionIconContentColor: Color,
    public val subtitleContentColor: Color,
) {
    @Deprecated(
        "Use the TopAppBarColors constructor with subtitleContentColor",
        replaceWith =
            ReplaceWith(
                "TopAppBarColors(containerColor, scrolledContainerColor," +
                    "navigationIconContentColor, titleContentColor, actionIconContentColor, " +
                    "subtitleContentColor)"
            ),
        DeprecationLevel.WARNING,
    )

Sources: [live-androidx-material3-material3-material3-appbar-lines-2295-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2330–2364)

    public constructor(
        containerColor: Color,
        scrolledContainerColor: Color,
        navigationIconContentColor: Color,
        titleContentColor: Color,
        actionIconContentColor: Color,
    ) : this(
        containerColor = containerColor,
        scrolledContainerColor = scrolledContainerColor,
        navigationIconContentColor = navigationIconContentColor,
        titleContentColor = titleContentColor,
        actionIconContentColor = actionIconContentColor,
        subtitleContentColor = titleContentColor,
    )

    /**
     * Returns a copy of this [TopAppBarColors], optionally overriding some of the values. This uses
     * the [Color.Unspecified] to mean “use the value from the source”
     */
    public fun copy(
        containerColor: Color = this.containerColor,
        scrolledContainerColor: Color = this.scrolledContainerColor,
        navigationIconContentColor: Color = this.navigationIconContentColor,
        titleContentColor: Color = this.titleContentColor,
        actionIconContentColor: Color = this.actionIconContentColor,
        subtitleContentColor: Color = this.subtitleContentColor,
    ): TopAppBarColors =
        TopAppBarColors(
            containerColor.takeOrElse { this.containerColor },
            scrolledContainerColor.takeOrElse { this.scrolledContainerColor },
            navigationIconContentColor.takeOrElse { this.navigationIconContentColor },
            titleContentColor.takeOrElse { this.titleContentColor },
            actionIconContentColor.takeOrElse { this.actionIconContentColor },
            subtitleContentColor.takeOrElse { this.subtitleContentColor },
        )

Sources: [live-androidx-material3-material3-material3-appbar-lines-2330-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2365–2399)


    /**
     * Represents the container color used for the top app bar.
     *
     * A [colorTransitionFraction] provides a percentage value that can be used to generate a color.
     * Usually, an app bar implementation will pass in a [colorTransitionFraction] read from the
     * [TopAppBarState.collapsedFraction] or the [TopAppBarState.overlappedFraction].
     *
     * @param colorTransitionFraction a `0.0` to `1.0` value that represents a color transition
     *   percentage
     */
    @Stable
    internal fun containerColor(colorTransitionFraction: Float): Color {
        return lerp(
            containerColor,
            scrolledContainerColor,
            FastOutLinearInEasing.transform(colorTransitionFraction),
        )
    }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other == null || other !is TopAppBarColors) return false

        if (containerColor != other.containerColor) return false
        if (scrolledContainerColor != other.scrolledContainerColor) return false
        if (navigationIconContentColor != other.navigationIconContentColor) return false
        if (titleContentColor != other.titleContentColor) return false
        if (actionIconContentColor != other.actionIconContentColor) return false
        if (subtitleContentColor != other.subtitleContentColor) return false

        return true
    }

    override fun hashCode(): Int {

Sources: [live-androidx-material3-material3-material3-appbar-lines-2365-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2400–2434)

        var result = containerColor.hashCode()
        result = 31 * result + scrolledContainerColor.hashCode()
        result = 31 * result + navigationIconContentColor.hashCode()
        result = 31 * result + titleContentColor.hashCode()
        result = 31 * result + actionIconContentColor.hashCode()
        result = 31 * result + subtitleContentColor.hashCode()

        return result
    }
}

/**
 * A [BottomAppBarScrollBehavior] defines how a bottom app bar should behave when the content under
 * it is scrolled.
 *
 * @see [BottomAppBarDefaults.exitAlwaysScrollBehavior]
 */
@Stable
public interface BottomAppBarScrollBehavior {

    /**
     * A [BottomAppBarState] that is attached to this behavior and is read and updated when
     * scrolling happens.
     */
    public val state: BottomAppBarState

    /**
     * Indicates whether the bottom app bar is pinned.
     *
     * A pinned app bar will stay fixed in place when content is scrolled and will not react to any
     * drag gestures.
     */
    public val isPinned: Boolean

    /**

Sources: [live-androidx-material3-material3-material3-appbar-lines-2400-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2435–2469)

     * An optional [AnimationSpec] that defines how the bottom app bar snaps to either fully
     * collapsed or fully extended state when a fling or a drag scrolled it into an intermediate
     * position.
     */
    public val snapAnimationSpec: AnimationSpec<Float>?

    /**
     * An optional [DecayAnimationSpec] that defines how to fling the bottom app bar when the user
     * flings the app bar itself, or the scrollable content.
     */
    public val flingAnimationSpec: DecayAnimationSpec<Float>?

    /**
     * A [NestedScrollConnection] that should be attached to a
     * [androidx.compose.ui.input.nestedscroll.nestedScroll] in order to keep track of the scroll
     * events.
     */
    public val nestedScrollConnection: NestedScrollConnection
}

/** Contains default values used for the bottom app bar implementations. */
public object BottomAppBarDefaults {

    /** Default color used for [BottomAppBar] container */
    public val containerColor: Color
        @Composable get() = BottomAppBarTokens.ContainerColor.value

    /** Default elevation used for [BottomAppBar] */
    public val ContainerElevation: Dp = 0.dp

    /**
     * Default padding used for [BottomAppBar] when content are default size (24dp) icons in
     * [IconButton] that meet the minimum touch target (48.dp).
     */
    public val ContentPadding: PaddingValues =

Sources: [live-androidx-material3-material3-material3-appbar-lines-2435-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 246–280)

    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
    contentPadding: PaddingValues = TopAppBarDefaults.ContentPadding,
): Unit =
    SingleRowTopAppBar(
        modifier = modifier,
        title = title,
        titleTextStyle = AppBarSmallTokens.TitleFont.value,
        subtitle = null,
        subtitleTextStyle = TextStyle.Default,
        titleHorizontalAlignment = Alignment.Start,
        navigationIcon = navigationIcon,
        actions = actions,
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                TopAppBarDefaults.TopAppBarExpandedHeight
            } else {
                expandedHeight
            },
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design center-aligned small top app
 * bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * This small top app bar has a header title that is horizontally aligned to the center.
 *
 * ![Center-aligned top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/center-aligned-top-app-bar.png)

Sources: [live-androidx-material3-material3-material3-appbar-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2470–2504)

        PaddingValues(
            start = BottomAppBarHorizontalPadding,
            top = BottomAppBarVerticalPadding,
            end = BottomAppBarHorizontalPadding,
        )

    /** Default insets that will be used and consumed by [BottomAppBar]. */
    public val windowInsets: WindowInsets
        @Composable
        get() {
            return WindowInsets.systemBarsForVisualComponents.only(
                WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom
            )
        }

    /** The color of a [BottomAppBar]'s [FloatingActionButton] */
    public val bottomAppBarFabColor: Color
        @Composable get() = FabSecondaryContainerTokens.ContainerColor.value

    /** Default padding used for [FlexibleBottomAppBar]. */
    public val FlexibleContentPadding: PaddingValues =
        PaddingValues(
            start = DockedToolbarTokens.ContainerLeadingSpace,
            end = DockedToolbarTokens.ContainerTrailingSpace,
        )

    /**
     * Default height of a flexible [FlexibleBottomAppBar]. The height here represents the height of
     * the bottom app bar in its expanded state.
     */
    public val FlexibleBottomAppBarHeight: Dp = DockedToolbarTokens.ContainerHeight

    /** A default [Arrangement] that will be used to space a [FlexibleBottomAppBar]'s content. */
    public val FlexibleHorizontalArrangement: Arrangement.Horizontal = Arrangement.SpaceBetween


Sources: [live-androidx-material3-material3-material3-appbar-lines-2470-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2505–2539)

    /**
     * An [Arrangement] that will be used to space [FlexibleBottomAppBar]'s with a fixed spacing.
     */
    public val FlexibleFixedHorizontalArrangement: Arrangement.Horizontal =
        Arrangement.spacedBy(DockedToolbarTokens.ContainerMaxSpacing, Alignment.CenterHorizontally)

    /**
     * Default [AnimationSpec] that defines how the bottom app bar snaps to either fully collapsed
     * or fully extended state when a fling or a drag scrolled it into an intermediate position.
     */
    public val snapAnimationSpec: AnimationSpec<Float>
        @Composable get() = MotionSchemeKeyTokens.FastSpatial.value()

    /**
     * Default [DecayAnimationSpec] that defines how to fling the bottom app bar when the user
     * flings the app bar itself, or the scrollable content.
     */
    public val flingAnimationSpec: DecayAnimationSpec<Float>
        @Composable get() = rememberSplineBasedDecay()

    /**
     * Returns a [BottomAppBarScrollBehavior]. A bottom app bar that is set up with this
     * [BottomAppBarScrollBehavior] will immediately collapse when the content is pulled up, and
     * will immediately appear when the content is pulled down. Note: Scroll behavior is
     * automatically disabled when a touch exploration service (e.g. TalkBack) is active to preserve
     * accessibility.
     *
     * The returned [BottomAppBarScrollBehavior] is remembered across compositions.
     *
     * @param state the state object to be used to control or observe the bottom app bar's scroll
     *   state. See [rememberBottomAppBarState] for a state that is remembered across compositions.
     * @param canScroll a callback used to determine whether scroll events are to be handled by this
     *   [ExitAlwaysScrollBehavior]
     * @param snapAnimationSpec an optional [AnimationSpec] that defines how the bottom app bar
     *   snaps to either fully collapsed or fully extended state when a fling or a drag scrolled it

Sources: [live-androidx-material3-material3-material3-appbar-lines-2505-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2540–2574)

     *   into an intermediate position. If `null` is provided, the app bar will not snap and will
     *   remain in its current state.
     * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the
     *   bottom app bar when the user flings the app bar itself, or the scrollable content. If
     *   `null` is provided, the app bar will not continue to animate its height based on the scroll
     *   velocity.
     */
    @Composable
    public fun exitAlwaysScrollBehavior(
        state: BottomAppBarState = rememberBottomAppBarState(),
        canScroll: () -> Boolean = { true },
        snapAnimationSpec: AnimationSpec<Float>? = BottomAppBarDefaults.snapAnimationSpec,
        flingAnimationSpec: DecayAnimationSpec<Float>? = BottomAppBarDefaults.flingAnimationSpec,
    ): BottomAppBarScrollBehavior =
        remember(state, canScroll, snapAnimationSpec, flingAnimationSpec) {
            ExitAlwaysScrollBehavior(
                state = state,
                snapAnimationSpec = snapAnimationSpec,
                flingAnimationSpec = flingAnimationSpec,
                canScroll = canScroll,
            )
        }
}

/**
 * Creates a [BottomAppBarState] that is remembered across compositions.
 *
 * @param initialHeightOffsetLimit the initial value for [BottomAppBarState.heightOffsetLimit],
 *   which represents the pixel limit that a bottom app bar is allowed to collapse when the
 *   scrollable content is scrolled
 * @param initialHeightOffset the initial value for [BottomAppBarState.heightOffset]. The initial
 *   offset height offset should be between zero and [initialHeightOffsetLimit].
 * @param initialContentOffset the initial value for [BottomAppBarState.contentOffset]
 */
@Composable

Sources: [live-androidx-material3-material3-material3-appbar-lines-2540-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2575–2609)

public fun rememberBottomAppBarState(
    initialHeightOffsetLimit: Float = -Float.MAX_VALUE,
    initialHeightOffset: Float = 0f,
    initialContentOffset: Float = 0f,
): BottomAppBarState {
    return rememberSaveable(saver = BottomAppBarState.Saver) {
        BottomAppBarState(initialHeightOffsetLimit, initialHeightOffset, initialContentOffset)
    }
}

/**
 * A state object that can be hoisted to control and observe the bottom app bar state. The state is
 * read and updated by a [BottomAppBarScrollBehavior] implementation.
 *
 * In most cases, this state will be created via [rememberBottomAppBarState].
 */
@Stable
public interface BottomAppBarState {

    /**
     * The bottom app bar's height offset limit in pixels, which represents the limit that a bottom
     * app bar is allowed to collapse to.
     *
     * Use this limit to coerce the [heightOffset] value when it's updated. Implementations should
     * also coerce [heightOffset] into the range `[heightOffsetLimit, 0f]` when updating
     * [heightOffsetLimit] to a non-positive value.
     */
    public var heightOffsetLimit: Float

    /**
     * The bottom app bar's current height offset in pixels. This height offset is applied to the
     * measured expanded height of the app bar to control the displayed height when content is being
     * scrolled.
     *
     * Updates to the [heightOffset] value are coerced between zero and [heightOffsetLimit].

Sources: [live-androidx-material3-material3-material3-appbar-lines-2575-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2610–2644)

     */
    public var heightOffset: Float

    /**
     * The total offset of the content scrolled under the bottom app bar.
     *
     * This value is updated by a [BottomAppBarScrollBehavior] whenever a nested scroll connection
     * consumes scroll events. A common implementation would update the value to be the sum of all
     * [NestedScrollConnection.onPostScroll] `consumed.y` values.
     */
    public var contentOffset: Float

    /**
     * A value that represents the collapsed height percentage of the app bar.
     *
     * A `0.0` represents a fully expanded bar, and `1.0` represents a fully collapsed bar (computed
     * as [heightOffset] / [heightOffsetLimit]).
     */
    public val collapsedFraction: Float

    public companion object {
        /** The default [Saver] implementation for [BottomAppBarState]. */
        public val Saver: Saver<BottomAppBarState, *> =
            listSaver(
                save = { listOf(it.heightOffsetLimit, it.heightOffset, it.contentOffset) },
                restore = {
                    BottomAppBarState(
                        initialHeightOffsetLimit = it[0],
                        initialHeightOffset = it[1],
                        initialContentOffset = it[2],
                    )
                },
            )
    }
}

Sources: [live-androidx-material3-material3-material3-appbar-lines-2610-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2645–2679)


/**
 * Creates a [BottomAppBarState].
 *
 * @param initialHeightOffsetLimit the initial value for [BottomAppBarState.heightOffsetLimit],
 *   which represents the pixel limit that a bottom app bar is allowed to collapse when the
 *   scrollable content is scrolled
 * @param initialHeightOffset the initial value for [BottomAppBarState.heightOffset]. The initial
 *   offset height offset should be between zero and [initialHeightOffsetLimit].
 * @param initialContentOffset the initial value for [BottomAppBarState.contentOffset]
 */
public fun BottomAppBarState(
    initialHeightOffsetLimit: Float = -Float.MAX_VALUE,
    initialHeightOffset: Float = 0f,
    initialContentOffset: Float = 0f,
): BottomAppBarState =
    BottomAppBarStateImpl(initialHeightOffsetLimit, initialHeightOffset, initialContentOffset)

@Stable
private class BottomAppBarStateImpl(
    initialHeightOffsetLimit: Float,
    initialHeightOffset: Float,
    initialContentOffset: Float,
) : BottomAppBarState {

    private val _heightOffsetLimit = mutableFloatStateOf(initialHeightOffsetLimit)
    override var heightOffsetLimit: Float
        get() = _heightOffsetLimit.floatValue
        set(newLimit) {
            _heightOffsetLimit.floatValue = newLimit
            if (newLimit <= 0f) {
                val currentOffset = Snapshot.withoutReadObservation { _heightOffset.floatValue }
                if (!currentOffset.isNaN()) {
                    val coerced = currentOffset.coerceIn(minimumValue = newLimit, maximumValue = 0f)
                    if (coerced != currentOffset) {

Sources: [live-androidx-material3-material3-material3-appbar-lines-2645-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2680–2714)

                        _heightOffset.floatValue = coerced
                    }
                }
            }
        }

    override var heightOffset: Float
        get() = _heightOffset.floatValue
        set(newOffset) {
            _heightOffset.floatValue =
                newOffset.coerceIn(minimumValue = heightOffsetLimit, maximumValue = 0f)
        }

    override var contentOffset by mutableFloatStateOf(initialContentOffset)

    override val collapsedFraction: Float
        get() =
            if (heightOffsetLimit != 0f) {
                heightOffset / heightOffsetLimit
            } else {
                0f
            }

    private var _heightOffset = mutableFloatStateOf(initialHeightOffset)
}

/**
 * A [BottomAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a
 * bottom app bar.
 *
 * A bottom app bar that is set up with this [BottomAppBarScrollBehavior] will immediately collapse
 * when the nested content is pulled up, and will immediately appear when the content is pulled
 * down.
 *
 * @param state a [BottomAppBarState]

Sources: [live-androidx-material3-material3-material3-appbar-lines-2680-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2715–2749)

 * @param snapAnimationSpec an optional [AnimationSpec] that defines how the bottom app bar snaps to
 *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
 *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
 *   current state.
 * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the bottom
 *   app bar when the user flings the app bar itself, or the scrollable content. If `null` is
 *   provided, the app bar will not continue to animate its height based on the scroll velocity.
 * @param canScroll a callback used to determine whether scroll events are to be handled by this
 *   [ExitAlwaysScrollBehavior]
 */
private class ExitAlwaysScrollBehavior(
    override val state: BottomAppBarState,
    override val snapAnimationSpec: AnimationSpec<Float>?,
    override val flingAnimationSpec: DecayAnimationSpec<Float>?,
    val canScroll: () -> Boolean = { true },
) : BottomAppBarScrollBehavior {
    override val isPinned: Boolean = false
    override var nestedScrollConnection =
        object : NestedScrollConnection {
            override fun onPostScroll(
                consumed: Offset,
                available: Offset,
                source: NestedScrollSource,
            ): Offset {
                if (!canScroll()) return Offset.Zero
                state.contentOffset += consumed.y
                state.heightOffset = state.heightOffset + consumed.y
                return Offset.Zero
            }

            override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                if (
                    available.y > 0f &&
                        (state.heightOffset == 0f || state.heightOffset == state.heightOffsetLimit)
                ) {

Sources: [live-androidx-material3-material3-material3-appbar-lines-2715-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2750–2784)

                    // Reset the total content offset to zero when scrolling all the way down.
                    // This will eliminate some float precision inaccuracies.
                    state.contentOffset = 0f
                }
                val superConsumed = super.onPostFling(consumed, available)
                return superConsumed +
                    settleAppBarBottom(state, available.y, flingAnimationSpec, snapAnimationSpec)
            }
        }
}

/**
 * Settles the app bar by flinging, in case the given velocity is greater than zero, and snapping
 * after the fling settles.
 */
private suspend fun settleAppBarBottom(
    state: BottomAppBarState,
    velocity: Float,
    flingAnimationSpec: DecayAnimationSpec<Float>?,
    snapAnimationSpec: AnimationSpec<Float>?,
): Velocity {
    // Check if the app bar is completely collapsed/expanded. If so, no need to settle the app bar,
    // and just return Zero Velocity.
    // Note that we don't check for 0f due to float precision with the collapsedFraction
    // calculation.
    if (state.collapsedFraction < 0.01f || state.collapsedFraction == 1f) {
        return Velocity.Zero
    }
    var remainingVelocity = velocity
    // In case there is an initial velocity that was left after a previous user fling, animate to
    // continue the motion to expand or collapse the app bar.
    if (flingAnimationSpec != null && abs(velocity) > 1f) {
        var lastValue = 0f
        AnimationState(initialValue = 0f, initialVelocity = velocity).animateDecay(
            flingAnimationSpec

Sources: [live-androidx-material3-material3-material3-appbar-lines-2750-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2785–2819)

        ) {
            val delta = value - lastValue
            val initialHeightOffset = state.heightOffset
            state.heightOffset = initialHeightOffset + delta
            val consumed = abs(initialHeightOffset - state.heightOffset)
            lastValue = value
            remainingVelocity = this.velocity
            // avoid rounding errors and stop if anything is unconsumed
            if (abs(delta - consumed) > 0.5f) this.cancelAnimation()
        }
    }
    // Snap if animation specs were provided.
    if (snapAnimationSpec != null) {
        if (state.heightOffset < 0 && state.heightOffset > state.heightOffsetLimit) {
            AnimationState(initialValue = state.heightOffset).animateTo(
                if (state.collapsedFraction < 0.5f) {
                    0f
                } else {
                    state.heightOffsetLimit
                },
                animationSpec = snapAnimationSpec,
            ) {
                state.heightOffset = value
            }
        }
    }

    return Velocity(0f, remainingVelocity)
}

// Padding minus IconButton's min touch target expansion
private val BottomAppBarHorizontalPadding = 16.dp - 12.dp
internal val BottomAppBarVerticalPadding = 16.dp - 12.dp

// Padding minus content padding

Sources: [live-androidx-material3-material3-material3-appbar-lines-2785-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 281–315)

 *
 * This CenterAlignedTopAppBar has slots for a title, navigation icon, and actions.
 *
 * A center aligned top app bar that uses a [TopAppBarScrollBehavior] to customize its nested
 * scrolling behavior when working in conjunction with scrolling content looks like:
 *
 * @sample androidx.compose.material3.samples.SimpleCenterAlignedTopAppBar
 * @param title the title to be displayed in the top app bar
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
 *   to collapse or expand, this value will represent the maximum height that the bar will be
 *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
 *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 */
@Deprecated(
    message = "Deprecated in favor of CenterAlignedTopAppBar with contentPadding parameter",
    level = DeprecationLevel.HIDDEN,
)
@OptIn(ExperimentalMaterial3Api::class)
@Composable
public fun CenterAlignedTopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},

Sources: [live-androidx-material3-material3-material3-appbar-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2820–2854)

private val FABHorizontalPadding = 16.dp - BottomAppBarHorizontalPadding
private val FABVerticalPadding = 12.dp - BottomAppBarVerticalPadding

/**
 * A single-row top app bar that is designed to be called by the small and center aligned top app
 * bar composables.
 *
 * This SingleRowTopAppBar has slots for a title, subtitle, navigation icon, and actions.
 */
@Composable
private fun SingleRowTopAppBar(
    modifier: Modifier = Modifier,
    title: @Composable () -> Unit,
    titleTextStyle: TextStyle,
    subtitle: (@Composable () -> Unit)?,
    subtitleTextStyle: TextStyle,
    titleHorizontalAlignment: Alignment.Horizontal,
    navigationIcon: @Composable () -> Unit,
    actions: @Composable RowScope.() -> Unit,
    expandedHeight: Dp,
    contentPadding: PaddingValues,
    windowInsets: WindowInsets,
    colors: TopAppBarColors,
    scrollBehavior: TopAppBarScrollBehavior?,
) {
    require(expandedHeight.isSpecified && expandedHeight.isFinite) {
        "The expandedHeight is expected to be specified and finite"
    }

    // Obtain the container color from the TopAppBarColors using the `overlapFraction`. This
    // ensures that the colors will adjust whether the app bar behavior is pinned or scrolled.
    // This may potentially animate or interpolate a transition between the container-color and
    // the container's scrolled-color according to the app bar's scroll state.
    val targetColor by
        remember(colors, scrollBehavior) {

Sources: [live-androidx-material3-material3-material3-appbar-lines-2820-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2855–2889)

            derivedStateOf {
                val overlappingFraction = scrollBehavior?.state?.overlappedFraction ?: 0f
                colors.containerColor(if (overlappingFraction > 0.01f) 1f else 0f)
            }
        }
    // TODO: Load the motionScheme tokens from the component tokens file
    val appBarContainerColor =
        animateColorAsState(
            targetColor,
            animationSpec = MotionSchemeKeyTokens.DefaultEffects.value(),
        )

    // Wrap the given actions in a Row.
    val actionsRow =
        @Composable {
            Row(
                horizontalArrangement = Arrangement.End,
                verticalAlignment = Alignment.CenterVertically,
                content = actions,
            )
        }

    // Set up support for resizing the top app bar when vertically dragging the bar itself.
    val appBarDragModifier =
        if (scrollBehavior != null && !scrollBehavior.isPinned) {
            Modifier.draggable(
                orientation = Orientation.Vertical,
                state =
                    rememberDraggableState { delta -> scrollBehavior.state.heightOffset += delta },
                onDragStopped = { velocity ->
                    settleAppBar(
                        scrollBehavior.state,
                        velocity,
                        scrollBehavior.flingAnimationSpec,
                        scrollBehavior.snapAnimationSpec,

Sources: [live-androidx-material3-material3-material3-appbar-lines-2855-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2890–2924)

                    )
                },
            )
        } else {
            Modifier
        }

    // Compose a Surface with a TopAppBarLayout content.
    // The surface's background color is animated as specified above.
    // The height of the app bar is determined by subtracting the bar's height offset from the
    // app bar's defined constant height value (i.e. the ContainerHeight token).
    Box(
        modifier =
            modifier
                .then(appBarDragModifier)
                .drawBehind {
                    val color = appBarContainerColor.value
                    if (color != Color.Unspecified) {
                        drawRect(color = color)
                    }
                }
                .semantics { isTraversalGroup = true }
                .pointerInput(Unit) {}
    ) {
        TopAppBarLayout(
            modifier =
                Modifier.windowInsetsPadding(windowInsets)
                    // clip after padding so we don't show the title over the inset area
                    .clipToBounds()
                    .adjustHeightOffsetLimit(scrollBehavior),
            scrolledOffset = { scrollBehavior?.state?.heightOffset ?: 0f },
            navigationIconContentColor = colors.navigationIconContentColor,
            titleContentColor = colors.titleContentColor,
            actionIconContentColor = colors.actionIconContentColor,
            subtitleContentColor = colors.subtitleContentColor,

Sources: [live-androidx-material3-material3-material3-appbar-lines-2890-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2925–2959)

            title = title,
            titleTextStyle = titleTextStyle,
            subtitle = subtitle,
            subtitleTextStyle = subtitleTextStyle,
            titleAlpha = { 1f },
            titleVerticalArrangement = Arrangement.Center,
            titleHorizontalAlignment = titleHorizontalAlignment,
            titleBottomPadding = 0,
            hideTitleSemantics = false,
            navigationIcon = navigationIcon,
            actions = actionsRow,
            height = expandedHeight,
            contentPadding = contentPadding,
        )
    }
}

/**
 * A two-rows top app bar that is designed to be called by the Large and Medium top app bar
 * composables.
 */
@Composable
private fun TwoRowsTopAppBar(
    modifier: Modifier = Modifier,
    title: @Composable () -> Unit,
    titleTextStyle: TextStyle,
    titleBottomPadding: Dp,
    smallTitle: @Composable () -> Unit,
    smallTitleTextStyle: TextStyle,
    subtitle: (@Composable () -> Unit)?,
    subtitleTextStyle: TextStyle,
    smallSubtitle: (@Composable () -> Unit)?,
    smallSubtitleTextStyle: TextStyle,
    titleHorizontalAlignment: Alignment.Horizontal,
    navigationIcon: @Composable () -> Unit,

Sources: [live-androidx-material3-material3-material3-appbar-lines-2925-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2960–2994)

    actions: @Composable RowScope.() -> Unit,
    collapsedHeight: Dp,
    expandedHeight: Dp,
    windowInsets: WindowInsets,
    colors: TopAppBarColors,
    scrollBehavior: TopAppBarScrollBehavior?,
) {
    require(collapsedHeight.isSpecified && collapsedHeight.isFinite) {
        "The collapsedHeight is expected to be specified and finite"
    }
    require(expandedHeight.isSpecified && expandedHeight.isFinite) {
        "The expandedHeight is expected to be specified and finite"
    }
    require(expandedHeight >= collapsedHeight) {
        "The expandedHeight is expected to be greater or equal to the collapsedHeight"
    }
    val titleBottomPaddingPx = with(LocalDensity.current) { titleBottomPadding.roundToPx() }

    // Obtain the container Color from the TopAppBarColors using the `collapsedFraction`, as the
    // bottom part of this TwoRowsTopAppBar changes color at the same rate the app bar expands
    // or collapse.
    // This will potentially animate or interpolate a transition between the container color and
    // the container's scrolled color according to the app bar's scroll state.
    val colorTransitionFraction = { scrollBehavior?.state?.collapsedFraction ?: 0f }
    val appBarContainerColor = { colors.containerColor(colorTransitionFraction()) }

    // Wrap the given actions in a Row.
    val actionsRow =
        @Composable {
            Row(
                horizontalArrangement = Arrangement.End,
                verticalAlignment = Alignment.CenterVertically,
                content = actions,
            )
        }

Sources: [live-androidx-material3-material3-material3-appbar-lines-2960-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 2995–3029)

    val topTitleAlpha = { TopTitleAlphaEasing.transform(colorTransitionFraction()) }
    val bottomTitleAlpha = { 1f - colorTransitionFraction() }
    // Hide the top row title semantics when its alpha value goes below 0.5 threshold.
    // Hide the bottom row title semantics when the top title semantics are active.
    val hideTopRowSemantics by
        remember(colorTransitionFraction) { derivedStateOf { colorTransitionFraction() < 0.5f } }
    val hideBottomRowSemantics = !hideTopRowSemantics

    // Set up support for resizing the top app bar when vertically dragging the bar itself.
    val appBarDragModifier =
        if (scrollBehavior != null && !scrollBehavior.isPinned) {
            Modifier.draggable(
                orientation = Orientation.Vertical,
                state =
                    rememberDraggableState { delta -> scrollBehavior.state.heightOffset += delta },
                onDragStopped = { velocity ->
                    settleAppBar(
                        scrollBehavior.state,
                        velocity,
                        scrollBehavior.flingAnimationSpec,
                        scrollBehavior.snapAnimationSpec,
                    )
                },
            )
        } else {
            Modifier
        }

    Box(
        modifier =
            modifier
                .then(appBarDragModifier)
                .drawBehind { drawRect(color = appBarContainerColor()) }
                .semantics { isTraversalGroup = true }
                .pointerInput(Unit) {}

Sources: [live-androidx-material3-material3-material3-appbar-lines-2995-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3030–3064)

    ) {
        Column {
            TopAppBarLayout(
                modifier =
                    Modifier.windowInsetsPadding(windowInsets)
                        // clip after padding so we don't show the title over the inset area
                        .clipToBounds(),
                scrolledOffset = { 0f },
                navigationIconContentColor = colors.navigationIconContentColor,
                titleContentColor = colors.titleContentColor,
                actionIconContentColor = colors.actionIconContentColor,
                subtitleContentColor = colors.subtitleContentColor,
                title = smallTitle,
                titleTextStyle = smallTitleTextStyle,
                subtitle = smallSubtitle,
                subtitleTextStyle = smallSubtitleTextStyle,
                titleAlpha = topTitleAlpha,
                titleVerticalArrangement = Arrangement.Center,
                titleHorizontalAlignment = titleHorizontalAlignment,
                titleBottomPadding = 0,
                hideTitleSemantics = hideTopRowSemantics,
                navigationIcon = navigationIcon,
                actions = actionsRow,
                height = collapsedHeight,
                contentPadding = TopAppBarDefaults.ContentPadding,
            )
            TopAppBarLayout(
                modifier =
                    Modifier
                        // only apply the horizontal sides of the window insets padding, since
                        // the top padding will always be applied by the layout above
                        .windowInsetsPadding(windowInsets.only(WindowInsetsSides.Horizontal))
                        .clipToBounds()
                        .adjustHeightOffsetLimit(scrollBehavior),
                scrolledOffset = { scrollBehavior?.state?.heightOffset ?: 0f },

Sources: [live-androidx-material3-material3-material3-appbar-lines-3030-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3065–3099)

                navigationIconContentColor = colors.navigationIconContentColor,
                titleContentColor = colors.titleContentColor,
                actionIconContentColor = colors.actionIconContentColor,
                subtitleContentColor = colors.subtitleContentColor,
                title = title,
                titleTextStyle = titleTextStyle,
                subtitle = subtitle,
                subtitleTextStyle = subtitleTextStyle,
                titleAlpha = bottomTitleAlpha,
                titleVerticalArrangement = Arrangement.Bottom,
                titleHorizontalAlignment = titleHorizontalAlignment,
                titleBottomPadding = titleBottomPaddingPx,
                hideTitleSemantics = hideBottomRowSemantics,
                navigationIcon = {},
                actions = {},
                height = expandedHeight - collapsedHeight,
                contentPadding = TopAppBarDefaults.ContentPadding,
            )
        }
    }
}

private fun Modifier.adjustHeightOffsetLimit(scrollBehavior: TopAppBarScrollBehavior?) =
    scrollBehavior?.state?.let {
        onSizeChanged { size ->
            val offset = size.height.toFloat() - it.heightOffset
            it.heightOffsetLimit = -offset
        }
    } ?: this

/**
 * The base [Layout] for all top app bars. This function lays out a top app bar navigation icon
 * (leading icon), a title (header), and action icons (trailing icons). Note that the navigation and
 * the actions are optional.
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-3065-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3100–3134)

 * @param modifier a [Modifier]
 * @param scrolledOffset a [FloatProducer] that provides the app bar offset in pixels (note that
 *   when the app bar is scrolled, the lambda will output negative values)
 * @param navigationIconContentColor the content color that will be applied via a
 *   [LocalContentColor] when composing the navigation icon
 * @param titleContentColor the color that will be applied via a [LocalContentColor] when composing
 *   the title
 * @param subtitleContentColor the color that will be applied via a [LocalContentColor] when
 *   composing the subtitle
 * @param actionIconContentColor the content color that will be applied via a [LocalContentColor]
 *   when composing the action icons
 * @param title the top app bar title (header)
 * @param titleTextStyle the title's text style
 * @param titleAlpha the title's alpha
 * @param titleVerticalArrangement the title's vertical arrangement
 * @param titleHorizontalAlignment the title's horizontal alignment
 * @param titleBottomPadding the title's bottom padding
 * @param hideTitleSemantics hides the title node from the semantic tree. Apply this boolean when
 *   this layout is part of a [TwoRowsTopAppBar] to hide the title's semantics from accessibility
 *   services. This is needed to avoid having multiple titles visible to accessibility services at
 *   the same time, when animating between collapsed / expanded states.
 * @param navigationIcon a navigation icon [Composable]
 * @param actions actions [Composable]
 * @param height this app bar's requested height
 * @param contentPadding the padding applied to the content of this TopAppBar.
 */
@Composable
private fun TopAppBarLayout(
    modifier: Modifier,
    scrolledOffset: FloatProducer,
    navigationIconContentColor: Color,
    titleContentColor: Color,
    subtitleContentColor: Color,
    actionIconContentColor: Color,
    title: @Composable () -> Unit,

Sources: [live-androidx-material3-material3-material3-appbar-lines-3100-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3135–3169)

    titleTextStyle: TextStyle,
    subtitle: (@Composable () -> Unit)?,
    subtitleTextStyle: TextStyle,
    titleAlpha: () -> Float,
    titleVerticalArrangement: Arrangement.Vertical,
    titleHorizontalAlignment: Alignment.Horizontal,
    titleBottomPadding: Int,
    hideTitleSemantics: Boolean,
    navigationIcon: @Composable () -> Unit,
    actions: @Composable () -> Unit,
    height: Dp,
    contentPadding: PaddingValues,
) {
    Layout(
        {
            Box(Modifier.layoutId("navigationIcon").padding(start = TopAppBarHorizontalPadding)) {
                CompositionLocalProvider(
                    LocalContentColor provides navigationIconContentColor,
                    content = navigationIcon,
                )
            }
            if (subtitle != null) {
                Column(
                    modifier =
                        Modifier.layoutId("title")
                            .padding(horizontal = TopAppBarHorizontalPadding)
                            .then(
                                if (hideTitleSemantics) {
                                    Modifier.clearAndSetSemantics {}
                                } else {
                                    Modifier.semantics { isTraversalGroup = true }
                                }
                            )
                            .graphicsLayer { alpha = titleAlpha() },
                    horizontalAlignment = titleHorizontalAlignment,

Sources: [live-androidx-material3-material3-material3-appbar-lines-3135-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 316–350)

    actions: @Composable RowScope.() -> Unit = {},
    expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
): Unit =
    CenterAlignedTopAppBar(
        title = title,
        modifier = modifier,
        navigationIcon = navigationIcon,
        actions = actions,
        expandedHeight = expandedHeight,
        contentPadding = TopAppBarDefaults.ContentPadding,
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design center-aligned small top app
 * bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * This small top app bar has a header title that is horizontally aligned to the center.
 *
 * ![Center-aligned top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/center-aligned-top-app-bar.png)
 *
 * This [CenterAlignedTopAppBar] has slots for a title, navigation icon, and actions.
 *
 * A center aligned top app bar that uses a [TopAppBarScrollBehavior] to customize its nested
 * scrolling behavior when working in conjunction with scrolling content looks like:
 *
 * @sample androidx.compose.material3.samples.SimpleCenterAlignedTopAppBar

Sources: [live-androidx-material3-material3-material3-appbar-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3170–3204)

                ) {
                    ProvideContentColorTextStyle(
                        contentColor = titleContentColor,
                        textStyle = titleTextStyle,
                        content = title,
                    )
                    ProvideContentColorTextStyle(
                        contentColor = subtitleContentColor,
                        textStyle = subtitleTextStyle,
                        content = subtitle,
                    )
                }
            } else { // TODO(b/352770398): Workaround to maintain compatibility
                Box(
                    modifier =
                        Modifier.layoutId("title")
                            .padding(horizontal = TopAppBarHorizontalPadding)
                            .then(
                                if (hideTitleSemantics) Modifier.clearAndSetSemantics {}
                                else Modifier
                            )
                            .graphicsLayer { alpha = titleAlpha() }
                ) {
                    ProvideContentColorTextStyle(
                        contentColor = titleContentColor,
                        textStyle = titleTextStyle,
                        content = title,
                    )
                }
            }
            Box(Modifier.layoutId("actionIcons").padding(end = TopAppBarHorizontalPadding)) {
                CompositionLocalProvider(
                    LocalContentColor provides actionIconContentColor,
                    content = actions,
                )

Sources: [live-androidx-material3-material3-material3-appbar-lines-3170-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3205–3239)

            }
        },
        modifier = modifier,
        measurePolicy =
            remember(
                scrolledOffset,
                titleVerticalArrangement,
                titleHorizontalAlignment,
                titleBottomPadding,
                height,
            ) {
                TopAppBarMeasurePolicy(
                    scrolledOffset,
                    titleVerticalArrangement,
                    titleHorizontalAlignment,
                    titleBottomPadding,
                    height,
                    contentPadding,
                )
            },
    )
}

private class TopAppBarMeasurePolicy(
    val scrolledOffset: FloatProducer,
    val titleVerticalArrangement: Arrangement.Vertical,
    val titleHorizontalAlignment: Alignment.Horizontal,
    val titleBottomPadding: Int,
    val height: Dp,
    val contentPadding: PaddingValues,
) : MeasurePolicy {
    override fun MeasureScope.measure(
        measurables: List<Measurable>,
        constraints: Constraints,
    ): MeasureResult {

Sources: [live-androidx-material3-material3-material3-appbar-lines-3205-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3240–3274)

        val navigationIconPlaceable =
            measurables
                .fastFirst { it.layoutId == "navigationIcon" }
                .measure(constraints.copy(minWidth = 0))
        val actionIconsPlaceable =
            measurables
                .fastFirst { it.layoutId == "actionIcons" }
                .measure(constraints.copy(minWidth = 0))
        val startPaddingPx = contentPadding.calculateStartPadding(layoutDirection)
        val endPaddingPx = contentPadding.calculateEndPadding(layoutDirection)
        val titleStartSpace = max(TopAppBarTitleInset.roundToPx(), navigationIconPlaceable.width)
        val maxTitleWidth =
            if (constraints.maxWidth == Constraints.Infinity) {
                constraints.maxWidth
            } else {
                (constraints.maxWidth -
                        titleStartSpace -
                        actionIconsPlaceable.width -
                        startPaddingPx.roundToPx() -
                        endPaddingPx.roundToPx())
                    .coerceAtLeast(0)
            }
        val titlePlaceable =
            measurables
                .fastFirst { it.layoutId == "title" }
                .measure(constraints.copy(minWidth = 0, maxWidth = maxTitleWidth))

        // Locate the title's baseline.
        val titleBaseline =
            if (titlePlaceable[LastBaseline] != AlignmentLine.Unspecified) {
                titlePlaceable[LastBaseline]
            } else {
                0
            }


Sources: [live-androidx-material3-material3-material3-appbar-lines-3240-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3275–3309)

        // Subtract the scrolledOffset from the maxHeight. The scrolledOffset is expected to be
        // equal or smaller than zero.
        val scrolledOffsetValue = scrolledOffset()
        val heightOffset = if (scrolledOffsetValue.isNaN()) 0 else scrolledOffsetValue.roundToInt()
        val topPaddingPx = contentPadding.calculateTopPadding().roundToPx()
        val bottomPaddingPx = contentPadding.calculateBottomPadding().roundToPx()
        val maxLayoutHeight =
            max(height.roundToPx(), titlePlaceable.height) + topPaddingPx + bottomPaddingPx
        val layoutHeight =
            if (constraints.maxHeight == Constraints.Infinity) {
                maxLayoutHeight
            } else {
                (maxLayoutHeight + heightOffset).coerceAtLeast(0)
            }

        return placeTopAppBar(
            constraints,
            layoutHeight,
            maxLayoutHeight,
            navigationIconPlaceable,
            titlePlaceable,
            actionIconsPlaceable,
            titleBaseline,
            contentPadding,
        )
    }

    override fun IntrinsicMeasureScope.minIntrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
    ) = measurables.fastSumBy { it.minIntrinsicWidth(height) }

    override fun IntrinsicMeasureScope.minIntrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,

Sources: [live-androidx-material3-material3-material3-appbar-lines-3275-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3310–3344)

    ): Int {
        return max(
            height.roundToPx(),
            measurables.fastMaxOfOrNull { it.minIntrinsicHeight(width) } ?: 0,
        )
    }

    override fun IntrinsicMeasureScope.maxIntrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
    ) = measurables.fastSumBy { it.maxIntrinsicWidth(height) }

    override fun IntrinsicMeasureScope.maxIntrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,
    ): Int {
        return max(
            height.roundToPx(),
            measurables.fastMaxOfOrNull { it.maxIntrinsicHeight(width) } ?: 0,
        )
    }

    private fun MeasureScope.placeTopAppBar(
        constraints: Constraints,
        layoutHeight: Int,
        maxLayoutHeight: Int,
        navigationIconPlaceable: Placeable,
        titlePlaceable: Placeable,
        actionIconsPlaceable: Placeable,
        titleBaseline: Int,
        contentPadding: PaddingValues,
    ): MeasureResult {
        val topPadding = contentPadding.calculateTopPadding().roundToPx()
        val bottomPadding = contentPadding.calculateBottomPadding().roundToPx()
        val startPadding = contentPadding.calculateStartPadding(layoutDirection).roundToPx()

Sources: [live-androidx-material3-material3-material3-appbar-lines-3310-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3345–3379)

        val endPadding = contentPadding.calculateEndPadding(layoutDirection).roundToPx()
        val contentHeight = layoutHeight + topPadding - bottomPadding
        return layout(constraints.maxWidth, layoutHeight) {
            // Navigation icon
            navigationIconPlaceable.placeRelative(
                x = startPadding,
                y = (contentHeight - navigationIconPlaceable.height) / 2,
            )

            titlePlaceable.let {
                val start = max(TopAppBarTitleInset.roundToPx(), navigationIconPlaceable.width)
                val end = actionIconsPlaceable.width

                // Align using the maxWidth. We will adjust the position later according to the
                // start and end. This is done to ensure that a center alignment is still maintained
                // when the start and end have different widths. Note that the title is centered
                // relative to the entire app bar width, and not just centered between the
                // navigation icon and the actions.
                var titleX =
                    titleHorizontalAlignment.align(
                        size = titlePlaceable.width,
                        space = constraints.maxWidth,
                        // Using Ltr as we call placeRelative later on.
                        layoutDirection = LayoutDirection.Ltr,
                    )
                // Reposition the title based on the start and the end (i.e. the navigation and
                // action widths).
                if (titleX < start) {
                    titleX += startPadding + (start - titleX)
                } else if (titleX + titlePlaceable.width > constraints.maxWidth - end) {
                    titleX +=
                        startPadding +
                            ((constraints.maxWidth - end) - (titleX + titlePlaceable.width))
                }


Sources: [live-androidx-material3-material3-material3-appbar-lines-3345-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3380–3414)

                // The titleVerticalArrangement is always one of Center or Bottom.
                val titleY =
                    when (titleVerticalArrangement) {
                        Arrangement.Center -> (contentHeight - titlePlaceable.height) / 2
                        // Apply bottom padding from the title's baseline only when the Arrangement
                        // is "Bottom".
                        Arrangement.Bottom ->
                            if (titleBottomPadding == 0) {
                                contentHeight - titlePlaceable.height
                            } else {
                                // Calculate the actual padding from the bottom of the title, taking
                                // into account its baseline.
                                val paddingFromBottom =
                                    titleBottomPadding - (titlePlaceable.height - titleBaseline)
                                // Adjust the bottom padding to a smaller number if there is no room
                                // to fit the title.
                                val heightWithPadding = paddingFromBottom + titlePlaceable.height
                                val adjustedBottomPadding =
                                    if (heightWithPadding > maxLayoutHeight) {
                                        paddingFromBottom - (heightWithPadding - maxLayoutHeight)
                                    } else {
                                        paddingFromBottom
                                    }

                                contentHeight -
                                    titlePlaceable.height -
                                    max(0, adjustedBottomPadding)
                            }
                        // Arrangement.Top
                        else -> 0
                    }

                it.placeRelative(titleX, titleY)
            }


Sources: [live-androidx-material3-material3-material3-appbar-lines-3380-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3415–3449)

            // Action icons
            actionIconsPlaceable.placeRelative(
                x = constraints.maxWidth - actionIconsPlaceable.width - endPadding,
                y = (contentHeight - actionIconsPlaceable.height) / 2,
            )
        }
    }
}

/**
 * Returns a [TopAppBarScrollBehavior] that only adjusts its content offset, without adjusting any
 * properties that affect the height of a top app bar.
 *
 * @param state a [TopAppBarState]
 * @param canScroll a callback used to determine whether scroll events are to be handled by this
 *   [PinnedScrollBehavior]
 */
private class PinnedScrollBehavior(
    override val state: TopAppBarState,
    val canScroll: () -> Boolean = { true },
    isScrollingContentAtStart: (() -> Boolean)? = null,
) : TopAppBarScrollBehavior {

    init {
        if (isScrollingContentAtStart != null) {
            state.isScrollingContentAtStart = isScrollingContentAtStart
        }
    }

    override val isPinned: Boolean = true
    override val snapAnimationSpec: AnimationSpec<Float>? = null
    override val flingAnimationSpec: DecayAnimationSpec<Float>? = null
    override var nestedScrollConnection =
        object : NestedScrollConnection {
            override fun onPostScroll(

Sources: [live-androidx-material3-material3-material3-appbar-lines-3415-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3450–3484)

                consumed: Offset,
                available: Offset,
                source: NestedScrollSource,
            ): Offset {
                if (!canScroll()) return Offset.Zero
                state.contentOffset += consumed.y
                return Offset.Zero
            }

            override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                if (available.y > 0f) {
                    // Reset the total content offset to zero when scrolling all the way down.
                    // This will eliminate some float precision inaccuracies.
                    state.contentOffset = 0f
                }
                return super.onPostFling(consumed, available)
            }
        }
}

/**
 * A [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a top
 * app bar.
 *
 * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse when
 * the nested content is pulled up, and will immediately appear when the content is pulled down.
 *
 * @param state a [TopAppBarState]
 * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps to
 *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
 *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
 *   current state.
 * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top app
 *   bar when the user flings the app bar itself, or the scrollable content. If `null` is provided,
 *   the app bar will not continue to animate its height based on the scroll velocity.

Sources: [live-androidx-material3-material3-material3-appbar-lines-3450-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3485–3519)

 * @param canScroll a callback used to determine whether scroll events are to be handled by this
 *   [EnterAlwaysScrollBehavior]
 * @param reverseLayout indicates that this behavior is applied to a scrollable content that has a
 *   reversed direction of scrolling and layout
 */
private class LegacyEnterAlwaysScrollBehavior(
    override val state: TopAppBarState,
    override val snapAnimationSpec: AnimationSpec<Float>?,
    override val flingAnimationSpec: DecayAnimationSpec<Float>?,
    val canScroll: () -> Boolean = { true },
    val reverseLayout: Boolean = false,
) : TopAppBarScrollBehavior {
    override val isPinned: Boolean = false
    override var nestedScrollConnection =
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                if (!canScroll()) return Offset.Zero
                val prevHeightOffset = state.heightOffset
                state.heightOffset += available.y
                // The state's heightOffset is coerce in a minimum value of heightOffsetLimit and a
                // maximum value 0f, so we check if its value was actually changed after the
                // available.y was added to it in order to tell if the top app bar is currently
                // collapsing or expanding.
                // Note that when the content was set with a revered layout, we always return a
                // zero offset.
                return if (!reverseLayout && prevHeightOffset != state.heightOffset) {
                    // We're in the middle of top app bar collapse or expand.
                    // Consume only the scroll on the Y axis.
                    available.copy(x = 0f)
                } else {
                    Offset.Zero
                }
            }

            override fun onPostScroll(

Sources: [live-androidx-material3-material3-material3-appbar-lines-3485-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 351–384)

 * @param title the title to be displayed in the top app bar
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
 *   to collapse or expand, this value will represent the maximum height that the bar will be
 *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
 *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @param contentPadding the padding applied to the content of this TopAppBar.
 */
@Composable
public fun CenterAlignedTopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
    contentPadding: PaddingValues = TopAppBarDefaults.ContentPadding,
): Unit =
    SingleRowTopAppBar(
        modifier = modifier,
        title = title,

Sources: [live-androidx-material3-material3-material3-appbar-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3520–3554)

                consumed: Offset,
                available: Offset,
                source: NestedScrollSource,
            ): Offset {
                if (!canScroll()) return Offset.Zero
                state.contentOffset += consumed.y
                if (!reverseLayout) state.heightOffset += consumed.y
                return Offset.Zero
            }

            override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                if (
                    available.y > 0f &&
                        (state.heightOffset == 0f || state.heightOffset == state.heightOffsetLimit)
                ) {
                    // Reset the total content offset to zero when scrolling all the way down.
                    // This will eliminate some float precision inaccuracies.
                    state.contentOffset = 0f
                }
                val superConsumed = super.onPostFling(consumed, available)
                return superConsumed +
                    settleAppBar(state, available.y, flingAnimationSpec, snapAnimationSpec)
            }
        }
}

/**
 * A [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a top
 * app bar.
 *
 * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse when
 * the nested content is pulled up, and will expand back the collapsed area when the content is
 * pulled all the way down.
 *
 * @param state a [TopAppBarState]

Sources: [live-androidx-material3-material3-material3-appbar-lines-3520-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3555–3589)

 * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps to
 *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
 *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
 *   current state.
 * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top app
 *   bar when the user flings the app bar itself, or the scrollable content. If `null` is provided,
 *   the app bar will not continue to animate its height based on the scroll velocity.
 * @param canScroll a callback used to determine whether scroll events are to be handled by this
 *   [EnterAlwaysScrollBehavior]
 */
private class EnterAlwaysScrollBehavior(
    override val state: TopAppBarState,
    override val snapAnimationSpec: AnimationSpec<Float>?,
    override val flingAnimationSpec: DecayAnimationSpec<Float>?,
    val canScroll: () -> Boolean = { true },
    isScrollingContentAtStart: (() -> Boolean)? = null,
) : TopAppBarScrollBehavior {

    init {
        if (isScrollingContentAtStart != null) {
            state.isScrollingContentAtStart = isScrollingContentAtStart
        }
    }

    override val isPinned: Boolean = false
    override var nestedScrollConnection =
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                if (!canScroll()) return Offset.Zero
                val prevHeightOffset = state.heightOffset
                state.heightOffset += available.y
                // The state's heightOffset is coerce in a minimum value of heightOffsetLimit and a
                // maximum value 0f, so we check if its value was actually changed after the
                // available.y was added to it in order to tell if the top app bar is currently
                // collapsing or expanding.

Sources: [live-androidx-material3-material3-material3-appbar-lines-3555-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3590–3624)

                return if (prevHeightOffset != state.heightOffset) {
                    // We're in the middle of top app bar collapse or expand.
                    // Consume only the scroll on the Y axis.
                    available.copy(x = 0f)
                } else {
                    Offset.Zero
                }
            }

            override fun onPostScroll(
                consumed: Offset,
                available: Offset,
                source: NestedScrollSource,
            ): Offset {
                if (!canScroll()) return Offset.Zero
                state.contentOffset += consumed.y
                return Offset.Zero
            }

            override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                if (available.y > 0f) {
                    // Reset the total content offset to zero when scrolling all the way down.
                    // This will eliminate some float precision inaccuracies.
                    state.contentOffset = 0f
                }
                val superConsumed = super.onPostFling(consumed, available)
                return superConsumed +
                    settleAppBar(state, available.y, flingAnimationSpec, snapAnimationSpec)
            }
        }
}

/**
 * A [TopAppBarScrollBehavior] that adjusts its properties to affect the colors and height of a top
 * app bar.

Sources: [live-androidx-material3-material3-material3-appbar-lines-3590-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 36–70)

import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.calculateEndPadding
import androidx.compose.foundation.layout.calculateStartPadding
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.material3.BottomAppBarState.Companion.Saver
import androidx.compose.material3.TopAppBarState.Companion.Saver
import androidx.compose.material3.internal.FloatProducer
import androidx.compose.material3.internal.ProvideContentColorTextStyle
import androidx.compose.material3.internal.rememberAccessibilityServiceState
import androidx.compose.material3.internal.systemBarsForVisualComponents
import androidx.compose.material3.tokens.AppBarLargeFlexibleTokens
import androidx.compose.material3.tokens.AppBarLargeTokens
import androidx.compose.material3.tokens.AppBarMediumFlexibleTokens
import androidx.compose.material3.tokens.AppBarMediumTokens
import androidx.compose.material3.tokens.AppBarSmallTokens
import androidx.compose.material3.tokens.AppBarTokens
import androidx.compose.material3.tokens.BottomAppBarTokens
import androidx.compose.material3.tokens.DockedToolbarTokens
import androidx.compose.material3.tokens.FabSecondaryContainerTokens
import androidx.compose.material3.tokens.MotionSchemeKeyTokens
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Stable
import androidx.compose.runtime.State

Sources: [live-androidx-material3-material3-material3-appbar-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3625–3659)

 *
 * A top app bar that is set up with this [TopAppBarScrollBehavior] will immediately collapse when
 * the nested content is pulled up, and will expand back the collapsed area when the content is
 * pulled all the way down.
 *
 * @param state a [TopAppBarState]
 * @param snapAnimationSpec an optional [AnimationSpec] that defines how the top app bar snaps to
 *   either fully collapsed or fully extended state when a fling or a drag scrolled it into an
 *   intermediate position. If `null` is provided, the app bar will not snap and will remain in its
 *   current state.
 * @param flingAnimationSpec an optional [DecayAnimationSpec] that defines how to fling the top app
 *   bar when the user flings the app bar itself, or the scrollable content. If `null` is provided,
 *   the app bar will not continue to animate its height based on the scroll velocity.
 * @param canScroll a callback used to determine whether scroll events are to be handled by this
 *   [ExitUntilCollapsedScrollBehavior]
 */
private class ExitUntilCollapsedScrollBehavior(
    override val state: TopAppBarState,
    override val snapAnimationSpec: AnimationSpec<Float>?,
    override val flingAnimationSpec: DecayAnimationSpec<Float>?,
    val canScroll: () -> Boolean = { true },
) : TopAppBarScrollBehavior {
    override val isPinned: Boolean = false
    override var nestedScrollConnection =
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                // Don't intercept if scrolling down.
                if (!canScroll() || available.y > 0f) return Offset.Zero

                val prevHeightOffset = state.heightOffset
                state.heightOffset = state.heightOffset + available.y
                return if (prevHeightOffset != state.heightOffset) {
                    // We're in the middle of top app bar collapse or expand.
                    // Consume only the scroll on the Y axis.
                    available.copy(x = 0f)

Sources: [live-androidx-material3-material3-material3-appbar-lines-3625-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3660–3694)

                } else {
                    Offset.Zero
                }
            }

            override fun onPostScroll(
                consumed: Offset,
                available: Offset,
                source: NestedScrollSource,
            ): Offset {
                if (!canScroll()) return Offset.Zero
                state.contentOffset += consumed.y

                if (available.y < 0f || consumed.y < 0f) {
                    // When scrolling up, just update the state's height offset.
                    val oldHeightOffset = state.heightOffset
                    state.heightOffset = state.heightOffset + consumed.y
                    return Offset(0f, state.heightOffset - oldHeightOffset)
                }

                if (available.y > 0f) {
                    // Adjust the height offset in case the consumed delta Y is less than what was
                    // recorded as available delta Y in the pre-scroll.
                    val oldHeightOffset = state.heightOffset
                    state.heightOffset = state.heightOffset + available.y
                    return Offset(0f, state.heightOffset - oldHeightOffset)
                }
                return Offset.Zero
            }

            override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                if (available.y > 0) {
                    // Reset the total content offset to zero when scrolling all the way down. This
                    // will eliminate some float precision inaccuracies.
                    state.contentOffset = 0f

Sources: [live-androidx-material3-material3-material3-appbar-lines-3660-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3695–3729)

                }
                val superConsumed = super.onPostFling(consumed, available)
                return superConsumed +
                    settleAppBar(state, available.y, flingAnimationSpec, snapAnimationSpec)
            }
        }
}

/**
 * Settles the app bar by flinging, in case the given velocity is greater than zero, and snapping
 * after the fling settles.
 */
private suspend fun settleAppBar(
    state: TopAppBarState,
    velocity: Float,
    flingAnimationSpec: DecayAnimationSpec<Float>?,
    snapAnimationSpec: AnimationSpec<Float>?,
): Velocity {
    // Check if the app bar is completely collapsed/expanded. If so, no need to settle the app bar,
    // and just return Zero Velocity.
    // Note that we don't check for 0f due to float precision with the collapsedFraction
    // calculation.
    if (state.collapsedFraction < 0.01f || state.collapsedFraction == 1f) {
        return Velocity.Zero
    }
    var remainingVelocity = velocity
    // In case there is an initial velocity that was left after a previous user fling, animate to
    // continue the motion to expand or collapse the app bar.
    if (flingAnimationSpec != null && abs(velocity) > 1f) {
        var lastValue = 0f
        AnimationState(initialValue = 0f, initialVelocity = velocity).animateDecay(
            flingAnimationSpec
        ) {
            val delta = value - lastValue
            val initialHeightOffset = state.heightOffset

Sources: [live-androidx-material3-material3-material3-appbar-lines-3695-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3730–3764)

            state.heightOffset = initialHeightOffset + delta
            val consumed = abs(initialHeightOffset - state.heightOffset)
            lastValue = value
            remainingVelocity = this.velocity
            // avoid rounding errors and stop if anything is unconsumed
            if (abs(delta - consumed) > 0.5f) this.cancelAnimation()
        }
    }
    // Snap if animation specs were provided.
    if (snapAnimationSpec != null) {
        if (state.heightOffset < 0 && state.heightOffset > state.heightOffsetLimit) {
            AnimationState(initialValue = state.heightOffset).animateTo(
                if (state.collapsedFraction < 0.5f) {
                    0f
                } else {
                    state.heightOffsetLimit
                },
                animationSpec = snapAnimationSpec,
            ) {
                state.heightOffset = value
            }
        }
    }

    return Velocity(0f, remainingVelocity)
}

/** Returns the current accessibility touch exploration service [State]. */
@Composable
private fun rememberTouchExplorationService() =
    rememberAccessibilityServiceState(
        listenToTouchExplorationState = true,
        listenToSwitchAccessState = false,
        listenToVoiceAccessState = false,
    )

Sources: [live-androidx-material3-material3-material3-appbar-lines-3730-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 3765–3781)


// An easing function used to compute the alpha value that is applied to the top title part of a
// Medium or Large app bar.
/*@VisibleForTesting*/
internal val TopTitleAlphaEasing = CubicBezierEasing(.8f, 0f, .8f, .15f)

private val MediumTitleBottomPadding
    get() = 24.dp
private val LargeTitleBottomPadding
    get() = 28.dp
private val TopAppBarHorizontalPadding
    get() = 4.dp

// A title inset when the App-Bar is a Medium or Large one. Also used to size a spacer when the
// navigation icon is missing.
private val TopAppBarTitleInset = 16.dp - TopAppBarHorizontalPadding


Sources: [live-androidx-material3-material3-material3-appbar-lines-3765-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 385–419)

        titleTextStyle = AppBarSmallTokens.TitleFont.value,
        subtitle = null,
        subtitleTextStyle = TextStyle.Default,
        titleHorizontalAlignment = Alignment.CenterHorizontally,
        navigationIcon = navigationIcon,
        actions = actions,
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                TopAppBarDefaults.TopAppBarExpandedHeight
            } else {
                expandedHeight
            },
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design small top app bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * This small [TopAppBar] has slots for a title, subtitle, navigation icon, and actions.
 *
 * ![Small top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/small-top-app-bar.png)
 *
 * A top app bar that uses a [PinnedScrollBehavior] to change its container color when content is
 * scrolled under it looks like:
 *
 * @sample androidx.compose.material3.samples.SimpleTopAppBarWithSubtitle
 *
 * A top app bar with a centered title and subtitle looks like:
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-385-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 420–452)

 * @sample androidx.compose.material3.samples.SimpleTopAppBarWithSubtitleAndCenterAligned
 * @param title the title to be displayed in the top app bar
 * @param subtitle the subtitle to be displayed in the top app bar
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
 * @param expandedHeight this app bar's height. When a specified [scrollBehavior] causes the app bar
 *   to collapse or expand, this value will represent the maximum height that the bar will be
 *   allowed to expand. This value must be specified and finite, otherwise it will be ignored and
 *   replaced with [TopAppBarDefaults.TopAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @param contentPadding the padding applied to the content of this [TopAppBar].
 *
 * @material3expressive
 */
@Composable
public fun TopAppBar(
    title: @Composable () -> Unit,
    subtitle: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
    expandedHeight: Dp = TopAppBarDefaults.TopAppBarExpandedHeight,

Sources: [live-androidx-material3-material3-material3-appbar-lines-420-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 453–487)

    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
    contentPadding: PaddingValues = TopAppBarDefaults.ContentPadding,
): Unit =
    SingleRowTopAppBar(
        modifier = modifier,
        title = title,
        titleTextStyle = AppBarSmallTokens.TitleFont.value,
        subtitle = subtitle,
        subtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
        titleHorizontalAlignment = titleHorizontalAlignment,
        navigationIcon = navigationIcon,
        actions = actions,
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                TopAppBarDefaults.TopAppBarExpandedHeight
            } else {
                expandedHeight
            },
        contentPadding = contentPadding,
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design medium top app bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * ![Medium top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/medium-top-app-bar.png)
 *
 * This [MediumTopAppBar] has slots for a title, navigation icon, and actions. In its default

Sources: [live-androidx-material3-material3-material3-appbar-lines-453-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 488–515)

 * expanded state, the title is displayed in a second row under the navigation and actions.
 *
 * A medium top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and expand as
 * content is scrolled looks like:
 *
 * @sample androidx.compose.material3.samples.ExitUntilCollapsedMediumTopAppBar
 * @param title the title to be displayed in the top app bar. This title will be used in the app
 *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
 *   smaller sized [TextStyle]
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
 *   value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.MediumAppBarCollapsedHeight].
 * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
 *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
 *   will be allowed to expand. The expanded height is expected to be greater or equal to the
 *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
 *   this value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.MediumAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to

Sources: [live-androidx-material3-material3-material3-appbar-lines-488-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 516–550)

 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @throws IllegalArgumentException if the provided [expandedHeight] is smaller than the
 *   [collapsedHeight]
 */
@Composable
public fun MediumTopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    collapsedHeight: Dp = TopAppBarDefaults.MediumAppBarCollapsedHeight,
    expandedHeight: Dp = TopAppBarDefaults.MediumAppBarExpandedHeight,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
): Unit =
    TwoRowsTopAppBar(
        modifier = modifier,
        title = title,
        titleTextStyle = AppBarMediumTokens.TitleFont.value,
        smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
        titleBottomPadding = MediumTitleBottomPadding,
        smallTitle = title,
        subtitle = null,
        subtitleTextStyle = TextStyle.Default,
        smallSubtitle = null,
        smallSubtitleTextStyle = TextStyle.Default,
        titleHorizontalAlignment = Alignment.Start,
        navigationIcon = navigationIcon,
        actions = actions,
        collapsedHeight =
            if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                TopAppBarDefaults.MediumAppBarCollapsedHeight
            } else {

Sources: [live-androidx-material3-material3-material3-appbar-lines-516-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 551–585)

                collapsedHeight
            },
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                TopAppBarDefaults.MediumAppBarExpandedHeight
            } else {
                expandedHeight
            },
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design medium flexible top app
 * bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * ![Medium top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/medium-top-app-bar.png)
 *
 * (Note: The image above shows the standard [MediumTopAppBar] layout, which is visually identical
 * to this bar when no subtitle is provided.)
 *
 * This `MediumFlexibleTopAppBar` has slots for a title, subtitle, navigation icon, and actions. In
 * its default expanded state, the title and subtitle are displayed in a second row under the
 * navigation and actions.
 *
 * A medium flexible top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and
 * expand as content is scrolled looks like:
 *
 * @sample androidx.compose.material3.samples.ExitUntilCollapsedMediumFlexibleTopAppBar
 *
 * A medium flexible top app bar with a centered title and subtitle looks like:

Sources: [live-androidx-material3-material3-material3-appbar-lines-551-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 586–612)

 *
 * @sample androidx.compose.material3.samples.MediumFlexibleTopAppBarWithSubtitleAndCenterAligned
 * @param title the title to be displayed in the top app bar. This title will be used in the app
 *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
 *   smaller sized [TextStyle]
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param subtitle optional subtitle to be displayed in the top app bar. This subtitle will be used
 *   in the app bar's expanded and collapsed states
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
 * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
 *   value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.MediumAppBarCollapsedHeight].
 * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
 *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
 *   will be allowed to expand. The expanded height is expected to be greater or equal to the
 *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
 *   this value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight] or
 *   [TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be

Sources: [live-androidx-material3-material3-material3-appbar-lines-586-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 613–647)

 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @throws IllegalArgumentException if the provided [expandedHeight] is smaller than the
 *   [collapsedHeight]
 *
 * @material3expressive
 */
@Composable
public fun MediumFlexibleTopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    subtitle: (@Composable () -> Unit)? = null,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
    collapsedHeight: Dp = TopAppBarDefaults.MediumAppBarCollapsedHeight,
    expandedHeight: Dp =
        if (subtitle != null) {
            TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight
        } else {
            TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight
        },
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
): Unit =
    TwoRowsTopAppBar(
        modifier = modifier,
        title = title,
        titleTextStyle = AppBarMediumFlexibleTokens.TitleFont.value,
        smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
        titleBottomPadding = MediumTitleBottomPadding,
        smallTitle = title,
        subtitle = subtitle ?: {},

Sources: [live-androidx-material3-material3-material3-appbar-lines-613-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 648–682)

        subtitleTextStyle = AppBarMediumFlexibleTokens.SubtitleFont.value,
        smallSubtitle = subtitle ?: {},
        smallSubtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
        titleHorizontalAlignment = titleHorizontalAlignment,
        navigationIcon = navigationIcon,
        actions = actions,
        collapsedHeight =
            if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                TopAppBarDefaults.MediumAppBarCollapsedHeight
            } else {
                collapsedHeight
            },
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                if (subtitle != null) {
                    TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight
                } else {
                    TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight
                }
            } else {
                expandedHeight
            },
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design large top app bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * ![Large top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/large-top-app-bar.png)
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-648-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 683–710)

 * This [LargeTopAppBar] has slots for a title, navigation icon, and actions. In its default
 * expanded state, the title is displayed in a second row under the navigation and actions.
 *
 * A large top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and expand as
 * content is scrolled looks like:
 *
 * @sample androidx.compose.material3.samples.ExitUntilCollapsedLargeTopAppBar
 * @param title the title to be displayed in the top app bar. This title will be used in the app
 *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
 *   smaller sized [TextStyle]
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
 *   value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.LargeAppBarCollapsedHeight].
 * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
 *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
 *   will be allowed to expand. The expanded height is expected to be greater or equal to the
 *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
 *   this value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.LargeAppBarExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be

Sources: [live-androidx-material3-material3-material3-appbar-lines-683-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 71–105)

import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshots.Snapshot
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.takeOrElse
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.pointer.pointerInput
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
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.node.LayoutModifierNode
import androidx.compose.ui.node.ModifierNodeElement

Sources: [live-androidx-material3-material3-material3-appbar-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 711–745)

 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @throws IllegalArgumentException if the provided [expandedHeight] is smaller to the
 *   [collapsedHeight]
 */
@Composable
public fun LargeTopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    collapsedHeight: Dp = TopAppBarDefaults.LargeAppBarCollapsedHeight,
    expandedHeight: Dp = TopAppBarDefaults.LargeAppBarExpandedHeight,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
): Unit =
    TwoRowsTopAppBar(
        title = title,
        titleTextStyle = AppBarLargeTokens.TitleFont.value,
        smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
        titleBottomPadding = LargeTitleBottomPadding,
        smallTitle = title,
        modifier = modifier,
        subtitle = null,
        subtitleTextStyle = TextStyle.Default,
        smallSubtitle = null,
        smallSubtitleTextStyle = TextStyle.Default,
        titleHorizontalAlignment = Alignment.Start,
        navigationIcon = navigationIcon,
        actions = actions,
        collapsedHeight =
            if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                TopAppBarDefaults.LargeAppBarCollapsedHeight

Sources: [live-androidx-material3-material3-material3-appbar-lines-711-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 746–780)

            } else {
                collapsedHeight
            },
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                TopAppBarDefaults.LargeAppBarExpandedHeight
            } else {
                expandedHeight
            },
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * [Material Design large flexible top app
 * bar](https://m3.material.io/components/top-app-bar/overview)
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * ![Large top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/large-top-app-bar.png)
 *
 * (Note: The image above shows the standard [LargeTopAppBar] layout, which is visually identical to
 * this bar when no subtitle is provided.)
 *
 * This `LargeFlexibleTopAppBar` has slots for a title, subtitle, navigation icon, and actions. In
 * its default expanded state, the title and subtitle are displayed in a second row under the
 * navigation and actions.
 *
 * A large flexible top app bar that uses an [ExitUntilCollapsedScrollBehavior] to collapse and
 * expand as content is scrolled looks like:
 *
 * @sample androidx.compose.material3.samples.ExitUntilCollapsedLargeFlexibleTopAppBar
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-746-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 781–807)

 * A large flexible top app bar with a centered title and subtitle looks like:
 *
 * @sample androidx.compose.material3.samples.LargeFlexibleTopAppBarWithSubtitleAndCenterAligned
 * @param title the title to be displayed in the top app bar. This title will be used in the app
 *   bar's expanded and collapsed states, although in its collapsed state it will be composed with a
 *   smaller sized [TextStyle]
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param subtitle an optional subtitle to be displayed in the top app bar. This subtitle will be
 *   used in the app bar's expanded and collapsed states.
 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
 * @param collapsedHeight this app bar height when collapsed by a provided [scrollBehavior]. This
 *   value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.LargeAppBarCollapsedHeight].
 * @param expandedHeight this app bar's maximum height. When a specified [scrollBehavior] causes the
 *   app bar to collapse or expand, this value will represent the maximum height that the app-bar
 *   will be allowed to expand. The expanded height is expected to be greater or equal to the
 *   [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise. Also,
 *   this value must be specified and finite, otherwise it will be ignored and replaced with
 *   [TopAppBarDefaults.LargeFlexibleAppBarWithSubtitleExpandedHeight] or
 *   [TopAppBarDefaults.LargeFlexibleAppBarWithoutSubtitleExpandedHeight].
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].

Sources: [live-androidx-material3-material3-material3-appbar-lines-781-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 808–842)

 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @throws IllegalArgumentException if the provided [expandedHeight] is smaller to the
 *   [collapsedHeight]
 *
 * @material3expressive
 */
@Composable
public fun LargeFlexibleTopAppBar(
    title: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    subtitle: (@Composable () -> Unit)? = null,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
    collapsedHeight: Dp = TopAppBarDefaults.LargeAppBarCollapsedHeight,
    expandedHeight: Dp =
        if (subtitle != null) {
            TopAppBarDefaults.LargeFlexibleAppBarWithSubtitleExpandedHeight
        } else {
            TopAppBarDefaults.LargeFlexibleAppBarWithoutSubtitleExpandedHeight
        },
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
): Unit =
    TwoRowsTopAppBar(
        title = title,
        titleTextStyle = AppBarLargeFlexibleTokens.TitleFont.value,
        smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
        titleBottomPadding = LargeTitleBottomPadding,
        smallTitle = title,
        modifier = modifier,

Sources: [live-androidx-material3-material3-material3-appbar-lines-808-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 843–877)

        subtitle = subtitle ?: {},
        subtitleTextStyle = AppBarLargeFlexibleTokens.SubtitleFont.value,
        smallSubtitle = subtitle ?: {},
        smallSubtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
        titleHorizontalAlignment = titleHorizontalAlignment,
        navigationIcon = navigationIcon,
        actions = actions,
        collapsedHeight =
            if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                TopAppBarDefaults.LargeAppBarCollapsedHeight
            } else {
                collapsedHeight
            },
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                if (subtitle != null) {
                    TopAppBarDefaults.LargeFlexibleAppBarWithSubtitleExpandedHeight
                } else {
                    TopAppBarDefaults.LargeFlexibleAppBarWithoutSubtitleExpandedHeight
                }
            } else {
                expandedHeight
            },
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )

/**
 * A basic two-rows Material Design top app bar.
 *
 * Top app bars display information and actions at the top of a screen.
 *
 * ![Two rows top app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/medium-top-app-bar.png)

Sources: [live-androidx-material3-material3-material3-appbar-lines-843-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 878–907)

 *
 * (Note: The image above shows the standard [MediumTopAppBar] layout, which is visually identical
 * to this bar when no subtitle is provided.)
 *
 * This two-rows top app bar has slots for titles and subtitles, navigation icon, and actions. In
 * its default expanded state, the expanded title and subtitle are displayed in a second row under
 * the navigation and actions.
 *
 * By default, the two-rows top app bar will apply the [MediumFlexibleTopAppBar] text styles to the
 * expanded and collapsed titles and subtitles. You may override that by applying your own style to
 * the content you provide in the [title] and [subtitle] slots.
 *
 * A two-rows top app bar that uses a [scrollBehavior] to customize its nested scrolling behavior
 * when working in conjunction with scrolling content looks like:
 *
 * @sample androidx.compose.material3.samples.CustomTwoRowsTopAppBar
 * @param title a lambda for providing a title to be displayed in the top app bar in collapsed and
 *   expanded states. By default, the [MediumFlexibleTopAppBar] title [TextStyle]s are applied to
 *   the Composition (a medium-flexible-app-bar style when `expanded` is `true`, and a small-app-bar
 *   style when `expanded` is `false`), and you may override them on the provided component or by
 *   wrapping it with a composition local. Note that unlike the large or medium top app bars, the
 *   `TwoRowsTopAppBar` does not append bottom padding to the expanded title Composable by default.
 *   Padding should be applied directly to the provided expanded title, or to the [subtitle] that
 *   appears below it.
 * @param modifier the [Modifier] to be applied to this top app bar
 * @param subtitle a lambda for providing an optional subtitle to be displayed in the top app bar in
 *   collapsed and expanded states. By default, the [MediumFlexibleTopAppBar] subtitle [TextStyle]s
 *   are applied to the Composition (a medium-flexible-app-bar style when `expanded` is `true`, and
 *   a small-app-bar style when `expanded` is `false`), and you may override them on the provided
 *   component or by wrapping it with a composition local.

Sources: [live-androidx-material3-material3-material3-appbar-lines-878-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 908–932)

 * @param navigationIcon the navigation icon displayed at the start of the top app bar. This should
 *   typically be an [IconButton] or [IconToggleButton].
 * @param actions the actions displayed at the end of the top app bar. This should typically be
 *   [IconButton]s. The default layout here is a [Row], so icons inside will be placed horizontally.
 * @param titleHorizontalAlignment the horizontal alignment of the title and subtitle
 * @param collapsedHeight the app bar's height in its collapsed state. Note that this value might be
 *   adjusted to support displaying larger fonts. In case the provided value is [Dp.Unspecified] or
 *   [Dp.Infinity], the height will default to [TopAppBarDefaults.MediumAppBarCollapsedHeight].
 * @param expandedHeight this app bar's height in its expanded state. When a specified
 *   [scrollBehavior] causes the app bar to collapse or expand, this value will represent the total
 *   height that the app-bar will expand to. The expanded height is expected to be greater or equal
 *   to the [collapsedHeight], and the function will throw an [IllegalArgumentException] otherwise.
 *   Note that this value might be adjusted to support displaying larger fonts. In case the provided
 *   value is [Dp.Unspecified] or [Dp.Infinity], the height will default to
 *   [TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight] when a [subtitle] is
 *   provided, or to [TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight] when it's
 *   not.
 * @param windowInsets a window insets that app bar will respect.
 * @param colors [TopAppBarColors] that will be used to resolve the colors used for this top app bar
 *   in different states. See [TopAppBarDefaults.topAppBarColors].
 * @param scrollBehavior a [TopAppBarScrollBehavior] which holds various offset values that will be
 *   applied by this top app bar to set up its height and colors. A scroll behavior is designed to
 *   work in conjunction with a scrolled content to change the top app bar appearance as the content
 *   scrolls. See [TopAppBarScrollBehavior.nestedScrollConnection].
 * @throws IllegalArgumentException if the provided [expandedHeight] is smaller to the

Sources: [live-androidx-material3-material3-material3-appbar-lines-908-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 933–967)

 *   [collapsedHeight]
 *
 * @material3expressive
 */
@Composable
public fun TwoRowsTopAppBar(
    title: @Composable (expanded: Boolean) -> Unit,
    modifier: Modifier = Modifier,
    subtitle: (@Composable (expanded: Boolean) -> Unit)? = null,
    navigationIcon: @Composable () -> Unit = {},
    actions: @Composable RowScope.() -> Unit = {},
    titleHorizontalAlignment: Alignment.Horizontal = Alignment.Start,
    collapsedHeight: Dp = Dp.Unspecified,
    expandedHeight: Dp = Dp.Unspecified,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
    colors: TopAppBarColors = TopAppBarDefaults.topAppBarColors(),
    scrollBehavior: TopAppBarScrollBehavior? = null,
) {
    TwoRowsTopAppBar(
        title = { title(true) },
        titleTextStyle = AppBarMediumFlexibleTokens.TitleFont.value,
        smallTitleTextStyle = AppBarSmallTokens.TitleFont.value,
        titleBottomPadding = 0.dp,
        smallTitle = { title(false) },
        modifier = modifier,
        subtitle = { subtitle?.invoke(true) },
        subtitleTextStyle = AppBarMediumFlexibleTokens.SubtitleFont.value,
        smallSubtitle = { subtitle?.invoke(false) },
        smallSubtitleTextStyle = AppBarSmallTokens.SubtitleFont.value,
        titleHorizontalAlignment = titleHorizontalAlignment,
        navigationIcon = navigationIcon,
        actions = actions,
        collapsedHeight =
            if (collapsedHeight == Dp.Unspecified || collapsedHeight == Dp.Infinity) {
                // Default to the medium app-bar collapsed height

Sources: [live-androidx-material3-material3-material3-appbar-lines-933-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)

## androidx.compose.material3 AppBar.kt source (lines 968–1002)

                TopAppBarDefaults.MediumAppBarCollapsedHeight
            } else {
                collapsedHeight
            },
        expandedHeight =
            if (expandedHeight == Dp.Unspecified || expandedHeight == Dp.Infinity) {
                // Default to the medium app-bar expanded height
                if (subtitle != null) {
                    TopAppBarDefaults.MediumFlexibleAppBarWithSubtitleExpandedHeight
                } else {
                    TopAppBarDefaults.MediumFlexibleAppBarWithoutSubtitleExpandedHeight
                }
            } else {
                expandedHeight
            },
        windowInsets = windowInsets,
        colors = colors,
        scrollBehavior = scrollBehavior,
    )
}

/**
 * [Material Design bottom app bar](https://m3.material.io/components/bottom-app-bar/overview)
 *
 * A bottom app bar displays navigation and key actions at the bottom of small screens.
 *
 * ![Bottom app bar
 * image](https://developer.android.com/images/reference/androidx/compose/material3/bottom-app-bar.png)
 *
 * @sample androidx.compose.material3.samples.SimpleBottomAppBar
 *
 * It can optionally display a [FloatingActionButton] embedded at the end of the BottomAppBar.
 *
 * @sample androidx.compose.material3.samples.BottomAppBarWithFAB
 *

Sources: [live-androidx-material3-material3-material3-appbar-lines-968-source](https://android.googlesource.com/platform/frameworks/support/+/48e6a78a172214bea84c1f036e4194a84e8c8c1f/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/AppBar.kt)
