---
type: reference
title: androidx.compose.ui.text AnnotatedString.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/9f2d8dbb1abcac474493625d39046a7d76e2fb22/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 9f2d8dbb1abcac474493625d39046a7d76e2fb22
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1
    endLine: 35
    sha256: fb9579b9af9a5d7533a6daf0aad51a3c2050899745d4a557a6165b46f17f41bd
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

      package androidx.compose.ui.text

      import androidx.collection.mutableIntListOf
      import androidx.collection.mutableLongListOf
      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.Stable
      import androidx.compose.runtime.saveable.Saver
      import androidx.compose.ui.text.AnnotatedString.Annotation
      import androidx.compose.ui.text.AnnotatedString.Builder
      import androidx.compose.ui.text.AnnotatedString.Range
      import androidx.compose.ui.text.internal.checkPrecondition
      import androidx.compose.ui.text.internal.requirePrecondition
      import androidx.compose.ui.text.intl.Locale
      import androidx.compose.ui.text.intl.LocaleList
      import androidx.compose.ui.text.style.TextIndent
      import androidx.compose.ui.unit.TextUnit
      import androidx.compose.ui.unit.TextUnitType.Companion.Em
      import androidx.compose.ui.unit.TextUnitType.Companion.Sp
      import androidx.compose.ui.unit.em
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1016-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1016
    endLine: 1050
    sha256: 26ce7da4b44f39bb0a8b81f405bcfc326a3daac721f8321851252a4cb73b91d4
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              @Deprecated(
                  "Use LinkAnnotation API for links instead",
                  ReplaceWith("addLink(, start, end)"),
              )
              public fun addUrlAnnotation(urlAnnotation: UrlAnnotation, start: Int, end: Int) {
                  addAnnotation(urlAnnotation, start, end, "")
              }

              /**
               * Associates a URL link with a range.
               *
               * Clicking the text opens the URL using [androidx.compose.ui.platform.UriHandler].
               *
               * Screen readers present URLs in different ways, such as using a links menu or audio cues.
               *
               * @param url the target URL
               * @param start inclusive start offset
               * @param end exclusive end offset
               */
              @Suppress("SetterReturnsThis")
              public fun addLink(url: LinkAnnotation.Url, start: Int, end: Int) {
                  addAnnotation(url, start, end, "")
              }

              /**
               * Associates a clickable link with a range.
               *
               * Clicking the text triggers a [LinkInteractionListener] with [clickable].
               *
               * Screen readers present clickables in different ways, such as using a links menu or audio
               * cues.
               *
               * @param clickable click metadata
               * @param start inclusive start offset
               * @param end exclusive end offset
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1051-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1051
    endLine: 1085
    sha256: cfe26273a20687f0abb072c682cdf486877db679c3876bda0cd298b839e425fd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               */
              @Suppress("SetterReturnsThis")
              public fun addLink(clickable: LinkAnnotation.Clickable, start: Int, end: Int) {
                  addAnnotation(clickable, start, end, "")
              }

              /**
               * Adds an annotation to draw a bullet. Unlike another overload, this one doesn't add a
               * separate [ParagraphStyle]. As so for bullet to be rendered, make sure it starts on a
               * separate line by adding a newline before or wrapping with a [ParagraphStyle].
               *
               * For a convenient API to create a bullet list check [withBulletList].
               *
               * @param bullet a bullet to draw before the text
               * @param start the inclusive starting offset of the range
               * @param end the exclusive end offset of the range
               * @see withBulletList
               */
              public fun addBullet(bullet: Bullet, start: Int, end: Int) {
                  addAnnotation(bullet, start, end, "")
              }

              /**
               * Adds an annotation to draw a [bullet] together with a paragraph that adds an
               * [indentation].
               *
               * @param bullet a bullet to draw before the text
               * @param indentation indentation that is added to the paragraph. Note that this indentation
               *   should be large enough to fit a bullet and a padding between the bullet and beginning
               *   of the paragraph
               * @param start the inclusive starting offset of the range
               * @param end the exclusive end offset of the range
               * @see withBulletList
               */
              public fun addBullet(bullet: Bullet, indentation: TextUnit, start: Int, end: Int) {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 106
    endLine: 140
    sha256: d3c7f4ac1816bd1874e2e0cb4894163ad58bed27f9dfc6e2c7b37895b5a0595f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          internal val hasOtherAnnotations: Boolean

          /**
           * Creates an [AnnotatedString] with pre-validated annotations.
           *
           * @param text text to display
           * @param annotations list of annotations to apply to text
           * @param trusted true if [annotations] is already safely sorted and immutable (e.g. built by
           *   [Builder] or [transform]) and does not require defensive copying.
           */
          internal constructor(
              text: String,
              annotations: List<Range<out Annotation>>?,
              trusted: Boolean,
          ) : this(
              annotations = annotations.nullIfEmpty()?.let { if (trusted) it else ArrayList(it) },
              text = text,
          )

          /**
           * Creates an [AnnotatedString] with styles.
           *
           * Use alternative constructor for other [Annotation] types.
           *
           * @param text text to display
           * @param spanStyles styles to apply to text. Overlapping [SpanStyle]s merge (see
           *   [AnnotatedString] merging rules).
           * @param paragraphStyles paragraph styles to apply to ranges of text. Ranges must follow the
           *   paragraph arrangement rules (see [AnnotatedString] class documentation).
           * @throws IllegalArgumentException if [paragraphStyles] contains invalid overlapping ranges
           * @sample androidx.compose.ui.text.samples.AnnotatedStringConstructorSample
           * @see SpanStyle
           * @see ParagraphStyle
           */
          public constructor(
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1086-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1086
    endLine: 1120
    sha256: d436745ed1369b7e2928ddec2b805985de2a2de4fcf506d8170572273fef713c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  addAnnotation(
                      ParagraphStyle(textIndent = TextIndent(indentation, indentation)),
                      start,
                      end,
                      "",
                  )
                  addAnnotation(bullet, start, end, "")
              }

              /**
               * Associates a [DrawAnnotation] with the character range from [start] to [end].
               *
               * @param drawAnnotation annotation to draw behind or over the text range
               * @param start inclusive starting offset of the range
               * @param end exclusive end offset of the range
               * @see withDrawAnnotation
               */
              @Suppress("SetterReturnsThis")
              public fun addDrawAnnotation(
                  drawAnnotation: DrawAnnotation,
                  start: Int,
                  end: Int,
              ) {
                  addAnnotation(drawAnnotation, start, end, "")
              }

              /**
               * Applies the given [SpanStyle] to any appended text until a corresponding [pop] is called.
               *
               * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushSample
               * @param style SpanStyle to be applied
               */
              public fun pushStyle(style: SpanStyle): Int = pushAnnotation(style, "")

              /**
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1121-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1121
    endLine: 1155
    sha256: cf7ac38156e1b2d358e2cc148b23e2007725cff455c48c9921957654dcc68c99
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               * Applies the given [ParagraphStyle] to any appended text until a corresponding [pop] is
               * called.
               *
               * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushParagraphStyleSample
               * @param style ParagraphStyle to be applied
               */
              public fun pushStyle(style: ParagraphStyle): Int = pushAnnotation(style, "")

              /**
               * Applies the given [bullet] annotation to any appended text until a corresponding [pop] is
               * called. For bullet to be rendered, make sure it starts on a separate line by either
               * adding a newline before or by wrapping with a [ParagraphStyle].
               *
               * For a convenient API to create a bullet list check [withBulletList].
               *
               * @see withBulletList
               */
              public fun pushBullet(bullet: Bullet): Int = pushAnnotation(bullet, "")

              /** Scope for a bullet list */
              public class BulletScope internal constructor(internal val builder: Builder) {
                  internal val bullets = ArrayList<Bullet>()
                  internal val paragraphStyles = ArrayList<ParagraphStyle>()
              }

              private var _bulletScope: BulletScope? = null
              private val bulletScope: BulletScope
                  get() = _bulletScope ?: BulletScope(this).also { _bulletScope = it }

              /**
               * Creates a bullet list which allows to define a common [indentation] and a [bullet] for
               * evey bullet list item created inside the list.
               *
               * Note that when nesting the [withBulletList] calls, the indentation inside the nested list
               * will be a combination of all indentations in the nested chain. For example,
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1156-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1156
    endLine: 1190
    sha256: 4b3e181ec97877f2946c08e46cdcfbd3088f03d9c07121ec2f4b35d6cae96f7d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               * ```kotlin
               * withBulletList(10.sp) {
               *   withBulletList(15.sp) {
               *     // items indentation 25.sp
               *   }
               * }
               * ```
               */
              public fun <R : Any> withBulletList(
                  indentation: TextUnit = Bullet.DefaultIndentation,
                  bullet: Bullet = Bullet.Default,
                  block: BulletScope.() -> R,
              ): R {
                  val scope = bulletScope
                  val adjustedIndentation =
                      if (scope.paragraphStyles.isEmpty()) {
                          indentation
                      } else {
                          val prevIndent =
                              scope.paragraphStyles[scope.paragraphStyles.size - 1].textIndent
                          val previousIndentation =
                              if (prevIndent != null) prevIndent.firstLine else Bullet.DefaultIndentation
                          checkPrecondition(previousIndentation.type == indentation.type) {
                              "Indentation unit types of nested bullet lists must match. Current $previousIndentation and previous is $indentation"
                          }
                          when (indentation.type) {
                              Sp -> (indentation.value + previousIndentation.value).sp
                              Em -> (indentation.value + previousIndentation.value).em
                              else -> indentation
                          }
                      }

                  val parStyle =
                      ParagraphStyle(textIndent = TextIndent(adjustedIndentation, adjustedIndentation))
                  val parIndex = pushStyle(parStyle)
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1191-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1191
    endLine: 1225
    sha256: 23a37e6e7c8a16665dcfb361500d58ffe50b4a9336fe135a93295cbdc547e6b0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  scope.bullets.add(bullet)
                  scope.paragraphStyles.add(parStyle)
                  return try {
                      block(scope)
                  } finally {
                      if (scope.paragraphStyles.isNotEmpty()) {
                          val lastIdx = scope.paragraphStyles.size - 1
                          scope.bullets.removeAt(lastIdx)
                          scope.paragraphStyles.removeAt(lastIdx)
                      }
                      pop(parIndex)
                  }
              }

              /**
               * Creates a bullet list item around the content produced by the [block]. The list item
               * creates a separate paragraph with the indentation to the bullet defined by the preceding
               * [Builder.withBulletList] calls.
               *
               * @param bullet defines the bullet to be drawn
               * @param block function to be executed
               * @sample androidx.compose.ui.text.samples.AnnotatedStringWithBulletListSample
               */
              public fun <R : Any> BulletScope.withBulletListItem(
                  bullet: Bullet? = null,
                  block: Builder.() -> R,
              ): R {
                  val itemBullet =
                      bullet ?: (if (bullets.isEmpty()) Bullet.Default else bullets[bullets.size - 1])
                  val parStyle =
                      if (paragraphStyles.isNotEmpty()) {
                          paragraphStyles[paragraphStyles.size - 1]
                      } else {
                          DefaultBulletParagraphStyleHolder.DefaultBulletParagraphStyle
                      }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1226-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1226
    endLine: 1260
    sha256: defb2a933709acd9bd87c7fa8cef4e22cd2c1c4c2cbe9197beecb59ef84b7ff1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
                  val parIndex = builder.pushStyle(parStyle)
                  val bulletIndex = builder.pushBullet(itemBullet)
                  return try {
                      block(builder)
                  } finally {
                      builder.pop(bulletIndex)
                      builder.pop(parIndex)
                  }
              }

              /**
               * Attach the given [annotation] to any appended text until a corresponding [pop] is called.
               *
               * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushStringAnnotationSample
               * @param tag the tag used to distinguish annotations
               * @param annotation the string annotation attached on this AnnotatedString
               * @see getStringAnnotations
               * @see Range
               */
              public fun pushStringAnnotation(tag: String, annotation: String): Int =
                  pushAnnotation(StringAnnotation(annotation), tag)

              /**
               * Attach the given [ttsAnnotation] to any appended text until a corresponding [pop] is
               * called.
               *
               * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushStringAnnotationSample
               * @param ttsAnnotation an object that stores text to speech metadata that intended for the
               *   TTS engine.
               * @see getStringAnnotations
               * @see Range
               */
              public fun pushTtsAnnotation(ttsAnnotation: TtsAnnotation): Int =
                  pushAnnotation(ttsAnnotation, "")
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1261-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1261
    endLine: 1295
    sha256: 696200e5665478504cbce0b2114d48e6d484283872d8fbff402b8b37f9b750eb
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              /**
               * Attach the given [UrlAnnotation] to any appended text until a corresponding [pop] is
               * called.
               *
               * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushStringAnnotationSample
               * @param urlAnnotation A [UrlAnnotation] object that stores the URL being linked to.
               * @see getStringAnnotations
               * @see Range
               */
              @ExperimentalTextApi
              @Suppress("BuilderSetStyle", "Deprecation")
              @Deprecated(
                  "Use LinkAnnotation API for links instead",
                  ReplaceWith("pushLink(, start, end)"),
              )
              public fun pushUrlAnnotation(urlAnnotation: UrlAnnotation): Int =
                  pushAnnotation(urlAnnotation, "")

              /**
               * Attach the given [LinkAnnotation] to any appended text until a corresponding [pop] is
               * called.
               *
               * @param link A [LinkAnnotation] object that stores the URL or clickable tag being linked
               *   to.
               * @see getStringAnnotations
               * @see Range
               */
              @Suppress("BuilderSetStyle")
              public fun pushLink(link: LinkAnnotation): Int = pushAnnotation(link, "")

              /**
               * Ends the style or annotation that was added via a push operation before.
               *
               * @see pushStyle
               * @see pushStringAnnotation
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1296-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1296
    endLine: 1330
    sha256: fc0b56eab11e84a7e897807f050d9e067855b311b7255886c8a68968e1573c39
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               */
              public fun pop() {
                  checkPrecondition(styleStack.isNotEmpty()) { "Nothing to pop." }
                  // pop the last element
                  val idx = styleStack.removeAt(styleStack.size - 1)
                  val packed = rangeBounds[idx]
                  rangeBounds[idx] =
                      (packed and RANGE_START_MASK) or (text.length.toLong() and RANGE_END_MASK)
              }

              /**
               * Ends the styles or annotation up to and `including` the [pushStyle] or
               * [pushStringAnnotation] that returned the given index.
               *
               * @param index the result of the a previous [pushStyle] or [pushStringAnnotation] in order
               *   to pop to
               * @see pop
               * @see pushStyle
               * @see pushStringAnnotation
               */
              public fun pop(index: Int) {
                  checkPrecondition(index < styleStack.size) {
                      "$index should be less than ${styleStack.size}"
                  }
                  while ((styleStack.size - 1) >= index) {
                      pop()
                  }
              }

              /** Constructs an [AnnotatedString] based on the configurations applied to the [Builder]. */
              public fun toAnnotatedString(): AnnotatedString {
                  val len = text.length
                  val count = rangeItems.size
                  val list =
                      if (count == 0) {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1331-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1331
    endLine: 1365
    sha256: 2c4a7f3aa3033d1192a85bfb449399d264871006992a963052b9e0bf72d0a6d9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          null
                      } else {
                          ArrayList<Range<out Annotation>>(count).also { ranges ->
                              for (i in 0 until count) {
                                  ranges.add(toRange(i, len))
                              }
                          }
                      }
                  return AnnotatedString(
                      text = text.toString(),
                      annotations = list,
                      trusted = true,
                  )
              }

              /** @see AnnotatedString.mapAnnotations */
              internal fun mapAnnotations(transform: (Range<out Annotation>) -> Range<out Annotation>) {
                  for (i in 0 until rangeItems.size) {
                      val r = transform(toRange(i, UNSET_RANGE_END))
                      rangeBounds[i] = packRange(r.start, r.end)
                      rangeItems[i] = r.item
                      val tags = rangeTags
                      if (tags != null) {
                          tags[i] = r.tag
                      } else if (r.tag.isNotEmpty()) {
                          val newTags = ArrayList<String>(rangeItems.size)
                          for (j in 0 until rangeItems.size) newTags.add(if (j == i) r.tag else "")
                          rangeTags = newTags
                      }
                  }
              }

              /** @see AnnotatedString.flatMapAnnotations */
              internal fun flatMapAnnotations(
                  transform: (Range<out Annotation>) -> List<Range<out Annotation>>
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1366-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1366
    endLine: 1400
    sha256: 88487628b2dc9c0662bf6dd2a7f05a3720255974c51615998becc4afe0287dc8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              ) {
                  val count = rangeItems.size
                  if (count == 0) return
                  val newRanges = ArrayList<Range<out Annotation>>(count)
                  for (i in 0 until count) {
                      newRanges.addAll(transform(toRange(i, UNSET_RANGE_END)))
                  }
                  rangeBounds.clear()
                  rangeItems.clear()
                  rangeTags = null
                  newRanges.fastForEach { r ->
                      addAnnotation(r.item, r.start, r.end, r.tag)
                  }
              }
          }

          /**
           * Defines annotations that specify additional information to apply to ranges of text within the
           * given [AnnotatedString].
           *
           * The [AnnotatedString] supports annotations that provide different kind of information, such
           * as
           * * [SpanStyle] specifies character level styling such as color, font, letter spacing etc.
           * * [ParagraphStyle] for configuring styling on a paragraph level such as line heights, text
           *   aligning, text direction etc.
           * * [LinkAnnotation] to mark links in the text.
           * * [TtsAnnotation] provides information to assistive technologies such as screen readers.
           * * [DrawAnnotation] attaches custom draw-phase rendering callbacks to a range of text.
           * * Custom annotations using the [StringAnnotation].
           */
          public sealed interface Annotation {
              public companion object {
                  /**
                   * Saves and restores [AnnotatedString.Annotation] objects.
                   *
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1401-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1401
    endLine: 1435
    sha256: f9517a3cb80c3d23e544fb18493825ed328666409a730b3de338ac66fdee821c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                   * Supports the following annotation types:
                   * - [ParagraphStyle]
                   * - [SpanStyle]
                   * - [VerbatimTtsAnnotation]
                   * - [UrlAnnotation]
                   * - [LinkAnnotation.Url]
                   * - [LinkAnnotation.Clickable]
                   * - [StringAnnotation]
                   * - [DrawAnnotation] subclasses that satisfy
                   *   [androidx.compose.runtime.saveable.SaverScope.canBeSaved] (such as `Parcelable`
                   *   `data class`es on Android)
                   *
                   * Note: Does not preserve [LinkInteractionListener] of [LinkAnnotation]s,
                   * [BackgroundAnnotation]s, lambda-backed [DrawAnnotation] instances, or [Bullet]
                   * annotations. Handle saving and restoring them manually if required.
                   *
                   * @sample androidx.compose.ui.text.samples.AnnotatedStringAnnotationSaverSample
                   * @sample androidx.compose.ui.text.samples.LinkAnnotationSaverWithListenerSample
                   */
                  public val Saver: Saver<Annotation, Any>
                      get() = AnnotationSaver
              }
          }

          // Unused private subclass of the marker interface to avoid exhaustive "when" statement
          @Suppress("unused") private class ExhaustiveAnnotation : Annotation

          public companion object {
              /**
               * The default [Saver] implementation for [AnnotatedString].
               *
               * Note this Saver doesn't preserve the [LinkInteractionListener] of the links,
               * [BackgroundAnnotation]s, lambda-backed [DrawAnnotation] instances, or [Bullet]
               * annotations. You should handle these cases manually if required (check
               * https://issuetracker.google.com/issues/332901550 for an example).
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 141
    endLine: 175
    sha256: 56376e94f7c9b47263a0e4e8c68e35a3ccea26c84cd40afa6b575ee1204527c2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              text: String,
              spanStyles: List<Range<SpanStyle>> = emptyList(),
              paragraphStyles: List<Range<ParagraphStyle>> = emptyList(),
          ) : this(
              text = text,
              annotations = constructAnnotationsFromSpansAndParagraphs(spanStyles, paragraphStyles),
              trusted = false,
          )

          /**
           * Creates an [AnnotatedString] with annotations.
           *
           * @param text text to display
           * @param annotations annotations to apply to text. Overlapping [SpanStyle]s merge (see
           *   [AnnotatedString] merging rules). [ParagraphStyle] ranges must follow paragraph arrangement
           *   rules (see [AnnotatedString] class documentation).
           * @throws IllegalArgumentException if [annotations] contains invalid overlapping paragraph
           *   ranges
           * @sample androidx.compose.ui.text.samples.AnnotatedStringMainConstructorSample
           * @see Annotation
           */
          public constructor(
              text: String,
              annotations: List<Range<out Annotation>> = emptyList(),
          ) : this(
              text = text,
              annotations = annotations,
              trusted = false,
          )

          init {
              val rawAnnotations = annotations
              var spanStyles: List<Range<SpanStyle>>? = null
              var paragraphStyles: List<Range<ParagraphStyle>>? = null
              var otherAnnotations = false
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1436-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1436
    endLine: 1470
    sha256: a3b0bd36e839884a2e34bc05820e8b3b42ed1b4bf747d9080f465f6004f39a1b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               */
              // Use a custom getter with no backing field so `AnnotatedString.<clinit>` does not load
              // `Savers.kt` early. This lets R8 tree-shake unused `Saver`s.
              public val Saver: Saver<AnnotatedString, *>
                  get() = AnnotatedStringSaver
          }
      }

      /**
       * Packs `start` and `end` into one `Long` in [AnnotatedString.Builder.rangeBounds] to skip making a
       * `MutableRange` per style. Kept at file scope so `const val` inlines without adding a public
       * `Companion` on [AnnotatedString.Builder].
       *
       * [AnnotatedString.Builder.packRange] shifts `start` into the top 32 bits, and
       * [AnnotatedString.Builder.toRange] shifts it back out.
       */
      private const val RANGE_START_SHIFT = 32

      /**
       * Stops `end.toLong()` from filling the top 32 bits with sign bits and wiping out `start` when
       * `end` is [UNSET_RANGE_END].
       *
       * [AnnotatedString.Builder.packRange] uses it when adding ranges to
       * [AnnotatedString.Builder.rangeBounds], and [AnnotatedString.Builder.pop] uses it when setting
       * `end`.
       */
      private const val RANGE_END_MASK = 0xFFFF_FFFFL

      /**
       * Lets [AnnotatedString.Builder.pop] close an open range in place inside
       * [AnnotatedString.Builder.rangeBounds] without reading `start` back out. Written as
       * `-0x100000000L` because Kotlin `Long` literals are signed (`0xFFFF_FFFF_0000_0000` bits).
       *
       * [AnnotatedString.Builder.pop] uses it to keep the top 32 `start` bits while writing `text.length`
       * into `end`.
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1471-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1471
    endLine: 1505
    sha256: c61e4ab10626ffbcbfaf41648e0a2ffc56d2fca73aa21fc212cde843bb23aeb6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
       */
      private const val RANGE_START_MASK = -0x100000000L

      /**
       * Marks a pushed range whose `end` offset is not known yet inside
       * [AnnotatedString.Builder.rangeBounds]. Text offsets are always `>= 0`, so this skips a second
       * tracking list.
       *
       * [AnnotatedString.Builder.pushAnnotation] writes it for [AnnotatedString.Builder.styleStack],
       * [AnnotatedString.Builder.pop] clears it, and [AnnotatedString.Builder.toRange] checks it in
       * [AnnotatedString.Builder.toAnnotatedString], [AnnotatedString.Builder.mapAnnotations], and
       * [AnnotatedString.Builder.flatMapAnnotations].
       */
      private const val UNSET_RANGE_END = Int.MIN_VALUE

      private fun List<Range<out Annotation>>?.nullIfEmpty(): List<Range<out Annotation>>? {
          if (this == null || isEmpty()) return null
          return this
      }

      private fun sortParagraphStyles(list: List<Range<ParagraphStyle>>?): List<Range<ParagraphStyle>>? {
          if (list == null || list.size <= 1) return list
          var isSorted = true
          for (i in 1 until list.size) {
              if (list[i - 1].start > list[i].start) {
                  isSorted = false
                  break
              }
          }
          if (isSorted) return list
          val sorted = ArrayList(list)
          sorted.sortBy { it.start }
          return sorted
      }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1506-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1506
    endLine: 1540
    sha256: f877630d5b95832bf55e097eb73188a39072232e6796236d6c6c46bbcc47277d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /**
       * Combines [spanStyles] and [paragraphStyles] into a single list of annotations.
       *
       * When only one style list is provided, reuses that list directly to avoid allocating a new
       * [ArrayList]. When both lists are provided, merges them into a single [ArrayList].
       */
      private fun constructAnnotationsFromSpansAndParagraphs(
          spanStyles: List<Range<SpanStyle>>,
          paragraphStyles: List<Range<ParagraphStyle>>,
      ): List<Range<out Annotation>>? {
          if (paragraphStyles.isEmpty()) {
              // Zero-allocation reuse: if paragraphStyles is empty, return spanStyles directly.
              return if (spanStyles.isEmpty()) null else spanStyles
          }
          if (spanStyles.isEmpty()) {
              // Zero-allocation reuse: if spanStyles is empty, return paragraphStyles directly.
              return paragraphStyles
          }
          // Both lists are non-empty; allocate and combine both into one list.
          val array = ArrayList<Range<out Annotation>>(spanStyles.size + paragraphStyles.size)
          spanStyles.fastForEach { array.add(it) }
          paragraphStyles.fastForEach { array.add(it) }
          return array
      }

      /**
       * A helper function used to determine the paragraph boundaries in [MultiParagraph].
       *
       * It reads paragraph information from [AnnotatedString.paragraphStyles] where only some parts of
       * text has [ParagraphStyle] specified, and unspecified parts(gaps between specified paragraphs) are
       * considered as default paragraph with default [ParagraphStyle]. For example, the following string
       * "(Hello World)Hi!" with a specified paragraph denoted by () will result in paragraphs "Hello
       * World" and "Hi!".
       *
       * **Algorithm implementation**
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1541-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1541
    endLine: 1575
    sha256: 5c272d44f771667f2d0485dd7f04dbda9eac8fa3b1cf3db582f9f6d9d63b70b1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * * Keep a stack of paragraphs that to be *fully* processed yet and a pointer to the end of last
       *   paragraph already added to the result.
       * * Iterate through each paragraph.
       * * Check if there's a gap between last added paragraph and start of current paragraph. If yes, we
       *   need to add text covered by it to the result, making sure to check the existing state of the
       *   stack to merge the styles correctly.
       * * Add a paragraph to the stack. Depending on its range, we might need to merge its style with the
       *   latest one in the stack.
       * * Along the way handle special cases like fully overlapped or zero-length paragraphs.
       * * After the last iteration, clear the stack by adding additional paragraphs to the result. Also
       *   move the pointer to the end of the text.
       *
       * @param defaultParagraphStyle The default [ParagraphStyle]. It's used for both unspecified default
       *   paragraphs and specified paragraph. When a specified paragraph's [ParagraphStyle] has a null
       *   attribute, the default one will be used instead.
       */
      internal fun AnnotatedString.normalizedParagraphStyles(
          defaultParagraphStyle: ParagraphStyle
      ): List<Range<ParagraphStyle>> {
          // 1. Fast path for zero paragraph styles: the whole string is a single default paragraph.
          val paragraphRanges = paragraphStylesOrNull
          if (paragraphRanges.isNullOrEmpty()) {
              return listOf(Range(defaultParagraphStyle, 0, text.length))
          }

          // 2. Fast path for a single non-empty paragraph style within `[0, text.length]`: no nesting
          // or overlap is possible, so emit up to 3 contiguous ranges (`[0, start)`, `[start, end)`,
          // and `[end, textLength)`) without allocating the `ArrayDeque` nesting stack.
          val sortedParagraphs = sortParagraphStyles(paragraphRanges) ?: emptyList()
          if (sortedParagraphs.size == 1) {
              val singleRange = sortedParagraphs[0]
              val start = singleRange.start
              val end = singleRange.end
              val textLength = text.length
              if (start < end && end <= textLength) {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1576-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1576
    endLine: 1610
    sha256: 17b1695940fe2f6b2f725ad459fc3cfec9fee83ccd9a2d306272aba5fceb723e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  val mergedStyle = defaultParagraphStyle.merge(singleRange.item)
                  if (start == 0 && end == textLength) {
                      return listOf(Range(mergedStyle, 0, textLength))
                  }
                  val result = ArrayList<Range<ParagraphStyle>>(3)
                  if (start > 0) result.add(Range(defaultParagraphStyle, 0, start))
                  result.add(Range(mergedStyle, start, end))
                  if (end < textLength) result.add(Range(defaultParagraphStyle, end, textLength))
                  return result
              }
          }

          // 3. Sweep-line stack merge for multiple or nested paragraph styles:
          //    - `lastAdded` tracks the end offset of the last emitted paragraph range.
          //    - `stack` holds open enclosing paragraphs whose `end` has not yet been reached, with each
          //      nested entry pre-merged with its parent on the stack.
          val result = ArrayList<Range<ParagraphStyle>>()

          // a pointer to the last character added to the result list, takes values from 0 to text.length
          var lastAdded = 0
          val stack = ArrayDeque<Range<ParagraphStyle>>()

          sortedParagraphs.fastForEach {
              val currentItem = defaultParagraphStyle.merge(it.item)
              val currentStart = it.start
              val currentEnd = it.end
              // 3a. Advance `lastAdded` up to `currentStart` by emitting segments from enclosing
              //     paragraphs on `stack` that precede `currentStart`.
              while (lastAdded < currentStart && stack.isNotEmpty()) {
                  val lastInStack = stack.last()
                  // ..withStyle(A) { <-- last in stack....
                  // ....append............................
                  // ....withStyle(B) { <-- current........
                  // ......append..........................
                  // ....}.................................
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1611-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1611
    endLine: 1645
    sha256: 86650ad2c7b27d728d43c243a05096d7fa96e3d504beba119bfdcbc6049d72aa
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  // ..}...................................
                  if (currentStart < lastInStack.end) {
                      result.add(Range(lastInStack.item, lastAdded, currentStart))
                      lastAdded = currentStart
                  } else {
                      // ..withStyle(A) {......................
                      // ....append............................
                      // ....withStyle(B) { <-- last in stack..
                      // ......append..........................
                      // ....}.................................
                      // ..}...................................
                      // withStyle(C) <-- current
                      result.add(Range(lastInStack.item, lastAdded, lastInStack.end))
                      lastAdded = lastInStack.end
                      // We now need to remove it from the stack but also make sure that we remove other
                      // stack
                      // entrances that have the same ends as the lastAdded
                      while (stack.isNotEmpty() && lastAdded == stack.last().end) {
                          stack.removeLast()
                      }
                  }
              }

              // 3b. If `stack` was emptied before reaching `currentStart`, fill the unstyled gap
              //     `[lastAdded, currentStart)` with `defaultParagraphStyle`.
              if (lastAdded < currentStart) {
                  result.add(Range(defaultParagraphStyle, lastAdded, currentStart))
                  lastAdded = currentStart
              }

              // 3c. Push `current` onto `stack`, merging it with the enclosing paragraph on top of
              //     `stack` (or replacing the top entry if their bounds are identical or zero-length).
              val lastInStack = stack.lastOrNull()
              if (lastInStack != null) {
                  if (lastInStack.start == currentStart && lastInStack.end == currentEnd) {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1646-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1646
    endLine: 1680
    sha256: 691087b9835c60b80bdfe9e46f757786cd2fdc6a976505c2ec49a81c49f768d1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      // fully overlapped, we'll merge current with the previous one and remove the
                      // previous one from the stack
                      stack.removeLast()
                      stack.add(Range(lastInStack.item.merge(currentItem), currentStart, currentEnd))
                  } else if (lastInStack.start == lastInStack.end) {
                      // this is a zero-length paragraph
                      result.add(Range(lastInStack.item, lastInStack.start, lastInStack.end))
                      stack.removeLast()
                      stack.add(Range(currentItem, currentStart, currentEnd))
                  } else if (lastInStack.end < currentEnd) {
                      // This is already handled in the init require checks
                      throw IllegalArgumentException()
                  } else {
                      stack.add(Range(lastInStack.item.merge(currentItem), currentStart, currentEnd))
                  }
              } else {
                  stack.add(Range(currentItem, currentStart, currentEnd))
              }
          }

          // The paragraph styles finished so we need to empty the stack to add the remaining to the
          // result.
          // 4. Drain remaining open enclosing paragraphs on `stack`, then cover any trailing unstyled
          //    text `[lastAdded, text.length)` with `defaultParagraphStyle`.
          while (lastAdded <= text.length && stack.isNotEmpty()) {
              // ..withStyle(A) {......................
              // ....append............................
              // ....withStyle(B) { <-- last in stack..
              // ......append..........................
              // ....}.................................
              // ..}...................................
              // ....End of AnnotatedString builder....
              val lastInStack = stack.last()
              result.add(Range(lastInStack.item, lastAdded, lastInStack.end))
              lastAdded = lastInStack.end
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1681-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1681
    endLine: 1715
    sha256: ebda34c86ab583495f2ff1089bb89fca08f30702ca5836a935980ae7ed18ddd3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              // We now need to remove it from the stack but also make sure that we remove other stack
              // entrances that have the same ends as the lastAdded
              while (stack.isNotEmpty() && lastAdded == stack.last().end) {
                  stack.removeLast()
              }
          }

          // There might be a text left at the end that isn't covered with a paragraph so using a default
          if (lastAdded < text.length) {
              result.add(Range(defaultParagraphStyle, lastAdded, text.length))
          }

          // This is a corner case where annotatedString is an empty string without any ParagraphStyle.
          // In this case, an empty ParagraphStyle is created.
          if (result.isEmpty()) {
              result.add(Range(defaultParagraphStyle, 0, 0))
          }
          return result
      }

      /**
       * Helper function used to return another AnnotatedString that is a substring from [start] to [end].
       * This will ignore the [ParagraphStyle]s and the resulting [AnnotatedString] will have no
       * [ParagraphStyle]s.
       *
       * @param start The start index of the paragraph range, inclusive
       * @param end The end index of the paragraph range, exclusive
       * @return The list of converted [SpanStyle]s in the given paragraph range
       */
      internal fun AnnotatedString.substringWithoutParagraphStyles(
          start: Int,
          end: Int,
      ): AnnotatedString {
          // When the paragraph covers the whole text (`start == 0 && end >= text.length`):
          // - If there are no non-style annotations (`!hasOtherAnnotations`), `spanStylesOrNull` already
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1716-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1716
    endLine: 1750
    sha256: 9b80dfeae5c99db5d13c715e900bfb42ad91695d7f0c2543f01429680fcaa750
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          //   contains every non-ParagraphStyle annotation for `[0, text.length]` and can be reused
          // as-is.
          // - Otherwise, passing `fullRange = true` to `filterRanges` strips `ParagraphStyle` entries
          //   without re-clamping or dropping trailing point annotations at `[text.length, text.length]`.
          val fullRange = start == 0 && end >= text.length
          if (fullRange && !hasOtherAnnotations) {
              return AnnotatedString(text = text, annotations = spanStylesOrNull, trusted = true)
          }
          val sourceRanges = if (hasOtherAnnotations) annotations else spanStylesOrNull
          return AnnotatedString(
              text = if (start != end) text.substring(start, end) else "",
              annotations =
                  if (start == end) {
                      null
                  } else {
                      filterRanges(sourceRanges, start, end, hasOtherAnnotations, fullRange)
                  },
              trusted = true,
          )
      }

      internal inline fun <T> AnnotatedString.mapEachParagraphStyle(
          defaultParagraphStyle: ParagraphStyle,
          crossinline block:
              (annotatedString: AnnotatedString, paragraphStyle: Range<ParagraphStyle>) -> T,
      ): List<T> {
          return normalizedParagraphStyles(defaultParagraphStyle).fastMap { paragraphStyleRange ->
              val annotatedString =
                  substringWithoutParagraphStyles(paragraphStyleRange.start, paragraphStyleRange.end)
              block(annotatedString, paragraphStyleRange)
          }
      }

      /**
       * Create upper case transformed [AnnotatedString]
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1751-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1751
    endLine: 1785
    sha256: 5b7eeaddba087bdd5e8e8d1d77c43be84c2408f3f1a2dcd347bd7cbb2279e380
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *
       * The uppercase sometimes maps different number of characters. This function adjusts the text style
       * and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the uppercase mapping context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param localeList A locale list used for upper case mapping. Only the first locale is effective.
       *   If empty locale list is passed, use the current locale instead.
       * @return An uppercase transformed [AnnotatedString].
       */
      @Deprecated(
          "This method allows passing an empty locale list, which will pull a locale in a way " +
              "that can't be backed by snapshot state. Call toUpperCase with an explicit locale " +
              "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
              "locale in the list."
      )
      @Suppress("DEPRECATION")
      public fun AnnotatedString.toUpperCase(
          localeList: LocaleList = LocaleList.current
      ): AnnotatedString {
          return transform { str, start, end -> str.substring(start, end).toUpperCase(localeList) }
      }

      /**
       * Create upper case transformed [AnnotatedString]
       *
       * The uppercase sometimes maps different number of characters. This function adjusts the text style
       * and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the uppercase mapping context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 176
    endLine: 210
    sha256: b915296fb66b9b38c257c870256ad930589bccd635f8e6d3af36f5440bdd2836
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              if (rawAnnotations != null) {
                  // Count spans and paragraphs in a first pass: profiling confirmed it is faster
                  // to count first and allocate exact-capacity lists than dynamically resizing in one
                  // pass.
                  val size = rawAnnotations.size
                  var spanCount = 0
                  var paragraphCount = 0
                  for (i in 0 until size) {
                      when (rawAnnotations[i].item) {
                          is SpanStyle -> spanCount++
                          is ParagraphStyle -> paragraphCount++
                          else -> otherAnnotations = true
                      }
                  }
                  if (spanCount == size) {
                      spanStyles = @Suppress("UNCHECKED_CAST") (rawAnnotations as List<Range<SpanStyle>>)
                  } else if (paragraphCount == size) {
                      paragraphStyles =
                          @Suppress("UNCHECKED_CAST") (rawAnnotations as List<Range<ParagraphStyle>>)
                  } else {
                      val collectedSpans =
                          if (spanCount > 0) ArrayList<Range<SpanStyle>>(spanCount) else null
                      val collectedParagraphs =
                          if (paragraphCount > 0) {
                              ArrayList<Range<ParagraphStyle>>(paragraphCount)
                          } else {
                              null
                          }
                      for (i in 0 until size) {
                          val annotation = rawAnnotations[i]
                          when (annotation.item) {
                              is SpanStyle ->
                                  collectedSpans?.add(
                                      @Suppress("UNCHECKED_CAST") (annotation as Range<SpanStyle>)
                                  )
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1786-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1786
    endLine: 1820
    sha256: 3198ff0a391b147431edec1870833d00f6a9e0cccdfe50c357629879ce1c2556
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @param locale The locale used for upper case mapping.
       * @return An uppercase transformed [AnnotatedString].
       */
      public fun AnnotatedString.toUpperCase(locale: Locale): AnnotatedString {
          return transform { str, start, end -> str.substring(start, end).toUpperCase(locale) }
      }

      /**
       * Create lower case transformed [AnnotatedString]
       *
       * The lowercase sometimes maps different number of characters. This function adjusts the text style
       * and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the lowercase mapping context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param localeList A locale list used for lower case mapping. Only the first locale is effective.
       *   If empty locale list is passed, use the current locale instead.
       * @return A lowercase transformed string.
       */
      @Deprecated(
          "This method allows passing an empty locale list, which will pull a locale in a way " +
              "that can't be backed by snapshot state. Call toLowerCase with an explicit locale " +
              "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
              "locale in the list."
      )
      @Suppress("DEPRECATION")
      public fun AnnotatedString.toLowerCase(
          localeList: LocaleList = LocaleList.current
      ): AnnotatedString {
          return transform { str, start, end -> str.substring(start, end).toLowerCase(localeList) }
      }

      /**
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1821-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1821
    endLine: 1855
    sha256: 99b87b8e85e93d7be5e1b7d1c9e8bba4496b202fddb4421fa0ee4aaf9d71b89f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * Create lower case transformed [AnnotatedString]
       *
       * The lowercase sometimes maps different number of characters. This function adjusts the text style
       * and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the lowercase mapping context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param locale The locale used for lower case mapping.
       * @return A lowercase transformed [AnnotatedString].
       */
      public fun AnnotatedString.toLowerCase(locale: Locale): AnnotatedString {
          return transform { str, start, end -> str.substring(start, end).toLowerCase(locale) }
      }

      /**
       * Create capitalized [AnnotatedString]
       *
       * The capitalization sometimes maps different number of characters. This function adjusts the text
       * style and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the capitalization context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param localeList A locale list used for capitalize mapping. Only the first locale is effective.
       *   If empty locale list is passed, use the current locale instead. Note that, this locale is
       *   currently ignored since underlying Kotlin method is experimental.
       * @return A capitalized string.
       */
      @Deprecated(
          "This method allows passing an empty locale list, which will pull a locale in a way " +
              "that can't be backed by snapshot state. Call capitalize with an explicit locale " +
              "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1856-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1856
    endLine: 1890
    sha256: a346b855ff79481710969faadb576d64f946b639a8ff494afaf906a4860dd9f1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              "locale in the list."
      )
      @Suppress("DEPRECATION")
      public fun AnnotatedString.capitalize(
          localeList: LocaleList = LocaleList.current
      ): AnnotatedString {
          return transform { str, start, end ->
              if (start == 0) {
                  str.substring(start, end).capitalize(localeList)
              } else {
                  str.substring(start, end)
              }
          }
      }

      /**
       * Create capitalized [AnnotatedString]
       *
       * The capitalization sometimes maps different number of characters. This function adjusts the text
       * style and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the capitalization context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param locale The locale used for capitalize mapping.
       * @return A capitalized [AnnotatedString].
       */
      public fun AnnotatedString.capitalize(locale: Locale): AnnotatedString {
          return transform { str, start, end ->
              if (start == 0) {
                  str.substring(start, end).capitalize(locale)
              } else {
                  str.substring(start, end)
              }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1891-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1891
    endLine: 1925
    sha256: c75932dcfe2ddc653c977f349ebca73cd5c8bba73bbb157c16091047e69ea84e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }
      }

      /**
       * Create decapitalized [AnnotatedString]
       *
       * The decapitalization sometimes maps different number of characters. This function adjusts the
       * text style and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the decapitalization context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param localeList A locale list used for decapitalize mapping. Only the first locale is
       *   effective. If empty locale list is passed, use the current locale instead. Note that, this
       *   locale is currently ignored since underlying Kotlin method is experimental.
       * @return A decapitalized [AnnotatedString].
       */
      @Deprecated(
          "This method allows passing an empty locale list, which will pull a locale in a way " +
              "that can't be backed by snapshot state. Call decapitalize with an explicit locale " +
              "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
              "locale in the list."
      )
      @Suppress("DEPRECATION")
      public fun AnnotatedString.decapitalize(
          localeList: LocaleList = LocaleList.current
      ): AnnotatedString {
          return transform { str, start, end ->
              if (start == 0) {
                  str.substring(start, end).decapitalize(localeList)
              } else {
                  str.substring(start, end)
              }
          }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1926-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1926
    endLine: 1960
    sha256: 37d0e15736dcc5aeb6a94edd9132ac7cf009c1cd4dd3be8b87afdb6ac838a44a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |
      }

      /**
       * Create decapitalized [AnnotatedString]
       *
       * The decapitalization sometimes maps different number of characters. This function adjusts the
       * text style and paragraph style ranges to transformed offset.
       *
       * Note, if the style's offset is middle of the decapitalization context, this function won't
       * transform the character, e.g. style starts from between base alphabet character and accent
       * character.
       *
       * @param locale The locale used for decapitalize mapping.
       * @return A decapitalized [AnnotatedString].
       */
      public fun AnnotatedString.decapitalize(locale: Locale): AnnotatedString {
          return transform { str, start, end ->
              if (start == 0) {
                  str.substring(start, end).decapitalize(locale)
              } else {
                  str.substring(start, end)
              }
          }
      }

      /**
       * The core function of [AnnotatedString] transformation.
       *
       * @param transform the transformation method
       * @return newly allocated transformed AnnotatedString
       */
      internal expect fun AnnotatedString.transform(
          transform: (String, Int, Int) -> String
      ): AnnotatedString
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1961-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1961
    endLine: 1995
    sha256: 9ed14a421c81f934aac5af5cfe1e37cfdc75e68c8b42e728b83747bf75e08690
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /**
       * Pushes [style] to the [AnnotatedString.Builder], executes [block] and then pops the [style].
       *
       * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderWithStyleSample
       * @param style [SpanStyle] to be applied
       * @param block function to be executed
       * @return result of the [block]
       * @see AnnotatedString.Builder.pushStyle
       * @see AnnotatedString.Builder.pop
       */
      public inline fun <R : Any> Builder.withStyle(style: SpanStyle, block: Builder.() -> R): R {
          val index = pushStyle(style)
          return try {
              block(this)
          } finally {
              pop(index)
          }
      }

      /**
       * Pushes [style] to the [AnnotatedString.Builder], executes [block] and then pops the [style].
       *
       * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderWithStyleSample
       * @param style [SpanStyle] to be applied
       * @param block function to be executed
       * @return result of the [block]
       * @see AnnotatedString.Builder.pushStyle
       * @see AnnotatedString.Builder.pop
       */
      public inline fun <R : Any> Builder.withStyle(
          style: ParagraphStyle,
          crossinline block: Builder.() -> R,
      ): R {
          val index = pushStyle(style)
          return try {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1996-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 1996
    endLine: 2030
    sha256: 3bb9d68ae5249df2d94a7b8e8784ceeb614125fbf2187381222a07d0843325e1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              block(this)
          } finally {
              pop(index)
          }
      }

      /**
       * Pushes an annotation to the [AnnotatedString.Builder], executes [block] and then pops the
       * annotation.
       *
       * @param tag the tag used to distinguish annotations
       * @param annotation the string annotation attached on this AnnotatedString
       * @param block function to be executed
       * @return result of the [block]
       * @see AnnotatedString.Builder.pushStringAnnotation
       * @see AnnotatedString.Builder.pop
       */
      public inline fun <R : Any> Builder.withAnnotation(
          tag: String,
          annotation: String,
          crossinline block: Builder.() -> R,
      ): R {
          val index = pushStringAnnotation(tag, annotation)
          return try {
              block(this)
          } finally {
              pop(index)
          }
      }

      /**
       * Pushes an [TtsAnnotation] to the [AnnotatedString.Builder], executes [block] and then pops the
       * annotation.
       *
       * @param ttsAnnotation an object that stores text to speech metadata that intended for the TTS
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2031-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2031
    endLine: 2065
    sha256: fa335a644bbac258bc4f6242a3d0079804d55b2f2d8959a91782780ae5edd602
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       *   engine.
       * @param block function to be executed
       * @return result of the [block]
       * @see AnnotatedString.Builder.pushStringAnnotation
       * @see AnnotatedString.Builder.pop
       */
      public inline fun <R : Any> Builder.withAnnotation(
          ttsAnnotation: TtsAnnotation,
          crossinline block: Builder.() -> R,
      ): R {
          val index = pushTtsAnnotation(ttsAnnotation)
          return try {
              block(this)
          } finally {
              pop(index)
          }
      }

      /**
       * Pushes an [UrlAnnotation] to the [AnnotatedString.Builder], executes [block] and then pops the
       * annotation.
       *
       * @param urlAnnotation A [UrlAnnotation] object that stores the URL being linked to.
       * @param block function to be executed
       * @return result of the [block]
       * @see AnnotatedString.Builder.pushStringAnnotation
       * @see AnnotatedString.Builder.pop
       */
      @ExperimentalTextApi
      @Deprecated("Use LinkAnnotation API for links instead", ReplaceWith("withLink(, block)"))
      @Suppress("Deprecation")
      public inline fun <R : Any> Builder.withAnnotation(
          urlAnnotation: UrlAnnotation,
          crossinline block: Builder.() -> R,
      ): R {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2066-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2066
    endLine: 2100
    sha256: e0f2ae062329a7af87f8e6780c7c5325fb15353c1aeb07359bc16225575803c5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          val index = pushUrlAnnotation(urlAnnotation)
          return try {
              block(this)
          } finally {
              pop(index)
          }
      }

      /**
       * Pushes a [LinkAnnotation] to the [AnnotatedString.Builder], executes [block] and then pops the
       * annotation.
       *
       * @param link A [LinkAnnotation] object representing a clickable part of the text
       * @param block function to be executed
       * @return result of the [block]
       * @sample androidx.compose.ui.text.samples.AnnotatedStringWithLinkSample
       * @sample androidx.compose.ui.text.samples.AnnotatedStringWithHoveredLinkStylingSample
       * @sample androidx.compose.ui.text.samples.AnnotatedStringWithListenerSample
       */
      public inline fun <R : Any> Builder.withLink(link: LinkAnnotation, block: Builder.() -> R): R {
          val index = pushLink(link)
          return try {
              block(this)
          } finally {
              pop(index)
          }
      }

      /**
       * Associates [drawAnnotation] with the text appended while running [block].
       *
       * @sample androidx.compose.ui.text.samples.DrawAnnotationSample
       * @param drawAnnotation annotation that draws behind or over the appended text range
       * @param block function to run while [drawAnnotation] is active
       * @return result of [block]
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2101-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2101
    endLine: 2135
    sha256: 600962c3d6cbab63a4646af4154a3a051ea121b70395f389a0b90acb15c28494
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @see AnnotatedString.Builder.addDrawAnnotation
       */
      public inline fun <R : Any> Builder.withDrawAnnotation(
          drawAnnotation: DrawAnnotation,
          block: Builder.() -> R,
      ): R {
          val start = length
          return try {
              block(this)
          } finally {
              addDrawAnnotation(drawAnnotation, start, length)
          }
      }

      /**
       * Helper function that checks if the range `[start, end)` intersects with each item in [ranges],
       * clips [ranges] to `[start, end)`, and shifts kept ranges by `-start` so their offsets match the
       * new substring. When [start] is bigger than [end], an empty list (or `null`) will be returned.
       *
       * @param ranges the input range list, or `null`
       * @param start the start index of the text slice
       * @param end the end index of the text slice
       * @param excludeParagraphStyles when `true`, drops any [Range] whose item is a [ParagraphStyle]
       *   (used by [substringWithoutParagraphStyles] after block bounds are split)
       * @param fullRange when `true`, `[start, end)` spans the whole text (`start == 0 && end >=
       *   text.length`). This does two things: (1) it skips clamping and making new [Range] objects (and
       *   returns [ranges] as-is when `!excludeParagraphStyles`), and (2) [intersect] treats `end` as an
       *   open bound and would drop a zero-length point range at `[text.length, text.length]`, while a
       *   full copy must keep all ranges on the string.
       */
      private fun filterRanges(
          ranges: List<Range<out Annotation>>?,
          start: Int,
          end: Int,
          excludeParagraphStyles: Boolean = false,
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 211
    endLine: 245
    sha256: 6fbd757fe4e7ab5c6d658884859411215467fcec20c4b5e5a24df89bf47ea4f3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                              is ParagraphStyle ->
                                  collectedParagraphs?.add(
                                      @Suppress("UNCHECKED_CAST") (annotation as Range<ParagraphStyle>)
                                  )
                              else -> {}
                          }
                      }
                      spanStyles = collectedSpans
                      paragraphStyles = collectedParagraphs
                  }
              }
              spanStylesOrNull = spanStyles
              paragraphStylesOrNull = paragraphStyles
              hasOtherAnnotations = otherAnnotations

              val sorted = sortParagraphStyles(paragraphStyles)
              if (sorted != null && sorted.size > 1) {
                  var hasNestedOrOverlap = false
                  for (i in 1 until sorted.size) {
                      if (sorted[i].start < sorted[i - 1].end) {
                          hasNestedOrOverlap = true
                          break
                      }
                  }
                  if (hasNestedOrOverlap) {
                      // ParagraphStyle should not overlap, Throws an exception if there is
                      // overlapping paragraphStyle.
                      // [*************************************].....
                      // ...[xxxxxx].................................
                      // ...............[xxxxxxxxxx].................
                      // ..............................[xxxxxxxxxxxx]
                      // ................... [**]...[**]...[**]..[**]
                      val previousEnds = mutableIntListOf(sorted[0].end)
                      for (i in 1 until sorted.size) {
                          val current = sorted[i]
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2136-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2136
    endLine: 2170
    sha256: 01b3cced98c33752278b82cd9aed47324ddf4bc7ed020e262eb28f36da630414
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          fullRange: Boolean = false,
      ): List<Range<out Annotation>>? {
          requirePrecondition(start <= end) {
              "start ($start) should be less than or equal to end ($end)"
          }
          val nonNullRanges = ranges ?: return null
          if (fullRange && !excludeParagraphStyles) return nonNullRanges
          val len = nonNullRanges.size
          var result: ArrayList<Range<out Annotation>>? = null
          for (i in 0 until len) {
              val range = nonNullRanges[i]
              if (
                  (!excludeParagraphStyles || range.item !is ParagraphStyle) &&
                      (fullRange || intersect(start, end, range.start, range.end))
              ) {
                  val list = result ?: ArrayList<Range<out Annotation>>(len).also { result = it }
                  if (fullRange) {
                      list.add(range)
                  } else {
                      val clippedStart = range.start.fastCoerceIn(start, end) - start
                      val clippedEnd = range.end.fastCoerceIn(start, end) - start
                      list.add(
                          if (clippedStart == range.start && clippedEnd == range.end) {
                              range
                          } else {
                              Range(
                                  item = range.item,
                                  start = clippedStart,
                                  end = clippedEnd,
                                  tag = range.tag,
                              )
                          }
                      )
                  }
              }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2171-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2171
    endLine: 2205
    sha256: fd8131fb0dad0df1cbdf52ae45cb6c7e8adefb8c0531c7cdeea7a6efb80523a7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }
          return result
      }

      /**
       * Create an [AnnotatedString] with a [spanStyle] that will apply to the whole text.
       *
       * @param text the text to be styled
       * @param spanStyle [SpanStyle] to be applied to whole text
       * @param paragraphStyle [ParagraphStyle] to be applied to whole text
       */
      public fun AnnotatedString(
          text: String,
          spanStyle: SpanStyle,
          paragraphStyle: ParagraphStyle? = null,
      ): AnnotatedString =
          AnnotatedString(
              text,
              listOf(Range(spanStyle, 0, text.length)),
              if (paragraphStyle == null) emptyList() else listOf(Range(paragraphStyle, 0, text.length)),
          )

      /**
       * Create an [AnnotatedString] with a [paragraphStyle] that will apply to the whole text.
       *
       * @param text the text to be styled
       * @param paragraphStyle [ParagraphStyle] to be applied to whole text
       */
      public fun AnnotatedString(text: String, paragraphStyle: ParagraphStyle): AnnotatedString =
          AnnotatedString(text, emptyList(), listOf(Range(paragraphStyle, 0, text.length)))

      /**
       * Build a new [AnnotatedString] by populating newly created [AnnotatedString.Builder] provided by
       * [builder].
       *
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2206-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2206
    endLine: 2240
    sha256: a823dc757b752629dba07896523bd077703a400b670852891b0820aef815e314
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderLambdaSample
       * @param builder lambda to modify [AnnotatedString.Builder]
       */
      public inline fun buildAnnotatedString(builder: (Builder).() -> Unit): AnnotatedString =
          Builder().apply(builder).toAnnotatedString()

      /**
       * Helper function that checks if the range [baseStart, baseEnd) contains the range [targetStart,
       * targetEnd).
       *
       * @return true if
       *   [baseStart, baseEnd) contains [targetStart, targetEnd), vice versa. When [baseStart]==[baseEnd]
       *   it return true iff [targetStart]==[targetEnd]==[baseStart].
       */
      internal fun contains(baseStart: Int, baseEnd: Int, targetStart: Int, targetEnd: Int) =
          (baseStart <= targetStart && targetEnd <= baseEnd) &&
              (baseEnd != targetEnd || (targetStart == targetEnd) == (baseStart == baseEnd))

      /**
       * Helper function that checks if the range [lStart, lEnd) intersects with the range [rStart, rEnd).
       *
       * @return [lStart, lEnd) intersects with range [rStart, rEnd), vice versa.
       */
      internal fun intersect(lStart: Int, lEnd: Int, rStart: Int, rEnd: Int): Boolean {
          // We can check if two ranges intersect just by performing the following operation:
          //
          //     lStart < rEnd && rStart < lEnd
          //
          // This operation handles all cases, including when one of the ranges is fully included in the
          // other ranges. This is however not enough in this particular case because our ranges are open
          // at the end, but closed at the start.
          //
          // This means the test above would fail cases like: [1, 4) intersect [1, 1)
          // To address this we check if either one of the ranges is a "point" (empty selection). If
          // that's the case and both ranges share the same start point, then they intersect.
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2241-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 2241
    endLine: 2266
    sha256: d8fb48777d7a421e2a10d297a95e2b70391f9458c9feb1fa8d16306591dadc92
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
          //
          // In addition, we use bitwise operators (or, and) instead of boolean operators (||, &&) to
          // generate branchless code.
          return ((lStart == lEnd) or (rStart == rEnd) and (lStart == rStart)) or
              ((lStart < rEnd) and (rStart < lEnd))
      }

      /**
       * Lazily holds [DefaultBulletParagraphStyle] on a `private object` with [@JvmField] so referencing
       * [AnnotatedString] or `AnnotatedStringKt` does not eagerly allocate a [ParagraphStyle] or trigger
       * [Bullet] class initialization during cold start, and R8 can tree-shake it when bullet lists are
       * unused.
       */
      private object DefaultBulletParagraphStyleHolder {
          @JvmField
          val DefaultBulletParagraphStyle: ParagraphStyle =
              ParagraphStyle(
                  textIndent = TextIndent(Bullet.DefaultIndentation, Bullet.DefaultIndentation)
              )
      }

      private val EmptyAnnotatedString: AnnotatedString = AnnotatedString("")

      /** Returns an AnnotatedString with empty text and no annotations. */
      internal fun emptyAnnotatedString() = EmptyAnnotatedString
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-246-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 246
    endLine: 280
    sha256: a4a25b56b79768b5d3247fe57a17fdf6355834fcd74953d9864f6eca37c765fa
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          while (previousEnds.isNotEmpty()) {
                              val previousEnd = previousEnds.last()
                              if (current.start >= previousEnd) {
                                  previousEnds.removeAt(previousEnds.size - 1)
                              } else {
                                  requirePrecondition(current.end <= previousEnd) {
                                      "Paragraph overlap not allowed, end ${current.end} should be less than or equal to $previousEnd"
                                  }
                                  break
                              }
                          }
                          previousEnds.add(current.end)
                      }
                  }
              }
          }

          public override val length: Int
              get() = text.length

          public override operator fun get(index: Int): Char = text[index]

          /**
           * Return a substring for the AnnotatedString and include the styles in the range of
           * [startIndex] (inclusive) and [endIndex] (exclusive).
           *
           * @param startIndex the inclusive start offset of the range
           * @param endIndex the exclusive end offset of the range
           */
          public override fun subSequence(startIndex: Int, endIndex: Int): AnnotatedString {
              requirePrecondition(startIndex <= endIndex) {
                  "start ($startIndex) should be less or equal to end ($endIndex)"
              }
              if (startIndex == 0 && endIndex == text.length) return this
              val text = text.substring(startIndex, endIndex)
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-281-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 281
    endLine: 315
    sha256: 34e897dee4faccfc3e6b8644f604b1166c4c735aff598aac3a5527d388d8493f
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return AnnotatedString(
                  text = text,
                  annotations = filterRanges(annotations, startIndex, endIndex),
                  trusted = true,
              )
          }

          /**
           * Return a substring for the [AnnotatedString] and include the styles in the given [range].
           *
           * @param range the text range
           * @see subSequence(start: Int, end: Int)
           */
          public fun subSequence(range: TextRange): AnnotatedString {
              return subSequence(range.min, range.max)
          }

          @Stable
          public operator fun plus(other: AnnotatedString): AnnotatedString {
              val lhsAnnotations = this.annotations
              val rhsAnnotations = other.annotations
              if (other.text.isEmpty() && rhsAnnotations == null) return this
              if (this.text.isEmpty() && lhsAnnotations == null) return other
              val offset = this.text.length
              val combined =
                  when {
                      lhsAnnotations == null && rhsAnnotations == null -> null
                      rhsAnnotations == null -> lhsAnnotations
                      lhsAnnotations == null && offset == 0 -> rhsAnnotations
                      lhsAnnotations == null ->
                          ArrayList<Range<out Annotation>>(rhsAnnotations.size).also { list ->
                              rhsAnnotations.fastForEach {
                                  list.add(Range(it.item, offset + it.start, offset + it.end, it.tag))
                              }
                          }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-316-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 316
    endLine: 350
    sha256: bbd9c0eb42d855167a2f8942524c727347fce4ead65804c7f7d3e48148e45255
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      else ->
                          ArrayList<Range<out Annotation>>(lhsAnnotations.size + rhsAnnotations.size)
                              .also { list ->
                                  lhsAnnotations.fastForEach { list.add(it) }
                                  rhsAnnotations.fastForEach {
                                      list.add(Range(it.item, offset + it.start, offset + it.end, it.tag))
                                  }
                              }
                  }
              return AnnotatedString(
                  text = this.text + other.text,
                  annotations = combined,
                  trusted = true,
              )
          }

          /**
           * Shared helper for both [getStringAnnotations] calls:
           * - `getStringAnnotations(tag: String, start: Int, end: Int)` passes a non-null [tag] to match
           *   only [StringAnnotation] items where `range.tag == tag`.
           * - `getStringAnnotations(start: Int, end: Int)` passes `tag = null` to match all
           *   [StringAnnotation] items for any tag.
           *
           * The `item is StringAnnotation` check skips all other items ([SpanStyle], [ParagraphStyle],
           * [Bullet], [TtsAnnotation], [LinkAnnotation]) even though they use `""` for `Range.tag`. A
           * search for `tag = ""` only returns [StringAnnotation] items that were added with an empty
           * `""` tag via [Builder.addStringAnnotation] or [Builder.pushStringAnnotation].
           */
          private fun queryStringAnnotations(tag: String?, start: Int, end: Int): List<Range<String>> {
              if (!hasOtherAnnotations) return emptyList()
              val list = annotations ?: return emptyList()
              var result: ArrayList<Range<String>>? = null
              list.fastForEach { range ->
                  val item = range.item
                  if (
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-351-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 351
    endLine: 385
    sha256: 6704d4679485e42c3f3421810eb5f7acc24fa876b1e1cb95f4b496285f153db6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      item is StringAnnotation &&
                          (tag == null || tag == range.tag) &&
                          intersect(start, end, range.start, range.end)
                  ) {
                      val matching = result ?: ArrayList<Range<String>>().also { result = it }
                      matching.add(Range(item.value, range.start, range.end, range.tag))
                  }
              }
              return result ?: emptyList()
          }

          /**
           * Query the string annotations attached on this [AnnotatedString]. Annotations are metadata
           * attached on the [AnnotatedString], for example, a URL is a string metadata attached on the a
           * certain range. Annotations are also store with [Range] like the styles.
           *
           * @param tag the tag of the annotations that is being queried. It's used to distinguish the
           *   annotations for different purposes.
           * @param start the start of the query range, inclusive.
           * @param end the end of the query range, exclusive.
           * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
           *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
           *   list will be returned.
           */
          public fun getStringAnnotations(tag: String, start: Int, end: Int): List<Range<String>> =
              queryStringAnnotations(tag, start, end)

          /**
           * Returns true if [getStringAnnotations] with the same parameters would return a non-empty list
           */
          public fun hasStringAnnotations(tag: String, start: Int, end: Int): Boolean {
              if (!hasOtherAnnotations) return false
              return annotations?.fastAny {
                  it.item is StringAnnotation && tag == it.tag && intersect(start, end, it.start, it.end)
              } ?: false
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 36
    endLine: 70
    sha256: 034a539111aede21d1388ce583ecaf8530d7097f01f346e33c95539dad94da5d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.unit.sp
      import androidx.compose.ui.util.fastAny
      import androidx.compose.ui.util.fastCoerceIn
      import androidx.compose.ui.util.fastForEach
      import androidx.compose.ui.util.fastMap
      import kotlin.jvm.JvmField
      import kotlin.jvm.JvmName

      /**
       * Text with multiple styles.
       *
       * [SpanStyle] applies character-level styling (such as color, font, or decorations) to a range of
       * text. [ParagraphStyle] applies paragraph-level layout configuration (such as alignment, line
       * height, or indent) to the entire paragraph.
       *
       * Use [Builder] to construct.
       *
       * ### Precedence and Merging Rules
       * When multiple [SpanStyle]s are applied to overlapping ranges, they are merged character by
       * character:
       * - Styles appearing later in the [spanStyles] list take precedence and overwrite matching
       *   properties of earlier styles.
       * - Any unspecified properties (such as [androidx.compose.ui.graphics.Color.Unspecified] or
       *   [TextUnit.Unspecified]) do not overwrite prior styles, retaining the value from the previous
       *   style in the stack or the default text style.
       *
       * ### Paragraphs Arrangement
       *
       * [ParagraphStyle]s can be applied to parts of the text. However, paragraph ranges must not
       * partially overlap. They can only be nested or fully overlapping. If ranges are invalid, an
       * [IllegalArgumentException] is thrown.
       *
       * Valid arrangements (nested or non-overlapping):
       * - Non-overlapping: `\[abc\](def)` (two separate paragraphs)
       * - Nested: `\[abc(def)ghi\]` (inner paragraph `(def)` nested inside outer `\[abc...ghi\]`)
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-386-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 386
    endLine: 420
    sha256: bdaed6dcc7a72d5703653c31b5722e743b97a64159d0d310a03e307737c1e8dd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }

          /**
           * Query all of the string annotations attached on this [AnnotatedString].
           *
           * @param start the start of the query range, inclusive.
           * @param end the end of the query range, exclusive.
           * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
           *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
           *   list will be returned.
           */
          public fun getStringAnnotations(start: Int, end: Int): List<Range<String>> =
              queryStringAnnotations(null, start, end)

          /**
           * Query all of the [TtsAnnotation]s attached on this [AnnotatedString].
           *
           * @param start the start of the query range, inclusive.
           * @param end the end of the query range, exclusive.
           * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
           *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
           *   list will be returned.
           */
          @Suppress("UNCHECKED_CAST")
          public fun getTtsAnnotations(start: Int, end: Int): List<Range<TtsAnnotation>> {
              if (!hasOtherAnnotations) return emptyList()
              val list = annotations ?: return emptyList()
              var result: ArrayList<Range<TtsAnnotation>>? = null
              list.fastForEach { range ->
                  if (range.item is TtsAnnotation && intersect(start, end, range.start, range.end)) {
                      val matching = result ?: ArrayList<Range<TtsAnnotation>>().also { result = it }
                      matching.add(range as Range<TtsAnnotation>)
                  }
              }
              return result ?: emptyList()
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-421-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 421
    endLine: 455
    sha256: 8b8b2d9bea1789ece16a5f51b22d04786230d056425e6d7e09115c1a2e0264dd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          }

          /**
           * Query all of the [UrlAnnotation]s attached on this [AnnotatedString].
           *
           * @param start the start of the query range, inclusive.
           * @param end the end of the query range, exclusive.
           * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
           *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
           *   list will be returned.
           */
          @ExperimentalTextApi
          @Suppress("UNCHECKED_CAST", "Deprecation")
          @Deprecated("Use LinkAnnotation API instead", ReplaceWith("getLinkAnnotations(start, end)"))
          public fun getUrlAnnotations(start: Int, end: Int): List<Range<UrlAnnotation>> {
              if (!hasOtherAnnotations) return emptyList()
              val list = annotations ?: return emptyList()
              var result: ArrayList<Range<UrlAnnotation>>? = null
              list.fastForEach { range ->
                  if (range.item is UrlAnnotation && intersect(start, end, range.start, range.end)) {
                      val matching = result ?: ArrayList<Range<UrlAnnotation>>().also { result = it }
                      matching.add(range as Range<UrlAnnotation>)
                  }
              }
              return result ?: emptyList()
          }

          /**
           * Query all of the [LinkAnnotation]s attached on this [AnnotatedString].
           *
           * @param start the start of the query range, inclusive.
           * @param end the end of the query range, exclusive.
           * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
           *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
           *   list will be returned.
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-456-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 456
    endLine: 490
    sha256: 26b5b5b465436c498fdf5aef03a9407223c13267b19ebf2881727be58b79ab23
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           */
          @Suppress("UNCHECKED_CAST")
          public fun getLinkAnnotations(start: Int, end: Int): List<Range<LinkAnnotation>> {
              if (!hasOtherAnnotations) return emptyList()
              val list = annotations ?: return emptyList()
              var result: ArrayList<Range<LinkAnnotation>>? = null
              list.fastForEach { range ->
                  if (range.item is LinkAnnotation && intersect(start, end, range.start, range.end)) {
                      val matching = result ?: ArrayList<Range<LinkAnnotation>>().also { result = it }
                      matching.add(range as Range<LinkAnnotation>)
                  }
              }
              return result ?: emptyList()
          }

          /**
           * Returns true if [getLinkAnnotations] with the same parameters would return a non-empty list
           */
          public fun hasLinkAnnotations(start: Int, end: Int): Boolean {
              if (!hasOtherAnnotations) return false
              return annotations?.fastAny {
                  it.item is LinkAnnotation && intersect(start, end, it.start, it.end)
              } ?: false
          }

          /**
           * Queries all [DrawAnnotation]s attached on this [AnnotatedString].
           *
           * @param start inclusive start of the query range
           * @param end exclusive end of the query range
           * @return a list of annotations stored in [Range]. Returns all annotations that intersect with
           *   `[start, end)`, or an empty list when [start] is greater than [end]
           */
          @Suppress("UNCHECKED_CAST")
          public fun getDrawAnnotations(start: Int, end: Int): List<Range<DrawAnnotation>> {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-491-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 491
    endLine: 525
    sha256: dcd20a273ddfd0cd704874832fba4d1ff9be130f27770b6089ae3d02fd1bb89e
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              if (!hasOtherAnnotations) return emptyList()
              val list = annotations ?: return emptyList()
              var result: ArrayList<Range<DrawAnnotation>>? = null
              list.fastForEach { range ->
                  if (range.item is DrawAnnotation && intersect(start, end, range.start, range.end)) {
                      val matching = result ?: ArrayList<Range<DrawAnnotation>>().also { result = it }
                      matching.add(range as Range<DrawAnnotation>)
                  }
              }
              return result ?: emptyList()
          }

          /**
           * Returns true if [getDrawAnnotations] with the same parameters would return a non-empty list.
           *
           * @param start inclusive start of the query range
           * @param end exclusive end of the query range
           * @see DrawAnnotation
           */
          public fun hasDrawAnnotations(start: Int, end: Int): Boolean {
              if (!hasOtherAnnotations) return false
              return annotations?.fastAny {
                  it.item is DrawAnnotation && intersect(start, end, it.start, it.end)
              } ?: false
          }

          public override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other !is AnnotatedString) return false
              if (text != other.text) return false
              if (annotations != other.annotations) return false
              return true
          }

          public override fun hashCode(): Int {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-526-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 526
    endLine: 560
    sha256: 93d8f40fe57f609ab4ea7e0086acff3765467ee50744a44ec9811d84b6448972
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return 31 * text.hashCode() + (annotations?.hashCode() ?: 0)
          }

          public override fun toString(): String {
              // AnnotatedString.toString has special value, it converts it into regular String
              // rather than debug string.
              return text
          }

          /**
           * Compare the annotations between this and another [AnnotatedString].
           *
           * This may be used for fast partial equality checks.
           *
           * Note that this checks all annotations including [spanStyles] and [paragraphStyles], but
           * [equals] still may be false if [text] is different.
           *
           * @param other to compare annotations with
           * @return true if and only if this compares equal on annotations with other
           */
          public fun hasEqualAnnotations(other: AnnotatedString): Boolean =
              this.annotations == other.annotations

          /**
           * Returns true if layout-affecting annotations between this [AnnotatedString] and [other] are
           * the same.
           *
           * * Compares non-[DrawAnnotation] ranges—such as [SpanStyle], [ParagraphStyle], [Bullet],
           *   [LinkAnnotation], [TtsAnnotation], and [StringAnnotation]—in place without allocating
           *   intermediate lists.
           * * Ignores [DrawAnnotation] entries because they only run during the draw phase and do not
           *   change text measurement or layout.
           * * Does not compare [text], matching [hasEqualAnnotations].
           *
           * @param other [AnnotatedString] whose layout-affecting annotations are compared with this
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-561-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 561
    endLine: 595
    sha256: a058706e135c52bdfbc41fcf2d6610685d4f009409c1b56763b8f98fb8962159
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *   instance
           * @return true if all non-[DrawAnnotation] ranges match in order, bounds, tag, and value
           * @see hasSameDrawAffectingAnnotations
           * @see hasEqualAnnotations
           * @see TextStyle.hasSameLayoutAffectingAttributes
           */
          public fun hasSameLayoutAffectingAnnotations(other: AnnotatedString): Boolean {
              if (this === other || this.annotations === other.annotations) return true
              val a = this.annotations
              val b = other.annotations
              val aSize = a?.size ?: 0
              val bSize = b?.size ?: 0
              var i = 0
              var j = 0
              while (true) {
                  while (i < aSize && a!![i].item is DrawAnnotation) i++
                  while (j < bSize && b!![j].item is DrawAnnotation) j++
                  if (i >= aSize || j >= bSize) {
                      return i >= aSize && j >= bSize
                  }
                  if (a!![i] != b!![j]) return false
                  i++
                  j++
              }
          }

          /**
           * Returns true if draw-affecting [DrawAnnotation] ranges between this [AnnotatedString] and
           * [other] are the same.
           *
           * * Compares [DrawAnnotation] ranges in order (including `[start, end)` bounds, `tag`, and item
           *   equality) in place without allocating intermediate lists.
           * * Ignores non-[DrawAnnotation] annotations and [text], matching [hasEqualAnnotations].
           *
           * @param other [AnnotatedString] whose [DrawAnnotation] ranges are compared with this instance
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-596-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 596
    endLine: 630
    sha256: d47154360526b8d5d0b275e1b2b6462fa59d4d3350e99eb3c083d134c3ea2f58
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @return true if all [DrawAnnotation] ranges match in order, bounds, tag, and value
           * @see hasSameLayoutAffectingAnnotations
           * @see hasEqualAnnotations
           * @see TextStyle.hasSameDrawAffectingAttributes
           */
          public fun hasSameDrawAffectingAnnotations(other: AnnotatedString): Boolean {
              if (this === other || this.annotations === other.annotations) return true
              val a = this.annotations
              val b = other.annotations
              val aSize = a?.size ?: 0
              val bSize = b?.size ?: 0
              var i = 0
              var j = 0
              while (true) {
                  while (i < aSize && a!![i].item !is DrawAnnotation) i++
                  while (j < bSize && b!![j].item !is DrawAnnotation) j++
                  if (i >= aSize || j >= bSize) {
                      return i >= aSize && j >= bSize
                  }
                  if (a!![i] != b!![j]) return false
                  i++
                  j++
              }
          }

          /**
           * Computes a hash code over all annotations except draw-only [DrawAnnotation] entries, matching
           * the equality contract of [hasSameLayoutAffectingAnnotations].
           *
           * Called by [CacheTextLayoutInput.hashCode] in `TextMeasurer.kt` so that layout cache lookups
           * hash and compare [AnnotatedString] keys without invalidating on [DrawAnnotation]-only
           * changes.
           */
          internal fun hashCodeLayoutAffectingAnnotations(): Int {
              val list = annotations ?: return 0
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-631-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 631
    endLine: 665
    sha256: 3922044ae6c4e2db0e5228e380597ac7947125dffe917f159d2316f371a314f2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              var hash = 1
              var hasAny = false
              list.fastForEach { range ->
                  if (range.item !is DrawAnnotation) {
                      hash = 31 * hash + range.hashCode()
                      hasAny = true
                  }
              }
              return if (hasAny) hash else 0
          }

          /**
           * Returns a new [AnnotatedString] where a list of annotations contains the results of applying
           * the given [transform] function to each element in the original annotations list.
           *
           * @sample androidx.compose.ui.text.samples.AnnotatedStringMapAnnotationsSamples
           */
          public fun mapAnnotations(
              transform: (Range<out Annotation>) -> Range<out Annotation>
          ): AnnotatedString {
              val current = annotations ?: return this
              var mapped: ArrayList<Range<out Annotation>>? = null
              for (i in 0 until current.size) {
                  val item = current[i]
                  val next = transform(item)
                  if (mapped != null) {
                      mapped.add(next)
                  } else if (next !== item) {
                      mapped = ArrayList(current.size)
                      for (j in 0 until i) {
                          mapped.add(current[j])
                      }
                      mapped.add(next)
                  }
              }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-666-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 666
    endLine: 700
    sha256: 1ba54c338bc318828a6d08bfd82e6509588ca1260dcdf92e8f088ebb121f6a1a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return if (mapped != null) {
                  AnnotatedString(text = text, annotations = mapped, trusted = true)
              } else {
                  this
              }
          }

          /**
           * Returns a new [AnnotatedString] where a list of annotations contains all elements yielded
           * from results [transform] function being invoked on each element of original annotations list.
           *
           * @see mapAnnotations
           */
          public fun flatMapAnnotations(
              transform: (Range<out Annotation>) -> List<Range<out Annotation>>
          ): AnnotatedString {
              val current = annotations ?: return this
              val mapped = ArrayList<Range<out Annotation>>(current.size)
              current.fastForEach { mapped.addAll(transform(it)) }
              return AnnotatedString(
                  text = text,
                  annotations = if (mapped.isEmpty()) null else mapped,
                  trusted = true,
              )
          }

          /**
           * The information attached on the text such as a [SpanStyle].
           *
           * @param item The object attached to [AnnotatedString]s.
           * @param start The start of the range where [item] takes effect. It's inclusive
           * @param end The end of the range where [item] takes effect. It's exclusive
           * @param tag The tag used to distinguish the different ranges. It is useful to store custom
           *   data. And [Range]s with same tag can be queried with functions such as
           *   [getStringAnnotations].
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-701-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 701
    endLine: 735
    sha256: 7ed3559d76dffcfcc321ef868809fb59702f07396eaa07d13d7d336f2d4440d0
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
           */
          @Immutable
          @Suppress("DataClassDefinition")
          public data class Range<T>(
              public val item: T,
              public val start: Int,
              public val end: Int,
              public val tag: String,
          ) {
              public constructor(item: T, start: Int, end: Int) : this(item, start, end, "")

              init {
                  requirePrecondition(start <= end) { "Reversed range is not supported" }
              }
          }

          /**
           * Builds an [AnnotatedString] incrementally.
           *
           * Implements [Appendable] for compatibility with standard text APIs.
           *
           * @param capacity initial capacity for the internal buffer
           * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderSample
           * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderAppendableSample
           */
          public class Builder public constructor(capacity: Int = 16) : Appendable {

              private val text: StringBuilder = StringBuilder(capacity)

              /**
               * Stack of slots in [rangeBounds] and [rangeItems] for open ranges from [pushStyle] or
               * [pushAnnotation] that [pop] has not closed yet.
               */
              private val styleStack = mutableIntListOf()
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 71
    endLine: 105
    sha256: be3e2d3d31704e922c01f83ad3061a4d10f9559eb26a68e4d72f4c5f3027c9ff
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
       * - Fully overlapping: `\[(abc)\]`
       *
       * Invalid arrangement (partial overlap):
       * - Overlapping: `\[abc(def\]ghi)` (inner starts inside outer, but ends outside - invalid!)
       *
       * Gaps between paragraph styles are filled with default styles. Nested paragraphs are split and
       * merged with parent styles.
       *
       * @property text text to display
       * @see SpanStyle
       * @see ParagraphStyle
       */
      @Immutable
      public class AnnotatedString
      internal constructor(
          internal val annotations: List<Range<out Annotation>>?,
          public val text: String,
      ) : CharSequence {

          internal val spanStylesOrNull: List<Range<SpanStyle>>?
          /** All [SpanStyle] that have been applied to a range of this String */
          public val spanStyles: List<Range<SpanStyle>>
              get() = spanStylesOrNull ?: emptyList()

          internal val paragraphStylesOrNull: List<Range<ParagraphStyle>>?
          /** All [ParagraphStyle] that have been applied to a range of this String */
          public val paragraphStyles: List<Range<ParagraphStyle>>
              get() = paragraphStylesOrNull ?: emptyList()

          /**
           * True when [annotations] contains any [Annotation] other than [SpanStyle] or [ParagraphStyle]
           * (such as [StringAnnotation], [LinkAnnotation], [TtsAnnotation], [UrlAnnotation], [Bullet], or
           * [DrawAnnotation]), allowing query methods to skip scanning [annotations] when only styles are
           * present.
           */
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-736-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 736
    endLine: 770
    sha256: 15bfb5a3900c1c317852974db229445e9178a5f0c6b0b2865a914e55bf21022d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              /**
               * Flat `Long` list of packed `(start, end)` text offsets for each item in [rangeItems].
               * This skips making a range wrapper object for each style added or pushed:
               * ```
               *  +----------------------------------+----------------------------------+
               *  |            bits 63..32           |            bits 31..0            |
               *  |       start: Int (inclusive)     |        end: Int (exclusive)      |
               *  +----------------------------------+----------------------------------+
               * ```
               *
               * While a pushed range stays open on [styleStack], its low 32 bits hold [UNSET_RANGE_END]
               * (`Int.MIN_VALUE`). Calling [pop] sets the low 32 bits in place to the current [text]
               * length.
               */
              private val rangeBounds = mutableLongListOf()

              /**
               * Holds all objects of type [AnnotatedString.Annotation] including [SpanStyle]s and
               * [ParagraphStyle]s in order, matching [rangeBounds] 1-to-1.
               */
              private val rangeItems = ArrayList<Annotation>()

              /**
               * Lazy list of string tags that match [rangeBounds] 1-to-1.
               *
               * [SpanStyle], [ParagraphStyle], [Bullet], [TtsAnnotation], and [LinkAnnotation] ranges
               * always use an empty `""` tag. This list stays `null` until [recordRangeTag] sees a tag
               * that is not empty (such as from [addStringAnnotation]).
               */
              private var rangeTags: ArrayList<String>? = null

              private fun packRange(start: Int, end: Int): Long =
                  (start.toLong() shl RANGE_START_SHIFT) or (end.toLong() and RANGE_END_MASK)

              private fun toRange(index: Int, defaultEnd: Int): Range<out Annotation> {
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-771-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 771
    endLine: 805
    sha256: ebd75628f98403769d50a28bea217f8a62501a945b48d028433ac8717e7796be
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  val packed = rangeBounds[index]
                  val start = (packed shr RANGE_START_SHIFT).toInt()
                  val rawEnd = packed.toInt()
                  val end = if (rawEnd == UNSET_RANGE_END) defaultEnd else rawEnd
                  checkPrecondition(end != UNSET_RANGE_END) { "Item.end should be set first" }
                  return Range(
                      item = rangeItems[index],
                      start = start,
                      end = end,
                      tag = rangeTags?.get(index) ?: "",
                  )
              }

              /** Create an [Builder] instance using the given [String]. */
              public constructor(text: String) : this(text.length) {
                  append(text)
              }

              /** Create an [Builder] instance using the given [AnnotatedString]. */
              public constructor(text: AnnotatedString) : this(text.text.length) {
                  append(text)
              }

              /** Returns the length of the [String]. */
              public val length: Int
                  get() = text.length

              /**
               * Appends the given [String] to this [Builder].
               *
               * @param text the text to append
               */
              public fun append(text: String) {
                  this.text.append(text)
              }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-806-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 806
    endLine: 840
    sha256: eb8b4a1bc54c16b023f9ceea1ea183cabce6d95b0a12199e12f73b4af95867b2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
      
              @Deprecated(
                  message =
                      "Replaced by the append(Char) method that returns an Appendable. " +
                          "This method must be kept around for binary compatibility.",
                  level = DeprecationLevel.HIDDEN,
              )
              @Suppress("FunctionName", "unused")
              // Set the JvmName to preserve compatibility with bytecode that expects a void return type.
              @JvmName("append")
              public fun deprecated_append_returning_void(char: Char) {
                  append(char)
              }

              /**
               * Appends [text] to this [Builder] if non-null, and returns this [Builder].
               *
               * If [text] is an [AnnotatedString], all spans and annotations will be copied over as well.
               * No other subtypes of [CharSequence] will be treated specially. For example, any
               * platform-specific types, such as `SpannedString` on Android, will only have their text
               * copied and any other information held in the sequence, such as Android `Span`s, will be
               * dropped.
               *
               * @param text the text to append
               */
              @Suppress("BuilderSetStyle", "PARAMETER_NAME_CHANGED_ON_OVERRIDE")
              public override fun append(text: CharSequence?): Builder {
                  if (text is AnnotatedString) {
                      append(text)
                  } else {
                      this.text.append(text)
                  }
                  return this
              }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-841-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 841
    endLine: 875
    sha256: c95cbf96dca683d2b1559ac553c2cf8465d80a3f9e03b788fd0d77f805f246db
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              /**
               * Appends the range of [text] between [start] (inclusive) and [end] (exclusive) to this
               * [Builder] if non-null, and returns this [Builder].
               *
               * If [text] is an [AnnotatedString], all spans and annotations from [text] between [start]
               * and [end] will be copied over as well. No other subtypes of [CharSequence] will be
               * treated specially. For example, any platform-specific types, such as `SpannedString` on
               * Android, will only have their text copied and any other information held in the sequence,
               * such as Android `Span`s, will be dropped.
               *
               * @param text the text to append
               * @param start The index of the first character in [text] to copy over (inclusive).
               * @param end The index after the last character in [text] to copy over (exclusive).
               */
              @Suppress("BuilderSetStyle", "PARAMETER_NAME_CHANGED_ON_OVERRIDE")
              public override fun append(text: CharSequence?, start: Int, end: Int): Builder {
                  if (text is AnnotatedString) {
                      append(text, start, end)
                  } else {
                      this.text.append(text, start, end)
                  }
                  return this
              }

              // Kdoc comes from interface method.
              @Suppress("PARAMETER_NAME_CHANGED_ON_OVERRIDE")
              public override fun append(char: Char): Builder {
                  this.text.append(char)
                  return this
              }

              /**
               * Appends the given [AnnotatedString] to this [Builder].
               *
               * @param text the text to append
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-876-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 876
    endLine: 910
    sha256: f54ece7fd6ba1705f8e8cedeb882cd7d063da4a3f870c34401053605850c9e5a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               */
              public fun append(text: AnnotatedString) {
                  val start = this.text.length
                  this.text.append(text.text)
                  // offset every annotation with start and add to the builder
                  text.annotations?.fastForEach {
                      addAnnotation(it.item, start + it.start, start + it.end, it.tag)
                  }
              }

              /**
               * Appends the range of [text] between [start] (inclusive) and [end] (exclusive) to this
               * [Builder]. All spans and annotations from [text] between [start] and [end] will be copied
               * over as well.
               *
               * @param text the text to append
               * @param start The index of the first character in [text] to copy over (inclusive).
               * @param end The index after the last character in [text] to copy over (exclusive).
               */
              @Suppress("BuilderSetStyle")
              public fun append(text: AnnotatedString, start: Int, end: Int) {
                  val insertionStart = this.text.length
                  this.text.append(text.text, start, end)
                  // offset every annotation with insertionStart and add to the builder
                  if (start != end) {
                      val fullRange = start == 0 && end >= text.text.length
                      filterRanges(text.annotations, start, end, false, fullRange)?.fastForEach {
                          addAnnotation(
                              it.item,
                              insertionStart + it.start,
                              insertionStart + it.end,
                              it.tag,
                          )
                      }
                  }
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-911-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 911
    endLine: 945
    sha256: 1e186d4a9e8112319d245d881807f2adbcaf425337aafc49e7ac356cd62ae605
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              }

              /**
               * Saves [tag] for the item at [index]. On the first tag that is not empty, this makes
               * [rangeTags] and fills prior slots with `""`.
               */
              private fun recordRangeTag(index: Int, tag: String) {
                  val tags = rangeTags
                  if (tags != null) {
                      tags.add(tag)
                  } else if (tag.isNotEmpty()) {
                      val newTags = ArrayList<String>(index * 2 + 4)
                      for (i in 0 until index) newTags.add("")
                      newTags.add(tag)
                      rangeTags = newTags
                  }
              }

              /**
               * Adds a closed range on `[start, end)` to [rangeBounds], [rangeItems], and [rangeTags].
               */
              private fun addAnnotation(item: Annotation, start: Int, end: Int, tag: String) {
                  val idx = rangeItems.size
                  rangeBounds.add(packRange(start, end))
                  rangeItems.add(item)
                  recordRangeTag(idx, tag)
              }

              /**
               * Adds an open range starting at the current [text] length with [UNSET_RANGE_END] as its
               * temp end. Pushes its index onto [styleStack] and returns the stack slot for [pop].
               */
              private fun pushAnnotation(item: Annotation, tag: String): Int {
                  val idx = rangeItems.size
                  addAnnotation(item, text.length, UNSET_RANGE_END, tag)
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-946-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 946
    endLine: 980
    sha256: cd477b988ac2048cec8807c902aad6a0b9b03474802af362f48cb6c8dc538999
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  styleStack.add(idx)
                  return styleStack.size - 1
              }

              /**
               * Applies [style] to the given range.
               *
               * @param style [SpanStyle] to apply
               * @param start inclusive start offset
               * @param end exclusive end offset
               */
              public fun addStyle(style: SpanStyle, start: Int, end: Int) {
                  addAnnotation(style, start, end, "")
              }

              /**
               * Applies [style] to the given range, creating a separate paragraph.
               *
               * Paragraph ranges must follow paragraph arrangement rules. See [AnnotatedString] class
               * documentation for details and examples.
               *
               * @param style [ParagraphStyle] to apply
               * @param start inclusive start offset
               * @param end exclusive end offset
               */
              public fun addStyle(style: ParagraphStyle, start: Int, end: Int) {
                  addAnnotation(style, start, end, "")
              }

              /**
               * Associates a string annotation with a range.
               *
               * @param tag tag to identify the annotation
               * @param annotation string annotation value
               * @param start inclusive start offset
  - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-981-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt
    startLine: 981
    endLine: 1015
    sha256: 08e935756586bb0904484577b95bb5df51a603fe2ba5fad7f27e65ccfe7e6ab2
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
               * @param end exclusive end offset
               * @sample androidx.compose.ui.text.samples.AnnotatedStringAddStringAnnotationSample
               */
              public fun addStringAnnotation(tag: String, annotation: String, start: Int, end: Int) {
                  addAnnotation(StringAnnotation(annotation), start, end, tag)
              }

              /**
               * Set a [TtsAnnotation] for the given range defined by [start] and [end].
               *
               * @param ttsAnnotation an object that stores text to speech metadata that intended for the
               *   TTS engine.
               * @param start the inclusive starting offset of the range
               * @param end the exclusive end offset of the range
               * @sample androidx.compose.ui.text.samples.AnnotatedStringAddStringAnnotationSample
               * @see getStringAnnotations
               */
              @Suppress("SetterReturnsThis")
              public fun addTtsAnnotation(ttsAnnotation: TtsAnnotation, start: Int, end: Int) {
                  addAnnotation(ttsAnnotation, start, end, "")
              }

              /**
               * Set a [UrlAnnotation] for the given range defined by [start] and [end]. URLs may be
               * treated specially by screen readers, including being identified while reading text with
               * an audio icon or being summarized in a links menu.
               *
               * @param urlAnnotation A [UrlAnnotation] object that stores the URL being linked to.
               * @param start the inclusive starting offset of the range
               * @param end the exclusive end offset of the range
               * @sample androidx.compose.ui.text.samples.AnnotatedStringAddStringAnnotationSample
               * @see getStringAnnotations
               */
              @ExperimentalTextApi
              @Suppress("SetterReturnsThis", "Deprecation")
compose:
  id: live-androidx-ui-ui-text-ui-text-annotatedstring
  artifact: androidx.compose.ui:ui-text
  fqn: androidx.compose.ui.text
  sections:
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1016
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1016–1050)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1016-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1051
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1051–1085)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1051-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-106
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 106–140)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-106-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1086
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1086–1120)
      aliases:
        - androidx.compose.ui.text.withDrawAnnotation
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1086-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1121
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1121–1155)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1121-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1156
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1156–1190)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1156-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1191
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1191–1225)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1191-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1226
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1226–1260)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1226-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1261
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1261–1295)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1261-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1296
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1296–1330)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1296-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1331
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1331–1365)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1331-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1366
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1366–1400)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1366-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1401
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1401–1435)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1401-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-141
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 141–175)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-141-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1436
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1436–1470)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1436-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1471
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1471–1505)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1471-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1506
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1506–1540)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1506-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1541
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1541–1575)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1541-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1576
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1576–1610)
      aliases:
        - androidx.compose.ui.text.withStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1576-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1611
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1611–1645)
      aliases:
        - androidx.compose.ui.text.withStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1611-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1646
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1646–1680)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.withStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1646-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1681
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1681–1715)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1681-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1716
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1716–1750)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1716-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1751
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1751–1785)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.toUpperCase
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1751-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-176
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 176–210)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-176-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1786
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1786–1820)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.toUpperCase
        - androidx.compose.ui.text.toLowerCase
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1786-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1821
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1821–1855)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.toLowerCase
        - androidx.compose.ui.text.capitalize
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1821-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1856
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1856–1890)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.capitalize
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1856-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1891
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1891–1925)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.decapitalize
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1891-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1926
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1926–1960)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.decapitalize
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1926-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1961
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1961–1995)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.withStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1961-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1996
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 1996–2030)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.withAnnotation
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1996-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2031
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2031–2065)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.withAnnotation
        - androidx.compose.ui.text.withLink
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2031-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2066
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2066–2100)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.withLink
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2066-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2101
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2101–2135)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.withDrawAnnotation
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2101-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-211
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 211–245)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-211-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2136
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2136–2170)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2136-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2171
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2171–2205)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2171-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2206
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2206–2240)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
        - androidx.compose.ui.text.buildAnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2206-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2241
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 2241–2266)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2241-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-246
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 246–280)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-246-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-281
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 281–315)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-281-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-316
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 316–350)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-316-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-351
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 351–385)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-351-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-36
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 36–70)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-36-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-386
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 386–420)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-386-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-421
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 421–455)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-421-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-456
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 456–490)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-456-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-491
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 491–525)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-491-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-526
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 526–560)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-526-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-561
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 561–595)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-561-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-596
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 596–630)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-596-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-631
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 631–665)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-631-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-666
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 666–700)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-666-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-701
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 701–735)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-701-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-71
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 71–105)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-71-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-736
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 736–770)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-736-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-771
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 771–805)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-771-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-806
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 806–840)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-806-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-841
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 841–875)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-841-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-876
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 876–910)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-876-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-911
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 911–945)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-911-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-946
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 946–980)
      aliases:
        - androidx.compose.ui.text.AnnotatedString
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-946-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-annotatedstring-lines-981
      title: androidx.compose.ui.text AnnotatedString.kt source (lines 981–1015)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-annotatedstring-lines-981-source
      relatedIds: []
---

# androidx.compose.ui.text AnnotatedString.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt

## androidx.compose.ui.text AnnotatedString.kt source (lines 1–35)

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

package androidx.compose.ui.text

import androidx.collection.mutableIntListOf
import androidx.collection.mutableLongListOf
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.saveable.Saver
import androidx.compose.ui.text.AnnotatedString.Annotation
import androidx.compose.ui.text.AnnotatedString.Builder
import androidx.compose.ui.text.AnnotatedString.Range
import androidx.compose.ui.text.internal.checkPrecondition
import androidx.compose.ui.text.internal.requirePrecondition
import androidx.compose.ui.text.intl.Locale
import androidx.compose.ui.text.intl.LocaleList
import androidx.compose.ui.text.style.TextIndent
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.TextUnitType.Companion.Em
import androidx.compose.ui.unit.TextUnitType.Companion.Sp
import androidx.compose.ui.unit.em

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/9f2d8dbb1abcac474493625d39046a7d76e2fb22/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1016–1050)

        @Deprecated(
            "Use LinkAnnotation API for links instead",
            ReplaceWith("addLink(, start, end)"),
        )
        public fun addUrlAnnotation(urlAnnotation: UrlAnnotation, start: Int, end: Int) {
            addAnnotation(urlAnnotation, start, end, "")
        }

        /**
         * Associates a URL link with a range.
         *
         * Clicking the text opens the URL using [androidx.compose.ui.platform.UriHandler].
         *
         * Screen readers present URLs in different ways, such as using a links menu or audio cues.
         *
         * @param url the target URL
         * @param start inclusive start offset
         * @param end exclusive end offset
         */
        @Suppress("SetterReturnsThis")
        public fun addLink(url: LinkAnnotation.Url, start: Int, end: Int) {
            addAnnotation(url, start, end, "")
        }

        /**
         * Associates a clickable link with a range.
         *
         * Clicking the text triggers a [LinkInteractionListener] with [clickable].
         *
         * Screen readers present clickables in different ways, such as using a links menu or audio
         * cues.
         *
         * @param clickable click metadata
         * @param start inclusive start offset
         * @param end exclusive end offset

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1016-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1051–1085)

         */
        @Suppress("SetterReturnsThis")
        public fun addLink(clickable: LinkAnnotation.Clickable, start: Int, end: Int) {
            addAnnotation(clickable, start, end, "")
        }

        /**
         * Adds an annotation to draw a bullet. Unlike another overload, this one doesn't add a
         * separate [ParagraphStyle]. As so for bullet to be rendered, make sure it starts on a
         * separate line by adding a newline before or wrapping with a [ParagraphStyle].
         *
         * For a convenient API to create a bullet list check [withBulletList].
         *
         * @param bullet a bullet to draw before the text
         * @param start the inclusive starting offset of the range
         * @param end the exclusive end offset of the range
         * @see withBulletList
         */
        public fun addBullet(bullet: Bullet, start: Int, end: Int) {
            addAnnotation(bullet, start, end, "")
        }

        /**
         * Adds an annotation to draw a [bullet] together with a paragraph that adds an
         * [indentation].
         *
         * @param bullet a bullet to draw before the text
         * @param indentation indentation that is added to the paragraph. Note that this indentation
         *   should be large enough to fit a bullet and a padding between the bullet and beginning
         *   of the paragraph
         * @param start the inclusive starting offset of the range
         * @param end the exclusive end offset of the range
         * @see withBulletList
         */
        public fun addBullet(bullet: Bullet, indentation: TextUnit, start: Int, end: Int) {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1051-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 106–140)

    internal val hasOtherAnnotations: Boolean

    /**
     * Creates an [AnnotatedString] with pre-validated annotations.
     *
     * @param text text to display
     * @param annotations list of annotations to apply to text
     * @param trusted true if [annotations] is already safely sorted and immutable (e.g. built by
     *   [Builder] or [transform]) and does not require defensive copying.
     */
    internal constructor(
        text: String,
        annotations: List<Range<out Annotation>>?,
        trusted: Boolean,
    ) : this(
        annotations = annotations.nullIfEmpty()?.let { if (trusted) it else ArrayList(it) },
        text = text,
    )

    /**
     * Creates an [AnnotatedString] with styles.
     *
     * Use alternative constructor for other [Annotation] types.
     *
     * @param text text to display
     * @param spanStyles styles to apply to text. Overlapping [SpanStyle]s merge (see
     *   [AnnotatedString] merging rules).
     * @param paragraphStyles paragraph styles to apply to ranges of text. Ranges must follow the
     *   paragraph arrangement rules (see [AnnotatedString] class documentation).
     * @throws IllegalArgumentException if [paragraphStyles] contains invalid overlapping ranges
     * @sample androidx.compose.ui.text.samples.AnnotatedStringConstructorSample
     * @see SpanStyle
     * @see ParagraphStyle
     */
    public constructor(

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1086–1120)

            addAnnotation(
                ParagraphStyle(textIndent = TextIndent(indentation, indentation)),
                start,
                end,
                "",
            )
            addAnnotation(bullet, start, end, "")
        }

        /**
         * Associates a [DrawAnnotation] with the character range from [start] to [end].
         *
         * @param drawAnnotation annotation to draw behind or over the text range
         * @param start inclusive starting offset of the range
         * @param end exclusive end offset of the range
         * @see withDrawAnnotation
         */
        @Suppress("SetterReturnsThis")
        public fun addDrawAnnotation(
            drawAnnotation: DrawAnnotation,
            start: Int,
            end: Int,
        ) {
            addAnnotation(drawAnnotation, start, end, "")
        }

        /**
         * Applies the given [SpanStyle] to any appended text until a corresponding [pop] is called.
         *
         * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushSample
         * @param style SpanStyle to be applied
         */
        public fun pushStyle(style: SpanStyle): Int = pushAnnotation(style, "")

        /**

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1086-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1121–1155)

         * Applies the given [ParagraphStyle] to any appended text until a corresponding [pop] is
         * called.
         *
         * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushParagraphStyleSample
         * @param style ParagraphStyle to be applied
         */
        public fun pushStyle(style: ParagraphStyle): Int = pushAnnotation(style, "")

        /**
         * Applies the given [bullet] annotation to any appended text until a corresponding [pop] is
         * called. For bullet to be rendered, make sure it starts on a separate line by either
         * adding a newline before or by wrapping with a [ParagraphStyle].
         *
         * For a convenient API to create a bullet list check [withBulletList].
         *
         * @see withBulletList
         */
        public fun pushBullet(bullet: Bullet): Int = pushAnnotation(bullet, "")

        /** Scope for a bullet list */
        public class BulletScope internal constructor(internal val builder: Builder) {
            internal val bullets = ArrayList<Bullet>()
            internal val paragraphStyles = ArrayList<ParagraphStyle>()
        }

        private var _bulletScope: BulletScope? = null
        private val bulletScope: BulletScope
            get() = _bulletScope ?: BulletScope(this).also { _bulletScope = it }

        /**
         * Creates a bullet list which allows to define a common [indentation] and a [bullet] for
         * evey bullet list item created inside the list.
         *
         * Note that when nesting the [withBulletList] calls, the indentation inside the nested list
         * will be a combination of all indentations in the nested chain. For example,

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1121-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1156–1190)

         * ```kotlin
         * withBulletList(10.sp) {
         *   withBulletList(15.sp) {
         *     // items indentation 25.sp
         *   }
         * }
         * ```
         */
        public fun <R : Any> withBulletList(
            indentation: TextUnit = Bullet.DefaultIndentation,
            bullet: Bullet = Bullet.Default,
            block: BulletScope.() -> R,
        ): R {
            val scope = bulletScope
            val adjustedIndentation =
                if (scope.paragraphStyles.isEmpty()) {
                    indentation
                } else {
                    val prevIndent =
                        scope.paragraphStyles[scope.paragraphStyles.size - 1].textIndent
                    val previousIndentation =
                        if (prevIndent != null) prevIndent.firstLine else Bullet.DefaultIndentation
                    checkPrecondition(previousIndentation.type == indentation.type) {
                        "Indentation unit types of nested bullet lists must match. Current $previousIndentation and previous is $indentation"
                    }
                    when (indentation.type) {
                        Sp -> (indentation.value + previousIndentation.value).sp
                        Em -> (indentation.value + previousIndentation.value).em
                        else -> indentation
                    }
                }

            val parStyle =
                ParagraphStyle(textIndent = TextIndent(adjustedIndentation, adjustedIndentation))
            val parIndex = pushStyle(parStyle)

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1156-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1191–1225)

            scope.bullets.add(bullet)
            scope.paragraphStyles.add(parStyle)
            return try {
                block(scope)
            } finally {
                if (scope.paragraphStyles.isNotEmpty()) {
                    val lastIdx = scope.paragraphStyles.size - 1
                    scope.bullets.removeAt(lastIdx)
                    scope.paragraphStyles.removeAt(lastIdx)
                }
                pop(parIndex)
            }
        }

        /**
         * Creates a bullet list item around the content produced by the [block]. The list item
         * creates a separate paragraph with the indentation to the bullet defined by the preceding
         * [Builder.withBulletList] calls.
         *
         * @param bullet defines the bullet to be drawn
         * @param block function to be executed
         * @sample androidx.compose.ui.text.samples.AnnotatedStringWithBulletListSample
         */
        public fun <R : Any> BulletScope.withBulletListItem(
            bullet: Bullet? = null,
            block: Builder.() -> R,
        ): R {
            val itemBullet =
                bullet ?: (if (bullets.isEmpty()) Bullet.Default else bullets[bullets.size - 1])
            val parStyle =
                if (paragraphStyles.isNotEmpty()) {
                    paragraphStyles[paragraphStyles.size - 1]
                } else {
                    DefaultBulletParagraphStyleHolder.DefaultBulletParagraphStyle
                }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1191-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1226–1260)

            val parIndex = builder.pushStyle(parStyle)
            val bulletIndex = builder.pushBullet(itemBullet)
            return try {
                block(builder)
            } finally {
                builder.pop(bulletIndex)
                builder.pop(parIndex)
            }
        }

        /**
         * Attach the given [annotation] to any appended text until a corresponding [pop] is called.
         *
         * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushStringAnnotationSample
         * @param tag the tag used to distinguish annotations
         * @param annotation the string annotation attached on this AnnotatedString
         * @see getStringAnnotations
         * @see Range
         */
        public fun pushStringAnnotation(tag: String, annotation: String): Int =
            pushAnnotation(StringAnnotation(annotation), tag)

        /**
         * Attach the given [ttsAnnotation] to any appended text until a corresponding [pop] is
         * called.
         *
         * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushStringAnnotationSample
         * @param ttsAnnotation an object that stores text to speech metadata that intended for the
         *   TTS engine.
         * @see getStringAnnotations
         * @see Range
         */
        public fun pushTtsAnnotation(ttsAnnotation: TtsAnnotation): Int =
            pushAnnotation(ttsAnnotation, "")


Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1226-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1261–1295)

        /**
         * Attach the given [UrlAnnotation] to any appended text until a corresponding [pop] is
         * called.
         *
         * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderPushStringAnnotationSample
         * @param urlAnnotation A [UrlAnnotation] object that stores the URL being linked to.
         * @see getStringAnnotations
         * @see Range
         */
        @ExperimentalTextApi
        @Suppress("BuilderSetStyle", "Deprecation")
        @Deprecated(
            "Use LinkAnnotation API for links instead",
            ReplaceWith("pushLink(, start, end)"),
        )
        public fun pushUrlAnnotation(urlAnnotation: UrlAnnotation): Int =
            pushAnnotation(urlAnnotation, "")

        /**
         * Attach the given [LinkAnnotation] to any appended text until a corresponding [pop] is
         * called.
         *
         * @param link A [LinkAnnotation] object that stores the URL or clickable tag being linked
         *   to.
         * @see getStringAnnotations
         * @see Range
         */
        @Suppress("BuilderSetStyle")
        public fun pushLink(link: LinkAnnotation): Int = pushAnnotation(link, "")

        /**
         * Ends the style or annotation that was added via a push operation before.
         *
         * @see pushStyle
         * @see pushStringAnnotation

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1261-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1296–1330)

         */
        public fun pop() {
            checkPrecondition(styleStack.isNotEmpty()) { "Nothing to pop." }
            // pop the last element
            val idx = styleStack.removeAt(styleStack.size - 1)
            val packed = rangeBounds[idx]
            rangeBounds[idx] =
                (packed and RANGE_START_MASK) or (text.length.toLong() and RANGE_END_MASK)
        }

        /**
         * Ends the styles or annotation up to and `including` the [pushStyle] or
         * [pushStringAnnotation] that returned the given index.
         *
         * @param index the result of the a previous [pushStyle] or [pushStringAnnotation] in order
         *   to pop to
         * @see pop
         * @see pushStyle
         * @see pushStringAnnotation
         */
        public fun pop(index: Int) {
            checkPrecondition(index < styleStack.size) {
                "$index should be less than ${styleStack.size}"
            }
            while ((styleStack.size - 1) >= index) {
                pop()
            }
        }

        /** Constructs an [AnnotatedString] based on the configurations applied to the [Builder]. */
        public fun toAnnotatedString(): AnnotatedString {
            val len = text.length
            val count = rangeItems.size
            val list =
                if (count == 0) {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1296-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1331–1365)

                    null
                } else {
                    ArrayList<Range<out Annotation>>(count).also { ranges ->
                        for (i in 0 until count) {
                            ranges.add(toRange(i, len))
                        }
                    }
                }
            return AnnotatedString(
                text = text.toString(),
                annotations = list,
                trusted = true,
            )
        }

        /** @see AnnotatedString.mapAnnotations */
        internal fun mapAnnotations(transform: (Range<out Annotation>) -> Range<out Annotation>) {
            for (i in 0 until rangeItems.size) {
                val r = transform(toRange(i, UNSET_RANGE_END))
                rangeBounds[i] = packRange(r.start, r.end)
                rangeItems[i] = r.item
                val tags = rangeTags
                if (tags != null) {
                    tags[i] = r.tag
                } else if (r.tag.isNotEmpty()) {
                    val newTags = ArrayList<String>(rangeItems.size)
                    for (j in 0 until rangeItems.size) newTags.add(if (j == i) r.tag else "")
                    rangeTags = newTags
                }
            }
        }

        /** @see AnnotatedString.flatMapAnnotations */
        internal fun flatMapAnnotations(
            transform: (Range<out Annotation>) -> List<Range<out Annotation>>

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1331-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1366–1400)

        ) {
            val count = rangeItems.size
            if (count == 0) return
            val newRanges = ArrayList<Range<out Annotation>>(count)
            for (i in 0 until count) {
                newRanges.addAll(transform(toRange(i, UNSET_RANGE_END)))
            }
            rangeBounds.clear()
            rangeItems.clear()
            rangeTags = null
            newRanges.fastForEach { r ->
                addAnnotation(r.item, r.start, r.end, r.tag)
            }
        }
    }

    /**
     * Defines annotations that specify additional information to apply to ranges of text within the
     * given [AnnotatedString].
     *
     * The [AnnotatedString] supports annotations that provide different kind of information, such
     * as
     * * [SpanStyle] specifies character level styling such as color, font, letter spacing etc.
     * * [ParagraphStyle] for configuring styling on a paragraph level such as line heights, text
     *   aligning, text direction etc.
     * * [LinkAnnotation] to mark links in the text.
     * * [TtsAnnotation] provides information to assistive technologies such as screen readers.
     * * [DrawAnnotation] attaches custom draw-phase rendering callbacks to a range of text.
     * * Custom annotations using the [StringAnnotation].
     */
    public sealed interface Annotation {
        public companion object {
            /**
             * Saves and restores [AnnotatedString.Annotation] objects.
             *

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1366-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1401–1435)

             * Supports the following annotation types:
             * - [ParagraphStyle]
             * - [SpanStyle]
             * - [VerbatimTtsAnnotation]
             * - [UrlAnnotation]
             * - [LinkAnnotation.Url]
             * - [LinkAnnotation.Clickable]
             * - [StringAnnotation]
             * - [DrawAnnotation] subclasses that satisfy
             *   [androidx.compose.runtime.saveable.SaverScope.canBeSaved] (such as `Parcelable`
             *   `data class`es on Android)
             *
             * Note: Does not preserve [LinkInteractionListener] of [LinkAnnotation]s,
             * [BackgroundAnnotation]s, lambda-backed [DrawAnnotation] instances, or [Bullet]
             * annotations. Handle saving and restoring them manually if required.
             *
             * @sample androidx.compose.ui.text.samples.AnnotatedStringAnnotationSaverSample
             * @sample androidx.compose.ui.text.samples.LinkAnnotationSaverWithListenerSample
             */
            public val Saver: Saver<Annotation, Any>
                get() = AnnotationSaver
        }
    }

    // Unused private subclass of the marker interface to avoid exhaustive "when" statement
    @Suppress("unused") private class ExhaustiveAnnotation : Annotation

    public companion object {
        /**
         * The default [Saver] implementation for [AnnotatedString].
         *
         * Note this Saver doesn't preserve the [LinkInteractionListener] of the links,
         * [BackgroundAnnotation]s, lambda-backed [DrawAnnotation] instances, or [Bullet]
         * annotations. You should handle these cases manually if required (check
         * https://issuetracker.google.com/issues/332901550 for an example).

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1401-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 141–175)

        text: String,
        spanStyles: List<Range<SpanStyle>> = emptyList(),
        paragraphStyles: List<Range<ParagraphStyle>> = emptyList(),
    ) : this(
        text = text,
        annotations = constructAnnotationsFromSpansAndParagraphs(spanStyles, paragraphStyles),
        trusted = false,
    )

    /**
     * Creates an [AnnotatedString] with annotations.
     *
     * @param text text to display
     * @param annotations annotations to apply to text. Overlapping [SpanStyle]s merge (see
     *   [AnnotatedString] merging rules). [ParagraphStyle] ranges must follow paragraph arrangement
     *   rules (see [AnnotatedString] class documentation).
     * @throws IllegalArgumentException if [annotations] contains invalid overlapping paragraph
     *   ranges
     * @sample androidx.compose.ui.text.samples.AnnotatedStringMainConstructorSample
     * @see Annotation
     */
    public constructor(
        text: String,
        annotations: List<Range<out Annotation>> = emptyList(),
    ) : this(
        text = text,
        annotations = annotations,
        trusted = false,
    )

    init {
        val rawAnnotations = annotations
        var spanStyles: List<Range<SpanStyle>>? = null
        var paragraphStyles: List<Range<ParagraphStyle>>? = null
        var otherAnnotations = false

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1436–1470)

         */
        // Use a custom getter with no backing field so `AnnotatedString.<clinit>` does not load
        // `Savers.kt` early. This lets R8 tree-shake unused `Saver`s.
        public val Saver: Saver<AnnotatedString, *>
            get() = AnnotatedStringSaver
    }
}

/**
 * Packs `start` and `end` into one `Long` in [AnnotatedString.Builder.rangeBounds] to skip making a
 * `MutableRange` per style. Kept at file scope so `const val` inlines without adding a public
 * `Companion` on [AnnotatedString.Builder].
 *
 * [AnnotatedString.Builder.packRange] shifts `start` into the top 32 bits, and
 * [AnnotatedString.Builder.toRange] shifts it back out.
 */
private const val RANGE_START_SHIFT = 32

/**
 * Stops `end.toLong()` from filling the top 32 bits with sign bits and wiping out `start` when
 * `end` is [UNSET_RANGE_END].
 *
 * [AnnotatedString.Builder.packRange] uses it when adding ranges to
 * [AnnotatedString.Builder.rangeBounds], and [AnnotatedString.Builder.pop] uses it when setting
 * `end`.
 */
private const val RANGE_END_MASK = 0xFFFF_FFFFL

/**
 * Lets [AnnotatedString.Builder.pop] close an open range in place inside
 * [AnnotatedString.Builder.rangeBounds] without reading `start` back out. Written as
 * `-0x100000000L` because Kotlin `Long` literals are signed (`0xFFFF_FFFF_0000_0000` bits).
 *
 * [AnnotatedString.Builder.pop] uses it to keep the top 32 `start` bits while writing `text.length`
 * into `end`.

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1436-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1471–1505)

 */
private const val RANGE_START_MASK = -0x100000000L

/**
 * Marks a pushed range whose `end` offset is not known yet inside
 * [AnnotatedString.Builder.rangeBounds]. Text offsets are always `>= 0`, so this skips a second
 * tracking list.
 *
 * [AnnotatedString.Builder.pushAnnotation] writes it for [AnnotatedString.Builder.styleStack],
 * [AnnotatedString.Builder.pop] clears it, and [AnnotatedString.Builder.toRange] checks it in
 * [AnnotatedString.Builder.toAnnotatedString], [AnnotatedString.Builder.mapAnnotations], and
 * [AnnotatedString.Builder.flatMapAnnotations].
 */
private const val UNSET_RANGE_END = Int.MIN_VALUE

private fun List<Range<out Annotation>>?.nullIfEmpty(): List<Range<out Annotation>>? {
    if (this == null || isEmpty()) return null
    return this
}

private fun sortParagraphStyles(list: List<Range<ParagraphStyle>>?): List<Range<ParagraphStyle>>? {
    if (list == null || list.size <= 1) return list
    var isSorted = true
    for (i in 1 until list.size) {
        if (list[i - 1].start > list[i].start) {
            isSorted = false
            break
        }
    }
    if (isSorted) return list
    val sorted = ArrayList(list)
    sorted.sortBy { it.start }
    return sorted
}


Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1471-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1506–1540)

/**
 * Combines [spanStyles] and [paragraphStyles] into a single list of annotations.
 *
 * When only one style list is provided, reuses that list directly to avoid allocating a new
 * [ArrayList]. When both lists are provided, merges them into a single [ArrayList].
 */
private fun constructAnnotationsFromSpansAndParagraphs(
    spanStyles: List<Range<SpanStyle>>,
    paragraphStyles: List<Range<ParagraphStyle>>,
): List<Range<out Annotation>>? {
    if (paragraphStyles.isEmpty()) {
        // Zero-allocation reuse: if paragraphStyles is empty, return spanStyles directly.
        return if (spanStyles.isEmpty()) null else spanStyles
    }
    if (spanStyles.isEmpty()) {
        // Zero-allocation reuse: if spanStyles is empty, return paragraphStyles directly.
        return paragraphStyles
    }
    // Both lists are non-empty; allocate and combine both into one list.
    val array = ArrayList<Range<out Annotation>>(spanStyles.size + paragraphStyles.size)
    spanStyles.fastForEach { array.add(it) }
    paragraphStyles.fastForEach { array.add(it) }
    return array
}

/**
 * A helper function used to determine the paragraph boundaries in [MultiParagraph].
 *
 * It reads paragraph information from [AnnotatedString.paragraphStyles] where only some parts of
 * text has [ParagraphStyle] specified, and unspecified parts(gaps between specified paragraphs) are
 * considered as default paragraph with default [ParagraphStyle]. For example, the following string
 * "(Hello World)Hi!" with a specified paragraph denoted by () will result in paragraphs "Hello
 * World" and "Hi!".
 *
 * **Algorithm implementation**

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1506-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1541–1575)

 * * Keep a stack of paragraphs that to be *fully* processed yet and a pointer to the end of last
 *   paragraph already added to the result.
 * * Iterate through each paragraph.
 * * Check if there's a gap between last added paragraph and start of current paragraph. If yes, we
 *   need to add text covered by it to the result, making sure to check the existing state of the
 *   stack to merge the styles correctly.
 * * Add a paragraph to the stack. Depending on its range, we might need to merge its style with the
 *   latest one in the stack.
 * * Along the way handle special cases like fully overlapped or zero-length paragraphs.
 * * After the last iteration, clear the stack by adding additional paragraphs to the result. Also
 *   move the pointer to the end of the text.
 *
 * @param defaultParagraphStyle The default [ParagraphStyle]. It's used for both unspecified default
 *   paragraphs and specified paragraph. When a specified paragraph's [ParagraphStyle] has a null
 *   attribute, the default one will be used instead.
 */
internal fun AnnotatedString.normalizedParagraphStyles(
    defaultParagraphStyle: ParagraphStyle
): List<Range<ParagraphStyle>> {
    // 1. Fast path for zero paragraph styles: the whole string is a single default paragraph.
    val paragraphRanges = paragraphStylesOrNull
    if (paragraphRanges.isNullOrEmpty()) {
        return listOf(Range(defaultParagraphStyle, 0, text.length))
    }

    // 2. Fast path for a single non-empty paragraph style within `[0, text.length]`: no nesting
    // or overlap is possible, so emit up to 3 contiguous ranges (`[0, start)`, `[start, end)`,
    // and `[end, textLength)`) without allocating the `ArrayDeque` nesting stack.
    val sortedParagraphs = sortParagraphStyles(paragraphRanges) ?: emptyList()
    if (sortedParagraphs.size == 1) {
        val singleRange = sortedParagraphs[0]
        val start = singleRange.start
        val end = singleRange.end
        val textLength = text.length
        if (start < end && end <= textLength) {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1541-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1576–1610)

            val mergedStyle = defaultParagraphStyle.merge(singleRange.item)
            if (start == 0 && end == textLength) {
                return listOf(Range(mergedStyle, 0, textLength))
            }
            val result = ArrayList<Range<ParagraphStyle>>(3)
            if (start > 0) result.add(Range(defaultParagraphStyle, 0, start))
            result.add(Range(mergedStyle, start, end))
            if (end < textLength) result.add(Range(defaultParagraphStyle, end, textLength))
            return result
        }
    }

    // 3. Sweep-line stack merge for multiple or nested paragraph styles:
    //    - `lastAdded` tracks the end offset of the last emitted paragraph range.
    //    - `stack` holds open enclosing paragraphs whose `end` has not yet been reached, with each
    //      nested entry pre-merged with its parent on the stack.
    val result = ArrayList<Range<ParagraphStyle>>()

    // a pointer to the last character added to the result list, takes values from 0 to text.length
    var lastAdded = 0
    val stack = ArrayDeque<Range<ParagraphStyle>>()

    sortedParagraphs.fastForEach {
        val currentItem = defaultParagraphStyle.merge(it.item)
        val currentStart = it.start
        val currentEnd = it.end
        // 3a. Advance `lastAdded` up to `currentStart` by emitting segments from enclosing
        //     paragraphs on `stack` that precede `currentStart`.
        while (lastAdded < currentStart && stack.isNotEmpty()) {
            val lastInStack = stack.last()
            // ..withStyle(A) { <-- last in stack....
            // ....append............................
            // ....withStyle(B) { <-- current........
            // ......append..........................
            // ....}.................................

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1576-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1611–1645)

            // ..}...................................
            if (currentStart < lastInStack.end) {
                result.add(Range(lastInStack.item, lastAdded, currentStart))
                lastAdded = currentStart
            } else {
                // ..withStyle(A) {......................
                // ....append............................
                // ....withStyle(B) { <-- last in stack..
                // ......append..........................
                // ....}.................................
                // ..}...................................
                // withStyle(C) <-- current
                result.add(Range(lastInStack.item, lastAdded, lastInStack.end))
                lastAdded = lastInStack.end
                // We now need to remove it from the stack but also make sure that we remove other
                // stack
                // entrances that have the same ends as the lastAdded
                while (stack.isNotEmpty() && lastAdded == stack.last().end) {
                    stack.removeLast()
                }
            }
        }

        // 3b. If `stack` was emptied before reaching `currentStart`, fill the unstyled gap
        //     `[lastAdded, currentStart)` with `defaultParagraphStyle`.
        if (lastAdded < currentStart) {
            result.add(Range(defaultParagraphStyle, lastAdded, currentStart))
            lastAdded = currentStart
        }

        // 3c. Push `current` onto `stack`, merging it with the enclosing paragraph on top of
        //     `stack` (or replacing the top entry if their bounds are identical or zero-length).
        val lastInStack = stack.lastOrNull()
        if (lastInStack != null) {
            if (lastInStack.start == currentStart && lastInStack.end == currentEnd) {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1611-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1646–1680)

                // fully overlapped, we'll merge current with the previous one and remove the
                // previous one from the stack
                stack.removeLast()
                stack.add(Range(lastInStack.item.merge(currentItem), currentStart, currentEnd))
            } else if (lastInStack.start == lastInStack.end) {
                // this is a zero-length paragraph
                result.add(Range(lastInStack.item, lastInStack.start, lastInStack.end))
                stack.removeLast()
                stack.add(Range(currentItem, currentStart, currentEnd))
            } else if (lastInStack.end < currentEnd) {
                // This is already handled in the init require checks
                throw IllegalArgumentException()
            } else {
                stack.add(Range(lastInStack.item.merge(currentItem), currentStart, currentEnd))
            }
        } else {
            stack.add(Range(currentItem, currentStart, currentEnd))
        }
    }

    // The paragraph styles finished so we need to empty the stack to add the remaining to the
    // result.
    // 4. Drain remaining open enclosing paragraphs on `stack`, then cover any trailing unstyled
    //    text `[lastAdded, text.length)` with `defaultParagraphStyle`.
    while (lastAdded <= text.length && stack.isNotEmpty()) {
        // ..withStyle(A) {......................
        // ....append............................
        // ....withStyle(B) { <-- last in stack..
        // ......append..........................
        // ....}.................................
        // ..}...................................
        // ....End of AnnotatedString builder....
        val lastInStack = stack.last()
        result.add(Range(lastInStack.item, lastAdded, lastInStack.end))
        lastAdded = lastInStack.end

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1646-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1681–1715)

        // We now need to remove it from the stack but also make sure that we remove other stack
        // entrances that have the same ends as the lastAdded
        while (stack.isNotEmpty() && lastAdded == stack.last().end) {
            stack.removeLast()
        }
    }

    // There might be a text left at the end that isn't covered with a paragraph so using a default
    if (lastAdded < text.length) {
        result.add(Range(defaultParagraphStyle, lastAdded, text.length))
    }

    // This is a corner case where annotatedString is an empty string without any ParagraphStyle.
    // In this case, an empty ParagraphStyle is created.
    if (result.isEmpty()) {
        result.add(Range(defaultParagraphStyle, 0, 0))
    }
    return result
}

/**
 * Helper function used to return another AnnotatedString that is a substring from [start] to [end].
 * This will ignore the [ParagraphStyle]s and the resulting [AnnotatedString] will have no
 * [ParagraphStyle]s.
 *
 * @param start The start index of the paragraph range, inclusive
 * @param end The end index of the paragraph range, exclusive
 * @return The list of converted [SpanStyle]s in the given paragraph range
 */
internal fun AnnotatedString.substringWithoutParagraphStyles(
    start: Int,
    end: Int,
): AnnotatedString {
    // When the paragraph covers the whole text (`start == 0 && end >= text.length`):
    // - If there are no non-style annotations (`!hasOtherAnnotations`), `spanStylesOrNull` already

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1681-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1716–1750)

    //   contains every non-ParagraphStyle annotation for `[0, text.length]` and can be reused
    // as-is.
    // - Otherwise, passing `fullRange = true` to `filterRanges` strips `ParagraphStyle` entries
    //   without re-clamping or dropping trailing point annotations at `[text.length, text.length]`.
    val fullRange = start == 0 && end >= text.length
    if (fullRange && !hasOtherAnnotations) {
        return AnnotatedString(text = text, annotations = spanStylesOrNull, trusted = true)
    }
    val sourceRanges = if (hasOtherAnnotations) annotations else spanStylesOrNull
    return AnnotatedString(
        text = if (start != end) text.substring(start, end) else "",
        annotations =
            if (start == end) {
                null
            } else {
                filterRanges(sourceRanges, start, end, hasOtherAnnotations, fullRange)
            },
        trusted = true,
    )
}

internal inline fun <T> AnnotatedString.mapEachParagraphStyle(
    defaultParagraphStyle: ParagraphStyle,
    crossinline block:
        (annotatedString: AnnotatedString, paragraphStyle: Range<ParagraphStyle>) -> T,
): List<T> {
    return normalizedParagraphStyles(defaultParagraphStyle).fastMap { paragraphStyleRange ->
        val annotatedString =
            substringWithoutParagraphStyles(paragraphStyleRange.start, paragraphStyleRange.end)
        block(annotatedString, paragraphStyleRange)
    }
}

/**
 * Create upper case transformed [AnnotatedString]

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1716-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1751–1785)

 *
 * The uppercase sometimes maps different number of characters. This function adjusts the text style
 * and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the uppercase mapping context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param localeList A locale list used for upper case mapping. Only the first locale is effective.
 *   If empty locale list is passed, use the current locale instead.
 * @return An uppercase transformed [AnnotatedString].
 */
@Deprecated(
    "This method allows passing an empty locale list, which will pull a locale in a way " +
        "that can't be backed by snapshot state. Call toUpperCase with an explicit locale " +
        "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
        "locale in the list."
)
@Suppress("DEPRECATION")
public fun AnnotatedString.toUpperCase(
    localeList: LocaleList = LocaleList.current
): AnnotatedString {
    return transform { str, start, end -> str.substring(start, end).toUpperCase(localeList) }
}

/**
 * Create upper case transformed [AnnotatedString]
 *
 * The uppercase sometimes maps different number of characters. This function adjusts the text style
 * and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the uppercase mapping context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1751-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 176–210)

        if (rawAnnotations != null) {
            // Count spans and paragraphs in a first pass: profiling confirmed it is faster
            // to count first and allocate exact-capacity lists than dynamically resizing in one
            // pass.
            val size = rawAnnotations.size
            var spanCount = 0
            var paragraphCount = 0
            for (i in 0 until size) {
                when (rawAnnotations[i].item) {
                    is SpanStyle -> spanCount++
                    is ParagraphStyle -> paragraphCount++
                    else -> otherAnnotations = true
                }
            }
            if (spanCount == size) {
                spanStyles = @Suppress("UNCHECKED_CAST") (rawAnnotations as List<Range<SpanStyle>>)
            } else if (paragraphCount == size) {
                paragraphStyles =
                    @Suppress("UNCHECKED_CAST") (rawAnnotations as List<Range<ParagraphStyle>>)
            } else {
                val collectedSpans =
                    if (spanCount > 0) ArrayList<Range<SpanStyle>>(spanCount) else null
                val collectedParagraphs =
                    if (paragraphCount > 0) {
                        ArrayList<Range<ParagraphStyle>>(paragraphCount)
                    } else {
                        null
                    }
                for (i in 0 until size) {
                    val annotation = rawAnnotations[i]
                    when (annotation.item) {
                        is SpanStyle ->
                            collectedSpans?.add(
                                @Suppress("UNCHECKED_CAST") (annotation as Range<SpanStyle>)
                            )

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1786–1820)

 * @param locale The locale used for upper case mapping.
 * @return An uppercase transformed [AnnotatedString].
 */
public fun AnnotatedString.toUpperCase(locale: Locale): AnnotatedString {
    return transform { str, start, end -> str.substring(start, end).toUpperCase(locale) }
}

/**
 * Create lower case transformed [AnnotatedString]
 *
 * The lowercase sometimes maps different number of characters. This function adjusts the text style
 * and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the lowercase mapping context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param localeList A locale list used for lower case mapping. Only the first locale is effective.
 *   If empty locale list is passed, use the current locale instead.
 * @return A lowercase transformed string.
 */
@Deprecated(
    "This method allows passing an empty locale list, which will pull a locale in a way " +
        "that can't be backed by snapshot state. Call toLowerCase with an explicit locale " +
        "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
        "locale in the list."
)
@Suppress("DEPRECATION")
public fun AnnotatedString.toLowerCase(
    localeList: LocaleList = LocaleList.current
): AnnotatedString {
    return transform { str, start, end -> str.substring(start, end).toLowerCase(localeList) }
}

/**

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1786-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1821–1855)

 * Create lower case transformed [AnnotatedString]
 *
 * The lowercase sometimes maps different number of characters. This function adjusts the text style
 * and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the lowercase mapping context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param locale The locale used for lower case mapping.
 * @return A lowercase transformed [AnnotatedString].
 */
public fun AnnotatedString.toLowerCase(locale: Locale): AnnotatedString {
    return transform { str, start, end -> str.substring(start, end).toLowerCase(locale) }
}

/**
 * Create capitalized [AnnotatedString]
 *
 * The capitalization sometimes maps different number of characters. This function adjusts the text
 * style and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the capitalization context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param localeList A locale list used for capitalize mapping. Only the first locale is effective.
 *   If empty locale list is passed, use the current locale instead. Note that, this locale is
 *   currently ignored since underlying Kotlin method is experimental.
 * @return A capitalized string.
 */
@Deprecated(
    "This method allows passing an empty locale list, which will pull a locale in a way " +
        "that can't be backed by snapshot state. Call capitalize with an explicit locale " +
        "instead. If you have a non-empty locale list, the correct thing to do is use the first " +

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1821-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1856–1890)

        "locale in the list."
)
@Suppress("DEPRECATION")
public fun AnnotatedString.capitalize(
    localeList: LocaleList = LocaleList.current
): AnnotatedString {
    return transform { str, start, end ->
        if (start == 0) {
            str.substring(start, end).capitalize(localeList)
        } else {
            str.substring(start, end)
        }
    }
}

/**
 * Create capitalized [AnnotatedString]
 *
 * The capitalization sometimes maps different number of characters. This function adjusts the text
 * style and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the capitalization context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param locale The locale used for capitalize mapping.
 * @return A capitalized [AnnotatedString].
 */
public fun AnnotatedString.capitalize(locale: Locale): AnnotatedString {
    return transform { str, start, end ->
        if (start == 0) {
            str.substring(start, end).capitalize(locale)
        } else {
            str.substring(start, end)
        }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1856-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1891–1925)

    }
}

/**
 * Create decapitalized [AnnotatedString]
 *
 * The decapitalization sometimes maps different number of characters. This function adjusts the
 * text style and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the decapitalization context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param localeList A locale list used for decapitalize mapping. Only the first locale is
 *   effective. If empty locale list is passed, use the current locale instead. Note that, this
 *   locale is currently ignored since underlying Kotlin method is experimental.
 * @return A decapitalized [AnnotatedString].
 */
@Deprecated(
    "This method allows passing an empty locale list, which will pull a locale in a way " +
        "that can't be backed by snapshot state. Call decapitalize with an explicit locale " +
        "instead. If you have a non-empty locale list, the correct thing to do is use the first " +
        "locale in the list."
)
@Suppress("DEPRECATION")
public fun AnnotatedString.decapitalize(
    localeList: LocaleList = LocaleList.current
): AnnotatedString {
    return transform { str, start, end ->
        if (start == 0) {
            str.substring(start, end).decapitalize(localeList)
        } else {
            str.substring(start, end)
        }
    }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1891-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1926–1960)

}

/**
 * Create decapitalized [AnnotatedString]
 *
 * The decapitalization sometimes maps different number of characters. This function adjusts the
 * text style and paragraph style ranges to transformed offset.
 *
 * Note, if the style's offset is middle of the decapitalization context, this function won't
 * transform the character, e.g. style starts from between base alphabet character and accent
 * character.
 *
 * @param locale The locale used for decapitalize mapping.
 * @return A decapitalized [AnnotatedString].
 */
public fun AnnotatedString.decapitalize(locale: Locale): AnnotatedString {
    return transform { str, start, end ->
        if (start == 0) {
            str.substring(start, end).decapitalize(locale)
        } else {
            str.substring(start, end)
        }
    }
}

/**
 * The core function of [AnnotatedString] transformation.
 *
 * @param transform the transformation method
 * @return newly allocated transformed AnnotatedString
 */
internal expect fun AnnotatedString.transform(
    transform: (String, Int, Int) -> String
): AnnotatedString


Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1926-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1961–1995)

/**
 * Pushes [style] to the [AnnotatedString.Builder], executes [block] and then pops the [style].
 *
 * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderWithStyleSample
 * @param style [SpanStyle] to be applied
 * @param block function to be executed
 * @return result of the [block]
 * @see AnnotatedString.Builder.pushStyle
 * @see AnnotatedString.Builder.pop
 */
public inline fun <R : Any> Builder.withStyle(style: SpanStyle, block: Builder.() -> R): R {
    val index = pushStyle(style)
    return try {
        block(this)
    } finally {
        pop(index)
    }
}

/**
 * Pushes [style] to the [AnnotatedString.Builder], executes [block] and then pops the [style].
 *
 * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderWithStyleSample
 * @param style [SpanStyle] to be applied
 * @param block function to be executed
 * @return result of the [block]
 * @see AnnotatedString.Builder.pushStyle
 * @see AnnotatedString.Builder.pop
 */
public inline fun <R : Any> Builder.withStyle(
    style: ParagraphStyle,
    crossinline block: Builder.() -> R,
): R {
    val index = pushStyle(style)
    return try {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1961-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 1996–2030)

        block(this)
    } finally {
        pop(index)
    }
}

/**
 * Pushes an annotation to the [AnnotatedString.Builder], executes [block] and then pops the
 * annotation.
 *
 * @param tag the tag used to distinguish annotations
 * @param annotation the string annotation attached on this AnnotatedString
 * @param block function to be executed
 * @return result of the [block]
 * @see AnnotatedString.Builder.pushStringAnnotation
 * @see AnnotatedString.Builder.pop
 */
public inline fun <R : Any> Builder.withAnnotation(
    tag: String,
    annotation: String,
    crossinline block: Builder.() -> R,
): R {
    val index = pushStringAnnotation(tag, annotation)
    return try {
        block(this)
    } finally {
        pop(index)
    }
}

/**
 * Pushes an [TtsAnnotation] to the [AnnotatedString.Builder], executes [block] and then pops the
 * annotation.
 *
 * @param ttsAnnotation an object that stores text to speech metadata that intended for the TTS

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-1996-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2031–2065)

 *   engine.
 * @param block function to be executed
 * @return result of the [block]
 * @see AnnotatedString.Builder.pushStringAnnotation
 * @see AnnotatedString.Builder.pop
 */
public inline fun <R : Any> Builder.withAnnotation(
    ttsAnnotation: TtsAnnotation,
    crossinline block: Builder.() -> R,
): R {
    val index = pushTtsAnnotation(ttsAnnotation)
    return try {
        block(this)
    } finally {
        pop(index)
    }
}

/**
 * Pushes an [UrlAnnotation] to the [AnnotatedString.Builder], executes [block] and then pops the
 * annotation.
 *
 * @param urlAnnotation A [UrlAnnotation] object that stores the URL being linked to.
 * @param block function to be executed
 * @return result of the [block]
 * @see AnnotatedString.Builder.pushStringAnnotation
 * @see AnnotatedString.Builder.pop
 */
@ExperimentalTextApi
@Deprecated("Use LinkAnnotation API for links instead", ReplaceWith("withLink(, block)"))
@Suppress("Deprecation")
public inline fun <R : Any> Builder.withAnnotation(
    urlAnnotation: UrlAnnotation,
    crossinline block: Builder.() -> R,
): R {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2031-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2066–2100)

    val index = pushUrlAnnotation(urlAnnotation)
    return try {
        block(this)
    } finally {
        pop(index)
    }
}

/**
 * Pushes a [LinkAnnotation] to the [AnnotatedString.Builder], executes [block] and then pops the
 * annotation.
 *
 * @param link A [LinkAnnotation] object representing a clickable part of the text
 * @param block function to be executed
 * @return result of the [block]
 * @sample androidx.compose.ui.text.samples.AnnotatedStringWithLinkSample
 * @sample androidx.compose.ui.text.samples.AnnotatedStringWithHoveredLinkStylingSample
 * @sample androidx.compose.ui.text.samples.AnnotatedStringWithListenerSample
 */
public inline fun <R : Any> Builder.withLink(link: LinkAnnotation, block: Builder.() -> R): R {
    val index = pushLink(link)
    return try {
        block(this)
    } finally {
        pop(index)
    }
}

/**
 * Associates [drawAnnotation] with the text appended while running [block].
 *
 * @sample androidx.compose.ui.text.samples.DrawAnnotationSample
 * @param drawAnnotation annotation that draws behind or over the appended text range
 * @param block function to run while [drawAnnotation] is active
 * @return result of [block]

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2066-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2101–2135)

 * @see AnnotatedString.Builder.addDrawAnnotation
 */
public inline fun <R : Any> Builder.withDrawAnnotation(
    drawAnnotation: DrawAnnotation,
    block: Builder.() -> R,
): R {
    val start = length
    return try {
        block(this)
    } finally {
        addDrawAnnotation(drawAnnotation, start, length)
    }
}

/**
 * Helper function that checks if the range `[start, end)` intersects with each item in [ranges],
 * clips [ranges] to `[start, end)`, and shifts kept ranges by `-start` so their offsets match the
 * new substring. When [start] is bigger than [end], an empty list (or `null`) will be returned.
 *
 * @param ranges the input range list, or `null`
 * @param start the start index of the text slice
 * @param end the end index of the text slice
 * @param excludeParagraphStyles when `true`, drops any [Range] whose item is a [ParagraphStyle]
 *   (used by [substringWithoutParagraphStyles] after block bounds are split)
 * @param fullRange when `true`, `[start, end)` spans the whole text (`start == 0 && end >=
 *   text.length`). This does two things: (1) it skips clamping and making new [Range] objects (and
 *   returns [ranges] as-is when `!excludeParagraphStyles`), and (2) [intersect] treats `end` as an
 *   open bound and would drop a zero-length point range at `[text.length, text.length]`, while a
 *   full copy must keep all ranges on the string.
 */
private fun filterRanges(
    ranges: List<Range<out Annotation>>?,
    start: Int,
    end: Int,
    excludeParagraphStyles: Boolean = false,

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2101-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 211–245)

                        is ParagraphStyle ->
                            collectedParagraphs?.add(
                                @Suppress("UNCHECKED_CAST") (annotation as Range<ParagraphStyle>)
                            )
                        else -> {}
                    }
                }
                spanStyles = collectedSpans
                paragraphStyles = collectedParagraphs
            }
        }
        spanStylesOrNull = spanStyles
        paragraphStylesOrNull = paragraphStyles
        hasOtherAnnotations = otherAnnotations

        val sorted = sortParagraphStyles(paragraphStyles)
        if (sorted != null && sorted.size > 1) {
            var hasNestedOrOverlap = false
            for (i in 1 until sorted.size) {
                if (sorted[i].start < sorted[i - 1].end) {
                    hasNestedOrOverlap = true
                    break
                }
            }
            if (hasNestedOrOverlap) {
                // ParagraphStyle should not overlap, Throws an exception if there is
                // overlapping paragraphStyle.
                // [*************************************].....
                // ...[xxxxxx].................................
                // ...............[xxxxxxxxxx].................
                // ..............................[xxxxxxxxxxxx]
                // ................... [**]...[**]...[**]..[**]
                val previousEnds = mutableIntListOf(sorted[0].end)
                for (i in 1 until sorted.size) {
                    val current = sorted[i]

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2136–2170)

    fullRange: Boolean = false,
): List<Range<out Annotation>>? {
    requirePrecondition(start <= end) {
        "start ($start) should be less than or equal to end ($end)"
    }
    val nonNullRanges = ranges ?: return null
    if (fullRange && !excludeParagraphStyles) return nonNullRanges
    val len = nonNullRanges.size
    var result: ArrayList<Range<out Annotation>>? = null
    for (i in 0 until len) {
        val range = nonNullRanges[i]
        if (
            (!excludeParagraphStyles || range.item !is ParagraphStyle) &&
                (fullRange || intersect(start, end, range.start, range.end))
        ) {
            val list = result ?: ArrayList<Range<out Annotation>>(len).also { result = it }
            if (fullRange) {
                list.add(range)
            } else {
                val clippedStart = range.start.fastCoerceIn(start, end) - start
                val clippedEnd = range.end.fastCoerceIn(start, end) - start
                list.add(
                    if (clippedStart == range.start && clippedEnd == range.end) {
                        range
                    } else {
                        Range(
                            item = range.item,
                            start = clippedStart,
                            end = clippedEnd,
                            tag = range.tag,
                        )
                    }
                )
            }
        }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2136-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2171–2205)

    }
    return result
}

/**
 * Create an [AnnotatedString] with a [spanStyle] that will apply to the whole text.
 *
 * @param text the text to be styled
 * @param spanStyle [SpanStyle] to be applied to whole text
 * @param paragraphStyle [ParagraphStyle] to be applied to whole text
 */
public fun AnnotatedString(
    text: String,
    spanStyle: SpanStyle,
    paragraphStyle: ParagraphStyle? = null,
): AnnotatedString =
    AnnotatedString(
        text,
        listOf(Range(spanStyle, 0, text.length)),
        if (paragraphStyle == null) emptyList() else listOf(Range(paragraphStyle, 0, text.length)),
    )

/**
 * Create an [AnnotatedString] with a [paragraphStyle] that will apply to the whole text.
 *
 * @param text the text to be styled
 * @param paragraphStyle [ParagraphStyle] to be applied to whole text
 */
public fun AnnotatedString(text: String, paragraphStyle: ParagraphStyle): AnnotatedString =
    AnnotatedString(text, emptyList(), listOf(Range(paragraphStyle, 0, text.length)))

/**
 * Build a new [AnnotatedString] by populating newly created [AnnotatedString.Builder] provided by
 * [builder].
 *

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2171-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2206–2240)

 * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderLambdaSample
 * @param builder lambda to modify [AnnotatedString.Builder]
 */
public inline fun buildAnnotatedString(builder: (Builder).() -> Unit): AnnotatedString =
    Builder().apply(builder).toAnnotatedString()

/**
 * Helper function that checks if the range [baseStart, baseEnd) contains the range [targetStart,
 * targetEnd).
 *
 * @return true if
 *   [baseStart, baseEnd) contains [targetStart, targetEnd), vice versa. When [baseStart]==[baseEnd]
 *   it return true iff [targetStart]==[targetEnd]==[baseStart].
 */
internal fun contains(baseStart: Int, baseEnd: Int, targetStart: Int, targetEnd: Int) =
    (baseStart <= targetStart && targetEnd <= baseEnd) &&
        (baseEnd != targetEnd || (targetStart == targetEnd) == (baseStart == baseEnd))

/**
 * Helper function that checks if the range [lStart, lEnd) intersects with the range [rStart, rEnd).
 *
 * @return [lStart, lEnd) intersects with range [rStart, rEnd), vice versa.
 */
internal fun intersect(lStart: Int, lEnd: Int, rStart: Int, rEnd: Int): Boolean {
    // We can check if two ranges intersect just by performing the following operation:
    //
    //     lStart < rEnd && rStart < lEnd
    //
    // This operation handles all cases, including when one of the ranges is fully included in the
    // other ranges. This is however not enough in this particular case because our ranges are open
    // at the end, but closed at the start.
    //
    // This means the test above would fail cases like: [1, 4) intersect [1, 1)
    // To address this we check if either one of the ranges is a "point" (empty selection). If
    // that's the case and both ranges share the same start point, then they intersect.

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2206-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 2241–2266)

    //
    // In addition, we use bitwise operators (or, and) instead of boolean operators (||, &&) to
    // generate branchless code.
    return ((lStart == lEnd) or (rStart == rEnd) and (lStart == rStart)) or
        ((lStart < rEnd) and (rStart < lEnd))
}

/**
 * Lazily holds [DefaultBulletParagraphStyle] on a `private object` with [@JvmField] so referencing
 * [AnnotatedString] or `AnnotatedStringKt` does not eagerly allocate a [ParagraphStyle] or trigger
 * [Bullet] class initialization during cold start, and R8 can tree-shake it when bullet lists are
 * unused.
 */
private object DefaultBulletParagraphStyleHolder {
    @JvmField
    val DefaultBulletParagraphStyle: ParagraphStyle =
        ParagraphStyle(
            textIndent = TextIndent(Bullet.DefaultIndentation, Bullet.DefaultIndentation)
        )
}

private val EmptyAnnotatedString: AnnotatedString = AnnotatedString("")

/** Returns an AnnotatedString with empty text and no annotations. */
internal fun emptyAnnotatedString() = EmptyAnnotatedString


Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-2241-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 246–280)

                    while (previousEnds.isNotEmpty()) {
                        val previousEnd = previousEnds.last()
                        if (current.start >= previousEnd) {
                            previousEnds.removeAt(previousEnds.size - 1)
                        } else {
                            requirePrecondition(current.end <= previousEnd) {
                                "Paragraph overlap not allowed, end ${current.end} should be less than or equal to $previousEnd"
                            }
                            break
                        }
                    }
                    previousEnds.add(current.end)
                }
            }
        }
    }

    public override val length: Int
        get() = text.length

    public override operator fun get(index: Int): Char = text[index]

    /**
     * Return a substring for the AnnotatedString and include the styles in the range of
     * [startIndex] (inclusive) and [endIndex] (exclusive).
     *
     * @param startIndex the inclusive start offset of the range
     * @param endIndex the exclusive end offset of the range
     */
    public override fun subSequence(startIndex: Int, endIndex: Int): AnnotatedString {
        requirePrecondition(startIndex <= endIndex) {
            "start ($startIndex) should be less or equal to end ($endIndex)"
        }
        if (startIndex == 0 && endIndex == text.length) return this
        val text = text.substring(startIndex, endIndex)

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-246-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 281–315)

        return AnnotatedString(
            text = text,
            annotations = filterRanges(annotations, startIndex, endIndex),
            trusted = true,
        )
    }

    /**
     * Return a substring for the [AnnotatedString] and include the styles in the given [range].
     *
     * @param range the text range
     * @see subSequence(start: Int, end: Int)
     */
    public fun subSequence(range: TextRange): AnnotatedString {
        return subSequence(range.min, range.max)
    }

    @Stable
    public operator fun plus(other: AnnotatedString): AnnotatedString {
        val lhsAnnotations = this.annotations
        val rhsAnnotations = other.annotations
        if (other.text.isEmpty() && rhsAnnotations == null) return this
        if (this.text.isEmpty() && lhsAnnotations == null) return other
        val offset = this.text.length
        val combined =
            when {
                lhsAnnotations == null && rhsAnnotations == null -> null
                rhsAnnotations == null -> lhsAnnotations
                lhsAnnotations == null && offset == 0 -> rhsAnnotations
                lhsAnnotations == null ->
                    ArrayList<Range<out Annotation>>(rhsAnnotations.size).also { list ->
                        rhsAnnotations.fastForEach {
                            list.add(Range(it.item, offset + it.start, offset + it.end, it.tag))
                        }
                    }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-281-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 316–350)

                else ->
                    ArrayList<Range<out Annotation>>(lhsAnnotations.size + rhsAnnotations.size)
                        .also { list ->
                            lhsAnnotations.fastForEach { list.add(it) }
                            rhsAnnotations.fastForEach {
                                list.add(Range(it.item, offset + it.start, offset + it.end, it.tag))
                            }
                        }
            }
        return AnnotatedString(
            text = this.text + other.text,
            annotations = combined,
            trusted = true,
        )
    }

    /**
     * Shared helper for both [getStringAnnotations] calls:
     * - `getStringAnnotations(tag: String, start: Int, end: Int)` passes a non-null [tag] to match
     *   only [StringAnnotation] items where `range.tag == tag`.
     * - `getStringAnnotations(start: Int, end: Int)` passes `tag = null` to match all
     *   [StringAnnotation] items for any tag.
     *
     * The `item is StringAnnotation` check skips all other items ([SpanStyle], [ParagraphStyle],
     * [Bullet], [TtsAnnotation], [LinkAnnotation]) even though they use `""` for `Range.tag`. A
     * search for `tag = ""` only returns [StringAnnotation] items that were added with an empty
     * `""` tag via [Builder.addStringAnnotation] or [Builder.pushStringAnnotation].
     */
    private fun queryStringAnnotations(tag: String?, start: Int, end: Int): List<Range<String>> {
        if (!hasOtherAnnotations) return emptyList()
        val list = annotations ?: return emptyList()
        var result: ArrayList<Range<String>>? = null
        list.fastForEach { range ->
            val item = range.item
            if (

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-316-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 351–385)

                item is StringAnnotation &&
                    (tag == null || tag == range.tag) &&
                    intersect(start, end, range.start, range.end)
            ) {
                val matching = result ?: ArrayList<Range<String>>().also { result = it }
                matching.add(Range(item.value, range.start, range.end, range.tag))
            }
        }
        return result ?: emptyList()
    }

    /**
     * Query the string annotations attached on this [AnnotatedString]. Annotations are metadata
     * attached on the [AnnotatedString], for example, a URL is a string metadata attached on the a
     * certain range. Annotations are also store with [Range] like the styles.
     *
     * @param tag the tag of the annotations that is being queried. It's used to distinguish the
     *   annotations for different purposes.
     * @param start the start of the query range, inclusive.
     * @param end the end of the query range, exclusive.
     * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
     *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
     *   list will be returned.
     */
    public fun getStringAnnotations(tag: String, start: Int, end: Int): List<Range<String>> =
        queryStringAnnotations(tag, start, end)

    /**
     * Returns true if [getStringAnnotations] with the same parameters would return a non-empty list
     */
    public fun hasStringAnnotations(tag: String, start: Int, end: Int): Boolean {
        if (!hasOtherAnnotations) return false
        return annotations?.fastAny {
            it.item is StringAnnotation && tag == it.tag && intersect(start, end, it.start, it.end)
        } ?: false

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-351-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 36–70)

import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.fastAny
import androidx.compose.ui.util.fastCoerceIn
import androidx.compose.ui.util.fastForEach
import androidx.compose.ui.util.fastMap
import kotlin.jvm.JvmField
import kotlin.jvm.JvmName

/**
 * Text with multiple styles.
 *
 * [SpanStyle] applies character-level styling (such as color, font, or decorations) to a range of
 * text. [ParagraphStyle] applies paragraph-level layout configuration (such as alignment, line
 * height, or indent) to the entire paragraph.
 *
 * Use [Builder] to construct.
 *
 * ### Precedence and Merging Rules
 * When multiple [SpanStyle]s are applied to overlapping ranges, they are merged character by
 * character:
 * - Styles appearing later in the [spanStyles] list take precedence and overwrite matching
 *   properties of earlier styles.
 * - Any unspecified properties (such as [androidx.compose.ui.graphics.Color.Unspecified] or
 *   [TextUnit.Unspecified]) do not overwrite prior styles, retaining the value from the previous
 *   style in the stack or the default text style.
 *
 * ### Paragraphs Arrangement
 *
 * [ParagraphStyle]s can be applied to parts of the text. However, paragraph ranges must not
 * partially overlap. They can only be nested or fully overlapping. If ranges are invalid, an
 * [IllegalArgumentException] is thrown.
 *
 * Valid arrangements (nested or non-overlapping):
 * - Non-overlapping: `\[abc\](def)` (two separate paragraphs)
 * - Nested: `\[abc(def)ghi\]` (inner paragraph `(def)` nested inside outer `\[abc...ghi\]`)

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 386–420)

    }

    /**
     * Query all of the string annotations attached on this [AnnotatedString].
     *
     * @param start the start of the query range, inclusive.
     * @param end the end of the query range, exclusive.
     * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
     *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
     *   list will be returned.
     */
    public fun getStringAnnotations(start: Int, end: Int): List<Range<String>> =
        queryStringAnnotations(null, start, end)

    /**
     * Query all of the [TtsAnnotation]s attached on this [AnnotatedString].
     *
     * @param start the start of the query range, inclusive.
     * @param end the end of the query range, exclusive.
     * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
     *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
     *   list will be returned.
     */
    @Suppress("UNCHECKED_CAST")
    public fun getTtsAnnotations(start: Int, end: Int): List<Range<TtsAnnotation>> {
        if (!hasOtherAnnotations) return emptyList()
        val list = annotations ?: return emptyList()
        var result: ArrayList<Range<TtsAnnotation>>? = null
        list.fastForEach { range ->
            if (range.item is TtsAnnotation && intersect(start, end, range.start, range.end)) {
                val matching = result ?: ArrayList<Range<TtsAnnotation>>().also { result = it }
                matching.add(range as Range<TtsAnnotation>)
            }
        }
        return result ?: emptyList()

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-386-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 421–455)

    }

    /**
     * Query all of the [UrlAnnotation]s attached on this [AnnotatedString].
     *
     * @param start the start of the query range, inclusive.
     * @param end the end of the query range, exclusive.
     * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
     *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
     *   list will be returned.
     */
    @ExperimentalTextApi
    @Suppress("UNCHECKED_CAST", "Deprecation")
    @Deprecated("Use LinkAnnotation API instead", ReplaceWith("getLinkAnnotations(start, end)"))
    public fun getUrlAnnotations(start: Int, end: Int): List<Range<UrlAnnotation>> {
        if (!hasOtherAnnotations) return emptyList()
        val list = annotations ?: return emptyList()
        var result: ArrayList<Range<UrlAnnotation>>? = null
        list.fastForEach { range ->
            if (range.item is UrlAnnotation && intersect(start, end, range.start, range.end)) {
                val matching = result ?: ArrayList<Range<UrlAnnotation>>().also { result = it }
                matching.add(range as Range<UrlAnnotation>)
            }
        }
        return result ?: emptyList()
    }

    /**
     * Query all of the [LinkAnnotation]s attached on this [AnnotatedString].
     *
     * @param start the start of the query range, inclusive.
     * @param end the end of the query range, exclusive.
     * @return a list of annotations stored in [Range]. Notice that All annotations that intersect
     *   with the range [start, end) will be returned. When [start] is bigger than [end], an empty
     *   list will be returned.

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-421-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 456–490)

     */
    @Suppress("UNCHECKED_CAST")
    public fun getLinkAnnotations(start: Int, end: Int): List<Range<LinkAnnotation>> {
        if (!hasOtherAnnotations) return emptyList()
        val list = annotations ?: return emptyList()
        var result: ArrayList<Range<LinkAnnotation>>? = null
        list.fastForEach { range ->
            if (range.item is LinkAnnotation && intersect(start, end, range.start, range.end)) {
                val matching = result ?: ArrayList<Range<LinkAnnotation>>().also { result = it }
                matching.add(range as Range<LinkAnnotation>)
            }
        }
        return result ?: emptyList()
    }

    /**
     * Returns true if [getLinkAnnotations] with the same parameters would return a non-empty list
     */
    public fun hasLinkAnnotations(start: Int, end: Int): Boolean {
        if (!hasOtherAnnotations) return false
        return annotations?.fastAny {
            it.item is LinkAnnotation && intersect(start, end, it.start, it.end)
        } ?: false
    }

    /**
     * Queries all [DrawAnnotation]s attached on this [AnnotatedString].
     *
     * @param start inclusive start of the query range
     * @param end exclusive end of the query range
     * @return a list of annotations stored in [Range]. Returns all annotations that intersect with
     *   `[start, end)`, or an empty list when [start] is greater than [end]
     */
    @Suppress("UNCHECKED_CAST")
    public fun getDrawAnnotations(start: Int, end: Int): List<Range<DrawAnnotation>> {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-456-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 491–525)

        if (!hasOtherAnnotations) return emptyList()
        val list = annotations ?: return emptyList()
        var result: ArrayList<Range<DrawAnnotation>>? = null
        list.fastForEach { range ->
            if (range.item is DrawAnnotation && intersect(start, end, range.start, range.end)) {
                val matching = result ?: ArrayList<Range<DrawAnnotation>>().also { result = it }
                matching.add(range as Range<DrawAnnotation>)
            }
        }
        return result ?: emptyList()
    }

    /**
     * Returns true if [getDrawAnnotations] with the same parameters would return a non-empty list.
     *
     * @param start inclusive start of the query range
     * @param end exclusive end of the query range
     * @see DrawAnnotation
     */
    public fun hasDrawAnnotations(start: Int, end: Int): Boolean {
        if (!hasOtherAnnotations) return false
        return annotations?.fastAny {
            it.item is DrawAnnotation && intersect(start, end, it.start, it.end)
        } ?: false
    }

    public override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is AnnotatedString) return false
        if (text != other.text) return false
        if (annotations != other.annotations) return false
        return true
    }

    public override fun hashCode(): Int {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-491-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 526–560)

        return 31 * text.hashCode() + (annotations?.hashCode() ?: 0)
    }

    public override fun toString(): String {
        // AnnotatedString.toString has special value, it converts it into regular String
        // rather than debug string.
        return text
    }

    /**
     * Compare the annotations between this and another [AnnotatedString].
     *
     * This may be used for fast partial equality checks.
     *
     * Note that this checks all annotations including [spanStyles] and [paragraphStyles], but
     * [equals] still may be false if [text] is different.
     *
     * @param other to compare annotations with
     * @return true if and only if this compares equal on annotations with other
     */
    public fun hasEqualAnnotations(other: AnnotatedString): Boolean =
        this.annotations == other.annotations

    /**
     * Returns true if layout-affecting annotations between this [AnnotatedString] and [other] are
     * the same.
     *
     * * Compares non-[DrawAnnotation] ranges—such as [SpanStyle], [ParagraphStyle], [Bullet],
     *   [LinkAnnotation], [TtsAnnotation], and [StringAnnotation]—in place without allocating
     *   intermediate lists.
     * * Ignores [DrawAnnotation] entries because they only run during the draw phase and do not
     *   change text measurement or layout.
     * * Does not compare [text], matching [hasEqualAnnotations].
     *
     * @param other [AnnotatedString] whose layout-affecting annotations are compared with this

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-526-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 561–595)

     *   instance
     * @return true if all non-[DrawAnnotation] ranges match in order, bounds, tag, and value
     * @see hasSameDrawAffectingAnnotations
     * @see hasEqualAnnotations
     * @see TextStyle.hasSameLayoutAffectingAttributes
     */
    public fun hasSameLayoutAffectingAnnotations(other: AnnotatedString): Boolean {
        if (this === other || this.annotations === other.annotations) return true
        val a = this.annotations
        val b = other.annotations
        val aSize = a?.size ?: 0
        val bSize = b?.size ?: 0
        var i = 0
        var j = 0
        while (true) {
            while (i < aSize && a!![i].item is DrawAnnotation) i++
            while (j < bSize && b!![j].item is DrawAnnotation) j++
            if (i >= aSize || j >= bSize) {
                return i >= aSize && j >= bSize
            }
            if (a!![i] != b!![j]) return false
            i++
            j++
        }
    }

    /**
     * Returns true if draw-affecting [DrawAnnotation] ranges between this [AnnotatedString] and
     * [other] are the same.
     *
     * * Compares [DrawAnnotation] ranges in order (including `[start, end)` bounds, `tag`, and item
     *   equality) in place without allocating intermediate lists.
     * * Ignores non-[DrawAnnotation] annotations and [text], matching [hasEqualAnnotations].
     *
     * @param other [AnnotatedString] whose [DrawAnnotation] ranges are compared with this instance

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-561-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 596–630)

     * @return true if all [DrawAnnotation] ranges match in order, bounds, tag, and value
     * @see hasSameLayoutAffectingAnnotations
     * @see hasEqualAnnotations
     * @see TextStyle.hasSameDrawAffectingAttributes
     */
    public fun hasSameDrawAffectingAnnotations(other: AnnotatedString): Boolean {
        if (this === other || this.annotations === other.annotations) return true
        val a = this.annotations
        val b = other.annotations
        val aSize = a?.size ?: 0
        val bSize = b?.size ?: 0
        var i = 0
        var j = 0
        while (true) {
            while (i < aSize && a!![i].item !is DrawAnnotation) i++
            while (j < bSize && b!![j].item !is DrawAnnotation) j++
            if (i >= aSize || j >= bSize) {
                return i >= aSize && j >= bSize
            }
            if (a!![i] != b!![j]) return false
            i++
            j++
        }
    }

    /**
     * Computes a hash code over all annotations except draw-only [DrawAnnotation] entries, matching
     * the equality contract of [hasSameLayoutAffectingAnnotations].
     *
     * Called by [CacheTextLayoutInput.hashCode] in `TextMeasurer.kt` so that layout cache lookups
     * hash and compare [AnnotatedString] keys without invalidating on [DrawAnnotation]-only
     * changes.
     */
    internal fun hashCodeLayoutAffectingAnnotations(): Int {
        val list = annotations ?: return 0

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-596-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 631–665)

        var hash = 1
        var hasAny = false
        list.fastForEach { range ->
            if (range.item !is DrawAnnotation) {
                hash = 31 * hash + range.hashCode()
                hasAny = true
            }
        }
        return if (hasAny) hash else 0
    }

    /**
     * Returns a new [AnnotatedString] where a list of annotations contains the results of applying
     * the given [transform] function to each element in the original annotations list.
     *
     * @sample androidx.compose.ui.text.samples.AnnotatedStringMapAnnotationsSamples
     */
    public fun mapAnnotations(
        transform: (Range<out Annotation>) -> Range<out Annotation>
    ): AnnotatedString {
        val current = annotations ?: return this
        var mapped: ArrayList<Range<out Annotation>>? = null
        for (i in 0 until current.size) {
            val item = current[i]
            val next = transform(item)
            if (mapped != null) {
                mapped.add(next)
            } else if (next !== item) {
                mapped = ArrayList(current.size)
                for (j in 0 until i) {
                    mapped.add(current[j])
                }
                mapped.add(next)
            }
        }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-631-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 666–700)

        return if (mapped != null) {
            AnnotatedString(text = text, annotations = mapped, trusted = true)
        } else {
            this
        }
    }

    /**
     * Returns a new [AnnotatedString] where a list of annotations contains all elements yielded
     * from results [transform] function being invoked on each element of original annotations list.
     *
     * @see mapAnnotations
     */
    public fun flatMapAnnotations(
        transform: (Range<out Annotation>) -> List<Range<out Annotation>>
    ): AnnotatedString {
        val current = annotations ?: return this
        val mapped = ArrayList<Range<out Annotation>>(current.size)
        current.fastForEach { mapped.addAll(transform(it)) }
        return AnnotatedString(
            text = text,
            annotations = if (mapped.isEmpty()) null else mapped,
            trusted = true,
        )
    }

    /**
     * The information attached on the text such as a [SpanStyle].
     *
     * @param item The object attached to [AnnotatedString]s.
     * @param start The start of the range where [item] takes effect. It's inclusive
     * @param end The end of the range where [item] takes effect. It's exclusive
     * @param tag The tag used to distinguish the different ranges. It is useful to store custom
     *   data. And [Range]s with same tag can be queried with functions such as
     *   [getStringAnnotations].

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-666-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 701–735)

     */
    @Immutable
    @Suppress("DataClassDefinition")
    public data class Range<T>(
        public val item: T,
        public val start: Int,
        public val end: Int,
        public val tag: String,
    ) {
        public constructor(item: T, start: Int, end: Int) : this(item, start, end, "")

        init {
            requirePrecondition(start <= end) { "Reversed range is not supported" }
        }
    }

    /**
     * Builds an [AnnotatedString] incrementally.
     *
     * Implements [Appendable] for compatibility with standard text APIs.
     *
     * @param capacity initial capacity for the internal buffer
     * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderSample
     * @sample androidx.compose.ui.text.samples.AnnotatedStringBuilderAppendableSample
     */
    public class Builder public constructor(capacity: Int = 16) : Appendable {

        private val text: StringBuilder = StringBuilder(capacity)

        /**
         * Stack of slots in [rangeBounds] and [rangeItems] for open ranges from [pushStyle] or
         * [pushAnnotation] that [pop] has not closed yet.
         */
        private val styleStack = mutableIntListOf()


Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-701-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 71–105)

 * - Fully overlapping: `\[(abc)\]`
 *
 * Invalid arrangement (partial overlap):
 * - Overlapping: `\[abc(def\]ghi)` (inner starts inside outer, but ends outside - invalid!)
 *
 * Gaps between paragraph styles are filled with default styles. Nested paragraphs are split and
 * merged with parent styles.
 *
 * @property text text to display
 * @see SpanStyle
 * @see ParagraphStyle
 */
@Immutable
public class AnnotatedString
internal constructor(
    internal val annotations: List<Range<out Annotation>>?,
    public val text: String,
) : CharSequence {

    internal val spanStylesOrNull: List<Range<SpanStyle>>?
    /** All [SpanStyle] that have been applied to a range of this String */
    public val spanStyles: List<Range<SpanStyle>>
        get() = spanStylesOrNull ?: emptyList()

    internal val paragraphStylesOrNull: List<Range<ParagraphStyle>>?
    /** All [ParagraphStyle] that have been applied to a range of this String */
    public val paragraphStyles: List<Range<ParagraphStyle>>
        get() = paragraphStylesOrNull ?: emptyList()

    /**
     * True when [annotations] contains any [Annotation] other than [SpanStyle] or [ParagraphStyle]
     * (such as [StringAnnotation], [LinkAnnotation], [TtsAnnotation], [UrlAnnotation], [Bullet], or
     * [DrawAnnotation]), allowing query methods to skip scanning [annotations] when only styles are
     * present.
     */

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 736–770)

        /**
         * Flat `Long` list of packed `(start, end)` text offsets for each item in [rangeItems].
         * This skips making a range wrapper object for each style added or pushed:
         * ```
         *  +----------------------------------+----------------------------------+
         *  |            bits 63..32           |            bits 31..0            |
         *  |       start: Int (inclusive)     |        end: Int (exclusive)      |
         *  +----------------------------------+----------------------------------+
         * ```
         *
         * While a pushed range stays open on [styleStack], its low 32 bits hold [UNSET_RANGE_END]
         * (`Int.MIN_VALUE`). Calling [pop] sets the low 32 bits in place to the current [text]
         * length.
         */
        private val rangeBounds = mutableLongListOf()

        /**
         * Holds all objects of type [AnnotatedString.Annotation] including [SpanStyle]s and
         * [ParagraphStyle]s in order, matching [rangeBounds] 1-to-1.
         */
        private val rangeItems = ArrayList<Annotation>()

        /**
         * Lazy list of string tags that match [rangeBounds] 1-to-1.
         *
         * [SpanStyle], [ParagraphStyle], [Bullet], [TtsAnnotation], and [LinkAnnotation] ranges
         * always use an empty `""` tag. This list stays `null` until [recordRangeTag] sees a tag
         * that is not empty (such as from [addStringAnnotation]).
         */
        private var rangeTags: ArrayList<String>? = null

        private fun packRange(start: Int, end: Int): Long =
            (start.toLong() shl RANGE_START_SHIFT) or (end.toLong() and RANGE_END_MASK)

        private fun toRange(index: Int, defaultEnd: Int): Range<out Annotation> {

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-736-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 771–805)

            val packed = rangeBounds[index]
            val start = (packed shr RANGE_START_SHIFT).toInt()
            val rawEnd = packed.toInt()
            val end = if (rawEnd == UNSET_RANGE_END) defaultEnd else rawEnd
            checkPrecondition(end != UNSET_RANGE_END) { "Item.end should be set first" }
            return Range(
                item = rangeItems[index],
                start = start,
                end = end,
                tag = rangeTags?.get(index) ?: "",
            )
        }

        /** Create an [Builder] instance using the given [String]. */
        public constructor(text: String) : this(text.length) {
            append(text)
        }

        /** Create an [Builder] instance using the given [AnnotatedString]. */
        public constructor(text: AnnotatedString) : this(text.text.length) {
            append(text)
        }

        /** Returns the length of the [String]. */
        public val length: Int
            get() = text.length

        /**
         * Appends the given [String] to this [Builder].
         *
         * @param text the text to append
         */
        public fun append(text: String) {
            this.text.append(text)
        }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-771-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 806–840)


        @Deprecated(
            message =
                "Replaced by the append(Char) method that returns an Appendable. " +
                    "This method must be kept around for binary compatibility.",
            level = DeprecationLevel.HIDDEN,
        )
        @Suppress("FunctionName", "unused")
        // Set the JvmName to preserve compatibility with bytecode that expects a void return type.
        @JvmName("append")
        public fun deprecated_append_returning_void(char: Char) {
            append(char)
        }

        /**
         * Appends [text] to this [Builder] if non-null, and returns this [Builder].
         *
         * If [text] is an [AnnotatedString], all spans and annotations will be copied over as well.
         * No other subtypes of [CharSequence] will be treated specially. For example, any
         * platform-specific types, such as `SpannedString` on Android, will only have their text
         * copied and any other information held in the sequence, such as Android `Span`s, will be
         * dropped.
         *
         * @param text the text to append
         */
        @Suppress("BuilderSetStyle", "PARAMETER_NAME_CHANGED_ON_OVERRIDE")
        public override fun append(text: CharSequence?): Builder {
            if (text is AnnotatedString) {
                append(text)
            } else {
                this.text.append(text)
            }
            return this
        }


Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-806-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 841–875)

        /**
         * Appends the range of [text] between [start] (inclusive) and [end] (exclusive) to this
         * [Builder] if non-null, and returns this [Builder].
         *
         * If [text] is an [AnnotatedString], all spans and annotations from [text] between [start]
         * and [end] will be copied over as well. No other subtypes of [CharSequence] will be
         * treated specially. For example, any platform-specific types, such as `SpannedString` on
         * Android, will only have their text copied and any other information held in the sequence,
         * such as Android `Span`s, will be dropped.
         *
         * @param text the text to append
         * @param start The index of the first character in [text] to copy over (inclusive).
         * @param end The index after the last character in [text] to copy over (exclusive).
         */
        @Suppress("BuilderSetStyle", "PARAMETER_NAME_CHANGED_ON_OVERRIDE")
        public override fun append(text: CharSequence?, start: Int, end: Int): Builder {
            if (text is AnnotatedString) {
                append(text, start, end)
            } else {
                this.text.append(text, start, end)
            }
            return this
        }

        // Kdoc comes from interface method.
        @Suppress("PARAMETER_NAME_CHANGED_ON_OVERRIDE")
        public override fun append(char: Char): Builder {
            this.text.append(char)
            return this
        }

        /**
         * Appends the given [AnnotatedString] to this [Builder].
         *
         * @param text the text to append

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-841-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 876–910)

         */
        public fun append(text: AnnotatedString) {
            val start = this.text.length
            this.text.append(text.text)
            // offset every annotation with start and add to the builder
            text.annotations?.fastForEach {
                addAnnotation(it.item, start + it.start, start + it.end, it.tag)
            }
        }

        /**
         * Appends the range of [text] between [start] (inclusive) and [end] (exclusive) to this
         * [Builder]. All spans and annotations from [text] between [start] and [end] will be copied
         * over as well.
         *
         * @param text the text to append
         * @param start The index of the first character in [text] to copy over (inclusive).
         * @param end The index after the last character in [text] to copy over (exclusive).
         */
        @Suppress("BuilderSetStyle")
        public fun append(text: AnnotatedString, start: Int, end: Int) {
            val insertionStart = this.text.length
            this.text.append(text.text, start, end)
            // offset every annotation with insertionStart and add to the builder
            if (start != end) {
                val fullRange = start == 0 && end >= text.text.length
                filterRanges(text.annotations, start, end, false, fullRange)?.fastForEach {
                    addAnnotation(
                        it.item,
                        insertionStart + it.start,
                        insertionStart + it.end,
                        it.tag,
                    )
                }
            }

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-876-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 911–945)

        }

        /**
         * Saves [tag] for the item at [index]. On the first tag that is not empty, this makes
         * [rangeTags] and fills prior slots with `""`.
         */
        private fun recordRangeTag(index: Int, tag: String) {
            val tags = rangeTags
            if (tags != null) {
                tags.add(tag)
            } else if (tag.isNotEmpty()) {
                val newTags = ArrayList<String>(index * 2 + 4)
                for (i in 0 until index) newTags.add("")
                newTags.add(tag)
                rangeTags = newTags
            }
        }

        /**
         * Adds a closed range on `[start, end)` to [rangeBounds], [rangeItems], and [rangeTags].
         */
        private fun addAnnotation(item: Annotation, start: Int, end: Int, tag: String) {
            val idx = rangeItems.size
            rangeBounds.add(packRange(start, end))
            rangeItems.add(item)
            recordRangeTag(idx, tag)
        }

        /**
         * Adds an open range starting at the current [text] length with [UNSET_RANGE_END] as its
         * temp end. Pushes its index onto [styleStack] and returns the stack slot for [pop].
         */
        private fun pushAnnotation(item: Annotation, tag: String): Int {
            val idx = rangeItems.size
            addAnnotation(item, text.length, UNSET_RANGE_END, tag)

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-911-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 946–980)

            styleStack.add(idx)
            return styleStack.size - 1
        }

        /**
         * Applies [style] to the given range.
         *
         * @param style [SpanStyle] to apply
         * @param start inclusive start offset
         * @param end exclusive end offset
         */
        public fun addStyle(style: SpanStyle, start: Int, end: Int) {
            addAnnotation(style, start, end, "")
        }

        /**
         * Applies [style] to the given range, creating a separate paragraph.
         *
         * Paragraph ranges must follow paragraph arrangement rules. See [AnnotatedString] class
         * documentation for details and examples.
         *
         * @param style [ParagraphStyle] to apply
         * @param start inclusive start offset
         * @param end exclusive end offset
         */
        public fun addStyle(style: ParagraphStyle, start: Int, end: Int) {
            addAnnotation(style, start, end, "")
        }

        /**
         * Associates a string annotation with a range.
         *
         * @param tag tag to identify the annotation
         * @param annotation string annotation value
         * @param start inclusive start offset

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-946-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)

## androidx.compose.ui.text AnnotatedString.kt source (lines 981–1015)

         * @param end exclusive end offset
         * @sample androidx.compose.ui.text.samples.AnnotatedStringAddStringAnnotationSample
         */
        public fun addStringAnnotation(tag: String, annotation: String, start: Int, end: Int) {
            addAnnotation(StringAnnotation(annotation), start, end, tag)
        }

        /**
         * Set a [TtsAnnotation] for the given range defined by [start] and [end].
         *
         * @param ttsAnnotation an object that stores text to speech metadata that intended for the
         *   TTS engine.
         * @param start the inclusive starting offset of the range
         * @param end the exclusive end offset of the range
         * @sample androidx.compose.ui.text.samples.AnnotatedStringAddStringAnnotationSample
         * @see getStringAnnotations
         */
        @Suppress("SetterReturnsThis")
        public fun addTtsAnnotation(ttsAnnotation: TtsAnnotation, start: Int, end: Int) {
            addAnnotation(ttsAnnotation, start, end, "")
        }

        /**
         * Set a [UrlAnnotation] for the given range defined by [start] and [end]. URLs may be
         * treated specially by screen readers, including being identified while reading text with
         * an audio icon or being summarized in a links menu.
         *
         * @param urlAnnotation A [UrlAnnotation] object that stores the URL being linked to.
         * @param start the inclusive starting offset of the range
         * @param end the exclusive end offset of the range
         * @sample androidx.compose.ui.text.samples.AnnotatedStringAddStringAnnotationSample
         * @see getStringAnnotations
         */
        @ExperimentalTextApi
        @Suppress("SetterReturnsThis", "Deprecation")

Sources: [live-androidx-ui-ui-text-ui-text-annotatedstring-lines-981-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/AnnotatedString.kt)
