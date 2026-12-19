---
type: reference
title: androidx.compose.animation AnimatedContent.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1
    endLine: 35
    sha256: 9058327612135a03dbc5ca3aad2648ff82d2db1d2917c7bbd233efc8c582d956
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
      @file:OptIn(InternalAnimationApi::class)

      package androidx.compose.animation

      import androidx.collection.mutableScatterMapOf
      import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Down
      import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.End
      import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Left
      import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Right
      import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Start
      import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Up
      import androidx.compose.animation.core.AnimationVector2D
      import androidx.compose.animation.core.DeferredTransition
      import androidx.compose.animation.core.DeferredTransitionState
      import androidx.compose.animation.core.FiniteAnimationSpec
      import androidx.compose.animation.core.InternalAnimationApi
      import androidx.compose.animation.core.Spring
      import androidx.compose.animation.core.Transition
      import androidx.compose.animation.core.VectorConverter
      import androidx.compose.animation.core.VisibilityThreshold
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1000-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1000
    endLine: 1034
    sha256: e0b4fcc64bf06f0ab38d2ecaa3d35b7f4b631cf2d46bd644798f579882011d46
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
      ) {
          AnimatedContentImpl(
              modifier = modifier,
              transitionSpec = transitionSpec,
              contentAlignment = contentAlignment,
              contentKey = contentKey,
              mutableTransformSpec = { null },
              content = content,
          )
      }

      /**
       * [AnimatedContent] is a container that automatically animates its content when
       * [Transition.targetState] changes. Its [content] for different target states is defined in a
       * mapping between a target state and a composable function.
       *
       * **IMPORTANT**: The `targetState` parameter for the [content] lambda should *always* be taken into
       * account in deciding what composable function to return as the content for that state. This is
       * critical to ensure a successful lookup of all the incoming and outgoing content during content
       * transform.
       *
       * When [Transition.targetState] changes, content for both new and previous [targetState] will be
       * looked up through the [content] lambda. They will go through a [ContentTransform] so that the new
       * target content can be animated in while the initial content animates out. Meanwhile the container
       * will animate its size as needed to accommodate the new content, unless [SizeTransform] is set to
       * `null`. Once the [ContentTransform] is finished, the outgoing content will be disposed.
       *
       * If [Transition.targetState] is expected to mutate frequently and not all mutations should be
       * treated as target state change, consider defining a mapping between [Transition.targetState] and
       * a key in [contentKey]. As a result, transitions will be triggered when the resulting key changes.
       * In other words, there will be no animation when switching between [Transition.targetState]s that
       * share the same key. By default, the key will be the same as the [targetState] object.
       *
       * @param modifier is applied to the Layout created by [AnimatedContent], which houses all the
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1035-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1035
    endLine: 1063
    sha256: 833143fbd045e3963531eede8103e6b06f85d6c28b091fc91ff940360eeb7edd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   animating contents.
       * @param transitionSpec specifies the enter/exit animations, as well as size animation (if
       *   applicable). By default, a [fadeIn] and [scaleIn] will be used for the entering content, and
       *   [fadeOut] for the exiting content. The [ContentTransform] returned by [transitionSpec] can be
       *   created using [togetherWith] with [EnterTransition] and [ExitTransition].
       * @param contentAlignment specifies the alignment of the animated content. By default, it'll be
       *   aligned to the top start of the container.
       * @param contentKey A key to identify the content.
       * @param mutableTransformSpec A specification to control an optional manual transformation during
       *   the deferred phase (e.g., for predictive back gestures) before the main transition begins. This
       *   is only active if the [Transition] was created using [rememberDeferredTransition] with
       *   [DeferredTransitionState]. By default, this returns `null`, meaning no manual transformations
       *   are applied and properties remain at the transition's initial values during the deferred phase.
       *
       *   **Lifecycle:** The deferred phase starts when [DeferredTransitionState.defer] is called. It
       *   ends and the automatic transition begins when [DeferredTransitionState.animateTo] is called.
       *
       *   **Transformations:** During this phase, you can manually manipulate the entering and exiting
       *   content's transformations (via [MutableContentTransform]). When a [MutableContentTransform] is
       *   provided, properties that are not manually set default to their resting values during the
       *   deferred phase.
       *
       * **Handoff:** Once the transition starts, the manually applied transformations are seamlessly
       * handed off to the configured [transitionSpec]. For exiting content, a "sustain unless specified"
       * policy is applied: if an exit transition (e.g. `fadeOut`) is specified, the hand-off will animate
       * towards the target value of that transition. However, if no exit transition is specified for a
       * given property (e.g. `slideOut` is missing), that property will sustain its last manual value
       * until the entire transition completes.
       *
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 106
    endLine: 140
    sha256: fd990fef73d3d64b05c6466cb1a6f373d93167196fb3e4757aff27f4636b51d6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * As a result, transitions will be triggered when the resulting key changes. In other words, there
       * will be no animation when switching between [targetState]s that share the same key. By default,
       * the key will be the same as the [targetState] object.
       *
       * By default, the [ContentTransform] will be a delayed [fadeIn] of the target content and a delayed
       * [scaleIn] [togetherWith] a [fadeOut] of the initial content, using a [SizeTransform] to animate
       * any size change of the content. This behavior can be customized using [transitionSpec]. If
       * desired, different [ContentTransform]s can be defined for different pairs of initial content and
       * target content.
       *
       * [AnimatedContent] displays only the content for [targetState] when not animating. However, during
       * the transient content transform, there will be more than one set of content present in the
       * [AnimatedContent] container. It may be sometimes desired to define the positional relationship
       * among the different content and the overlap. This can be achieved by defining [contentAlignment]
       * and [zOrder][ContentTransform.targetContentZIndex]. By default, [contentAlignment] aligns all
       * content to [Alignment.TopStart], and the `zIndex` for all the content is 0f. __Note__: The target
       * content will always be placed last, therefore it will be on top of all the other content unless
       * `zIndex` is specified.
       *
       * Different content in [AnimatedContent] will have access to their own [AnimatedContentScope]. This
       * allows content to define more local enter/exit transitions via
       * [AnimatedContentScope.animateEnterExit] and [AnimatedContentScope.transition]. These custom
       * enter/exit animations will be triggered as the content enters/leaves the container.
       *
       * [label] is an optional parameter to differentiate from other animations in Android Studio.
       *
       * @sample androidx.compose.animation.samples.SimpleAnimatedContentSample
       *
       * Below is an example of customizing [transitionSpec] to imply a spatial relationship between the
       * content for different states:
       *
       * @sample androidx.compose.animation.samples.AnimateIncrementDecrementSample
       * @see ContentTransform
       * @see AnimatedContentScope
       */
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1064-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1064
    endLine: 1098
    sha256: 53a5011ed460496328d150d73d4a8e33ba160f3e86e7fe6d36f0b6fcb68967e9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * *Note:* While in the deferred phase, entering content remains in the [EnterExitState.PreEnter]
       * state, and exiting content remains in the [EnterExitState.Visible] state.
       *
       * @param content The composable function to render the content for a given state.
       * @sample androidx.compose.animation.samples.DeferredAnimatedContentSample
       * @sample androidx.compose.animation.samples.TransitionExtensionAnimatedContentSample
       * @see ContentTransform
       * @see AnimatedContentScope
       */
      @Composable
      public fun <S> DeferredTransition<S>.DeferredAnimatedContent(
          modifier: Modifier = Modifier,
          transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
              AnimatedContentDefaults.ContentTransform
          },
          contentAlignment: Alignment = Alignment.TopStart,
          contentKey: (targetState: S) -> Any? = { it },
          mutableTransformSpec: AnimatedContentTransitionScope<S>.() -> MutableContentTransform? = {
              null
          },
          content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
      ) {
          AnimatedContentImpl(
              modifier = modifier,
              transitionSpec = transitionSpec,
              contentAlignment = contentAlignment,
              contentKey = contentKey,
              mutableTransformSpec = mutableTransformSpec,
              content = content,
          )
      }

      @Composable
      internal fun <S> Transition<S>.AnimatedContentImpl(
          modifier: Modifier = Modifier,
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1099-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1099
    endLine: 1133
    sha256: e4629096e411a298047adbd444853169fa33726caef306a24da8feed622c061a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
              AnimatedContentDefaults.ContentTransform
          },
          contentAlignment: Alignment = Alignment.TopStart,
          contentKey: (targetState: S) -> Any? = { it },
          mutableTransformSpec: AnimatedContentTransitionScope<S>.() -> MutableContentTransform? = {
              null
          },
          content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
      ) {
          val layoutDirection = LocalLayoutDirection.current
          val rootScope =
              remember(this) {
                  AnimatedContentTransitionScopeImpl(this, contentAlignment, layoutDirection)
              }
          // Content lambdas in contentMap are only rebuilt when a new state becomes visible, and they
          // used to capture the transitionSpec from the composition in which they were built. When an
          // ongoing transition is reversed without introducing a new state (e.g. a predictive back
          // gesture seeking back to the previous destination mid-transition), the enter/exit transitions
          // re-evaluated for already-visible content then came from that stale transitionSpec. For
          // example, Navigation ran the forward slideOutOfContainer for the exiting destination instead
          // of the predictive pop transition (b/553963040). Read the latest transitionSpec through a
          // State so that re-evaluated enter/exit transitions always use the current transitionSpec.
          val latestTransitionSpec = rememberUpdatedState(transitionSpec)
          // TODO: remove screen as soon as they are animated out
          val currentlyVisible = remember(this) { mutableStateListOf(currentState) }
          val contentMap =
              remember(this, pendingTargetState) { mutableScatterMapOf<S, @Composable() () -> Unit>() }
          // This is needed for tooling because it could change currentState directly,
          // as opposed to changing target only. When that happens we need to clear all the
          // visible content and only display the content for the new current state and target state.
          if (!currentlyVisible.contains(currentState)) {
              currentlyVisible.clear()
              currentlyVisible.add(currentState)
          }
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1134-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1134
    endLine: 1168
    sha256: 3b3ef2d9ef2f515e75bb56db106657a612d0186cb26d64937ea76193a2b47209
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          animatedContentDebug {
              "Composing AnimatedContent. targetState: $targetState, currentState: ${currentState},"
          }
          if (currentState == targetState && pendingTargetState == null) {
              if (currentlyVisible.size != 1 || currentlyVisible[0] != currentState) {
                  currentlyVisible.clear()
                  currentlyVisible.add(currentState)
              }
              if (contentMap.size != 1 || contentMap.containsKey(currentState)) {
                  contentMap.clear()
              }
              // TODO: Do we want to support changing contentAlignment amid animation?
              rootScope.contentAlignment = contentAlignment
              rootScope.layoutDirection = layoutDirection
          }

          pendingTargetState?.let { pendingTargetState ->
              if (pendingTargetState != currentState) {
                  val pendingKey = contentKey(pendingTargetState)
                  if (pendingKey != contentKey(targetState)) {
                      // Replace the target with the same key if any
                      val id = currentlyVisible.indexOfFirst { contentKey(it) == pendingKey }
                      if (id == -1) {
                          currentlyVisible.add(pendingTargetState)
                      } else if (currentlyVisible[id] != pendingTargetState) {
                          currentlyVisible[id] = pendingTargetState
                      }
                  }
              }
          }

          // Currently visible list always keeps the targetState at the end of the list, unless it's
          // already in the list in the case of interruption. This makes the composable associated with
          // the targetState get placed last, so the target composable will be displayed on top of
          // content associated with other states, unless zIndex is specified.
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1169-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1169
    endLine: 1203
    sha256: 54fbae9d607bdb3e3fff2e124856b3af1feb537b63dc0a313358df530ede770c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          if (currentState != targetState) {
              val id = currentlyVisible.indexOfFirst { contentKey(it) == contentKey(targetState) }
              if (id == -1) {
                  animatedContentDebug {
                      "Added new targetState: $targetState, " + "contentKey: ${contentKey(targetState)}"
                  }
                  currentlyVisible.add(targetState)
              } else if (currentlyVisible[id] != targetState || id != currentlyVisible.size - 1) {
                  if (targetState != currentlyVisible[id]) {
                      animatedContentDebug {
                          "Replaced state: ${currentlyVisible[id]} with targetState: $targetState, " +
                              "due to the same contentKey: ${contentKey(targetState)}"
                      }
                  }
                  currentlyVisible.removeAt(id)
                  currentlyVisible.add(targetState)
              }
          }

          val localPendingTargetState = pendingTargetState
          val pendingScope =
              remember(localPendingTargetState) {
                  localPendingTargetState?.let {
                      PendingAnimatedContentTransitionScope(
                          delegate = rootScope,
                          overrideInitialState = this@AnimatedContentImpl.targetState,
                          overrideTargetState = it,
                      )
                  }
              }
          val mutableContentTransformData =
              remember(pendingScope, mutableTransformSpec) {
                  pendingScope?.run {
                      if (contentKey(initialState) != contentKey(targetState)) {
                          mutableTransformSpec()
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1204-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1204
    endLine: 1238
    sha256: fe892dafa6fa9bbd5eb0c3c0f6352d889fac8e2d990b5c7036db8c774a056de3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      } else {
                          MutableContentTransform()
                      }
                  }
              }
          if (
              targetState !in contentMap ||
                  currentState !in contentMap ||
                  (localPendingTargetState != null && localPendingTargetState !in contentMap)
          ) {
              contentMap.clear()
              currentlyVisible.toList().fastForEach { stateForContent ->
                  contentMap[stateForContent] = {
                      // Tracks whether specOnEnter was (re)computed in this composition, in which case it
                      // already reflects the latest transitionSpec and `enter` below doesn't need to
                      // invoke transitionSpec again (which may have side effects or be expensive).
                      var specOnEnterComputed = false
                      val specOnEnter =
                          remember(stateForContent == pendingTargetState) {
                              specOnEnterComputed = true
                              if (stateForContent == pendingTargetState && pendingScope != null) {
                                  latestTransitionSpec.value.invoke(pendingScope)
                              } else if (
                                  stateForContent != segment.initialState &&
                                      stateForContent != segment.targetState
                              ) {
                                  latestTransitionSpec.value.invoke(
                                      PendingAnimatedContentTransitionScope(
                                          rootScope,
                                          segment.initialState,
                                          stateForContent,
                                      )
                                  )
                              } else {
                                  latestTransitionSpec.value.invoke(rootScope)
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1239-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1239
    endLine: 1273
    sha256: 548c9a805de2155cb2c35361eab4ead07280f615df4024653a2e6a42ec54bd8b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              }
                          }
                      // Re-evaluate the enter transition whenever this content becomes the target of a
                      // new segment, e.g. when a reversed transition brings exiting content back.
                      // specOnEnter is only computed when the content is first composed (or becomes the
                      // pending target), so without this, content returning to view during a predictive
                      // back gesture started mid-transition kept its original enter transition instead
                      // of the predictive pop transition (b/553963040). specOnEnter is intentionally
                      // kept as is, because it also determines the zIndex of content that's already
                      // placed, which Navigation relies on to track z-order across interruptions; this
                      // only affects how the content animates back into view.
                      val enter =
                          remember(
                              segment.targetState == stateForContent,
                              stateForContent == pendingTargetState,
                          ) {
                              if (
                                  !specOnEnterComputed &&
                                      segment.targetState == stateForContent &&
                                      segment.initialState != stateForContent &&
                                      stateForContent != pendingTargetState
                              ) {
                                  latestTransitionSpec.value.invoke(rootScope).targetContentEnter
                              } else {
                                  specOnEnter.targetContentEnter
                              }
                          }
                      // NOTE: enter and exit for this AnimatedVisibility will be using different spec,
                      // naturally.
                      val exit =
                          remember(
                              segment.targetState == stateForContent,
                              stateForContent == pendingTargetState,
                          ) {
                              if (
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1274-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1274
    endLine: 1308
    sha256: f4076414f455d4ab48a73da6c9b97961816b27259aecfd3668400408852b83c8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                  segment.targetState == stateForContent ||
                                      (stateForContent == pendingTargetState && pendingScope != null)
                              ) {
                                  ExitTransition.None
                              } else if (
                                  stateForContent != segment.initialState &&
                                      stateForContent != segment.targetState
                              ) {
                                  latestTransitionSpec.value
                                      .invoke(
                                          PendingAnimatedContentTransitionScope(
                                              rootScope,
                                              stateForContent,
                                              segment.initialState,
                                          )
                                      )
                                      .initialContentExit
                              } else {
                                  latestTransitionSpec.value.invoke(rootScope).initialContentExit
                              }
                          }
                      val childData = remember {
                          AnimatedContentTransitionScopeImpl.ChildData(stateForContent == targetState)
                      }
                      // TODO: Will need a custom impl of this to: 1) get the signal for when
                      // the animation is finished, 2) get the target size properly
                      AnimatedEnterExitImpl(
                          this@AnimatedContentImpl,
                          { it == stateForContent },
                          enter = enter,
                          exit = exit,
                          modifier =
                              ZIndexModifierElement(specOnEnter.targetContentZIndex, stateForContent)
                                  .then(
                                      childData.apply {
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1309-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1309
    endLine: 1343
    sha256: 6c31c0df12f5d878feeb2907c904e3dcc492bb7eaf3bd441439ac1dd46d3d49e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                                          isTarget = stateForContent == targetState
                                          val contentKey = contentKey(stateForContent)
                                          isPendingTarget =
                                              localPendingTargetState != null &&
                                                  contentKey == contentKey(localPendingTargetState) &&
                                                  contentKey != contentKey(targetState) &&
                                                  contentKey != contentKey(currentState)
                                      }
                                  ),
                          shouldDisposeBlock = { currentState, targetState ->
                              currentState == EnterExitState.PostExit &&
                                  targetState == EnterExitState.PostExit &&
                                  !exit.config.hold
                          },
                          mutableTransformData =
                              mutableContentTransformData?.let { transform ->
                                  when (stateForContent) {
                                      pendingTargetState -> transform.targetTransform
                                      targetState -> transform.initialTransform
                                      else -> null
                                  }
                              },
                          forceVisible =
                              this@AnimatedContentImpl is DeferredTransition &&
                                  currentlyVisible.indexOf(stateForContent).let { index ->
                                      index >= 0 &&
                                          index >= currentlyVisible.size - MaxInterruptionRetention
                                  },
                      ) {
                          // TODO: Should Transition.AnimatedVisibility have an end listener?
                          DisposableEffect(this, stateForContent) {
                              onDispose {
                                  currentlyVisible.remove(stateForContent)
                                  rootScope.targetSizeMap.remove(stateForContent)
                              }
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1344-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1344
    endLine: 1378
    sha256: 2d136e19a8876e7b465e5ef7b41bfb0d17c8214cbe668a1053f8936ddf397cbc
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          }
                          rootScope.targetSizeMap[stateForContent] =
                              (this as AnimatedVisibilityScopeImpl).targetSize
                          with(remember { AnimatedContentScopeImpl(this) }) { content(stateForContent) }
                      }
                  }
              }
          }
          val contentTransform =
              remember(pendingScope, rootScope, segment) {
                  transitionSpec(pendingScope ?: rootScope).also {
                      animatedContentDebug { "transitionSpec changed to ${it.toDebugString()}" }
                  }
              }
          val sizeModifier = rootScope.createSizeAnimationModifier(contentTransform)
          Layout(
              modifier = modifier.then(sizeModifier),
              content = {
                  currentlyVisible.toList().fastForEach {
                      key(contentKey(it)) { contentMap[it]?.invoke() }
                  }
              },
              measurePolicy = remember { AnimatedContentMeasurePolicy(rootScope) },
          )
      }

      private class AnimatedContentMeasurePolicy(val rootScope: AnimatedContentTransitionScopeImpl<*>) :
          MeasurePolicy {

          // Temporary state used to pass data from measure to the corresponding placement block in the
          // same frame. These are separated for lookahead and approach passes to avoid state pollution
          // between passes. References are not cleared after placement because placement can be invoked
          // multiple times without a new measure pass.
          private var lookaheadPlaceables: Array<Placeable?>? = null
          private var approachPlaceables: Array<Placeable?>? = null
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1379-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1379
    endLine: 1413
    sha256: d9165604448329b59f426b576d5c360347b6d29f2ecd4de66fd200e68e62b591
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          private var lookaheadMaxWidth: Int = 0
          private var approachMaxWidth: Int = 0
          private var lookaheadMaxHeight: Int = 0
          private var approachMaxHeight: Int = 0

          private val lookaheadPlacementBlock: Placeable.PlacementScope.() -> Unit = {
              val placeables = lookaheadPlaceables!!
              val maxWidth = lookaheadMaxWidth
              val maxHeight = lookaheadMaxHeight

              for (placeable in placeables) {
                  placeable?.let {
                      val offset =
                          rootScope.contentAlignment.align(
                              IntSize(it.width, it.height),
                              IntSize(maxWidth, maxHeight),
                              LayoutDirection.Ltr,
                          )
                      it.place(offset.x, offset.y)
                  }
              }
          }

          private val approachPlacementBlock: Placeable.PlacementScope.() -> Unit = {
              val placeables = approachPlaceables!!
              val maxWidth = approachMaxWidth
              val maxHeight = approachMaxHeight

              for (placeable in placeables) {
                  placeable?.let {
                      val offset =
                          rootScope.contentAlignment.align(
                              IntSize(it.width, it.height),
                              IntSize(maxWidth, maxHeight),
                              LayoutDirection.Ltr,
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 141
    endLine: 175
    sha256: 720b17a6857d004ca04d56049be0db834752a1184e25e4e1d02a692de9c6140b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      @Composable
      public fun <S> AnimatedContent(
          targetState: S,
          modifier: Modifier = Modifier,
          transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
              AnimatedContentDefaults.ContentTransform
          },
          contentAlignment: Alignment = Alignment.TopStart,
          label: String = "AnimatedContent",
          contentKey: (targetState: S) -> Any? = { it },
          content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
      ) {
          val transition = updateTransition(targetState = targetState, label = label)
          transition.AnimatedContent(
              modifier,
              transitionSpec,
              contentAlignment,
              contentKey,
              content = content,
          )
      }

      /**
       * [ContentTransform] defines how the target content (i.e. content associated with target state)
       * enters [AnimatedContent] and how the initial content disappears.
       *
       * [targetContentEnter] defines the enter transition for the content associated with the new target
       * state. It can be a combination of [fadeIn], [slideIn]/[slideInHorizontally]
       * /[slideInVertically]/[AnimatedContentTransitionScope.slideIntoContainer], and expand. Similarly,
       * [initialContentExit] supports a combination of [ExitTransition] for animating out the initial
       * content (i.e. outgoing content). If the initial content and target content are of different size,
       * the [sizeTransform] will be triggered unless it's explicitly set to `null`.
       * [AnimatedContentTransitionScope.slideIntoContainer] and
       * [AnimatedContentTransitionScope.slideOutOfContainer] can provide container-size-aware sliding in
       * from the edge of the container, or sliding out to the edge of the container.
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1414-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1414
    endLine: 1448
    sha256: b88f5b8bf66282dba1a7769dfb94c20dbb2d3556de2e21163b5b953fcc746176
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          )
                      it.place(offset.x, offset.y)
                  }
              }
          }

          override fun MeasureScope.measure(
              measurables: List<Measurable>,
              constraints: Constraints,
          ): MeasureResult {
              rootScope.contentAlignment // Trigger read in measure to force remeasure on alignment change
              val placeables = arrayOfNulls<Placeable>(measurables.size)
              var targetSize = IntSize.Zero
              // Measure the target composable first (but place it on top unless zIndex is specified)
              measurables.fastForEachIndexed { index, measurable ->
                  if (
                      (measurable.parentData as? AnimatedContentTransitionScopeImpl.ChildData)
                          ?.isTarget == true
                  ) {
                      placeables[index] =
                          measurable.measure(constraints).also {
                              targetSize = IntSize(it.width, it.height)
                          }
                  }
              }
              // Measure the non-target composables after target, since these have no impact on
              // container size in the size animation.
              measurables.fastForEachIndexed { index, measurable ->
                  if (placeables[index] == null) {
                      placeables[index] = measurable.measure(constraints)
                  }
              }
              val (maxWidth, maxHeight) =
                  if (isLookingAhead) {
                      targetSize.width to targetSize.height
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1449-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1449
    endLine: 1483
    sha256: 3923d4c46c11457d85b697469722e4bb5092fda243528cb9ec9b2265d4d6111f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                  } else {
                      var maxW = 0
                      var maxH = 0

                      // Single loop for both width and height
                      for (i in placeables.indices) {
                          val placeable = placeables[i] ?: continue // Skip nulls immediately

                          val data =
                              measurables[i].parentData as? AnimatedContentTransitionScopeImpl.ChildData
                          if (data?.isPendingTarget != true) {
                              if (placeable.width > maxW) maxW = placeable.width
                              if (placeable.height > maxH) maxH = placeable.height
                          }
                      }
                      maxW to maxH
                  }
              if (!isLookingAhead) {
                  // update currently measured size only during approach
                  rootScope.measuredSize = IntSize(maxWidth, maxHeight)

                  // Position the children.
                  approachPlaceables = placeables
                  approachMaxWidth = maxWidth
                  approachMaxHeight = maxHeight
                  return layout(maxWidth, maxHeight, placementBlock = approachPlacementBlock)
              } else {
                  // Position the children.
                  lookaheadPlaceables = placeables
                  lookaheadMaxWidth = maxWidth
                  lookaheadMaxHeight = maxHeight
                  return layout(maxWidth, maxHeight, placementBlock = lookaheadPlacementBlock)
              }
          }
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1484-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1484
    endLine: 1518
    sha256: c3f1587aa5bbc6c1342387fb1f3b09e2612743728b958400c0f1b31bb2fa45b8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          override fun IntrinsicMeasureScope.minIntrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
          ) = measurables.fastMaxOfOrNull { it.minIntrinsicWidth(height) } ?: 0

          override fun IntrinsicMeasureScope.minIntrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
          ) = measurables.fastMaxOfOrNull { it.minIntrinsicHeight(width) } ?: 0

          override fun IntrinsicMeasureScope.maxIntrinsicWidth(
              measurables: List<IntrinsicMeasurable>,
              height: Int,
          ) = measurables.fastMaxOfOrNull { it.maxIntrinsicWidth(height) } ?: 0

          override fun IntrinsicMeasureScope.maxIntrinsicHeight(
              measurables: List<IntrinsicMeasurable>,
              width: Int,
          ) = measurables.fastMaxOfOrNull { it.maxIntrinsicHeight(width) } ?: 0
      }

      /**
       * A [ModifierNodeElement] that creates and updates a [ZIndexModifierNode] to apply z-index to the
       * content in [AnimatedContent]. This is used to avoid multiple allocations of `Modifier.layout`
       * lambdas.
       */
      private class ZIndexModifierElement(val zIndex: Float, val stateForContent: Any?) :
          ModifierNodeElement<ZIndexModifierNode>() {
          override fun create(): ZIndexModifierNode = ZIndexModifierNode(zIndex, stateForContent)

          override fun update(node: ZIndexModifierNode) {
              node.zIndex = zIndex
              node.stateForContent = stateForContent
          }
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1519-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1519
    endLine: 1553
    sha256: 9a7bf40d20f2ad79186f25ee09954363ab2fb362f7923ece99bd53dab4286c2c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          override fun equals(other: Any?): Boolean =
              other is ZIndexModifierElement &&
                  other.zIndex == zIndex &&
                  other.stateForContent == stateForContent

          override fun hashCode(): Int {
              var result = zIndex.hashCode()
              result = 31 * result + (stateForContent?.hashCode() ?: 0)
              return result
          }

          override fun InspectorInfo.inspectableProperties() {
              name = "targetContentZIndex"
              properties["zIndex"] = zIndex
              properties["stateForContent"] = stateForContent
          }
      }

      /**
       * A [LayoutModifierNode] that applies the specified [zIndex] during placement. This avoids
       * allocating a lambda on every placement pass.
       */
      private class ZIndexModifierNode(var zIndex: Float, var stateForContent: Any?) :
          LayoutModifierNode, Modifier.Node() {
          override fun MeasureScope.measure(
              measurable: Measurable,
              constraints: Constraints,
          ): MeasureResult {
              val placeable = measurable.measure(constraints)
              return layout(placeable.width, placeable.height) {
                  animatedContentDebug {
                      "Placing content for state: $stateForContent at zIndex = $zIndex"
                  }
                  placeable.place(0, 0, zIndex = zIndex)
              }
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-1554-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 1554
    endLine: 1556
    sha256: 3794d02a8121944d176d265e9bb9cc59f6ab890bcadf8aefdebdbbb4f2ea8444
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          }
      }
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 176
    endLine: 201
    sha256: ba1821be0dd3caab9f40eae29e2ac55255c0ace37ae6c79d9c7604e5883622f1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * [ContentTransform] supports the zIndex definition when the content enters the [AnimatedContent]
       * container via [targetContentZIndex]. By default, all content has a `0f` zIndex. Among content
       * with the same zIndex, the incoming target content will be on top, as it will be placed last.
       * However, this may not always be desired. zIndex can be specified to change that order. The
       * content with higher zIndex guarantee to be placed on top of content with lower zIndex.
       *
       * [sizeTransform] manages the expanding and shrinking of the container if there is any size change
       * as new content enters the [AnimatedContent] and old content leaves. Unlike [AnimatedVisibility],
       * for [AnimatedContent] it is generally more predictable to manage the size of the container using
       * [SizeTransform] than influencing the size using [expandIn]/[expandHorizontally]/[shrinkOut], etc
       * for each content. By default, [spring] will be used to animate any size change, and
       * [AnimatedContent] will be clipped to the animated size. Both can be customized by supplying a
       * different [SizeTransform]. If no size animation is desired, [sizeTransform] can be set to `null`.
       *
       * @property targetContentEnter The [EnterTransition] that defines how the content associated with
       *   the new target state enters the [AnimatedContent] container.
       * @property initialContentExit The [ExitTransition] that defines how the initial (i.e. outgoing)
       *   content leaves the [AnimatedContent] container.
       * @param targetContentZIndex This describes the zIndex of the new target content as it enters the
       *   container. It defaults to 0f. Content with higher zIndex will be drawn over lower `zIndex`ed
       *   content. Among content with the same index, the target content will be placed on top.
       * @param sizeTransform [sizeTransform] manages the expanding and shrinking of the container if
       *   there is any size change as new content enters the [AnimatedContent] and old content leaves. By
       *   default, [spring] will be used to animate any size change, and [AnimatedContent] will be
       *   clipped to the animated size. Both can be customized by supplying a different [SizeTransform].
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-202-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 202
    endLine: 236
    sha256: d8d9ed714dc2147b6e21077848057cc234c6f22977666edef0c4881d8366e6e5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   If no size animation is desired, [sizeTransform] can be set to `null`.
       * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
       * @see SizeTransform
       * @see EnterTransition
       * @see ExitTransition
       * @see AnimatedContent
       */
      public class ContentTransform(
          public val targetContentEnter: EnterTransition,
          public val initialContentExit: ExitTransition,
          targetContentZIndex: Float = 0f,
          sizeTransform: SizeTransform? = AnimatedContentDefaults.SizeTransform,
      ) {
          /**
           * This describes the `zIndex` of the new target content as it enters the container. It defaults
           * to 0f. Content with higher `zIndex` will be drawn over lower `zIndex`ed content. Among
           * content with the same index, the target content will be placed on top.
           */
          public var targetContentZIndex: Float by mutableFloatStateOf(targetContentZIndex)

          /**
           * [sizeTransform] manages the expanding and shrinking of the container if there is any size
           * change as new content enters the [AnimatedContent] and old content leaves. By default,
           * [spring] will be used to animate any size change, and [AnimatedContent] will be clipped to
           * the animated size. Both can be customized by supplying a different [SizeTransform]. If no
           * size animation is desired, [sizeTransform] can be set to `null`.
           */
          public var sizeTransform: SizeTransform? = sizeTransform
              internal set
      }

      internal fun ContentTransform.toDebugString(): String {
          return "ContentTransform(targetContentEnter=$targetContentEnter, " +
              "initialContentExit=$initialContentExit, " +
              "targetContentZIndex=$targetContentZIndex, " +
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-237-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 237
    endLine: 271
    sha256: afc773d52301a915002e750022fff2b2823661efe0280e29566905ce7c897763
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              "sizeTransform=$sizeTransform)"
      }

      /**
       * This creates a [SizeTransform] with the provided [clip] and [sizeAnimationSpec]. By default,
       * [clip] will be true. This means during the size animation, the content will be clipped to the
       * animated size. [sizeAnimationSpec] defaults to return a [spring] animation.
       *
       * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
       */
      public fun SizeTransform(
          clip: Boolean = true,
          sizeAnimationSpec: (initialSize: IntSize, targetSize: IntSize) -> FiniteAnimationSpec<IntSize> =
              { _, _ ->
                  AnimatedContentDefaults.SizeAnimationSpec
              },
      ): SizeTransform = SizeTransformImpl(clip, sizeAnimationSpec)

      /**
       * [SizeTransform] defines how to transform from one size to another when the size of the content
       * changes. When [clip] is true, the content will be clipped to the animation size.
       * [createAnimationSpec] specifies the animation spec for the size animation based on the initial
       * and target size.
       *
       * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
       */
      public interface SizeTransform {
          /** Whether the content should be clipped using the animated size. */
          public val clip: Boolean

          /**
           * This allows [FiniteAnimationSpec] to be defined based on the [initialSize] before the size
           * animation and the [targetSize] of the animation.
           */
          public fun createAnimationSpec(
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-272-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 272
    endLine: 306
    sha256: 48f14f8aad06aedd56058adcf5f79f1e6f8dcb28b2d7e3f6eb8079b1b657ff58
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              initialSize: IntSize,
              targetSize: IntSize,
          ): FiniteAnimationSpec<IntSize>
      }

      /** Private implementation of SizeTransform interface. */
      private class SizeTransformImpl(
          override val clip: Boolean = true,
          val sizeAnimationSpec:
              (initialSize: IntSize, targetSize: IntSize) -> FiniteAnimationSpec<IntSize>,
      ) : SizeTransform {
          override fun createAnimationSpec(
              initialSize: IntSize,
              targetSize: IntSize,
          ): FiniteAnimationSpec<IntSize> = sizeAnimationSpec(initialSize, targetSize)

          override fun toString(): String {
              return "SizeTransform(clip=$clip)"
          }
      }

      /**
       * This creates a [ContentTransform] using the provided [EnterTransition] and [exit], where the
       * enter and exit transition will be running simultaneously. For example:
       *
       * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
       */
      public infix fun EnterTransition.togetherWith(exit: ExitTransition): ContentTransform =
          ContentTransform(this, exit)

      /** Contains default values used throughout [AnimatedContent]. */
      public object AnimatedContentDefaults {
          /** Default animation spec used for size animation in [SizeTransform]. */
          public val SizeAnimationSpec: FiniteAnimationSpec<IntSize> =
              spring(
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-307-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 307
    endLine: 341
    sha256: 020f483873b01729cf4bb5ff53c429dfb899ca1e015a1e889856bcc530cc900e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  stiffness = Spring.StiffnessMediumLow,
                  visibilityThreshold = IntSize.VisibilityThreshold,
              )

          /** Default [SizeTransform] used in [ContentTransform]. */
          public val SizeTransform: SizeTransform = SizeTransform()

          /** Default [ContentTransform] used in [AnimatedContent] if none is specified. */
          public val ContentTransform: ContentTransform =
              (fadeIn(animationSpec = tween(220, delayMillis = 90)) +
                      scaleIn(initialScale = 0.92f, animationSpec = tween(220, delayMillis = 90)))
                  .togetherWith(fadeOut(animationSpec = tween(90)))
      }

      @Deprecated(
          "Infix fun EnterTransition.with(ExitTransition) has been renamed to togetherWith",
          ReplaceWith("togetherWith(exit)"),
          level = DeprecationLevel.HIDDEN,
      )
      public infix fun EnterTransition.with(exit: ExitTransition): ContentTransform =
          ContentTransform(this, exit)

      /**
       * [AnimatedContentTransitionScope] provides functions that are convenient and only applicable in
       * the context of [AnimatedContent], such as [slideIntoContainer] and [slideOutOfContainer].
       */
      public sealed interface AnimatedContentTransitionScope<S> : Transition.Segment<S> {
          /**
           * Customizes the [SizeTransform] of a given [ContentTransform]. For example:
           *
           * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
           */
          public infix fun ContentTransform.using(sizeTransform: SizeTransform?): ContentTransform

          /**
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-342-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 342
    endLine: 376
    sha256: d50795c41f0ba2302fa3f59e9e08504c84b8d926ad62773fbb4ed1d363a63232
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * [SlideDirection] defines the direction of the slide in/out for [slideIntoContainer] and
           * [slideOutOfContainer]. The supported directions are: [Left], [Right], [Up] and [Down].
           */
          @Immutable
          @kotlin.jvm.JvmInline
          public value class SlideDirection internal constructor(private val value: Int) {
              public companion object {
                  public val Left: SlideDirection
                      get() = SlideDirection(0)

                  public val Right: SlideDirection
                      get() = SlideDirection(1)

                  public val Up: SlideDirection
                      get() = SlideDirection(2)

                  public val Down: SlideDirection
                      get() = SlideDirection(3)

                  public val Start: SlideDirection
                      get() = SlideDirection(4)

                  public val End: SlideDirection
                      get() = SlideDirection(5)
              }

              override fun toString(): String {
                  return when (this) {
                      Left -> "Left"
                      Right -> "Right"
                      Up -> "Up"
                      Down -> "Down"
                      Start -> "Start"
                      End -> "End"
                      else -> "Invalid"
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 36
    endLine: 70
    sha256: 0eb2d64925feb985fa7d4d3ccf56d8a2d71df775560ccf07f75c89338b165632
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.animation.core.createDeferredAnimation
      import androidx.compose.animation.core.rememberDeferredTransition
      import androidx.compose.animation.core.spring
      import androidx.compose.animation.core.tween
      import androidx.compose.animation.core.updateTransition
      import androidx.compose.runtime.Composable
      import androidx.compose.runtime.DisposableEffect
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.State
      import androidx.compose.runtime.getValue
      import androidx.compose.runtime.key
      import androidx.compose.runtime.mutableFloatStateOf
      import androidx.compose.runtime.mutableStateListOf
      import androidx.compose.runtime.mutableStateOf
      import androidx.compose.runtime.remember
      import androidx.compose.runtime.rememberUpdatedState
      import androidx.compose.runtime.setValue
      import androidx.compose.ui.Alignment
      import androidx.compose.ui.Modifier
      import androidx.compose.ui.draw.clipToBounds
      import androidx.compose.ui.geometry.Offset
      import androidx.compose.ui.layout.IntrinsicMeasurable
      import androidx.compose.ui.layout.IntrinsicMeasureScope
      import androidx.compose.ui.layout.Layout
      import androidx.compose.ui.layout.Measurable
      import androidx.compose.ui.layout.MeasurePolicy
      import androidx.compose.ui.layout.MeasureResult
      import androidx.compose.ui.layout.MeasureScope
      import androidx.compose.ui.layout.ParentDataModifier
      import androidx.compose.ui.layout.Placeable
      import androidx.compose.ui.layout.layout
      import androidx.compose.ui.node.LayoutModifierNode
      import androidx.compose.ui.node.ModifierNodeElement
      import androidx.compose.ui.platform.InspectorInfo
      import androidx.compose.ui.platform.LocalLayoutDirection
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-377-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 377
    endLine: 411
    sha256: ccd6670ec13896fbe58a65948d9a97a6560cbf562eb8611bb9f1311587818d30
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  }
              }
          }

          /**
           * This defines a horizontal/vertical slide-in that is specific to [AnimatedContent] from the
           * edge of the container. The offset amount is dynamically calculated based on the current size
           * of the [AnimatedContent] and its content alignment. This offset (may be positive or negative
           * based on the direction of the slide) is then passed to [initialOffset]. By default,
           * [initialOffset] will be using the offset calculated from the system to slide the content in.
           * [slideIntoContainer] is a convenient alternative to [slideInHorizontally] and
           * [slideInVertically] when the incoming and outgoing content differ in size. Otherwise, it
           * would be equivalent to [slideInHorizontally] and [slideInVertically] with an offset of the
           * full width/height.
           *
           * [towards] specifies the slide direction. Content can be slided into the container towards
           * [SlideDirection.Left], [SlideDirection.Right], [SlideDirection.Up] and [SlideDirection.Down].
           *
           * [animationSpec] defines the animation that will be used to animate the slide-in.
           *
           * @sample androidx.compose.animation.samples.SlideIntoContainerSample
           * @see AnimatedContent
           * @see slideInHorizontally
           * @see slideInVertically
           */
          public fun slideIntoContainer(
              towards: SlideDirection,
              animationSpec: FiniteAnimationSpec<IntOffset> =
                  spring(visibilityThreshold = IntOffset.VisibilityThreshold),
              initialOffset: (offsetForFullSlide: Int) -> Int = { it },
          ): EnterTransition

          /**
           * This defines a horizontal/vertical exit transition to completely slide out of the
           * [AnimatedContent] container. The offset amount is dynamically calculated based on the current
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-412-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 412
    endLine: 446
    sha256: ff7abd77a1e8881ef04c29c6889652ecadc1d62f16fe1f2277e0c3b9f6959e4d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * size of the [AnimatedContent] and the new target size. This offset gets passed to
           * [targetOffset] lambda. By default, [targetOffset] uses this offset as is, but it can be
           * customized to slide a distance based on the offset. [slideOutOfContainer] is a convenient
           * alternative to [slideOutHorizontally] and [slideOutVertically] when the incoming and outgoing
           * content differ in size. Otherwise, it would be equivalent to [slideOutHorizontally] and
           * [slideOutVertically] with an offset of the full width/height.
           *
           * [towards] specifies the slide direction. Content can be slided out of the container towards
           * [SlideDirection.Left], [SlideDirection.Right], [SlideDirection.Up] and [SlideDirection.Down].
           *
           * [animationSpec] defines the animation that will be used to animate the slide-out.
           *
           * @sample androidx.compose.animation.samples.SlideIntoContainerSample
           * @see AnimatedContent
           * @see slideOutHorizontally
           * @see slideOutVertically
           */
          public fun slideOutOfContainer(
              towards: SlideDirection,
              animationSpec: FiniteAnimationSpec<IntOffset> =
                  spring(visibilityThreshold = IntOffset.VisibilityThreshold),
              targetOffset: (offsetForFullSlide: Int) -> Int = { it },
          ): ExitTransition

          /**
           * [KeepUntilTransitionsFinished] defers the disposal of the exiting content till both enter and
           * exit transitions have finished. It can be combined with other [ExitTransition]s using
           * [+][ExitTransition.plus].
           *
           * **Important**: [KeepUntilTransitionsFinished] works the best when the
           * [zIndex][ContentTransform.targetContentZIndex] for the incoming and outgoing content are
           * specified. Otherwise, if the content gets interrupted from entering and switching to exiting
           * using [KeepUntilTransitionsFinished], the holding pattern may render exiting content on top
           * of the entering content, unless the z-order is specified.
           *
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-447-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 447
    endLine: 481
    sha256: 1a1a910f2ac809766011aa249d47b4f4eaea841e8878b80a8ce334863e5addc2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @sample androidx.compose.animation.samples.SlideIntoContainerSample
           */
          @Suppress("EXTENSION_SHADOWED_BY_MEMBER")
          public val ExitTransition.Companion.KeepUntilTransitionsFinished: ExitTransition
              get() = KeepUntilTransitionsFinished

          /** This returns the [Alignment] specified on [AnimatedContent]. */
          public val contentAlignment: Alignment
      }

      internal class PendingAnimatedContentTransitionScope<S>(
          delegate: AnimatedContentTransitionScope<S>,
          val overrideInitialState: S,
          val overrideTargetState: S,
      ) : AnimatedContentTransitionScope<S> by delegate {
          override val initialState: S
              get() = overrideInitialState

          override val targetState: S
              get() = overrideTargetState
      }

      internal class AnimatedContentTransitionScopeImpl<S>
      internal constructor(
          internal val transition: Transition<S>,
          override var contentAlignment: Alignment,
          internal var layoutDirection: LayoutDirection,
      ) : AnimatedContentTransitionScope<S> {
          /** Initial state of a Transition Segment. This is the state that transition starts from. */
          override val initialState: S
              @Suppress("UnknownNullness") get() = transition.segment.initialState

          /** Target state of a Transition Segment. This is the state that transition will end on. */
          override val targetState: S
              @Suppress("UnknownNullness") get() = transition.segment.targetState
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-482-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 482
    endLine: 516
    sha256: f6467d72ff206f56a2784fb516c0d96391597b2a9ef47bc068664ec061d583eb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          /**
           * Customizes the [SizeTransform] of a given [ContentTransform]. For example:
           *
           * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
           */
          override infix fun ContentTransform.using(sizeTransform: SizeTransform?) =
              this.apply { this.sizeTransform = sizeTransform }

          /**
           * This defines a horizontal/vertical slide-in that is specific to [AnimatedContent] from the
           * edge of the container. The offset amount is dynamically calculated based on the current size
           * of the [AnimatedContent] and its content alignment. This offset (may be positive or negative
           * based on the direction of the slide) is then passed to [initialOffset]. By default,
           * [initialOffset] will be using the offset calculated from the system to slide the content in.
           * [slideIntoContainer] is a convenient alternative to [slideInHorizontally] and
           * [slideInVertically] when the incoming and outgoing content differ in size. Otherwise, it
           * would be equivalent to [slideInHorizontally] and [slideInVertically] with an offset of the
           * full width/height.
           *
           * [towards] specifies the slide direction. Content can be slided into the container towards
           * [AnimatedContentTransitionScope.SlideDirection.Left],
           * [AnimatedContentTransitionScope.SlideDirection.Right],
           * [AnimatedContentTransitionScope.SlideDirection.Up] and
           * [AnimatedContentTransitionScope.SlideDirection.Down].
           *
           * [animationSpec] defines the animation that will be used to animate the slide-in.
           *
           * @sample androidx.compose.animation.samples.SlideIntoContainerSample
           * @see AnimatedContent
           * @see slideInHorizontally
           * @see slideInVertically
           */
          override fun slideIntoContainer(
              towards: AnimatedContentTransitionScope.SlideDirection,
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-517-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 517
    endLine: 551
    sha256: 5ce6330df1b10a58b02184f7654fcd0361dd222bcaa2c4a1111782903906d3c2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              animationSpec: FiniteAnimationSpec<IntOffset>,
              initialOffset: (offsetForFullSlide: Int) -> Int,
          ): EnterTransition =
              when {
                  towards.isLeft ->
                      slideInHorizontally(animationSpec) {
                          initialOffset.invoke(
                              currentSize.width - calculateOffset(IntSize(it, it), currentSize).x
                          )
                      }
                  towards.isRight ->
                      slideInHorizontally(animationSpec) {
                          initialOffset.invoke(-calculateOffset(IntSize(it, it), currentSize).x - it)
                      }
                  towards == Up ->
                      slideInVertically(animationSpec) {
                          initialOffset.invoke(
                              currentSize.height - calculateOffset(IntSize(it, it), currentSize).y
                          )
                      }
                  towards == Down ->
                      slideInVertically(animationSpec) {
                          initialOffset.invoke(-calculateOffset(IntSize(it, it), currentSize).y - it)
                      }
                  else -> EnterTransition.None
              }

          private val AnimatedContentTransitionScope.SlideDirection.isLeft: Boolean
              get() {
                  return this == Left ||
                      this == Start && layoutDirection == LayoutDirection.Ltr ||
                      this == End && layoutDirection == LayoutDirection.Rtl
              }

          private val AnimatedContentTransitionScope.SlideDirection.isRight: Boolean
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-552-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 552
    endLine: 586
    sha256: 3e82279643467cbfd2803cee9d248a21362b504b2201dfb884da2e55b5505a68
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              get() {
                  return this == Right ||
                      this == Start && layoutDirection == LayoutDirection.Rtl ||
                      this == End && layoutDirection == LayoutDirection.Ltr
              }

          private fun calculateOffset(fullSize: IntSize, currentSize: IntSize): IntOffset {
              return contentAlignment.align(fullSize, currentSize, LayoutDirection.Ltr)
          }

          /**
           * This defines a horizontal/vertical exit transition to completely slide out of the
           * [AnimatedContent] container. The offset amount is dynamically calculated based on the current
           * size of the [AnimatedContent] and the new target size. This offset gets passed to
           * [targetOffset] lambda. By default, [targetOffset] uses this offset as is, but it can be
           * customized to slide a distance based on the offset. [slideOutOfContainer] is a convenient
           * alternative to [slideOutHorizontally] and [slideOutVertically] when the incoming and outgoing
           * content differ in size. Otherwise, it would be equivalent to [slideOutHorizontally] and
           * [slideOutVertically] with an offset of the full width/height.
           *
           * [towards] specifies the slide direction. Content can be slided out of the container towards
           * [AnimatedContentTransitionScope.SlideDirection.Left],
           * [AnimatedContentTransitionScope.SlideDirection.Right],
           * [AnimatedContentTransitionScope.SlideDirection.Up] and
           * [AnimatedContentTransitionScope.SlideDirection.Down].
           *
           * [animationSpec] defines the animation that will be used to animate the slide-out.
           *
           * @sample androidx.compose.animation.samples.SlideIntoContainerSample
           * @see AnimatedContent
           * @see slideOutHorizontally
           * @see slideOutVertically
           */
          override fun slideOutOfContainer(
              towards: AnimatedContentTransitionScope.SlideDirection,
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-587-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 587
    endLine: 621
    sha256: 9974e1d3f62f10bc76854dc55de4fa6caad9c56afa3af409915a841f00b54b62
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              animationSpec: FiniteAnimationSpec<IntOffset>,
              targetOffset: (offsetForFullSlide: Int) -> Int,
          ): ExitTransition {
              return when {
                  // Note: targetSize could be 0 for empty composables
                  towards.isLeft ->
                      slideOutHorizontally(animationSpec) {
                          val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                          targetOffset.invoke(-calculateOffset(IntSize(it, it), targetSize).x - it)
                      }
                  towards.isRight ->
                      slideOutHorizontally(animationSpec) {
                          val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                          targetOffset.invoke(
                              -calculateOffset(IntSize(it, it), targetSize).x + targetSize.width
                          )
                      }
                  towards == Up ->
                      slideOutVertically(animationSpec) {
                          val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                          targetOffset.invoke(-calculateOffset(IntSize(it, it), targetSize).y - it)
                      }
                  towards == Down ->
                      slideOutVertically(animationSpec) {
                          val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                          targetOffset.invoke(
                              -calculateOffset(IntSize(it, it), targetSize).y + targetSize.height
                          )
                      }
                  else -> ExitTransition.None
              }
          }

          internal var measuredSize: IntSize by mutableStateOf(IntSize.Zero)
          internal val targetSizeMap = mutableScatterMapOf<S, State<IntSize>>()
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-622-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 622
    endLine: 656
    sha256: 3abdc2588848eb49701706621fac62c7ab7ad32495d6c76b3cc5c9a4e74f40ee
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          internal var animatedSize: State<IntSize>? = null

          // Current size of the container. If there's any size animation, the current size will be
          // read from the animation value, otherwise we'll use the current
          private val currentSize: IntSize
              get() = animatedSize?.value ?: measuredSize

          @Suppress("ComposableModifierFactory", "ModifierFactoryExtensionFunction")
          @Composable
          internal fun createSizeAnimationModifier(contentTransform: ContentTransform): Modifier {
              var shouldAnimateSize by remember(this) { mutableStateOf(false) }
              val sizeTransform = rememberUpdatedState(contentTransform.sizeTransform)
              if (transition.currentState == transition.targetState) {
                  shouldAnimateSize = false
              } else {
                  // TODO: CurrentSize is only relevant to enter/exit transition, not so much for sizeAnim
                  if (sizeTransform.value != null) {
                      shouldAnimateSize = true
                  }
              }
              val sizeAnimation: Transition<S>.DeferredAnimation<IntSize, AnimationVector2D>?
              return if (shouldAnimateSize) {
                      sizeAnimation = transition.createDeferredAnimation(IntSize.VectorConverter)
                      remember(sizeAnimation) {
                          (if (sizeTransform.value?.clip == false) Modifier else Modifier.clipToBounds())
                      }
                  } else {
                      sizeAnimation = null
                      animatedSize = null
                      Modifier
                  }
                  .then(
                      // Keep the SizeModifier in the chain and switch between active animating and
                      // passive
                      // observing based on sizeAnimation's value
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-657-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 657
    endLine: 691
    sha256: bda96143e10b77ffacf640c5b2dfacbad1676a3c16211638b28d593eec813db8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      SizeModifierElement(sizeAnimation, sizeTransform, this)
                  )
          }

          // This helps track the target measurable without affecting the placement order. Target
          // measurable needs to be measured first but placed last.
          internal class ChildData(isTarget: Boolean) : ParentDataModifier {
              // isTarget is read during measure. It is necessary to make this a MutableState
              // such that when the target changes, measure is triggered
              var isTarget by mutableStateOf(isTarget)
              var isPendingTarget by mutableStateOf(false)

              override fun Density.modifyParentData(parentData: Any?): Any {
                  return this@ChildData
              }
          }

          private class SizeModifierElement<S>(
              val sizeAnimation: Transition<S>.DeferredAnimation<IntSize, AnimationVector2D>?,
              val sizeTransform: State<SizeTransform?>,
              val scope: AnimatedContentTransitionScopeImpl<S>,
          ) : ModifierNodeElement<SizeModifierNode<S>>() {
              override fun create(): SizeModifierNode<S> {
                  return SizeModifierNode(sizeAnimation, sizeTransform, scope)
              }

              override fun hashCode(): Int {
                  return (31 * scope.hashCode() + sizeAnimation.hashCode()) * 31 +
                      sizeTransform.hashCode()
              }

              override fun equals(other: Any?): Boolean {
                  return other is SizeModifierElement<*> &&
                      other.sizeAnimation == sizeAnimation &&
                      other.sizeTransform == sizeTransform
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-692-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 692
    endLine: 726
    sha256: e940d2f4be2517a21f67c91923173ef9bd9bcff5888fc100d0b8183be80b145c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              }

              override fun update(node: SizeModifierNode<S>) {
                  node.sizeAnimation = sizeAnimation
                  node.sizeTransform = sizeTransform
                  node.scope = scope
              }

              override fun InspectorInfo.inspectableProperties() {
                  name = "sizeTransform"
                  properties["sizeAnimation"] = sizeAnimation
                  properties["sizeTransform"] = sizeTransform
                  properties["scope"] = scope
              }
          }

          private class SizeModifierNode<S>(
              var sizeAnimation: Transition<S>.DeferredAnimation<IntSize, AnimationVector2D>?,
              var sizeTransform: State<SizeTransform?>,
              var scope: AnimatedContentTransitionScopeImpl<S>,
          ) : LayoutModifierNodeWithPassThroughIntrinsics() {

              /**
               * Temporary state used to pass data from [measure] to the corresponding placement block in
               * the same frame. These are separated for lookahead and approach passes to avoid state
               * pollution between passes. References are NOT cleared after placement because placement
               * can be invoked multiple times without a new measure pass. Should not be used elsewhere.
               */
              private var lookaheadPlaceable: Placeable? = null
              private var approachPlaceable: Placeable? = null
              private var lookaheadSize: IntSize = IntSize.Zero
              private var approachSize: IntSize = IntSize.Zero

              private val lookaheadPlacementBlock: Placeable.PlacementScope.() -> Unit = {
                  val placeable = lookaheadPlaceable!!
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 71
    endLine: 105
    sha256: 786b7fdb32ab181b6eb5d58a8dcd7a8d5f25e7edfe2bfa85413af4a63f4097ad
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.unit.Constraints
      import androidx.compose.ui.unit.Density
      import androidx.compose.ui.unit.IntOffset
      import androidx.compose.ui.unit.IntSize
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.util.fastForEach
      import androidx.compose.ui.util.fastForEachIndexed
      import androidx.compose.ui.util.fastMaxOfOrNull

      internal const val AnimatedContentDebug = false

      private inline fun animatedContentDebug(message: () -> String) {
          if (AnimatedContentDebug) {
              println("AnimatedContent, ${message()}")
          }
      }

      /**
       * [AnimatedContent] is a container that automatically animates its content when [targetState]
       * changes. Its [content] for different target states is defined in a mapping between a target state
       * and a composable function.
       *
       * **IMPORTANT**: The `targetState` parameter for the [content] lambda should *always* be taken into
       * account in deciding what composable function to return as the content for that state. This is
       * critical to ensure a successful lookup of all the incoming and outgoing content during content
       * transform.
       *
       * When [targetState] changes, content for both new and previous [targetState] will be looked up
       * through the [content] lambda. They will go through a [ContentTransform] so that the new target
       * content can be animated in while the initial content animates out. Meanwhile the container will
       * animate its size as needed to accommodate the new content, unless [SizeTransform] is set to
       * `null`. Once the [ContentTransform] is finished, the outgoing content will be disposed.
       *
       * If [targetState] is expected to mutate frequently and not all mutations should be treated as
       * target state change, consider defining a mapping between [targetState] and a key in [contentKey].
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-727-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 727
    endLine: 761
    sha256: a441e220c64f7139de94e741af54077bf757103517950a91f409af5b68a6ad32
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  val measuredSize = lookaheadSize
                  val offset =
                      scope.contentAlignment.align(
                          IntSize(placeable.width, placeable.height),
                          measuredSize,
                          LayoutDirection.Ltr,
                      )
                  placeable.place(offset)
              }

              private val approachPlacementBlock: Placeable.PlacementScope.() -> Unit = {
                  val placeable = approachPlaceable!!
                  val measuredSize = approachSize
                  val offset =
                      scope.contentAlignment.align(
                          IntSize(placeable.width, placeable.height),
                          measuredSize,
                          LayoutDirection.Ltr,
                      )
                  placeable.place(offset)
              }
              // This is used to track the on-going size change so that when the target state changes,
              // we always start from the last seen size to the new target size to ensure continuity.
              private var lastSize: IntSize = UnspecifiedSize

              private fun lastContinuousSizeOrDefault(default: IntSize) =
                  if (lastSize == UnspecifiedSize) default else lastSize

              override fun onReset() {
                  super.onReset()
                  lastSize = UnspecifiedSize
              }

              override fun MeasureScope.measure(
                  measurable: Measurable,
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-762-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 762
    endLine: 796
    sha256: 1619485d54bb078e09b87883722cfd98488dfa4944c729f492b82181f5ab9a59
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  constraints: Constraints,
              ): MeasureResult {
                  val placeable = measurable.measure(constraints)
                  val measuredSize: IntSize
                  if (isLookingAhead) {
                      measuredSize = IntSize(placeable.width, placeable.height)
                  } else if (sizeAnimation == null) {
                      // Observing mode
                      measuredSize = IntSize(placeable.width, placeable.height)
                      lastSize = IntSize(placeable.width, placeable.height)
                  } else {
                      val currentSize = IntSize(placeable.width, placeable.height)
                      val size =
                          sizeAnimation!!.animate(
                              transitionSpec = {
                                  val initial =
                                      if (initialState == scope.initialState) {
                                          lastContinuousSizeOrDefault(currentSize)
                                      } else {
                                          scope.targetSizeMap[initialState]?.value ?: IntSize.Zero
                                      }
                                  val target = scope.targetSizeMap[targetState]?.value ?: IntSize.Zero
                                  sizeTransform.value?.createAnimationSpec(initial, target)
                                      ?: AnimatedContentDefaults.SizeAnimationSpec
                              }
                          ) {
                              // Animate from the approach size to the lookahead size.
                              if (it == scope.initialState) {
                                  lastContinuousSizeOrDefault(currentSize)
                              } else {
                                  scope.targetSizeMap[it]?.value ?: IntSize.Zero
                              }
                          }
                      scope.animatedSize = size
                      measuredSize = size.value
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-797-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 797
    endLine: 831
    sha256: f1f73d4a25d4b823452904142ecbc828f9694afe253d90849da885731ed14331
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      lastSize = size.value
                  }
                  if (isLookingAhead) {
                      lookaheadPlaceable = placeable
                      lookaheadSize = measuredSize
                      return layout(
                          measuredSize.width,
                          measuredSize.height,
                          placementBlock = lookaheadPlacementBlock,
                      )
                  } else {
                      approachPlaceable = placeable
                      approachSize = measuredSize
                      return layout(
                          measuredSize.width,
                          measuredSize.height,
                          placementBlock = approachPlacementBlock,
                      )
                  }
              }
          }
      }

      private val UnspecifiedSize: IntSize
          get() = IntSize(Int.MIN_VALUE, Int.MIN_VALUE)

      /**
       * The maximum number of interrupted states to keep in the composition tree at once.
       *
       * This limit is only applied to [DeferredTransition] based [AnimatedContent]. It ensures that the
       * most recent states in a transition chain (e.g. A -> B -> C) stay visible and finish their exit
       * animations gracefully, while preventing an infinite "pile-up" of scenes in the composition tree
       * during rapid interruptions.
       */
      private const val MaxInterruptionRetention = 3
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-832-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 832
    endLine: 866
    sha256: 1cbc0e30b641cf07c4c6e084ae87360a823795d3c4b641a311993416b1288a1c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      
      /**
       * An object that allows manual manipulation of both entering and exiting content during the
       * deferred phase (initiated by [DeferredTransitionState.defer]) of an [AnimatedContent] transition.
       *
       * Use [initialContentTransform] to define transformations for the exiting (initial) content,
       * [targetContentTransform] for the entering (target) content, and [sharedElementProgress] to
       * interpolate detached shared elements between their initial and target bounds.
       *
       * @param initialTransform The [MutableTransform] applied to the exiting (initial) content.
       * @param targetTransform The [MutableTransform] applied to the entering (target) content.
       * @see MutableTransform
       */
      public class MutableContentTransform(
          internal val initialTransform: MutableTransform,
          internal val targetTransform: MutableTransform,
      ) {
          @PublishedApi
          internal constructor(
              initialVeilMatchParentSize: Boolean,
              targetVeilMatchParentSize: Boolean,
              initialOffsetVelocityProvider: (() -> Offset)?,
              targetOffsetVelocityProvider: (() -> Offset)?,
          ) : this(
              initialTransform =
                  MutableTransform(initialVeilMatchParentSize, initialOffsetVelocityProvider),
              targetTransform = MutableTransform(targetVeilMatchParentSize, targetOffsetVelocityProvider),
          )

          /**
           * Define the manual transformation to apply to the exiting content during the deferred phase.
           *
           * @param block A lambda that applies transformations to the provided [TransformScope].
           */
          public fun initialContentTransform(block: TransformScope.(fullSize: IntSize) -> Unit) {
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-867-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 867
    endLine: 901
    sha256: d5ccf843d5f9a2aab30cc5e02f4d2d96c83f19aa5c5e74bc2af412fa36944b62
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              initialTransform.update(block)
          }

          /**
           * Define the manual transformation to apply to the entering content during the deferred phase.
           *
           * @param block A lambda that applies transformations to the provided [TransformScope].
           */
          public fun targetContentTransform(block: TransformScope.(fullSize: IntSize) -> Unit) {
              targetTransform.update(block)
          }

          /**
           * Configures the interpolation progress for shared elements configured with
           * [SharedTransitionScope.DeferredTransitionBehavior.SeekToTarget] via
           * [SharedTransitionScope.SharedContentConfig.deferredTransitionBehavior].
           *
           * During the deferred phase, these shared elements interpolate their bounds between their
           * initial (`0f`) and target (`1f`) bounds based on [progress] (clamped to `0f..1f`), rather
           * than remaining at their initial bounds (`0f`).
           *
           * @param progress lambda returning the current interpolation progress between `0f` and `1f`
           */
          public fun sharedElementProgress(progress: () -> Float) {
              initialTransform.sharedElementProgress(progress)
              targetTransform.sharedElementProgress(progress)
          }
      }

      /**
       * Creates a [MutableContentTransform] and applies the provided configuration [block].
       *
       * @param initialVeilMatchParentSize Whether the initial content's veil should match the parent
       *   size.
       * @param targetVeilMatchParentSize Whether the target content's veil should match the parent size.
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-902-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 902
    endLine: 936
    sha256: c03f3b0d349d0870fff9e78e0f60effb6c960751366933dbd99f3d89f50eee6e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param initialOffsetVelocityProvider The velocity of the offset change for the exiting content in
       *   pixels/sec. If `null`, the system will automatically calculate the velocity based on
       *   [TransformScope.offset] changes during the deferred phase.
       * @param targetOffsetVelocityProvider The velocity of the offset change for the entering content in
       *   pixels/sec. If `null`, the system will automatically calculate the velocity based on
       *   [TransformScope.offset] changes during the deferred phase.
       * @param block A configuration block to set up the transformations for initial and target content.
       */
      public inline fun MutableContentTransform(
          initialVeilMatchParentSize: Boolean = false,
          targetVeilMatchParentSize: Boolean = false,
          noinline initialOffsetVelocityProvider: (() -> Offset)? = null,
          noinline targetOffsetVelocityProvider: (() -> Offset)? = null,
          block: MutableContentTransform.() -> Unit = {},
      ): MutableContentTransform =
          MutableContentTransform(
                  initialVeilMatchParentSize = initialVeilMatchParentSize,
                  targetVeilMatchParentSize = targetVeilMatchParentSize,
                  initialOffsetVelocityProvider = initialOffsetVelocityProvider,
                  targetOffsetVelocityProvider = targetOffsetVelocityProvider,
              )
              .apply(block)

      /**
       * Receiver scope for content lambda for AnimatedContent. In this scope,
       * [transition][AnimatedVisibilityScope.transition] can be used to observe the state of the
       * transition, or to add more enter/exit transition for the content.
       */
      public sealed interface AnimatedContentScope : AnimatedVisibilityScope

      private class AnimatedContentScopeImpl
      internal constructor(animatedVisibilityScope: AnimatedVisibilityScope) :
          AnimatedContentScope, AnimatedVisibilityScope by animatedVisibilityScope

      /**
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-937-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 937
    endLine: 965
    sha256: 9455266086281aa9e972f785a8b564f43d985d39c8a2546aea4d15bd60733f6d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * [AnimatedContent] is a container that automatically animates its content when
       * [Transition.targetState] changes. Its [content] for different target states is defined in a
       * mapping between a target state and a composable function.
       *
       * **IMPORTANT**: The `targetState` parameter for the [content] lambda should *always* be taken into
       * account in deciding what composable function to return as the content for that state. This is
       * critical to ensure a successful lookup of all the incoming and outgoing content during content
       * transform.
       *
       * When [Transition.targetState] changes, content for both new and previous [targetState] will be
       * looked up through the [content] lambda. They will go through a [ContentTransform] so that the new
       * target content can be animated in while the initial content animates out. Meanwhile the container
       * will animate its size as needed to accommodate the new content, unless [SizeTransform] is set to
       * `null`. Once the [ContentTransform] is finished, the outgoing content will be disposed.
       *
       * If [Transition.targetState] is expected to mutate frequently and not all mutations should be
       * treated as target state change, consider defining a mapping between [Transition.targetState] and
       * a key in [contentKey]. As a result, transitions will be triggered when the resulting key changes.
       * In other words, there will be no animation when switching between [Transition.targetState]s that
       * share the same key. By default, the key will be the same as the [targetState] object.
       *
       * By default, the [ContentTransform] will be a delayed [fadeIn] of the target content and a delayed
       * [scaleIn] [togetherWith] a [fadeOut] of the initial content, using a [SizeTransform] to animate
       * any size change of the content. This behavior can be customized using [transitionSpec]. If
       * desired, different [ContentTransform]s can be defined for different pairs of initial content and
       * target content.
       *
       * [AnimatedContent] displays only the content for [Transition.targetState] when not animating.
       * However, during the transient content transform, there will be more than one sets of content
  - id: live-androidx-animation-animation-animation-animatedcontent-lines-966-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    revision: 2a557f0e20dbad3033b81022a291279effeead1d
    path: compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt
    startLine: 966
    endLine: 999
    sha256: 842d5a7f67e2ef34686cec8bb9176632f39493c3addbf61e20a04ac380b75ba3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * present in the [AnimatedContent] container. It may be sometimes desired to define the positional
       * relationship among different content and the style of overlap. This can be achieved by defining
       * [contentAlignment] and [zOrder][ContentTransform.targetContentZIndex]. By default,
       * [contentAlignment] aligns all content to [Alignment.TopStart], and the `zIndex` for all the
       * content is 0f. __Note__: The target content will always be placed last, therefore it will be on
       * top of all the other content unless `zIndex` is specified.
       *
       * Different content in [AnimatedContent] will have access to their own [AnimatedContentScope]. This
       * allows content to define more local enter/exit transitions via
       * [AnimatedContentScope.animateEnterExit] and [AnimatedContentScope.transition]. These custom
       * enter/exit animations will be triggered as the content enters/leaves the container.
       *
       * @param modifier is applied to the Layout created by [AnimatedContent], which houses all the
       *   animating contents.
       * @param transitionSpec specifies the enter/exit animations, as well as size animation (if
       *   applicable). By default, a [fadeIn] and [scaleIn] will be used for the entering content, and
       *   [fadeOut] for the exiting content. The [ContentTransform] returned by [transitionSpec] can be
       *   created using [togetherWith] with [EnterTransition] and [ExitTransition].
       * @param contentAlignment specifies the alignment of the animated content. By default, it'll be
       *   aligned to the top start of the container.
       * @param contentKey A key to identify the content.
       * @param content The composable function to render the content for a given state.
       * @sample androidx.compose.animation.samples.TransitionExtensionAnimatedContentSample
       * @see ContentTransform
       * @see AnimatedContentScope
       */
      @Composable
      public fun <S> Transition<S>.AnimatedContent(
          modifier: Modifier = Modifier,
          transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
              AnimatedContentDefaults.ContentTransform
          },
          contentAlignment: Alignment = Alignment.TopStart,
          contentKey: (targetState: S) -> Any? = { it },
compose:
  id: live-androidx-animation-animation-animation-animatedcontent
  artifact: androidx.compose.animation:animation
  fqn: androidx.compose.animation
  sections:
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1
      title: androidx.compose.animation AnimatedContent.kt source (lines 1–35)
      aliases:
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1000
      title: androidx.compose.animation AnimatedContent.kt source (lines 1000–1034)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.AnimatedContentScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1000-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1035
      title: androidx.compose.animation AnimatedContent.kt source (lines 1035–1063)
      aliases:
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.togetherWith
        - androidx.compose.animation.with
        - androidx.compose.animation.MutableContentTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1035-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-106
      title: androidx.compose.animation AnimatedContent.kt source (lines 106–140)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.togetherWith
        - androidx.compose.animation.AnimatedContentScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-106-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1064
      title: androidx.compose.animation AnimatedContent.kt source (lines 1064–1098)
      aliases:
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.AnimatedContentDefaults
        - androidx.compose.animation.AnimatedContentTransitionScope
        - androidx.compose.animation.MutableContentTransform
        - androidx.compose.animation.AnimatedContentScope
        - androidx.compose.animation.DeferredAnimatedContent
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1064-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1099
      title: androidx.compose.animation AnimatedContent.kt source (lines 1099–1133)
      aliases:
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.AnimatedContentDefaults
        - androidx.compose.animation.AnimatedContentTransitionScope
        - androidx.compose.animation.MutableContentTransform
        - androidx.compose.animation.AnimatedContentScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1099-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1134
      title: androidx.compose.animation AnimatedContent.kt source (lines 1134–1168)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1134-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1169
      title: androidx.compose.animation AnimatedContent.kt source (lines 1169–1203)
      aliases:
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1169-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1204
      title: androidx.compose.animation AnimatedContent.kt source (lines 1204–1238)
      aliases:
        - androidx.compose.animation.MutableContentTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1204-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1239
      title: androidx.compose.animation AnimatedContent.kt source (lines 1239–1273)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1239-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1274
      title: androidx.compose.animation AnimatedContent.kt source (lines 1274–1308)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1274-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1309
      title: androidx.compose.animation AnimatedContent.kt source (lines 1309–1343)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1309-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1344
      title: androidx.compose.animation AnimatedContent.kt source (lines 1344–1378)
      aliases:
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1344-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1379
      title: androidx.compose.animation AnimatedContent.kt source (lines 1379–1413)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1379-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-141
      title: androidx.compose.animation AnimatedContent.kt source (lines 141–175)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.AnimatedContentDefaults
        - androidx.compose.animation.with
        - androidx.compose.animation.AnimatedContentTransitionScope
        - androidx.compose.animation.AnimatedContentScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-141-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1414
      title: androidx.compose.animation AnimatedContent.kt source (lines 1414–1448)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1414-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1449
      title: androidx.compose.animation AnimatedContent.kt source (lines 1449–1483)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1449-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1484
      title: androidx.compose.animation AnimatedContent.kt source (lines 1484–1518)
      aliases:
        - androidx.compose.animation.AnimatedContent
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1484-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1519
      title: androidx.compose.animation AnimatedContent.kt source (lines 1519–1553)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1519-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-1554
      title: androidx.compose.animation AnimatedContent.kt source (lines 1554–1556)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-1554-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-176
      title: androidx.compose.animation AnimatedContent.kt source (lines 176–201)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-176-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-202
      title: androidx.compose.animation AnimatedContent.kt source (lines 202–236)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.AnimatedContentDefaults
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-202-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-237
      title: androidx.compose.animation AnimatedContent.kt source (lines 237–271)
      aliases:
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.AnimatedContentDefaults
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-237-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-272
      title: androidx.compose.animation AnimatedContent.kt source (lines 272–306)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.togetherWith
        - androidx.compose.animation.AnimatedContentDefaults
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-272-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-307
      title: androidx.compose.animation AnimatedContent.kt source (lines 307–341)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.togetherWith
        - androidx.compose.animation.with
        - androidx.compose.animation.AnimatedContentTransitionScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-307-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-342
      title: androidx.compose.animation AnimatedContent.kt source (lines 342–376)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-342-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-36
      title: androidx.compose.animation AnimatedContent.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-36-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-377
      title: androidx.compose.animation AnimatedContent.kt source (lines 377–411)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-377-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-412
      title: androidx.compose.animation AnimatedContent.kt source (lines 412–446)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.with
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-412-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-447
      title: androidx.compose.animation AnimatedContent.kt source (lines 447–481)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.AnimatedContentTransitionScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-447-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-482
      title: androidx.compose.animation AnimatedContent.kt source (lines 482–516)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.with
        - androidx.compose.animation.AnimatedContentTransitionScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-482-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-517
      title: androidx.compose.animation AnimatedContent.kt source (lines 517–551)
      aliases:
        - androidx.compose.animation.AnimatedContentTransitionScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-517-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-552
      title: androidx.compose.animation AnimatedContent.kt source (lines 552–586)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.with
        - androidx.compose.animation.AnimatedContentTransitionScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-552-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-587
      title: androidx.compose.animation AnimatedContent.kt source (lines 587–621)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-587-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-622
      title: androidx.compose.animation AnimatedContent.kt source (lines 622–656)
      aliases:
        - androidx.compose.animation.ContentTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-622-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-657
      title: androidx.compose.animation AnimatedContent.kt source (lines 657–691)
      aliases:
        - androidx.compose.animation.SizeTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-657-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-692
      title: androidx.compose.animation AnimatedContent.kt source (lines 692–726)
      aliases:
        - androidx.compose.animation.SizeTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-692-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-71
      title: androidx.compose.animation AnimatedContent.kt source (lines 71–105)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-71-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-727
      title: androidx.compose.animation AnimatedContent.kt source (lines 727–761)
      aliases: []
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-727-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-762
      title: androidx.compose.animation AnimatedContent.kt source (lines 762–796)
      aliases:
        - androidx.compose.animation.AnimatedContentDefaults
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-762-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-797
      title: androidx.compose.animation AnimatedContent.kt source (lines 797–831)
      aliases:
        - androidx.compose.animation.AnimatedContent
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-797-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-832
      title: androidx.compose.animation AnimatedContent.kt source (lines 832–866)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.MutableContentTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-832-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-867
      title: androidx.compose.animation AnimatedContent.kt source (lines 867–901)
      aliases:
        - androidx.compose.animation.with
        - androidx.compose.animation.MutableContentTransform
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-867-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-902
      title: androidx.compose.animation AnimatedContent.kt source (lines 902–936)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.MutableContentTransform
        - androidx.compose.animation.AnimatedContentScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-902-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-937
      title: androidx.compose.animation AnimatedContent.kt source (lines 937–965)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.SizeTransform
        - androidx.compose.animation.togetherWith
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-937-source
      relatedIds: []
    - id: live-androidx-animation-animation-animation-animatedcontent-lines-966
      title: androidx.compose.animation AnimatedContent.kt source (lines 966–999)
      aliases:
        - androidx.compose.animation.AnimatedContent
        - androidx.compose.animation.ContentTransform
        - androidx.compose.animation.togetherWith
        - androidx.compose.animation.AnimatedContentDefaults
        - androidx.compose.animation.with
        - androidx.compose.animation.AnimatedContentTransitionScope
        - androidx.compose.animation.AnimatedContentScope
      requires:
        - artifact: androidx.compose.animation:animation
          version: null
      sourceIds:
        - live-androidx-animation-animation-animation-animatedcontent-lines-966-source
      relatedIds: []
---

# androidx.compose.animation AnimatedContent.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt

## androidx.compose.animation AnimatedContent.kt source (lines 1–35)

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
@file:OptIn(InternalAnimationApi::class)

package androidx.compose.animation

import androidx.collection.mutableScatterMapOf
import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Down
import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.End
import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Left
import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Right
import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Start
import androidx.compose.animation.AnimatedContentTransitionScope.SlideDirection.Companion.Up
import androidx.compose.animation.core.AnimationVector2D
import androidx.compose.animation.core.DeferredTransition
import androidx.compose.animation.core.DeferredTransitionState
import androidx.compose.animation.core.FiniteAnimationSpec
import androidx.compose.animation.core.InternalAnimationApi
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.Transition
import androidx.compose.animation.core.VectorConverter
import androidx.compose.animation.core.VisibilityThreshold

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1000–1034)

    content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
) {
    AnimatedContentImpl(
        modifier = modifier,
        transitionSpec = transitionSpec,
        contentAlignment = contentAlignment,
        contentKey = contentKey,
        mutableTransformSpec = { null },
        content = content,
    )
}

/**
 * [AnimatedContent] is a container that automatically animates its content when
 * [Transition.targetState] changes. Its [content] for different target states is defined in a
 * mapping between a target state and a composable function.
 *
 * **IMPORTANT**: The `targetState` parameter for the [content] lambda should *always* be taken into
 * account in deciding what composable function to return as the content for that state. This is
 * critical to ensure a successful lookup of all the incoming and outgoing content during content
 * transform.
 *
 * When [Transition.targetState] changes, content for both new and previous [targetState] will be
 * looked up through the [content] lambda. They will go through a [ContentTransform] so that the new
 * target content can be animated in while the initial content animates out. Meanwhile the container
 * will animate its size as needed to accommodate the new content, unless [SizeTransform] is set to
 * `null`. Once the [ContentTransform] is finished, the outgoing content will be disposed.
 *
 * If [Transition.targetState] is expected to mutate frequently and not all mutations should be
 * treated as target state change, consider defining a mapping between [Transition.targetState] and
 * a key in [contentKey]. As a result, transitions will be triggered when the resulting key changes.
 * In other words, there will be no animation when switching between [Transition.targetState]s that
 * share the same key. By default, the key will be the same as the [targetState] object.
 *
 * @param modifier is applied to the Layout created by [AnimatedContent], which houses all the

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1000-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1035–1063)

 *   animating contents.
 * @param transitionSpec specifies the enter/exit animations, as well as size animation (if
 *   applicable). By default, a [fadeIn] and [scaleIn] will be used for the entering content, and
 *   [fadeOut] for the exiting content. The [ContentTransform] returned by [transitionSpec] can be
 *   created using [togetherWith] with [EnterTransition] and [ExitTransition].
 * @param contentAlignment specifies the alignment of the animated content. By default, it'll be
 *   aligned to the top start of the container.
 * @param contentKey A key to identify the content.
 * @param mutableTransformSpec A specification to control an optional manual transformation during
 *   the deferred phase (e.g., for predictive back gestures) before the main transition begins. This
 *   is only active if the [Transition] was created using [rememberDeferredTransition] with
 *   [DeferredTransitionState]. By default, this returns `null`, meaning no manual transformations
 *   are applied and properties remain at the transition's initial values during the deferred phase.
 *
 *   **Lifecycle:** The deferred phase starts when [DeferredTransitionState.defer] is called. It
 *   ends and the automatic transition begins when [DeferredTransitionState.animateTo] is called.
 *
 *   **Transformations:** During this phase, you can manually manipulate the entering and exiting
 *   content's transformations (via [MutableContentTransform]). When a [MutableContentTransform] is
 *   provided, properties that are not manually set default to their resting values during the
 *   deferred phase.
 *
 * **Handoff:** Once the transition starts, the manually applied transformations are seamlessly
 * handed off to the configured [transitionSpec]. For exiting content, a "sustain unless specified"
 * policy is applied: if an exit transition (e.g. `fadeOut`) is specified, the hand-off will animate
 * towards the target value of that transition. However, if no exit transition is specified for a
 * given property (e.g. `slideOut` is missing), that property will sustain its last manual value
 * until the entire transition completes.
 *

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1035-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 106–140)

 * As a result, transitions will be triggered when the resulting key changes. In other words, there
 * will be no animation when switching between [targetState]s that share the same key. By default,
 * the key will be the same as the [targetState] object.
 *
 * By default, the [ContentTransform] will be a delayed [fadeIn] of the target content and a delayed
 * [scaleIn] [togetherWith] a [fadeOut] of the initial content, using a [SizeTransform] to animate
 * any size change of the content. This behavior can be customized using [transitionSpec]. If
 * desired, different [ContentTransform]s can be defined for different pairs of initial content and
 * target content.
 *
 * [AnimatedContent] displays only the content for [targetState] when not animating. However, during
 * the transient content transform, there will be more than one set of content present in the
 * [AnimatedContent] container. It may be sometimes desired to define the positional relationship
 * among the different content and the overlap. This can be achieved by defining [contentAlignment]
 * and [zOrder][ContentTransform.targetContentZIndex]. By default, [contentAlignment] aligns all
 * content to [Alignment.TopStart], and the `zIndex` for all the content is 0f. __Note__: The target
 * content will always be placed last, therefore it will be on top of all the other content unless
 * `zIndex` is specified.
 *
 * Different content in [AnimatedContent] will have access to their own [AnimatedContentScope]. This
 * allows content to define more local enter/exit transitions via
 * [AnimatedContentScope.animateEnterExit] and [AnimatedContentScope.transition]. These custom
 * enter/exit animations will be triggered as the content enters/leaves the container.
 *
 * [label] is an optional parameter to differentiate from other animations in Android Studio.
 *
 * @sample androidx.compose.animation.samples.SimpleAnimatedContentSample
 *
 * Below is an example of customizing [transitionSpec] to imply a spatial relationship between the
 * content for different states:
 *
 * @sample androidx.compose.animation.samples.AnimateIncrementDecrementSample
 * @see ContentTransform
 * @see AnimatedContentScope
 */

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1064–1098)

 * *Note:* While in the deferred phase, entering content remains in the [EnterExitState.PreEnter]
 * state, and exiting content remains in the [EnterExitState.Visible] state.
 *
 * @param content The composable function to render the content for a given state.
 * @sample androidx.compose.animation.samples.DeferredAnimatedContentSample
 * @sample androidx.compose.animation.samples.TransitionExtensionAnimatedContentSample
 * @see ContentTransform
 * @see AnimatedContentScope
 */
@Composable
public fun <S> DeferredTransition<S>.DeferredAnimatedContent(
    modifier: Modifier = Modifier,
    transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
        AnimatedContentDefaults.ContentTransform
    },
    contentAlignment: Alignment = Alignment.TopStart,
    contentKey: (targetState: S) -> Any? = { it },
    mutableTransformSpec: AnimatedContentTransitionScope<S>.() -> MutableContentTransform? = {
        null
    },
    content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
) {
    AnimatedContentImpl(
        modifier = modifier,
        transitionSpec = transitionSpec,
        contentAlignment = contentAlignment,
        contentKey = contentKey,
        mutableTransformSpec = mutableTransformSpec,
        content = content,
    )
}

@Composable
internal fun <S> Transition<S>.AnimatedContentImpl(
    modifier: Modifier = Modifier,

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1064-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1099–1133)

    transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
        AnimatedContentDefaults.ContentTransform
    },
    contentAlignment: Alignment = Alignment.TopStart,
    contentKey: (targetState: S) -> Any? = { it },
    mutableTransformSpec: AnimatedContentTransitionScope<S>.() -> MutableContentTransform? = {
        null
    },
    content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
) {
    val layoutDirection = LocalLayoutDirection.current
    val rootScope =
        remember(this) {
            AnimatedContentTransitionScopeImpl(this, contentAlignment, layoutDirection)
        }
    // Content lambdas in contentMap are only rebuilt when a new state becomes visible, and they
    // used to capture the transitionSpec from the composition in which they were built. When an
    // ongoing transition is reversed without introducing a new state (e.g. a predictive back
    // gesture seeking back to the previous destination mid-transition), the enter/exit transitions
    // re-evaluated for already-visible content then came from that stale transitionSpec. For
    // example, Navigation ran the forward slideOutOfContainer for the exiting destination instead
    // of the predictive pop transition (b/553963040). Read the latest transitionSpec through a
    // State so that re-evaluated enter/exit transitions always use the current transitionSpec.
    val latestTransitionSpec = rememberUpdatedState(transitionSpec)
    // TODO: remove screen as soon as they are animated out
    val currentlyVisible = remember(this) { mutableStateListOf(currentState) }
    val contentMap =
        remember(this, pendingTargetState) { mutableScatterMapOf<S, @Composable() () -> Unit>() }
    // This is needed for tooling because it could change currentState directly,
    // as opposed to changing target only. When that happens we need to clear all the
    // visible content and only display the content for the new current state and target state.
    if (!currentlyVisible.contains(currentState)) {
        currentlyVisible.clear()
        currentlyVisible.add(currentState)
    }

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1099-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1134–1168)

    animatedContentDebug {
        "Composing AnimatedContent. targetState: $targetState, currentState: ${currentState},"
    }
    if (currentState == targetState && pendingTargetState == null) {
        if (currentlyVisible.size != 1 || currentlyVisible[0] != currentState) {
            currentlyVisible.clear()
            currentlyVisible.add(currentState)
        }
        if (contentMap.size != 1 || contentMap.containsKey(currentState)) {
            contentMap.clear()
        }
        // TODO: Do we want to support changing contentAlignment amid animation?
        rootScope.contentAlignment = contentAlignment
        rootScope.layoutDirection = layoutDirection
    }

    pendingTargetState?.let { pendingTargetState ->
        if (pendingTargetState != currentState) {
            val pendingKey = contentKey(pendingTargetState)
            if (pendingKey != contentKey(targetState)) {
                // Replace the target with the same key if any
                val id = currentlyVisible.indexOfFirst { contentKey(it) == pendingKey }
                if (id == -1) {
                    currentlyVisible.add(pendingTargetState)
                } else if (currentlyVisible[id] != pendingTargetState) {
                    currentlyVisible[id] = pendingTargetState
                }
            }
        }
    }

    // Currently visible list always keeps the targetState at the end of the list, unless it's
    // already in the list in the case of interruption. This makes the composable associated with
    // the targetState get placed last, so the target composable will be displayed on top of
    // content associated with other states, unless zIndex is specified.

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1134-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1169–1203)

    if (currentState != targetState) {
        val id = currentlyVisible.indexOfFirst { contentKey(it) == contentKey(targetState) }
        if (id == -1) {
            animatedContentDebug {
                "Added new targetState: $targetState, " + "contentKey: ${contentKey(targetState)}"
            }
            currentlyVisible.add(targetState)
        } else if (currentlyVisible[id] != targetState || id != currentlyVisible.size - 1) {
            if (targetState != currentlyVisible[id]) {
                animatedContentDebug {
                    "Replaced state: ${currentlyVisible[id]} with targetState: $targetState, " +
                        "due to the same contentKey: ${contentKey(targetState)}"
                }
            }
            currentlyVisible.removeAt(id)
            currentlyVisible.add(targetState)
        }
    }

    val localPendingTargetState = pendingTargetState
    val pendingScope =
        remember(localPendingTargetState) {
            localPendingTargetState?.let {
                PendingAnimatedContentTransitionScope(
                    delegate = rootScope,
                    overrideInitialState = this@AnimatedContentImpl.targetState,
                    overrideTargetState = it,
                )
            }
        }
    val mutableContentTransformData =
        remember(pendingScope, mutableTransformSpec) {
            pendingScope?.run {
                if (contentKey(initialState) != contentKey(targetState)) {
                    mutableTransformSpec()

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1169-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1204–1238)

                } else {
                    MutableContentTransform()
                }
            }
        }
    if (
        targetState !in contentMap ||
            currentState !in contentMap ||
            (localPendingTargetState != null && localPendingTargetState !in contentMap)
    ) {
        contentMap.clear()
        currentlyVisible.toList().fastForEach { stateForContent ->
            contentMap[stateForContent] = {
                // Tracks whether specOnEnter was (re)computed in this composition, in which case it
                // already reflects the latest transitionSpec and `enter` below doesn't need to
                // invoke transitionSpec again (which may have side effects or be expensive).
                var specOnEnterComputed = false
                val specOnEnter =
                    remember(stateForContent == pendingTargetState) {
                        specOnEnterComputed = true
                        if (stateForContent == pendingTargetState && pendingScope != null) {
                            latestTransitionSpec.value.invoke(pendingScope)
                        } else if (
                            stateForContent != segment.initialState &&
                                stateForContent != segment.targetState
                        ) {
                            latestTransitionSpec.value.invoke(
                                PendingAnimatedContentTransitionScope(
                                    rootScope,
                                    segment.initialState,
                                    stateForContent,
                                )
                            )
                        } else {
                            latestTransitionSpec.value.invoke(rootScope)

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1204-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1239–1273)

                        }
                    }
                // Re-evaluate the enter transition whenever this content becomes the target of a
                // new segment, e.g. when a reversed transition brings exiting content back.
                // specOnEnter is only computed when the content is first composed (or becomes the
                // pending target), so without this, content returning to view during a predictive
                // back gesture started mid-transition kept its original enter transition instead
                // of the predictive pop transition (b/553963040). specOnEnter is intentionally
                // kept as is, because it also determines the zIndex of content that's already
                // placed, which Navigation relies on to track z-order across interruptions; this
                // only affects how the content animates back into view.
                val enter =
                    remember(
                        segment.targetState == stateForContent,
                        stateForContent == pendingTargetState,
                    ) {
                        if (
                            !specOnEnterComputed &&
                                segment.targetState == stateForContent &&
                                segment.initialState != stateForContent &&
                                stateForContent != pendingTargetState
                        ) {
                            latestTransitionSpec.value.invoke(rootScope).targetContentEnter
                        } else {
                            specOnEnter.targetContentEnter
                        }
                    }
                // NOTE: enter and exit for this AnimatedVisibility will be using different spec,
                // naturally.
                val exit =
                    remember(
                        segment.targetState == stateForContent,
                        stateForContent == pendingTargetState,
                    ) {
                        if (

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1239-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1274–1308)

                            segment.targetState == stateForContent ||
                                (stateForContent == pendingTargetState && pendingScope != null)
                        ) {
                            ExitTransition.None
                        } else if (
                            stateForContent != segment.initialState &&
                                stateForContent != segment.targetState
                        ) {
                            latestTransitionSpec.value
                                .invoke(
                                    PendingAnimatedContentTransitionScope(
                                        rootScope,
                                        stateForContent,
                                        segment.initialState,
                                    )
                                )
                                .initialContentExit
                        } else {
                            latestTransitionSpec.value.invoke(rootScope).initialContentExit
                        }
                    }
                val childData = remember {
                    AnimatedContentTransitionScopeImpl.ChildData(stateForContent == targetState)
                }
                // TODO: Will need a custom impl of this to: 1) get the signal for when
                // the animation is finished, 2) get the target size properly
                AnimatedEnterExitImpl(
                    this@AnimatedContentImpl,
                    { it == stateForContent },
                    enter = enter,
                    exit = exit,
                    modifier =
                        ZIndexModifierElement(specOnEnter.targetContentZIndex, stateForContent)
                            .then(
                                childData.apply {

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1274-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1309–1343)

                                    isTarget = stateForContent == targetState
                                    val contentKey = contentKey(stateForContent)
                                    isPendingTarget =
                                        localPendingTargetState != null &&
                                            contentKey == contentKey(localPendingTargetState) &&
                                            contentKey != contentKey(targetState) &&
                                            contentKey != contentKey(currentState)
                                }
                            ),
                    shouldDisposeBlock = { currentState, targetState ->
                        currentState == EnterExitState.PostExit &&
                            targetState == EnterExitState.PostExit &&
                            !exit.config.hold
                    },
                    mutableTransformData =
                        mutableContentTransformData?.let { transform ->
                            when (stateForContent) {
                                pendingTargetState -> transform.targetTransform
                                targetState -> transform.initialTransform
                                else -> null
                            }
                        },
                    forceVisible =
                        this@AnimatedContentImpl is DeferredTransition &&
                            currentlyVisible.indexOf(stateForContent).let { index ->
                                index >= 0 &&
                                    index >= currentlyVisible.size - MaxInterruptionRetention
                            },
                ) {
                    // TODO: Should Transition.AnimatedVisibility have an end listener?
                    DisposableEffect(this, stateForContent) {
                        onDispose {
                            currentlyVisible.remove(stateForContent)
                            rootScope.targetSizeMap.remove(stateForContent)
                        }

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1309-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1344–1378)

                    }
                    rootScope.targetSizeMap[stateForContent] =
                        (this as AnimatedVisibilityScopeImpl).targetSize
                    with(remember { AnimatedContentScopeImpl(this) }) { content(stateForContent) }
                }
            }
        }
    }
    val contentTransform =
        remember(pendingScope, rootScope, segment) {
            transitionSpec(pendingScope ?: rootScope).also {
                animatedContentDebug { "transitionSpec changed to ${it.toDebugString()}" }
            }
        }
    val sizeModifier = rootScope.createSizeAnimationModifier(contentTransform)
    Layout(
        modifier = modifier.then(sizeModifier),
        content = {
            currentlyVisible.toList().fastForEach {
                key(contentKey(it)) { contentMap[it]?.invoke() }
            }
        },
        measurePolicy = remember { AnimatedContentMeasurePolicy(rootScope) },
    )
}

private class AnimatedContentMeasurePolicy(val rootScope: AnimatedContentTransitionScopeImpl<*>) :
    MeasurePolicy {

    // Temporary state used to pass data from measure to the corresponding placement block in the
    // same frame. These are separated for lookahead and approach passes to avoid state pollution
    // between passes. References are not cleared after placement because placement can be invoked
    // multiple times without a new measure pass.
    private var lookaheadPlaceables: Array<Placeable?>? = null
    private var approachPlaceables: Array<Placeable?>? = null

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1344-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1379–1413)

    private var lookaheadMaxWidth: Int = 0
    private var approachMaxWidth: Int = 0
    private var lookaheadMaxHeight: Int = 0
    private var approachMaxHeight: Int = 0

    private val lookaheadPlacementBlock: Placeable.PlacementScope.() -> Unit = {
        val placeables = lookaheadPlaceables!!
        val maxWidth = lookaheadMaxWidth
        val maxHeight = lookaheadMaxHeight

        for (placeable in placeables) {
            placeable?.let {
                val offset =
                    rootScope.contentAlignment.align(
                        IntSize(it.width, it.height),
                        IntSize(maxWidth, maxHeight),
                        LayoutDirection.Ltr,
                    )
                it.place(offset.x, offset.y)
            }
        }
    }

    private val approachPlacementBlock: Placeable.PlacementScope.() -> Unit = {
        val placeables = approachPlaceables!!
        val maxWidth = approachMaxWidth
        val maxHeight = approachMaxHeight

        for (placeable in placeables) {
            placeable?.let {
                val offset =
                    rootScope.contentAlignment.align(
                        IntSize(it.width, it.height),
                        IntSize(maxWidth, maxHeight),
                        LayoutDirection.Ltr,

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1379-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 141–175)

@Composable
public fun <S> AnimatedContent(
    targetState: S,
    modifier: Modifier = Modifier,
    transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
        AnimatedContentDefaults.ContentTransform
    },
    contentAlignment: Alignment = Alignment.TopStart,
    label: String = "AnimatedContent",
    contentKey: (targetState: S) -> Any? = { it },
    content: @Composable() AnimatedContentScope.(targetState: S) -> Unit,
) {
    val transition = updateTransition(targetState = targetState, label = label)
    transition.AnimatedContent(
        modifier,
        transitionSpec,
        contentAlignment,
        contentKey,
        content = content,
    )
}

/**
 * [ContentTransform] defines how the target content (i.e. content associated with target state)
 * enters [AnimatedContent] and how the initial content disappears.
 *
 * [targetContentEnter] defines the enter transition for the content associated with the new target
 * state. It can be a combination of [fadeIn], [slideIn]/[slideInHorizontally]
 * /[slideInVertically]/[AnimatedContentTransitionScope.slideIntoContainer], and expand. Similarly,
 * [initialContentExit] supports a combination of [ExitTransition] for animating out the initial
 * content (i.e. outgoing content). If the initial content and target content are of different size,
 * the [sizeTransform] will be triggered unless it's explicitly set to `null`.
 * [AnimatedContentTransitionScope.slideIntoContainer] and
 * [AnimatedContentTransitionScope.slideOutOfContainer] can provide container-size-aware sliding in
 * from the edge of the container, or sliding out to the edge of the container.

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1414–1448)

                    )
                it.place(offset.x, offset.y)
            }
        }
    }

    override fun MeasureScope.measure(
        measurables: List<Measurable>,
        constraints: Constraints,
    ): MeasureResult {
        rootScope.contentAlignment // Trigger read in measure to force remeasure on alignment change
        val placeables = arrayOfNulls<Placeable>(measurables.size)
        var targetSize = IntSize.Zero
        // Measure the target composable first (but place it on top unless zIndex is specified)
        measurables.fastForEachIndexed { index, measurable ->
            if (
                (measurable.parentData as? AnimatedContentTransitionScopeImpl.ChildData)
                    ?.isTarget == true
            ) {
                placeables[index] =
                    measurable.measure(constraints).also {
                        targetSize = IntSize(it.width, it.height)
                    }
            }
        }
        // Measure the non-target composables after target, since these have no impact on
        // container size in the size animation.
        measurables.fastForEachIndexed { index, measurable ->
            if (placeables[index] == null) {
                placeables[index] = measurable.measure(constraints)
            }
        }
        val (maxWidth, maxHeight) =
            if (isLookingAhead) {
                targetSize.width to targetSize.height

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1414-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1449–1483)

            } else {
                var maxW = 0
                var maxH = 0

                // Single loop for both width and height
                for (i in placeables.indices) {
                    val placeable = placeables[i] ?: continue // Skip nulls immediately

                    val data =
                        measurables[i].parentData as? AnimatedContentTransitionScopeImpl.ChildData
                    if (data?.isPendingTarget != true) {
                        if (placeable.width > maxW) maxW = placeable.width
                        if (placeable.height > maxH) maxH = placeable.height
                    }
                }
                maxW to maxH
            }
        if (!isLookingAhead) {
            // update currently measured size only during approach
            rootScope.measuredSize = IntSize(maxWidth, maxHeight)

            // Position the children.
            approachPlaceables = placeables
            approachMaxWidth = maxWidth
            approachMaxHeight = maxHeight
            return layout(maxWidth, maxHeight, placementBlock = approachPlacementBlock)
        } else {
            // Position the children.
            lookaheadPlaceables = placeables
            lookaheadMaxWidth = maxWidth
            lookaheadMaxHeight = maxHeight
            return layout(maxWidth, maxHeight, placementBlock = lookaheadPlacementBlock)
        }
    }


Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1449-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1484–1518)

    override fun IntrinsicMeasureScope.minIntrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
    ) = measurables.fastMaxOfOrNull { it.minIntrinsicWidth(height) } ?: 0

    override fun IntrinsicMeasureScope.minIntrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,
    ) = measurables.fastMaxOfOrNull { it.minIntrinsicHeight(width) } ?: 0

    override fun IntrinsicMeasureScope.maxIntrinsicWidth(
        measurables: List<IntrinsicMeasurable>,
        height: Int,
    ) = measurables.fastMaxOfOrNull { it.maxIntrinsicWidth(height) } ?: 0

    override fun IntrinsicMeasureScope.maxIntrinsicHeight(
        measurables: List<IntrinsicMeasurable>,
        width: Int,
    ) = measurables.fastMaxOfOrNull { it.maxIntrinsicHeight(width) } ?: 0
}

/**
 * A [ModifierNodeElement] that creates and updates a [ZIndexModifierNode] to apply z-index to the
 * content in [AnimatedContent]. This is used to avoid multiple allocations of `Modifier.layout`
 * lambdas.
 */
private class ZIndexModifierElement(val zIndex: Float, val stateForContent: Any?) :
    ModifierNodeElement<ZIndexModifierNode>() {
    override fun create(): ZIndexModifierNode = ZIndexModifierNode(zIndex, stateForContent)

    override fun update(node: ZIndexModifierNode) {
        node.zIndex = zIndex
        node.stateForContent = stateForContent
    }


Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1484-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1519–1553)

    override fun equals(other: Any?): Boolean =
        other is ZIndexModifierElement &&
            other.zIndex == zIndex &&
            other.stateForContent == stateForContent

    override fun hashCode(): Int {
        var result = zIndex.hashCode()
        result = 31 * result + (stateForContent?.hashCode() ?: 0)
        return result
    }

    override fun InspectorInfo.inspectableProperties() {
        name = "targetContentZIndex"
        properties["zIndex"] = zIndex
        properties["stateForContent"] = stateForContent
    }
}

/**
 * A [LayoutModifierNode] that applies the specified [zIndex] during placement. This avoids
 * allocating a lambda on every placement pass.
 */
private class ZIndexModifierNode(var zIndex: Float, var stateForContent: Any?) :
    LayoutModifierNode, Modifier.Node() {
    override fun MeasureScope.measure(
        measurable: Measurable,
        constraints: Constraints,
    ): MeasureResult {
        val placeable = measurable.measure(constraints)
        return layout(placeable.width, placeable.height) {
            animatedContentDebug {
                "Placing content for state: $stateForContent at zIndex = $zIndex"
            }
            placeable.place(0, 0, zIndex = zIndex)
        }

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1519-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 1554–1556)

    }
}


Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-1554-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 176–201)

 *
 * [ContentTransform] supports the zIndex definition when the content enters the [AnimatedContent]
 * container via [targetContentZIndex]. By default, all content has a `0f` zIndex. Among content
 * with the same zIndex, the incoming target content will be on top, as it will be placed last.
 * However, this may not always be desired. zIndex can be specified to change that order. The
 * content with higher zIndex guarantee to be placed on top of content with lower zIndex.
 *
 * [sizeTransform] manages the expanding and shrinking of the container if there is any size change
 * as new content enters the [AnimatedContent] and old content leaves. Unlike [AnimatedVisibility],
 * for [AnimatedContent] it is generally more predictable to manage the size of the container using
 * [SizeTransform] than influencing the size using [expandIn]/[expandHorizontally]/[shrinkOut], etc
 * for each content. By default, [spring] will be used to animate any size change, and
 * [AnimatedContent] will be clipped to the animated size. Both can be customized by supplying a
 * different [SizeTransform]. If no size animation is desired, [sizeTransform] can be set to `null`.
 *
 * @property targetContentEnter The [EnterTransition] that defines how the content associated with
 *   the new target state enters the [AnimatedContent] container.
 * @property initialContentExit The [ExitTransition] that defines how the initial (i.e. outgoing)
 *   content leaves the [AnimatedContent] container.
 * @param targetContentZIndex This describes the zIndex of the new target content as it enters the
 *   container. It defaults to 0f. Content with higher zIndex will be drawn over lower `zIndex`ed
 *   content. Among content with the same index, the target content will be placed on top.
 * @param sizeTransform [sizeTransform] manages the expanding and shrinking of the container if
 *   there is any size change as new content enters the [AnimatedContent] and old content leaves. By
 *   default, [spring] will be used to animate any size change, and [AnimatedContent] will be
 *   clipped to the animated size. Both can be customized by supplying a different [SizeTransform].

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 202–236)

 *   If no size animation is desired, [sizeTransform] can be set to `null`.
 * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
 * @see SizeTransform
 * @see EnterTransition
 * @see ExitTransition
 * @see AnimatedContent
 */
public class ContentTransform(
    public val targetContentEnter: EnterTransition,
    public val initialContentExit: ExitTransition,
    targetContentZIndex: Float = 0f,
    sizeTransform: SizeTransform? = AnimatedContentDefaults.SizeTransform,
) {
    /**
     * This describes the `zIndex` of the new target content as it enters the container. It defaults
     * to 0f. Content with higher `zIndex` will be drawn over lower `zIndex`ed content. Among
     * content with the same index, the target content will be placed on top.
     */
    public var targetContentZIndex: Float by mutableFloatStateOf(targetContentZIndex)

    /**
     * [sizeTransform] manages the expanding and shrinking of the container if there is any size
     * change as new content enters the [AnimatedContent] and old content leaves. By default,
     * [spring] will be used to animate any size change, and [AnimatedContent] will be clipped to
     * the animated size. Both can be customized by supplying a different [SizeTransform]. If no
     * size animation is desired, [sizeTransform] can be set to `null`.
     */
    public var sizeTransform: SizeTransform? = sizeTransform
        internal set
}

internal fun ContentTransform.toDebugString(): String {
    return "ContentTransform(targetContentEnter=$targetContentEnter, " +
        "initialContentExit=$initialContentExit, " +
        "targetContentZIndex=$targetContentZIndex, " +

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-202-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 237–271)

        "sizeTransform=$sizeTransform)"
}

/**
 * This creates a [SizeTransform] with the provided [clip] and [sizeAnimationSpec]. By default,
 * [clip] will be true. This means during the size animation, the content will be clipped to the
 * animated size. [sizeAnimationSpec] defaults to return a [spring] animation.
 *
 * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
 */
public fun SizeTransform(
    clip: Boolean = true,
    sizeAnimationSpec: (initialSize: IntSize, targetSize: IntSize) -> FiniteAnimationSpec<IntSize> =
        { _, _ ->
            AnimatedContentDefaults.SizeAnimationSpec
        },
): SizeTransform = SizeTransformImpl(clip, sizeAnimationSpec)

/**
 * [SizeTransform] defines how to transform from one size to another when the size of the content
 * changes. When [clip] is true, the content will be clipped to the animation size.
 * [createAnimationSpec] specifies the animation spec for the size animation based on the initial
 * and target size.
 *
 * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
 */
public interface SizeTransform {
    /** Whether the content should be clipped using the animated size. */
    public val clip: Boolean

    /**
     * This allows [FiniteAnimationSpec] to be defined based on the [initialSize] before the size
     * animation and the [targetSize] of the animation.
     */
    public fun createAnimationSpec(

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-237-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 272–306)

        initialSize: IntSize,
        targetSize: IntSize,
    ): FiniteAnimationSpec<IntSize>
}

/** Private implementation of SizeTransform interface. */
private class SizeTransformImpl(
    override val clip: Boolean = true,
    val sizeAnimationSpec:
        (initialSize: IntSize, targetSize: IntSize) -> FiniteAnimationSpec<IntSize>,
) : SizeTransform {
    override fun createAnimationSpec(
        initialSize: IntSize,
        targetSize: IntSize,
    ): FiniteAnimationSpec<IntSize> = sizeAnimationSpec(initialSize, targetSize)

    override fun toString(): String {
        return "SizeTransform(clip=$clip)"
    }
}

/**
 * This creates a [ContentTransform] using the provided [EnterTransition] and [exit], where the
 * enter and exit transition will be running simultaneously. For example:
 *
 * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
 */
public infix fun EnterTransition.togetherWith(exit: ExitTransition): ContentTransform =
    ContentTransform(this, exit)

/** Contains default values used throughout [AnimatedContent]. */
public object AnimatedContentDefaults {
    /** Default animation spec used for size animation in [SizeTransform]. */
    public val SizeAnimationSpec: FiniteAnimationSpec<IntSize> =
        spring(

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-272-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 307–341)

            stiffness = Spring.StiffnessMediumLow,
            visibilityThreshold = IntSize.VisibilityThreshold,
        )

    /** Default [SizeTransform] used in [ContentTransform]. */
    public val SizeTransform: SizeTransform = SizeTransform()

    /** Default [ContentTransform] used in [AnimatedContent] if none is specified. */
    public val ContentTransform: ContentTransform =
        (fadeIn(animationSpec = tween(220, delayMillis = 90)) +
                scaleIn(initialScale = 0.92f, animationSpec = tween(220, delayMillis = 90)))
            .togetherWith(fadeOut(animationSpec = tween(90)))
}

@Deprecated(
    "Infix fun EnterTransition.with(ExitTransition) has been renamed to togetherWith",
    ReplaceWith("togetherWith(exit)"),
    level = DeprecationLevel.HIDDEN,
)
public infix fun EnterTransition.with(exit: ExitTransition): ContentTransform =
    ContentTransform(this, exit)

/**
 * [AnimatedContentTransitionScope] provides functions that are convenient and only applicable in
 * the context of [AnimatedContent], such as [slideIntoContainer] and [slideOutOfContainer].
 */
public sealed interface AnimatedContentTransitionScope<S> : Transition.Segment<S> {
    /**
     * Customizes the [SizeTransform] of a given [ContentTransform]. For example:
     *
     * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
     */
    public infix fun ContentTransform.using(sizeTransform: SizeTransform?): ContentTransform

    /**

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-307-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 342–376)

     * [SlideDirection] defines the direction of the slide in/out for [slideIntoContainer] and
     * [slideOutOfContainer]. The supported directions are: [Left], [Right], [Up] and [Down].
     */
    @Immutable
    @kotlin.jvm.JvmInline
    public value class SlideDirection internal constructor(private val value: Int) {
        public companion object {
            public val Left: SlideDirection
                get() = SlideDirection(0)

            public val Right: SlideDirection
                get() = SlideDirection(1)

            public val Up: SlideDirection
                get() = SlideDirection(2)

            public val Down: SlideDirection
                get() = SlideDirection(3)

            public val Start: SlideDirection
                get() = SlideDirection(4)

            public val End: SlideDirection
                get() = SlideDirection(5)
        }

        override fun toString(): String {
            return when (this) {
                Left -> "Left"
                Right -> "Right"
                Up -> "Up"
                Down -> "Down"
                Start -> "Start"
                End -> "End"
                else -> "Invalid"

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-342-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 36–70)

import androidx.compose.animation.core.createDeferredAnimation
import androidx.compose.animation.core.rememberDeferredTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.core.updateTransition
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.State
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.layout.IntrinsicMeasurable
import androidx.compose.ui.layout.IntrinsicMeasureScope
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.layout.Measurable
import androidx.compose.ui.layout.MeasurePolicy
import androidx.compose.ui.layout.MeasureResult
import androidx.compose.ui.layout.MeasureScope
import androidx.compose.ui.layout.ParentDataModifier
import androidx.compose.ui.layout.Placeable
import androidx.compose.ui.layout.layout
import androidx.compose.ui.node.LayoutModifierNode
import androidx.compose.ui.node.ModifierNodeElement
import androidx.compose.ui.platform.InspectorInfo
import androidx.compose.ui.platform.LocalLayoutDirection

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 377–411)

            }
        }
    }

    /**
     * This defines a horizontal/vertical slide-in that is specific to [AnimatedContent] from the
     * edge of the container. The offset amount is dynamically calculated based on the current size
     * of the [AnimatedContent] and its content alignment. This offset (may be positive or negative
     * based on the direction of the slide) is then passed to [initialOffset]. By default,
     * [initialOffset] will be using the offset calculated from the system to slide the content in.
     * [slideIntoContainer] is a convenient alternative to [slideInHorizontally] and
     * [slideInVertically] when the incoming and outgoing content differ in size. Otherwise, it
     * would be equivalent to [slideInHorizontally] and [slideInVertically] with an offset of the
     * full width/height.
     *
     * [towards] specifies the slide direction. Content can be slided into the container towards
     * [SlideDirection.Left], [SlideDirection.Right], [SlideDirection.Up] and [SlideDirection.Down].
     *
     * [animationSpec] defines the animation that will be used to animate the slide-in.
     *
     * @sample androidx.compose.animation.samples.SlideIntoContainerSample
     * @see AnimatedContent
     * @see slideInHorizontally
     * @see slideInVertically
     */
    public fun slideIntoContainer(
        towards: SlideDirection,
        animationSpec: FiniteAnimationSpec<IntOffset> =
            spring(visibilityThreshold = IntOffset.VisibilityThreshold),
        initialOffset: (offsetForFullSlide: Int) -> Int = { it },
    ): EnterTransition

    /**
     * This defines a horizontal/vertical exit transition to completely slide out of the
     * [AnimatedContent] container. The offset amount is dynamically calculated based on the current

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-377-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 412–446)

     * size of the [AnimatedContent] and the new target size. This offset gets passed to
     * [targetOffset] lambda. By default, [targetOffset] uses this offset as is, but it can be
     * customized to slide a distance based on the offset. [slideOutOfContainer] is a convenient
     * alternative to [slideOutHorizontally] and [slideOutVertically] when the incoming and outgoing
     * content differ in size. Otherwise, it would be equivalent to [slideOutHorizontally] and
     * [slideOutVertically] with an offset of the full width/height.
     *
     * [towards] specifies the slide direction. Content can be slided out of the container towards
     * [SlideDirection.Left], [SlideDirection.Right], [SlideDirection.Up] and [SlideDirection.Down].
     *
     * [animationSpec] defines the animation that will be used to animate the slide-out.
     *
     * @sample androidx.compose.animation.samples.SlideIntoContainerSample
     * @see AnimatedContent
     * @see slideOutHorizontally
     * @see slideOutVertically
     */
    public fun slideOutOfContainer(
        towards: SlideDirection,
        animationSpec: FiniteAnimationSpec<IntOffset> =
            spring(visibilityThreshold = IntOffset.VisibilityThreshold),
        targetOffset: (offsetForFullSlide: Int) -> Int = { it },
    ): ExitTransition

    /**
     * [KeepUntilTransitionsFinished] defers the disposal of the exiting content till both enter and
     * exit transitions have finished. It can be combined with other [ExitTransition]s using
     * [+][ExitTransition.plus].
     *
     * **Important**: [KeepUntilTransitionsFinished] works the best when the
     * [zIndex][ContentTransform.targetContentZIndex] for the incoming and outgoing content are
     * specified. Otherwise, if the content gets interrupted from entering and switching to exiting
     * using [KeepUntilTransitionsFinished], the holding pattern may render exiting content on top
     * of the entering content, unless the z-order is specified.
     *

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-412-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 447–481)

     * @sample androidx.compose.animation.samples.SlideIntoContainerSample
     */
    @Suppress("EXTENSION_SHADOWED_BY_MEMBER")
    public val ExitTransition.Companion.KeepUntilTransitionsFinished: ExitTransition
        get() = KeepUntilTransitionsFinished

    /** This returns the [Alignment] specified on [AnimatedContent]. */
    public val contentAlignment: Alignment
}

internal class PendingAnimatedContentTransitionScope<S>(
    delegate: AnimatedContentTransitionScope<S>,
    val overrideInitialState: S,
    val overrideTargetState: S,
) : AnimatedContentTransitionScope<S> by delegate {
    override val initialState: S
        get() = overrideInitialState

    override val targetState: S
        get() = overrideTargetState
}

internal class AnimatedContentTransitionScopeImpl<S>
internal constructor(
    internal val transition: Transition<S>,
    override var contentAlignment: Alignment,
    internal var layoutDirection: LayoutDirection,
) : AnimatedContentTransitionScope<S> {
    /** Initial state of a Transition Segment. This is the state that transition starts from. */
    override val initialState: S
        @Suppress("UnknownNullness") get() = transition.segment.initialState

    /** Target state of a Transition Segment. This is the state that transition will end on. */
    override val targetState: S
        @Suppress("UnknownNullness") get() = transition.segment.targetState

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-447-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 482–516)


    /**
     * Customizes the [SizeTransform] of a given [ContentTransform]. For example:
     *
     * @sample androidx.compose.animation.samples.AnimatedContentTransitionSpecSample
     */
    override infix fun ContentTransform.using(sizeTransform: SizeTransform?) =
        this.apply { this.sizeTransform = sizeTransform }

    /**
     * This defines a horizontal/vertical slide-in that is specific to [AnimatedContent] from the
     * edge of the container. The offset amount is dynamically calculated based on the current size
     * of the [AnimatedContent] and its content alignment. This offset (may be positive or negative
     * based on the direction of the slide) is then passed to [initialOffset]. By default,
     * [initialOffset] will be using the offset calculated from the system to slide the content in.
     * [slideIntoContainer] is a convenient alternative to [slideInHorizontally] and
     * [slideInVertically] when the incoming and outgoing content differ in size. Otherwise, it
     * would be equivalent to [slideInHorizontally] and [slideInVertically] with an offset of the
     * full width/height.
     *
     * [towards] specifies the slide direction. Content can be slided into the container towards
     * [AnimatedContentTransitionScope.SlideDirection.Left],
     * [AnimatedContentTransitionScope.SlideDirection.Right],
     * [AnimatedContentTransitionScope.SlideDirection.Up] and
     * [AnimatedContentTransitionScope.SlideDirection.Down].
     *
     * [animationSpec] defines the animation that will be used to animate the slide-in.
     *
     * @sample androidx.compose.animation.samples.SlideIntoContainerSample
     * @see AnimatedContent
     * @see slideInHorizontally
     * @see slideInVertically
     */
    override fun slideIntoContainer(
        towards: AnimatedContentTransitionScope.SlideDirection,

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-482-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 517–551)

        animationSpec: FiniteAnimationSpec<IntOffset>,
        initialOffset: (offsetForFullSlide: Int) -> Int,
    ): EnterTransition =
        when {
            towards.isLeft ->
                slideInHorizontally(animationSpec) {
                    initialOffset.invoke(
                        currentSize.width - calculateOffset(IntSize(it, it), currentSize).x
                    )
                }
            towards.isRight ->
                slideInHorizontally(animationSpec) {
                    initialOffset.invoke(-calculateOffset(IntSize(it, it), currentSize).x - it)
                }
            towards == Up ->
                slideInVertically(animationSpec) {
                    initialOffset.invoke(
                        currentSize.height - calculateOffset(IntSize(it, it), currentSize).y
                    )
                }
            towards == Down ->
                slideInVertically(animationSpec) {
                    initialOffset.invoke(-calculateOffset(IntSize(it, it), currentSize).y - it)
                }
            else -> EnterTransition.None
        }

    private val AnimatedContentTransitionScope.SlideDirection.isLeft: Boolean
        get() {
            return this == Left ||
                this == Start && layoutDirection == LayoutDirection.Ltr ||
                this == End && layoutDirection == LayoutDirection.Rtl
        }

    private val AnimatedContentTransitionScope.SlideDirection.isRight: Boolean

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-517-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 552–586)

        get() {
            return this == Right ||
                this == Start && layoutDirection == LayoutDirection.Rtl ||
                this == End && layoutDirection == LayoutDirection.Ltr
        }

    private fun calculateOffset(fullSize: IntSize, currentSize: IntSize): IntOffset {
        return contentAlignment.align(fullSize, currentSize, LayoutDirection.Ltr)
    }

    /**
     * This defines a horizontal/vertical exit transition to completely slide out of the
     * [AnimatedContent] container. The offset amount is dynamically calculated based on the current
     * size of the [AnimatedContent] and the new target size. This offset gets passed to
     * [targetOffset] lambda. By default, [targetOffset] uses this offset as is, but it can be
     * customized to slide a distance based on the offset. [slideOutOfContainer] is a convenient
     * alternative to [slideOutHorizontally] and [slideOutVertically] when the incoming and outgoing
     * content differ in size. Otherwise, it would be equivalent to [slideOutHorizontally] and
     * [slideOutVertically] with an offset of the full width/height.
     *
     * [towards] specifies the slide direction. Content can be slided out of the container towards
     * [AnimatedContentTransitionScope.SlideDirection.Left],
     * [AnimatedContentTransitionScope.SlideDirection.Right],
     * [AnimatedContentTransitionScope.SlideDirection.Up] and
     * [AnimatedContentTransitionScope.SlideDirection.Down].
     *
     * [animationSpec] defines the animation that will be used to animate the slide-out.
     *
     * @sample androidx.compose.animation.samples.SlideIntoContainerSample
     * @see AnimatedContent
     * @see slideOutHorizontally
     * @see slideOutVertically
     */
    override fun slideOutOfContainer(
        towards: AnimatedContentTransitionScope.SlideDirection,

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-552-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 587–621)

        animationSpec: FiniteAnimationSpec<IntOffset>,
        targetOffset: (offsetForFullSlide: Int) -> Int,
    ): ExitTransition {
        return when {
            // Note: targetSize could be 0 for empty composables
            towards.isLeft ->
                slideOutHorizontally(animationSpec) {
                    val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                    targetOffset.invoke(-calculateOffset(IntSize(it, it), targetSize).x - it)
                }
            towards.isRight ->
                slideOutHorizontally(animationSpec) {
                    val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                    targetOffset.invoke(
                        -calculateOffset(IntSize(it, it), targetSize).x + targetSize.width
                    )
                }
            towards == Up ->
                slideOutVertically(animationSpec) {
                    val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                    targetOffset.invoke(-calculateOffset(IntSize(it, it), targetSize).y - it)
                }
            towards == Down ->
                slideOutVertically(animationSpec) {
                    val targetSize = targetSizeMap[transition.targetState]?.value ?: IntSize.Zero
                    targetOffset.invoke(
                        -calculateOffset(IntSize(it, it), targetSize).y + targetSize.height
                    )
                }
            else -> ExitTransition.None
        }
    }

    internal var measuredSize: IntSize by mutableStateOf(IntSize.Zero)
    internal val targetSizeMap = mutableScatterMapOf<S, State<IntSize>>()

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-587-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 622–656)

    internal var animatedSize: State<IntSize>? = null

    // Current size of the container. If there's any size animation, the current size will be
    // read from the animation value, otherwise we'll use the current
    private val currentSize: IntSize
        get() = animatedSize?.value ?: measuredSize

    @Suppress("ComposableModifierFactory", "ModifierFactoryExtensionFunction")
    @Composable
    internal fun createSizeAnimationModifier(contentTransform: ContentTransform): Modifier {
        var shouldAnimateSize by remember(this) { mutableStateOf(false) }
        val sizeTransform = rememberUpdatedState(contentTransform.sizeTransform)
        if (transition.currentState == transition.targetState) {
            shouldAnimateSize = false
        } else {
            // TODO: CurrentSize is only relevant to enter/exit transition, not so much for sizeAnim
            if (sizeTransform.value != null) {
                shouldAnimateSize = true
            }
        }
        val sizeAnimation: Transition<S>.DeferredAnimation<IntSize, AnimationVector2D>?
        return if (shouldAnimateSize) {
                sizeAnimation = transition.createDeferredAnimation(IntSize.VectorConverter)
                remember(sizeAnimation) {
                    (if (sizeTransform.value?.clip == false) Modifier else Modifier.clipToBounds())
                }
            } else {
                sizeAnimation = null
                animatedSize = null
                Modifier
            }
            .then(
                // Keep the SizeModifier in the chain and switch between active animating and
                // passive
                // observing based on sizeAnimation's value

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-622-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 657–691)

                SizeModifierElement(sizeAnimation, sizeTransform, this)
            )
    }

    // This helps track the target measurable without affecting the placement order. Target
    // measurable needs to be measured first but placed last.
    internal class ChildData(isTarget: Boolean) : ParentDataModifier {
        // isTarget is read during measure. It is necessary to make this a MutableState
        // such that when the target changes, measure is triggered
        var isTarget by mutableStateOf(isTarget)
        var isPendingTarget by mutableStateOf(false)

        override fun Density.modifyParentData(parentData: Any?): Any {
            return this@ChildData
        }
    }

    private class SizeModifierElement<S>(
        val sizeAnimation: Transition<S>.DeferredAnimation<IntSize, AnimationVector2D>?,
        val sizeTransform: State<SizeTransform?>,
        val scope: AnimatedContentTransitionScopeImpl<S>,
    ) : ModifierNodeElement<SizeModifierNode<S>>() {
        override fun create(): SizeModifierNode<S> {
            return SizeModifierNode(sizeAnimation, sizeTransform, scope)
        }

        override fun hashCode(): Int {
            return (31 * scope.hashCode() + sizeAnimation.hashCode()) * 31 +
                sizeTransform.hashCode()
        }

        override fun equals(other: Any?): Boolean {
            return other is SizeModifierElement<*> &&
                other.sizeAnimation == sizeAnimation &&
                other.sizeTransform == sizeTransform

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-657-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 692–726)

        }

        override fun update(node: SizeModifierNode<S>) {
            node.sizeAnimation = sizeAnimation
            node.sizeTransform = sizeTransform
            node.scope = scope
        }

        override fun InspectorInfo.inspectableProperties() {
            name = "sizeTransform"
            properties["sizeAnimation"] = sizeAnimation
            properties["sizeTransform"] = sizeTransform
            properties["scope"] = scope
        }
    }

    private class SizeModifierNode<S>(
        var sizeAnimation: Transition<S>.DeferredAnimation<IntSize, AnimationVector2D>?,
        var sizeTransform: State<SizeTransform?>,
        var scope: AnimatedContentTransitionScopeImpl<S>,
    ) : LayoutModifierNodeWithPassThroughIntrinsics() {

        /**
         * Temporary state used to pass data from [measure] to the corresponding placement block in
         * the same frame. These are separated for lookahead and approach passes to avoid state
         * pollution between passes. References are NOT cleared after placement because placement
         * can be invoked multiple times without a new measure pass. Should not be used elsewhere.
         */
        private var lookaheadPlaceable: Placeable? = null
        private var approachPlaceable: Placeable? = null
        private var lookaheadSize: IntSize = IntSize.Zero
        private var approachSize: IntSize = IntSize.Zero

        private val lookaheadPlacementBlock: Placeable.PlacementScope.() -> Unit = {
            val placeable = lookaheadPlaceable!!

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-692-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 71–105)

import androidx.compose.ui.unit.Constraints
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.util.fastForEach
import androidx.compose.ui.util.fastForEachIndexed
import androidx.compose.ui.util.fastMaxOfOrNull

internal const val AnimatedContentDebug = false

private inline fun animatedContentDebug(message: () -> String) {
    if (AnimatedContentDebug) {
        println("AnimatedContent, ${message()}")
    }
}

/**
 * [AnimatedContent] is a container that automatically animates its content when [targetState]
 * changes. Its [content] for different target states is defined in a mapping between a target state
 * and a composable function.
 *
 * **IMPORTANT**: The `targetState` parameter for the [content] lambda should *always* be taken into
 * account in deciding what composable function to return as the content for that state. This is
 * critical to ensure a successful lookup of all the incoming and outgoing content during content
 * transform.
 *
 * When [targetState] changes, content for both new and previous [targetState] will be looked up
 * through the [content] lambda. They will go through a [ContentTransform] so that the new target
 * content can be animated in while the initial content animates out. Meanwhile the container will
 * animate its size as needed to accommodate the new content, unless [SizeTransform] is set to
 * `null`. Once the [ContentTransform] is finished, the outgoing content will be disposed.
 *
 * If [targetState] is expected to mutate frequently and not all mutations should be treated as
 * target state change, consider defining a mapping between [targetState] and a key in [contentKey].

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 727–761)

            val measuredSize = lookaheadSize
            val offset =
                scope.contentAlignment.align(
                    IntSize(placeable.width, placeable.height),
                    measuredSize,
                    LayoutDirection.Ltr,
                )
            placeable.place(offset)
        }

        private val approachPlacementBlock: Placeable.PlacementScope.() -> Unit = {
            val placeable = approachPlaceable!!
            val measuredSize = approachSize
            val offset =
                scope.contentAlignment.align(
                    IntSize(placeable.width, placeable.height),
                    measuredSize,
                    LayoutDirection.Ltr,
                )
            placeable.place(offset)
        }
        // This is used to track the on-going size change so that when the target state changes,
        // we always start from the last seen size to the new target size to ensure continuity.
        private var lastSize: IntSize = UnspecifiedSize

        private fun lastContinuousSizeOrDefault(default: IntSize) =
            if (lastSize == UnspecifiedSize) default else lastSize

        override fun onReset() {
            super.onReset()
            lastSize = UnspecifiedSize
        }

        override fun MeasureScope.measure(
            measurable: Measurable,

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-727-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 762–796)

            constraints: Constraints,
        ): MeasureResult {
            val placeable = measurable.measure(constraints)
            val measuredSize: IntSize
            if (isLookingAhead) {
                measuredSize = IntSize(placeable.width, placeable.height)
            } else if (sizeAnimation == null) {
                // Observing mode
                measuredSize = IntSize(placeable.width, placeable.height)
                lastSize = IntSize(placeable.width, placeable.height)
            } else {
                val currentSize = IntSize(placeable.width, placeable.height)
                val size =
                    sizeAnimation!!.animate(
                        transitionSpec = {
                            val initial =
                                if (initialState == scope.initialState) {
                                    lastContinuousSizeOrDefault(currentSize)
                                } else {
                                    scope.targetSizeMap[initialState]?.value ?: IntSize.Zero
                                }
                            val target = scope.targetSizeMap[targetState]?.value ?: IntSize.Zero
                            sizeTransform.value?.createAnimationSpec(initial, target)
                                ?: AnimatedContentDefaults.SizeAnimationSpec
                        }
                    ) {
                        // Animate from the approach size to the lookahead size.
                        if (it == scope.initialState) {
                            lastContinuousSizeOrDefault(currentSize)
                        } else {
                            scope.targetSizeMap[it]?.value ?: IntSize.Zero
                        }
                    }
                scope.animatedSize = size
                measuredSize = size.value

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-762-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 797–831)

                lastSize = size.value
            }
            if (isLookingAhead) {
                lookaheadPlaceable = placeable
                lookaheadSize = measuredSize
                return layout(
                    measuredSize.width,
                    measuredSize.height,
                    placementBlock = lookaheadPlacementBlock,
                )
            } else {
                approachPlaceable = placeable
                approachSize = measuredSize
                return layout(
                    measuredSize.width,
                    measuredSize.height,
                    placementBlock = approachPlacementBlock,
                )
            }
        }
    }
}

private val UnspecifiedSize: IntSize
    get() = IntSize(Int.MIN_VALUE, Int.MIN_VALUE)

/**
 * The maximum number of interrupted states to keep in the composition tree at once.
 *
 * This limit is only applied to [DeferredTransition] based [AnimatedContent]. It ensures that the
 * most recent states in a transition chain (e.g. A -> B -> C) stay visible and finish their exit
 * animations gracefully, while preventing an infinite "pile-up" of scenes in the composition tree
 * during rapid interruptions.
 */
private const val MaxInterruptionRetention = 3

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-797-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 832–866)


/**
 * An object that allows manual manipulation of both entering and exiting content during the
 * deferred phase (initiated by [DeferredTransitionState.defer]) of an [AnimatedContent] transition.
 *
 * Use [initialContentTransform] to define transformations for the exiting (initial) content,
 * [targetContentTransform] for the entering (target) content, and [sharedElementProgress] to
 * interpolate detached shared elements between their initial and target bounds.
 *
 * @param initialTransform The [MutableTransform] applied to the exiting (initial) content.
 * @param targetTransform The [MutableTransform] applied to the entering (target) content.
 * @see MutableTransform
 */
public class MutableContentTransform(
    internal val initialTransform: MutableTransform,
    internal val targetTransform: MutableTransform,
) {
    @PublishedApi
    internal constructor(
        initialVeilMatchParentSize: Boolean,
        targetVeilMatchParentSize: Boolean,
        initialOffsetVelocityProvider: (() -> Offset)?,
        targetOffsetVelocityProvider: (() -> Offset)?,
    ) : this(
        initialTransform =
            MutableTransform(initialVeilMatchParentSize, initialOffsetVelocityProvider),
        targetTransform = MutableTransform(targetVeilMatchParentSize, targetOffsetVelocityProvider),
    )

    /**
     * Define the manual transformation to apply to the exiting content during the deferred phase.
     *
     * @param block A lambda that applies transformations to the provided [TransformScope].
     */
    public fun initialContentTransform(block: TransformScope.(fullSize: IntSize) -> Unit) {

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-832-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 867–901)

        initialTransform.update(block)
    }

    /**
     * Define the manual transformation to apply to the entering content during the deferred phase.
     *
     * @param block A lambda that applies transformations to the provided [TransformScope].
     */
    public fun targetContentTransform(block: TransformScope.(fullSize: IntSize) -> Unit) {
        targetTransform.update(block)
    }

    /**
     * Configures the interpolation progress for shared elements configured with
     * [SharedTransitionScope.DeferredTransitionBehavior.SeekToTarget] via
     * [SharedTransitionScope.SharedContentConfig.deferredTransitionBehavior].
     *
     * During the deferred phase, these shared elements interpolate their bounds between their
     * initial (`0f`) and target (`1f`) bounds based on [progress] (clamped to `0f..1f`), rather
     * than remaining at their initial bounds (`0f`).
     *
     * @param progress lambda returning the current interpolation progress between `0f` and `1f`
     */
    public fun sharedElementProgress(progress: () -> Float) {
        initialTransform.sharedElementProgress(progress)
        targetTransform.sharedElementProgress(progress)
    }
}

/**
 * Creates a [MutableContentTransform] and applies the provided configuration [block].
 *
 * @param initialVeilMatchParentSize Whether the initial content's veil should match the parent
 *   size.
 * @param targetVeilMatchParentSize Whether the target content's veil should match the parent size.

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-867-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 902–936)

 * @param initialOffsetVelocityProvider The velocity of the offset change for the exiting content in
 *   pixels/sec. If `null`, the system will automatically calculate the velocity based on
 *   [TransformScope.offset] changes during the deferred phase.
 * @param targetOffsetVelocityProvider The velocity of the offset change for the entering content in
 *   pixels/sec. If `null`, the system will automatically calculate the velocity based on
 *   [TransformScope.offset] changes during the deferred phase.
 * @param block A configuration block to set up the transformations for initial and target content.
 */
public inline fun MutableContentTransform(
    initialVeilMatchParentSize: Boolean = false,
    targetVeilMatchParentSize: Boolean = false,
    noinline initialOffsetVelocityProvider: (() -> Offset)? = null,
    noinline targetOffsetVelocityProvider: (() -> Offset)? = null,
    block: MutableContentTransform.() -> Unit = {},
): MutableContentTransform =
    MutableContentTransform(
            initialVeilMatchParentSize = initialVeilMatchParentSize,
            targetVeilMatchParentSize = targetVeilMatchParentSize,
            initialOffsetVelocityProvider = initialOffsetVelocityProvider,
            targetOffsetVelocityProvider = targetOffsetVelocityProvider,
        )
        .apply(block)

/**
 * Receiver scope for content lambda for AnimatedContent. In this scope,
 * [transition][AnimatedVisibilityScope.transition] can be used to observe the state of the
 * transition, or to add more enter/exit transition for the content.
 */
public sealed interface AnimatedContentScope : AnimatedVisibilityScope

private class AnimatedContentScopeImpl
internal constructor(animatedVisibilityScope: AnimatedVisibilityScope) :
    AnimatedContentScope, AnimatedVisibilityScope by animatedVisibilityScope

/**

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-902-source](https://android.googlesource.com/platform/frameworks/support/+/d605d9e9fa4c9f80b2c06ebdfcaf7bd2a74b003b/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 937–965)

 * [AnimatedContent] is a container that automatically animates its content when
 * [Transition.targetState] changes. Its [content] for different target states is defined in a
 * mapping between a target state and a composable function.
 *
 * **IMPORTANT**: The `targetState` parameter for the [content] lambda should *always* be taken into
 * account in deciding what composable function to return as the content for that state. This is
 * critical to ensure a successful lookup of all the incoming and outgoing content during content
 * transform.
 *
 * When [Transition.targetState] changes, content for both new and previous [targetState] will be
 * looked up through the [content] lambda. They will go through a [ContentTransform] so that the new
 * target content can be animated in while the initial content animates out. Meanwhile the container
 * will animate its size as needed to accommodate the new content, unless [SizeTransform] is set to
 * `null`. Once the [ContentTransform] is finished, the outgoing content will be disposed.
 *
 * If [Transition.targetState] is expected to mutate frequently and not all mutations should be
 * treated as target state change, consider defining a mapping between [Transition.targetState] and
 * a key in [contentKey]. As a result, transitions will be triggered when the resulting key changes.
 * In other words, there will be no animation when switching between [Transition.targetState]s that
 * share the same key. By default, the key will be the same as the [targetState] object.
 *
 * By default, the [ContentTransform] will be a delayed [fadeIn] of the target content and a delayed
 * [scaleIn] [togetherWith] a [fadeOut] of the initial content, using a [SizeTransform] to animate
 * any size change of the content. This behavior can be customized using [transitionSpec]. If
 * desired, different [ContentTransform]s can be defined for different pairs of initial content and
 * target content.
 *
 * [AnimatedContent] displays only the content for [Transition.targetState] when not animating.
 * However, during the transient content transform, there will be more than one sets of content

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-937-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)

## androidx.compose.animation AnimatedContent.kt source (lines 966–999)

 * present in the [AnimatedContent] container. It may be sometimes desired to define the positional
 * relationship among different content and the style of overlap. This can be achieved by defining
 * [contentAlignment] and [zOrder][ContentTransform.targetContentZIndex]. By default,
 * [contentAlignment] aligns all content to [Alignment.TopStart], and the `zIndex` for all the
 * content is 0f. __Note__: The target content will always be placed last, therefore it will be on
 * top of all the other content unless `zIndex` is specified.
 *
 * Different content in [AnimatedContent] will have access to their own [AnimatedContentScope]. This
 * allows content to define more local enter/exit transitions via
 * [AnimatedContentScope.animateEnterExit] and [AnimatedContentScope.transition]. These custom
 * enter/exit animations will be triggered as the content enters/leaves the container.
 *
 * @param modifier is applied to the Layout created by [AnimatedContent], which houses all the
 *   animating contents.
 * @param transitionSpec specifies the enter/exit animations, as well as size animation (if
 *   applicable). By default, a [fadeIn] and [scaleIn] will be used for the entering content, and
 *   [fadeOut] for the exiting content. The [ContentTransform] returned by [transitionSpec] can be
 *   created using [togetherWith] with [EnterTransition] and [ExitTransition].
 * @param contentAlignment specifies the alignment of the animated content. By default, it'll be
 *   aligned to the top start of the container.
 * @param contentKey A key to identify the content.
 * @param content The composable function to render the content for a given state.
 * @sample androidx.compose.animation.samples.TransitionExtensionAnimatedContentSample
 * @see ContentTransform
 * @see AnimatedContentScope
 */
@Composable
public fun <S> Transition<S>.AnimatedContent(
    modifier: Modifier = Modifier,
    transitionSpec: AnimatedContentTransitionScope<S>.() -> ContentTransform = {
        AnimatedContentDefaults.ContentTransform
    },
    contentAlignment: Alignment = Alignment.TopStart,
    contentKey: (targetState: S) -> Any? = { it },

Sources: [live-androidx-animation-animation-animation-animatedcontent-lines-966-source](https://android.googlesource.com/platform/frameworks/support/+/2a557f0e20dbad3033b81022a291279effeead1d/compose/animation/animation/src/commonMain/kotlin/androidx/compose/animation/AnimatedContent.kt)
