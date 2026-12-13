---
type: reference
title: androidx.compose.material Scaffold.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-material-material-material-scaffold-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 1
    endLine: 35
    sha256: 525061a65fe1579ecf6bc85e565a33d4465b79fa21217f52dfdb68a37c493676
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

      import androidx.compose.foundation.layout.ColumnScope
      import androidx.compose.foundation.layout.PaddingValues
      import androidx.compose.foundation.layout.WindowInsets
      import androidx.compose.foundation.layout.asPaddingValues
      import androidx.compose.foundation.layout.calculateEndPadding
      import androidx.compose.foundation.layout.calculateStartPadding
      import androidx.compose.foundation.layout.consumeWindowInsets
      import androidx.compose.foundation.layout.exclude
      import androidx.compose.foundation.layout.onConsumedWindowInsetsChanged
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.CompositionLocalProvider
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.Stable
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.mutableStateOf
  - id: live-androidx-material-material-material-scaffold-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 106
    endLine: 140
    sha256: bf572b204d01b8cd14b8fc19e97dca4959ffaf465d553b5bbb7887bdbda79e17
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }

          override fun toString(): String {
              return when (this) {
                  Start -> "FabPosition.Start"
                  Center -> "FabPosition.Center"
                  else -> "FabPosition.End"
              }
          }
      }

      /**
       * [Material Design layout](https://material.io/design/layout/understanding-layout.html)
       *
       * Scaffold implements the basic Material Design visual layout structure.
       *
       * This component provides API to put together several Material components to construct your screen,
       * by ensuring proper layout strategy for them and collecting necessary data so these components
       * will work together correctly.
       *
       * For similar components that implement different layout structures, see [BackdropScaffold], which
       * uses a backdrop as the centerpiece of the screen, and [BottomSheetScaffold], which uses a
       * persistent bottom sheet as the centerpiece of the screen.
       *
       * This particular overload provides ability to specify [WindowInsets]. Recommended value can be
       * found in [ScaffoldDefaults.contentWindowInsets].
       *
       * Simple example of a Scaffold with [TopAppBar], [FloatingActionButton] and drawer:
       *
       * @sample androidx.compose.material.samples.SimpleScaffoldWithTopBar
       *
       * More fancy usage with [BottomAppBar] with cutout and docked [FloatingActionButton], which
       * animates its shape when clicked:
       *
       * @sample androidx.compose.material.samples.ScaffoldWithBottomBarAndCutout
  - id: live-androidx-material-material-material-scaffold-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 141
    endLine: 171
    sha256: 7f78c3346b4a41b1718969ecd97c9334920b6dbd4352de6f5f07147d1f67508d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
       * [ScaffoldState.snackbarHostState] when created.
       *
       * @sample androidx.compose.material.samples.ScaffoldWithSimpleSnackbar
       * @param contentWindowInsets window insets to be passed to [content] slot via [PaddingValues]
       *   params. Scaffold will take the insets into account from the top/bottom only if the [topBar]/
       *   [bottomBar] are not present, as the scaffold expect [topBar]/[bottomBar] to handle insets
       *   instead. Any insets consumed by other insets padding modifiers or [consumeWindowInsets] on a
       *   parent layout will be excluded from [contentWindowInsets].
       * @param modifier optional Modifier for the root of the [Scaffold]
       * @param scaffoldState state of this scaffold widget. It contains the state of the screen, e.g.
       *   variables to provide manual control over the drawer behavior, sizes of components, etc
       * @param topBar top app bar of the screen. Consider using [TopAppBar].
       * @param bottomBar bottom bar of the screen. Consider using [BottomAppBar].
       * @param snackbarHost component to host [Snackbar]s that are pushed to be shown via
       *   [SnackbarHostState.showSnackbar]. Usually it's a [SnackbarHost]
       * @param floatingActionButton Main action button of your screen. Consider using
       *   [FloatingActionButton] for this slot.
       * @param floatingActionButtonPosition position of the FAB on the screen. See [FabPosition] for
       *   possible options available.
       * @param isFloatingActionButtonDocked whether [floatingActionButton] should overlap with
       *   [bottomBar] for half a height, if [bottomBar] exists. Ignored if there's no [bottomBar] or no
       *   [floatingActionButton].
       * @param drawerContent content of the Drawer sheet that can be pulled from the left side (right for
       *   RTL).
       * @param drawerGesturesEnabled whether or not drawer (if set) can be interacted with via gestures
       * @param drawerShape shape of the drawer sheet (if set)
       * @param drawerElevation drawer sheet elevation. This controls the size of the shadow below the
       *   drawer sheet (if set)
       * @param drawerBackgroundColor background color to be used for the drawer sheet
  - id: live-androidx-material-material-material-scaffold-lines-172-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 172
    endLine: 206
    sha256: c1df244e161655ce98bf17463789941172bef3cbf7467702c2b6464efbf21036
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param drawerContentColor color of the content to use inside the drawer sheet. Defaults to either
       *   the matching content color for [drawerBackgroundColor], or, if it is not a color from the
       *   theme, this will keep the same value set above this Surface.
       * @param drawerScrimColor color of the scrim that obscures content when the drawer is open
       * @param backgroundColor background of the scaffold body
       * @param contentColor color of the content in scaffold body. Defaults to either the matching
       *   content color for [backgroundColor], or, if it is not a color from the theme, this will keep
       *   the same value set above this Surface.
       * @param content content of your screen. The lambda receives an [PaddingValues] that should be
       *   applied to the content root via [androidx.compose.foundation.layout.padding] and
       *   [androidx.compose.foundation.layout.consumeWindowInsets] to properly offset top and bottom
       *   bars. If using [androidx.compose.foundation.verticalScroll], apply this modifier to the child
       *   of the scroll, and not on the scroll itself.
       */
      @Composable
      public fun Scaffold(
          contentWindowInsets: WindowInsets,
          modifier: Modifier = Modifier,
          scaffoldState: ScaffoldState = rememberScaffoldState(),
          topBar: @Composable () -> Unit = {},
          bottomBar: @Composable () -> Unit = {},
          snackbarHost: @Composable (SnackbarHostState) -> Unit = { SnackbarHost(it) },
          floatingActionButton: @Composable () -> Unit = {},
          floatingActionButtonPosition: FabPosition = FabPosition.End,
          isFloatingActionButtonDocked: Boolean = false,
          drawerContent: @Composable (ColumnScope.() -> Unit)? = null,
          drawerGesturesEnabled: Boolean = true,
          drawerShape: Shape = MaterialTheme.shapes.large,
          drawerElevation: Dp = DrawerDefaults.Elevation,
          drawerBackgroundColor: Color = MaterialTheme.colors.surface,
          drawerContentColor: Color = contentColorFor(drawerBackgroundColor),
          drawerScrimColor: Color = DrawerDefaults.scrimColor,
          backgroundColor: Color = MaterialTheme.colors.background,
          contentColor: Color = contentColorFor(backgroundColor),
          content: @Composable (PaddingValues) -> Unit,
  - id: live-androidx-material-material-material-scaffold-lines-207-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 207
    endLine: 241
    sha256: 2cad23ac49bac8c609f6ae69ebd388e277d493da88ab9cc97778a3137ca6b0a4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      ) {
          val safeInsets = remember(contentWindowInsets) { MutableWindowInsets(contentWindowInsets) }
          val child =
              @Composable { childModifier: Modifier ->
                  Surface(
                      modifier =
                          childModifier.onConsumedWindowInsetsChanged { consumedWindowInsets ->
                              // Exclude currently consumed window insets from user provided
                              // contentWindowInsets
                              safeInsets.insets = contentWindowInsets.exclude(consumedWindowInsets)
                          },
                      color = backgroundColor,
                      contentColor = contentColor,
                  ) {
                      ScaffoldLayout(
                          isFabDocked = isFloatingActionButtonDocked,
                          fabPosition = floatingActionButtonPosition,
                          topBar = topBar,
                          content = content,
                          contentWindowInsets = safeInsets,
                          snackbar = { snackbarHost(scaffoldState.snackbarHostState) },
                          fab = floatingActionButton,
                          bottomBar = bottomBar,
                      )
                  }
              }

          if (drawerContent != null) {
              ModalDrawer(
                  modifier = modifier,
                  drawerState = scaffoldState.drawerState,
                  gesturesEnabled = drawerGesturesEnabled,
                  drawerContent = drawerContent,
                  drawerShape = drawerShape,
                  drawerElevation = drawerElevation,
  - id: live-androidx-material-material-material-scaffold-lines-242-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 242
    endLine: 276
    sha256: f93fb1ad7d5523c51fe66b913208e2058ac8fb7daef8ef5296e5568772f62084
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  drawerBackgroundColor = drawerBackgroundColor,
                  drawerContentColor = drawerContentColor,
                  scrimColor = drawerScrimColor,
                  content = { child(Modifier) },
              )
          } else {
              child(modifier)
          }
      }

      /**
       * [Material Design layout](https://material.io/design/layout/understanding-layout.html)
       *
       * Scaffold implements the basic Material Design visual layout structure.
       *
       * This component provides API to put together several Material components to construct your screen,
       * by ensuring proper layout strategy for them and collecting necessary data so these components
       * will work together correctly.
       *
       * For similar components that implement different layout structures, see [BackdropScaffold], which
       * uses a backdrop as the centerpiece of the screen, and [BottomSheetScaffold], which uses a
       * persistent bottom sheet as the centerpiece of the screen.
       *
       * Simple example of a Scaffold with [TopAppBar], [FloatingActionButton] and drawer:
       *
       * @sample androidx.compose.material.samples.SimpleScaffoldWithTopBar
       *
       * More fancy usage with [BottomAppBar] with cutout and docked [FloatingActionButton], which
       * animates its shape when clicked:
       *
       * @sample androidx.compose.material.samples.ScaffoldWithBottomBarAndCutout
       *
       * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
       * [ScaffoldState.snackbarHostState] when created
       *
  - id: live-androidx-material-material-material-scaffold-lines-277-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 277
    endLine: 305
    sha256: acc135afc66e0418ddc094354270b13c0c55899338ec5825d261147681f924c6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @sample androidx.compose.material.samples.ScaffoldWithSimpleSnackbar
       * @param modifier optional Modifier for the root of the [Scaffold]
       * @param scaffoldState state of this scaffold widget. It contains the state of the screen, e.g.
       *   variables to provide manual control over the drawer behavior, sizes of components, etc
       * @param topBar top app bar of the screen. Consider using [TopAppBar].
       * @param bottomBar bottom bar of the screen. Consider using [BottomAppBar].
       * @param snackbarHost component to host [Snackbar]s that are pushed to be shown via
       *   [SnackbarHostState.showSnackbar]. Usually it's a [SnackbarHost]
       * @param floatingActionButton Main action button of your screen. Consider using
       *   [FloatingActionButton] for this slot.
       * @param floatingActionButtonPosition position of the FAB on the screen. See [FabPosition] for
       *   possible options available.
       * @param isFloatingActionButtonDocked whether [floatingActionButton] should overlap with
       *   [bottomBar] for half a height, if [bottomBar] exists. Ignored if there's no [bottomBar] or no
       *   [floatingActionButton].
       * @param drawerContent content of the Drawer sheet that can be pulled from the left side (right for
       *   RTL).
       * @param drawerGesturesEnabled whether or not drawer (if set) can be interacted with via gestures
       * @param drawerShape shape of the drawer sheet (if set)
       * @param drawerElevation drawer sheet elevation. This controls the size of the shadow below the
       *   drawer sheet (if set)
       * @param drawerBackgroundColor background color to be used for the drawer sheet
       * @param drawerContentColor color of the content to use inside the drawer sheet. Defaults to either
       *   the matching content color for [drawerBackgroundColor], or, if it is not a color from the
       *   theme, this will keep the same value set above this Surface.
       * @param drawerScrimColor color of the scrim that obscures content when the drawer is open
       * @param backgroundColor background of the scaffold body
       * @param contentColor color of the content in scaffold body. Defaults to either the matching
       *   content color for [backgroundColor], or, if it is not a color from the theme, this will keep
  - id: live-androidx-material-material-material-scaffold-lines-306-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 306
    endLine: 340
    sha256: 52d50c26cf6b4679f69726abe8acd8e76fc682cda7432d6c2fc2889efa0511d1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   the same value set above this Surface.
       * @param content content of your screen. The lambda receives an [PaddingValues] that should be
       *   applied to the content root via [androidx.compose.foundation.layout.padding] and
       *   [androidx.compose.foundation.layout.consumeWindowInsets] to properly offset top and bottom
       *   bars. If using [androidx.compose.foundation.verticalScroll], apply this modifier to the child
       *   of the scroll, and not on the scroll itself.
       */
      @Composable
      public fun Scaffold(
          modifier: Modifier = Modifier,
          scaffoldState: ScaffoldState = rememberScaffoldState(),
          topBar: @Composable () -> Unit = {},
          bottomBar: @Composable () -> Unit = {},
          snackbarHost: @Composable (SnackbarHostState) -> Unit = { SnackbarHost(it) },
          floatingActionButton: @Composable () -> Unit = {},
          floatingActionButtonPosition: FabPosition = FabPosition.End,
          isFloatingActionButtonDocked: Boolean = false,
          drawerContent: @Composable (ColumnScope.() -> Unit)? = null,
          drawerGesturesEnabled: Boolean = true,
          drawerShape: Shape = MaterialTheme.shapes.large,
          drawerElevation: Dp = DrawerDefaults.Elevation,
          drawerBackgroundColor: Color = MaterialTheme.colors.surface,
          drawerContentColor: Color = contentColorFor(drawerBackgroundColor),
          drawerScrimColor: Color = DrawerDefaults.scrimColor,
          backgroundColor: Color = MaterialTheme.colors.background,
          contentColor: Color = contentColorFor(backgroundColor),
          content: @Composable (PaddingValues) -> Unit,
      ) {
          Scaffold(
              WindowInsets(0.dp),
              modifier,
              scaffoldState,
              topBar,
              bottomBar,
              snackbarHost,
  - id: live-androidx-material-material-material-scaffold-lines-341-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 341
    endLine: 375
    sha256: 4ef39edb245ac42d971f9bc7ce01da113c919457467255c98865e603e3d3284f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              floatingActionButton,
              floatingActionButtonPosition,
              isFloatingActionButtonDocked,
              drawerContent,
              drawerGesturesEnabled,
              drawerShape,
              drawerElevation,
              drawerBackgroundColor,
              drawerContentColor,
              drawerScrimColor,
              backgroundColor,
              contentColor,
              content,
          )
      }

      /** Object containing various default values for [Scaffold] component. */
      public object ScaffoldDefaults {
          /** Recommended insets to be used and consumed by the scaffold content slot */
          public val contentWindowInsets: WindowInsets
              @Composable get() = WindowInsets.systemBarsForVisualComponents
      }

      /**
       * Layout for a [Scaffold]'s content.
       *
       * @param isFabDocked whether the FAB (if present) is docked to the bottom bar or not
       * @param fabPosition [FabPosition] for the FAB (if present)
       * @param topBar the content to place at the top of the [Scaffold], typically a [TopAppBar]
       * @param content the main 'body' of the [Scaffold]
       * @param snackbar the [Snackbar] displayed on top of the [content]
       * @param fab the [FloatingActionButton] displayed on top of the [content], below the [snackbar] and
       *   above the [bottomBar]
       * @param bottomBar the content to place at the bottom of the [Scaffold], on top of the [content],
       *   typically a [BottomAppBar].
  - id: live-androidx-material-material-material-scaffold-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 36
    endLine: 70
    sha256: c55d50ab619e196277012f7d4a2ce6c3a1fd73da3278ef1d49f2c84dc9737f73
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.setValue
      import androidx.compose.runtime.staticCompositionLocalOf
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.UiComposable
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.Shape
      import androidx.compose.ui.layout.SubcomposeLayout
      import androidx.compose.ui.unit.Dp
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.unit.dp
      import androidx.compose.ui.unit.offset
      import androidx.compose.ui.util.fastForEach
      import androidx.compose.ui.util.fastMap
      import androidx.compose.ui.util.fastMaxBy
      import kotlin.jvm.JvmInline

      /**
       * State for [Scaffold] composable component.
       *
       * Contains basic screen state, e.g. Drawer configuration, as well as sizes of components after
       * layout has happened
       *
       * @param drawerState the drawer state
       * @param snackbarHostState instance of [SnackbarHostState] to be used to show [Snackbar]s inside of
       *   the [Scaffold]
       */
      @Stable
      public class ScaffoldState(
          public val drawerState: DrawerState,
          public val snackbarHostState: SnackbarHostState,
      )

      /**
       * Creates a [ScaffoldState] with the default animation clock and memoizes it.
  - id: live-androidx-material-material-material-scaffold-lines-376-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 376
    endLine: 410
    sha256: 2fdf813a2aefbbd5a3a6eeafaee57656c3b8ba940c5b8d1f41a90b0dece5382d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       */
      @Suppress("ComposableLambdaInMeasurePolicy")
      @Composable
      @UiComposable
      private fun ScaffoldLayout(
          isFabDocked: Boolean,
          fabPosition: FabPosition,
          topBar: @Composable @UiComposable () -> Unit,
          content: @Composable @UiComposable (PaddingValues) -> Unit,
          snackbar: @Composable @UiComposable () -> Unit,
          fab: @Composable @UiComposable () -> Unit,
          contentWindowInsets: WindowInsets,
          bottomBar: @Composable @UiComposable () -> Unit,
      ) {
          // Create the backing value for the content padding
          // These values will be updated during measurement, but before subcomposing the body content
          // Remembering and updating a single PaddingValues avoids needing to recompose when the values
          // change
          val contentPadding = remember {
              object : PaddingValues {
                  var paddingHolder by mutableStateOf(PaddingValues(0.dp))

                  override fun calculateLeftPadding(layoutDirection: LayoutDirection): Dp =
                      paddingHolder.calculateLeftPadding(layoutDirection)

                  override fun calculateTopPadding(): Dp = paddingHolder.calculateTopPadding()

                  override fun calculateRightPadding(layoutDirection: LayoutDirection): Dp =
                      paddingHolder.calculateRightPadding(layoutDirection)

                  override fun calculateBottomPadding(): Dp = paddingHolder.calculateBottomPadding()
              }
          }

          SubcomposeLayout { constraints ->
  - id: live-androidx-material-material-material-scaffold-lines-411-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 411
    endLine: 445
    sha256: 317b7c73c0a1abd2577510dd00fe6dc2b0209cca22b8429e2628938a0f04e915
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              val layoutWidth = constraints.maxWidth
              val layoutHeight = constraints.maxHeight

              val looseConstraints = constraints.copy(minWidth = 0, minHeight = 0)

              val topBarPlaceables =
                  subcompose(ScaffoldLayoutContent.TopBar, topBar).fastMap {
                      it.measure(looseConstraints)
                  }

              val topBarHeight = topBarPlaceables.fastMaxBy { it.height }?.height ?: 0

              val snackbarPlaceables =
                  subcompose(ScaffoldLayoutContent.Snackbar, snackbar).fastMap {
                      // respect only bottom and horizontal for snackbar and fab
                      val leftInset = contentWindowInsets.getLeft(this@SubcomposeLayout, layoutDirection)
                      val rightInset =
                          contentWindowInsets.getRight(this@SubcomposeLayout, layoutDirection)
                      val bottomInset = contentWindowInsets.getBottom(this@SubcomposeLayout)
                      // offset the snackbar constraints by the insets values
                      it.measure(looseConstraints.offset(-leftInset - rightInset, -bottomInset))
                  }

              val snackbarHeight = snackbarPlaceables.fastMaxBy { it.height }?.height ?: 0

              val fabPlaceables =
                  subcompose(ScaffoldLayoutContent.Fab, fab).fastMap { measurable ->
                      // respect only bottom and horizontal for snackbar and fab
                      val leftInset = contentWindowInsets.getLeft(this@SubcomposeLayout, layoutDirection)
                      val rightInset =
                          contentWindowInsets.getRight(this@SubcomposeLayout, layoutDirection)
                      val bottomInset = contentWindowInsets.getBottom(this@SubcomposeLayout)
                      measurable.measure(looseConstraints.offset(-leftInset - rightInset, -bottomInset))
                  }
  - id: live-androidx-material-material-material-scaffold-lines-446-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 446
    endLine: 480
    sha256: 7cbecab4d2b3ab2603ea1e475e2a98b2e1457fe8cc2913080f3af20fdffb9f3c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              val fabPlacement =
                  if (fabPlaceables.isNotEmpty()) {
                      val fabWidth = fabPlaceables.fastMaxBy { it.width }?.width ?: 0
                      val fabHeight = fabPlaceables.fastMaxBy { it.height }?.height ?: 0
                      // FAB distance from the left of the layout, taking into account LTR / RTL
                      if (fabWidth != 0 && fabHeight != 0) {
                          val fabLeftOffset =
                              when (fabPosition) {
                                  FabPosition.Start -> {
                                      if (layoutDirection == LayoutDirection.Ltr) {
                                          FabSpacing.roundToPx()
                                      } else {
                                          layoutWidth - FabSpacing.roundToPx() - fabWidth
                                      }
                                  }
                                  FabPosition.End -> {
                                      if (layoutDirection == LayoutDirection.Ltr) {
                                          layoutWidth - FabSpacing.roundToPx() - fabWidth
                                      } else {
                                          FabSpacing.roundToPx()
                                      }
                                  }
                                  else -> (layoutWidth - fabWidth) / 2
                              }

                          FabPlacement(
                              isDocked = isFabDocked,
                              left = fabLeftOffset,
                              width = fabWidth,
                              height = fabHeight,
                          )
                      } else {
                          null
                      }
                  } else {
  - id: live-androidx-material-material-material-scaffold-lines-481-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 481
    endLine: 515
    sha256: 738711a0281628d9e2a7257a99189a67fa7a199a09858da2cf39cd067d75112c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      null
                  }

              val bottomBarPlaceables =
                  subcompose(ScaffoldLayoutContent.BottomBar) {
                          CompositionLocalProvider(
                              LocalFabPlacement provides fabPlacement,
                              content = bottomBar,
                          )
                      }
                      .fastMap { it.measure(looseConstraints) }

              val bottomBarHeight = bottomBarPlaceables.fastMaxBy { it.height }?.height
              val fabOffsetFromBottom = fabPlacement?.let {
                  if (bottomBarHeight == null) {
                      it.height +
                          FabSpacing.roundToPx() +
                          contentWindowInsets.getBottom(this@SubcomposeLayout)
                  } else {
                      if (isFabDocked) {
                          // Total height is the bottom bar height + half the FAB height
                          bottomBarHeight + (it.height / 2)
                      } else {
                          // Total height is the bottom bar height + the FAB height + the padding
                          // between the FAB and bottom bar
                          bottomBarHeight + it.height + FabSpacing.roundToPx()
                      }
                  }
              }

              val snackbarOffsetFromBottom =
                  if (snackbarHeight != 0) {
                      snackbarHeight +
                          (fabOffsetFromBottom
                              ?: bottomBarHeight
  - id: live-androidx-material-material-material-scaffold-lines-516-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 516
    endLine: 550
    sha256: b5d849380dcb073c5178eb78b136e063edb2fe892a3efb05adabfee053c49add
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              ?: contentWindowInsets.getBottom(this@SubcomposeLayout))
                  } else {
                      0
                  }

              // Update the backing state for the content padding before subcomposing the body
              val insets = contentWindowInsets.asPaddingValues(this)
              contentPadding.paddingHolder =
                  PaddingValues(
                      top =
                          if (topBarPlaceables.isEmpty()) {
                              insets.calculateTopPadding()
                          } else {
                              0.dp
                          },
                      bottom =
                          if (bottomBarPlaceables.isEmpty() || bottomBarHeight == null) {
                              insets.calculateBottomPadding()
                          } else {
                              bottomBarHeight.toDp()
                          },
                      start = insets.calculateStartPadding(layoutDirection),
                      end = insets.calculateEndPadding(layoutDirection),
                  )

              val bodyContentHeight = layoutHeight - topBarHeight

              val bodyContentPlaceables =
                  subcompose(ScaffoldLayoutContent.MainContent) { content(contentPadding) }
                      .fastMap { it.measure(looseConstraints.copy(maxHeight = bodyContentHeight)) }

              layout(layoutWidth, layoutHeight) {
                  // Placing to control drawing order to match default elevation of each placeable

                  bodyContentPlaceables.fastForEach { it.place(0, topBarHeight) }
  - id: live-androidx-material-material-material-scaffold-lines-551-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 551
    endLine: 585
    sha256: e6df238ace8557ba74bf1c0b8c060dbb0f423ff100d6d2642d4bf0909b31e0a0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  topBarPlaceables.fastForEach { it.place(0, 0) }
                  snackbarPlaceables.fastForEach { it.place(0, layoutHeight - snackbarOffsetFromBottom) }
                  // The bottom bar is always at the bottom of the layout
                  bottomBarPlaceables.fastForEach { it.place(0, layoutHeight - (bottomBarHeight ?: 0)) }
                  // Explicitly not using placeRelative here as `leftOffset` already accounts for RTL
                  fabPlaceables.fastForEach {
                      it.place(fabPlacement?.left ?: 0, layoutHeight - (fabOffsetFromBottom ?: 0))
                  }
              }
          }
      }

      /**
       * Placement information for a [FloatingActionButton] inside a [Scaffold].
       *
       * @property isDocked whether the FAB should be docked with the bottom bar
       * @property left the FAB's offset from the left edge of the bottom bar, already adjusted for RTL
       *   support
       * @property width the width of the FAB
       * @property height the height of the FAB
       */
      @Immutable
      internal class FabPlacement(val isDocked: Boolean, val left: Int, val width: Int, val height: Int)

      /**
       * CompositionLocal containing a [FabPlacement] that is read by [BottomAppBar] to calculate notch
       * location.
       */
      internal val LocalFabPlacement = staticCompositionLocalOf<FabPlacement?> { null }

      // FAB spacing above the bottom bar / bottom of the Scaffold
      private val FabSpacing
          get() = 16.dp

      private enum class ScaffoldLayoutContent {
  - id: live-androidx-material-material-material-scaffold-lines-586-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 586
    endLine: 592
    sha256: d978eb1e7fe137d96fb599cb975a84ec0a1081df54a5de86f7675b033ca91402
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          TopBar,
          MainContent,
          Snackbar,
          Fab,
          BottomBar,
      }
  - id: live-androidx-material-material-material-scaffold-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 99ddcf3cc7570a0ebb8c6597747d6bd177e40b86
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 71
    endLine: 105
    sha256: 2cf661a2ed624c72d44c08b922295f2c9c212252a60fde2760de9c5a0587e6d3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * @param drawerState the drawer state
       * @param snackbarHostState instance of [SnackbarHostState] to be used to show [Snackbar]s inside of
       *   the [Scaffold]
       */
      @Composable
      public fun rememberScaffoldState(
          drawerState: DrawerState = rememberDrawerState(DrawerValue.Closed),
          snackbarHostState: SnackbarHostState = remember { SnackbarHostState() },
      ): ScaffoldState = remember { ScaffoldState(drawerState, snackbarHostState) }

      /** The possible positions for a [FloatingActionButton] attached to a [Scaffold]. */
      @JvmInline
      public value class FabPosition internal constructor(@Suppress("unused") private val value: Int) {
          public companion object {
              /**
               * Position FAB at the bottom of the screen at the start, above the [BottomAppBar] (if it
               * exists)
               */
              public val Start: FabPosition
                  get() = FabPosition(0)

              /**
               * Position FAB at the bottom of the screen in the center, above the [BottomAppBar] (if it
               * exists)
               */
              public val Center: FabPosition
                  get() = FabPosition(1)

              /**
               * Position FAB at the bottom of the screen at the end, above the [BottomAppBar] (if it
               * exists)
               */
              public val End: FabPosition
                  get() = FabPosition(2)
compose:
  id: live-androidx-material-material-material-scaffold
  artifact: androidx.compose.material:material
  fqn: androidx.compose.material
  sections:
    - id: live-androidx-material-material-material-scaffold-lines-1
      title: androidx.compose.material Scaffold.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-1-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-106
      title: androidx.compose.material Scaffold.kt source (lines 106–140)
      aliases:
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
        - androidx.compose.material.ScaffoldDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-106-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-141
      title: androidx.compose.material Scaffold.kt source (lines 141–171)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-141-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-172
      title: androidx.compose.material Scaffold.kt source (lines 172–206)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.rememberScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-172-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-207
      title: androidx.compose.material Scaffold.kt source (lines 207–241)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-207-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-242
      title: androidx.compose.material Scaffold.kt source (lines 242–276)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-242-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-277
      title: androidx.compose.material Scaffold.kt source (lines 277–305)
      aliases:
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-277-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-306
      title: androidx.compose.material Scaffold.kt source (lines 306–340)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.rememberScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-306-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-341
      title: androidx.compose.material Scaffold.kt source (lines 341–375)
      aliases:
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
        - androidx.compose.material.ScaffoldDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-341-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-36
      title: androidx.compose.material Scaffold.kt source (lines 36–70)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-36-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-376
      title: androidx.compose.material Scaffold.kt source (lines 376–410)
      aliases:
        - androidx.compose.material.FabPosition
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-376-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-411
      title: androidx.compose.material Scaffold.kt source (lines 411–445)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-411-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-446
      title: androidx.compose.material Scaffold.kt source (lines 446–480)
      aliases:
        - androidx.compose.material.FabPosition
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-446-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-481
      title: androidx.compose.material Scaffold.kt source (lines 481–515)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-481-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-516
      title: androidx.compose.material Scaffold.kt source (lines 516–550)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-516-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-551
      title: androidx.compose.material Scaffold.kt source (lines 551–585)
      aliases:
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-551-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-586
      title: androidx.compose.material Scaffold.kt source (lines 586–592)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-586-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-71
      title: androidx.compose.material Scaffold.kt source (lines 71–105)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.rememberScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-71-source
      relatedIds: []
---

# androidx.compose.material Scaffold.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt

## androidx.compose.material Scaffold.kt source (lines 1–35)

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

import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.calculateEndPadding
import androidx.compose.foundation.layout.calculateStartPadding
import androidx.compose.foundation.layout.consumeWindowInsets
import androidx.compose.foundation.layout.exclude
import androidx.compose.foundation.layout.onConsumedWindowInsetsChanged
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf

Sources: [live-androidx-material-material-material-scaffold-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 106–140)

    }

    override fun toString(): String {
        return when (this) {
            Start -> "FabPosition.Start"
            Center -> "FabPosition.Center"
            else -> "FabPosition.End"
        }
    }
}

/**
 * [Material Design layout](https://material.io/design/layout/understanding-layout.html)
 *
 * Scaffold implements the basic Material Design visual layout structure.
 *
 * This component provides API to put together several Material components to construct your screen,
 * by ensuring proper layout strategy for them and collecting necessary data so these components
 * will work together correctly.
 *
 * For similar components that implement different layout structures, see [BackdropScaffold], which
 * uses a backdrop as the centerpiece of the screen, and [BottomSheetScaffold], which uses a
 * persistent bottom sheet as the centerpiece of the screen.
 *
 * This particular overload provides ability to specify [WindowInsets]. Recommended value can be
 * found in [ScaffoldDefaults.contentWindowInsets].
 *
 * Simple example of a Scaffold with [TopAppBar], [FloatingActionButton] and drawer:
 *
 * @sample androidx.compose.material.samples.SimpleScaffoldWithTopBar
 *
 * More fancy usage with [BottomAppBar] with cutout and docked [FloatingActionButton], which
 * animates its shape when clicked:
 *
 * @sample androidx.compose.material.samples.ScaffoldWithBottomBarAndCutout

Sources: [live-androidx-material-material-material-scaffold-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 141–171)

 *
 * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
 * [ScaffoldState.snackbarHostState] when created.
 *
 * @sample androidx.compose.material.samples.ScaffoldWithSimpleSnackbar
 * @param contentWindowInsets window insets to be passed to [content] slot via [PaddingValues]
 *   params. Scaffold will take the insets into account from the top/bottom only if the [topBar]/
 *   [bottomBar] are not present, as the scaffold expect [topBar]/[bottomBar] to handle insets
 *   instead. Any insets consumed by other insets padding modifiers or [consumeWindowInsets] on a
 *   parent layout will be excluded from [contentWindowInsets].
 * @param modifier optional Modifier for the root of the [Scaffold]
 * @param scaffoldState state of this scaffold widget. It contains the state of the screen, e.g.
 *   variables to provide manual control over the drawer behavior, sizes of components, etc
 * @param topBar top app bar of the screen. Consider using [TopAppBar].
 * @param bottomBar bottom bar of the screen. Consider using [BottomAppBar].
 * @param snackbarHost component to host [Snackbar]s that are pushed to be shown via
 *   [SnackbarHostState.showSnackbar]. Usually it's a [SnackbarHost]
 * @param floatingActionButton Main action button of your screen. Consider using
 *   [FloatingActionButton] for this slot.
 * @param floatingActionButtonPosition position of the FAB on the screen. See [FabPosition] for
 *   possible options available.
 * @param isFloatingActionButtonDocked whether [floatingActionButton] should overlap with
 *   [bottomBar] for half a height, if [bottomBar] exists. Ignored if there's no [bottomBar] or no
 *   [floatingActionButton].
 * @param drawerContent content of the Drawer sheet that can be pulled from the left side (right for
 *   RTL).
 * @param drawerGesturesEnabled whether or not drawer (if set) can be interacted with via gestures
 * @param drawerShape shape of the drawer sheet (if set)
 * @param drawerElevation drawer sheet elevation. This controls the size of the shadow below the
 *   drawer sheet (if set)
 * @param drawerBackgroundColor background color to be used for the drawer sheet

Sources: [live-androidx-material-material-material-scaffold-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 172–206)

 * @param drawerContentColor color of the content to use inside the drawer sheet. Defaults to either
 *   the matching content color for [drawerBackgroundColor], or, if it is not a color from the
 *   theme, this will keep the same value set above this Surface.
 * @param drawerScrimColor color of the scrim that obscures content when the drawer is open
 * @param backgroundColor background of the scaffold body
 * @param contentColor color of the content in scaffold body. Defaults to either the matching
 *   content color for [backgroundColor], or, if it is not a color from the theme, this will keep
 *   the same value set above this Surface.
 * @param content content of your screen. The lambda receives an [PaddingValues] that should be
 *   applied to the content root via [androidx.compose.foundation.layout.padding] and
 *   [androidx.compose.foundation.layout.consumeWindowInsets] to properly offset top and bottom
 *   bars. If using [androidx.compose.foundation.verticalScroll], apply this modifier to the child
 *   of the scroll, and not on the scroll itself.
 */
@Composable
public fun Scaffold(
    contentWindowInsets: WindowInsets,
    modifier: Modifier = Modifier,
    scaffoldState: ScaffoldState = rememberScaffoldState(),
    topBar: @Composable () -> Unit = {},
    bottomBar: @Composable () -> Unit = {},
    snackbarHost: @Composable (SnackbarHostState) -> Unit = { SnackbarHost(it) },
    floatingActionButton: @Composable () -> Unit = {},
    floatingActionButtonPosition: FabPosition = FabPosition.End,
    isFloatingActionButtonDocked: Boolean = false,
    drawerContent: @Composable (ColumnScope.() -> Unit)? = null,
    drawerGesturesEnabled: Boolean = true,
    drawerShape: Shape = MaterialTheme.shapes.large,
    drawerElevation: Dp = DrawerDefaults.Elevation,
    drawerBackgroundColor: Color = MaterialTheme.colors.surface,
    drawerContentColor: Color = contentColorFor(drawerBackgroundColor),
    drawerScrimColor: Color = DrawerDefaults.scrimColor,
    backgroundColor: Color = MaterialTheme.colors.background,
    contentColor: Color = contentColorFor(backgroundColor),
    content: @Composable (PaddingValues) -> Unit,

Sources: [live-androidx-material-material-material-scaffold-lines-172-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 207–241)

) {
    val safeInsets = remember(contentWindowInsets) { MutableWindowInsets(contentWindowInsets) }
    val child =
        @Composable { childModifier: Modifier ->
            Surface(
                modifier =
                    childModifier.onConsumedWindowInsetsChanged { consumedWindowInsets ->
                        // Exclude currently consumed window insets from user provided
                        // contentWindowInsets
                        safeInsets.insets = contentWindowInsets.exclude(consumedWindowInsets)
                    },
                color = backgroundColor,
                contentColor = contentColor,
            ) {
                ScaffoldLayout(
                    isFabDocked = isFloatingActionButtonDocked,
                    fabPosition = floatingActionButtonPosition,
                    topBar = topBar,
                    content = content,
                    contentWindowInsets = safeInsets,
                    snackbar = { snackbarHost(scaffoldState.snackbarHostState) },
                    fab = floatingActionButton,
                    bottomBar = bottomBar,
                )
            }
        }

    if (drawerContent != null) {
        ModalDrawer(
            modifier = modifier,
            drawerState = scaffoldState.drawerState,
            gesturesEnabled = drawerGesturesEnabled,
            drawerContent = drawerContent,
            drawerShape = drawerShape,
            drawerElevation = drawerElevation,

Sources: [live-androidx-material-material-material-scaffold-lines-207-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 242–276)

            drawerBackgroundColor = drawerBackgroundColor,
            drawerContentColor = drawerContentColor,
            scrimColor = drawerScrimColor,
            content = { child(Modifier) },
        )
    } else {
        child(modifier)
    }
}

/**
 * [Material Design layout](https://material.io/design/layout/understanding-layout.html)
 *
 * Scaffold implements the basic Material Design visual layout structure.
 *
 * This component provides API to put together several Material components to construct your screen,
 * by ensuring proper layout strategy for them and collecting necessary data so these components
 * will work together correctly.
 *
 * For similar components that implement different layout structures, see [BackdropScaffold], which
 * uses a backdrop as the centerpiece of the screen, and [BottomSheetScaffold], which uses a
 * persistent bottom sheet as the centerpiece of the screen.
 *
 * Simple example of a Scaffold with [TopAppBar], [FloatingActionButton] and drawer:
 *
 * @sample androidx.compose.material.samples.SimpleScaffoldWithTopBar
 *
 * More fancy usage with [BottomAppBar] with cutout and docked [FloatingActionButton], which
 * animates its shape when clicked:
 *
 * @sample androidx.compose.material.samples.ScaffoldWithBottomBarAndCutout
 *
 * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
 * [ScaffoldState.snackbarHostState] when created
 *

Sources: [live-androidx-material-material-material-scaffold-lines-242-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 277–305)

 * @sample androidx.compose.material.samples.ScaffoldWithSimpleSnackbar
 * @param modifier optional Modifier for the root of the [Scaffold]
 * @param scaffoldState state of this scaffold widget. It contains the state of the screen, e.g.
 *   variables to provide manual control over the drawer behavior, sizes of components, etc
 * @param topBar top app bar of the screen. Consider using [TopAppBar].
 * @param bottomBar bottom bar of the screen. Consider using [BottomAppBar].
 * @param snackbarHost component to host [Snackbar]s that are pushed to be shown via
 *   [SnackbarHostState.showSnackbar]. Usually it's a [SnackbarHost]
 * @param floatingActionButton Main action button of your screen. Consider using
 *   [FloatingActionButton] for this slot.
 * @param floatingActionButtonPosition position of the FAB on the screen. See [FabPosition] for
 *   possible options available.
 * @param isFloatingActionButtonDocked whether [floatingActionButton] should overlap with
 *   [bottomBar] for half a height, if [bottomBar] exists. Ignored if there's no [bottomBar] or no
 *   [floatingActionButton].
 * @param drawerContent content of the Drawer sheet that can be pulled from the left side (right for
 *   RTL).
 * @param drawerGesturesEnabled whether or not drawer (if set) can be interacted with via gestures
 * @param drawerShape shape of the drawer sheet (if set)
 * @param drawerElevation drawer sheet elevation. This controls the size of the shadow below the
 *   drawer sheet (if set)
 * @param drawerBackgroundColor background color to be used for the drawer sheet
 * @param drawerContentColor color of the content to use inside the drawer sheet. Defaults to either
 *   the matching content color for [drawerBackgroundColor], or, if it is not a color from the
 *   theme, this will keep the same value set above this Surface.
 * @param drawerScrimColor color of the scrim that obscures content when the drawer is open
 * @param backgroundColor background of the scaffold body
 * @param contentColor color of the content in scaffold body. Defaults to either the matching
 *   content color for [backgroundColor], or, if it is not a color from the theme, this will keep

Sources: [live-androidx-material-material-material-scaffold-lines-277-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 306–340)

 *   the same value set above this Surface.
 * @param content content of your screen. The lambda receives an [PaddingValues] that should be
 *   applied to the content root via [androidx.compose.foundation.layout.padding] and
 *   [androidx.compose.foundation.layout.consumeWindowInsets] to properly offset top and bottom
 *   bars. If using [androidx.compose.foundation.verticalScroll], apply this modifier to the child
 *   of the scroll, and not on the scroll itself.
 */
@Composable
public fun Scaffold(
    modifier: Modifier = Modifier,
    scaffoldState: ScaffoldState = rememberScaffoldState(),
    topBar: @Composable () -> Unit = {},
    bottomBar: @Composable () -> Unit = {},
    snackbarHost: @Composable (SnackbarHostState) -> Unit = { SnackbarHost(it) },
    floatingActionButton: @Composable () -> Unit = {},
    floatingActionButtonPosition: FabPosition = FabPosition.End,
    isFloatingActionButtonDocked: Boolean = false,
    drawerContent: @Composable (ColumnScope.() -> Unit)? = null,
    drawerGesturesEnabled: Boolean = true,
    drawerShape: Shape = MaterialTheme.shapes.large,
    drawerElevation: Dp = DrawerDefaults.Elevation,
    drawerBackgroundColor: Color = MaterialTheme.colors.surface,
    drawerContentColor: Color = contentColorFor(drawerBackgroundColor),
    drawerScrimColor: Color = DrawerDefaults.scrimColor,
    backgroundColor: Color = MaterialTheme.colors.background,
    contentColor: Color = contentColorFor(backgroundColor),
    content: @Composable (PaddingValues) -> Unit,
) {
    Scaffold(
        WindowInsets(0.dp),
        modifier,
        scaffoldState,
        topBar,
        bottomBar,
        snackbarHost,

Sources: [live-androidx-material-material-material-scaffold-lines-306-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 341–375)

        floatingActionButton,
        floatingActionButtonPosition,
        isFloatingActionButtonDocked,
        drawerContent,
        drawerGesturesEnabled,
        drawerShape,
        drawerElevation,
        drawerBackgroundColor,
        drawerContentColor,
        drawerScrimColor,
        backgroundColor,
        contentColor,
        content,
    )
}

/** Object containing various default values for [Scaffold] component. */
public object ScaffoldDefaults {
    /** Recommended insets to be used and consumed by the scaffold content slot */
    public val contentWindowInsets: WindowInsets
        @Composable get() = WindowInsets.systemBarsForVisualComponents
}

/**
 * Layout for a [Scaffold]'s content.
 *
 * @param isFabDocked whether the FAB (if present) is docked to the bottom bar or not
 * @param fabPosition [FabPosition] for the FAB (if present)
 * @param topBar the content to place at the top of the [Scaffold], typically a [TopAppBar]
 * @param content the main 'body' of the [Scaffold]
 * @param snackbar the [Snackbar] displayed on top of the [content]
 * @param fab the [FloatingActionButton] displayed on top of the [content], below the [snackbar] and
 *   above the [bottomBar]
 * @param bottomBar the content to place at the bottom of the [Scaffold], on top of the [content],
 *   typically a [BottomAppBar].

Sources: [live-androidx-material-material-material-scaffold-lines-341-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 36–70)

import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.UiComposable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.layout.SubcomposeLayout
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.offset
import androidx.compose.ui.util.fastForEach
import androidx.compose.ui.util.fastMap
import androidx.compose.ui.util.fastMaxBy
import kotlin.jvm.JvmInline

/**
 * State for [Scaffold] composable component.
 *
 * Contains basic screen state, e.g. Drawer configuration, as well as sizes of components after
 * layout has happened
 *
 * @param drawerState the drawer state
 * @param snackbarHostState instance of [SnackbarHostState] to be used to show [Snackbar]s inside of
 *   the [Scaffold]
 */
@Stable
public class ScaffoldState(
    public val drawerState: DrawerState,
    public val snackbarHostState: SnackbarHostState,
)

/**
 * Creates a [ScaffoldState] with the default animation clock and memoizes it.

Sources: [live-androidx-material-material-material-scaffold-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 376–410)

 */
@Suppress("ComposableLambdaInMeasurePolicy")
@Composable
@UiComposable
private fun ScaffoldLayout(
    isFabDocked: Boolean,
    fabPosition: FabPosition,
    topBar: @Composable @UiComposable () -> Unit,
    content: @Composable @UiComposable (PaddingValues) -> Unit,
    snackbar: @Composable @UiComposable () -> Unit,
    fab: @Composable @UiComposable () -> Unit,
    contentWindowInsets: WindowInsets,
    bottomBar: @Composable @UiComposable () -> Unit,
) {
    // Create the backing value for the content padding
    // These values will be updated during measurement, but before subcomposing the body content
    // Remembering and updating a single PaddingValues avoids needing to recompose when the values
    // change
    val contentPadding = remember {
        object : PaddingValues {
            var paddingHolder by mutableStateOf(PaddingValues(0.dp))

            override fun calculateLeftPadding(layoutDirection: LayoutDirection): Dp =
                paddingHolder.calculateLeftPadding(layoutDirection)

            override fun calculateTopPadding(): Dp = paddingHolder.calculateTopPadding()

            override fun calculateRightPadding(layoutDirection: LayoutDirection): Dp =
                paddingHolder.calculateRightPadding(layoutDirection)

            override fun calculateBottomPadding(): Dp = paddingHolder.calculateBottomPadding()
        }
    }

    SubcomposeLayout { constraints ->

Sources: [live-androidx-material-material-material-scaffold-lines-376-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 411–445)

        val layoutWidth = constraints.maxWidth
        val layoutHeight = constraints.maxHeight

        val looseConstraints = constraints.copy(minWidth = 0, minHeight = 0)

        val topBarPlaceables =
            subcompose(ScaffoldLayoutContent.TopBar, topBar).fastMap {
                it.measure(looseConstraints)
            }

        val topBarHeight = topBarPlaceables.fastMaxBy { it.height }?.height ?: 0

        val snackbarPlaceables =
            subcompose(ScaffoldLayoutContent.Snackbar, snackbar).fastMap {
                // respect only bottom and horizontal for snackbar and fab
                val leftInset = contentWindowInsets.getLeft(this@SubcomposeLayout, layoutDirection)
                val rightInset =
                    contentWindowInsets.getRight(this@SubcomposeLayout, layoutDirection)
                val bottomInset = contentWindowInsets.getBottom(this@SubcomposeLayout)
                // offset the snackbar constraints by the insets values
                it.measure(looseConstraints.offset(-leftInset - rightInset, -bottomInset))
            }

        val snackbarHeight = snackbarPlaceables.fastMaxBy { it.height }?.height ?: 0

        val fabPlaceables =
            subcompose(ScaffoldLayoutContent.Fab, fab).fastMap { measurable ->
                // respect only bottom and horizontal for snackbar and fab
                val leftInset = contentWindowInsets.getLeft(this@SubcomposeLayout, layoutDirection)
                val rightInset =
                    contentWindowInsets.getRight(this@SubcomposeLayout, layoutDirection)
                val bottomInset = contentWindowInsets.getBottom(this@SubcomposeLayout)
                measurable.measure(looseConstraints.offset(-leftInset - rightInset, -bottomInset))
            }


Sources: [live-androidx-material-material-material-scaffold-lines-411-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 446–480)

        val fabPlacement =
            if (fabPlaceables.isNotEmpty()) {
                val fabWidth = fabPlaceables.fastMaxBy { it.width }?.width ?: 0
                val fabHeight = fabPlaceables.fastMaxBy { it.height }?.height ?: 0
                // FAB distance from the left of the layout, taking into account LTR / RTL
                if (fabWidth != 0 && fabHeight != 0) {
                    val fabLeftOffset =
                        when (fabPosition) {
                            FabPosition.Start -> {
                                if (layoutDirection == LayoutDirection.Ltr) {
                                    FabSpacing.roundToPx()
                                } else {
                                    layoutWidth - FabSpacing.roundToPx() - fabWidth
                                }
                            }
                            FabPosition.End -> {
                                if (layoutDirection == LayoutDirection.Ltr) {
                                    layoutWidth - FabSpacing.roundToPx() - fabWidth
                                } else {
                                    FabSpacing.roundToPx()
                                }
                            }
                            else -> (layoutWidth - fabWidth) / 2
                        }

                    FabPlacement(
                        isDocked = isFabDocked,
                        left = fabLeftOffset,
                        width = fabWidth,
                        height = fabHeight,
                    )
                } else {
                    null
                }
            } else {

Sources: [live-androidx-material-material-material-scaffold-lines-446-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 481–515)

                null
            }

        val bottomBarPlaceables =
            subcompose(ScaffoldLayoutContent.BottomBar) {
                    CompositionLocalProvider(
                        LocalFabPlacement provides fabPlacement,
                        content = bottomBar,
                    )
                }
                .fastMap { it.measure(looseConstraints) }

        val bottomBarHeight = bottomBarPlaceables.fastMaxBy { it.height }?.height
        val fabOffsetFromBottom = fabPlacement?.let {
            if (bottomBarHeight == null) {
                it.height +
                    FabSpacing.roundToPx() +
                    contentWindowInsets.getBottom(this@SubcomposeLayout)
            } else {
                if (isFabDocked) {
                    // Total height is the bottom bar height + half the FAB height
                    bottomBarHeight + (it.height / 2)
                } else {
                    // Total height is the bottom bar height + the FAB height + the padding
                    // between the FAB and bottom bar
                    bottomBarHeight + it.height + FabSpacing.roundToPx()
                }
            }
        }

        val snackbarOffsetFromBottom =
            if (snackbarHeight != 0) {
                snackbarHeight +
                    (fabOffsetFromBottom
                        ?: bottomBarHeight

Sources: [live-androidx-material-material-material-scaffold-lines-481-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 516–550)

                        ?: contentWindowInsets.getBottom(this@SubcomposeLayout))
            } else {
                0
            }

        // Update the backing state for the content padding before subcomposing the body
        val insets = contentWindowInsets.asPaddingValues(this)
        contentPadding.paddingHolder =
            PaddingValues(
                top =
                    if (topBarPlaceables.isEmpty()) {
                        insets.calculateTopPadding()
                    } else {
                        0.dp
                    },
                bottom =
                    if (bottomBarPlaceables.isEmpty() || bottomBarHeight == null) {
                        insets.calculateBottomPadding()
                    } else {
                        bottomBarHeight.toDp()
                    },
                start = insets.calculateStartPadding(layoutDirection),
                end = insets.calculateEndPadding(layoutDirection),
            )

        val bodyContentHeight = layoutHeight - topBarHeight

        val bodyContentPlaceables =
            subcompose(ScaffoldLayoutContent.MainContent) { content(contentPadding) }
                .fastMap { it.measure(looseConstraints.copy(maxHeight = bodyContentHeight)) }

        layout(layoutWidth, layoutHeight) {
            // Placing to control drawing order to match default elevation of each placeable

            bodyContentPlaceables.fastForEach { it.place(0, topBarHeight) }

Sources: [live-androidx-material-material-material-scaffold-lines-516-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 551–585)

            topBarPlaceables.fastForEach { it.place(0, 0) }
            snackbarPlaceables.fastForEach { it.place(0, layoutHeight - snackbarOffsetFromBottom) }
            // The bottom bar is always at the bottom of the layout
            bottomBarPlaceables.fastForEach { it.place(0, layoutHeight - (bottomBarHeight ?: 0)) }
            // Explicitly not using placeRelative here as `leftOffset` already accounts for RTL
            fabPlaceables.fastForEach {
                it.place(fabPlacement?.left ?: 0, layoutHeight - (fabOffsetFromBottom ?: 0))
            }
        }
    }
}

/**
 * Placement information for a [FloatingActionButton] inside a [Scaffold].
 *
 * @property isDocked whether the FAB should be docked with the bottom bar
 * @property left the FAB's offset from the left edge of the bottom bar, already adjusted for RTL
 *   support
 * @property width the width of the FAB
 * @property height the height of the FAB
 */
@Immutable
internal class FabPlacement(val isDocked: Boolean, val left: Int, val width: Int, val height: Int)

/**
 * CompositionLocal containing a [FabPlacement] that is read by [BottomAppBar] to calculate notch
 * location.
 */
internal val LocalFabPlacement = staticCompositionLocalOf<FabPlacement?> { null }

// FAB spacing above the bottom bar / bottom of the Scaffold
private val FabSpacing
    get() = 16.dp

private enum class ScaffoldLayoutContent {

Sources: [live-androidx-material-material-material-scaffold-lines-551-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 586–592)

    TopBar,
    MainContent,
    Snackbar,
    Fab,
    BottomBar,
}


Sources: [live-androidx-material-material-material-scaffold-lines-586-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 71–105)

 *
 * @param drawerState the drawer state
 * @param snackbarHostState instance of [SnackbarHostState] to be used to show [Snackbar]s inside of
 *   the [Scaffold]
 */
@Composable
public fun rememberScaffoldState(
    drawerState: DrawerState = rememberDrawerState(DrawerValue.Closed),
    snackbarHostState: SnackbarHostState = remember { SnackbarHostState() },
): ScaffoldState = remember { ScaffoldState(drawerState, snackbarHostState) }

/** The possible positions for a [FloatingActionButton] attached to a [Scaffold]. */
@JvmInline
public value class FabPosition internal constructor(@Suppress("unused") private val value: Int) {
    public companion object {
        /**
         * Position FAB at the bottom of the screen at the start, above the [BottomAppBar] (if it
         * exists)
         */
        public val Start: FabPosition
            get() = FabPosition(0)

        /**
         * Position FAB at the bottom of the screen in the center, above the [BottomAppBar] (if it
         * exists)
         */
        public val Center: FabPosition
            get() = FabPosition(1)

        /**
         * Position FAB at the bottom of the screen at the end, above the [BottomAppBar] (if it
         * exists)
         */
        public val End: FabPosition
            get() = FabPosition(2)

Sources: [live-androidx-material-material-material-scaffold-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/99ddcf3cc7570a0ebb8c6597747d6bd177e40b86/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)
