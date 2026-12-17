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
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 106
    endLine: 140
    sha256: 08ee0506a10f125639f01644029351db83f22e14b24988eee61255e2c1539876
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.FabPosition. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
          replaceWith = ReplaceWith("FabPosition", imports = ["androidx.compose.material3.FabPosition"]),
      )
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
          }

          override fun toString(): String {
              return when (this) {
                  Start -> "FabPosition.Start"
  - id: live-androidx-material-material-material-scaffold-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 141
    endLine: 175
    sha256: 43c0796630657cc2521b1498879bf3e8697ad6ea1ad91f246f37b18c3381edde
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
       *
       * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
       * [ScaffoldState.snackbarHostState] when created.
       *
       * @sample androidx.compose.material.samples.ScaffoldWithSimpleSnackbar
  - id: live-androidx-material-material-material-scaffold-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 176
    endLine: 203
    sha256: 21e08814cf667ea10c4ccb7e6a4b021e7d7abc689ead7ea1eb94b63bc20425ee
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
       * @param drawerContentColor color of the content to use inside the drawer sheet. Defaults to either
       *   the matching content color for [drawerBackgroundColor], or, if it is not a color from the
  - id: live-androidx-material-material-material-scaffold-lines-204-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 204
    endLine: 238
    sha256: bcfcca71adb7baae0ea4bf153a7a96ddb8a0cbfa78175c784e48471c579205e5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.Scaffold. In Material 3, use ModalNavigationDrawer for " +
                  "drawers and SnackbarHostState for snackbars; isFloatingActionButtonDocked is removed. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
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
  - id: live-androidx-material-material-material-scaffold-lines-239-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 239
    endLine: 273
    sha256: bc3e24acbaa400b7c035ca3a99ce92907129a70d03a5650ef387940d4bbfed17
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          drawerBackgroundColor: Color = MaterialTheme.colors.surface,
          drawerContentColor: Color = contentColorFor(drawerBackgroundColor),
          drawerScrimColor: Color = DrawerDefaults.scrimColor,
          backgroundColor: Color = MaterialTheme.colors.background,
          contentColor: Color = contentColorFor(backgroundColor),
          content: @Composable (PaddingValues) -> Unit,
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
  - id: live-androidx-material-material-material-scaffold-lines-274-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 274
    endLine: 308
    sha256: 205bdde2940b777ccfadc308452c60494d7e7e3faa537ddba570422664bdf202
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  modifier = modifier,
                  drawerState = scaffoldState.drawerState,
                  gesturesEnabled = drawerGesturesEnabled,
                  drawerContent = drawerContent,
                  drawerShape = drawerShape,
                  drawerElevation = drawerElevation,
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
  - id: live-androidx-material-material-material-scaffold-lines-309-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 309
    endLine: 340
    sha256: ec145a1cd55d2c6d0854dc852d36512052ef818cde39553f111a2725860f14ed
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * @sample androidx.compose.material.samples.ScaffoldWithBottomBarAndCutout
       *
       * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
       * [ScaffoldState.snackbarHostState] when created
       *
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
  - id: live-androidx-material-material-material-scaffold-lines-341-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 341
    endLine: 375
    sha256: a0c6643f24c5a363bae1e116b20bbc09795c0089dea7255a77eed263bf3de5df
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.Scaffold. In Material 3, use ModalNavigationDrawer for " +
                  "drawers and SnackbarHostState for snackbars; isFloatingActionButtonDocked is removed " +
                  "and contentWindowInsets defaults to system bars instead of 0.dp. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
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
  - id: live-androidx-material-material-material-scaffold-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 36
    endLine: 70
    sha256: 8463ca0ad006b8c79840940e5a99237db938b1c6c75ba8f36e66355cba46ad4b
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
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. In Material 3, drawers are separate from " +
                  "Scaffold (not all scaffolds have a drawer): use " +
                  "androidx.compose.material3.Scaffold with androidx.compose.material3.SnackbarHost " +
                  "and androidx.compose.material3.SnackbarHostState, and wrap it in " +
                  "androidx.compose.material3.ModalNavigationDrawer (with " +
  - id: live-androidx-material-material-material-scaffold-lines-376-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 376
    endLine: 410
    sha256: eb94c6113e7811402acd57fefdbe1bf28451f808030ea9f2238082a1e0aa56de
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. The Material 3 equivalent is " +
                  "androidx.compose.material3.ScaffoldDefaults. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
  - id: live-androidx-material-material-material-scaffold-lines-411-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 411
    endLine: 445
    sha256: efa6fe2057d92948ed4c855d1bf3d7fc6f73a1138ae645b9123036b0da23feb8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          replaceWith =
              ReplaceWith("ScaffoldDefaults", imports = ["androidx.compose.material3.ScaffoldDefaults"]),
      )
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
  - id: live-androidx-material-material-material-scaffold-lines-446-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 446
    endLine: 480
    sha256: 5371029f3d0e4e7ea43237c6ca25b649ad626404214dab69031b0e4e79fcb614
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-scaffold-lines-481-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 481
    endLine: 515
    sha256: 3b3b9ccf37b22670561a67f28b979c22aa925e16c8fff747bc51213e8b3ed063
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-scaffold-lines-516-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 516
    endLine: 550
    sha256: 74095c6eb0663669acd6e3b9b87b4e82487f687d64f9f05d37c76759406a8b99
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-scaffold-lines-551-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 551
    endLine: 585
    sha256: ea51d217ab3bd931f59f613782270d534ab745c59ce6711fe702e8e9feacbdbd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-scaffold-lines-586-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 586
    endLine: 620
    sha256: 773723deb469bc9f1106719871900a9ae02b08ff836ba7238d8f56b53043554e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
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
  - id: live-androidx-material-material-material-scaffold-lines-621-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 621
    endLine: 648
    sha256: 0452bc73655699001c6a4e0a796c236402583a33059336080da6909e77463e72
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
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
          TopBar,
          MainContent,
          Snackbar,
          Fab,
          BottomBar,
      }
  - id: live-androidx-material-material-material-scaffold-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt
    startLine: 71
    endLine: 105
    sha256: c1c52ddab23a7eb679baff96f3d428dca185bff76e9e2cd01baf86d0f1b0c44e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  "androidx.compose.material3.DrawerState) if you need a drawer. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Stable
      public class ScaffoldState(
          public val drawerState: DrawerState,
          public val snackbarHostState: SnackbarHostState,
      )

      /**
       * Creates a [ScaffoldState] with the default animation clock and memoizes it.
       *
       * @param drawerState the drawer state
       * @param snackbarHostState instance of [SnackbarHostState] to be used to show [Snackbar]s inside of
       *   the [Scaffold]
       */
      @Deprecated(
          message =
              "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
                  "it has been superseded by Material 3. In Material 3, drawers are separate from " +
                  "Scaffold (not all scaffolds have a drawer): use " +
                  "androidx.compose.material3.Scaffold with androidx.compose.material3.SnackbarHost " +
                  "and androidx.compose.material3.SnackbarHostState, and wrap it in " +
                  "androidx.compose.material3.ModalNavigationDrawer (with " +
                  "androidx.compose.material3.DrawerState) if you need a drawer. " +
                  "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
      )
      @Composable
      public fun rememberScaffoldState(
          drawerState: DrawerState = rememberDrawerState(DrawerValue.Closed),
          snackbarHostState: SnackbarHostState = remember { SnackbarHostState() },
      ): ScaffoldState = remember { ScaffoldState(drawerState, snackbarHostState) }

      /** The possible positions for a [FloatingActionButton] attached to a [Scaffold]. */
      @Deprecated(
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
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-106-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-141
      title: androidx.compose.material Scaffold.kt source (lines 141–175)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
        - androidx.compose.material.ScaffoldDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-141-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-176
      title: androidx.compose.material Scaffold.kt source (lines 176–203)
      aliases:
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-176-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-204
      title: androidx.compose.material Scaffold.kt source (lines 204–238)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.rememberScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-204-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-239
      title: androidx.compose.material Scaffold.kt source (lines 239–273)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-239-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-274
      title: androidx.compose.material Scaffold.kt source (lines 274–308)
      aliases:
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-274-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-309
      title: androidx.compose.material Scaffold.kt source (lines 309–340)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-309-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-341
      title: androidx.compose.material Scaffold.kt source (lines 341–375)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.rememberScaffoldState
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-341-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-36
      title: androidx.compose.material Scaffold.kt source (lines 36–70)
      aliases:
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
        - androidx.compose.material.Scaffold
        - androidx.compose.material.ScaffoldDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-376-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-411
      title: androidx.compose.material Scaffold.kt source (lines 411–445)
      aliases:
        - androidx.compose.material.FabPosition
        - androidx.compose.material.Scaffold
        - androidx.compose.material.ScaffoldDefaults
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-411-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-446
      title: androidx.compose.material Scaffold.kt source (lines 446–480)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-446-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-481
      title: androidx.compose.material Scaffold.kt source (lines 481–515)
      aliases:
        - androidx.compose.material.FabPosition
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-481-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-516
      title: androidx.compose.material Scaffold.kt source (lines 516–550)
      aliases:
        - androidx.compose.material.FabPosition
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-516-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-551
      title: androidx.compose.material Scaffold.kt source (lines 551–585)
      aliases: []
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-551-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-586
      title: androidx.compose.material Scaffold.kt source (lines 586–620)
      aliases:
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-586-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-621
      title: androidx.compose.material Scaffold.kt source (lines 621–648)
      aliases:
        - androidx.compose.material.Scaffold
      requires:
        - artifact: androidx.compose.material:material
          version: null
      sourceIds:
        - live-androidx-material-material-material-scaffold-lines-621-source
      relatedIds: []
    - id: live-androidx-material-material-material-scaffold-lines-71
      title: androidx.compose.material Scaffold.kt source (lines 71–105)
      aliases:
        - androidx.compose.material.ScaffoldState
        - androidx.compose.material.rememberScaffoldState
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

    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.FabPosition. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",
    replaceWith = ReplaceWith("FabPosition", imports = ["androidx.compose.material3.FabPosition"]),
)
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
    }

    override fun toString(): String {
        return when (this) {
            Start -> "FabPosition.Start"

Sources: [live-androidx-material-material-material-scaffold-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 141–175)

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
 *
 * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
 * [ScaffoldState.snackbarHostState] when created.
 *
 * @sample androidx.compose.material.samples.ScaffoldWithSimpleSnackbar

Sources: [live-androidx-material-material-material-scaffold-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 176–203)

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
 * @param drawerContentColor color of the content to use inside the drawer sheet. Defaults to either
 *   the matching content color for [drawerBackgroundColor], or, if it is not a color from the

Sources: [live-androidx-material-material-material-scaffold-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 204–238)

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
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.Scaffold. In Material 3, use ModalNavigationDrawer for " +
            "drawers and SnackbarHostState for snackbars; isFloatingActionButtonDocked is removed. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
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

Sources: [live-androidx-material-material-material-scaffold-lines-204-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 239–273)

    drawerBackgroundColor: Color = MaterialTheme.colors.surface,
    drawerContentColor: Color = contentColorFor(drawerBackgroundColor),
    drawerScrimColor: Color = DrawerDefaults.scrimColor,
    backgroundColor: Color = MaterialTheme.colors.background,
    contentColor: Color = contentColorFor(backgroundColor),
    content: @Composable (PaddingValues) -> Unit,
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

Sources: [live-androidx-material-material-material-scaffold-lines-239-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 274–308)

            modifier = modifier,
            drawerState = scaffoldState.drawerState,
            gesturesEnabled = drawerGesturesEnabled,
            drawerContent = drawerContent,
            drawerShape = drawerShape,
            drawerElevation = drawerElevation,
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

Sources: [live-androidx-material-material-material-scaffold-lines-274-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 309–340)

 *
 * @sample androidx.compose.material.samples.ScaffoldWithBottomBarAndCutout
 *
 * To show a [Snackbar], use [SnackbarHostState.showSnackbar]. Scaffold state already have
 * [ScaffoldState.snackbarHostState] when created
 *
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

Sources: [live-androidx-material-material-material-scaffold-lines-309-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 341–375)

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
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.Scaffold. In Material 3, use ModalNavigationDrawer for " +
            "drawers and SnackbarHostState for snackbars; isFloatingActionButtonDocked is removed " +
            "and contentWindowInsets defaults to system bars instead of 0.dp. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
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

Sources: [live-androidx-material-material-material-scaffold-lines-341-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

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
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. In Material 3, drawers are separate from " +
            "Scaffold (not all scaffolds have a drawer): use " +
            "androidx.compose.material3.Scaffold with androidx.compose.material3.SnackbarHost " +
            "and androidx.compose.material3.SnackbarHostState, and wrap it in " +
            "androidx.compose.material3.ModalNavigationDrawer (with " +

Sources: [live-androidx-material-material-material-scaffold-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 376–410)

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
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. The Material 3 equivalent is " +
            "androidx.compose.material3.ScaffoldDefaults. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3",

Sources: [live-androidx-material-material-material-scaffold-lines-376-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 411–445)

    replaceWith =
        ReplaceWith("ScaffoldDefaults", imports = ["androidx.compose.material3.ScaffoldDefaults"]),
)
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

Sources: [live-androidx-material-material-material-scaffold-lines-411-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 446–480)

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

Sources: [live-androidx-material-material-material-scaffold-lines-446-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 481–515)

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

Sources: [live-androidx-material-material-material-scaffold-lines-481-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 516–550)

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

Sources: [live-androidx-material-material-material-scaffold-lines-516-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 551–585)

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

Sources: [live-androidx-material-material-material-scaffold-lines-551-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 586–620)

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

Sources: [live-androidx-material-material-material-scaffold-lines-586-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 621–648)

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
    TopBar,
    MainContent,
    Snackbar,
    Fab,
    BottomBar,
}


Sources: [live-androidx-material-material-material-scaffold-lines-621-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)

## androidx.compose.material Scaffold.kt source (lines 71–105)

            "androidx.compose.material3.DrawerState) if you need a drawer. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Stable
public class ScaffoldState(
    public val drawerState: DrawerState,
    public val snackbarHostState: SnackbarHostState,
)

/**
 * Creates a [ScaffoldState] with the default animation clock and memoizes it.
 *
 * @param drawerState the drawer state
 * @param snackbarHostState instance of [SnackbarHostState] to be used to show [Snackbar]s inside of
 *   the [Scaffold]
 */
@Deprecated(
    message =
        "Compose Material 2 (androidx.compose.material) is deprecated and no longer recommended; " +
            "it has been superseded by Material 3. In Material 3, drawers are separate from " +
            "Scaffold (not all scaffolds have a drawer): use " +
            "androidx.compose.material3.Scaffold with androidx.compose.material3.SnackbarHost " +
            "and androidx.compose.material3.SnackbarHostState, and wrap it in " +
            "androidx.compose.material3.ModalNavigationDrawer (with " +
            "androidx.compose.material3.DrawerState) if you need a drawer. " +
            "See https://developer.android.com/develop/ui/compose/designsystems/material2-material3"
)
@Composable
public fun rememberScaffoldState(
    drawerState: DrawerState = rememberDrawerState(DrawerValue.Closed),
    snackbarHostState: SnackbarHostState = remember { SnackbarHostState() },
): ScaffoldState = remember { ScaffoldState(drawerState, snackbarHostState) }

/** The possible positions for a [FloatingActionButton] attached to a [Scaffold]. */
@Deprecated(

Sources: [live-androidx-material-material-material-scaffold-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/material/material/src/commonMain/kotlin/androidx/compose/material/Scaffold.kt)
